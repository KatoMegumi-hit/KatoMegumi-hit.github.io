/* 哈工大机试刷题库 · 大肥鱼讲题（独立 50/50 左题右聊分屏界面 · DeepSeek V4 流式追问） */
(function () {
  'use strict';

  const API_URL = 'https://hit-cs-ai-tutor.netlify.app/api/tutor';
  const DEEPSEEK_WEB_URL = 'https://chat.deepseek.com/';
  const CLIENT_ID_KEY = 'hit_cs_ai_client_id_v1';
  const MODEL_KEY = 'hit_cs_ai_model_v1';

  const state = {
    open: false,
    currentQ: null,
    currentCtx: null, // { qNum, totalQ, showAnswer, userAns, codeDraft, customOut, tcRes }
    model: loadSavedModel(),
    threads: {},      // uid -> [{ role, content, reasoning?, streaming?, error? }]
    streaming: false,
    abortCtrl: null,
    quota: null,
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

  function escInlineMath(s) {
    return escHtml(s).replace(/&lt;(\/?(?:sup|sub|code))&gt;/gi, '<$1>');
  }

  function typeLabel(t) {
    if (t === 'single') return '单选题';
    if (t === 'multiple') return '多选题';
    if (t === 'boolean') return '判断题';
    if (t === 'coding') return 'C语言编程题';
    if (t === 'bugfix') return 'C语言改错题';
    return '选择题';
  }

  function htmlToPlain(html) {
    if (!html) return '';
    const box = document.createElement('div');
    box.innerHTML = String(html);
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
    box.querySelectorAll('sub').forEach(sub => {
      const t = sub.textContent.trim();
      sub.replaceWith(document.createTextNode(t.length > 1 ? `_{${t}}` : `_${t}`));
    });
    box.querySelectorAll('sup').forEach(sup => {
      const t = sup.textContent.trim();
      sup.replaceWith(document.createTextNode(t.length > 1 ? `^(${t})` : `^${t}`));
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

  const mermaidSvgCache = {};
  let mermaidLoaderPromise = null;
  let markedInst = null;
  let mermaidRenderSeq = 0;

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function getMarked() {
    if (markedInst) return markedInst;
    if (window.marked && typeof window.marked.Marked === 'function') {
      const inst = new window.marked.Marked({ gfm: true, breaks: true });
      const baseTable = window.marked.Renderer && window.marked.Renderer.prototype && window.marked.Renderer.prototype.table;
      inst.use({
        renderer: {
          html(tok) {
            const raw = typeof tok === 'string' ? tok : (tok && tok.raw ? tok.raw : '');
            if (/^<(?:br\s*\/?|\/?(?:sup|sub))>$/i.test(raw.trim())) return raw;
            return escHtml(raw);
          },
          link(tok) {
            const href = (tok && tok.href) || '';
            const txt = (tok && tok.tokens && this.parser) ? this.parser.parseInline(tok.tokens) : escHtml((tok && tok.text) || href);
            if (/^https?:\/\//i.test(href)) {
              return `<a class="ai-link" href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
            }
            return txt;
          },
          table(tok) {
            const tblHtml = baseTable ? baseTable.call(this, tok) : '';
            return `<div class="ai-tbl-wrap">${tblHtml.replace('<table>', '<table class="tbl">')}</div>`;
          }
        }
      });
      markedInst = inst;
      return inst;
    }
    return null;
  }

  function sanitizeSvg(rawSvg) {
    try {
      const m = String(rawSvg || '').match(/<svg[\s\S]*?<\/svg>/i);
      if (!m) return null;
      const doc = new DOMParser().parseFromString(m[0], 'image/svg+xml');
      if (doc.querySelector('parsererror')) return null;
      const root = doc.documentElement;
      if (!root || root.tagName.toLowerCase() !== 'svg') return null;
      const forbidden = ['script', 'foreignobject', 'iframe', 'object', 'embed', 'link', 'meta'];
      forbidden.forEach(tag => {
        doc.querySelectorAll(tag).forEach(el => el.remove());
      });
      const all = [root, ...root.querySelectorAll('*')];
      all.forEach(el => {
        [...el.attributes].forEach(attr => {
          const name = attr.name.toLowerCase();
          const val = String(attr.value || '').trim().toLowerCase();
          if (name.startsWith('on')) {
            el.removeAttribute(attr.name);
          } else if ((name === 'href' || name === 'xlink:href') && (val.startsWith('javascript:') || val.startsWith('data:text/html'))) {
            el.removeAttribute(attr.name);
          }
        });
      });
      root.style.maxWidth = '100%';
      root.style.height = 'auto';
      return new XMLSerializer().serializeToString(root);
    } catch (_) {
      return null;
    }
  }

  function ensureMermaid() {
    if (window.mermaid && typeof window.mermaid.render === 'function') {
      return Promise.resolve(window.mermaid);
    }
    if (mermaidLoaderPromise) return mermaidLoaderPromise;
    mermaidLoaderPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/vendor/mermaid.min.js?v=1';
      script.onload = () => {
        if (window.mermaid) {
          try {
            window.mermaid.initialize({
              startOnLoad: false,
              theme: 'default',
              securityLevel: 'strict',
              fontFamily: 'inherit'
            });
          } catch (_) {}
          resolve(window.mermaid);
        } else {
          reject(new Error('Mermaid failed to load'));
        }
      };
      script.onerror = () => {
        mermaidLoaderPromise = null;
        reject(new Error('Mermaid script load error'));
      };
      document.head.appendChild(script);
    });
    return mermaidLoaderPromise;
  }

  async function hydrateMermaidBlocks(container) {
    if (!container) return;
    const boxes = [...container.querySelectorAll('.ai-diagram-box[data-mermaid-key]:not([data-mmd-done])')];
    if (!boxes.length) return;
    let mmd;
    try {
      mmd = await ensureMermaid();
    } catch (_) {
      boxes.forEach(box => {
        box.setAttribute('data-mmd-done', 'err');
        const hd = box.querySelector('.ai-diagram-head span');
        if (hd) hd.textContent = 'Mermaid 图示（源码）';
      });
      return;
    }
    for (const box of boxes) {
      if (!box.isConnected) continue;
      const key = box.dataset.mermaidKey;
      const src = box.dataset.mermaidSrc || '';
      if (!src) continue;
      if (mermaidSvgCache[key]) {
        box.innerHTML = mermaidSvgCache[key];
        box.setAttribute('data-mmd-done', '1');
        continue;
      }
      const rid = 'ai_mmd_' + (++mermaidRenderSeq);
      try {
        const res = await mmd.render(rid, src);
        const svg = (typeof res === 'string') ? res : (res && res.svg ? res.svg : '');
        if (svg && box.isConnected) {
          const renderedHtml = `
            <div class="ai-diagram-head"><span>Mermaid 图示</span></div>
            <div class="ai-diagram-svg">${svg}</div>
            <details class="ai-diagram-src"><summary>查看源码</summary><pre class="ai-code-plain"><code>${escHtml(src)}</code></pre></details>
          `;
          mermaidSvgCache[key] = renderedHtml;
          box.innerHTML = renderedHtml;
          box.setAttribute('data-mmd-done', '1');
        }
      } catch (_) {
        // Remove any temporary error element Mermaid appended to body
        const stray = document.getElementById('d' + rid) || document.getElementById(rid);
        if (stray && stray.parentElement === document.body) stray.remove();
        if (box.isConnected) {
          box.setAttribute('data-mmd-done', 'err');
          const hd = box.querySelector('.ai-diagram-head');
          if (hd) hd.innerHTML = `<span>Mermaid 图示（源码视图）</span>`;
        }
      }
    }
  }

  function hydrateRichBlocks(container) {
    if (!container) return;
    container.querySelectorAll('.ai-code-copy:not([data-bound])').forEach(btn => {
      btn.setAttribute('data-bound', '1');
      btn.onclick = async () => {
        const card = btn.closest('.ai-code-card, .ai-ascii-box');
        const codeEl = card && card.querySelector('pre code');
        const text = codeEl ? codeEl.textContent : '';
        if (!text) return;
        let ok = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            ok = true;
          }
        } catch (_) {}
        if (!ok) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { ok = document.execCommand('copy'); } catch (_) {}
          ta.remove();
        }
        btn.textContent = ok ? '已复制 ✓' : '复制失败';
        setTimeout(() => { if (btn.isConnected) btn.textContent = '复制'; }, 1600);
      };
    });
    hydrateMermaidBlocks(container);
  }

  function renderTexExpr(tex, displayMode) {
    const clean = String(tex || '').trim();
    if (!clean) return '';
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        const rendered = window.katex.renderToString(clean, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false
        });
        return displayMode ? `<div class="ai-math-block">${rendered}</div>` : rendered;
      } catch (_) {}
    }
    const fallback = escHtml(clean)
      .replace(/\\(?:varnothing|emptyset)/g, '∅')
      .replace(/\\\{/g, '{').replace(/\\\}/g, '}')
      .replace(/\\neq|\\ne\b/g, '≠')
      .replace(/\\subseteq/g, '⊆').replace(/\\subset/g, '⊂')
      .replace(/\\notin/g, '∉').replace(/\\in\b/g, '∈')
      .replace(/\\cup/g, '∪').replace(/\\cap/g, '∩')
      .replace(/\\times/g, '×').replace(/\\cdot/g, '·')
      .replace(/\\le\b|\\leq/g, '≤').replace(/\\ge\b|\\geq/g, '≥')
      .replace(/\\to\b|\\rightarrow/g, '→').replace(/\\Rightarrow/g, '⇒')
      .replace(/\\Leftrightarrow/g, '⇔')
      .replace(/\\forall/g, '∀').replace(/\\exists/g, '∃')
      .replace(/\\neg|\\lnot/g, '¬').replace(/\\land|\\wedge/g, '∧').replace(/\\lor|\\vee/g, '∨');
    return displayMode ? `<div class="ai-math-block">${fallback}</div>` : `<span class="math">${fallback}</span>`;
  }

  function buildCodeBlockHtml(langRaw, codeStr, isPartial) {
    const lang = String(langRaw || '').trim().toLowerCase();
    const cleanCode = String(codeStr || '').replace(/\n$/, '');

    // 1. Mermaid diagram block
    if (lang === 'mermaid') {
      if (isPartial) {
        return `<div class="ai-diagram-box ai-diagram-loading"><div class="ai-diagram-head"><span>Mermaid 图示</span><span class="meta-inline">正在绘制…</span></div><pre class="ai-code-plain"><code>${escHtml(cleanCode)}</code></pre></div>`;
      }
      const key = hashStr(cleanCode);
      if (mermaidSvgCache[key]) {
        return `<div class="ai-diagram-box" data-mmd-done="1">${mermaidSvgCache[key]}</div>`;
      }
      return `<div class="ai-diagram-box" data-mermaid-key="${key}" data-mermaid-src="${escHtml(cleanCode)}"><div class="ai-diagram-head"><span>图示渲染中…</span></div><pre class="ai-code-plain"><code>${escHtml(cleanCode)}</code></pre></div>`;
    }

    // 2. SVG diagram block
    if ((lang === 'svg' || lang === 'xml') && /<svg[\s\S]*?<\/svg>/i.test(cleanCode)) {
      const safeSvg = sanitizeSvg(cleanCode);
      if (safeSvg) {
        return `<div class="ai-diagram-box ai-svg-box"><div class="ai-diagram-head"><span>示意图</span></div><div class="ai-diagram-svg">${safeSvg}</div></div>`;
      }
    }

    // 3. C / C++ highlighted code block vs ASCII / SQL / generic code block
    const isC = lang === 'c' || lang === 'cpp' || lang === 'c++' || lang === 'h';
    const isAsciiArt = !lang && /[┌┐└┘├┤┬┴┼─│═║╔╗╚╝╠╣╦╩╬▼▲▶◀→←↑↓]/.test(cleanCode);
    if (isAsciiArt) {
      return `<div class="ai-diagram-box ai-ascii-box"><div class="ai-diagram-head"><span>示意图</span><button type="button" class="btn btn-ghost btn-xs ai-code-copy">复制</button></div><pre class="ai-code-plain"><code>${escHtml(cleanCode)}</code></pre></div>`;
    }

    const body = (isC && window.CodeEditorEnhance)
      ? window.CodeEditorEnhance.highlightC(cleanCode)
      : escHtml(cleanCode);
    const label = lang ? lang.toUpperCase() : 'TEXT';
    return `<div class="ai-code-card"><div class="ai-code-head"><span>${escHtml(label)}</span><button type="button" class="ai-code-copy">复制</button></div><pre class="ai-code"><code>${body}</code></pre></div>`;
  }

  function renderMarkdown(md, isStreaming) {
    let src = String(md || '').replace(/\r\n/g, '\n');

    // Auto-close an unclosed trailing code fence while streaming so code/mermaid doesn't explode
    const fenceLines = src.match(/^[ \t]{0,3}```/gm);
    let hasPartialFence = false;
    if (fenceLines && fenceLines.length % 2 === 1) {
      hasPartialFence = true;
      src += '\n```';
    }

    const stashed = [];
    const stash = (html) => {
      const idx = stashed.length;
      stashed.push(html);
      return `@@AISTASH${idx}@@`;
    };

    // 1. Stash fenced code blocks (```lang ... ```) first so math/markdown never touch code
    const fenceRe = /^([ \t]{0,3})```([^\n]*)\n([\s\S]*?)^\1```[ \t]*$/gm;
    const matches = [...src.matchAll(fenceRe)];
    if (matches.length) {
      let out = '';
      let last = 0;
      matches.forEach((m, idx) => {
        out += src.slice(last, m.index);
        const isLastPartial = hasPartialFence && isStreaming && idx === matches.length - 1;
        out += '\n' + stash(buildCodeBlockHtml(m[2], m[3], isLastPartial)) + '\n';
        last = m.index + m[0].length;
      });
      out += src.slice(last);
      src = out;
    }

    // 2. Stash standalone inline <svg>...</svg> diagrams (sanitized)
    src = src.replace(/<svg\b[\s\S]*?<\/svg>/gi, (rawSvg) => {
      const safeSvg = sanitizeSvg(rawSvg);
      return safeSvg ? '\n' + stash(`<div class="ai-diagram-box ai-svg-box"><div class="ai-diagram-svg">${safeSvg}</div></div>`) + '\n' : rawSvg;
    });

    // 3. Stash inline code spans (`...` and ``...``)
    src = src.replace(/``([^`\n]+(?:`[^`\n]+)*)``/g, (_, c) => stash(`<code class="ai-inline-code">${escHtml(c.trim())}</code>`));
    src = src.replace(/`([^`\n]+)`/g, (_, c) => stash(`<code class="ai-inline-code">${escHtml(c)}</code>`));

    // 4. Stash ALL LaTeX math BEFORE Markdown parsing (prevents _ italic corruption & \\ stripping!)
    src = src.replace(/\\\$/g, '@@AIDOLLAR@@');
    // 4a. Display math: \[ ... \] and $$ ... $$
    src = src.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => '\n' + stash(renderTexExpr(tex, true)) + '\n');
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => '\n' + stash(renderTexExpr(tex, true)) + '\n');
    // 4b. Bare LaTeX environments (\begin{cases}...\end{cases}, \begin{aligned}...\end{aligned}, etc.)
    src = src.replace(/\\begin\{(aligned|align\*?|cases|matrix|pmatrix|bmatrix|vmatrix|Bmatrix|Vmatrix|array|equation\*?|gather\*?)\}[\s\S]+?\\end\{\1\}/g, (full) => '\n' + stash(renderTexExpr(full, true)) + '\n');
    // 4c. Inline math: \( ... \) and $ ... $
    src = src.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => stash(renderTexExpr(tex, false)));
    src = src.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (_, tex) => stash(renderTexExpr(tex, false)));
    src = src.replace(/@@AIDOLLAR@@/g, '$');

    // 5. Parse full GFM Markdown (tables, alignment, <br> in tables, nested lists, blockquotes, bold/italic/strike, links)
    let html = '';
    const mk = getMarked();
    if (mk) {
      html = mk.parse(src);
    } else {
      html = escHtml(src).replace(/\n/g, '<br>');
    }

    // 6. Restore stashed HTML iteratively (handles KaTeX/code nested inside tables/lists/bold)
    let prevHtml;
    do {
      prevHtml = html;
      html = html.replace(/@@AISTASH(\d+)@@/g, (_, i) => stashed[Number(i)]);
    } while (html !== prevHtml);

    // Unwrap <p> directly wrapping block containers (display math / diagrams / code cards / tables)
    html = html.replace(/<p>\s*(<div class="ai-(?:math-block|diagram-box|code-card|tbl-wrap)"[\s\S]*?<\/div>)\s*<\/p>/g, '$1');
    return html;
  }

  function renderThinkContent(reasoning, isStreaming) {
    if (!reasoning) return '';
    if (isStreaming) return escHtml(reasoning);
    let s = String(reasoning).replace(/\r\n/g, '\n');
    const stashed = [];
    const stash = (html) => {
      const idx = stashed.length;
      stashed.push(html);
      return `@@THSTASH${idx}@@`;
    };
    s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => stash(renderTexExpr(tex, false)));
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => stash(renderTexExpr(tex, false)));
    s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => stash(renderTexExpr(tex, false)));
    s = s.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (_, tex) => stash(renderTexExpr(tex, false)));
    let out = escHtml(s).replace(/\n/g, '<br>');
    out = out.replace(/@@THSTASH(\d+)@@/g, (_, i) => stashed[Number(i)]);
    return out;
  }

  function ensureShell() {
    let el = document.getElementById('aiTutorView');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'aiTutorView';
    el.className = 'ai-split-page hidden';
    el.setAttribute('aria-label', '大肥鱼讲题');
    document.body.appendChild(el);
    return el;
  }

  function showToast(text) {
    state.toastText = text;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    renderView();
    state.toastTimer = setTimeout(() => {
      state.toastText = '';
      renderView();
    }, 3200);
  }

  function formatQuotaPct(q) {
    if (!q || q.userUsedPct == null) return '今日已用 --%';
    const v = Number(q.userUsedPct) || 0;
    const display = v === 0 ? '0' : (v >= 10 || Number.isInteger(v) ? String(Math.round(v)) : v.toFixed(1));
    return `今日已用 ${display}%`;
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
      if (state.open) {
        const qEl = document.getElementById('aiQuotaLabel');
        if (qEl) qEl.textContent = formatQuotaPct(data);
      }
    } catch (_) {}
  }

  function threadKeyOf(q) {
    if (!q) return '';
    return Array.isArray(q._optOrder) ? `${q.uid}@${q._optOrder.join('')}` : q.uid;
  }

  function getThread(qOrKey) {
    const key = typeof qOrKey === 'string' ? qOrKey : threadKeyOf(qOrKey);
    if (!state.threads[key]) state.threads[key] = [];
    return state.threads[key];
  }

  async function sendQuestion(userText) {
    const q = state.currentQ;
    if (!q || state.streaming) return;
    const text = String(userText || '').trim();
    if (!text) return;

    const thread = getThread(q);
    thread.push({ role: 'user', content: text });
    const assistantMsg = { role: 'assistant', content: '', reasoning: '', streaming: true, error: false };
    thread.push(assistantMsg);

    state.streaming = true;
    state.abortCtrl = new AbortController();
    renderView(true);

    const payloadMessages = thread
      .slice(0, -1)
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
          if (errObj.userUsedPct != null) {
            state.quota = Object.assign({}, state.quota || {}, {
              userUsedPct: errObj.userUsedPct,
              globalUsedPct: errObj.globalUsedPct
            });
          }
        } catch (_) {}
        assistantMsg.content = errMsg;
        assistantMsg.error = true;
        assistantMsg.streaming = false;
        state.streaming = false;
        state.abortCtrl = null;
        renderView(true);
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
        assistantMsg.content = '网络异常，暂时连不上大肥鱼讲题服务。可点下方「复制题目去 DeepSeek 网页版」继续问。';
        assistantMsg.error = true;
      }
    } finally {
      assistantMsg.streaming = false;
      state.streaming = false;
      state.abortCtrl = null;
      renderView(true);
    }
  }

  function updateStreamingDom(msg) {
    const body = document.getElementById('aiDrawerBody');
    if (!body) return;
    const activeBubble = body.querySelector('.ai-msg-streaming');
    if (!activeBubble) {
      renderView(true);
      return;
    }
    const thinkBox = activeBubble.querySelector('.ai-think-body');
    const contentBox = activeBubble.querySelector('.ai-msg-content');
    if (msg.reasoning && thinkBox) {
      thinkBox.parentElement.classList.remove('hidden');
      thinkBox.textContent = msg.reasoning;
    }
    if (contentBox) {
      contentBox.innerHTML = msg.content ? renderMarkdown(msg.content, true) : '<span class="ai-typing">大肥鱼正在思考…</span>';
      hydrateRichBlocks(contentBox);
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

  function renderLeftQuestionHtml(q, ctx) {
    const isCode = q.type === 'coding' || q.type === 'bugfix';
    const showAns = !!(ctx && ctx.showAnswer);
    const userAns = (ctx && ctx.userAns) ? String(ctx.userAns).toUpperCase() : '';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const correctStr = String(q.answer || '').trim().toUpperCase();

    let optionsHtml = '';
    if (!isCode && Array.isArray(q.options) && q.options.length) {
      const hasTableOpt = q.options.some(o => /<table/i.test(String(o || '')));
      optionsHtml = `<div class="option-list${hasTableOpt ? ' option-grid-2' : ''}">` + q.options.map((opt, idx) => {
        const L = letters[idx];
        const isSel = userAns.indexOf(L) !== -1;
        const isRight = correctStr.indexOf(L) !== -1;
        const cls = ['opt-btn', 'locked'];
        if (showAns) {
          if (isRight) cls.push('opt-correct');
          else if (isSel && !isRight) cls.push('opt-wrong');
        } else if (isSel) {
          cls.push('selected');
        }
        return `
          <div class="${cls.join(' ')}">
            <span class="opt-key">${L}</span>
            <div class="opt-content">${opt}</div>
          </div>
        `;
      }).join('') + `</div>`;
    }

    let codeBlockHtml = '';
    if (isCode) {
      const tcs = q.testCases || [];
      if (tcs.length) {
        codeBlockHtml += `
          <div class="ai-left-block">
            <div class="ai-left-sec-title">测试样例（${tcs.length} 组）</div>
            <div class="ai-left-tc-list">
              ${tcs.map((tc, i) => `
                <div class="ai-left-tc">
                  <div class="meta-inline" style="margin-bottom:4px;">样例 ${i + 1}${tc.note ? ' · ' + escHtml(tc.note) : ''}</div>
                  <div class="ai-left-tc-grid">
                    <div><span class="meta-inline">输入</span><pre class="tc-pre">${escHtml(tc.input || '(无输入)')}</pre></div>
                    <div><span class="meta-inline">期望输出</span><pre class="tc-pre">${escHtml(tc.expectedOutput || '')}</pre></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }
      if (ctx && ctx.codeDraft && ctx.codeDraft.trim() && ctx.codeDraft.trim() !== (q.starterCode || '').trim()) {
        const draftHtml = window.CodeEditorEnhance ? window.CodeEditorEnhance.highlightC(ctx.codeDraft.trim()) : escHtml(ctx.codeDraft.trim());
        codeBlockHtml += `
          <details class="ai-ref-details">
            <summary>你当前编写的代码</summary>
            <pre class="c-ex-code c-ex-code-sm"><code>${draftHtml}</code></pre>
          </details>
        `;
      }
    }

    // Standard answer & explanation block
    const exp = q.explanation || {};
    const sc = isCode ? '' : String(exp.sc || exp.shortcut || '').trim();
    const st = String(exp.st || exp.standard || q.raw_expl || '').trim();
    const ansDisplay = isCode ? '' : (q.type === 'boolean' ? (q.answer === 'A' ? '正确（✓）' : '错误（×）') : String(q.answer || ''));

    let explInner = '';
    if (ansDisplay) {
      explInner += `<div style="margin-bottom:8px;font-size:14px;">标准答案：<strong style="color:var(--primary);">${escHtml(ansDisplay)}</strong>${userAns ? ` <span class="meta-inline">（你的选择：${escHtml(userAns)}）</span>` : ''}</div>`;
    }
    if (isCode) {
      if (st) explInner += `<div class="expl-block"><span class="expl-label lbl-idea">解题思路</span>${st}</div>`;
      if (q.referenceCode) {
        const refHtml = window.CodeEditorEnhance ? window.CodeEditorEnhance.highlightC(q.referenceCode.trim()) : escHtml(q.referenceCode.trim());
        explInner += `<div class="expl-block" style="margin-top:8px;"><div class="meta-inline" style="margin-bottom:4px;">标准参考代码</div><pre class="c-ex-code c-ex-code-sm"><code>${refHtml}</code></pre></div>`;
      }
    } else {
      if (sc && st) {
        explInner += `<div class="expl-block"><span class="expl-label lbl-shortcut">速解 / 特例</span>${escInlineMath(sc)}</div>`;
        explInner += `<div class="expl-block"><span class="expl-label lbl-standard">常规完整做法</span>${st}</div>`;
      } else if (st) {
        explInner += `<div class="expl-block"><span class="expl-label lbl-ans">原题解析</span>${st}</div>`;
      } else if (sc) {
        explInner += `<div class="expl-block"><span class="expl-label lbl-ans">原题解析</span>${escInlineMath(sc)}</div>`;
      }
    }

    const explSection = explInner
      ? (showAns
          ? `<div class="expl-box" style="margin-top:14px;">${explInner}</div>`
          : `<details class="ai-ref-details" style="margin-top:14px;"><summary>展开本题标准答案与原解析</summary><div style="margin-top:10px;">${explInner}</div></details>`)
      : '';

    const numLabel = ctx && ctx.qNum ? `第 ${ctx.qNum} 题` : '当前题目';
    return `
      <div class="ai-left-meta">
        <div class="q-badges">
          <span class="q-num-badge">${numLabel}</span>
          <span class="meta-inline">${typeLabel(q.type)}${q.score ? ` · ${q.score} 分` : ''}${q.subject ? ` · ${escHtml(q.subject)}` : ''}</span>
          ${q.customBadge ? `<span class="tag-accent">${escHtml(q.customBadge)}</span>` : ''}
          ${q.isSimulated ? `<span class="tag-warn">非真题原题</span>` : ''}
        </div>
        <span class="meta-inline">${escHtml(q.sourceLabel || '')}</span>
      </div>
      <div class="q-stem-body">${q.stem}</div>
      ${optionsHtml}
      ${codeBlockHtml}
      ${explSection}
    `;
  }

  function renderView(scrollToBottom) {
    const el = ensureShell();
    if (!state.open || !state.currentQ) {
      el.classList.add('hidden');
      document.body.classList.remove('ai-split-open');
      return;
    }
    el.classList.remove('hidden');
    document.body.classList.add('ai-split-open');

    const q = state.currentQ;
    const ctx = state.currentCtx || {};
    const isCode = q.type === 'coding' || q.type === 'bugfix';
    const thread = getThread(q);
    const quotaText = formatQuotaPct(state.quota);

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
                <div class="ai-think-body">${renderThinkContent(m.reasoning || '', m.streaming)}</div>
              </details>
              <div class="ai-msg-content ai-md">${m.content ? renderMarkdown(m.content, m.streaming) : '<span class="ai-typing">大肥鱼正在思考…</span>'}</div>
            </div>
          `;
        }).join('')
      : `
        <div class="ai-empty">
          <div class="ai-empty-title">大肥鱼讲题</div>
          <div class="ai-empty-sub">左侧保留原题与选项，右侧可直接问大肥鱼并就任何一步继续追问。</div>
          <div class="ai-starters">
            ${starters.map(s => `<button class="ai-starter-btn" data-ai-starter="${escHtml(s)}">${escHtml(s)}</button>`).join('')}
          </div>
        </div>
      `;

    const imgNote = hasImageOrSvg(q)
      ? `<div class="ai-notice">本题包含图片，纯文本接口看不到原图细节，追问图形连线可点底部「复制题目去 DeepSeek 网页版」附截图提问。</div>`
      : '';

    const leftScrollTop = document.getElementById('aiSplitLeft')?.scrollTop || 0;

    el.innerHTML = `
      <header class="ai-split-bar">
        <div class="ai-head-left">
          <button class="btn btn-sm" id="aiCloseBtn">← 返回刷题</button>
          <span class="ai-bar-crumb">${ctx.qNum ? `第 ${ctx.qNum} 题` : '当前题目'}${q.sourceLabel ? ' · ' + escHtml(q.sourceLabel) : ''}</span>
        </div>
        <div class="ai-head-right">
          <span class="ai-head-title">大肥鱼讲题</span>
          <select class="ai-model-sel" id="aiModelSel" ${state.streaming ? 'disabled' : ''}>
            <option value="deepseek-flash" ${state.model === 'deepseek-flash' ? 'selected' : ''}>V4-Flash（快 · 推荐）</option>
            <option value="deepseek-v4-pro" ${state.model === 'deepseek-v4-pro' ? 'selected' : ''}>V4-Pro（深度推理）</option>
          </select>
          <span class="meta-inline" id="aiQuotaLabel" title="今日使用进度，每日北京时间 0 点自动重置">${quotaText}</span>
          ${thread.length ? `<button class="btn btn-ghost btn-xs" id="aiClearBtn" ${state.streaming ? 'disabled' : ''}>清空对话</button>` : ''}
        </div>
      </header>

      <div class="ai-split-main">
        <section class="ai-split-left" id="aiSplitLeft">
          <div class="ai-left-card">${renderLeftQuestionHtml(q, ctx)}</div>
        </section>

        <section class="ai-split-right">
          ${imgNote}
          <div class="ai-drawer-body" id="aiDrawerBody">${messagesHtml}</div>
          ${state.toastText ? `<div class="ai-toast">${escHtml(state.toastText)}</div>` : ''}
          <div class="ai-drawer-foot">
            <div class="ai-input-wrap">
              <textarea class="ai-input" id="aiInput" rows="2" placeholder="哪里没看懂？直接问大肥鱼（Enter 发送）" ${state.streaming ? 'disabled' : ''}></textarea>
              ${state.streaming
                ? `<button class="btn btn-outline-danger btn-sm" id="aiStopBtn">停止</button>`
                : `<button class="btn btn-primary btn-sm" id="aiSendBtn">发送</button>`}
            </div>
            <div class="ai-foot-links">
              <button class="text-link-btn ai-web-btn" id="aiCopyWebBtn">复制题目去 DeepSeek 网页版 ↗</button>
              <span class="meta-inline">支持对回复继续追问</span>
            </div>
          </div>
        </section>
      </div>
    `;

    const leftEl = document.getElementById('aiSplitLeft');
    if (leftEl && leftScrollTop) leftEl.scrollTop = leftScrollTop;
    const body = document.getElementById('aiDrawerBody');
    if (body) {
      hydrateRichBlocks(body);
      if (scrollToBottom) body.scrollTop = body.scrollHeight;
    }

    document.getElementById('aiCloseBtn').onclick = () => close();
    const clearBtn = document.getElementById('aiClearBtn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.threads[threadKeyOf(q)] = [];
        renderView();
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
    renderView(true);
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
    const changed = !state.currentQ || threadKeyOf(state.currentQ) !== threadKeyOf(q);
    state.currentQ = q;
    state.currentCtx = ctx || null;
    if (changed) {
      if (state.abortCtrl) state.abortCtrl.abort();
      renderView(true);
    }
  }

  function close() {
    if (state.abortCtrl) state.abortCtrl.abort();
    state.open = false;
    renderView();
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && state.open) {
      close();
    }
  });

  window.AITutor = {
    open,
    close,
    syncQuestion,
    isOpen: () => state.open,
    apiUrl: API_URL
  };
})();
