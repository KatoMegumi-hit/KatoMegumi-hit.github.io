/* Unified C Runner: Online Godbolt GCC 14.2 (default when online) + Offline JSCPP fallback */
window.CRunner = (function () {
  const GODBOLT_URL = 'https://godbolt.org/api/compiler/cg142/compile';

  function normalizeOutput(s) {
    return String(s || '')
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map(line => line.replace(/[ \t]+$/g, ''))
      .join('\n')
      .replace(/\n+$/g, '');
  }

  async function runOnlineGCC(code, stdin) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const t0 = performance.now();
    try {
      const resp = await fetch(GODBOLT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          source: code,
          lang: 'c',
          options: {
            userArguments: '-O2 -lm',
            executeParameters: { args: [], stdin: stdin || '' },
            compilerOptions: { executorRequest: true },
            filters: { execute: true }
          }
        }),
        signal: controller.signal
      });
      if (!resp.ok) {
        throw new Error('HTTP ' + resp.status);
      }
      const data = await resp.json();
      const elapsed = Math.round(performance.now() - t0);
      const buildStderr = (data.buildResult && data.buildResult.stderr || []).map(x => x.text).join('\n');
      const runStdout = (data.stdout || []).map(x => x.text).join('\n');
      const runStderr = (data.stderr || []).map(x => x.text).join('\n');

      if (data.buildResult && data.buildResult.code !== 0) {
        return {
          ok: false,
          engine: 'GCC 14.2（在线）',
          compileError: buildStderr || '编译失败',
          stdout: '',
          stderr: buildStderr,
          elapsed
        };
      }
      if (data.timedOut) {
        return {
          ok: false,
          engine: 'GCC 14.2（在线）',
          compileError: '',
          stdout: runStdout,
          stderr: '运行超时（请检查是否存在死循环）',
          elapsed
        };
      }
      return {
        ok: data.code === 0,
        engine: 'GCC 14.2（在线）',
        compileError: '',
        stdout: runStdout,
        stderr: runStderr,
        elapsed
      };
    } finally {
      clearTimeout(timer);
    }
  }

  function runOfflineJSCPP(code, stdin) {
    const t0 = performance.now();
    if (!window.OfflineCRunner) {
      return {
        ok: false,
        engine: '离线引擎',
        compileError: '离线 C 引擎未加载',
        stdout: '',
        stderr: '离线 C 引擎未加载',
        elapsed: 0
      };
    }
    try {
      const res = window.OfflineCRunner.run(code, stdin || '', 2500);
      return {
        ok: true,
        engine: '本地 JSCPP（离线）',
        compileError: '',
        stdout: res.stdout || '',
        stderr: '',
        elapsed: Math.round(performance.now() - t0)
      };
    } catch (e) {
      const rawMsg = String(e && e.message ? e.message : e);
      const hint = /Parsing Failure|does not exist|not defined|Memory overflow|cannot initialize|unacceptable array|must return/i.test(rawMsg)
        ? '\n（提示：离线 JSCPP 引擎仅支持基础 C 语法，涉及复杂结构体/fgets/qsort/动态内存时请切换上方“在线 GCC 14.2”运行）'
        : '';
      return {
        ok: false,
        engine: '本地 JSCPP（离线）',
        compileError: rawMsg + hint,
        stdout: '',
        stderr: rawMsg + hint,
        elapsed: Math.round(performance.now() - t0)
      };
    }
  }

  async function runCode(code, stdin, preferredMode) {
    // preferredMode: 'auto' | 'online' | 'offline'
    if (preferredMode === 'offline') {
      return runOfflineJSCPP(code, stdin);
    }
    if (preferredMode === 'online') {
      try {
        return await runOnlineGCC(code, stdin);
      } catch (e) {
        return {
          ok: false,
          engine: 'GCC 14.2（在线）',
          compileError: '在线编译请求失败：' + (e.message || e) + '（可切换“离线引擎”本地运行）',
          stdout: '',
          stderr: String(e.message || e),
          elapsed: 0
        };
      }
    }
    // auto: try online GCC first if navigator.onLine, seamlessly fallback to offline JSCPP on network failure
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      try {
        return await runOnlineGCC(code, stdin);
      } catch (_) {
        const fb = runOfflineJSCPP(code, stdin);
        fb.fallbackNote = '在线编译暂不可达，已自动切换本地离线引擎执行';
        return fb;
      }
    }
    return runOfflineJSCPP(code, stdin);
  }

  async function runTestCases(code, testCases, preferredMode) {
    const results = [];
    let passed = 0;
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const r = await runCode(code, tc.input || '', preferredMode);
      const actualNorm = normalizeOutput(r.stdout);
      const expectedNorm = normalizeOutput(tc.expectedOutput);
      const isPass = r.ok && !r.compileError && actualNorm === expectedNorm;
      if (isPass) passed++;
      results.push({
        index: i + 1,
        note: tc.note || ('测试样例 ' + (i + 1)),
        input: tc.input || '',
        expected: tc.expectedOutput || '',
        actual: r.stdout || '',
        stderr: r.compileError || r.stderr || '',
        engine: r.engine,
        elapsed: r.elapsed,
        passed: isPass
      });
      // If compile error on case 1, skip remaining cases to save time
      if (r.compileError) {
        for (let j = i + 1; j < testCases.length; j++) {
          results.push({
            index: j + 1,
            note: testCases[j].note || ('测试样例 ' + (j + 1)),
            input: testCases[j].input || '',
            expected: testCases[j].expectedOutput || '',
            actual: '',
            stderr: r.compileError,
            engine: r.engine,
            elapsed: 0,
            passed: false
          });
        }
        break;
      }
    }
    return { passed, total: testCases.length, results };
  }

  return { runCode, runTestCases, normalizeOutput };
})();
