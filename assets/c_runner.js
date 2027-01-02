/* Unified C Runner: Online Godbolt GCC 14.2 (default when online) + Offline JSCPP fallback */
window.CRunner = (function () {
  const GODBOLT_URL = 'https://godbolt.org/api/compiler/cg142/compile';

  function stripAnsi(s) {
    return String(s || '').replace(/\x1b\[[0-9;]*[a-zA-Z]/g, '');
  }

  function normalizeOutput(s) {
    return String(s || '')
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map(line => line.replace(/[ \t]+$/g, ''))
      .join('\n')
      .replace(/\n+$/g, '');
  }

  function buildCompileHint(errText) {
    const tips = [];
    if (/stray '\\3(?:4[0-7]|5[0-7])'|extended character|U\+(?:FF|20|22|30)|invalid suffix "[^"]*[^\x00-\x7f]|error:[^\n]*[；，（）“”‘’：！？−—]/i.test(errText)) {
      tips.push('检测到中文/全角符号（如 ；，（）“” 或全角减号 −），请全部替换为英文半角符号。');
    }
    if (/implicit declaration of function/i.test(errText)) {
      tips.push('存在未声明函数或漏写头文件（如 sqrt/fabs 在 <math.h>，malloc/free/abs 在 <stdlib.h>）。');
    }
    if (/expected [';')}]/.test(errText)) {
      tips.push('请检查报错行或其上一行末尾是否漏写分号 ; 或括号未成对闭合。');
    }
    if (/undefined reference to/i.test(errText)) {
      tips.push('链接阶段找不到函数定义，请检查函数名拼写与大小写（注意 C 语言区分大小写）。');
    }
    return tips.length ? '\n\n【常见排错提示】\n• ' + tips.join('\n• ') : '';
  }

  function buildRuntimeHint(code, stderrText) {
    if (code === 139 || /SIGSEGV/i.test(stderrText)) {
      return '\n【运行提示】发生段错误（SIGSEGV）：常见原因为 scanf 漏写取地址符 &、数组下标越界或解引用空指针。';
    }
    if (code === 136 || /SIGFPE/i.test(stderrText)) {
      return '\n【运行提示】发生算术异常（SIGFPE）：请检查是否出现了除以 0 或对 0 取余。';
    }
    if (code === 134 || /SIGABRT/i.test(stderrText)) {
      return '\n【运行提示】程序异常中止（SIGABRT）：常见原因为非法释放内存或越界破坏堆内存。';
    }
    return '';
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
            // -std=gnu99 -fpermissive matches Code::Blocks / Dev-C++ / HIT textbook C compatibility
            // (allows textbook habits such as math.h + abs(), gets(), implicit int main, C99 for-init, M_PI)
            userArguments: '-O2 -std=gnu99 -fpermissive -fdiagnostics-color=never -lm',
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
      const buildStderr = stripAnsi((data.buildResult && data.buildResult.stderr || []).map(x => x.text).join('\n'));
      const runStdout = stripAnsi((data.stdout || []).map(x => x.text).join('\n'));
      const runStderr = stripAnsi((data.stderr || []).map(x => x.text).join('\n'));

      if (data.buildResult && data.buildResult.code !== 0) {
        const msg = (buildStderr || '编译失败') + buildCompileHint(buildStderr);
        return {
          ok: false,
          engine: 'GCC 14.2（在线）',
          compileError: msg,
          stdout: '',
          stderr: msg,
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
      const isCrash = data.code < 0 || data.code >= 128 || /signal|segfault|abort|floating point|killed/i.test(runStderr);
      const isVoidMain = /\bvoid\s+main\s*\(/.test(code);
      const runOk = data.code === 0 || (!isCrash && isVoidMain);
      const finalStderr = runOk ? runStderr : (runStderr + buildRuntimeHint(data.code, runStderr));
      return {
        ok: runOk,
        engine: 'GCC 14.2（在线）',
        compileError: '',
        stdout: runStdout,
        stderr: finalStderr,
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
    let effectiveMode = preferredMode;
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const r = await runCode(code, tc.input || '', effectiveMode);
      // If auto mode fell back to offline on case 1 due to network failure, keep offline for remaining cases
      if (effectiveMode === 'auto' && r.fallbackNote) {
        effectiveMode = 'offline';
      }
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
