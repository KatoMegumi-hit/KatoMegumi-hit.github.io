/* 哈工大机试刷题库 · 站内 AI 答疑侧边抽屉（DeepSeek V4 代理流式追问 + 网页版兜底） */
(function () {
  'use strict';

  const API_URL = 'https://hit-cs-ai-tutor.netlify.app/api/tutor';
  const DEEPSEEK_WEB_URL = 'https://chat.deepseek.com/';
  const CLIENT_ID_KEY = 'hit_cs_ai_client_id_v1';
  const MODEL_KEY = 'hit_cs_ai_model_v1';

  const state = {
    open: false,
    currentQ: null,
    currentCtx: null, // { userAns, codeDraft, customOut, tcRes }
    model: loadSavedModel(),
    threads: {},      // uid -> [{ role, content, reasoning?, streaming?, error? }]
    streaming: false,
    abortCtrl: null,
    quota: null,      // { configured, userSpentRmb, userLimitRmb, globalSpentRmb, globalLimitRmb }
    quotaError: '',
    toastText: '',
    toastTimer: null
  };

  function getClientId() {
    try {
      let cid = localStorage.getItem(CLIENT_ID_KEY);
      if (!cid) {
        cid = 'c_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(CLIENT_ID_KEY, cid);
      }
      return cid;
    } catch (_) {
      return 'c_ephemeral';
    }
  }

  function loadSavedModel() {
    try {
      const v = localStorage.getItem(MODEL_KEY);
      if (v === 'deepseek-flash' || v === 'deepseek-v4-pro') return v;
    } catch (_) {}
    return 'deepseek-flash';
  }

  function saveModel(m) {
    state.model = m;
    try { localStorage.setItem(MODEL_KEY, m); } catch (_) {}
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function htmlToPlain(html) {
    if (!html) return '';
    const box = document.createElement('div');
    box.innerHTML = String(html);
    // Convert tables to simple Markdown
    box.querySelectorAll('table').forEach(tbl => {
      const rows = [...tbl.querySelectorAll('tr')].map(tr =>
        [...tr.querySelectorAll('th,td')].map(td => td.textContent.trim().replace(/\s+/g, ' '))
      );
      if (!rows.length) return;
      const mdLines = rows.map((r, i) => {
        const line = '| ' + r.join(' | ') + ' |';
        if (i === 0) return line + '\n| ' + r.map(() => '---').join(' | ') + ' |';
        return line;
      });
      const pre = document.createElement('span');
      pre.textContent = '\n' + mdLines.join('\n') + '\n';
      tbl.replaceWith(pre);
    });
    box.querySelectorAll('img').forEach(img => {
      const span = document.createElement('span');
      span.textContent = ' [题目含图片] ';
      img.replaceWith(span);
    });
    box.querySelectorAll('svg').forEach(svg => {
      const span = document.createElement('span');
      span.textContent = ' [题目含示意图] ';
      svg.replaceWith(span);
    });
    box.querySelectorAll('pre').forEach(pre => {
      const code = pre.textContent.trim();
      const span = document.createElement('span');
      span.textContent = '\n```\n' + code + '\n```\n';
      pre.replaceWith(span);
    });
    box.querySelectorAll('br').forEach(br => br.replaceWith(document.createTextNode('\n')));
    box.querySelectorAll('p, li, div').forEach(el => {
      el.appendChild(document.createTextNode('\n'));
    });
    return box.textContent.replace(/\n{3,}/g, '\n\n').trim();
  }

  function hasImageOrSvg(q) {
    if (!q) return false;
    const raw = (q.stem || '') + ' ' + (q.options || []).join(' ');
    return /<img\b|<svg\b/i.test(raw);
  }

  function buildQuestionContext(q, ctx) {
    if (!q) return '';
    const isCode = q.type === 'coding' || q.type === 'bugfix';
    const lines = [];
    lines.push(`来源：${q.sourceLabel || q.subjectName || '哈工大机试'}`);
    lines.push(`题干：\n${htmlToPlain(q.stem)}`);

    if (!isCode && Array.isArray(q.options) && q.options.length) {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      lines.push('\n选项：');
      q.options.forEach((opt, i) => {
        lines.push(`${letters[i]}. ${htmlToPlain(opt)}`);
      });
    }

    if (!isCode && q.answer) {
      const ansText = q.type === 'boolean'
        ? (q.answer === 'A' ? 'A（正确）' : 'B（错误）')
        : String(q.answer);
      lines.push(`\n题库标准答案：${ansText}`);
    }

    if (ctx && ctx.userAns && !isCode) {
      lines.push(`学生当前选择：${ctx.userAns}`);
    }

    const exp = q.explanation || {};
    const expParts = [];
    if (exp.sc || exp.shortcut) expParts.push(htmlToPlain(exp.sc || exp.shortcut));
    if (exp.st || exp.standard || q.raw_expl) expParts.push(htmlToPlain(exp.st || exp.standard || q.raw_expl));
    if (expParts.length) {
      lines.push(`\n原题解析：\n${expParts.join('\n')}`);
    }

    if (isCode) {
      if (q.testCases && q.testCases.length) {
        lines.push('\n示例测试样例：');
        q.testCases.slice(0, 3).forEach((tc, i) => {
          lines.push(`样例${i + 1} 输入：${(tc.input || '(无)').trim()} | 期望输出：${(tc.expectedOutput || '').trim()}`);
        });
      }
      if (q.referenceCode) {
        lines.push(`\n参考 C 代码：\n\`\`\`c\n${q.referenceCode.trim()}\n\`\`\``);
      }
      if (ctx && ctx.codeDraft && ctx.codeDraft.trim() && ctx.codeDraft.trim() !== (q.starterCode || '').trim()) {
        lines.push(`\n学生当前编写的代码：\n\`\`\`c\n${ctx.codeDraft.trim().slice(0, 2200)}\n\`\`\``);
      }
      if (ctx && ctx.customOut && ctx.customOut.text) {
        lines.push(`\n学生最近运行输出：\n${String(ctx.customOut.text).slice(0, 500)}`);
      }
    }

    if (hasImageOrSvg(q)) {
      lines.push('\n（注：原题包含图片或示意图，纯文本模式无法看到图像细节。）');
    }

    return lines.join('\n');
  }

  function renderMarkdown(md) {
    const src = String(md || '');
    // Split fenced code blocks first so inner code isn't formatted
    const parts = src.split(/(```[\w-]*\n[\s\S]*?```)/g);
    return parts.map(part => {
      const m = part.match(/^```([\w-]*)\n([\s\S]*?)```$/);
      if (m) {
        return `<pre class="ai-code"><code>${escHtml(m[2].replace(/\n$/, ''))}</code></pre>`;
      }
      let html = escHtml(part);
      // Inline code
      html = html.replace(/`([^`\n]+)`/g, '<code class="ai-inline-code">$1</code>');
      // Bold
      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      // Headings (### / ##)
      html = html.replace(/^###\s+(.+)$/gm, '<div class="ai-h3">$1</div>');
      html = html.replace(/^##\s+(.+)$/gm, '<div class="ai-h3">$1</div>');
      // Simple bullet lists
      html = html.replace(/^[-*]\s+(.+)$/gm, '<div class="ai-li">• $1</div>');
      // Paragraphs / line breaks
      html = html.replace(/\n{2,}/g, '<div class="ai-gap"></div>').replace(/\n/g, '<br>');
      return html;
    }).join('');
  }

  function ensureShell() {
    let el = document.getElementById('aiTutorDrawer');
    if (el) return el;
    el = document.createElement('aside');
    el.id = 'aiTutorDrawer';
    el.className = 'ai-drawer hidden';
    el.setAttribute('aria-label', 'AI 讲题答疑');
    document.body.appendChild(el);
    return el;
  }

  function showToast(text) {
    state.toastText = text;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    renderDrawer();
    state.toastTimer = setTimeout(() => {
      state.toastText = '';
      renderDrawer();
    }, 3200);
  }

  async function fetchQuota() {
    try {
      const res = await fetch(API_URL, {
        method: 'GET',
        headers: { 'X-Client-Id': getClientId() }
      });
      if (!res.ok) return;
      const data = await res.json();
      state.quota = data;
      state.quotaError = '';
      if (state.open) renderDrawer();
    } catch (_) {
      // Ignore silent pre-fetch errors
    }
  }

  function getThread(uid) {
    if (!state.threads[uid]) state.threads[uid] = [];
    return state.threads[uid];
  }

  async function sendQuestion(userText) {
    const q = state.currentQ;
    if (!q || state.streaming) return;
    const text = String(userText || '').trim();
    if (!text) return;

    const thread = getThread(q.uid);
    thread.push({ role: 'user', content: text });
    const assistantMsg = { role: 'assistant', content: '', reasoning: '', streaming: true, error: false };
    thread.push(assistantMsg);

    state.streaming = true;
    state.abortCtrl = new AbortController();
    renderDrawer(true);

    const payloadMessages = thread
      .slice(0, -1) // exclude current placeholder
      .filter(m => !m.error && m.content)
      .slice(-16)
      .map(m => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        signal: state.abortCtrl.signal,
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': getClientId()
        },
        body: JSON.stringify({
          model: state.model,
          questionContext: buildQuestionContext(q, state.currentCtx),
          messages: payloadMessages
        })
      });

      if (!res.ok) {
        let errMsg = `请求失败（HTTP ${res.status}）`;
        try {
          const errObj = await res.json();
          if (errObj.message) errMsg = errObj.message;
          if (errObj.userSpentRmb != null) {
            state.quota = Object.assign({}, state.quota || {}, {
              userSpentRmb: errObj.userSpentRmb,
              userLimitRmb: errObj.userLimitRmb,
              globalSpentRmb: errObj.globalSpentRmb,
              globalLimitRmb: errObj.globalLimitRmb
            });
          }
        } catch (_) {}
        assistantMsg.content = errMsg;
        assistantMsg.error = true;
        assistantMsg.streaming = false;
        state.streaming = false;
        state.abortCtrl = null;
        renderDrawer(true);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = '';
      let lastPaint = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const dataStr = line.slice(5).trim();
          if (!dataStr || dataStr === '[DONE]') continue;
          try {
            const evt = JSON.parse(dataStr);
            if (evt.reasoning) assistantMsg.reasoning += evt.reasoning;
            if (evt.content) assistantMsg.content += evt.content;
            if (evt.quota) {
              state.quota = Object.assign({}, state.quota || {}, evt.quota);
            }
            if (evt.error) {
              assistantMsg.content += (assistantMsg.content ? '\n\n' : '') + evt.error;
              assistantMsg.error = true;
            }
          } catch (_) {}
        }
        const now = Date.now();
        if (now - lastPaint > 60) {
          lastPaint = now;
          updateStreamingDom(assistantMsg);
        }
      }

      if (!assistantMsg.content && !assistantMsg.error) {
        assistantMsg.content = '未收到回复内容，请重试。';
        assistantMsg.error = true;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        assistantMsg.content += assistantMsg.content ? '\n\n（已停止生成）' : '已停止生成。';
      } else {
        assistantMsg.content = '网络异常，无法连接 AI 讲题服务。可点击下方「复制去 DeepSeek 网页版」继续提问。';
        assistantMsg.error = true;
      }
    } finally {
      assistantMsg.streaming = false;
      state.streaming = false;
      state.abortCtrl = null;
      renderDrawer(true);
    }
  }

  function updateStreamingDom(msg) {
    const body = document.getElementById('aiDrawerBody');
    if (!body) return;
    const activeBubble = body.querySelector('.ai-msg-streaming');
    if (!activeBubble) {
      renderDrawer(true);
      return;
    }
    const thinkBox = activeBubble.querySelector('.ai-think-body');
    const contentBox = activeBubble.querySelector('.ai-msg-content');
    if (msg.reasoning && thinkBox) {
      thinkBox.parentElement.classList.remove('hidden');
      thinkBox.textContent = msg.reasoning;
    }
    if (contentBox) {
      contentBox.innerHTML = msg.content ? renderMarkdown(msg.content) : '<span class="ai-typing">正在思考…</span>';
    }
    body.scrollTop = body.scrollHeight;
  }

  async function copyAndOpenDeepSeekWeb() {
    const q = state.currentQ;
    if (!q) return;
    const promptText =
      '请作为哈工大计算机复试辅导老师，用通俗易懂的步骤帮我讲清楚下面这道题（如果我接下来有没听懂的地方，请继续回答我的追问）：\n\n' +
      buildQuestionContext(q, state.currentCtx);

    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(promptText);
        copied = true;
      }
    } catch (_) {}
    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = promptText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { copied = document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }

    const w = Math.min(540, Math.floor(window.screen.availWidth * 0.46));
    const h = Math.max(640, window.screen.availHeight - 80);
    const left = Math.max(0, window.screen.availWidth - w - 12);
    window.open(DEEPSEEK_WEB_URL, 'deepseek_web_tutor', `width=${w},height=${h},left=${left},top=36,resizable=yes,scrollbars=yes`);
    showToast(copied ? '题目与解析已复制，在 DeepSeek 窗口 Ctrl+V 发送即可' : '已打开 DeepSeek 网页版');
  }

  function renderDrawer(scrollToBottom) {
    const el = ensureShell();
    if (!state.open || !state.currentQ) {
      el.classList.add('hidden');
      document.body.classList.remove('ai-drawer-open');
      return;
    }
    el.classList.remove('hidden');
    document.body.classList.add('ai-drawer-open');

    const q = state.currentQ;
    const isCode = q.type === 'coding' || q.type === 'bugfix';
    const thread = getThread(q.uid);
    const quotaText = state.quota
      ? `今日 ¥${Number(state.quota.userSpentRmb || 0).toFixed(2)} / ¥${Number(state.quota.userLimitRmb || 3).toFixed(0)}`
      : '限额 ¥3/日';

    const starters = isCode
      ? ['分步骤讲清这道题的思路', '逐行解释标准代码的关键点', '帮我检查我写的代码哪里有问题']
      : ['用大白话一步步讲懂为什么选这个答案', '逐个分析其他错误选项错在哪', '举一个简单直观的例子帮我理解'];

    const messagesHtml = thread.length
      ? thread.map(m => {
          if (m.role === 'user') {
            return `<div class="ai-msg ai-msg-user"><div class="ai-msg-content">${escHtml(m.content).replace(/\n/g, '<br>')}</div></div>`;
          }
          const hasThink = Boolean(m.reasoning);
          const thinkOpen = m.streaming && !m.content ? 'open' : '';
          return `
            <div class="ai-msg ai-msg-ai ${m.streaming ? 'ai-msg-streaming' : ''} ${m.error ? 'ai-msg-err' : ''}">
              <details class="ai-think ${hasThink ? '' : 'hidden'}" ${thinkOpen}>
                <summary>思考过程</summary>
                <div class="ai-think-body">${escHtml(m.reasoning || '')}</div>
              </details>
              <div class="ai-msg-content">${m.content ? renderMarkdown(m.content) : '<span class="ai-typing">正在思考…</span>'}</div>
            </div>
          `;
        }).join('')
      : `
        <div class="ai-empty">
          <div class="ai-empty-title">针对本题提问或追问</div>
          <div class="ai-empty-sub">已自动带上当前题干、选项、标准答案与解析，直接点下方快捷问题或输入你卡壳的那一步。</div>
          <div class="ai-starters">
            ${starters.map(s => `<button class="ai-starter-btn" data-ai-starter="${escHtml(s)}">${escHtml(s)}</button>`).join('')}
          </div>
        </div>
      `;

    const imgNote = hasImageOrSvg(q)
      ? `<div class="ai-notice">本题包含图片，纯文本模型看不到原图细节，需要看图可点底部「复制去网页版」附截图提问。</div>`
      : '';

    el.innerHTML = `
      <div class="ai-drawer-head">
        <div class="ai-head-left">
          <span class="ai-head-title">AI 讲题</span>
          <select class="ai-model-sel" id="aiModelSel" ${state.streaming ? 'disabled' : ''}>
            <option value="deepseek-flash" ${state.model === 'deepseek-flash' ? 'selected' : ''}>V4-Flash（快 · 推荐）</option>
            <option value="deepseek-v4-pro" ${state.model === 'deepseek-v4-pro' ? 'selected' : ''}>V4-Pro（深度推理）</option>
          </select>
        </div>
        <div class="ai-head-right">
          <span class="meta-inline" title="单人每日限额，全站每日 ¥10 上限，北京时间 0 点重置">${quotaText}</span>
          ${thread.length ? `<button class="btn btn-ghost btn-xs" id="aiClearBtn" ${state.streaming ? 'disabled' : ''}>清空</button>` : ''}
          <button class="btn btn-ghost btn-xs" id="aiCloseBtn" title="关闭">✕</button>
        </div>
      </div>

      ${imgNote}

      <div class="ai-drawer-body" id="aiDrawerBody">${messagesHtml}</div>

      ${state.toastText ? `<div class="ai-toast">${escHtml(state.toastText)}</div>` : ''}

      <div class="ai-drawer-foot">
        <div class="ai-input-wrap">
          <textarea class="ai-input" id="aiInput" rows="2" placeholder="哪里没看懂？直接追问（Enter 发送）" ${state.streaming ? 'disabled' : ''}></textarea>
          ${state.streaming
            ? `<button class="btn btn-outline-danger btn-sm" id="aiStopBtn">停止</button>`
            : `<button class="btn btn-primary btn-sm" id="aiSendBtn">发送</button>`}
        </div>
        <div class="ai-foot-links">
          <button class="text-link-btn ai-web-btn" id="aiCopyWebBtn">复制题目去 DeepSeek 网页版 ↗</button>
          <span class="meta-inline">按当前题上下文连续追问</span>
        </div>
      </div>
    `;

    const body = document.getElementById('aiDrawerBody');
    if (body && scrollToBottom) body.scrollTop = body.scrollHeight;

    document.getElementById('aiCloseBtn').onclick = () => close();
    const clearBtn = document.getElementById('aiClearBtn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.threads[q.uid] = [];
        renderDrawer();
      };
    }
    const modelSel = document.getElementById('aiModelSel');
    if (modelSel) {
      modelSel.onchange = e => saveModel(e.target.value);
    }
    el.querySelectorAll('[data-ai-starter]').forEach(btn => {
      btn.onclick = () => sendQuestion(btn.dataset.aiStarter);
    });
    const sendBtn = document.getElementById('aiSendBtn');
    const inputEl = document.getElementById('aiInput');
    if (sendBtn && inputEl) {
      const doSend = () => {
        const val = inputEl.value.trim();
        if (!val) return;
        inputEl.value = '';
        sendQuestion(val);
      };
      sendBtn.onclick = doSend;
      inputEl.onkeydown = e => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          doSend();
        }
      };
    }
    const stopBtn = document.getElementById('aiStopBtn');
    if (stopBtn) {
      stopBtn.onclick = () => {
        if (state.abortCtrl) state.abortCtrl.abort();
      };
    }
    const copyWebBtn = document.getElementById('aiCopyWebBtn');
    if (copyWebBtn) {
      copyWebBtn.onclick = () => copyAndOpenDeepSeekWeb();
    }
  }

  function open(q, ctx) {
    if (!q) return;
    state.currentQ = q;
    state.currentCtx = ctx || null;
    state.open = true;
    renderDrawer(true);
    fetchQuota();
    setTimeout(() => {
      const inp = document.getElementById('aiInput');
      if (inp && !state.streaming) inp.focus();
    }, 50);
  }

  function syncQuestion(q, ctx) {
    if (!state.open) return;
    if (!q) {
      close();
      return;
    }
    const changed = !state.currentQ || state.currentQ.uid !== q.uid;
    state.currentQ = q;
    state.currentCtx = ctx || null;
    if (changed) {
      if (state.abortCtrl) state.abortCtrl.abort();
      renderDrawer(true);
    }
  }

  function close() {
    if (state.abortCtrl) state.abortCtrl.abort();
    state.open = false;
    renderDrawer();
  }

  window.AITutor = {
    open,
    close,
    syncQuestion,
    isOpen: () => state.open,
    apiUrl: API_URL
  };
})();
