/* 哈工大计算机复试机试刷题库 · 主前端逻辑（零依赖、离线/在线双兼容） */
(function () {
  'use strict';

  const STORAGE_KEY = 'hit_cs_retest_state_v1';
  const EXAM_DURATION_SEC = 2 * 60 * 60; // 2 小时倒计时

  // Persistent state
  let store = loadStore();
  // Global index of all questions by uid
  const Q_INDEX = {};

  // Current UI view state
  const ui = {
    tab: 'study',         // 'study' | 'mooc' | 'exams' | 'notebook'
    view: 'list',         // 'list' | 'study_detail' | 'chapters' | 'workspace'
    studySubject: null,   // 'c_lang' | 'db' | 'set_graph' | 'algebra_logic' | 'algo'
    studyCChapter: 0,     // index in window.STUDY_C_BOOK.chapters (0..10 => Ch 2..12)
    moocSubject: null,    // 'db' | 'set' | 'graph' | 'algebra' | 'c_textbook'
    orderMode: 'seq',     // 'seq' | 'random'
    notebookSub: 'mistakes', // 'mistakes' | 'favorites'
    notebookFilter: 'all',
    cEngine: store.cEngine || 'auto', // 'auto' | 'online' | 'offline'
    session: null
  };

  let examTimerId = null;

  /* ================= Storage ================= */
  function defaultStore() {
    return {
      favorites: [],
      mistakes: {},
      done: {},
      examHistory: {},
      cEngine: 'auto'
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultStore(), parsed || {});
    } catch (_) {
      return defaultStore();
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) { /* ignore quota error */ }
    updateNotebookBadge();
  }

  function isFav(uid) {
    return store.favorites.indexOf(uid) !== -1;
  }

  function toggleFav(uid) {
    const idx = store.favorites.indexOf(uid);
    if (idx === -1) {
      store.favorites.unshift(uid);
    } else {
      store.favorites.splice(idx, 1);
    }
    saveStore();
  }

  function recordResult(uid, isCorrect, userAns) {
    store.done[uid] = isCorrect ? 'correct' : 'wrong';
    if (!isCorrect) {
      const prev = store.mistakes[uid] || { count: 0 };
      store.mistakes[uid] = {
        count: prev.count + 1,
        lastWrongAt: Date.now(),
        lastUserAns: userAns || ''
      };
    }
    saveStore();
  }

  function removeMistake(uid) {
    delete store.mistakes[uid];
    saveStore();
  }

  function getCBookExamples(ch) {
    if (!ch) return [];
    if (Array.isArray(ch.units)) {
      const list = [];
      ch.units.forEach(u => {
        (u.examples || []).forEach(ex => list.push(ex));
      });
      return list;
    }
    return ch.examples || [];
  }

  /* ================= Indexing Data ================= */
  function buildIndex() {
    const moocOrder = ['db', 'set', 'graph', 'algebra', 'logic_math', 'algo', 'thinking', 'c_textbook', 'coding', 'bugfix'];
    for (const sk of moocOrder) {
      const bank = window.MOOC_BANKS && window.MOOC_BANKS[sk];
      if (!bank) continue;
      bank.chapters.forEach((ch, ci) => {
        ch.questions.forEach((q, qi) => {
          const uid = `mooc:${sk}:${q.id || (ci + '_' + qi)}`;
          q.uid = uid;
          q.sourceType = 'mooc';
          q.subjectKey = sk;
          q.subjectName = bank.name;
          q.sourceLabel = q.sourceLabelOverride || `${bank.name} · ${ch.title}`;
          q.score = q.score || (isCodingType(q.type) ? 20 : 2);
          Q_INDEX[uid] = q;
        });
      });
    }

    if (window.STUDY_C_BOOK && Array.isArray(window.STUDY_C_BOOK.chapters)) {
      window.STUDY_C_BOOK.chapters.forEach(ch => {
        getCBookExamples(ch).forEach(ex => {
          const uid = `cex:${ex.id}`;
          const mergeTag = ex.mergedNote ? ` <span class="pill pill-merged" style="margin-left:6px;">${escHtml(ex.mergedNote)}</span>` : '';
          Q_INDEX[uid] = {
            uid,
            id: ex.id,
            type: 'coding',
            score: 0,
            customBadge: ex.label,
            sourceType: 'mooc',
            subjectKey: 'c_textbook',
            subjectName: 'C 语言教材例题',
            sourceLabel: `C语言教材精讲 · ${ch.title} · ${ex.label}`,
            stem: `<p><strong>【${escHtml(ex.label)}】${escHtml(ex.title)}</strong>${mergeTag}</p>${ex.desc ? `<p>${escHtml(ex.desc)}</p>` : ''}<p style="font-size:13px;color:var(--muted);">提示：你可以从头自己编写练习，也可以点击上方「填入教材例题代码」直接运行、修改和评测！</p>`,
            starterCode: ex.starterCode || '#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n',
            referenceCode: ex.code,
            testCases: ex.testCases || [],
            isTextbookExample: true,
            explanation: {
              st: ex.note || '对照参考代码运行并观察输入输出变化。',
              sc: '',
              kp: [ch.title, ex.label]
            }
          };
        });
      });
    }

    const years = Object.keys(window.EXAM_PAPERS || {}).sort((a, b) => Number(b) - Number(a));
    for (const yr of years) {
      const paper = window.EXAM_PAPERS[yr];
      if (!paper) continue;
      paper.questions.forEach((q, qi) => {
        const uid = `exam:${yr}:${q.id || (qi + 1)}`;
        q.uid = uid;
        q.sourceType = 'exam';
        q.year = yr;
        q.subjectKey = 'exam_' + yr;
        q.subjectName = `${yr}年真题`;
        q.sourceLabel = `${yr}年机试真题 · ${q.subject || (isCodingType(q.type) ? 'C语言编程' : '综合')}`;
        Q_INDEX[uid] = q;
      });
    }
  }

  /* ================= Helpers ================= */
  function isCodingType(t) {
    return t === 'coding' || t === 'bugfix';
  }

  function typeLabel(t) {
    if (t === 'single') return '单选题';
    if (t === 'multiple') return '多选题';
    if (t === 'boolean') return '判断题';
    if (t === 'fill') return '填空题';
    if (t === 'coding') return 'C语言编程题';
    if (t === 'bugfix') return 'C语言改错题';
    return '选择题';
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(s) {
    return String(s || '')
      .replace(/<img[^>]*>/gi, '[图]')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '[矢量图]')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${r}`;
  }

  function normalizeAns(q, val) {
    if (val == null) return '';
    if (q.type === 'multiple') {
      const arr = Array.isArray(val) ? val : String(val).split('');
      return arr.map(x => x.trim().toUpperCase()).filter(Boolean).sort().join('');
    }
    if (q.type === 'fill') {
      return String(val)
        .trim()
        .replace(/[　\s]*[、；;,，]+[　\s]*/g, ' ')
        .replace(/[　\s]+/g, ' ')
        .toLowerCase();
    }
    return String(val).trim().toUpperCase();
  }

  function checkObjectiveCorrect(q, userVal) {
    const u = normalizeAns(q, userVal);
    if (!u) return false;
    if (q.type === 'fill') {
      const accepted = Array.isArray(q.answer) ? q.answer : String(q.answer || '').split('|');
      return accepted.some(a => normalizeAns(q, a) === u);
    }
    return u === normalizeAns(q, q.answer);
  }

  function updateNotebookBadge() {
    const el = document.getElementById('navNotebookCount');
    if (!el) return;
    const mCnt = Object.keys(store.mistakes).filter(u => Q_INDEX[u]).length;
    const fCnt = store.favorites.filter(u => Q_INDEX[u]).length;
    el.textContent = mCnt + fCnt;
  }

  /* ================= Modal ================= */
  function showModal(title, bodyHtml, buttons) {
    const bd = document.getElementById('modalBackdrop');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    const foot = document.getElementById('modalFooter');
    foot.innerHTML = '';
    buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.className = b.cls || 'btn';
      btn.textContent = b.text;
      btn.onclick = () => {
        closeModal();
        if (b.onClick) b.onClick();
      };
      foot.appendChild(btn);
    });
    bd.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }

  /* ================= Exam Timer ================= */
  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    updateTimerDisplay();
    examTimerId = setInterval(() => {
      if (!ui.session || ui.session.mode !== 'exam' || ui.session.examSubmitted) {
        stopExamTimer();
        return;
      }
      ui.session.remainingSec--;
      updateTimerDisplay();
      if (ui.session.remainingSec <= 0) {
        stopExamTimer();
        finishExam(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const bar = document.getElementById('examTimerBar');
    const clock = document.getElementById('examTimerClock');
    if (!ui.session || ui.session.mode !== 'exam' || ui.session.examSubmitted) return;
    clock.textContent = formatTime(ui.session.remainingSec);
    if (ui.session.remainingSec <= 600) {
      bar.classList.add('urgent');
    } else {
      bar.classList.remove('urgent');
    }
  }

  function syncTopbar() {
    const topbar = document.getElementById('topbar');
    const mainNav = document.getElementById('mainNav');
    const timerBar = document.getElementById('examTimerBar');
    const examActs = document.getElementById('examActions');
    const inActiveExam = ui.view === 'workspace' && ui.session && ui.session.mode === 'exam' && !ui.session.examSubmitted;

    if (inActiveExam) {
      topbar.classList.add('exam-mode-header');
      mainNav.classList.add('hidden');
      timerBar.classList.remove('hidden');
      examActs.classList.remove('hidden');
      updateTimerDisplay();
    } else {
      topbar.classList.remove('exam-mode-header');
      mainNav.classList.remove('hidden');
      timerBar.classList.add('hidden');
      examActs.classList.add('hidden');
    }

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === ui.tab);
    });
  }

  /* ================= Session Creation ================= */
  function startSession({ mode, title, subtitle, questions, backFn, examYear, orderMode }) {
    stopExamTimer();
    const list = (orderMode === 'random' && mode !== 'exam') ? shuffle(questions) : questions.slice();
    if (!list.length) {
      showModal('提示', '当前列表暂无题目。', [{ text: '知道了', cls: 'btn btn-primary' }]);
      return;
    }

    const codeDrafts = {};
    const customInputs = {};
    list.forEach(q => {
      if (isCodingType(q.type)) {
        codeDrafts[q.uid] = q.starterCode || '#include <stdio.h>\n\nint main() {\n    \n    return 0;\n}\n';
        customInputs[q.uid] = (q.testCases && q.testCases[0] && q.testCases[0].input) || '';
      }
    });

    ui.view = 'workspace';
    ui.session = {
      mode,              // 'practice' | 'recite' | 'exam'
      title,
      subtitle: subtitle || '',
      questions: list,
      origQuestions: questions.slice(),
      index: 0,
      backFn,
      examYear: examYear || null,
      orderMode: orderMode || 'seq',
      selected: {},      // uid -> string (single/boolean/fill) or array (multiple)
      confirmed: {},     // uid -> boolean (practice mode)
      codeDrafts,        // uid -> string
      customInputs,      // uid -> string
      customOutputs: {}, // uid -> { ok, text, engine, elapsed, isErr }
      tcResults: {},     // uid -> { passed, total, results }
      showCodeRef: {},   // uid -> boolean (practice mode toggle)
      runningCode: false,
      // Exam specific
      remainingSec: EXAM_DURATION_SEC,
      startedAt: Date.now(),
      examSubmitted: false,
      examSummary: null
    };

    if (mode === 'exam') {
      startExamTimer();
    }
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function finishExam(autoTriggered) {
    const s = ui.session;
    if (!s || s.mode !== 'exam' || s.examSubmitted) return;
    stopExamTimer();
    s.examSubmitted = true;

    let totalScore = 0;
    let earnedScore = 0;
    let objTotal = 0, objEarned = 0, objCorrect = 0, objCount = 0;
    let codeTotal = 0, codeEarned = 0, codeCount = 0;
    const itemGrades = {};

    s.questions.forEach(q => {
      const pts = q.score || (isCodingType(q.type) ? 20 : 2);
      totalScore += pts;
      if (isCodingType(q.type)) {
        codeCount++;
        codeTotal += pts;
        const tcr = s.tcResults[q.uid];
        if (tcr && tcr.total > 0) {
          const got = Math.round((pts * tcr.passed) / tcr.total);
          codeEarned += got;
          earnedScore += got;
          itemGrades[q.uid] = {
            status: tcr.passed === tcr.total ? 'correct' : (tcr.passed > 0 ? 'partial' : 'wrong'),
            earned: got,
            max: pts
          };
          recordResult(q.uid, tcr.passed === tcr.total, `${tcr.passed}/${tcr.total}`);
        } else {
          itemGrades[q.uid] = { status: 'wrong', earned: 0, max: pts };
        }
      } else {
        objCount++;
        objTotal += pts;
        const userAns = normalizeAns(q, s.selected[q.uid]);
        const ok = checkObjectiveCorrect(q, s.selected[q.uid]);
        if (ok) {
          objCorrect++;
          objEarned += pts;
          earnedScore += pts;
          itemGrades[q.uid] = { status: 'correct', earned: pts, max: pts };
          recordResult(q.uid, true, userAns);
        } else {
          itemGrades[q.uid] = { status: 'wrong', earned: 0, max: pts };
          if (userAns) {
            recordResult(q.uid, false, userAns);
          }
        }
      }
    });

    const usedSec = Math.max(1, EXAM_DURATION_SEC - s.remainingSec);
    s.examSummary = {
      totalScore,
      earnedScore,
      objTotal,
      objEarned,
      objCorrect,
      objCount,
      codeTotal,
      codeEarned,
      codeCount,
      usedSec,
      itemGrades,
      autoTriggered: !!autoTriggered
    };

    if (s.examYear) {
      const prev = store.examHistory[s.examYear];
      store.examHistory[s.examYear] = {
        bestScore: prev ? Math.max(prev.bestScore, earnedScore) : earnedScore,
        totalScore,
        lastScore: earnedScore,
        lastDate: new Date().toLocaleDateString('zh-CN'),
        lastDurationSec: usedSec
      };
      saveStore();
    }

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ================= Render Root ================= */
  function render() {
    syncTopbar();
    const root = document.getElementById('appRoot');
    if (ui.view === 'workspace' && ui.session) {
      renderWorkspace(root);
      return;
    }
    if (ui.tab === 'study') {
      if (ui.view === 'study_detail' && ui.studySubject) {
        renderStudyDetail(root, ui.studySubject);
      } else {
        renderStudyHome(root);
      }
    } else if (ui.tab === 'mooc') {
      if (ui.view === 'chapters' && ui.moocSubject) {
        renderMoocChapters(root, ui.moocSubject);
      } else {
        renderMoocHome(root);
      }
    } else if (ui.tab === 'exams') {
      renderExamsList(root);
    } else if (ui.tab === 'notebook') {
      renderNotebook(root);
    }
  }

  /* ================= View: Study Guide (基础学习) ================= */
  function renderStudyHome(root) {
    const guide = window.STUDY_GUIDE;
    if (!guide) {
      ui.tab = 'mooc';
      renderMoocHome(root);
      return;
    }
    const ov = guide.overview || {};
    const cardsHtml = (guide.subjects || []).map((s, idx) => {
      const vCnt = (s.videos || []).length;
      const dCnt = (s.docs || []).length;
      let countMeta = `<span>${vCnt ? `${vCnt} 个推荐网课` : '考前速成路线'}</span><span>·</span><span>${dCnt} 份在线资料</span>`;
      let arrowText = '查看路线与资料 →';
      if (s.kind === 'c_book' && window.STUDY_C_BOOK) {
        const chCnt = window.STUDY_C_BOOK.chapters.length;
        const exCnt = window.STUDY_C_BOOK.chapters.reduce((a, c) => a + getCBookExamples(c).length, 0);
        const tbBank = window.MOOC_BANKS && window.MOOC_BANKS.c_textbook;
        const tbCnt = tbBank ? tbBank.chapters.reduce((a, c) => a + c.questions.length, 0) : 0;
        countMeta = `<span>第 2～12 章（${chCnt} 章精讲）</span><span>·</span><span>${exCnt} 道教材例题在线运行</span><span>·</span><span>${tbCnt} 道课后编程改错</span>`;
        arrowText = '进入 C 语言精讲 →';
      }
      return `
        <div class="study-card ${s.featured ? 'study-card-featured' : ''}" data-study-subj="${escHtml(s.id)}">
          <div class="study-card-top">
            <div class="study-card-title">
              <span class="study-step-num">${idx + 1}</span>
              <span>${escHtml(s.name)}</span>
            </div>
            <span class="pill ${s.featured ? 'pill-26' : ''}">${escHtml(s.scoreBadge)}</span>
          </div>
          <div class="study-card-priority">${escHtml(s.priorityBadge)}</div>
          <p class="study-card-desc">${escHtml(s.shortDesc)}</p>
          <div class="study-card-foot">
            <div class="study-card-counts">${countMeta}</div>
            <span class="study-card-arrow">${arrowText}</span>
          </div>
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">基础学习 · 机试路线与资料</h1>
          <p class="page-desc">按科目整理学习路线、B 站配套网课与整合版复习资料（PPT 均已转成高清 PDF，点开即可在线查看）</p>
        </div>
      </div>

      <div class="study-overview-card">
        <div class="study-ov-title">${escHtml(ov.title || '')}</div>
        <p class="study-ov-text">${escHtml(ov.summary || '')}</p>
        <div class="study-ov-coding">
          <span class="expl-label lbl-idea">编程建议</span>
          <span>${escHtml(ov.codingTip || '')}</span>
          ${ov.sseUrl ? `<a class="study-inline-link" href="${escHtml(ov.sseUrl)}" target="_blank" rel="noopener">打开哈工大作业系统 (SSE) ↗</a>` : ''}
        </div>
        <div class="study-ov-actions">
          <button class="btn btn-primary btn-sm" id="btnStudyGoMooc">前往 MOOC 与专项刷题</button>
          <button class="btn btn-soft btn-sm" id="btnStudyGoCode">直达 C 语言编程题（含 26 真题）</button>
          <button class="btn btn-sm" id="btnStudyGoExams">前往历年真题模考</button>
        </div>
      </div>

      <div class="study-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('.study-card').forEach(el => {
      el.onclick = () => {
        ui.studySubject = el.dataset.studySubj;
        ui.view = 'study_detail';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });

    const goMooc = document.getElementById('btnStudyGoMooc');
    if (goMooc) goMooc.onclick = () => { ui.tab = 'mooc'; ui.view = 'list'; render(); };
    const goExams = document.getElementById('btnStudyGoExams');
    if (goExams) goExams.onclick = () => { ui.tab = 'exams'; ui.view = 'list'; render(); };
    const goCode = document.getElementById('btnStudyGoCode');
    if (goCode) goCode.onclick = () => {
      const bank = window.MOOC_BANKS && window.MOOC_BANKS.coding;
      if (!bank) return;
      ui.tab = 'mooc';
      startSession({
        mode: 'practice',
        title: `${bank.name} · 做题模式`,
        subtitle: '历年真题汇编',
        questions: bank.chapters.flatMap(c => c.questions),
        orderMode: 'seq',
        backFn: () => { ui.tab = 'study'; ui.view = 'list'; render(); }
      });
    };
  }

  function renderStudyDetail(root, subjId) {
    const guide = window.STUDY_GUIDE;
    const subjects = (guide && guide.subjects) || [];
    const s = subjects.find(x => x.id === subjId);
    if (!s) {
      ui.view = 'list';
      renderStudyHome(root);
      return;
    }

    if (s.kind === 'c_book' && window.STUDY_C_BOOK) {
      renderStudyCBook(root, s, subjects);
      return;
    }

    const switchPills = subjects.map(x => `
      <button class="seg-btn ${x.id === s.id ? 'active' : ''}" data-study-switch="${escHtml(x.id)}">${escHtml(x.id === 'c_lang' ? 'C 语言' : x.name)}</button>
    `).join('');

    const stepsHtml = (s.roadmap || []).map((step, i) => `
      <div class="roadmap-step">
        <span class="roadmap-idx">${i + 1}</span>
        <div class="roadmap-text">${escHtml(step)}</div>
      </div>
    `).join('');

    const practiceBtnsHtml = (s.practiceLinks || []).map((pl, i) => `
      <button class="btn btn-soft btn-sm" data-study-prac="${i}">${escHtml(pl.label)} →</button>
    `).join('');

    const videosHtml = (s.videos || []).length
      ? (s.videos || []).map(v => `
          <a class="resource-card resource-video" href="${escHtml(v.url)}" target="_blank" rel="noopener">
            <div class="res-icon res-icon-video">▶</div>
            <div class="res-body">
              <div class="res-title">${escHtml(v.title)} <span class="pill pill-muted" style="margin-left:6px;">${escHtml(v.platform || 'Bilibili')}</span></div>
              <div class="res-desc">${escHtml(v.note || '')}</div>
            </div>
            <span class="btn btn-primary btn-xs">打开网课 ↗</span>
          </a>
        `).join('')
      : `<div class="study-empty-video">本模块无需额外刷长网课，考前精读下方《复试纯概念速成手册》并刷完本站算法真题专项即可高效拿分。</div>`;

    const docsHtml = (s.docs || []).map(d => `
      <div class="resource-card resource-doc">
        <a class="res-main-link" href="${escHtml(d.url)}" target="_blank" rel="noopener">
          <div class="res-icon res-icon-pdf">PDF</div>
          <div class="res-body">
            <div class="res-title">
              ${escHtml(d.title)}
              ${d.tag ? `<span class="pill ${d.tag.includes('必看') ? 'pill-26' : ''}" style="margin-left:6px;">${escHtml(d.tag)}</span>` : ''}
            </div>
            <div class="res-meta">${escHtml(d.meta || '')}${d.desc ? ' · ' + escHtml(d.desc) : ''}</div>
          </div>
        </a>
        <div class="res-actions">
          <a class="btn btn-primary btn-xs" href="${escHtml(d.url)}" target="_blank" rel="noopener">在线查看</a>
          <a class="btn btn-xs" href="${escHtml(d.url)}" download="${escHtml(d.downloadName || d.title + '.pdf')}">下载</a>
        </div>
      </div>
    `).join('');

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">${escHtml(s.name)} · 学习路线与资料</h1>
          <p class="page-desc">${escHtml(s.scoreBadge)} · ${escHtml(s.priorityBadge)}</p>
        </div>
        <button class="btn btn-sm" id="btnBackStudy">← 返回基础学习</button>
      </div>

      <div class="toolbar-card">
        <div style="font-size:13.5px;color:var(--text-2);font-weight:600;">快速切换科目：</div>
        <div class="segmented">${switchPills}</div>
      </div>

      <div class="study-section-card">
        <div class="study-sec-head">
          <h2>一、怎么学（备考路线）</h2>
          <span class="pill">${escHtml(s.scoreBadge)}</span>
        </div>
        <div class="roadmap-list">${stepsHtml}</div>
        ${practiceBtnsHtml ? `<div class="study-prac-row">${practiceBtnsHtml}</div>` : ''}
      </div>

      <div class="study-section-card">
        <div class="study-sec-head">
          <h2>二、推荐网课链接</h2>
          <span class="pill pill-muted">点击新标签页播放</span>
        </div>
        <div class="resource-list">${videosHtml}</div>
      </div>

      <div class="study-section-card">
        <div class="study-sec-head">
          <h2>三、复习资料（点开即可在线查看）</h2>
          <span class="pill pill-muted">共 ${(s.docs || []).length} 份 PDF</span>
        </div>
        <div class="resource-list">${docsHtml}</div>
      </div>
    `;

    document.getElementById('btnBackStudy').onclick = () => {
      ui.view = 'list';
      ui.studySubject = null;
      render();
    };

    root.querySelectorAll('[data-study-switch]').forEach(btn => {
      btn.onclick = () => {
        ui.studySubject = btn.dataset.studySwitch;
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });

    root.querySelectorAll('[data-study-prac]').forEach(btn => {
      btn.onclick = () => {
        const pl = (s.practiceLinks || [])[Number(btn.dataset.studyPrac)];
        if (!pl) return;
        if (pl.action === 'mooc_chapters') {
          ui.tab = 'mooc';
          ui.moocSubject = pl.target;
          ui.view = 'chapters';
          render();
          window.scrollTo({ top: 0, behavior: 'instant' });
        } else if (pl.action === 'mooc_flat') {
          const bank = window.MOOC_BANKS && window.MOOC_BANKS[pl.target];
          if (!bank) return;
          ui.tab = 'mooc';
          startSession({
            mode: 'practice',
            title: `${bank.name} · 做题模式`,
            subtitle: '历年真题汇编',
            questions: bank.chapters.flatMap(c => c.questions),
            orderMode: 'seq',
            backFn: () => { ui.tab = 'study'; ui.view = 'study_detail'; ui.studySubject = s.id; render(); }
          });
        }
      };
    });
  }

  function renderStudyCBook(root, subjMeta, subjects) {
    const book = window.STUDY_C_BOOK;
    const chapters = book.chapters || [];
    if (ui.studyCChapter < 0 || ui.studyCChapter >= chapters.length) ui.studyCChapter = 0;
    const ch = chapters[ui.studyCChapter];
    const tbBank = window.MOOC_BANKS && window.MOOC_BANKS.c_textbook;
    const exCh = tbBank ? tbBank.chapters.find(c => c.id === ch.exChapterId) : null;
    const exChCount = exCh ? exCh.questions.length : 0;

    const switchPills = subjects.map(x => `
      <button class="seg-btn ${x.id === subjMeta.id ? 'active' : ''}" data-study-switch="${escHtml(x.id)}">${escHtml(x.id === 'c_lang' ? 'C 语言' : x.name)}</button>
    `).join('');

    const chTabsHtml = chapters.map((c, idx) => `
      <button class="c-ch-tab ${idx === ui.studyCChapter ? 'active' : ''}" data-c-ch="${idx}">
        <span class="c-ch-num">第${c.chNum}章</span>
        <span class="c-ch-name">${escHtml(c.title.replace(/^第\s*\d+\s*章\s*/, ''))}</span>
      </button>
    `).join('');

    const chapterExamples = getCBookExamples(ch);
    const units = Array.isArray(ch.units)
      ? ch.units
      : [
          ...(ch.sections || []).map((sec, idx) => ({ anchor: `s${ch.chNum}-${idx + 1}`, title: sec.title, html: sec.html, examples: [] })),
          { anchor: `s${ch.chNum}-ex`, title: '教材经典例题', html: '', examples: ch.examples || [] }
        ];

    const renderExCard = (ex, globalIdx) => `
      <div class="c-ex-card">
        <div class="c-ex-head">
          <div class="c-ex-title-wrap">
            <span class="pill pill-26">${escHtml(ex.label)}</span>
            ${ex.mergedNote ? `<span class="pill pill-merged">${escHtml(ex.mergedNote)}</span>` : ''}
            <h3 class="c-ex-title">${escHtml(ex.title)}</h3>
          </div>
          <span class="pill pill-muted">${(ex.testCases || []).length} 组验证样例</span>
        </div>
        ${ex.desc ? `<p class="c-ex-desc">${escHtml(ex.desc)}</p>` : ''}
        <pre class="c-ex-code"><code>${escHtml(ex.code.trim())}</code></pre>
        ${ex.note ? `<div class="c-ex-note"><span class="expl-label lbl-idea">要点</span>${ex.note}</div>` : ''}
        <div class="c-ex-actions">
          <button class="btn btn-primary btn-sm" data-run-cex="${globalIdx}">▶ 去编写并运行 ${escHtml(ex.label)}</button>
        </div>
      </div>
    `;

    const secTocHtml = units.map(u => {
      const cnt = (u.examples || []).length;
      return `
        <button class="c-sec-toc-link" data-jump-anchor="${escHtml(u.anchor)}">
          <span>${escHtml(u.title)}</span>
          ${cnt ? `<span class="c-sec-toc-cnt">${cnt}例</span>` : ''}
        </button>
      `;
    }).join('');

    let runningExIdx = 0;
    const unitsHtml = units.map(u => {
      const uExs = u.examples || [];
      const uExCardsHtml = uExs.map(ex => renderExCard(ex, runningExIdx++)).join('');
      return `
        <div class="study-section-card c-unit-card" id="${escHtml(u.anchor)}">
          <div class="study-sec-head">
            <h2>${escHtml(u.title)}</h2>
            <span class="pill ${uExs.length ? '' : 'pill-muted'}">${uExs.length ? `含 ${uExs.length} 道实操例题` : `第 ${ch.chNum} 章精要`}</span>
          </div>
          ${u.html ? `<div class="c-sec-body">${u.html}</div>` : ''}
          ${uExs.length ? `
            <div class="c-unit-examples">
              <div class="c-unit-ex-label">本节配套例题（先读懂代码与要点，再点按钮编写并运行）：</div>
              <div class="c-ex-list">${uExCardsHtml}</div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const prevCh = ui.studyCChapter > 0 ? chapters[ui.studyCChapter - 1] : null;
    const nextCh = ui.studyCChapter < chapters.length - 1 ? chapters[ui.studyCChapter + 1] : null;
    const sseUrl = window.STUDY_GUIDE && window.STUDY_GUIDE.overview && window.STUDY_GUIDE.overview.sseUrl;

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">${escHtml(book.title)}</h1>
          <p class="page-desc">${escHtml(book.subtitle)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${sseUrl ? `<a class="btn btn-soft btn-sm" href="${escHtml(sseUrl)}" target="_blank" rel="noopener">哈工大 SSE 作业系统 ↗</a>` : ''}
          <button class="btn btn-sm" id="btnBackStudyC">← 返回基础学习</button>
        </div>
      </div>

      <div class="toolbar-card">
        <div style="font-size:13.5px;color:var(--text-2);font-weight:600;">快速切换科目：</div>
        <div class="segmented">${switchPills}</div>
      </div>

      <div class="c-chapter-nav-card">
        <div class="c-chapter-nav-head">
          <span class="c-chapter-nav-label">教材章节（第 2～12 章）：</span>
          <button class="btn btn-soft btn-xs" id="btnGoAllCEx">查看全部 C 语言课后题目录（88 题） →</button>
        </div>
        <div class="c-chapter-tabs">${chTabsHtml}</div>
      </div>

      <div class="c-ch-banner">
        <div>
          <div class="c-ch-banner-title">${escHtml(ch.title)}</div>
          <div class="c-ch-banner-sub">${escHtml(ch.subtitle)} · 共 ${units.length} 节 · ${chapterExamples.length} 道可运行实操例题</div>
        </div>
        ${exCh ? `<button class="btn btn-primary btn-sm" id="btnTopJumpEx">直达本章课后题（${exChCount} 题） →</button>` : ''}
      </div>

      <div class="c-sec-toc">
        <span class="c-sec-toc-title">本章小节导航：</span>
        <div class="c-sec-toc-list">${secTocHtml}</div>
      </div>

      ${unitsHtml}

      <div class="c-ch-footer-cta">
        <div class="c-ch-cta-info">
          <div class="c-ch-cta-title">第 ${ch.chNum} 章知识点学完了？趁热打铁刷本章课后题！</div>
          <div class="c-ch-cta-desc">已同步收录教材《习题 ${ch.chNum}》中的全部编程题与改错题（共 ${exChCount} 题），支持在线/离线 C 编译与样例自动评测。</div>
        </div>
        <div class="c-ch-cta-btns">
          ${exCh ? `<button class="btn btn-primary" id="btnBottomJumpEx">去刷第 ${ch.chNum} 章课后题（${exChCount} 题） →</button>` : ''}
          ${exCh ? `<button class="btn btn-soft" id="btnBottomReciteEx">看本章参考代码</button>` : ''}
        </div>
      </div>

      <div class="c-ch-pager">
        <button class="btn btn-sm" id="btnPrevCCh" ${prevCh ? '' : 'disabled'}>← ${prevCh ? escHtml(prevCh.title) : '已是首章'}</button>
        <button class="btn btn-sm" id="btnNextCCh" ${nextCh ? '' : 'disabled'}>${nextCh ? escHtml(nextCh.title) : '已是末章'} →</button>
      </div>
    `;

    root.querySelectorAll('[data-jump-anchor]').forEach(btn => {
      btn.onclick = () => {
        const target = document.getElementById(btn.dataset.jumpAnchor);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    document.getElementById('btnBackStudyC').onclick = () => {
      ui.view = 'list';
      ui.studySubject = null;
      render();
    };
    root.querySelectorAll('[data-study-switch]').forEach(btn => {
      btn.onclick = () => {
        ui.studySubject = btn.dataset.studySwitch;
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });
    root.querySelectorAll('[data-c-ch]').forEach(btn => {
      btn.onclick = () => {
        ui.studyCChapter = Number(btn.dataset.cCh);
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });

    const goAllBtn = document.getElementById('btnGoAllCEx');
    if (goAllBtn) {
      goAllBtn.onclick = () => {
        ui.tab = 'mooc';
        ui.moocSubject = 'c_textbook';
        ui.view = 'chapters';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    }

    const openChapterExercises = (mode) => {
      if (!exCh) return;
      ui.tab = 'mooc';
      ui.moocSubject = 'c_textbook';
      startSession({
        mode,
        title: `C 语言课后题 · ${exCh.title}`,
        subtitle: mode === 'recite' ? '背题 / 参考代码' : '编程与改错实战',
        questions: exCh.questions,
        orderMode: 'seq',
        backFn: () => {
          ui.tab = 'study';
          ui.studySubject = 'c_lang';
          ui.view = 'study_detail';
          render();
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      });
    };

    const topJump = document.getElementById('btnTopJumpEx');
    if (topJump) topJump.onclick = () => openChapterExercises('practice');
    const botJump = document.getElementById('btnBottomJumpEx');
    if (botJump) botJump.onclick = () => openChapterExercises('practice');
    const botRecite = document.getElementById('btnBottomReciteEx');
    if (botRecite) botRecite.onclick = () => openChapterExercises('recite');

    root.querySelectorAll('[data-run-cex]').forEach(btn => {
      btn.onclick = () => {
        const exIdx = Number(btn.dataset.runCex);
        const exQs = chapterExamples.map(ex => Q_INDEX[`cex:${ex.id}`]).filter(Boolean);
        startSession({
          mode: 'practice',
          title: `教材例题实操 · ${ch.title}`,
          subtitle: '在线编写与运行教材例题',
          questions: exQs,
          orderMode: 'seq',
          backFn: () => {
            ui.tab = 'study';
            ui.studySubject = 'c_lang';
            ui.view = 'study_detail';
            render();
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        });
        ui.session.index = exIdx;
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });

    const prevBtn = document.getElementById('btnPrevCCh');
    if (prevBtn && prevCh) prevBtn.onclick = () => { ui.studyCChapter--; render(); window.scrollTo({ top: 0, behavior: 'instant' }); };
    const nextBtn = document.getElementById('btnNextCCh');
    if (nextBtn && nextCh) nextBtn.onclick = () => { ui.studyCChapter++; render(); window.scrollTo({ top: 0, behavior: 'instant' }); };
  }

  /* ================= View: MOOC Home ================= */
  function renderMoocHome(root) {
    const displayOrder = ['db', 'set', 'graph', 'algebra', 'logic_math', 'algo', 'thinking', 'c_textbook', 'coding', 'bugfix'];
    const chapteredKeys = ['db', 'set', 'graph', 'algebra', 'c_textbook'];
    const flatKeys = ['logic_math', 'algo', 'thinking', 'coding', 'bugfix'];
    const subjects = displayOrder.map(k => window.MOOC_BANKS[k]).filter(Boolean);
    let theoryQ = 0, flatQ = 0;
    chapteredKeys.forEach(k => {
      const s = window.MOOC_BANKS[k];
      if (s) s.chapters.forEach(c => { theoryQ += c.questions.length; });
    });
    flatKeys.forEach(k => {
      const s = window.MOOC_BANKS[k];
      if (s) s.chapters.forEach(c => { flatQ += c.questions.length; });
    });
    const mCnt = Object.keys(store.mistakes).filter(u => Q_INDEX[u]).length;
    const fCnt = store.favorites.filter(u => Q_INDEX[u]).length;
    const examYears = Object.keys(window.EXAM_PAPERS || {}).length;

    let cardsHtml = '';
    subjects.forEach(s => {
      let sTot = 0, sOk = 0;
      s.chapters.forEach(c => c.questions.forEach(q => {
        sTot++;
        if (store.done[q.uid] === 'correct') sOk++;
      }));
      const pct = sTot ? Math.round((sOk * 100) / sTot) : 0;
      const metaPill = s.flat
        ? `${s.highlightPill ? `<span class="pill pill-26">${escHtml(s.highlightPill)}</span>` : ''}<span class="pill">${sTot} 题</span>`
        : `${s.highlightPill ? `<span class="pill pill-26">${escHtml(s.highlightPill)}</span>` : ''}<span class="pill">${s.chapters.length} 章节 · ${sTot} 题</span>`;
      const flatBtns = s.flat ? `
          <div class="subject-flat-actions">
            <button class="btn btn-primary btn-sm" data-flat-subj="${s.id}" data-flat-mode="practice">做题模式</button>
            <button class="btn btn-soft btn-sm" data-flat-subj="${s.id}" data-flat-mode="recite">背题模式</button>
          </div>` : '';
      cardsHtml += `
        <div class="subject-card" data-subj="${s.id}">
          <div class="subject-top">
            <div class="subject-name">${escHtml(s.name)}</div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${metaPill}</div>
          </div>
          <p class="subject-desc">${escHtml(s.desc)}</p>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="subject-foot">
            <span>已掌握 ${sOk} / ${sTot} 题</span>
            <span>进度 ${pct}%</span>
          </div>
          ${flatBtns}
        </div>
      `;
    });

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">MOOC 与真题专项刷题</h1>
          <p class="page-desc">数据库、集合论、图论与近世代数按章节精刷；数理逻辑、算法、逻辑分析与 C 语言代码题按历年真题汇编直刷</p>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-card">
          <div class="stat-label">MOOC / 教材章节题</div>
          <div class="stat-val">${theoryQ}<span>题</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">真题专项汇编</div>
          <div class="stat-val">${flatQ}<span>题</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">历年机试真题</div>
          <div class="stat-val">${examYears}<span>套</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">错题 / 收藏</div>
          <div class="stat-val">${mCnt}<span>/</span>${fCnt}</div>
        </div>
      </div>

      <div class="subject-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('[data-flat-subj]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const sid = btn.dataset.flatSubj;
        const mode = btn.dataset.flatMode;
        const bank = window.MOOC_BANKS[sid];
        if (!bank) return;
        const allQs = bank.chapters.flatMap(c => c.questions);
        startSession({
          mode,
          title: `${bank.name} · ${mode === 'recite' ? '背题模式' : '做题模式'}`,
          subtitle: '历年真题汇编',
          questions: allQs,
          orderMode: 'seq',
          backFn: () => { ui.view = 'list'; ui.tab = 'mooc'; render(); }
        });
      };
    });

    root.querySelectorAll('.subject-card').forEach(el => {
      el.onclick = () => {
        const sid = el.dataset.subj;
        const bank = window.MOOC_BANKS[sid];
        if (bank && bank.flat) {
          const allQs = bank.chapters.flatMap(c => c.questions);
          startSession({
            mode: 'practice',
            title: `${bank.name} · 做题模式`,
            subtitle: '历年真题汇编',
            questions: allQs,
            orderMode: 'seq',
            backFn: () => { ui.view = 'list'; ui.tab = 'mooc'; render(); }
          });
          return;
        }
        ui.moocSubject = sid;
        ui.view = 'chapters';
        render();
      };
    });
  }

  /* ================= View: MOOC Chapters ================= */
  function renderMoocChapters(root, subjKey) {
    const bank = window.MOOC_BANKS[subjKey];
    if (!bank) {
      ui.view = 'list';
      render();
      return;
    }
    const allSubjQs = bank.chapters.flatMap(c => c.questions);

    let chapHtml = '';
    bank.chapters.forEach((ch, idx) => {
      const tot = ch.questions.length;
      const ok = ch.questions.filter(q => store.done[q.uid] === 'correct').length;
      const pct = tot ? Math.round((ok * 100) / tot) : 0;
      chapHtml += `
        <div class="chapter-card">
          <div class="chapter-head">
            <div class="chapter-title">${escHtml(ch.title)}</div>
            <span class="pill pill-muted">${tot} 题</span>
          </div>
          <div class="chapter-meta">已掌握 ${ok} / ${tot} 题（${pct}%）</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="chapter-actions">
            <button class="btn btn-primary btn-sm" data-act="practice" data-ci="${idx}">做题模式</button>
            <button class="btn btn-soft btn-sm" data-act="recite" data-ci="${idx}">背题模式</button>
          </div>
        </div>
      `;
    });

    const chapDesc = subjKey === 'c_textbook'
      ? `共 ${bank.chapters.length} 个章节（第 2～12 章）、${allSubjQs.length} 道教材课后编程题与改错题，支持在线/离线 C 编译评测`
      : `共 ${bank.chapters.length} 个章节、${allSubjQs.length} 道客观题，每章不少于 5 题`;

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">${escHtml(bank.name)} · 章节练习</h1>
          <p class="page-desc">${chapDesc}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${subjKey === 'c_textbook' ? `<button class="btn btn-sm" id="btnJumpCStudy">📖 返回 C 语言教材精讲</button>` : ''}
          <button class="btn btn-sm" id="btnBackMooc">← 返回科目列表</button>
          <button class="btn btn-primary btn-sm" id="btnAllPractice">全科刷题</button>
          <button class="btn btn-soft btn-sm" id="btnAllRecite">全科背题</button>
        </div>
      </div>

      <div class="toolbar-card">
        <div style="font-size:13.5px;color:var(--text-2);font-weight:600;">出题顺序设置：</div>
        <div class="segmented">
          <button class="seg-btn ${ui.orderMode === 'seq' ? 'active' : ''}" data-ord="seq">顺序刷题</button>
          <button class="seg-btn ${ui.orderMode === 'random' ? 'active' : ''}" data-ord="random">随机刷题</button>
        </div>
      </div>

      <div class="chapter-grid">${chapHtml}</div>
    `;

    document.getElementById('btnBackMooc').onclick = () => {
      ui.view = 'list';
      render();
    };
    const jumpCStudy = document.getElementById('btnJumpCStudy');
    if (jumpCStudy) {
      jumpCStudy.onclick = () => {
        ui.tab = 'study';
        ui.studySubject = 'c_lang';
        ui.view = 'study_detail';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    }
    document.getElementById('btnAllPractice').onclick = () => {
      startSession({
        mode: 'practice',
        title: `${bank.name} · 全科练习`,
        subtitle: ui.orderMode === 'random' ? '随机顺序' : '章节顺序',
        questions: allSubjQs,
        orderMode: ui.orderMode,
        backFn: () => { ui.view = 'chapters'; render(); }
      });
    };
    document.getElementById('btnAllRecite').onclick = () => {
      startSession({
        mode: 'recite',
        title: `${bank.name} · 全科背题`,
        subtitle: ui.orderMode === 'random' ? '随机顺序' : '章节顺序',
        questions: allSubjQs,
        orderMode: ui.orderMode,
        backFn: () => { ui.view = 'chapters'; render(); }
      });
    };

    root.querySelectorAll('.seg-btn').forEach(b => {
      b.onclick = () => {
        ui.orderMode = b.dataset.ord;
        render();
      };
    });

    root.querySelectorAll('.chapter-actions button').forEach(btn => {
      btn.onclick = () => {
        const ci = Number(btn.dataset.ci);
        const ch = bank.chapters[ci];
        startSession({
          mode: btn.dataset.act,
          title: `${bank.name} · ${ch.title}`,
          subtitle: ui.orderMode === 'random' ? '随机顺序' : '按题号顺序',
          questions: ch.questions,
          orderMode: ui.orderMode,
          backFn: () => { ui.view = 'chapters'; render(); }
        });
      };
    });
  }

  /* ================= View: Past Exams List ================= */
  function renderExamsList(root) {
    if (window.STUDY_C_BOOK && Array.isArray(window.STUDY_C_BOOK.chapters)) {
      window.STUDY_C_BOOK.chapters.forEach(ch => {
        (ch.examples || []).forEach(ex => {
          const uid = `cex:${ex.id}`;
          Q_INDEX[uid] = {
            uid,
            id: ex.id,
            type: 'coding',
            score: 0,
            customBadge: ex.label,
            sourceType: 'mooc',
            subjectKey: 'c_textbook',
            subjectName: 'C 语言教材例题',
            sourceLabel: `C语言教材精讲 · ${ch.title} · ${ex.label}`,
            stem: `<p><strong>【${escHtml(ex.label)}】${escHtml(ex.title)}</strong></p>${ex.desc ? `<p>${escHtml(ex.desc)}</p>` : ''}<p style="font-size:13px;color:var(--muted);">提示：你可以从头自己编写练习，也可以点击上方「填入教材例题代码」直接运行、修改和评测！</p>`,
            starterCode: ex.starterCode || '#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n',
            referenceCode: ex.code,
            testCases: ex.testCases || [],
            isTextbookExample: true,
            explanation: {
              st: ex.note || '对照参考代码运行并观察输入输出变化。',
              sc: '',
              kp: [ch.title, ex.label]
            }
          };
        });
      });
    }

    const years = Object.keys(window.EXAM_PAPERS || {}).sort((a, b) => Number(b) - Number(a));
    let cardsHtml = '';

    years.forEach(yr => {
      const p = window.EXAM_PAPERS[yr];
      const objQs = p.questions.filter(q => !isCodingType(q.type));
      const codeQs = p.questions.filter(q => isCodingType(q.type));
      const simCnt = p.questions.filter(q => q.isSimulated).length;
      const totPts = p.questions.reduce((acc, q) => acc + (q.score || 2), 0);
      const hist = store.examHistory[yr];

      cardsHtml += `
        <div class="exam-card">
          <div class="exam-year-row">
            <div class="exam-year-title">${yr} 年机试真题</div>
            <span class="pill">${totPts} 分</span>
          </div>
          <div class="exam-meta-list">
            <span>客观题 ${objQs.length} 题</span>
            <span>编程/改错 ${codeQs.length} 题</span>
            ${simCnt > 0 ? `<span class="pill pill-sim">含 ${simCnt} 题考点模拟补足</span>` : `<span class="pill pill-muted">原卷完整</span>`}
          </div>
          ${hist ? `<div class="exam-best">历史最高模考：<strong>${hist.bestScore} / ${hist.totalScore} 分</strong>（最近 ${hist.lastDate}）</div>` : ''}
          <div class="exam-btns">
            <button class="btn btn-soft btn-sm" data-yr="${yr}" data-mode="practice">做题模式</button>
            <button class="btn btn-primary btn-sm" data-yr="${yr}" data-mode="exam">考试模式</button>
            <button class="btn btn-sm" data-yr="${yr}" data-mode="recite">背题模式</button>
          </div>
        </div>
      `;
    });

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">哈工大历年计算机复试机试真题（${years.length} 套）</h1>
          <p class="page-desc">考试模式含左上角 2 小时倒计时、交卷统一阅卷与 C 语言在线/离线编译评测（每道编程题配备 3 组验证测试样例）</p>
        </div>
      </div>

      <div class="toolbar-card">
        <div style="font-size:13.5px;color:var(--text-2);">
          做题 / 背题模式顺序（考试模式固定按原卷顺序）：
        </div>
        <div class="segmented">
          <button class="seg-btn ${ui.orderMode === 'seq' ? 'active' : ''}" data-ord="seq">按卷面顺序</button>
          <button class="seg-btn ${ui.orderMode === 'random' ? 'active' : ''}" data-ord="random">随机乱序</button>
        </div>
      </div>

      <div class="exam-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('.seg-btn').forEach(b => {
      b.onclick = () => {
        ui.orderMode = b.dataset.ord;
        render();
      };
    });

    root.querySelectorAll('.exam-btns button').forEach(btn => {
      btn.onclick = () => {
        const yr = btn.dataset.yr;
        const mode = btn.dataset.mode;
        const p = window.EXAM_PAPERS[yr];
        const modeTitle = mode === 'exam' ? '模拟考试（2小时）' : (mode === 'recite' ? '背题模式' : '做题模式');
        startSession({
          mode,
          examYear: yr,
          title: `${yr} 年哈工大机试真题 · ${modeTitle}`,
          subtitle: p.subtitle || '',
          questions: p.questions,
          orderMode: mode === 'exam' ? 'seq' : ui.orderMode,
          backFn: () => { ui.view = 'list'; ui.tab = 'exams'; render(); }
        });
      };
    });
  }

  /* ================= View: Notebook (Mistakes & Favorites) ================= */
  function renderNotebook(root) {
    const mistakeUids = Object.keys(store.mistakes).filter(u => Q_INDEX[u]).sort((a, b) => (store.mistakes[b].lastWrongAt || 0) - (store.mistakes[a].lastWrongAt || 0));
    const favUids = store.favorites.filter(u => Q_INDEX[u]);
    const activeUids = ui.notebookSub === 'mistakes' ? mistakeUids : favUids;

    const filteredUids = activeUids.filter(uid => {
      if (ui.notebookFilter === 'all') return true;
      const q = Q_INDEX[uid];
      if (ui.notebookFilter === 'exam') return q.sourceType === 'exam';
      return q.subjectKey === ui.notebookFilter;
    });

    let listHtml = '';
    if (!filteredUids.length) {
      listHtml = `<div class="nb-empty">${ui.notebookSub === 'mistakes' ? '目前还没有错题记录，去刷题检验一下吧！' : '还没有收藏的题目，做题显示答案或背题时点击“收藏题目”即可收录。'}</div>`;
    } else {
      filteredUids.forEach((uid, idx) => {
        const q = Q_INDEX[uid];
        const mInfo = store.mistakes[uid];
        listHtml += `
          <div class="nb-card">
            <div class="nb-info">
              <div class="q-badges">
                <span class="pill pill-muted">${escHtml(q.sourceLabel)}</span>
                <span class="pill">${typeLabel(q.type)}</span>
                ${q.customBadge ? `<span class="pill pill-26">${escHtml(q.customBadge)}</span>` : ''}
                ${q.isSimulated ? `<span class="pill pill-sim">非真题原题</span>` : ''}
                ${ui.notebookSub === 'mistakes' && mInfo ? `<span class="pill" style="background:var(--err-bg);color:var(--err);border-color:var(--err-border);">错 ${mInfo.count} 次</span>` : ''}
              </div>
              <div class="nb-stem">${idx + 1}. ${escHtml(stripHtml(q.stem))}</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button class="btn btn-soft btn-xs" data-nb-open="${idx}">查看 / 重做</button>
              <button class="btn btn-outline-danger btn-xs" data-nb-del="${escHtml(uid)}">移除</button>
            </div>
          </div>
        `;
      });
    }

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">错题本与收藏本</h1>
          <p class="page-desc">数据自动保存在当前浏览器本地，无需登录；支持导出 JSON 备份防丢失</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" id="btnExportData">导出备份</button>
          <button class="btn btn-sm" id="btnImportData">导入备份</button>
          <input type="file" id="importFileInput" accept=".json" class="hidden">
        </div>
      </div>

      <div class="toolbar-card">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div class="segmented">
            <button class="seg-btn ${ui.notebookSub === 'mistakes' ? 'active' : ''}" data-nbsub="mistakes">错题本 (${mistakeUids.length})</button>
            <button class="seg-btn ${ui.notebookSub === 'favorites' ? 'active' : ''}" data-nbsub="favorites">我的收藏 (${favUids.length})</button>
          </div>
          <select class="engine-select" id="nbFilterSel" style="padding:5px 10px;font-size:13px;">
            <option value="all" ${ui.notebookFilter === 'all' ? 'selected' : ''}>全部来源</option>
            <option value="db" ${ui.notebookFilter === 'db' ? 'selected' : ''}>数据库系统 MOOC</option>
            <option value="set" ${ui.notebookFilter === 'set' ? 'selected' : ''}>集合论 MOOC</option>
            <option value="graph" ${ui.notebookFilter === 'graph' ? 'selected' : ''}>图论 MOOC</option>
            <option value="algebra" ${ui.notebookFilter === 'algebra' ? 'selected' : ''}>近世代数 MOOC</option>
            <option value="logic_math" ${ui.notebookFilter === 'logic_math' ? 'selected' : ''}>数理逻辑专项</option>
            <option value="algo" ${ui.notebookFilter === 'algo' ? 'selected' : ''}>算法专项</option>
            <option value="thinking" ${ui.notebookFilter === 'thinking' ? 'selected' : ''}>逻辑分析专项</option>
            <option value="c_textbook" ${ui.notebookFilter === 'c_textbook' ? 'selected' : ''}>C 语言课后题（教材）</option>
            <option value="coding" ${ui.notebookFilter === 'coding' ? 'selected' : ''}>C 语言编程题</option>
            <option value="bugfix" ${ui.notebookFilter === 'bugfix' ? 'selected' : ''}>C 语言改错题</option>
            <option value="exam" ${ui.notebookFilter === 'exam' ? 'selected' : ''}>历年机试真题</option>
          </select>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="btnNbPractice" ${filteredUids.length ? '' : 'disabled'}>刷当前列表 (${filteredUids.length})</button>
          <button class="btn btn-soft btn-sm" id="btnNbRecite" ${filteredUids.length ? '' : 'disabled'}>背题模式</button>
          ${ui.notebookSub === 'mistakes' && mistakeUids.length ? `<button class="btn btn-outline-danger btn-sm" id="btnClearMistakes">清空错题</button>` : ''}
        </div>
      </div>

      <div>${listHtml}</div>
    `;

    root.querySelectorAll('[data-nbsub]').forEach(b => {
      b.onclick = () => { ui.notebookSub = b.dataset.nbsub; render(); };
    });
    document.getElementById('nbFilterSel').onchange = e => {
      ui.notebookFilter = e.target.value;
      render();
    };
    document.getElementById('btnNbPractice').onclick = () => {
      startSession({
        mode: 'practice',
        title: ui.notebookSub === 'mistakes' ? '错题本专项重刷' : '收藏本专项练习',
        questions: filteredUids.map(u => Q_INDEX[u]),
        backFn: () => { ui.view = 'list'; ui.tab = 'notebook'; render(); }
      });
    };
    document.getElementById('btnNbRecite').onclick = () => {
      startSession({
        mode: 'recite',
        title: ui.notebookSub === 'mistakes' ? '错题本背题复习' : '收藏本背题复习',
        questions: filteredUids.map(u => Q_INDEX[u]),
        backFn: () => { ui.view = 'list'; ui.tab = 'notebook'; render(); }
      });
    };
    const clearBtn = document.getElementById('btnClearMistakes');
    if (clearBtn) {
      clearBtn.onclick = () => {
        showModal('确认清空错题本', '清空后当前错题记录将全部移除，确定继续吗？', [
          { text: '取消', cls: 'btn' },
          { text: '确认清空', cls: 'btn btn-outline-danger', onClick: () => { store.mistakes = {}; saveStore(); render(); } }
        ]);
      };
    }

    root.querySelectorAll('[data-nb-open]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.nbOpen);
        const qs = filteredUids.map(u => Q_INDEX[u]);
        startSession({
          mode: 'practice',
          title: ui.notebookSub === 'mistakes' ? '错题本专项重刷' : '收藏本专项练习',
          questions: qs,
          backFn: () => { ui.view = 'list'; ui.tab = 'notebook'; render(); }
        });
        ui.session.index = idx;
        render();
      };
    });

    root.querySelectorAll('[data-nb-del]').forEach(btn => {
      btn.onclick = () => {
        const uid = btn.dataset.nbDel;
        if (ui.notebookSub === 'mistakes') removeMistake(uid);
        else toggleFav(uid);
        render();
      };
    });

    document.getElementById('btnExportData').onclick = () => {
      const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `哈工大机试刷题备份_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };
    document.getElementById('btnImportData').onclick = () => document.getElementById('importFileInput').click();
    document.getElementById('importFileInput').onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const obj = JSON.parse(reader.result);
          if (obj && typeof obj === 'object') {
            if (Array.isArray(obj.favorites)) {
              const set = new Set([...store.favorites, ...obj.favorites]);
              store.favorites = Array.from(set);
            }
            if (obj.mistakes) Object.assign(store.mistakes, obj.mistakes);
            if (obj.done) Object.assign(store.done, obj.done);
            if (obj.examHistory) Object.assign(store.examHistory, obj.examHistory);
            saveStore();
            render();
            showModal('导入成功', '学习记录、错题本与收藏本已合并恢复。', [{ text: '好的', cls: 'btn btn-primary' }]);
          }
        } catch (_) {
          showModal('导入失败', '文件格式不正确，请选择本网站导出的 JSON 备份文件。', [{ text: '知道了', cls: 'btn' }]);
        }
      };
      reader.readAsText(file);
    };
  }

  /* ================= View: Study / Exam / Recite Workspace ================= */
  function renderWorkspace(root) {
    const s = ui.session;
    const q = s.questions[s.index];
    const isExam = s.mode === 'exam';
    const isRecite = s.mode === 'recite';
    const isExamDone = isExam && s.examSubmitted;
    const isConfirmed = isRecite || isExamDone || !!s.confirmed[q.uid];

    // Build Left Sidebar Navigator (grouped if exam has coding questions)
    const hasCoding = s.questions.some(x => isCodingType(x.type));
    const objItems = [];
    const codeItems = [];
    s.questions.forEach((item, i) => {
      if (hasCoding && isCodingType(item.type)) codeItems.push({ item, i });
      else objItems.push({ item, i });
    });

    function dotClass(item, i) {
      const cls = ['q-dot'];
      if (i === s.index) cls.push('current');
      if (isFav(item.uid)) cls.push('starred');

      if (isExamDone && s.examSummary) {
        const g = s.examSummary.itemGrades[item.uid];
        if (g) cls.push(g.status);
      } else if (isExam) {
        if (isCodingType(item.type)) {
          const edited = (s.codeDrafts[item.uid] || '').trim() !== (item.starterCode || '').trim();
          if (edited || s.tcResults[item.uid]) cls.push('answered');
        } else if (normalizeAns(item, s.selected[item.uid])) {
          cls.push('answered');
        }
      } else if (s.mode === 'practice') {
        if (isCodingType(item.type)) {
          const tcr = s.tcResults[item.uid];
          if (tcr) cls.push(tcr.passed === tcr.total ? 'correct' : (tcr.passed > 0 ? 'partial' : 'wrong'));
        } else if (s.confirmed[item.uid]) {
          cls.push(checkObjectiveCorrect(item, s.selected[item.uid]) ? 'correct' : 'wrong');
        }
      }
      return cls.join(' ');
    }

    function renderGrid(entries) {
      return `<div class="q-grid">${entries.map(({ item, i }) => `<button class="${dotClass(item, i)}" data-jump="${i}" title="第 ${i + 1} 题${item.customBadge ? ' · ' + escHtml(item.customBadge) : ''}">${i + 1}</button>`).join('')}</div>`;
    }

    let sidebarInner = `
      <div class="sidebar-title">
        <span>题号导航</span>
        <span style="font-size:12px;color:var(--muted);font-weight:500;">${s.index + 1} / ${s.questions.length}</span>
      </div>
    `;
    if (hasCoding && objItems.length) {
      sidebarInner += `<div class="sidebar-group-label">客观题（${objItems.length} 题）</div>` + renderGrid(objItems);
      sidebarInner += `<div class="sidebar-group-label">编程与改错（${codeItems.length} 题）</div>` + renderGrid(codeItems);
    } else {
      sidebarInner += renderGrid(s.questions.map((item, i) => ({ item, i })));
    }
    sidebarInner += `
      <div class="legend-row">
        <span class="legend-item"><span class="legend-swatch" style="background:var(--primary-soft);border-color:var(--primary-border);"></span>已答</span>
        <span class="legend-item"><span class="legend-swatch" style="background:var(--ok-bg);border-color:var(--ok-border);"></span>正确</span>
        <span class="legend-item"><span class="legend-swatch" style="background:var(--err-bg);border-color:var(--err-border);"></span>错误</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#f59e0b;border-color:#f59e0b;border-radius:50%;"></span>收藏</span>
      </div>
    `;

    // Exam post-submit summary banner
    let summaryHtml = '';
    if (isExamDone && s.examSummary) {
      const sm = s.examSummary;
      const acc = sm.objCount ? Math.round((sm.objCorrect * 100) / sm.objCount) : 0;
      summaryHtml = `
        <div class="summary-card">
          <div class="summary-top">
            <div>
              <div style="font-size:13px;color:var(--muted);font-weight:600;">${sm.autoTriggered ? '考试时间到，系统已自动交卷' : '模拟考试已完成 · 点击左侧题号查看任意题目答案与解析'}</div>
              <div class="summary-score">${sm.earnedScore} <small>/ ${sm.totalScore} 分</small></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-soft btn-sm" id="btnRetakeExam">重新模考</button>
              <button class="btn btn-sm" id="btnBackAfterExam">返回真题列表</button>
            </div>
          </div>
          <div class="summary-metrics" style="margin-top:10px;">
            <span>客观题：<strong>${sm.objEarned} / ${sm.objTotal} 分</strong>（对 ${sm.objCorrect}/${sm.objCount}，正确率 ${acc}%）</span>
            <span>编程题：<strong>${sm.codeEarned} / ${sm.codeTotal} 分</strong>（${sm.codeCount} 题）</span>
            <span>用时：<strong>${formatTime(sm.usedSec)}</strong></span>
          </div>
        </div>
      `;
    }

    // Top crumb bar inside stage
    const showModeSwitch = !isExam;
    const stageTopHtml = `
      <div class="stage-topbar">
        <div class="stage-crumb">
          ${(!isExam || isExamDone) ? `<button class="btn btn-xs" id="btnStageBack">← 返回</button>` : ''}
          <span>${escHtml(s.title)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${showModeSwitch ? `
            <div class="segmented">
              <button class="seg-btn ${s.mode === 'practice' ? 'active' : ''}" data-switch-mode="practice">做题模式</button>
              <button class="seg-btn ${s.mode === 'recite' ? 'active' : ''}" data-switch-mode="recite">背题模式</button>
            </div>
          ` : ''}
          <button class="btn btn-xs btn-star ${isFav(q.uid) ? 'starred' : ''}" id="btnTopFav">
            ${isFav(q.uid) ? '★ 已收藏' : '☆ 收藏'}
          </button>
        </div>
      </div>
    `;

    // Question body (Objective vs. Coding)
    const bodyHtml = isCodingType(q.type)
      ? renderCodingQuestion(s, q, isConfirmed)
      : renderObjectiveQuestion(s, q, isConfirmed);

    root.innerHTML = `
      <div class="workspace">
        <aside class="sidebar-nav">${sidebarInner}</aside>
        <section class="stage-col">
          ${summaryHtml}
          ${stageTopHtml}
          ${bodyHtml}
        </section>
      </div>
    `;

    bindWorkspaceEvents(root, s, q, isConfirmed);
  }

  function renderExplanationBox(q, verdictHtml, includeRefCode) {
    const exp = q.explanation || {};
    const isCode = isCodingType(q.type);
    const sc = isCode ? '' : String(exp.sc || exp.shortcut || '').trim();
    const st = String(exp.st || exp.standard || q.raw_expl || '').trim();
    const kp = Array.isArray(exp.kp || exp.keypoints) ? (exp.kp || exp.keypoints) : [];
    const rawFillAns = Array.isArray(q.answer) ? q.answer[0] : String(q.answer || '').split('|')[0];
    const ansDisplay = isCode ? '' : (q.type === 'boolean' ? (q.answer === 'A' ? '正确（✓）' : '错误（×）') : (q.type === 'fill' ? rawFillAns : String(q.answer || '')));
    const starred = isFav(q.uid);

    let mainExplHtml = '';
    if (isCode) {
      const idea = st || String(exp.sc || exp.shortcut || '').trim();
      if (idea) {
        mainExplHtml = `<div class="expl-block"><span class="expl-label lbl-idea">解题思路</span>${idea}</div>`;
      }
    } else if (sc && st) {
      mainExplHtml = `
        <div class="expl-block"><span class="expl-label lbl-shortcut">速解 / 特例</span>${escHtml(sc)}</div>
        <div class="expl-block"><span class="expl-label lbl-standard">常规完整做法</span>${st}</div>
      `;
    } else if (st) {
      mainExplHtml = `<div class="expl-block"><span class="expl-label lbl-ans">答案解析</span>${st}</div>`;
    } else if (sc) {
      mainExplHtml = `<div class="expl-block"><span class="expl-label lbl-ans">答案解析</span>${escHtml(sc)}</div>`;
    }

    return `
      <div class="expl-box">
        <div class="expl-head">
          <div class="expl-verdict">
            ${verdictHtml}
            ${ansDisplay ? `<span>正确答案：<strong style="color:var(--primary);">${escHtml(ansDisplay)}</strong></span>` : ''}
          </div>
          <button class="btn btn-xs btn-star ${starred ? 'starred' : ''}" data-fav-btn="1">
            ${starred ? '★ 已收藏本题' : '☆ 收藏题目'}
          </button>
        </div>
        ${mainExplHtml}
        ${kp.length ? `
          <div class="expl-block">
            <span class="expl-label lbl-kp">相关知识点</span>
            <span class="kp-list">${kp.map(k => `<span class="kp-chip">${escHtml(k)}</span>`).join('')}</span>
          </div>
        ` : ''}
        ${includeRefCode && q.referenceCode ? `
          <div class="expl-block" style="margin-top:12px;">
            <div style="font-weight:700;font-size:13.5px;color:var(--navy);margin-bottom:6px;">标准 C 参考代码：</div>
            <pre class="code-block"><code>${escHtml(q.referenceCode)}</code></pre>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderObjectiveQuestion(s, q, isConfirmed) {
    const isExam = s.mode === 'exam';
    const isRecite = s.mode === 'recite';
    const isExamDone = isExam && s.examSubmitted;
    const userVal = s.selected[q.uid];

    let inputHtml = '';
    if (q.type === 'fill') {
      const val = typeof userVal === 'string' ? userVal : '';
      inputHtml = `
        <div class="fill-input-row">
          <input type="text" class="fill-input" id="fillInput" placeholder="请输入你的答案…" value="${escHtml(val)}" ${isConfirmed ? 'disabled' : ''}>
        </div>
      `;
    } else {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      const correctStr = normalizeAns(q, q.answer);
      const userStr = normalizeAns(q, userVal);
      const hasTableOpt = (q.options || []).some(o => /<table/i.test(String(o || '')));

      inputHtml = `<div class="option-list${hasTableOpt ? ' option-grid-2' : ''}">` + (q.options || []).map((opt, idx) => {
        const L = letters[idx];
        const isSel = q.type === 'multiple'
          ? (Array.isArray(userVal) && userVal.indexOf(L) !== -1)
          : (userStr === L);
        const cls = ['opt-btn'];
        if (isConfirmed) {
          cls.push('locked');
          const isRightOpt = correctStr.indexOf(L) !== -1;
          if (isRightOpt) cls.push('opt-correct');
          else if (isSel && !isRightOpt) cls.push('opt-wrong');
        } else if (isSel) {
          cls.push('selected');
        }
        return `
          <div class="${cls.join(' ')}" role="button" tabindex="${isConfirmed ? '-1' : '0'}" aria-disabled="${isConfirmed ? 'true' : 'false'}" data-opt="${L}">
            <span class="opt-key">${L}</span>
            <div class="opt-content">${opt}</div>
          </div>
        `;
      }).join('') + `</div>`;
    }

    let explHtml = '';
    if (isConfirmed) {
      let verdictHtml = `<span class="verdict-info">背题解析</span>`;
      if (!isRecite) {
        const ok = checkObjectiveCorrect(q, userVal);
        const uShow = normalizeAns(q, userVal);
        verdictHtml = ok
          ? `<span class="verdict-ok">✓ 回答正确</span>`
          : (uShow
            ? `<span class="verdict-err">✗ 回答错误（你的选择：${escHtml(uShow)}）</span>`
            : `<span class="verdict-err">✗ 未作答</span>`);
      }
      explHtml = renderExplanationBox(q, verdictHtml, false);
    }

    const canConfirm = s.mode === 'practice' && !isConfirmed;
    const hasSelection = !!normalizeAns(q, userVal);

    return `
      <div class="q-card">
        <div class="q-meta-bar">
          <div class="q-badges">
            <span class="q-num-badge">第 ${s.index + 1} 题</span>
            <span class="pill">${typeLabel(q.type)}</span>
            ${q.score ? `<span class="pill pill-muted">${q.score} 分</span>` : ''}
            ${q.subject ? `<span class="pill pill-muted">${escHtml(q.subject)}</span>` : ''}
            ${q.isSimulated ? `<span class="pill pill-sim">非真题原题</span>` : ''}
          </div>
          <span style="font-size:12.5px;color:var(--muted);">${escHtml(q.sourceLabel || '')}</span>
        </div>

        <div class="q-stem-body">${q.stem}</div>
        ${inputHtml}

        <div class="q-action-row">
          <div class="q-action-left">
            ${canConfirm ? `<button class="btn btn-primary" id="btnConfirmAns" ${hasSelection ? '' : 'disabled'}>确认答案</button>` : ''}
            ${(s.mode === 'practice' && isConfirmed) ? `<button class="btn btn-sm" id="btnRetryQ">重做本题</button>` : ''}
          </div>
          <div class="q-action-right">
            <button class="btn btn-sm" id="btnPrevQ" ${s.index === 0 ? 'disabled' : ''}>← 上一题</button>
            <button class="btn btn-primary btn-sm" id="btnNextQ" ${s.index === s.questions.length - 1 ? 'disabled' : ''}>下一题 →</button>
          </div>
        </div>

        ${explHtml}
      </div>
    `;
  }

  function renderCodingQuestion(s, q, isConfirmed) {
    const isExam = s.mode === 'exam';
    const isRecite = s.mode === 'recite';
    const isExamDone = isExam && s.examSubmitted;
    const codeVal = s.codeDrafts[q.uid] != null ? s.codeDrafts[q.uid] : (q.starterCode || '');
    const customIn = s.customInputs[q.uid] != null ? s.customInputs[q.uid] : '';
    const customOut = s.customOutputs[q.uid];
    const tcr = s.tcResults[q.uid];
    const tcs = q.testCases || [];

    const tcHtml = tcs.map((tc, i) => {
      const r = tcr && tcr.results && tcr.results[i];
      const statusCls = r ? (r.passed ? 'pass' : 'fail') : '';
      const statusTxt = r ? (r.passed ? '<span style="color:var(--ok);">✓ PASS</span>' : '<span style="color:var(--err);">✗ FAIL</span>') : '<span style="color:var(--muted);">未测</span>';
      return `
        <div class="tc-card ${statusCls}">
          <div class="tc-card-head">
            <span>样例 ${i + 1}${tc.note ? ' · ' + escHtml(tc.note) : ''}</span>
            ${statusTxt}
          </div>
          <div style="color:var(--muted);font-size:11.5px;">输入：</div>
          <pre class="tc-pre">${escHtml(tc.input || '(无输入)')}</pre>
          <div style="color:var(--muted);font-size:11.5px;">期望输出：</div>
          <pre class="tc-pre">${escHtml(tc.expectedOutput || '')}</pre>
          ${r && !r.passed ? `
            <div style="color:var(--err);font-size:11.5px;">实际输出 / 错误：</div>
            <pre class="tc-pre" style="border-color:var(--err-border);">${escHtml(r.stderr || r.actual || '(空输出)')}</pre>
          ` : ''}
          <button class="btn btn-xs" style="width:100%;margin-top:2px;" data-fill-tc="${i}">填入下方输入框测试</button>
        </div>
      `;
    }).join('');

    const showExpl = isRecite || isExamDone || !!s.showCodeRef[q.uid];
    let verdictHtml = `<span class="verdict-info">编程题参考代码与解析</span>`;
    if (isExamDone && s.examSummary) {
      const g = s.examSummary.itemGrades[q.uid];
      verdictHtml = `<span class="${g.status === 'correct' ? 'verdict-ok' : 'verdict-info'}">本题得分：${g.earned} / ${g.max} 分</span>`;
    } else if (tcr) {
      verdictHtml = `<span class="${tcr.passed === tcr.total ? 'verdict-ok' : 'verdict-info'}">样例通过：${tcr.passed} / ${tcr.total}</span>`;
    }

    return `
      <div class="q-card">
        <div class="q-meta-bar">
          <div class="q-badges">
            <span class="q-num-badge">第 ${s.index + 1} 题</span>
            <span class="pill">${typeLabel(q.type)}</span>
            ${q.score ? `<span class="pill pill-muted">${q.score} 分</span>` : ''}
            ${q.customBadge ? `<span class="pill pill-26">${escHtml(q.customBadge)}</span>` : ''}
            ${q.isSimulated ? `<span class="pill pill-sim">非真题原题</span>` : ''}
          </div>
          <span style="font-size:12.5px;color:var(--muted);">${escHtml(q.sourceLabel || '')}</span>
        </div>

        <div class="q-stem-body">${q.stem}</div>

        ${!isRecite ? `
        <div class="code-workspace">
          <div class="code-toolbar">
            <div class="code-toolbar-title">
              <span>C 语言代码编辑区</span>
              <select class="engine-select" id="engineSelect" title="选择 C 语言执行引擎">
                <option value="auto" ${ui.cEngine === 'auto' ? 'selected' : ''}>自动（优先在线 GCC 14.2，断网切离线引擎）</option>
                <option value="online" ${ui.cEngine === 'online' ? 'selected' : ''}>在线 GCC 14.2（支持全部 C99/指针/链表）</option>
                <option value="offline" ${ui.cEngine === 'offline' ? 'selected' : ''}>离线内置 JSCPP（无需联网，秒级运行）</option>
              </select>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${q.isTextbookExample && q.referenceCode ? `<button class="btn btn-soft btn-xs" id="btnFillExampleCode">填入教材例题代码</button>` : ''}
              <button class="btn btn-xs" id="btnResetCode">恢复初始模板</button>
              <button class="btn btn-primary btn-xs" id="btnRunCustom" ${s.runningCode ? 'disabled' : ''}>${s.runningCode ? '运行中…' : '▶ 运行自定义输入'}</button>
              <button class="btn btn-soft btn-xs" id="btnRunAllTC" ${s.runningCode ? 'disabled' : ''}>${s.runningCode ? '评测中…' : `✓ 一键评测 ${tcs.length} 组样例`}</button>
            </div>
          </div>

          <textarea class="code-editor" id="codeEditor" spellcheck="false">${escHtml(codeVal)}</textarea>

          <div class="io-panel">
            <div class="io-grid">
              <div class="io-col">
                <label for="customStdin">自定义输入（stdin）</label>
                <textarea class="io-textarea" id="customStdin" placeholder="在此输入测试数据…">${escHtml(customIn)}</textarea>
              </div>
              <div class="io-col">
                <label>运行输出（stdout）${customOut ? ` · <span style="font-weight:500;color:var(--muted);">${escHtml(customOut.engine)} ${customOut.elapsed}ms</span>` : ''}</label>
                <div class="io-output ${customOut && customOut.isErr ? 'err' : ''}">${customOut ? escHtml(customOut.text) : '<span style="color:var(--muted);">点击“运行自定义输入”查看输出结果</span>'}</div>
              </div>
            </div>

            <div class="tc-section">
              <div class="tc-header">
                <span style="font-size:13px;font-weight:700;color:var(--navy);">内置 ${tcs.length} 组测试案例${tcr ? `（当前通过 ${tcr.passed} / ${tcr.total}）` : ''}</span>
              </div>
              <div class="tc-cards">${tcHtml}</div>
            </div>
          </div>
        </div>
        ` : ''}

        <div class="q-action-row">
          <div class="q-action-left">
            ${s.mode === 'practice' ? `<button class="btn btn-soft btn-sm" id="btnToggleCodeRef">${s.showCodeRef[q.uid] ? '隐藏参考代码与解析' : '查看参考代码与解析'}</button>` : ''}
          </div>
          <div class="q-action-right">
            <button class="btn btn-sm" id="btnPrevQ" ${s.index === 0 ? 'disabled' : ''}>← 上一题</button>
            <button class="btn btn-primary btn-sm" id="btnNextQ" ${s.index === s.questions.length - 1 ? 'disabled' : ''}>下一题 →</button>
          </div>
        </div>

        ${showExpl ? renderExplanationBox(q, verdictHtml, true) : ''}
      </div>
    `;
  }

  /* ================= Event Binding ================= */
  function bindWorkspaceEvents(root, s, q, isConfirmed) {
    // Sidebar jumps
    root.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        s.index = Number(btn.dataset.jump);
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });

    // Back / mode switch / fav
    const backBtn = document.getElementById('btnStageBack');
    if (backBtn) backBtn.onclick = () => { stopExamTimer(); s.backFn(); };

    root.querySelectorAll('[data-switch-mode]').forEach(btn => {
      btn.onclick = () => {
        s.mode = btn.dataset.switchMode;
        render();
      };
    });

    const topFav = document.getElementById('btnTopFav');
    if (topFav) topFav.onclick = () => { toggleFav(q.uid); render(); };

    root.querySelectorAll('[data-fav-btn]').forEach(btn => {
      btn.onclick = () => { toggleFav(q.uid); render(); };
    });

    const prevBtn = document.getElementById('btnPrevQ');
    if (prevBtn) prevBtn.onclick = () => { if (s.index > 0) { s.index--; render(); window.scrollTo({ top: 0, behavior: 'instant' }); } };
    const nextBtn = document.getElementById('btnNextQ');
    if (nextBtn) nextBtn.onclick = () => { if (s.index < s.questions.length - 1) { s.index++; render(); window.scrollTo({ top: 0, behavior: 'instant' }); } };

    // Post-exam summary actions
    const retakeBtn = document.getElementById('btnRetakeExam');
    if (retakeBtn) {
      retakeBtn.onclick = () => {
        startSession({
          mode: 'exam',
          examYear: s.examYear,
          title: s.title,
          subtitle: s.subtitle,
          questions: s.origQuestions,
          orderMode: 'seq',
          backFn: s.backFn
        });
      };
    }
    const backAfterBtn = document.getElementById('btnBackAfterExam');
    if (backAfterBtn) backAfterBtn.onclick = () => { stopExamTimer(); s.backFn(); };

    // Objective options
    if (!isCodingType(q.type) && !isConfirmed) {
      root.querySelectorAll('[data-opt]').forEach(btn => {
        const pick = () => {
          const L = btn.dataset.opt;
          if (q.type === 'multiple') {
            const cur = Array.isArray(s.selected[q.uid]) ? s.selected[q.uid].slice() : [];
            const idx = cur.indexOf(L);
            if (idx === -1) cur.push(L);
            else cur.splice(idx, 1);
            s.selected[q.uid] = cur;
          } else {
            s.selected[q.uid] = L;
          }
          render();
        };
        btn.onclick = pick;
        btn.onkeydown = e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pick();
          }
        };
      });

      const fillInput = document.getElementById('fillInput');
      if (fillInput) {
        fillInput.oninput = e => {
          s.selected[q.uid] = e.target.value;
          const cf = document.getElementById('btnConfirmAns');
          if (cf) cf.disabled = !e.target.value.trim();
        };
      }

      const confirmBtn = document.getElementById('btnConfirmAns');
      if (confirmBtn) {
        confirmBtn.onclick = () => {
          if (!normalizeAns(q, s.selected[q.uid])) return;
          s.confirmed[q.uid] = true;
          const ok = checkObjectiveCorrect(q, s.selected[q.uid]);
          recordResult(q.uid, ok, normalizeAns(q, s.selected[q.uid]));
          render();
        };
      }
    }

    const retryBtn = document.getElementById('btnRetryQ');
    if (retryBtn) {
      retryBtn.onclick = () => {
        delete s.confirmed[q.uid];
        delete s.selected[q.uid];
        render();
      };
    }

    // Coding editor events
    if (isCodingType(q.type)) {
      const ed = document.getElementById('codeEditor');
      if (ed) {
        ed.oninput = e => { s.codeDrafts[q.uid] = e.target.value; };
        ed.onkeydown = e => {
          if (e.key === 'Tab') {
            e.preventDefault();
            const start = ed.selectionStart;
            const end = ed.selectionEnd;
            ed.value = ed.value.substring(0, start) + '    ' + ed.value.substring(end);
            ed.selectionStart = ed.selectionEnd = start + 4;
            s.codeDrafts[q.uid] = ed.value;
          }
        };
      }
      const cin = document.getElementById('customStdin');
      if (cin) cin.oninput = e => { s.customInputs[q.uid] = e.target.value; };

      const engSel = document.getElementById('engineSelect');
      if (engSel) {
        engSel.onchange = e => {
          ui.cEngine = e.target.value;
          store.cEngine = ui.cEngine;
          saveStore();
        };
      }

      const fillExBtn = document.getElementById('btnFillExampleCode');
      if (fillExBtn && q.referenceCode) {
        fillExBtn.onclick = () => {
          s.codeDrafts[q.uid] = q.referenceCode;
          render();
        };
      }

      const resetBtn = document.getElementById('btnResetCode');
      if (resetBtn) {
        resetBtn.onclick = () => {
          s.codeDrafts[q.uid] = q.starterCode || '#include <stdio.h>\n\nint main() {\n    \n    return 0;\n}\n';
          render();
        };
      }

      root.querySelectorAll('[data-fill-tc]').forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.fillTc);
          const tc = (q.testCases || [])[i];
          if (tc) {
            s.customInputs[q.uid] = tc.input || '';
            render();
          }
        };
      });

      const runCustomBtn = document.getElementById('btnRunCustom');
      if (runCustomBtn) {
        runCustomBtn.onclick = async () => {
          if (s.runningCode) return;
          s.runningCode = true;
          render();
          const r = await window.CRunner.runCode(s.codeDrafts[q.uid] || '', s.customInputs[q.uid] || '', ui.cEngine);
          let outTxt = r.compileError || (r.stderr && !r.stdout ? r.stderr : r.stdout);
          if (r.fallbackNote) outTxt = `[提示：${r.fallbackNote}]\n` + outTxt;
          if (!outTxt && r.ok) outTxt = '(程序运行成功，无输出)';
          s.customOutputs[q.uid] = {
            ok: r.ok && !r.compileError,
            isErr: !!r.compileError || (!r.ok && !!r.stderr),
            text: outTxt,
            engine: r.engine,
            elapsed: r.elapsed
          };
          s.runningCode = false;
          render();
        };
      }

      const runAllBtn = document.getElementById('btnRunAllTC');
      if (runAllBtn) {
        runAllBtn.onclick = async () => {
          if (s.runningCode) return;
          s.runningCode = true;
          render();
          const res = await window.CRunner.runTestCases(s.codeDrafts[q.uid] || '', q.testCases || [], ui.cEngine);
          s.tcResults[q.uid] = res;
          if (s.mode === 'practice') {
            recordResult(q.uid, res.passed === res.total, `${res.passed}/${res.total}`);
          }
          s.runningCode = false;
          render();
        };
      }

      const toggleRef = document.getElementById('btnToggleCodeRef');
      if (toggleRef) {
        toggleRef.onclick = () => {
          s.showCodeRef[q.uid] = !s.showCodeRef[q.uid];
          render();
        };
      }
    }
  }

  /* ================= Global Navigation & Keyboard ================= */
  function initGlobalEvents() {
    document.getElementById('brandHome').onclick = () => {
      if (ui.session && ui.session.mode === 'exam' && !ui.session.examSubmitted) return;
      stopExamTimer();
      ui.tab = 'study';
      ui.view = 'list';
      ui.studySubject = null;
      ui.session = null;
      render();
    };

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.onclick = () => {
        stopExamTimer();
        ui.tab = btn.dataset.tab;
        ui.view = 'list';
        ui.session = null;
        render();
      };
    });

    document.getElementById('btnExitExam').onclick = () => {
      showModal('退出当前考试？', '退出考试将不会保存本次模考成绩与作答记录，确定退出吗？', [
        { text: '继续答题', cls: 'btn' },
        {
          text: '确认退出',
          cls: 'btn btn-outline-danger',
          onClick: () => {
            const back = ui.session && ui.session.backFn;
            stopExamTimer();
            ui.session = null;
            if (back) back();
            else { ui.view = 'list'; ui.tab = 'exams'; render(); }
          }
        }
      ]);
    };

    document.getElementById('btnFinishExam').onclick = () => {
      const s = ui.session;
      if (!s) return;
      const unanswered = s.questions.filter(q => {
        if (isCodingType(q.type)) return !s.tcResults[q.uid];
        return !normalizeAns(q, s.selected[q.uid]);
      }).length;
      const msg = unanswered > 0
        ? `当前还有 <strong>${unanswered}</strong> 道题目未作答或未评测编程样例。交卷后将立即统一显示成绩与全部题目答案解析，确定交卷吗？`
        : '所有题目均已作答，确定现在交卷并查看成绩与答案解析吗？';
      showModal('确认交卷结束考试', msg, [
        { text: '再检查一下', cls: 'btn' },
        { text: '确认交卷', cls: 'btn btn-primary', onClick: () => finishExam(false) }
      ]);
    };

    document.getElementById('modalBackdrop').onclick = e => {
      if (e.target.id === 'modalBackdrop') closeModal();
    };

    // Keyboard shortcuts for fast objective practice
    document.addEventListener('keydown', e => {
      if (ui.view !== 'workspace' || !ui.session) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      const s = ui.session;
      const q = s.questions[s.index];
      if (!q || isCodingType(q.type)) return;

      if (e.key === 'ArrowLeft' && s.index > 0) {
        s.index--; render();
      } else if (e.key === 'ArrowRight' && s.index < s.questions.length - 1) {
        s.index++; render();
      } else if (e.key === 'Enter' && s.mode === 'practice' && !s.confirmed[q.uid]) {
        const cf = document.getElementById('btnConfirmAns');
        if (cf && !cf.disabled) cf.click();
      }
    });
  }

  /* ================= Boot ================= */
  function boot() {
    buildIndex();
    initGlobalEvents();
    updateNotebookBadge();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
