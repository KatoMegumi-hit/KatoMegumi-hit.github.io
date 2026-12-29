/* 哈工大机试刷题库 · C 代码编辑器增强（换行自动对齐 + 仅限上文已出现词表提示，贴合考场无内置补全环境） */
(function () {
  'use strict';

  const INDENT = '    ';
  const MIN_PREFIX_LEN = 2;
  const MAX_ITEMS = 6;

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Strip C comments & string/char literals while preserving code identifiers */
  function stripCommentsAndStrings(src) {
    let out = '';
    let i = 0;
    const n = src.length;
    while (i < n) {
      const ch = src[i];
      const next = src[i + 1];
      if (ch === '/' && next === '/') {
        i += 2;
        while (i < n && src[i] !== '\n') i++;
        out += ' ';
      } else if (ch === '/' && next === '*') {
        i += 2;
        while (i < n && !(src[i] === '*' && src[i + 1] === '/')) i++;
        i += 2;
        out += ' ';
      } else if (ch === '"' || ch === "'") {
        const quote = ch;
        i++;
        while (i < n) {
          if (src[i] === '\\') { i += 2; continue; }
          if (src[i] === quote) { i++; break; }
          i++;
        }
        out += ' ';
      } else {
        out += ch;
        i++;
      }
    }
    return out;
  }

  /* Collect ONLY identifiers that already appeared ABOVE tokenStart, ordered by closest occurrence first */
  function getAboveCandidates(text, tokenStart, prefix) {
    const cleaned = stripCommentsAndStrings(text.slice(0, tokenStart));
    const re = /[A-Za-z_][A-Za-z0-9_]*/g;
    const lastPos = new Map();
    let m;
    while ((m = re.exec(cleaned)) !== null) {
      const w = m[0];
      if (w.length > prefix.length) {
        lastPos.set(w, m.index);
      }
    }
    const lowerPrefix = prefix.toLowerCase();
    const exactCase = [];
    const foldCase = [];
    lastPos.forEach((pos, word) => {
      if (word === prefix) return;
      if (word.startsWith(prefix)) {
        exactCase.push({ word, pos });
      } else if (word.toLowerCase().startsWith(lowerPrefix)) {
        foldCase.push({ word, pos });
      }
    });
    exactCase.sort((a, b) => b.pos - a.pos);
    foldCase.sort((a, b) => b.pos - a.pos);
    return exactCase.concat(foldCase).slice(0, MAX_ITEMS).map(x => x.word);
  }

  /* Exact pixel coordinates of char index inside textarea using a hidden mirror div */
  function getCaretCoords(ta, index) {
    const mirror = document.createElement('div');
    const cs = window.getComputedStyle(ta);
    const props = [
      'boxSizing', 'width', 'overflowX', 'overflowY',
      'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
      'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
      'fontStyle', 'fontVariant', 'fontWeight', 'fontStretch', 'fontSize',
      'lineHeight', 'fontFamily', 'textAlign', 'textTransform', 'letterSpacing',
      'wordSpacing', 'tabSize', 'MozTabSize', 'whiteSpace', 'wordWrap'
    ];
    mirror.style.position = 'fixed';
    mirror.style.top = '-9999px';
    mirror.style.left = '-9999px';
    mirror.style.visibility = 'hidden';
    mirror.style.pointerEvents = 'none';
    props.forEach(p => { mirror.style[p] = cs[p]; });
    mirror.style.whiteSpace = 'pre-wrap';
    mirror.style.wordWrap = 'break-word';
    mirror.style.height = 'auto';

    const before = ta.value.slice(0, index);
    mirror.textContent = before;
    const marker = document.createElement('span');
    marker.textContent = ta.value.slice(index, index + 1) || '\u200b';
    mirror.appendChild(marker);
    document.body.appendChild(mirror);

    const lineH = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) * 1.55) || 21;
    const top = marker.offsetTop - ta.scrollTop;
    const left = marker.offsetLeft - ta.scrollLeft;
    document.body.removeChild(mirror);
    return { top, left, lineHeight: lineH };
  }

  function replaceText(ta, start, end, insert, cursorOffset, onChange) {
    const val = ta.value;
    ta.value = val.slice(0, start) + insert + val.slice(end);
    const pos = start + (cursorOffset != null ? cursorOffset : insert.length);
    ta.selectionStart = ta.selectionEnd = pos;
    if (typeof onChange === 'function') onChange(ta.value);
  }

  function attach(ta, onChange) {
    if (!ta) return;
    const wrap = ta.parentElement;
    if (!wrap) return;

    const popup = document.createElement('div');
    popup.className = 'code-ac-popup hidden';
    popup.setAttribute('role', 'listbox');
    wrap.appendChild(popup);

    const ac = {
      open: false,
      items: [],
      selected: 0,
      tokenStart: 0,
      prefix: ''
    };

    function hidePopup() {
      ac.open = false;
      ac.items = [];
      ac.selected = 0;
      popup.classList.add('hidden');
    }

    function renderPopup() {
      if (!ac.open || !ac.items.length) {
        hidePopup();
        return;
      }
      const pLen = ac.prefix.length;
      const rows = ac.items.map((w, idx) => {
        const head = escHtml(w.slice(0, pLen));
        const tail = escHtml(w.slice(pLen));
        return `<div class="code-ac-item ${idx === ac.selected ? 'active' : ''}" role="option" data-ac-idx="${idx}"><span class="code-ac-match">${head}</span>${tail}</div>`;
      }).join('');
      popup.innerHTML = `${rows}<div class="code-ac-foot">仅提示上文词 · Tab / Enter 补全</div>`;
      popup.classList.remove('hidden');

      const coords = getCaretCoords(ta, ac.tokenStart);
      const maxLeft = Math.max(8, ta.clientWidth - 230);
      const left = Math.min(Math.max(8, coords.left), maxLeft);
      const estH = ac.items.length * 29 + 28;
      let top = coords.top + coords.lineHeight + 3;
      if (top + estH > ta.clientHeight && coords.top - estH > 4) {
        top = coords.top - estH - 3;
      }
      popup.style.left = `${left}px`;
      popup.style.top = `${Math.max(4, top)}px`;
    }

    function acceptSelected() {
      if (!ac.open || !ac.items.length) return false;
      const chosen = ac.items[ac.selected];
      const pos = ta.selectionStart;
      replaceText(ta, ac.tokenStart, pos, chosen, chosen.length, onChange);
      hidePopup();
      return true;
    }

    function updateAutocomplete() {
      if (ta.selectionStart !== ta.selectionEnd) {
        hidePopup();
        return;
      }
      const pos = ta.selectionStart;
      const val = ta.value;
      // Do not popup when caret is inside an existing word
      if (/[A-Za-z0-9_]/.test(val[pos] || '')) {
        hidePopup();
        return;
      }
      const before = val.slice(0, pos);
      const m = before.match(/([A-Za-z_][A-Za-z0-9_]*)$/);
      if (!m || m[1].length < MIN_PREFIX_LEN) {
        hidePopup();
        return;
      }
      const prefix = m[1];
      const tokenStart = pos - prefix.length;
      const candidates = getAboveCandidates(val, tokenStart, prefix);
      if (!candidates.length) {
        hidePopup();
        return;
      }
      ac.open = true;
      ac.items = candidates;
      ac.selected = 0;
      ac.tokenStart = tokenStart;
      ac.prefix = prefix;
      renderPopup();
    }

    popup.addEventListener('mousedown', e => {
      e.preventDefault();
      const item = e.target.closest('[data-ac-idx]');
      if (!item) return;
      ac.selected = Number(item.dataset.acIdx);
      acceptSelected();
      ta.focus();
    });

    ta.addEventListener('input', () => {
      if (typeof onChange === 'function') onChange(ta.value);
      updateAutocomplete();
    });

    ta.addEventListener('click', () => hidePopup());
    ta.addEventListener('scroll', () => { if (ac.open) hidePopup(); });
    ta.addEventListener('blur', () => hidePopup());

    ta.addEventListener('keydown', e => {
      if (e.isComposing) return;

      // 1. Autocomplete navigation & acceptance
      if (ac.open) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          ac.selected = (ac.selected + 1) % ac.items.length;
          renderPopup();
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          ac.selected = (ac.selected - 1 + ac.items.length) % ac.items.length;
          renderPopup();
          return;
        }
        if (e.key === 'Tab' || e.key === 'Enter') {
          e.preventDefault();
          acceptSelected();
          return;
        }
        if (e.key === 'Escape') {
          e.preventDefault();
          hidePopup();
          return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          hidePopup();
        }
      }

      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const val = ta.value;

      // 2. Enter -> Auto-indent matching current block level (plus extra indent after '{' or 'case ...:')
      if (e.key === 'Enter' && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const lineBefore = val.slice(lineStart, start);
        const baseIndent = (lineBefore.match(/^[ \t]*/) || [''])[0];
        const trimmedBefore = lineBefore.trimEnd();
        const nextChar = val[end] || '';

        if (trimmedBefore.endsWith('{') && nextChar === '}') {
          const insert = '\n' + baseIndent + INDENT + '\n' + baseIndent;
          replaceText(ta, start, end, insert, 1 + baseIndent.length + INDENT.length, onChange);
        } else if (trimmedBefore.endsWith('{') || /^(case\b.*|default)\s*:$/.test(trimmedBefore.trim())) {
          const insert = '\n' + baseIndent + INDENT;
          replaceText(ta, start, end, insert, insert.length, onChange);
        } else {
          const insert = '\n' + baseIndent;
          replaceText(ta, start, end, insert, insert.length, onChange);
        }
        hidePopup();
        return;
      }

      // 3. Typing '}' on a whitespace-only line -> smart dedent by 1 level (4 spaces or 1 tab)
      if (e.key === '}' && !e.ctrlKey && !e.altKey && !e.metaKey && start === end) {
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const lineBefore = val.slice(lineStart, start);
        if (/^[ \t]+$/.test(lineBefore)) {
          let newIndent = null;
          if (lineBefore.endsWith(INDENT)) newIndent = lineBefore.slice(0, -INDENT.length);
          else if (lineBefore.endsWith('\t')) newIndent = lineBefore.slice(0, -1);
          if (newIndent !== null) {
            e.preventDefault();
            replaceText(ta, lineStart, end, newIndent + '}', newIndent.length + 1, onChange);
            hidePopup();
            return;
          }
        }
      }

      // 4. Tab / Shift+Tab indentation (single line or multi-line block)
      if (e.key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey) {
          const blockStart = val.lastIndexOf('\n', start - 1) + 1;
          const block = val.slice(blockStart, end);
          const lines = block.split('\n');
          let firstRemoved = 0;
          let totalRemoved = 0;
          const outLines = lines.map((ln, idx) => {
            let rm = 0;
            if (ln.startsWith(INDENT)) rm = INDENT.length;
            else if (ln.startsWith('\t')) rm = 1;
            else {
              const m = ln.match(/^ +/);
              if (m) rm = Math.min(INDENT.length, m[0].length);
            }
            if (idx === 0) firstRemoved = rm;
            totalRemoved += rm;
            return ln.slice(rm);
          });
          ta.value = val.slice(0, blockStart) + outLines.join('\n') + val.slice(end);
          ta.selectionStart = Math.max(blockStart, start - firstRemoved);
          ta.selectionEnd = Math.max(ta.selectionStart, end - totalRemoved);
          if (typeof onChange === 'function') onChange(ta.value);
          return;
        }

        if (start !== end && val.slice(start, end).includes('\n')) {
          const blockStart = val.lastIndexOf('\n', start - 1) + 1;
          const block = val.slice(blockStart, end);
          const lines = block.split('\n');
          const outLines = lines.map(ln => INDENT + ln);
          ta.value = val.slice(0, blockStart) + outLines.join('\n') + val.slice(end);
          ta.selectionStart = start + INDENT.length;
          ta.selectionEnd = end + INDENT.length * lines.length;
          if (typeof onChange === 'function') onChange(ta.value);
          return;
        }

        replaceText(ta, start, end, INDENT, INDENT.length, onChange);
      }
    });
  }

  window.CodeEditorEnhance = {
    attach,
    getAboveCandidates
  };
})();
