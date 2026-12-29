/* 哈工大机试刷题库 · C 代码编辑器增强（VS Code 风格语法高亮 + 行号 + 换行自动对齐 + 仅上文词表提示） */
(function () {
  'use strict';

  const INDENT = '    ';
  const MIN_PREFIX_LEN = 2;
  const MAX_ITEMS = 6;

  const CTRL_KW = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
    'break', 'continue', 'return', 'goto', 'sizeof'
  ]);

  const TYPE_KW = new Set([
    'void', 'char', 'short', 'int', 'long', 'float', 'double',
    'signed', 'unsigned', 'struct', 'union', 'enum', 'typedef',
    'const', 'static', 'extern', 'auto', 'register', 'volatile',
    'inline', 'restrict', 'size_t', 'FILE', 'NULL', 'bool', 'true', 'false'
  ]);

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Single-pass C lexical syntax highlighter (zero regex-on-HTML corruption) */
  function highlightC(src) {
    const s = String(src == null ? '' : src);
    const n = s.length;
    let out = '';
    let i = 0;
    let lineStart = true;

    while (i < n) {
      const ch = s[i];
      const next = s[i + 1] || '';

      // Newline
      if (ch === '\n') {
        out += '\n';
        i++;
        lineStart = true;
        continue;
      }

      // Leading spaces preserve lineStart
      if (ch === ' ' || ch === '\t' || ch === '\r') {
        out += ch;
        i++;
        continue;
      }

      // Line comment //
      if (ch === '/' && next === '/') {
        let j = i + 2;
        while (j < n && s[j] !== '\n') j++;
        out += `<span class="tok-cm">${escHtml(s.slice(i, j))}</span>`;
        i = j;
        lineStart = false;
        continue;
      }

      // Block comment /* ... */
      if (ch === '/' && next === '*') {
        let j = i + 2;
        while (j < n && !(s[j] === '*' && s[j + 1] === '/')) j++;
        if (j < n) j += 2;
        out += `<span class="tok-cm">${escHtml(s.slice(i, j))}</span>`;
        i = j;
        lineStart = false;
        continue;
      }

      // Preprocessor directive at start of line (#include, #define, etc.)
      if (lineStart && ch === '#') {
        let j = i + 1;
        while (j < n && (s[j] === ' ' || s[j] === '\t')) j++;
        while (j < n && /[A-Za-z0-9_]/.test(s[j])) j++;
        const dir = s.slice(i, j);
        out += `<span class="tok-pp">${escHtml(dir)}</span>`;
        i = j;
        lineStart = false;

        // Highlight <header.h> right after #include
        if (/^#\s*include$/.test(dir)) {
          let k = i;
          while (k < n && (s[k] === ' ' || s[k] === '\t')) k++;
          if (s[k] === '<') {
            let m = k + 1;
            while (m < n && s[m] !== '>' && s[m] !== '\n') m++;
            if (s[m] === '>') m++;
            out += escHtml(s.slice(i, k)) + `<span class="tok-hdr">${escHtml(s.slice(k, m))}</span>`;
            i = m;
          }
        }
        continue;
      }

      lineStart = false;

      // String or char literal
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < n && s[j] !== '\n') {
          if (s[j] === '\\') { j += 2; continue; }
          if (s[j] === quote) { j++; break; }
          j++;
        }
        out += `<span class="tok-str">${escHtml(s.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Number literal (hex, float, int)
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(next))) {
        let j = i;
        if (ch === '0' && (next === 'x' || next === 'X')) {
          j += 2;
          while (j < n && /[0-9a-fA-F]/.test(s[j])) j++;
        } else {
          while (j < n && /[0-9.]/.test(s[j])) j++;
          if ((s[j] === 'e' || s[j] === 'E') && /[0-9+-]/.test(s[j + 1] || '')) {
            j++;
            if (s[j] === '+' || s[j] === '-') j++;
            while (j < n && /[0-9]/.test(s[j])) j++;
          }
        }
        while (j < n && /[uUlLfF]/.test(s[j])) j++;
        out += `<span class="tok-num">${escHtml(s.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Identifier / keyword / type / function name / variable name
      if (/[A-Za-z_]/.test(ch)) {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_]/.test(s[j])) j++;
        const word = s.slice(i, j);
        if (CTRL_KW.has(word)) {
          out += `<span class="tok-kw">${escHtml(word)}</span>`;
        } else if (TYPE_KW.has(word)) {
          out += `<span class="tok-type">${escHtml(word)}</span>`;
        } else {
          // Peek past optional spaces for '(' to recognize function names
          let k = j;
          while (k < n && (s[k] === ' ' || s[k] === '\t')) k++;
          if (s[k] === '(') {
            out += `<span class="tok-fn">${escHtml(word)}</span>`;
          } else {
            out += `<span class="tok-var">${escHtml(word)}</span>`;
          }
        }
        i = j;
        continue;
      }

      // Brackets
      if (ch === '{' || ch === '}' || ch === '(' || ch === ')' || ch === '[' || ch === ']') {
        out += `<span class="tok-brk">${escHtml(ch)}</span>`;
        i++;
        continue;
      }

      // Operators
      if ('+-*/%=!<>|&^~?:'.indexOf(ch) !== -1) {
        out += `<span class="tok-op">${escHtml(ch)}</span>`;
        i++;
        continue;
      }

      out += escHtml(ch);
      i++;
    }
    return out;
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
      'boxSizing', 'overflowX', 'overflowY',
      'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
      'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
      'fontStyle', 'fontVariant', 'fontWeight', 'fontStretch', 'fontSize',
      'lineHeight', 'fontFamily', 'textAlign', 'textTransform', 'letterSpacing',
      'wordSpacing', 'tabSize', 'MozTabSize', 'whiteSpace'
    ];
    mirror.style.position = 'fixed';
    mirror.style.top = '-9999px';
    mirror.style.left = '-9999px';
    mirror.style.visibility = 'hidden';
    mirror.style.pointerEvents = 'none';
    props.forEach(p => { mirror.style[p] = cs[p]; });
    mirror.style.whiteSpace = 'pre';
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

  function attach(ta, onChange) {
    if (!ta) return;
    const wrap = ta.parentElement;
    if (!wrap) return;

    // Build line-number gutter + syntax-highlight backing layer
    const gutter = document.createElement('div');
    gutter.className = 'code-gutter';
    gutter.setAttribute('aria-hidden', 'true');

    const layerBox = document.createElement('div');
    layerBox.className = 'code-layer-box';

    const hlPre = document.createElement('pre');
    hlPre.className = 'code-hl-layer';
    hlPre.setAttribute('aria-hidden', 'true');
    const hlCode = document.createElement('code');
    hlPre.appendChild(hlCode);

    const popup = document.createElement('div');
    popup.className = 'code-ac-popup hidden';
    popup.setAttribute('role', 'listbox');

    wrap.insertBefore(gutter, ta);
    wrap.insertBefore(layerBox, ta);
    layerBox.appendChild(hlPre);
    layerBox.appendChild(ta);
    layerBox.appendChild(popup);
    wrap.classList.add('code-editor-enhanced');

    function syncVisual() {
      const val = ta.value;
      // Add trailing space after final newline so scroll height matches textarea exactly
      const html = highlightC(val) + (val.endsWith('\n') ? ' ' : '');
      hlCode.innerHTML = html;

      const lineCount = val.split('\n').length;
      let nums = '';
      for (let k = 1; k <= lineCount; k++) nums += k + '\n';
      gutter.textContent = nums;

      hlPre.scrollTop = ta.scrollTop;
      hlPre.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
    }

    function replaceText(start, end, insert, cursorOffset) {
      const val = ta.value;
      ta.value = val.slice(0, start) + insert + val.slice(end);
      const pos = start + (cursorOffset != null ? cursorOffset : insert.length);
      ta.selectionStart = ta.selectionEnd = pos;
      syncVisual();
      if (typeof onChange === 'function') onChange(ta.value);
    }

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
      replaceText(ac.tokenStart, pos, chosen, chosen.length);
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
      syncVisual();
      if (typeof onChange === 'function') onChange(ta.value);
      updateAutocomplete();
    });

    ta.addEventListener('scroll', () => {
      hlPre.scrollTop = ta.scrollTop;
      hlPre.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
      if (ac.open) hidePopup();
    });

    ta.addEventListener('click', () => hidePopup());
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
          replaceText(start, end, insert, 1 + baseIndent.length + INDENT.length);
        } else if (trimmedBefore.endsWith('{') || /^(case\b.*|default)\s*:$/.test(trimmedBefore.trim())) {
          const insert = '\n' + baseIndent + INDENT;
          replaceText(start, end, insert, insert.length);
        } else {
          const insert = '\n' + baseIndent;
          replaceText(start, end, insert, insert.length);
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
            replaceText(lineStart, end, newIndent + '}', newIndent.length + 1);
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
          syncVisual();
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
          syncVisual();
          if (typeof onChange === 'function') onChange(ta.value);
          return;
        }

        replaceText(start, end, INDENT, INDENT.length);
      }
    });

    // Initial paint
    syncVisual();
  }

  window.CodeEditorEnhance = {
    attach,
    highlightC,
    getAboveCandidates
  };
})();
