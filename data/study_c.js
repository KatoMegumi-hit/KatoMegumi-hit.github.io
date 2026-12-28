/* 苏小红《C语言程序设计（第4版）》第 2～12 章自学精讲 v2（知识点→例题穿插排版，全部例题 GCC 实测通过） */
window.STUDY_C_BOOK = {
  "title": "C 语言程序设计（第 2～12 章完整自学精讲）",
  "subtitle": "对照苏小红《C语言程序设计（第4版）》逐节精讲：知识点→例题穿插排布，高度重合的递进例题行内展示前序版本、末版一键编写运行，章末直达对应课后编程/改错题",
  "chapters": [
    {
      "chNum": 2,
      "id": "c_ch2",
      "title": "第 2 章 基本数据类型",
      "subtitle": "2.1 常量与变量 · 2.2 简单输出 · 2.3 数据类型 · 2.4 sizeof · 2.5 赋值 · 2.6 补码与浮点存储",
      "exChapterId": "c_ch2",
      "units": [
        {
          "anchor": "s2-1",
          "title": "2.1 常量与变量",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>常量（不可改）</strong>：分为整型、实型、字符型、字符串字面量与枚举常量。C 语言中没有专门的逻辑类型关键字（C89），用整数 <code>0</code> 表示假、非 <code>0</code> 表示真。</li>\n  <li><strong>整型进制与后缀</strong>：八进制以数字 <code>0</code> 开头（如 <code>021 = 17</code>，只能含 0～7）；十六进制以 <code>0x</code>/<code>0X</code> 开头（如 <code>0x1F = 31</code>）；后缀 <code>U/u</code> 表无符号（不能为负）、<code>L/l</code> 表长整型、<code>UL</code> 表无符号长整型。</li>\n  <li><strong>实型（浮点）常量</strong>：① 小数形式<strong>必须有小数点</strong>（如 <code>18.0</code>、<code>.98</code>）；② 指数形式用 <code>e/E</code> 表示 10 的幂，<strong><code>e</code> 左侧不可省略、右侧必须为整数</strong>（如 <code>3.45e-6</code> 合法，<code>e5</code> 或 <code>2e1.5</code> 非法）；默认按 <code>double</code> 处理，加 <code>F/f</code> 为 <code>float</code>。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常量分类</th><th>合法示例</th><th>核心规则与易错点</th></tr></thead>\n  <tbody>\n    <tr><td>整型（十/八/十六进制）</td><td><code>17</code>、<code>021</code>、<code>0x11</code>、<code>30U</code>、<code>1024L</code></td><td>默认有符号；<code>089</code> 非法（八进制无 8、9）；<code>-30u</code> 非法</td></tr>\n    <tr><td>实型（小数/指数）</td><td><code>3.14</code>、<code>.5</code>、<code>1.25e-2f</code></td><td>无 <code>unsigned</code> 之分；默认双精度 <code>double</code></td></tr>\n    <tr><td>字符型 vs 字符串</td><td><code>'A'</code> vs <code>\"A\"</code></td><td>单引号仅 1 字符（占 1 B）；双引号串尾隐含 <code>'\\0'</code>（<code>\"A\"</code> 占 2 B）</td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong>变量定义与命名规则</strong>：先定义后使用（<code>类型名 变量名;</code>）；标识符只能含<strong>字母、数字、下划线</strong>且<strong>不能以数字开头</strong>，严格<strong>区分大小写</strong>，不能与关键字重名。未初始化的局部自动变量值是<strong>随机垃圾值</strong>。</li>\n  <li><strong>注释与主函数</strong>：<code>//</code> 单行注释、<code>/* ... */</code> 多行注释；每个 C 程序有且仅有一个 <code>int main(void)</code> 作为执行入口，语句以分号 <code>;</code> 结尾。</li>\n  <li><strong>定义时初始化写法</strong>：可写 <code>int a = 0, b = 0;</code>，但<strong>不能写成 <code>int a = b = 0;</code></strong>（定义时不支持连等）。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 2.1a（基础写法对照）</span><span>先定义变量，再逐一赋值（后续例 2.1b 在定义同时初始化并打印输出）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int main(void) {\n    int a; float b; char c;\n    a = 1; b = 2.5f; c = 'A';   /* 也可直接写 int a = 1; float b = 2.5f; char c = 'A'; */\n    return 0;\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-2-1b",
              "label": "例 2.1b",
              "mergedNote": "承接例 2.1a",
              "title": "定义并初始化整型、实型、字符型变量并屏幕输出",
              "desc": "演示 #include <stdio.h> 预处理指令，以及用 %d、%f、%c 输出变量值。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 1;\n    float b = 2.5f;\n    char c = 'A';\n    printf(\"a = %d\\n\", a);\n    printf(\"b = %f\\n\", b);\n    printf(\"c = %c\\n\", c);\n    printf(\"End of program\\n\");\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 定义并初始化 a=1, b=2.5f, c='A'，依次用 %d, %f, %c 输出并打印 End of program\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "a = 1\nb = 2.500000\nc = A\nEnd of program",
                  "note": "%f 默认输出6位小数"
                }
              ],
              "note": "<code>#include &lt;stdio.h&gt;</code> 是编译预处理命令，末尾<strong>不加分号</strong>；<code>%f</code> 未指定精度时默认输出 <strong>6 位小数</strong>。"
            }
          ]
        },
        {
          "anchor": "s2-2",
          "title": "2.2～2.4 屏幕输出、数据类型全览与 sizeof 运算符",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>内存按字节编址</strong>：1 字节（Byte）= 8 位（bit，二进制 0/1），可表示 256 个不同值（0～255）；单位换算 <code>1 KB = 1024 B</code>，<code>1 MB = 1024 KB</code>，<code>1 GB = 1024 MB</code>。</li>\n  <li><strong>C 标准只保证相对大小</strong>：<code>sizeof(short) ≤ sizeof(int) ≤ sizeof(long) ≤ sizeof(long long)</code>，不同编译器/系统下字节数可能不同，因此必须用 <strong><code>sizeof</code> 运算符</strong>（不是函数！在编译期求值，零运行开销）获取准确字节数。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>数据类型</th><th>常见大小(32/64位)</th><th>printf / scanf 格式符</th><th>典型表数范围 / 有效位数</th></tr></thead>\n  <tbody>\n    <tr><td><code>char</code> / <code>unsigned char</code></td><td>1 B (8 bit)</td><td><code>%c</code></td><td>-128～127 / 0～255（存 ASCII 码）</td></tr>\n    <tr><td><code>short</code></td><td>2 B (16 bit)</td><td><code>%hd</code></td><td>-32768 ～ 32767（-2<sup>15</sup> ～ 2<sup>15</sup>-1）</td></tr>\n    <tr><td><code>int</code></td><td>4 B (32 bit)</td><td><code>%d</code></td><td>-2147483648 ～ 2147483647（约 ±2.1×10<sup>9</sup>）</td></tr>\n    <tr><td><code>long long</code></td><td>8 B (64 bit)</td><td><code>%lld</code></td><td>约 ±9.2×10<sup>18</sup>（大数/阶乘首选）</td></tr>\n    <tr><td><code>float</code></td><td>4 B</td><td><code>%f</code> / <code>%f</code></td><td>约 <strong>6～7 位</strong>有效数字</td></tr>\n    <tr><td><code>double</code></td><td>8 B</td><td><code>%f</code> / <code>%lf</code></td><td>约 <strong>15～16 位</strong>有效数字（机试小数首选）</td></tr>\n    <tr><td>构造与指针类型</td><td>按定义/字长</td><td><code>%p</code>（地址）</td><td>数组、结构体 <code>struct</code>、共用体 <code>union</code>、枚举 <code>enum</code>、指针、<code>void</code></td></tr>\n  </tbody>\n</table></div>",
          "examples": [
            {
              "id": "cex-2-2",
              "label": "例 2.2",
              "title": "用 sizeof 计算并显示各基本数据类型所占字节数",
              "desc": "实测当前编译环境下 char、short、int、long long、float、double 占用内存大小。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"char: %d\\n\", (int)sizeof(char));\n    printf(\"short: %d\\n\", (int)sizeof(short));\n    printf(\"int: %d\\n\", (int)sizeof(int));\n    printf(\"long long: %d\\n\", (int)sizeof(long long));\n    printf(\"float: %d\\n\", (int)sizeof(float));\n    printf(\"double: %d\\n\", (int)sizeof(double));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 使用 sizeof(...) 输出 char/short/int/long long/float/double 各自字节数\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "char: 1\nshort: 2\nint: 4\nlong long: 8\nfloat: 4\ndouble: 8",
                  "note": "标准平台字节数"
                }
              ],
              "note": "<code>sizeof</code> 既可接类型名 <code>sizeof(int)</code>（括号不可省），也可接变量名 <code>sizeof a</code>；其返回值为无符号整型 <code>size_t</code>。"
            }
          ]
        },
        {
          "anchor": "s2-5",
          "title": "2.5～2.6 赋值运算、整数补码与浮点数存储原理",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>赋值运算符 <code>=</code>（右结合）</strong>：方向为“右值 → 左变量”，左侧必须是单个变量（<code>a + b = c</code> 非法，<code>x = x + 1</code> 表示读旧值加 1 后写回）。赋值表达式本身有值，等于赋值后左操作数的值，故支持<strong>多重赋值</strong> <code>a = b = c = 0;</code>（等价于 <code>a = (b = (c = 0));</code>）。</li>\n  <li><strong>整数在内存中的存储（补码）</strong>：无符号整数最高位是数据位；有符号整数最高位是符号位（<code>0</code> 正 <code>1</code> 负）。正数的原码=反码=补码；<strong>负数一律以补码存储</strong>（符号位不变，其余各位取反得反码，再加 1 得补码）。例如 16 位有符号 <code>-1</code> 的补码为全 <code>1</code>（若按无符号解释则是 <code>65535</code>）。</li>\n  <li><strong>为什么用补码？</strong>① 把减法统一转化为加法运算（<code>7 - 6 = 7 + (-6)</code>）；② 消除了 <code>+0</code> 和 <code>-0</code> 的二义性（0 的补码唯一为全 0），多表示一个最小值 <code>-2<sup>n-1</sup></code>（如 16 位 <code>-32768</code>）。</li>\n  <li><strong>浮点数在内存中的存储（<code>N = S × 2<sup>J</sup></code>）</strong>：由<strong>阶码（指数 J）</strong>和<strong>尾数（小数 S）</strong>构成——<strong>阶码位数决定表数范围，尾数位数决定有效精度</strong>。浮点数只是实数的有限位近似，将高精度实数赋给 <code>float</code> 会截断产生舍入误差。</li>\n</ul>",
          "examples": [
            {
              "id": "cex-2-3",
              "label": "例 2.3",
              "title": "单精度 float 与双精度 double 有效数字截断对比",
              "desc": "将同一实型常量 123456.789e4 分别赋给 float 和 double，观察精度差异。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    float a = 123456.789e4f;\n    double b = 123456.789e4;\n    printf(\"%f\\n%f\\n\", a, b);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    float a = 123456.789e4f;\n    double b = 123456.789e4;\n    printf(\"%f\\n%f\\n\", a, b);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "1234567936.000000\n1234567890.000000",
                  "note": "float 第8位起失真，double 精确"
                }
              ],
              "note": "<code>float</code> 只有约 7 位有效数字，1234567890 已被舍入为 1234567936；机试中凡涉及实数运算应统一使用 <code>double</code>。"
            }
          ]
        },
        {
          "anchor": "s2-err",
          "title": "第 2 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>错误写法</th><th>错因解析与正确写法</th><th>错误类型</th></tr></thead>\n  <tbody>\n    <tr><td>变量未定义就使用 / 大小写写错</td><td>如定义 <code>newValue</code> 却用 <code>newvalue</code>，标识符严格区分大小写</td><td>编译错误</td></tr>\n    <tr><td><code>int x = y = 2.5;</code></td><td>① 不可在定义时连等初始化；② 小数赋给 <code>int</code> 会直接截断小数部分变成 2</td><td>编译/精度错</td></tr>\n    <tr><td><code>printf(\"%d\", 2.5);</code></td><td>格式符与数据类型不匹配，输出实数必须用 <code>%f</code></td><td>运行时错误</td></tr>\n    <tr><td>在可执行语句之后定义变量（C89）</td><td>C99 已放宽，但养成块首集中声明或定义即初始化的习惯更安全</td><td>兼容性注意</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 3,
      "id": "c_ch3",
      "title": "第 3 章 基本算术运算",
      "subtitle": "3.1 算术/复合赋值/自增减 · 3.2 宏常量 · 3.3 const 常量 · 3.4 类型转换 · 3.5 标准数学函数",
      "exChapterId": "c_ch3",
      "units": [
        {
          "anchor": "s3-1",
          "title": "3.1 算术运算符、复合赋值与 ++/-- 运算符",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>优先级</th><th>运算符</th><th>目数与结合性</th><th>关键运算规则与实例</th></tr></thead>\n  <tbody>\n    <tr><td>高</td><td>后缀 <code>++</code> <code>--</code></td><td>单目 · 左结合</td><td>先用当前值，再加/减 1（仅作用于变量，不可写 <code>(a+b)++</code>）</td></tr>\n    <tr><td>↓</td><td>前缀 <code>++</code> <code>--</code>、负号 <code>-</code></td><td>单目 · 右结合</td><td><code>m = -n++</code> 等价 <code>m = -(n++)</code>（先取 <code>-n</code> 赋给 <code>m</code>，再 <code>n=n+1</code>）</td></tr>\n    <tr><td>↓</td><td><code>*</code> <code>/</code> <code>%</code></td><td>双目 · 左结合</td><td>整数相除截断小数（<code>12/5=2</code>）；<code>%</code> <strong>限于整型</strong>，余数符号同<strong>被除数</strong>（<code>11%-5=1</code>，<code>-11%5=-1</code>）</td></tr>\n    <tr><td>↓</td><td><code>+</code> <code>-</code></td><td>双目 · 左结合</td><td>C 语言没有幂运算符（乘方用 <code>pow(x,y)</code>）</td></tr>\n    <tr><td>低</td><td><code>=</code> <code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code></td><td>双目 · <strong>右结合</strong></td><td><code>n *= m + 1</code> 等价 <code>n = n * (m + 1)</code>（右侧整体加括号！符号间不能有空格）</td></tr>\n  </tbody>\n</table></div>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>自增/自减语句（初值 <code>n = 3</code>）</th><th>等价两条语句</th><th>执行后 <code>m</code></th><th>执行后 <code>n</code></th></tr></thead>\n  <tbody>\n    <tr><td><code>m = n++;</code></td><td><code>m = n; n = n + 1;</code></td><td>3</td><td>4</td></tr>\n    <tr><td><code>m = ++n;</code></td><td><code>n = n + 1; m = n;</code></td><td>4</td><td>4</td></tr>\n    <tr><td><code>m = n--;</code></td><td><code>m = n; n = n - 1;</code></td><td>3</td><td>2</td></tr>\n    <tr><td><code>m = --n;</code></td><td><code>n = n - 1; m = n;</code></td><td>2</td><td>2</td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong>经典复合赋值连算</strong>（右结合！）：若 <code>a = 3</code>，执行 <code>a += a -= a * a;</code>：① 先算 <code>a -= a*a</code> 得 <code>a = 3 - 9 = -6</code>；② 再算 <code>a += a</code> 得 <code>a = (-6) + (-6) = -12</code>。</li>\n  <li><strong>未定义行为警告</strong>：同一条语句中不要对同一个变量多次使用 <code>++</code>/<code>--</code>（如 <code>printf(\"%d %d\", a++, ++a)</code>），不同编译器求值顺序不同！</li>\n</ul>",
          "examples": [
            {
              "id": "cex-3-1",
              "label": "例 3.1",
              "title": "拆分三位整数的百位、十位、个位并求和",
              "desc": "利用整数除法 / 与求余 % 分离各位数字（数位拆分基础模板）。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int x, b2, b1, b0, sum;\n    if (scanf(\"%d\", &x) != 1) return 0;\n    b2 = x / 100;\n    b1 = (x / 10) % 10;\n    b0 = x % 10;\n    sum = b2 + b1 + b0;\n    printf(\"b2 = %d, b1 = %d, b0 = %d, sum = %d\\n\", b2, b1, b0, sum);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x;\n    scanf(\"%d\", &x);\n    // 分离百位 b2、十位 b1、个位 b0 并按教材格式输出\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "153\n",
                  "expectedOutput": "b2 = 1, b1 = 5, b0 = 3, sum = 9",
                  "note": "教材示例153"
                },
                {
                  "input": "907\n",
                  "expectedOutput": "b2 = 9, b1 = 0, b0 = 7, sum = 16",
                  "note": "十位为0"
                },
                {
                  "input": "482\n",
                  "expectedOutput": "b2 = 4, b1 = 8, b0 = 2, sum = 14",
                  "note": "常规三位数"
                }
              ],
              "note": "分离十位也可写 <code>(x - b2 * 100) / 10</code>，注意括号不可省略；推广到任意位整数通常用 <code>while (x &gt; 0) { d = x % 10; x /= 10; }</code>。"
            }
          ]
        },
        {
          "anchor": "s3-2",
          "title": "3.2～3.3 幻数、宏常量 #define 与 const 常量",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>消除幻数（Magic Number）</strong>：程序中反复出现的常数（如 <code>3.14159</code>）应定义为宏常量或 <code>const</code> 常量，提升可读性与可维护性。</li>\n  <li><strong><code>#define PI 3.14159</code>（宏常量）</strong>：编译预处理阶段做<strong>纯文本“傻瓜式”替换</strong>，不做语法与类型检查；宏名与替换串之间<strong>不要写 <code>=</code>，末尾绝不能加分号 <code>;</code></strong>！双引号字符串内部的同名字符不会被宏替换。</li>\n  <li><strong><code>const double PI = 3.14159;</code>（<code>const</code> 常量）</strong>：具有明确数据类型，编译器进行类型检查且禁止修改，<strong>必须在定义时初始化</strong>，更安全可靠。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 3.2 → 例 3.3 → 例 3.4（递进写法对比）</span><span>从写死半径 → scanf 读入 → 宏常量 #define PI（下方例 3.5 用 const 常量实战）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>/* 例 3.2: double r = 5.3; 直接写死幻数 3.14159 */\n/* 例 3.3: double r; scanf(\"%lf\", &amp;r); 改为键盘读入（&amp; 取地址符不可省） */\n/* 例 3.4: 顶部加 #define PI 3.14159（无分号！），代码中用 2*PI*r 与 PI*r*r */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-3-5",
              "label": "例 3.5",
              "mergedNote": "承接例 3.2～3.4",
              "title": "使用 const 常量定义 PI，输入半径计算圆周长和面积",
              "desc": "演示 const 只读常量及 double 读入（%lf）与输出。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r;\n    if (scanf(\"%lf\", &r) != 1) return 0;\n    printf(\"circumference = %.2f\\n\", 2 * PI * r);\n    printf(\"area = %.2f\\n\", PI * r * r);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r;\n    scanf(\"%lf\", &r);\n    // 输出 circumference = ... 和 area = ...（保留2位小数）\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5.3\n",
                  "expectedOutput": "circumference = 33.30\narea = 88.25",
                  "note": "教材示例 r=5.3"
                },
                {
                  "input": "1\n",
                  "expectedOutput": "circumference = 6.28\narea = 3.14",
                  "note": "单位圆"
                },
                {
                  "input": "10\n",
                  "expectedOutput": "circumference = 62.83\narea = 314.16",
                  "note": "r=10"
                }
              ],
              "note": "切记 <code>double</code> 在 <code>scanf</code> 中必须用 <code>%lf</code>，而 <code>printf</code> 中 <code>%f</code> 即可输出 <code>float</code> 和 <code>double</code>。"
            }
          ]
        },
        {
          "anchor": "s3-4",
          "title": "3.4 自动类型转换与强制类型转换运算符",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>表达式中的自动类型提升（隐式）</strong>：① 所有 <code>char/short</code> 运算前必然先提升为 <code>int</code>（整数提升）；② <code>float</code> 运算时常提升为 <code>double</code>；③ 混合运算按低→高方向向范围更大的类型对齐：<code>int → unsigned int → long → unsigned long → double → long double</code>。</li>\n  <li><strong>赋值中的自动转换</strong>：把右侧值强制转成左侧变量类型（高精度→低精度如 <code>double → int</code> 会直接丢弃小数，大范围→小范围可能溢出）。</li>\n  <li><strong>强制类型转换 <code>(类型名)表达式</code>（显式）</strong>：单目运算符，优先级高于 <code>* / %</code>；<strong>只产生临时转换值，绝不改变原变量自身的类型和值</strong>！</li>\n</ul>",
          "examples": [
            {
              "id": "cex-3-6",
              "label": "例 3.6",
              "title": "强制类型转换运算符与整数除法对比",
              "desc": "对比 m/2、(float)(m/2) 与 (float)m/2，验证强转不改变原变量 m。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int m = 5;\n    printf(\"m/2 = %d\\n\", m / 2);\n    printf(\"(float)(m/2) = %.2f\\n\", (float)(m / 2));\n    printf(\"(float)m/2 = %.2f\\n\", (float)m / 2);\n    printf(\"m = %d\\n\", m);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int m = 5;\n    // 依次输出 m/2, (float)(m/2), (float)m/2 和 m\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "m/2 = 2\n(float)(m/2) = 2.00\n(float)m/2 = 2.50\nm = 5",
                  "note": "仅 (float)m/2 执行浮点除法"
                }
              ],
              "note": "<code>(float)(m/2)</code> 括号内已做完整数除法得到 2 再强转，依然丢失了 0.5；正确写法是先转分子 <code>(float)m / 2</code> 或写成 <code>m / 2.0</code>。"
            }
          ]
        },
        {
          "anchor": "s3-5",
          "title": "3.5 常用标准数学函数（<math.h>）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>函数原型/调用</th><th>数学含义</th><th>使用注意事项</th></tr></thead>\n  <tbody>\n    <tr><td><code>sqrt(x)</code></td><td>√x</td><td>要求 <code>x &gt;= 0</code>，返回 <code>double</code></td></tr>\n    <tr><td><code>pow(x, y)</code></td><td>x<sup>y</sup></td><td>C 无幂运算符；整次小幂（如 <code>r*r</code>）直接连乘更精准更快</td></tr>\n    <tr><td><code>fabs(x)</code> / <code>abs(n)</code></td><td>实数 / 整数绝对值</td><td><code>fabs</code> 在 <code>&lt;math.h&gt;</code>，<code>abs</code> 在 <code>&lt;stdlib.h&gt;</code></td></tr>\n    <tr><td><code>sin(x)</code> / <code>cos(x)</code> / <code>tan(x)</code></td><td>三角函数</td><td>参数 <code>x</code> 必须是<strong>弧度</strong>（如 30° 应写 <code>30 * 3.14159 / 180</code>）</td></tr>\n    <tr><td><code>exp(x)</code> / <code>log(x)</code> / <code>log10(x)</code></td><td>e<sup>x</sup> / ln x / lg x</td><td>注意 <code>log</code> 是自然对数 ln</td></tr>\n  </tbody>\n</table></div>",
          "examples": [
            {
              "id": "cex-3-7",
              "label": "例 3.7",
              "title": "海伦公式与 sqrt() 计算三角形面积",
              "desc": "输入能构成三角形的三边 a, b, c，用海伦公式输出面积（保留 2 位小数）。",
              "code": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c, s, area;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    s = (a + b + c) / 2.0;\n    area = sqrt(s * (s - a) * (s - b) * (s - c));\n    printf(\"area = %.2f\\n\", area);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 计算并输出 area = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "3 4 5\n",
                  "expectedOutput": "area = 6.00",
                  "note": "教材示例 3,4,5"
                },
                {
                  "input": "6 8 10\n",
                  "expectedOutput": "area = 24.00",
                  "note": "直角三角形"
                },
                {
                  "input": "5 5 6\n",
                  "expectedOutput": "area = 12.00",
                  "note": "等腰三角形"
                }
              ],
              "note": "绝对不能写成 <code>s = 1/2*(a+b+c)</code>（<code>1/2 == 0</code>！）也不能省略括号之间的乘号 <code>*</code>。"
            }
          ]
        },
        {
          "anchor": "s3-err",
          "title": "第 3 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误实例</th><th>错因与正确写法</th><th>错误类型</th></tr></thead>\n  <tbody>\n    <tr><td><code>4ac</code> / <code>[a+b]*c</code></td><td>乘号 <code>*</code> 不可省；算术表达式中只能用多层圆括号 <code>()</code></td><td>编译错误</td></tr>\n    <tr><td><code>3.5 % 2</code></td><td>求余 <code>%</code> 只能用于整数，不能对浮点数求余</td><td>编译错误</td></tr>\n    <tr><td><code>float(m) / 2</code></td><td>强转类型名必须用括号括起来：<code>(float)m / 2</code></td><td>编译错误</td></tr>\n    <tr><td><code>#define PI = 3.14;</code></td><td>宏定义不可加 <code>=</code> 和分号 <code>;</code></td><td>编译错误</td></tr>\n    <tr><td><code>a + = 1</code> / <code>(a+b)++</code></td><td>复合赋值中间不可加空格；<code>++</code> 操作数必须是变量而非表达式</td><td>编译错误</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 4,
      "id": "c_ch4",
      "title": "第 4 章 键盘输入和屏幕输出",
      "subtitle": "4.1 转义字符与 getchar/putchar · 4.2 printf 格式化 · 4.3 scanf 格式化 · 4.4 %c 缓冲陷阱",
      "exChapterId": "c_ch4",
      "units": [
        {
          "anchor": "s4-1",
          "title": "4.1 字符常量、转义字符与 getchar / putchar",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>字符与 ASCII 码</strong>：<code>char</code> 占 1 字节，内存中存的是该字符的 ASCII 码整数值（<code>'0'=48</code>、<code>'A'=65</code>、<code>'a'=97</code>，同一字母<strong>小写比大写大 32</strong>），因此 <code>char</code> 可直接与 <code>int</code> 混算。</li>\n  <li><strong>转义字符计为 1 个字符</strong>：例如 <code>\"abc\\n\"</code> 的长度是 <strong>4</strong> 而非 5；<code>'\\0'</code>（ASCII 0）是字符串结束标志。</li>\n  <li><strong><code>getchar()</code> 与 <code>putchar(c)</code></strong>：键盘输入先存入输入缓冲区，按回车后 <code>getchar()</code> 每次从缓冲区取走<strong>一个字符</strong>（含空格与回车），返回其 ASCII 码（遇文件尾返回 <code>EOF = -1</code>）。<strong>注意：<code>getchar()</code> 无参数，绝不能写 <code>getchar(ch);</code>！</strong></li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>转义字符</th><th>含义</th><th>转义字符</th><th>含义</th></tr></thead>\n  <tbody>\n    <tr><td><code>\\n</code></td><td>换行（移到下行行首）</td><td><code>\\a</code></td><td>响铃报警提示音</td></tr>\n    <tr><td><code>\\r</code></td><td>回车（回到本行行首，不换行）</td><td><code>\\\"</code> / <code>\\'</code> / <code>\\\\</code></td><td>双引号 / 单引号 / 反斜线</td></tr>\n    <tr><td><code>\\0</code></td><td>空字符（ASCII=0，串尾标志）</td><td><code>\\ddd</code></td><td>1～3 位<strong>八进制</strong> ASCII 字符（如 <code>'\\72'</code>）</td></tr>\n    <tr><td><code>\\t</code> / <code>\\b</code></td><td>水平制表符（跳到下个制表位）/ 退格</td><td><code>\\xhh</code></td><td>1～2 位<strong>十六进制</strong> ASCII 字符</td></tr>\n  </tbody>\n</table></div>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 4.1（getchar/putchar 基础写法）</span><span>输入大写字母转小写后用 putchar 输出（下方例 4.2 升级为 printf 同时输出字符与 ASCII 码）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>char ch = getchar();\nch = ch + 32;          /* 等价于 ch = ch + ('a' - 'A'); */\nputchar(ch);\nputchar('\n');</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-4-2",
              "label": "例 4.2",
              "mergedNote": "承接例 4.1",
              "title": "大写英文字母转小写并输出字符及其十进制 ASCII 码",
              "desc": "演示 printf 相对 putchar 的优势：同一 char 变量既可用 %c 也可用 %d 输出。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    if (scanf(\" %c\", &ch) != 1) return 0;\n    ch = ch + 32;\n    printf(\"%c, %d\\n\", ch, ch);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    // 读入大写字母，转为小写后按 \"%c, %d\\n\" 输出\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "B\n",
                  "expectedOutput": "b, 98",
                  "note": "教材示例 B -> b, 98"
                },
                {
                  "input": "A\n",
                  "expectedOutput": "a, 97",
                  "note": "A -> a, 97"
                },
                {
                  "input": "Z\n",
                  "expectedOutput": "z, 122",
                  "note": "Z -> z, 122"
                }
              ],
              "note": "<code>printf(\"%c\", ch)</code> 等价于 <code>putchar(ch)</code>；但 <code>printf(\"%d\", ch)</code> 可直接打印其十进制 ASCII 码。"
            }
          ]
        },
        {
          "anchor": "s4-2",
          "title": "4.2 格式化屏幕输出 printf()（完整转换符与修饰符表）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>printf 格式符</th><th>输出含义</th><th>常用修饰符</th><th>作用说明</th></tr></thead>\n  <tbody>\n    <tr><td><code>%d</code> / <code>%u</code></td><td>有符号 / 无符号十进制整数</td><td><code>l</code> / <code>ll</code> / <code>h</code></td><td><code>%ld</code>(long)、<code>%lld</code>(long long)、<code>%hd</code>(short)</td></tr>\n    <tr><td><code>%o</code> / <code>%x</code> / <code>%X</code></td><td>无符号八进制 / 十六进制(小/大写)，不带 <code>0/0x</code></td><td>域宽 <code>m</code></td><td>至少占 <code>m</code> 列，不足默认<strong>右对齐左补空格</strong>（超宽按实际输出）</td></tr>\n    <tr><td><code>%f</code></td><td>小数形式实数（默认 6 位小数）</td><td><code>-m</code> / <code>0m</code></td><td><code>%-6d</code> <strong>左对齐</strong>；<code>%02d</code> 左侧<strong>补零</strong>（常用于时间/日期）</td></tr>\n    <tr><td><code>%e</code> / <code>%E</code> / <code>%g</code></td><td>指数形式（小数点前仅 1 位非零）/ 自动选短且去尾 0</td><td>精度 <code>.n</code></td><td>浮点保留 <code>n</code> 位小数（四舍五入）；<code>%.3s</code> 截取串前 3 字符</td></tr>\n    <tr><td><code>%c</code> / <code>%s</code> / <code>%%</code></td><td>单字符 / 字符串 / 输出一个百分号 <code>%</code></td><td><code>%7.2f</code></td><td>总宽 7 列、保留 2 位小数（<strong>小数点也占 1 列</strong>！）</td></tr>\n  </tbody>\n</table></div>",
          "examples": [
            {
              "id": "cex-4-3",
              "label": "例 4.3",
              "title": "域宽与精度修饰符 %7.2f 格式化输出对照",
              "desc": "对比不带修饰符 %f 与带域宽精度 %7.2f（以及 %7.0f 取整）的输出效果。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r, circum, area;\n    if (scanf(\"%lf\", &r) != 1) return 0;\n    circum = 2 * PI * r;\n    area = PI * r * r;\n    printf(\"default: %.6f, %.6f\\n\", circum, area);\n    printf(\"width7:  %7.2f, %7.2f\\n\", circum, area);\n    printf(\"round0:  %7.0f, %7.0f\\n\", circum, area);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r;\n    scanf(\"%lf\", &r);\n    // 分别按 %.6f、%7.2f、%7.0f 输出周长和面积\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5.3\n",
                  "expectedOutput": "default: 33.300854, 88.247263\nwidth7:    33.30,   88.25\nround0:       33,      88",
                  "note": "教材例4.3输出对比"
                }
              ],
              "note": "注意 <code>33.30</code> 共占 5 列（含小数点），故 <code>%7.2f</code> 在其左侧自动补了 2 个空格；<code>%7.0f</code> 不输出小数点并四舍五入取整。"
            }
          ]
        },
        {
          "anchor": "s4-3",
          "title": "4.3 格式化键盘输入 scanf() 详解（域宽、%* 忽略符与结束条件）",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>数值型输入何时结束？</strong>① 遇空白符（空格、回车、Tab）；② 达到指定输入域宽（如 <code>%2d</code> 截取 2 位）；③ 遇非法字符。</li>\n  <li><strong>普通字符原样匹配</strong>：格式串里除格式说明符外的非空白字符（如逗号 <code>\"%d,%d\"</code> 或 <code>\"a=%d,b=%d\"</code>）要求用户输入时<strong>一字不差地原样输入</strong>。</li>\n  <li><strong><code>*</code> 忽略输入修饰符</strong>：如 <code>scanf(\"%d%*c%d\", &amp;a, &amp;b)</code> 读入并<strong>丢弃中间任意 1 个分隔符</strong>（空格/逗号/减号均可！）；<code>scanf(\"%2d%*2d%2d\", &amp;a, &amp;b)</code> 对输入 <code>123456</code> 将读出 <code>a=12, b=56</code>（中间 <code>34</code> 被跳过）。</li>\n  <li><strong>与 <code>printf</code> 两大区别</strong>：① <code>scanf</code> 参数表必须传<strong>变量地址 <code>&amp;x</code></strong>；② <code>scanf</code> 可以指定域宽（如 <code>%2d</code>），但<strong>禁止指定小数精度</strong>（<code>%5.2f</code> 非法），且<strong>禁止在末尾写 <code>\\n</code></strong>！</li>\n</ul>",
          "examples": [
            {
              "id": "cex-4-4",
              "label": "例 4.4",
              "title": "scanf 输入域宽 %2d 与忽略修饰符 %*2d 实战",
              "desc": "演示教材例 4.4(7)：对 6 位连续数字如 123456，用 %2d%*2d%2d 截取首尾两位整数。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%2d%*2d%2d\", &a, &b) != 2) return 0;\n    printf(\"a = %d, b = %d\\n\", a, b);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    // 用 %2d%*2d%2d 读入6位连续数字并输出 a = ..., b = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "123456\n",
                  "expectedOutput": "a = 12, b = 56",
                  "note": "教材例4.4(7)跳过34"
                },
                {
                  "input": "987654\n",
                  "expectedOutput": "a = 98, b = 54",
                  "note": "跳过76"
                },
                {
                  "input": "109920\n",
                  "expectedOutput": "a = 10, b = 20",
                  "note": "跳过99"
                }
              ],
              "note": "机试中偶尔会出现从连写日期/编号（如 <code>20260328</code>）提取年/月/日的题，用 <code>scanf(\"%4d%2d%2d\", &amp;y, &amp;m, &amp;d)</code> 一行搞定！"
            }
          ]
        },
        {
          "anchor": "s4-4",
          "title": "4.4 %c 读入空格与回车的缓冲陷阱及两大解法",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>陷阱本质</strong>：数值说明符（<code>%d/%f/%s</code>）会自动跳过前导空白符，但<strong><code>%c</code> 会把空格、Tab 和前一次输入残留的回车 <code>'\\n'</code> 当作有效字符读走</strong>！</li>\n  <li><strong>两大标准解法</strong>：\n    <br>① <strong>方法 1</strong>：在 <code>scanf(\"%c\", &amp;ch)</code> 之前加一句 <code>getchar();</code> 吸走缓冲区里残留的回车符（只吸收 1 个字符）。\n    <br>② <strong>方法 2（推荐！）</strong>：在 <code>%c</code> 前面加一个空格写成 <strong><code>scanf(\" %c\", &amp;ch)</code></strong>，可一次性自动忽略任意多个空格、Tab 与换行符！\n  </li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 4.5（%c 吃空格反例与修正）</span><span>读入算式 12 + 3（带空格）时，scanf(\"%d%c%d\") 会把空格读进 op 导致出错；改为 scanf(\"%d %c%d\") 即可兼容有/无空格！</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int d1, d2; char op;\nscanf(\"%d %c%d\", &amp;d1, &amp;op, &amp;d2);  /* %c 前加空格，输入 12+3 或 12 + 3 均正确 */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-4-6",
              "label": "例 4.6",
              "mergedNote": "承接例 4.5",
              "title": "用 \" %c\" 彻底解决先后输入 int、char、float 时的回车残留问题",
              "desc": "先后跨行或空格输入 int、char、float 数据并准确打印类型与数值。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a;\n    char b;\n    float c;\n    if (scanf(\"%d\", &a) != 1) return 0;\n    if (scanf(\" %c\", &b) != 1) return 0;\n    if (scanf(\"%f\", &c) != 1) return 0;\n    printf(\"integer: %d\\ncharacter: %c\\nfloat: %.2f\\n\", a, b, c);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a; char b; float c;\n    // 依次读入 int、char（注意跳过前导换行/空格）、float 并分行输出\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "12\na\n3.5\n",
                  "expectedOutput": "integer: 12\ncharacter: a\nfloat: 3.50",
                  "note": "教材例4.6跨行输入"
                },
                {
                  "input": "100 Z 9.25\n",
                  "expectedOutput": "integer: 100\ncharacter: Z\nfloat: 9.25",
                  "note": "同行空格输入"
                },
                {
                  "input": "-7 # 0.5\n",
                  "expectedOutput": "integer: -7\ncharacter: #\nfloat: 0.50",
                  "note": "符号字符"
                }
              ],
              "note": "养成条件反射：只要前面有数值输入、后面要读非空白字符，一律写 <code>scanf(\" %c\", &amp;b)</code>。"
            }
          ]
        },
        {
          "anchor": "s4-err",
          "title": "第 4 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误实例</th><th>错因与正确做法</th><th>错误类型</th></tr></thead>\n  <tbody>\n    <tr><td><code>print(...)</code> / <code>Printf(...)</code></td><td>库函数名拼写/大小写错误，在<strong>链接阶段</strong>报未定义引用</td><td>链接错误</td></tr>\n    <tr><td><code>scanf(\"%d\", a);</code></td><td>漏写取地址符 <code>&amp;</code>，将变量随机值当地址写入 → 非法内存访问崩溃</td><td>运行时错误</td></tr>\n    <tr><td><code>scanf(\"%d\\n\", &amp;a);</code></td><td>格式串里含 <code>\\n</code> 导致等待多余非空白字符才返回</td><td>运行时错误</td></tr>\n    <tr><td><code>scanf(\"%5.2f\", &amp;x);</code></td><td><code>scanf</code> 实型不可规定小数精度，应写 <code>%f</code>（double 用 <code>%lf</code>）</td><td>运行时错误</td></tr>\n    <tr><td>格式说明符与实参个数或类型不匹配</td><td>如用 <code>%d</code> 打印 <code>float</code> 或 <code>%f</code> 读 <code>double</code>，会输出乱码</td><td>运行时错误</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 5,
      "id": "c_ch5",
      "title": "第 5 章 选择控制结构",
      "subtitle": "5.1~5.3 算法与关系运算 · 5.4~5.7 if/条件运算 · 5.8 switch · 5.9 逻辑短路 · 5.10 测试/输入校验/位运算",
      "exChapterId": "c_ch5",
      "units": [
        {
          "anchor": "s5-1",
          "title": "5.1～5.6 算法基础、关系运算、单/双分支 if 与条件运算符 ?:",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>程序与算法核心概念</strong>：沃思公式 <code>程序 = 数据结构 + 算法</code>；算法的五大特性：<strong>有穷性、确定性（无歧义）、有效性、0 或多个输入、至少 1 个输出</strong>。常用描述工具：自然语言、传统流程图、N-S 结构化流程图（取消流程线）、伪码。</li>\n  <li><strong>关系运算符</strong>：<code>&lt;  &lt;=  &gt;  &gt;=</code>（高）高于 <code>==  !=</code>（低），均<strong>左结合</strong>且优先级<strong>低于算术运算符</strong>。结果只能是 <code>1</code>（真）或 <code>0</code>（假）。判断条件时<strong>所有非 0 值均视为真</strong>（故 <code>n % 2 != 0</code> 可简写为 <code>n % 2</code>）。</li>\n  <li><strong>单分支 / 双分支 / 条件运算符</strong>：<code>if (P) A;</code> → <code>if (P) A; else B;</code> → 三目条件表达式 <code>P ? A : B</code>（右结合，C 语言唯一三目运算符）。</li>\n  <li><strong>复合语句与 <code>else</code> 配对</strong>：每个分支默认只管 1 条语句，多条语句必须用 <code>{}</code> 括起；<code>else</code> 始终与<strong>上方最近未配对的 <code>if</code></strong> 匹配（与缩进无关！）。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 5.1 → 例 5.2（单分支与双分支求两数最大值对比）</span><span>下方例 5.3 用三目条件运算符 ?: 实现同一功能并供运行练习</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>/* 例 5.1 单分支: */  if (a &gt; b) max = a;   if (a &lt;= b) max = b;\n/* 例 5.2 双分支: */  if (a &gt; b) max = a;   else max = b;</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-5-3",
              "label": "例 5.3",
              "mergedNote": "承接例 5.1～5.2",
              "title": "使用条件运算符 ?: 求两整数的最大值",
              "desc": "对比单/双分支 if，使用 C 唯一三目运算符一行求较大值。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b, max;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    max = a > b ? a : b;\n    printf(\"max = %d\\n\", max);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b, max;\n    scanf(\"%d %d\", &a, &b);\n    // 用 ?: 计算 max 并输出 max = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "3 5\n",
                  "expectedOutput": "max = 5",
                  "note": "教材示例"
                },
                {
                  "input": "-8 -2\n",
                  "expectedOutput": "max = -2",
                  "note": "负数"
                },
                {
                  "input": "6 6\n",
                  "expectedOutput": "max = 6",
                  "note": "相等"
                }
              ],
              "note": "条件运算符优先级高于赋值运算符，但低于关系/算术运算符，复杂嵌套建议加圆括号。"
            }
          ]
        },
        {
          "anchor": "s5-7",
          "title": "5.7 多分支 else-if、exit() 与浮点数判零规范",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>浮点数绝对不要直接写 <code>x == 0</code> 或 <code>a == b</code>！</strong>因为浮点尾数位数有限，运算存在微小舍入误差；必须定义极小容差 <code>#define EPS 1e-6</code>，用 <strong><code>fabs(x) &lt;= EPS</code></strong> 判断为 0，用 <strong><code>fabs(a - b) &lt;= EPS</code></strong> 判断相等。</li>\n  <li><strong><code>exit(0)</code></strong>（需 <code>#include &lt;stdlib.h&gt;</code>）：在任意函数中调用均立刻终止整个程序并返回状态码给操作系统（0 表正常结束）。</li>\n</ul>",
          "examples": [
            {
              "id": "cex-5-4",
              "label": "例 5.4",
              "title": "多分支求解一元二次方程全部 4 种情况（含共轭复根）",
              "desc": "用 EPS=1e-6 判断 a=0 与判别式 Δ=0，区分非二次方程、等实根、不等实根与复根。",
              "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n#define EPS 1e-6\n\nint main(void) {\n    double a, b, c, disc, p, q;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    if (fabs(a) <= EPS) {\n        printf(\"It is not a quadratic equation!\\n\");\n        exit(0);\n    }\n    disc = b * b - 4 * a * c;\n    p = -b / (2 * a);\n    q = sqrt(fabs(disc)) / (2 * a);\n    if (fabs(disc) <= EPS) {\n        printf(\"x1=x2=%.2f\\n\", p);\n    } else if (disc > EPS) {\n        printf(\"x1=%.2f,x2=%.2f\\n\", p + q, p - q);\n    } else {\n        printf(\"x1=%.2f+%.2fi,x2=%.2f-%.2fi\\n\", p, fabs(q), p, fabs(q));\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n#define EPS 1e-6\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 分 4 种情况输出方程解\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "0 10 2\n",
                  "expectedOutput": "It is not a quadratic equation!",
                  "note": "a=0"
                },
                {
                  "input": "1 2 1\n",
                  "expectedOutput": "x1=x2=-1.00",
                  "note": "等实根"
                },
                {
                  "input": "2 3 2\n",
                  "expectedOutput": "x1=-0.75+0.66i,x2=-0.75-0.66i",
                  "note": "教材复根示例"
                }
              ],
              "note": "注意 <code>q = sqrt(fabs(disc)) / (2 * a)</code> 中当 <code>a &lt; 0</code> 时 <code>q</code> 为负，虚部输出取 <code>fabs(q)</code> 保证符号始终正确。"
            }
          ]
        },
        {
          "anchor": "s5-8",
          "title": "5.8 多路选择 switch 语句与防错技巧",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>语法硬约束</strong>：<code>switch (expr)</code> 中 <code>expr</code> 只能是<strong>整型或字符型</strong>（不能是浮点/字符串）；<code>case</code> 后必须是互不相同的<strong>整型/字符常量</strong>（与 <code>case</code> 间至少 1 个空格，不能写区间或变量）。</li>\n  <li><strong><code>case</code> 穿透（Fall-through）</strong>：<code>case</code> 只是跳转标号而非条件语句——命中后会一直顺序执行到遇到 <code>break</code> 或 <code>}</code>！利用这一点可让多个 <code>case</code> 共享同一段代码（如 <code>case '*': case 'x': case 'X':</code>），但独立分支<strong>绝不能漏 <code>break;</code></strong>。</li>\n  <li><strong>防 <code>=</code> 误写技巧</strong>：判断变量是否等于常量时把常量放左边（如 <code>if (0 == data2)</code>），万一漏写一个等号变成 <code>0 = data2</code>，编译器会立刻报错提醒！</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 5.5（整型四则计算器基础版）</span><span>使用 switch(op) 处理整型 + - * / 并判断 0 == data2；下方例 5.6 升级为浮点计算器 + 多乘号 + 容空格</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>switch (op) {\n    case '+': printf(\"%d+%d=%d\n\", d1, d2, d1+d2); break;\n    case '/': if (0 == d2) printf(\"Division by zero!\n\"); else printf(\"%d/%d=%d\n\", d1, d2, d1/d2); break;\n    default:  printf(\"Invalid operator!\n\");\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-5-6",
              "label": "例 5.6",
              "mergedNote": "承接例 5.5",
              "title": "switch 实现浮点计算器（支持 */x/X 乘号与任意空格）",
              "desc": "融合 switch 多 case 合并、\" %c\" 跳过空格与 fabs(b)<=EPS 除零保护。",
              "code": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-7\n\nint main(void) {\n    double a, b;\n    char op;\n    if (scanf(\"%lf %c %lf\", &a, &op, &b) != 3) return 0;\n    switch (op) {\n        case '+': printf(\"%.2f\\n\", a + b); break;\n        case '-': printf(\"%.2f\\n\", a - b); break;\n        case '*': case 'x': case 'X': printf(\"%.2f\\n\", a * b); break;\n        case '/':\n            if (fabs(b) <= EPS) printf(\"Division by zero!\\n\");\n            else printf(\"%.2f\\n\", a / b);\n            break;\n        default: printf(\"Invalid operator!\\n\");\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-7\n\nint main(void) {\n    double a, b; char op;\n    scanf(\"%lf %c %lf\", &a, &op, &b);\n    // 请补充 switch 计算逻辑\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "3.5 x 2\n",
                  "expectedOutput": "7.00",
                  "note": "支持 x 乘号与空格"
                },
                {
                  "input": "10 / 0\n",
                  "expectedOutput": "Division by zero!",
                  "note": "浮点除零保护"
                },
                {
                  "input": "5 % 2\n",
                  "expectedOutput": "Invalid operator!",
                  "note": "default拦截非法运算符"
                }
              ],
              "note": "浮点判断除零不能写 <code>0 == b</code>，应改为 <code>fabs(b) &lt;= 1e-7</code>。"
            }
          ]
        },
        {
          "anchor": "s5-9",
          "title": "5.9 逻辑运算符、短路特性与常用优先级总表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>数学连不等式陷阱</strong>：在 C 语言中 <code>3 &gt; 2 &gt; 1</code> 合法但<strong>逻辑全错</strong>！因为左结合先算 <code>(3 &gt; 2)</code> 得 <code>1</code>，再算 <code>1 &gt; 1</code> 得 <code>0</code>（假）！必须用 <code>&amp;&amp;</code> 拆开写成 <code>a &gt; b &amp;&amp; b &gt; c</code>，大写字母判断必须写 <code>ch &gt;= 'A' &amp;&amp; ch &lt;= 'Z'</code>。</li>\n  <li><strong>短路求值（必考！）</strong>：① <code>A &amp;&amp; B</code> 若 <code>A</code> 为假，<strong>根本不计算 <code>B</code></strong>；② <code>A || B</code> 若 <code>A</code> 为真，<strong>根本不计算 <code>B</code></strong>。如 <code>a &gt; 1 &amp;&amp; b++ &gt; 2</code> 当 <code>a == 0</code> 时 <code>b++</code> 不会执行！</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>优先级（高→低）</th><th>运算符类别</th><th>具体运算符</th><th>结合性</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>括号 / 下标</td><td><code>()</code> <code>[]</code></td><td>左→右</td></tr>\n    <tr><td>2</td><td>一元运算符</td><td><code>!</code> <code>~</code> <code>++</code> <code>--</code> <code>-</code> <code>(类型)</code> <code>sizeof</code></td><td><strong>右→左</strong></td></tr>\n    <tr><td>3</td><td>算术运算符</td><td><code>* / %</code> 高于 <code>+ -</code></td><td>左→右</td></tr>\n    <tr><td>4</td><td>移位运算符</td><td><code>&lt;&lt;</code> <code>&gt;&gt;</code></td><td>左→右</td></tr>\n    <tr><td>5</td><td>关系运算符</td><td><code>&lt; &lt;= &gt; &gt;=</code> 高于 <code>== !=</code></td><td>左→右</td></tr>\n    <tr><td>6</td><td>按位运算符</td><td><code>&amp;</code> 高于 <code>^</code> 高于 <code>|</code>（<strong>低于 <code>==</code>！</strong>）</td><td>左→右</td></tr>\n    <tr><td>7</td><td>逻辑运算符</td><td><code>&amp;&amp;</code> 高于 <code>||</code></td><td>左→右</td></tr>\n    <tr><td>8</td><td>条件与赋值</td><td><code>?:</code> 高于 <code>= += -= *= /= %=</code></td><td><strong>右→左</strong></td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        },
        {
          "anchor": "s5-10",
          "title": "5.10 程序测试、scanf 非法输入检查与位运算",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>黑盒 / 白盒 / 边界测试</strong>：测试只能证伪不能证全对；设计分支时，<strong>非此即彼用 <code>if-else</code>，有交叉的集合用并列 <code>if</code></strong>（如等腰与直角有交集“等腰直角”），有包含关系的子集（等边⊂等腰）必须<strong>先判小集合再判大集合</strong>！</li>\n  <li><strong><code>scanf</code> 返回值健壮性检查</strong>：<code>scanf</code> 返回<strong>成功读入的数据项个数</strong>（遇文件尾返回 <code>EOF = -1</code>）。若期望读 2 个整数却遇到非法字符 <code>q</code>，返回值不为 2，可借 <code>if (scanf(...) != 2)</code> 精准拦截！</li>\n  <li><strong>6 种位运算符（仅限 <code>char</code>/<code>int</code> 等整型）</strong>：<code>&amp;</code>（某位清 0 / 取特定位）、<code>|</code>（某位置 1）、<code>^</code>（相异为 1，异或两次还原）、<code>~</code>（按位取反，<code>~5 == -6</code>）、<code>&lt;&lt;</code>（左移 n 位≈×2<sup>n</sup>，右补 0）、<code>&gt;&gt;</code>（右移 n 位≈÷2<sup>n</sup>，无符号左补 0 为逻辑移位，有符号左补符号位为算术移位；移出位均丢弃）。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 5.9（未检查 scanf 返回值的隐患）</span><span>输入 q 时 a、b 保留垃圾值直接参与比较输出乱数；下方例 5.10 用 ret = scanf(...) != 2 拦截非法输入</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int a, b, ret = scanf(\"%d %d\", &amp;a, &amp;b);\nif (ret != 2) printf(\"Input data quantity or format error!\n\");</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-5-7",
              "label": "例 5.7",
              "title": "三角形类型判定（并列 if 处理等腰直角 + 先等边后等腰）",
              "desc": "演示交叉条件与包含条件的分支设计，输出 Equilateral/Isosceles/Right/General/Not a triangle。",
              "code": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-1\n\nint main(void) {\n    double a, b, c;\n    int flag = 1;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    if (a + b > c && b + c > a && a + c > b) {\n        if (fabs(a - b) <= EPS && fabs(b - c) <= EPS) {\n            printf(\"Equilateral\");\n            flag = 0;\n        } else if (fabs(a - b) <= EPS || fabs(b - c) <= EPS || fabs(c - a) <= EPS) {\n            printf(\"Isosceles\");\n            flag = 0;\n        }\n        if (fabs(a*a + b*b - c*c) <= EPS || fabs(a*a + c*c - b*b) <= EPS || fabs(b*b + c*c - a*a) <= EPS) {\n            if (!flag) printf(\" \");\n            printf(\"Right\");\n            flag = 0;\n        }\n        if (flag) printf(\"General\");\n        printf(\" triangle\\n\");\n    } else {\n        printf(\"Not a triangle\\n\");\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-1\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 请处理等边、等腰、直角、等腰直角、一般、非三角形6种情况\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "10 10 14.14\n",
                  "expectedOutput": "Isosceles Right triangle",
                  "note": "等腰直角交集"
                },
                {
                  "input": "4 4 4\n",
                  "expectedOutput": "Equilateral triangle",
                  "note": "等边优先于等腰"
                },
                {
                  "input": "3 4 9\n",
                  "expectedOutput": "Not a triangle",
                  "note": "不能构成三角形"
                }
              ],
              "note": "教材图 5-8 的核心启示：等边与等腰互斥先后用 <code>else if</code>，但等腰与直角存在交集，必须用<strong>两个并列 <code>if</code></strong>！"
            },
            {
              "id": "cex-5-8",
              "label": "例 5.8",
              "title": "边界测试修复：switch 成绩分档拦截 -9..-1 与 101..109",
              "desc": "直接 mark = score / 10 会把 -5 算成 0（判 E）、105 算成 10（判 A），必须先判越界！",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int score, mark;\n    if (scanf(\"%d\", &score) != 1) return 0;\n    mark = (score < 0 || score > 100) ? -1 : score / 10;\n    switch (mark) {\n        case 10: case 9: printf(\"A\\n\"); break;\n        case 8: printf(\"B\\n\"); break;\n        case 7: printf(\"C\\n\"); break;\n        case 6: printf(\"D\\n\"); break;\n        case 5: case 4: case 3: case 2: case 1: case 0: printf(\"E\\n\"); break;\n        default: printf(\"Input error!\\n\");\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int score;\n    scanf(\"%d\", &score);\n    // 先拦截 <0 或 >100 的边界数据，再用 switch 分档\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "105\n",
                  "expectedOutput": "Input error!",
                  "note": "拦截101..109整除10=10漏洞"
                },
                {
                  "input": "-5\n",
                  "expectedOutput": "Input error!",
                  "note": "拦截-9..-1整除10=0漏洞"
                },
                {
                  "input": "85\n",
                  "expectedOutput": "B",
                  "note": "正常B档"
                }
              ],
              "note": "机试自测务必测<strong>临界边界值</strong>（如 -1、0、59、60、100、101）！"
            },
            {
              "id": "cex-5-10",
              "label": "例 5.10",
              "mergedNote": "承接例 5.9",
              "title": "检查 scanf 返回值拦截非法输入求两数最大值",
              "desc": "若成功读入 2 个整数则输出 max = ...，否则提示输入格式或个数错误。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b, ret;\n    ret = scanf(\"%d %d\", &a, &b);\n    if (ret != 2) {\n        printf(\"Input error!\\n\");\n    } else {\n        printf(\"max = %d\\n\", a > b ? a : b);\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    // 检查 scanf 返回值是否为 2\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "12 30\n",
                  "expectedOutput": "max = 30",
                  "note": "合法两整数"
                },
                {
                  "input": "q 5\n",
                  "expectedOutput": "Input error!",
                  "note": "遇非法字符拦截"
                },
                {
                  "input": "1.5 3\n",
                  "expectedOutput": "Input error!",
                  "note": "小数点导致第2项失败"
                }
              ],
              "note": "检验 <code>scanf</code> 返回值是写出健壮多组输入循环（如 <code>while (scanf(...) == 2)</code>）的必备基本功。"
            },
            {
              "id": "cex-5-11",
              "label": "例 5.11",
              "title": "逻辑运算与按位运算对比（含 ~12 补码演示）",
              "desc": "对比 short x=12, y=8 的逻辑运算（! || &&）与按位运算（~ | &）结果。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    short x = 12, y = 8;\n    printf(\"%d %d %d\\n\", !x, x || y, x && y);\n    printf(\"%hd %hd %hd\\n\", (short)(~x), (short)(x | y), (short)(x & y));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    short x = 12, y = 8;\n    // 分别输出逻辑运算(! || &&)与按位运算(~ | &)结果\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "0 1 1\n-13 12 8",
                  "note": "12=1100b, 8=1000b; ~12=-13"
                }
              ],
              "note": "补码小结论：对任意有符号整数 <code>x</code>，按位取反恒满足 <code>~x == -(x + 1)</code>（故 <code>~12 = -13</code>，<code>~5 = -6</code>）！"
            }
          ]
        },
        {
          "anchor": "s5-err",
          "title": "第 5 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误实例</th><th>错因与正确做法</th><th>错误类型</th></tr></thead>\n  <tbody>\n    <tr><td><code>if (a &gt; b); max = a;</code></td><td><code>if</code> 括号后多分号使条件失效，后面语句恒执行</td><td>运行时错误</td></tr>\n    <tr><td><code>if (a == b) ... else ...</code> 漏花括号</td><td>分支含多条语句未用 <code>{}</code>，会导致 <code>else without previous if</code></td><td>编译/逻辑错</td></tr>\n    <tr><td><code>if (a = b)</code></td><td>将判等 <code>==</code> 误写为赋值 <code>=</code>，常量放左 <code>if (0 == a)</code> 可防呆</td><td>运行时错误</td></tr>\n    <tr><td><code>a &lt; b &lt; c</code> / <code>fabs</code> 未用</td><td>数学连不等式拆成 <code>&amp;&amp;</code>；浮点判等用 <code>fabs(a-b)&lt;=EPS</code></td><td>运行时错误</td></tr>\n    <tr><td><code>switch</code> 漏 <code>break</code> / <code>case</code> 写区间</td><td>漏 <code>break</code> 会穿透后续分支；<code>case</code> 后只能跟单个常量且空格隔开</td><td>运行/编译错</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 6,
      "id": "c_ch6",
      "title": "第 6 章 循环控制结构",
      "subtitle": "6.1 三大循环与逗号运算 · 6.2 计数循环 · 6.3 嵌套与递推 · 6.4 条件循环与随机数 · 6.5 跳转与穷举 · 6.6 调试与溢出",
      "exChapterId": "c_ch6",
      "units": [
        {
          "anchor": "s6-1",
          "title": "6.1 循环控制结构、三大循环语句与逗号运算符",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>循环语句</th><th>结构类型</th><th>判断时机</th><th>最少执行</th><th>典型用途与易错点</th></tr></thead>\n  <tbody>\n    <tr><td><code>for (初值; 条件; 步进)</code></td><td>当型</td><td>先判后执行</td><td>0 次</td><td>计数循环首选；括号内有且仅有<strong>两个分号</strong>，退出后控制变量为 <code>n+1</code></td></tr>\n    <tr><td><code>while (条件)</code></td><td>当型</td><td>先判后执行</td><td>0 次</td><td>条件循环首选；<strong>严禁在括号后加分号</strong>（否则死循环！）</td></tr>\n    <tr><td><code>do { ... } while (条件);</code></td><td>直到型</td><td>先执行后判</td><td><strong>1 次</strong></td><td>菜单交互/至少执行一次；<code>while(...)</code> 末尾<strong>必须加分号</strong></td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong><code>while</code> 与 <code>do-while</code> 不等价的临界</strong>：当初始条件就为假时（如 <code>n = 101</code> 进 <code>n &lt; 100</code>），<code>while</code> 执行 0 次，<code>do-while</code> 仍执行 1 次！</li>\n  <li><strong>逗号运算符 <code>expr1, expr2, ..., exprN</code></strong>：所有运算符中<strong>优先级最低</strong>、左结合，依次求值，整个逗号表达式的值等于<strong>最后一个表达式 <code>exprN</code> 的值</strong>；常用于 <code>for</code> 初始化或步进多个变量（如 <code>for (i=1, j=n; i&lt;j; i++, j--)</code>）。</li>\n  <li><strong>空语句陷阱</strong>：单独一个分号 <code>;</code> 是空语句。<code>for (i=1; i&lt;=n; i++); sum += i;</code> 括号后多写分号，循环体变成空语句，<code>sum += i</code> 只在循环结束后执行一次（且 <code>i == n+1</code>）！</li>\n</ul>",
          "examples": [
            {
              "id": "cex-6-1",
              "label": "例 6.1",
              "title": "累加求和 1 + 2 + ... + n（for / while / do-while 对比）",
              "desc": "输入正整数 n，使用计数循环累加求和（累加变量 sum 必须初始化为 0）。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int i, n, sum = 0;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        sum += i;\n    }\n    printf(\"sum = %d\\n\", sum);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 计算 1+2+...+n 并输出 sum = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "100\n",
                  "expectedOutput": "sum = 5050",
                  "note": "教材示例 n=100"
                },
                {
                  "input": "1\n",
                  "expectedOutput": "sum = 1",
                  "note": "边界 n=1"
                },
                {
                  "input": "10\n",
                  "expectedOutput": "sum = 55",
                  "note": "n=10"
                }
              ],
              "note": "若忘记写 <code>sum = 0</code>，局部变量初始为随机垃圾值，结果必错！也可改用 <code>while</code> 或 <code>do-while</code> 练习对比。"
            }
          ]
        },
        {
          "anchor": "s6-2",
          "title": "6.2～6.3 累乘求积、嵌套循环与“前项推后项”递推优化",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>累乘求积</strong>：与累加求和唯一区别在于累乘变量必须初始化为 <strong><code>1</code></strong>（而非 <code>0</code>），阶乘增长极快，需用 <code>long long</code>（支持到 20!）。</li>\n  <li><strong>嵌套循环</strong>：外层每走 1 步、内层完整走 1 遍，总次数 = 外层次数 × 内层次数；<strong>内外层循环控制变量绝对不能同名</strong>（否则内层走完直接把外层变量改坏，导致外层提前退出或死循环！）。</li>\n  <li><strong>递推降维（高频优化）</strong>：计算 <code>1! + 2! + ... + n!</code> 若每项都从 1 重乘需要两层循环 O(n²)，且内层前必须重置 <code>p = 1</code>；利用后项与前项关系 <strong><code>p *= i; sum += p;</code></strong> 只需单层循环 O(n)！</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 6.2 &amp; 例 6.3（累乘求 n! 与输出 1!~n!）</span><span>仅差打印语句在循环外还是循环内（下方例 6.4 进阶为阶乘和递推）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>long long p = 1;\nfor (int i = 1; i &lt;= n; i++) {\n    p *= i;\n    printf(\"%d! = %lld\n\", i, p);  /* 放循环内即例6.3；移到循环外即例6.2 */\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-6-4",
              "label": "例 6.4",
              "mergedNote": "承接例 6.2～6.3",
              "title": "计算阶乘和 1! + 2! + ... + n!（递推优化单层循环）",
              "desc": "利用前项 p *= i 递推通项，高效求 1!+2!+...+n!。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int i, n;\n    long long p = 1, sum = 0;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        p *= i;\n        sum += p;\n    }\n    printf(\"sum = %lld\\n\", sum);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 用单层递推求 1!+2!+...+n! 并输出 sum = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "10\n",
                  "expectedOutput": "sum = 4037913",
                  "note": "教材示例 n=10"
                },
                {
                  "input": "4\n",
                  "expectedOutput": "sum = 33",
                  "note": "1+2+6+24=33"
                },
                {
                  "input": "1\n",
                  "expectedOutput": "sum = 1",
                  "note": "n=1"
                }
              ],
              "note": "如果用双重嵌套循环写，切记内层每次开始前必须把 <code>p = 1</code> 放在<strong>外层循环体内、内层循环前</strong>重置！"
            },
            {
              "id": "cex-6-5",
              "label": "例 6.5",
              "title": "嵌套循环执行过程跟踪（外 3 × 内 4）",
              "desc": "直观观察外层变量 i 与内层变量 j 的变化节奏。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int i, j;\n    for (i = 0; i < 3; i++) {\n        printf(\"i=%d:\", i);\n        for (j = 0; j < 4; j++) {\n            printf(\" j=%d\", j);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 外层 i=0..2，内层 j=0..3，按格式打印执行轨迹\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "i=0: j=0 j=1 j=2 j=3\ni=1: j=0 j=1 j=2 j=3\ni=2: j=0 j=1 j=2 j=3",
                  "note": "共执行 3*4=12 次内层"
                }
              ],
              "note": "你可以试着在编辑器里把内层 <code>j</code> 错改成 <code>i</code> 运行一次，立刻就能亲眼看到内外层重名的破坏效果！"
            }
          ]
        },
        {
          "anchor": "s6-4",
          "title": "6.4 条件控制循环、伪随机数与输入缓冲容错模板",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>随机数标准三连招</strong>（<code>&lt;stdlib.h&gt;</code> + <code>&lt;time.h&gt;</code>）：\n    <br>① <code>srand((unsigned)time(NULL));</code> 用当前系统秒数播种（放循环外只播一次！否则每次运行序列完全相同）；\n    <br>② 生成 <code>[a, a+b-1]</code> 范围随机整数：<strong><code>rand() % b + a</code></strong>（如 1～100 为 <code>rand() % 100 + 1</code>）。\n  </li>\n  <li><strong>拦截非法输入防死循环（教材例 6.9 黄金模板！）</strong>：若 <code>scanf(\"%d\", &amp;x)</code> 读到字母，字母会<strong>永远滞留在输入缓冲区</strong>导致循环不断失败陷入死循环！标准清缓冲代码：\n    <br><code>while (scanf(\"%d\", &amp;x) != 1) { while (getchar() != '\\n'); }</code></li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 6.6 → 例 6.7 → 例 6.8 → 例 6.10（猜数游戏四步演进）</span><span>① 单次猜数 → ② do-while 直到猜对 → ③ 限制最多 10 次 (guess!=magic &amp;&amp; cnt&lt;10) → ④ 外层再套 Y/y 继续玩（下方例 6.9 实操健壮输入校验）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>srand((unsigned)time(NULL));\nmagic = rand() % 100 + 1;\ndo {\n    while (scanf(\"%d\", &amp;guess) != 1) while (getchar() != '\n'); /* 清非法字符防死循环 */\n    counter++;\n} while (guess != magic &amp;&amp; counter &lt; 10);</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-6-9",
              "label": "例 6.9",
              "mergedNote": "浓缩例 6.6～6.10",
              "title": "确定性猜数模拟：遇非法字符自动清空缓冲区并限 10 次猜测",
              "desc": "第一行输入目标数 magic，随后依次输入猜测（可能混入字母行），跳过非法输入并输出最终结果与合法猜测次数。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int magic, guess, ret, counter = 0;\n    if (scanf(\"%d\", &magic) != 1) return 0;\n    do {\n        ret = scanf(\"%d\", &guess);\n        while (ret != 1) {\n            int ch;\n            while ((ch = getchar()) != '\\n' && ch != EOF);\n            if (ch == EOF) return 0;\n            ret = scanf(\"%d\", &guess);\n        }\n        counter++;\n        if (guess > magic) printf(\"Too big\\n\");\n        else if (guess < magic) printf(\"Too small\\n\");\n        else printf(\"Right\\n\");\n    } while (guess != magic && counter < 10);\n    printf(\"counter = %d\\n\", counter);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int magic, guess, ret, counter = 0;\n    scanf(\"%d\", &magic);\n    // 使用 while(ret!=1) 清空非法行并完成最多10次猜数判断\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "52\nabc\n50\n60\n52\n",
                  "expectedOutput": "Too small\nToo big\nRight\ncounter = 3",
                  "note": "成功跳过非法输入行 abc"
                },
                {
                  "input": "42\n42\n",
                  "expectedOutput": "Right\ncounter = 1",
                  "note": "一次猜中"
                },
                {
                  "input": "80\nxyz\n90\n70\n80\n",
                  "expectedOutput": "Too big\nToo small\nRight\ncounter = 3",
                  "note": "容错后猜中"
                }
              ],
              "note": "掌握 <code>while (getchar() != '\\n')</code> 这句标准清缓冲写法（无需依赖非标准的 <code>fflush(stdin)</code>），可移植性 100%！"
            }
          ]
        },
        {
          "anchor": "s6-5",
          "title": "6.5 流程转移（goto / break / continue）与穷举法",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong><code>break</code> vs <code>continue</code></strong>：<code>break</code> 立即结束<strong>本层整个循环</strong>；<code>continue</code> 跳过本次剩余语句直接开始下一次循环。两者都<strong>只作用于最内层循环</strong>！</li>\n  <li><strong>易错辨析：含 <code>continue</code> 的 <code>for</code> 与 <code>while</code> 不等价！</strong>在 <code>for</code> 中 <code>continue</code> 会跳去执行步进 <code>i++</code>；在 <code>while</code> 中若 <code>i++</code> 写在 <code>continue</code> 后面，<code>continue</code> 会跳过 <code>i++</code> 酿成<strong>死循环</strong>！</li>\n  <li><strong><code>goto</code> 的合理用途</strong>：平时慎用，但跳出<strong>多层嵌套循环</strong>或跳向统一资源释放出口时反而清晰高效。</li>\n  <li><strong>穷举法（韩信点兵）</strong>：从 1 起逐一验证条件，可用 <code>break</code>、<code>exit(0)</code> 或<strong>标志变量 <code>!find</code></strong> 控制找到首个解后立即停止。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 6.11（break 遇负数立即结束）</span><span>下方例 6.12 改用 continue 跳过负数，并在同一程序里与 break 直观对比</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>for (int i = 1; i &lt;= 5; i++) {\n    scanf(\"%d\", &amp;n);\n    if (n &lt; 0) break;       /* 例 6.11: 读到负数立即终止整个循环 */\n    printf(\"n = %d\n\", n);  /* 例 6.12: 换成 continue 则仅跳过该负数，继续读够5个数 */\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-6-12",
              "label": "例 6.12",
              "mergedNote": "对比含例 6.11",
              "title": "break 与 continue 处理含负数序列行为对比",
              "desc": "输入 5 个整数，第一行输出 break（遇负即停）的结果，第二行输出 continue（跳过负数）的结果。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a[5], i;\n    for (i = 0; i < 5; i++) {\n        if (scanf(\"%d\", &a[i]) != 1) return 0;\n    }\n    printf(\"break:\");\n    for (i = 0; i < 5; i++) {\n        if (a[i] < 0) break;\n        printf(\" %d\", a[i]);\n    }\n    printf(\"\\ncontinue:\");\n    for (i = 0; i < 5; i++) {\n        if (a[i] < 0) continue;\n        printf(\" %d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a[5], i;\n    for (i = 0; i < 5; i++) scanf(\"%d\", &a[i]);\n    // 分别用 break 与 continue 输出两行对比\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "10 -10 20 -20 30\n",
                  "expectedOutput": "break: 10\ncontinue: 10 20 30",
                  "note": "教材例6.11/6.12同款测试"
                },
                {
                  "input": "-5 1 2 3 4\n",
                  "expectedOutput": "break:\ncontinue: 1 2 3 4",
                  "note": "首数为负"
                },
                {
                  "input": "1 2 3 4 5\n",
                  "expectedOutput": "break: 1 2 3 4 5\ncontinue: 1 2 3 4 5",
                  "note": "全正数"
                }
              ],
              "note": "一眼记住：<code>break</code> 断全局，<code>continue</code> 跳本次。"
            },
            {
              "id": "cex-6-13",
              "label": "例 6.13",
              "title": "穷举法经典实例：韩信点兵（标志变量 find）",
              "desc": "求满足 x%5==1, x%6==5, x%7==4, x%11==10 的最小正整数 x。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 0, find = 0;\n    do {\n        x++;\n        find = (x % 5 == 1 && x % 6 == 5 && x % 7 == 4 && x % 11 == 10);\n    } while (!find);\n    printf(\"x = %d\\n\", x);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 用标志变量 find 与 do-while 穷举韩信点兵最小解\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "x = 2111",
                  "note": "最小正整数解 2111"
                }
              ],
              "note": "思考教材的经典坑：如果用 <code>for (x=1; !find; x++)</code>，找到解后还会多执行一次 <code>x++</code>，因此在循环外打印会变成 <code>2112</code>！用 <code>do-while</code> 先 <code>x++</code> 再判条件就没有这个多加 1 的坑。"
            }
          ]
        },
        {
          "anchor": "s6-6",
          "title": "6.6 结构化程序设计、排错策略与类型溢出陷阱",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>结构化程序四大特征</strong>：单入口、单出口、无不可达语句、无死循环（仅用顺序、选择、循环三种基本结构即可构造任何程序）。</li>\n  <li><strong>高效排错三板斧</strong>：① 关键处插 <code>printf</code> 打印中间变量；② 缩减测试输入找最小失败样例；③ 增量测试（边写边测，改错后务必做回归测试）。</li>\n  <li><strong>类型溢出与整除失真</strong>：运算超上限会回绕变负甚至死循环（如 <code>short</code> 上限仅 32767）；整型公式相除务必先强转 <code>(double)</code>！</li>\n</ul>",
          "examples": [
            {
              "id": "cex-6-14",
              "label": "例 6.14",
              "title": "类型溢出排错：累加自然数立方和直至 ≥ 1000000",
              "desc": "原书用 short sum 导致溢出死循环，改为 int/long long 正确求出累加项数。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; ; i++) {\n        sum += i * i * i;\n        if (sum >= 1000000) break;\n    }\n    printf(\"count = %d\\n\", i);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 求满足 1^3+2^3+...+count^3 >= 1000000 的最小 count\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "count = 45",
                  "note": "教材例6.14结果45"
                }
              ],
              "note": "估算结果量级选类型是机试防 WA 必修课：超过 3×10<sup>4</sup> 不用 <code>short</code>，超过 2×10<sup>9</sup> 必须用 <code>long long</code>！"
            },
            {
              "id": "cex-6-15",
              "label": "例 6.15",
              "title": "整除失真排错：沃利斯公式 π/2 = (2/1)*(2/3)*(4/3)*(4/5)... 计算 π",
              "desc": "取 n = 2, 4, ..., 100 共 50 组 (n*n)/((n-1)*(n+1)) 连乘，演示必须强转 double 避免整除得 1。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    double term, result = 1.0;\n    int n;\n    for (n = 2; n <= 100; n += 2) {\n        term = (double)(n * n) / ((double)(n - 1) * (n + 1));\n        result *= term;\n    }\n    printf(\"pi = %.6f\\n\", 2.0 * result);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 用沃利斯公式 n=2,4..100 连乘估算 pi 并 %.6f 输出\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "pi = 3.126079",
                  "note": "教材例6.15结果；不强转会输出2.000000"
                }
              ],
              "note": "如果不写 <code>(double)</code>，整除 <code>(n*n)/((n-1)*(n+1))</code> 恒等于 <code>1</code>（分子只比分母大 1！），最终会算出离谱的 <code>pi = 2.000000</code>。"
            }
          ]
        },
        {
          "anchor": "s6-err",
          "title": "第 6 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>后果与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td>累加/累乘变量忘记初始化</td><td>结果出现随机乱码；累加初值 0，累乘初值 1</td></tr>\n    <tr><td><code>while (cond);</code> 或 <code>for (...);</code> 多分号</td><td>循环体成空语句，<code>while</code> 必死循环，<code>for</code> 变空转</td></tr>\n    <tr><td><code>do { ... } while (cond)</code> 漏分号</td><td>编译错误</td></tr>\n    <tr><td><code>for (i=0, i&lt;n, i++)</code> 用逗号分隔三段</td><td>编译错误，必须用两个分号</td></tr>\n    <tr><td><code>while</code> 中忘更新条件变量 / 嵌套循环重名变量</td><td>导致死循环或外层提前结束</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 7,
      "id": "c_ch7",
      "title": "第 7 章 函数与模块化程序设计",
      "subtitle": "7.1~7.3 定义/原型/防御式编程 · 7.4 递归 · 7.5 作用域与四大存储类 · 7.6~7.7 多文件/条件编译/assert",
      "exChapterId": "c_ch7",
      "units": [
        {
          "anchor": "s7-1",
          "title": "7.1～7.3 函数定义、原型、单向值传递与防御性程序设计",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>函数原型（Prototype）</strong>：当被调函数定义在调用点（如 <code>main()</code>）之后，调用前<strong>必须写函数原型声明</strong>（格式同函数首部，但末尾有<strong>分号 <code>;</code></strong>，形参名可省但类型不可省）；函数定义首部末尾<strong>不能加分号</strong>。</li>\n  <li><strong>返回值规则</strong>：一个函数只能返回<strong>一个值</strong>（类型可以是除数组外的任何类型，无返回值用 <code>void</code>）；可有多个 <code>return</code> 语句，非 <code>void</code> 函数应保证<strong>每条控制分支都有返回值</strong>。</li>\n  <li><strong>防御性程序设计（例 7.2/7.3 教训）</strong>：① 在函数入口校验参数合法性（如阶乘 <code>n &lt; 0</code> 返回错误码 <code>-1</code>），且主调函数必须检查返回值；② 警惕<strong>无符号陷阱</strong>：若形参为 <code>unsigned int n</code>，判断 <code>n &lt; 0</code> 恒为假（死代码！），且传入 <code>-1</code> 会按补码变成巨大正数！</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 7.1a/7.1b → 例 7.2 → 例 7.3（阶乘函数封装演进）</span><span>① 拆分 Fact() 与 main() + 函数原型 → ② 加 n&lt;0 返回 -1 且主调检验 → ③ 避免 unsigned 接负参（下方例 7.4 复用 Fact() 求组合数）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>long long Fact(int n);   /* 函数原型：末尾有分号 */\n/* 防御式写法：if (n &lt; 0) return -1; 主调方检查 if (ret == -1) 报错 */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-7-4",
              "label": "例 7.4",
              "mergedNote": "复用例 7.1～7.3",
              "title": "复用阶乘函数 Fact() 计算组合数 C(m, k)",
              "desc": "输入 m 和 k（0 ≤ k ≤ m ≤ 20），校验合法性后复用 Fact() 计算组合数。",
              "code": "#include <stdio.h>\n\nlong long Fact(int n);\n\nint main(void) {\n    int m, k;\n    if (scanf(\"%d %d\", &m, &k) != 2) return 0;\n    if (m < 0 || k < 0 || k > m) {\n        printf(\"Input error!\\n\");\n    } else {\n        long long p = Fact(m) / (Fact(k) * Fact(m - k));\n        printf(\"p = %lld\\n\", p);\n    }\n    return 0;\n}\n\nlong long Fact(int n) {\n    long long res = 1;\n    int i;\n    for (i = 2; i <= n; i++) res *= i;\n    return res;\n}\n",
              "starterCode": "#include <stdio.h>\n\nlong long Fact(int n);\n\nint main(void) {\n    int m, k;\n    scanf(\"%d %d\", &m, &k);\n    // 校验参数合法性并调用 Fact 计算组合数 p = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "4 2\n",
                  "expectedOutput": "p = 6",
                  "note": "教材示例 C(4,2)=6"
                },
                {
                  "input": "3 3\n",
                  "expectedOutput": "p = 1",
                  "note": "C(3,3)=1"
                },
                {
                  "input": "2 5\n",
                  "expectedOutput": "Input error!",
                  "note": "防御性拦截非法参数"
                }
              ],
              "note": "函数设计核心原则：规模小、功能单一、高内聚低耦合、入口验参、出参/返回值清晰。"
            }
          ]
        },
        {
          "anchor": "s7-4",
          "title": "7.4 函数的递归调用与递归函数",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>递归两要素（缺一必栈溢出！）</strong>：① <strong>基线情况（Base Case）</strong>：最简单、直接返回不再调用自身的终止条件；② <strong>一般情况（General Case）</strong>：将规模 <code>n</code> 缩小并递归调用自身。</li>\n  <li><strong>递归 vs 迭代</strong>：递归贴合数学定义、适合汉诺塔/树遍历/N 皇后回溯；但每次调用需压栈保存现场，且像斐波那契递归存在指数级重复计算（算 <code>Fib(10)</code> 竟要调用 177 次！），<strong>纯数值递推优先用迭代</strong>。</li>\n</ul>",
          "examples": [
            {
              "id": "cex-7-5",
              "label": "例 7.5",
              "title": "用递归方法计算整数 n 的阶乘",
              "desc": "演示基线情况 (n==0 || n==1 返回 1) 与一般情况 (n * Fact(n-1))，含负数报错。",
              "code": "#include <stdio.h>\n\nlong long Fact(int n) {\n    if (n < 0) return -1;\n    if (n == 0 || n == 1) return 1;\n    return n * Fact(n - 1);\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    long long r = Fact(n);\n    if (r == -1) printf(\"data error!\\n\");\n    else printf(\"%d! = %lld\\n\", n, r);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nlong long Fact(int n) {\n    // 编写递归基线与一般情况\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 调用并输出结果或 data error!\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n",
                  "expectedOutput": "5! = 120",
                  "note": "5!=120"
                },
                {
                  "input": "0\n",
                  "expectedOutput": "0! = 1",
                  "note": "基线 0!=1"
                },
                {
                  "input": "-3\n",
                  "expectedOutput": "data error!",
                  "note": "负数拦截"
                }
              ],
              "note": "递归“先一层层递进去，触底基线后再一层层归回来”：<code>3! → 3*2! → 3*2*1! → 3*2*1 = 6</code>。"
            },
            {
              "id": "cex-7-7",
              "label": "例 7.7",
              "mergedNote": "进阶含例 7.6",
              "title": "递归计算 Fibonacci 数列并用全局变量统计递归调用次数",
              "desc": "输入 n，输出 Fib(n) 的值以及本次计算 Fib(n) 所触发的递归总调用次数 count。",
              "code": "#include <stdio.h>\n\nint count = 0;\n\nlong long Fib(int n) {\n    count++;\n    if (n == 0) return 0;\n    if (n == 1) return 1;\n    return Fib(n - 1) + Fib(n - 2);\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    count = 0;\n    long long ans = Fib(n);\n    printf(\"Fib(%d) = %lld, count = %d\\n\", n, ans, count);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint count = 0;\n\nlong long Fib(int n) {\n    // 每次进入 count++，基线 n=0->0, n=1->1\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 输出 Fib(n) = ..., count = ...\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n",
                  "expectedOutput": "Fib(5) = 5, count = 15",
                  "note": "教材例7.7：Fib(5)调用15次"
                },
                {
                  "input": "10\n",
                  "expectedOutput": "Fib(10) = 55, count = 177",
                  "note": "教材例7.7：Fib(10)调用177次"
                },
                {
                  "input": "1\n",
                  "expectedOutput": "Fib(1) = 1, count = 1",
                  "note": "基线仅1次"
                }
              ],
              "note": "注意每次计算新一轮前务必将全局变量 <code>count = 0</code> 清零；全局变量会破坏封装性，平时应尽量少用。"
            }
          ]
        },
        {
          "anchor": "s7-5",
          "title": "7.5 变量的作用域、生存期与四大存储类型",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>作用域（哪里可见）</strong>：语句块 <code>{}</code> 内定义的是局部变量（含形参），块外不可见；并列函数里的同名局部变量占用<strong>不同内存单元</strong>互不干扰——这也是为什么<strong>单向值传递无法交换两数</strong>！</li>\n  <li><strong>生存期（何时生灭）</strong>：由存储类型决定。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>存储类型</th><th>关键字与位置</th><th>存储区</th><th>默认初值</th><th>生存期 &amp; 作用域</th></tr></thead>\n  <tbody>\n    <tr><td>自动变量</td><td>函数内默认（<code>auto</code> 可省）</td><td>栈（动态存储区）</td><td><strong>随机值</strong></td><td>进块创建、出块销毁；仅本块可见</td></tr>\n    <tr><td><strong>静态局部变量</strong></td><td>函数内 <code>static</code></td><td>静态存储区</td><td><strong>自动清 0</strong></td><td><strong>整个程序运行期</strong>（仅首次初始化，具“记忆”功能）；仅本函数可见</td></tr>\n    <tr><td>外部（全局）变量</td><td>函数外定义（跨文件用 <code>extern</code> 声明）</td><td>静态存储区</td><td><strong>自动清 0</strong></td><td>整个程序运行期；定义点到文件尾（可跨文件共享）</td></tr>\n    <tr><td>静态全局变量</td><td>函数外加 <code>static</code></td><td>静态存储区</td><td>自动清 0</td><td>整个程序运行期；<strong>限制仅本文件可见</strong>（信息隐藏）</td></tr>\n    <tr><td>寄存器变量</td><td><code>register</code></td><td>CPU 寄存器</td><td>随机值</td><td>建议放寄存器加速（现代编译器自动优化）</td></tr>\n  </tbody>\n</table></div>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 7.9（auto 动态局部变量反例）</span><span>每次调用 Func(i) 时 auto long p = 1 都会重置为 1，输出 1, 2, 3... 而非阶乘；下方例 7.10 加上 static 立即变成阶乘！</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>long Func(int n) { auto long p = 1; p = p * n; return p; } /* 每次进入 p 都重置为 1！ */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-7-8",
              "label": "例 7.8",
              "title": "单向值传递反例：Swap(int a, int b) 无法交换主函数实参",
              "desc": "亲眼验证形参 a、b 与主函数实参占用不同内存单元，交换形参不会影响实参。",
              "code": "#include <stdio.h>\n\nvoid Swap(int a, int b) {\n    int temp = a;\n    a = b;\n    b = temp;\n    printf(\"In Swap(): a=%d, b=%d\\n\", a, b);\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    Swap(a, b);\n    printf(\"In main(): a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nvoid Swap(int a, int b) {\n    // 交换形参并打印 In Swap(): ...\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    Swap(a, b);\n    printf(\"In main(): a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "15 8\n",
                  "expectedOutput": "In Swap(): a=8, b=15\nIn main(): a=15, b=8",
                  "note": "教材例7.8输出：main里完全没变"
                }
              ],
              "note": "形参在退出 <code>Swap()</code> 时立即销毁；真正交换实参必须传地址（见第 9 章 <code>例 9.5</code>）。"
            },
            {
              "id": "cex-7-10",
              "label": "例 7.10",
              "mergedNote": "对比含例 7.9",
              "title": "利用 static 静态局部变量跨次调用累积计算 1!～n!",
              "desc": "体会 static 局部变量“只初始化一次、退出函数不释放内存”的记忆效应。",
              "code": "#include <stdio.h>\n\nlong long Func(int n) {\n    static long long p = 1;\n    p *= n;\n    return p;\n}\n\nint main(void) {\n    int i, n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        printf(\"%d! = %lld\\n\", i, Func(i));\n    }\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nlong long Func(int n) {\n    // 使用 static long long p = 1 保留上次阶乘\n}\n\nint main(void) {\n    int i, n;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) printf(\"%d! = %lld\\n\", i, Func(i));\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n",
                  "expectedOutput": "1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120",
                  "note": "static 记住上次累乘值"
                },
                {
                  "input": "3\n",
                  "expectedOutput": "1! = 1\n2! = 2\n3! = 6",
                  "note": "n=3"
                }
              ],
              "note": "机试选择题/读程序写结果题超爱考 <code>static</code> 局部变量！牢记：<strong>只初始化一次，退出函数保留原值</strong>。"
            }
          ]
        },
        {
          "anchor": "s7-6",
          "title": "7.6～7.7 多文件模块化、条件编译与断言 assert()",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>多文件结构与头文件查找</strong>：每个模块配一个 <code>.c</code>（放函数实现）和一个 <code>.h</code>（放原型、宏、<code>extern</code> 全局声明）。<code>#include &lt;stdio.h&gt;</code> 直接查系统目录；<code>#include \"my.h\"</code> <strong>先查当前目录</strong>再查系统目录。</li>\n  <li><strong>条件编译防头文件重复包含（高频概念）</strong>：三大预处理指令是文件包含、宏定义、条件编译。头文件标准防重护卫：\n    <br><code>#ifndef MY_HEADER_H</code> → <code>#define MY_HEADER_H</code> → 头文件内容 → <code>#endif</code></li>\n  <li><strong>调试断言 <code>assert(expr)</code></strong>（<code>#include &lt;assert.h&gt;</code>）：调试阶段若 <code>expr</code> 为假立即中止并报告出错行号；发布版（定义 <code>NDEBUG</code>）自动消失不影响效率，<strong>绝不能用来替代正常业务逻辑</strong>。</li>\n</ul>",
          "examples": []
        },
        {
          "anchor": "s7-err",
          "title": "第 7 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>void Fun(double x, y)</code></td><td>形参表中每个形参必须单独声明类型：<code>double x, double y</code></td></tr>\n    <tr><td>原型忘加分号 / 定义首部多加分号</td><td>原型有 <code>;</code>，定义首部无 <code>;</code>，且返回值与参数类型须严格一致</td></tr>\n    <tr><td>在函数内再定义另一个函数 / 形参与局部变量重名</td><td>标准 C 不支持嵌套定义函数；不可在函数体内重定义同名局部变量</td></tr>\n    <tr><td>非 void 函数漏 return / void 函数 return 值</td><td>保证非 void 函数每条路径均有 <code>return</code></td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 8,
      "id": "c_ch8",
      "title": "第 8 章 数组和算法基础",
      "subtitle": "8.1 一维数组与越界风险 · 8.2 二维数组按行存储 · 8.3 数组传参 · 8.4 排序与查找 · 8.5 二维数组传参",
      "exChapterId": "c_ch8",
      "units": [
        {
          "anchor": "s8-1",
          "title": "8.1～8.2 一维/二维数组的定义、初始化与越界陷阱",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>一维数组</strong>：相同类型元素的<strong>连续内存块</strong>，下标从 <code>0</code> 到 <code>N-1</code>。局部数组未初始化为垃圾值；部分初始化（如 <code>int a[10] = {0};</code>）其余元素自动清 <code>0</code>；全局或 <code>static</code> 数组默认全 <code>0</code>；初始化全列表时长度可省（<code>int a[] = {1,2,3};</code>）。</li>\n  <li><strong>C 不检查数组越界！（例 8.2 警示）</strong>：下标超出 <code>0..N-1</code> 会悄悄覆写相邻变量的内存甚至触发程序崩溃，必须由程序员严格控制边界！</li>\n  <li><strong>二维数组按行连续存储（行优先）</strong>：<code>short m[3][4]</code> 在内存中先存完第 0 行 4 个元素，紧接着存第 1 行、第 2 行，总字节 = <code>行 × 列 × sizeof(基类型)</code>。因此初始化和作形参时<strong>第一维长度可省略，但第二维（列数）永远不能省略</strong>！</li>\n</ul>\n<div class=\"expl-fig\">\n  <svg viewBox=\"0 0 640 96\" width=\"620\" height=\"92\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"8\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">二维数组 a[2][3] 在内存中的行优先连续排布（地址偏移 = i * COL + j，COL=3 不可省）：</text>\n    <rect x=\"10\" y=\"34\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"58\" y=\"57\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">a[0][0]</text>\n    <rect x=\"112\" y=\"34\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"160\" y=\"57\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">a[0][1]</text>\n    <rect x=\"214\" y=\"34\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"262\" y=\"57\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">a[0][2]</text>\n    <rect x=\"322\" y=\"34\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"370\" y=\"57\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0369a1\">a[1][0]</text>\n    <rect x=\"424\" y=\"34\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"472\" y=\"57\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0369a1\">a[1][1]</text>\n    <rect x=\"526\" y=\"34\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"574\" y=\"57\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0369a1\">a[1][2]</text>\n    <text x=\"160\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2563eb\">← 第 0 行 (a[0]) →</text>\n    <text x=\"472\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0284c7\">← 第 1 行 (a[1]) →</text>\n  </svg>\n</div>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 8.1 &amp; 例 8.2（一维数组查表 &amp; 越界覆盖警示）</span><span>例 8.1 用 days[12] 查平年天数；例 8.2 向 b[5] 写入 b[5..8] 直接破坏相邻栈变量 a、c（下方例 8.3 升级为含闰年二维查表）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int days[12] = {31,28,31,30,31,30,31,31,30,31,30,31};\nprintf(\"%d\n\", days[month - 1]);  /* 下标从 0 起，第 month 月对应 month - 1 */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-8-3",
              "label": "例 8.3",
              "mergedNote": "升级含例 8.1",
              "title": "二维数组查表法求某年某月天数（含闰年与非法月份拦截）",
              "desc": "用 days[2][12] 存放平年与闰年每月天数，优雅替代 switch 分支。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int days[2][12] = {\n        {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31},\n        {31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}\n    };\n    int year, month, leap;\n    if (scanf(\"%d %d\", &year, &month) != 2) return 0;\n    if (month < 1 || month > 12) {\n        printf(\"Invalid month\\n\");\n        return 0;\n    }\n    leap = ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) ? 1 : 0;\n    printf(\"%d\\n\", days[leap][month - 1]);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 定义 days[2][12]，输入 year month，非法输出 Invalid month，合法输出天数\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "2000 2\n",
                  "expectedOutput": "29",
                  "note": "闰年2月"
                },
                {
                  "input": "1900 2\n",
                  "expectedOutput": "28",
                  "note": "平年2月"
                },
                {
                  "input": "2025 13\n",
                  "expectedOutput": "Invalid month",
                  "note": "防止越界"
                }
              ],
              "note": "先校验 <code>month</code> 在 <code>1..12</code> 内防止下标越界，再将布尔值 <code>leap</code> 直接作为行下标，代码极其精炼！"
            }
          ]
        },
        {
          "anchor": "s8-3",
          "title": "8.3 向函数传递一维数组（传首地址与共享内存）",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>数组名作实参 = 传首地址</strong>：调用时<strong>只写数组名不加方括号</strong>（如 <code>Average(score, n)</code>）；被调函数的形参数组与主调实参数组<strong>共享同一段内存</strong>，因此在被调函数中修改形参数组元素会直接改变原数组！</li>\n  <li><strong>另传长度参数 <code>n</code></strong>：一维形参 <code>int score[]</code> 方括号中不写长度（即使写了正数也会被编译器忽略），必须再传一个整型参数 <code>n</code> 告知有效元素个数，并注意防 <code>n == 0</code> 除零错！</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 8.4 &amp; 例 8.5（一维数组传参求平均分 + 负值哨兵结束）</span><span>ReadScore 遇负值结束并返回人数 n；Average 防除零写 return n &gt; 0 ? sum / n : -1;（下方例 8.6 实操找最高分）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int ReadScore(int score[]) {\n    int i = -1;\n    do { i++; scanf(\"%d\", &amp;score[i]); } while (score[i] &gt;= 0);\n    return i;  /* 返回实际有效人数（不含末尾负哨兵） */\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-8-6",
              "label": "例 8.6",
              "mergedNote": "承接例 8.4～8.5",
              "title": "数组传参 + 负值结束输入，求全班人数与最高分",
              "desc": "模块化拆分 ReadScore() 与 FindMax()，读入成绩直到负值，输出人数与最高分。",
              "code": "#include <stdio.h>\n#define N 40\n\nint ReadScore(int score[]) {\n    int n = 0, x;\n    while (n < N && scanf(\"%d\", &x) == 1 && x >= 0) {\n        score[n++] = x;\n    }\n    return n;\n}\n\nint FindMax(int score[], int n) {\n    int i, max = score[0];\n    for (i = 1; i < n; i++) {\n        if (score[i] > max) max = score[i];\n    }\n    return max;\n}\n\nint main(void) {\n    int score[N], n;\n    n = ReadScore(score);\n    if (n > 0) printf(\"n=%d, max=%d\\n\", n, FindMax(score, n));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#define N 40\n\n// 编写 ReadScore 和 FindMax，输出 n=..., max=...\nint main(void) {\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "80 100 90 60 -1\n",
                  "expectedOutput": "n=4, max=100",
                  "note": "教材例8.6样例"
                },
                {
                  "input": "75 75 75 -1\n",
                  "expectedOutput": "n=3, max=75",
                  "note": "全相等"
                },
                {
                  "input": "92 -5\n",
                  "expectedOutput": "n=1, max=92",
                  "note": "单人"
                }
              ],
              "note": "打擂台求最值时，初值永远取 <code>max = score[0]</code>（不要随便设 <code>0</code>，防止全负数数据出错！）。"
            }
          ]
        },
        {
          "anchor": "s8-4",
          "title": "8.4 常用基础算法：排序（交换/选择）与查找（线性/二分）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>算法</th><th>前置要求</th><th>时间复杂度</th><th>核心要点</th></tr></thead>\n  <tbody>\n    <tr><td>交换法排序（例 8.7）</td><td>无</td><td>O(n²)</td><td>每趟让 <code>a[i]</code> 与后面所有 <code>a[j]</code> 比较，逆序即交换</td></tr>\n    <tr><td><strong>选择法排序</strong>（例 8.7 改进 / 例 8.8）</td><td>无</td><td>O(n²)</td><td>每趟只记录极值下标 <code>k</code>，内层结束后<strong>最多交换 1 次</strong>；多数组联动排序时所有平行数组必须同步交换</td></tr>\n    <tr><td>线性查找（例 8.9）</td><td>无</td><td>O(n)</td><td>顺序扫描，找到返回下标，否则返回 <code>-1</code></td></tr>\n    <tr><td><strong>折半（二分）查找</strong>（例 8.10）</td><td><strong>必须有序</strong></td><td><strong>O(log n)</strong></td><td>1024 个元素最坏仅比 10 次；中点写 <strong><code>mid = low + (high - low) / 2</code></strong> 防止 <code>low + high</code> 溢出！</td></tr>\n  </tbody>\n</table></div>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 8.7 &amp; 例 8.9（单数组选择排序 &amp; 线性查找）</span><span>下方例 8.8 进阶为“学号+成绩联动选择排序”，例 8.10 进阶为高效“折半查找”</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>/* 例 8.9 线性查找: */\nint LinSearch(long num[], long x, int n) {\n    for (int i = 0; i &lt; n; i++) if (num[i] == x) return i;\n    return -1;\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-8-8",
              "label": "例 8.8",
              "mergedNote": "进阶含例 8.7",
              "title": "选择法排序：按成绩降序并将学号同步随分数输出",
              "desc": "输入若干行“学号 成绩”（以负值结束），按成绩从高到低输出学号与成绩。",
              "code": "#include <stdio.h>\n#define N 40\n\nvoid DataSort(int score[], long num[], int n) {\n    int i, j, k, ts;\n    long tn;\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++) {\n            if (score[j] > score[k]) k = j;\n        }\n        if (k != i) {\n            ts = score[k]; score[k] = score[i]; score[i] = ts;\n            tn = num[k];   num[k] = num[i];     num[i] = tn;\n        }\n    }\n}\n\nint main(void) {\n    int score[N], sc, n = 0, i;\n    long num[N], id;\n    while (n < N && scanf(\"%ld %d\", &id, &sc) == 2 && id > 0 && sc >= 0) {\n        num[n] = id; score[n] = sc; n++;\n    }\n    DataSort(score, num, n);\n    for (i = 0; i < n; i++) printf(\"%ld %d\\n\", num[i], score[i]);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#define N 40\n\n// 选择法按成绩降序排序，注意同步交换学号 num[]\nint main(void) {\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "101 84\n102 83\n103 88\n104 87\n105 61\n-1 -1\n",
                  "expectedOutput": "103 88\n104 87\n101 84\n102 83\n105 61",
                  "note": "教材例8.8同款数据"
                },
                {
                  "input": "201 70\n202 95\n-1 -1\n",
                  "expectedOutput": "202 95\n201 70",
                  "note": "两人逆序"
                }
              ],
              "note": "交换两数必须借助临时变量 <code>temp</code>（空瓶原理），且平行数组 <code>score[]</code> 与 <code>num[]</code> 必须同步交换。"
            },
            {
              "id": "cex-8-10",
              "label": "例 8.10",
              "mergedNote": "对比含例 8.9",
              "title": "有序数组折半查找（二分查找，防 mid 加法溢出）",
              "desc": "输入 n 个按学号升序的“学号 成绩”及待查学号 x，查到输出成绩，否则输出 Not found!。",
              "code": "#include <stdio.h>\n\nint BinSearch(long num[], long x, int n) {\n    int low = 0, high = n - 1, mid;\n    while (low <= high) {\n        mid = low + (high - low) / 2;\n        if (x > num[mid]) low = mid + 1;\n        else if (x < num[mid]) high = mid - 1;\n        else return mid;\n    }\n    return -1;\n}\n\nint main(void) {\n    int n, i, score[40];\n    long num[40], x;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    scanf(\"%ld\", &x);\n    int pos = BinSearch(num, x, n);\n    if (pos != -1) printf(\"score = %d\\n\", score[pos]);\n    else printf(\"Not found!\\n\");\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint BinSearch(long num[], long x, int n) {\n    // 使用 low + (high - low) / 2 实现折半查找\n}\n\nint main(void) {\n    int n, i, score[40]; long num[40], x;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    scanf(\"%ld\", &x);\n    int pos = BinSearch(num, x, n);\n    if (pos != -1) printf(\"score = %d\\n\", score[pos]);\n    else printf(\"Not found!\\n\");\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n1022 84\n1024 88\n1026 61\n1028 92\n1030 79\n1028\n",
                  "expectedOutput": "score = 92",
                  "note": "教材图8-9命中"
                },
                {
                  "input": "5\n1022 84\n1024 88\n1026 61\n1028 92\n1030 79\n1027\n",
                  "expectedOutput": "Not found!",
                  "note": "教材图8-9未命中"
                },
                {
                  "input": "3\n100 60\n200 70\n300 80\n100\n",
                  "expectedOutput": "score = 60",
                  "note": "左边界命中"
                }
              ],
              "note": "二分查找三个必背细节：① 前提是有序；② 条件是 <code>low &lt;= high</code>；③ 缩小区间是 <code>mid + 1</code> 与 <code>mid - 1</code>（否则区间长度为 1 时死循环）。"
            }
          ]
        },
        {
          "anchor": "s8-5",
          "title": "8.5 向函数传递二维数组（按行统计 vs 按列统计）",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>形参规则</strong>：<code>void Func(int score[][COURSE_N], int n)</code> —— 第一维可空，<strong>第二维（列宽）必须给定常量</strong>，编译器需要列宽才能把 <code>score[i][j]</code> 换算为线性地址 <code>首地址 + (i * COURSE_N + j) * sizeof(int)</code>。</li>\n  <li><strong>按行统计 vs 按列统计</strong>：求每个学生总分（按行）是<strong>外层行 <code>i</code>、内层列 <code>j</code></strong>；求每门课程总分（按列）是<strong>外层列 <code>j</code>、内层行 <code>i</code></strong>。</li>\n</ul>",
          "examples": [
            {
              "id": "cex-8-11",
              "label": "例 8.11",
              "title": "二维数组传参：计算每个学生总分/均分 & 每门课程总分/均分",
              "desc": "输入 n 个学生的 3 门课成绩（MT/EN/PH），先逐行输出各生总分和均分，再输出 3 科总分和均分（保留 1 位小数）。",
              "code": "#include <stdio.h>\n#define STUD_N 40\n#define COURSE_N 3\n\nvoid AverForStud(int score[][COURSE_N], int sumS[], double averS[], int n) {\n    int i, j;\n    for (i = 0; i < n; i++) {\n        sumS[i] = 0;\n        for (j = 0; j < COURSE_N; j++) sumS[i] += score[i][j];\n        averS[i] = (double)sumS[i] / COURSE_N;\n    }\n}\n\nvoid AverForCourse(int score[][COURSE_N], int sumC[], double averC[], int n) {\n    int i, j;\n    for (j = 0; j < COURSE_N; j++) {\n        sumC[j] = 0;\n        for (i = 0; i < n; i++) sumC[j] += score[i][j];\n        averC[j] = (double)sumC[j] / n;\n    }\n}\n\nint main(void) {\n    int n, i, j, score[STUD_N][COURSE_N], sumS[STUD_N], sumC[COURSE_N];\n    double averS[STUD_N], averC[COURSE_N];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++)\n        for (j = 0; j < COURSE_N; j++) scanf(\"%d\", &score[i][j]);\n    AverForStud(score, sumS, averS, n);\n    AverForCourse(score, sumC, averC, n);\n    for (i = 0; i < n; i++) printf(\"%d %.1f\\n\", sumS[i], averS[i]);\n    for (j = 0; j < COURSE_N; j++) printf(\"%d %.1f\\n\", sumC[j], averC[j]);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#define STUD_N 40\n#define COURSE_N 3\n\n// 实现按行 AverForStud 与按列 AverForCourse 统计\nint main(void) {\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "4\n97 87 92\n92 91 90\n90 81 82\n73 65 80\n",
                  "expectedOutput": "276 92.0\n273 91.0\n253 84.3\n218 72.7\n352 88.0\n324 81.0\n344 86.0",
                  "note": "教材表8-1完全一致结果"
                }
              ],
              "note": "注意 <code>AverForStud</code> 和 <code>AverForCourse</code> 的内外层循环顺序正好互换，且每趟开始前务必将对应的 <code>sumS[i]</code> / <code>sumC[j]</code> 清零。"
            }
          ]
        },
        {
          "anchor": "s8-err",
          "title": "第 8 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误实例</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>matrix(2,3)</code> / <code>matrix[2,3]</code></td><td>前者编译错；后者逗号表达式变 <code>matrix[3]</code> 不报错但逻辑全错，应写 <code>matrix[2][3]</code></td></tr>\n    <tr><td><code>b = a;</code>（数组名整体赋值）</td><td>数组名是地址常量不可作左值，需循环逐元素拷贝</td></tr>\n    <tr><td><code>FindMax(score[], n);</code></td><td>实参只写数组名 <code>FindMax(score, n)</code>，不可带 <code>[]</code> 或类型名</td></tr>\n    <tr><td><code>int ReadScore(int s[][], int n)</code></td><td>二维形参不能省略第二维列宽，应写 <code>int s[][COURSE]</code></td></tr>\n    <tr><td>静态局部数组误以为每次调用都清零</td><td><code>static</code> 数组仅在程序启动时初始化清零一次，后续调用保留上次值</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 9,
      "id": "c_ch9",
      "title": "第 9 章 指针",
      "subtitle": "9.1 内存地址 · 9.2 指针定义与初始化 · 9.3 间接寻址 * · 9.4 模拟按引用调用 · 9.5 出口参数 · 9.6 函数指针",
      "exChapterId": "c_ch9",
      "units": [
        {
          "anchor": "s9-1",
          "title": "9.1～9.3 内存地址、指针变量定义初始化与解引用 *",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>地址与指针</strong>：内存按字节编号，变量占用存储区的首地址即变量地址（用取地址符 <code>&amp;a</code> 获取，用 <code>%p</code> 以十六进制输出）。<strong>指针变量</strong>是专门存放内存地址的变量（32 位系统占 4 B、64 位占 8 B）。</li>\n  <li><strong>概念辨析</strong>：变量的地址（<code>&amp;a</code>）是<strong>地址常量</strong>不可赋值；指针变量（<code>pa</code>）是<strong>变量</strong>，可以重新指向别的同基类型变量。</li>\n  <li><strong>星号 <code>*</code> 的两种截然不同身份</strong>：\n    <br>① <strong>声明语句中</strong>：<code>int *pa = &amp;a;</code> 里的 <code>*</code> 是指针类型说明符，等价于 <code>int *pa; pa = &amp;a;</code>（切记定义两个指针必须写 <code>int *pa, *pb;</code>，漏写 <code>*</code> 时 <code>pb</code> 只是普通 <code>int</code>！）。\n    <br>② <strong>执行语句中</strong>：<code>*pa = 9;</code> 里的 <code>*</code> 是<strong>间接寻址（解引用）运算符</strong>，直接读写 <code>pa</code> 所指向内存单元中的值。\n  </li>\n  <li><strong>使用指针三大铁律</strong>：① 永远清楚指针指向哪里（指向合法内存）；② 永远清楚它指向对象的类型和内容；③ <strong>严禁解引用未初始化指针或 <code>NULL</code> 空指针</strong>（定义时若暂无指向务必初始化为 <code>NULL</code>）。</li>\n</ul>\n<div class=\"expl-fig\">\n  <svg viewBox=\"0 0 600 120\" width=\"580\" height=\"114\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"20\" y=\"28\" width=\"170\" height=\"66\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/>\n    <text x=\"105\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">指针变量 pa</text>\n    <text x=\"105\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" fill=\"#2563eb\">存地址: 0x0023FF74</text>\n    <text x=\"105\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">自身地址 &amp;pa = 0x..68</text>\n    <line x1=\"190\" y1=\"61\" x2=\"355\" y2=\"61\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <polygon points=\"355,55 368,61 355,67\" fill=\"#2563eb\"/>\n    <text x=\"278\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">*pa 间接寻址(解引用)</text>\n    <rect x=\"370\" y=\"28\" width=\"200\" height=\"66\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.6\"/>\n    <text x=\"470\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#166534\">整型变量 a</text>\n    <text x=\"470\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#15803d\">值 = 9 (修改 *pa 即改 a)</text>\n    <text x=\"470\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#166534\">首地址 &amp;a = 0x0023FF74</text>\n  </svg>\n</div>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 9.1 &amp; 例 9.2（打印变量地址与指针初始化）</span><span>展示 &amp;a 取地址、NULL 初始化与 pa = &amp;a 指向绑定（下方例 9.3 进阶演示 *pa 解引用读写）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int a = 0, *pa = NULL;   /* 定义指针养成初始化为 NULL 或直接 = &amp;a 的习惯 */\npa = &amp;a;                 /* 让 pa 指向变量 a */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-9-3",
              "label": "例 9.3",
              "mergedNote": "承接例 9.1～9.2",
              "title": "通过指针变量间接寻址读写原变量的值",
              "desc": "演示 pa = &a 后通过 *pa 读取与修改变量 a 的值，验证 a 与 *pa 始终同步。",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 1;\n    char c = 'A';\n    int *pa = &a, *pb = &b;\n    char *pc = &c;\n    *pa = 9;\n    printf(\"a=%d, *pa=%d\\n\", a, *pa);\n    printf(\"b=%d, *pb=%d\\n\", b, *pb);\n    printf(\"c=%c, *pc=%c\\n\", c, *pc);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 1; char c = 'A';\n    // 定义指针 pa, pb, pc 分别指向 a, b, c，通过 *pa = 9 修改 a 并打印对比\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "a=9, *pa=9\nb=1, *pb=1\nc=A, *pc=A",
                  "note": "修改 *pa 等价直接修改 a"
                }
              ],
              "note": "同基类型指针才能互相赋值，不同基类型（如 <code>int*</code> 与 <code>float*</code>）直接赋值会产生类型不兼容警告，<code>void*</code> 不能直接解引用。"
            }
          ]
        },
        {
          "anchor": "s9-4",
          "title": "9.4～9.5 模拟按引用调用与指针作函数出口参数（多返回值）",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>C 语言所有函数调用本质都是传值</strong>：普通变量传“变量值的副本”（被调函数改形参不影响实参，例 9.4）；<strong>指针作形参传的是“实参的地址值”</strong>，被调函数通过解引用 <code>*par</code> 直接改写主调函数内存，称为<strong>模拟按引用调用</strong>（例 9.5）。</li>\n  <li><strong>出口参数（解决“多返回值”难题）</strong>：C 函数的 <code>return</code> 只能带回 1 个值；需要同时返回多个结果（如“最高分 + 对应学号”或“月 + 日”）时，用指针形参作为<strong>出口参数</strong>把结果写回主调函数的变量里！</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 9.4 vs 例 9.5（按值调用 vs 模拟按引用调用）</span><span>下方例 9.6 实战真正的指针两数交换 Swap(&amp;a, &amp;b)，例 9.7 实战多返回值出口参数</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>void FunVal(int par)  { par = 2; }   /* 例9.4: 只改副本，主调 arg 仍为 1 */\nvoid FunRef(int *par) { *par = 2; }  /* 例9.5: 传 &amp;arg，主调 arg 变为 2 */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-9-6",
              "label": "例 9.6",
              "mergedNote": "承接例 9.4～9.5",
              "title": "用指针变量作函数参数真正实现两整数互换 Swap()",
              "desc": "输入两个整数 a 和 b，调用 Swap(&a, &b) 交换它们的值并输出。",
              "code": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    int temp = *x;\n    *x = *y;\n    *y = temp;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    Swap(&a, &b);\n    printf(\"After swap: a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    // 使用普通整型 temp 与 *x, *y 交换两数\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    Swap(&a, &b);\n    printf(\"After swap: a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "15 8\n",
                  "expectedOutput": "After swap: a=8, b=15",
                  "note": "教材例9.6样例"
                },
                {
                  "input": "-3 10\n",
                  "expectedOutput": "After swap: a=10, b=-3",
                  "note": "负数交换"
                },
                {
                  "input": "4 4\n",
                  "expectedOutput": "After swap: a=4, b=4",
                  "note": "相等"
                }
              ],
              "note": "两大经典错误写法（习题 9.1 必考！）：① <code>int *pTemp; *pTemp = *x;</code>（野指针崩溃）；② <code>pTemp = x; x = y; y = pTemp;</code>（只交换了指针形参自身指向，主调实参没变！）。"
            },
            {
              "id": "cex-9-7",
              "label": "例 9.7",
              "title": "指针出口参数：一次调用同时返回最高分和对应学号",
              "desc": "输入 n 个学生的学号和成绩，通过指针参数 *pMaxScore 和 *pMaxNum 带回两个结果。",
              "code": "#include <stdio.h>\n#define N 40\n\nvoid FindMax(int score[], long num[], int n, int *pMaxScore, long *pMaxNum) {\n    int i;\n    *pMaxScore = score[0];\n    *pMaxNum = num[0];\n    for (i = 1; i < n; i++) {\n        if (score[i] > *pMaxScore) {\n            *pMaxScore = score[i];\n            *pMaxNum = num[i];\n        }\n    }\n}\n\nint main(void) {\n    int n, i, score[N], maxScore;\n    long num[N], maxNum;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    FindMax(score, num, n, &maxScore, &maxNum);\n    printf(\"maxScore = %d, maxNum = %ld\\n\", maxScore, maxNum);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#define N 40\n\nvoid FindMax(int score[], long num[], int n, int *pMaxScore, long *pMaxNum) {\n    // 填充出口参数 *pMaxScore 与 *pMaxNum\n}\n\nint main(void) {\n    int n, i, score[N], maxScore; long num[N], maxNum;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    FindMax(score, num, n, &maxScore, &maxNum);\n    printf(\"maxScore = %d, maxNum = %ld\\n\", maxScore, maxNum);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n120310122 84\n120310123 83\n120310124 88\n120310125 87\n120310126 61\n",
                  "expectedOutput": "maxScore = 88, maxNum = 120310124",
                  "note": "教材例9.7原数据"
                },
                {
                  "input": "2\n1001 99\n1002 60\n",
                  "expectedOutput": "maxScore = 99, maxNum = 1001",
                  "note": "首人最高"
                }
              ],
              "note": "对比入口参数（调前已备好值，如 <code>score, num, n</code>）与出口参数（调后带回结果，如 <code>&amp;maxScore, &amp;maxNum</code>）。"
            }
          ]
        },
        {
          "anchor": "s9-6",
          "title": "9.6 函数指针与通用回调设计",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>函数名 = 入口地址</strong>：不带括号的函数名表示该函数第一条机器指令在内存中的首地址。</li>\n  <li><strong>声明辨析（高频选择题！）</strong>：\n    <br>· <code>int (*cmp)(int, int);</code> — <strong>函数指针</strong>（<code>(*cmp)</code> 括号先结合，指向一个接收两 int 返回 int 的函数）；\n    <br>· <code>int *cmp(int, int);</code> — <strong>指针函数</strong>（返回 <code>int*</code> 指针的函数！）。\n  </li>\n  <li><strong>价值</strong>：把比较规则抽成函数指针形参传入排序函数（例 9.9），即可把例 9.8 中几乎完全重复的 <code>AscendingSort</code> 和 <code>DescendingSort</code> 合并为一个通用函数！</li>\n</ul>",
          "examples": [
            {
              "id": "cex-9-9",
              "label": "例 9.9",
              "mergedNote": "重构例 9.8",
              "title": "用函数指针作形参实现通用升序/降序排序",
              "desc": "输入排序方式 order（1=升序, 2=降序）及成绩序列（负值结束），通过传入 Ascending/Descending 函数指针复用同一套排序框架。",
              "code": "#include <stdio.h>\n#define N 40\n\nint Ascending(int a, int b) { return a < b; }\nint Descending(int a, int b) { return a > b; }\n\nvoid Swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }\n\nvoid SelectionSort(int a[], int n, int (*compare)(int, int)) {\n    int i, j, k;\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++) {\n            if ((*compare)(a[j], a[k])) k = j;\n        }\n        if (k != i) Swap(&a[k], &a[i]);\n    }\n}\n\nint main(void) {\n    int order, a[N], x, n = 0, i;\n    if (scanf(\"%d\", &order) != 1) return 0;\n    while (n < N && scanf(\"%d\", &x) == 1 && x >= 0) a[n++] = x;\n    SelectionSort(a, n, order == 1 ? Ascending : Descending);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#define N 40\n\nint Ascending(int a, int b) { return a < b; }\nint Descending(int a, int b) { return a > b; }\nvoid SelectionSort(int a[], int n, int (*compare)(int, int)) {\n    // 使用 (*compare)(a[j], a[k]) 实现通用选择排序\n}\n\nint main(void) {\n    int order, a[N], x, n = 0, i;\n    scanf(\"%d\", &order);\n    while (n < N && scanf(\"%d\", &x) == 1 && x >= 0) a[n++] = x;\n    SelectionSort(a, n, order == 1 ? Ascending : Descending);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "1 84 83 88 87 61 -1\n",
                  "expectedOutput": "61 83 84 87 88",
                  "note": "教材例9.9升序"
                },
                {
                  "input": "2 84 83 88 87 61 -1\n",
                  "expectedOutput": "88 87 84 83 61",
                  "note": "教材例9.9降序"
                }
              ],
              "note": "调用函数指针推荐写 <code>(*compare)(a[j], a[k])</code>，一眼看出是在通过指针回调，不易与普通函数混淆。"
            }
          ]
        },
        {
          "anchor": "s9-err",
          "title": "第 9 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>int *pa, pb;</code> 以为两者都是指针</td><td><code>*</code> 只修饰紧跟的变量，应写 <code>int *pa, *pb;</code></td></tr>\n    <tr><td><code>int *p; *p = 100;</code> / <code>scanf(\"%d\", p);</code></td><td>未初始化的野指针直接读写 → 段错误崩溃</td></tr>\n    <tr><td><code>Swap(a, b);</code> 误把值传给指针形参</td><td>应传地址 <code>Swap(&amp;a, &amp;b)</code></td></tr>\n    <tr><td><code>void *p; *p = 10;</code></td><td><code>void*</code> 不能直接解引用，必须先强转成具体基类型指针</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 10,
      "id": "c_ch10",
      "title": "第 10 章 字符串",
      "subtitle": "10.1~10.3 字面量/存储/字符指针 · 10.4 输入输出 · 10.5 库函数 · 10.6~10.7 传参与返回指针 · 10.8 const指针与转换函数",
      "exChapterId": "c_ch10",
      "units": [
        {
          "anchor": "s10-1",
          "title": "10.1～10.4 字符串存储、字符数组 vs 字符指针及安全输入输出",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>字符串本质</strong>：以空字符 <code>'\\0'</code>（ASCII 0）结尾的字符序列。<code>'\\0'</code> 占 <strong>1 字节数组空间</strong>，但<strong>不计入字符串长度 <code>strlen()</code></strong>！因此存长为 <code>L</code> 的串至少开 <code>L + 1</code> 大小数组。</li>\n  <li><strong>字符数组 vs 字符指针（必考辨析！）</strong>：\n    <br>· <code>char str[] = \"Hello\";</code> — 存在<strong>栈区数组</strong>，<strong>内容可改</strong>（<code>str[0]='W'</code> 合法），但数组名 <code>str</code> 是地址常量<strong>不能 <code>str++</code></strong>；\n    <br>· <code>char *ptr = \"Hello\";</code> — 指向<strong>只读常量区</strong>，指针变量<strong>可改指向</strong>（<code>ptr++</code> 或 <code>ptr=\"Hi\"</code> 合法），但<strong>严禁修改内容</strong>（<code>*ptr = 'W'</code> 会崩溃！）。\n  </li>\n  <li><strong>输入方式三大对比</strong>：\n    <br>① <code>scanf(\"%s\", name)</code>：数组名前<strong>不加 <code>&amp;</code></strong>；遇空格/Tab/回车即止（<strong>不能读含空格串</strong>，回车留在缓冲区）；\n    <br>② <code>gets(name)</code>：能读空格且吃掉回车，但<strong>不限长度极易缓冲区溢出</strong>（C11 已废除）；\n    <br>③ <strong><code>fgets(name, sizeof(name), stdin)</code>（安全推荐！）</strong>：严格限制最大读入 <code>sizeof-1</code> 字符防溢出（注意若未截断，末尾可能含 <code>'\\n'</code>，必要时手动去掉）。\n  </li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 10.1 &amp; 例 10.2（scanf 截断空格 vs gets/fgets 读整行）</span><span>输入 Yang Li-wei 时，例 10.1 的 scanf(\"%s\") 只读到 Yang；例 10.2 改用 fgets 读全整行（下方例 10.3 实战含引号转义的整行读写）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>char name[40];\nfgets(name, sizeof(name), stdin);  /* 安全读入含空格的一行，可顺手去掉末尾 '\n' */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-10-3",
              "label": "例 10.3",
              "mergedNote": "承接例 10.1～10.2",
              "title": "安全读入含空格人名并拼接含转义双引号的问候语",
              "desc": "使用 fgets 安全读入带空格人名（去掉尾换行）并输出 \"Hello\", I said to <name>.",
              "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[64];\n    const char *prefix = \"\\\"Hello\\\", I said to \";\n    if (!fgets(name, sizeof(name), stdin)) return 0;\n    size_t len = strlen(name);\n    while (len > 0 && (name[len - 1] == '\\n' || name[len - 1] == '\\r')) {\n        name[--len] = '\\0';\n    }\n    printf(\"%s%s.\\n\", prefix, name);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    // 用 fgets 读入一行（去除末尾换行），输出 \"Hello\", I said to <name>.\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "Yang Li-wei\n",
                  "expectedOutput": "\"Hello\", I said to Yang Li-wei.",
                  "note": "含空格整行输入与双引号转义"
                },
                {
                  "input": "HIT Student\n",
                  "expectedOutput": "\"Hello\", I said to HIT Student.",
                  "note": "常规英文名"
                }
              ],
              "note": "学会这段去掉 <code>fgets</code> 末尾 <code>\\r\\n</code> 的两行小代码，以后在机试里读任意含空格行都稳如泰山！"
            }
          ]
        },
        {
          "anchor": "s10-5",
          "title": "10.5～10.7 <string.h> 库函数、字符串传参与返回字符指针",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>库函数（<code>#include &lt;string.h&gt;</code>）</th><th>功能</th><th>核心返回值与易错点</th></tr></thead>\n  <tbody>\n    <tr><td><code>strlen(s)</code></td><td>求有效字符个数</td><td><strong>不含 <code>'\\0'</code></strong>，返回 <code>size_t</code> 无符号数</td></tr>\n    <tr><td><code>strcpy(dst, src)</code></td><td>复制 <code>src</code> 到 <code>dst</code></td><td>返回 <code>dst</code>；<strong>目标在左、源在右</strong>，不能用 <code>=</code> 替代！</td></tr>\n    <tr><td><code>strcat(dst, src)</code></td><td>把 <code>src</code> 拼到 <code>dst</code> 尾部</td><td>返回 <code>dst</code>（支持链式调用如 <code>strlen(strcat(s1,s2))</code>）；<code>dst</code> 容量要够</td></tr>\n    <tr><td><code>strcmp(s1, s2)</code></td><td>按 ASCII 字典序比较</td><td>相等返回 <strong><code>0</code></strong>，<code>s1&gt;s2</code> 正数，<code>s1&lt;s2</code> 负数（<code>\"Hello China\" &gt; \"Hello\"</code> 因为 <code>' '&gt;'\\0'</code>）；切忌用 <code>==</code>！</td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong>手写字符串函数两铁律</strong>：① 不传长度，用 <strong><code>'\\0'</code></strong> 作为循环终止标志；② 写完目标串后<strong>绝不能漏补结束符 <code>'\\0'</code></strong>（否则输出乱码！）。</li>\n</ul>",
          "examples": [
            {
              "id": "cex-10-4",
              "label": "例 10.4",
              "title": "二维字符数组 + strcmp/strcpy 对国名按字典序排序",
              "desc": "输入 n 及 n 个国名，按字典升序排列输出。",
              "code": "#include <stdio.h>\n#include <string.h>\n#define MAX_LEN 30\n\nvoid SortString(char str[][MAX_LEN], int n) {\n    char temp[MAX_LEN];\n    int i, j;\n    for (i = 0; i < n - 1; i++) {\n        for (j = i + 1; j < n; j++) {\n            if (strcmp(str[j], str[i]) < 0) {\n                strcpy(temp, str[i]);\n                strcpy(str[i], str[j]);\n                strcpy(str[j], temp);\n            }\n        }\n    }\n}\n\nint main(void) {\n    int n, i;\n    char name[50][MAX_LEN];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%29s\", name[i]);\n    SortString(name, n);\n    for (i = 0; i < n; i++) printf(\"%s\\n\", name[i]);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <string.h>\n#define MAX_LEN 30\n\n// 用 strcmp 比较、strcpy 交换对二维字符数组排序\nint main(void) {\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\nAmerica England Australia Sweden Finland\n",
                  "expectedOutput": "America\nAustralia\nEngland\nFinland\nSweden",
                  "note": "教材例10.4原样例"
                },
                {
                  "input": "3\nChina Japan Canada\n",
                  "expectedOutput": "Canada\nChina\nJapan",
                  "note": "3国排序"
                }
              ],
              "note": "注意二维字符数组做物理排序要三次 <code>strcpy</code> 拷贝整个字符串；第 11 章 <code>例 11.4</code> 用指针数组实现索引排序只需换指针！"
            },
            {
              "id": "cex-10-5",
              "label": "例 10.5 / 10.6",
              "title": "手写字符串处理双模板：MyStrcpy() 与 MyStrlen()",
              "desc": "不使用库函数，手写字符指针版 MyStrcpy 复制字符串并用 MyStrlen 计算长度（输出：复制串 长度）。",
              "code": "#include <stdio.h>\n\nvoid MyStrcpy(char *dst, const char *src) {\n    while (*src != '\\0') {\n        *dst++ = *src++;\n    }\n    *dst = '\\0';\n}\n\nunsigned int MyStrlen(const char *p) {\n    unsigned int len = 0;\n    for (; *p != '\\0'; p++) len++;\n    return len;\n}\n\nint main(void) {\n    char a[100], b[100];\n    if (scanf(\"%99s\", a) != 1) return 0;\n    MyStrcpy(b, a);\n    printf(\"%s %u\\n\", b, MyStrlen(b));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nvoid MyStrcpy(char *dst, const char *src) { /* 请手写 */ }\nunsigned int MyStrlen(const char *p) { /* 请手写 */ }\n\nint main(void) {\n    char a[100], b[100];\n    scanf(\"%99s\", a);\n    MyStrcpy(b, a);\n    printf(\"%s %u\\n\", b, MyStrlen(b));\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "HelloChina\n",
                  "expectedOutput": "HelloChina 10",
                  "note": "复制并测长"
                },
                {
                  "input": "HIT\n",
                  "expectedOutput": "HIT 3",
                  "note": "短串"
                }
              ],
              "note": "<code>MyStrlen</code> 的形参加 <code>const char *p</code> 保护只读字符串不被意外修改；同时 <code>MyStrcpy</code> 末尾绝不可忘写 <code>*dst = '\\0';</code>！"
            },
            {
              "id": "cex-10-7",
              "label": "例 10.7",
              "title": "返回字符指针的函数：手写支持链式调用的 MyStrcat()",
              "desc": "先暂存首地址 pStr = dst，移动 dst 到串尾追加 src 后补 '\\0' 并返回 pStr。",
              "code": "#include <stdio.h>\n\nchar *MyStrcat(char *dst, const char *src) {\n    char *pStr = dst;\n    while (*dst != '\\0') dst++;\n    while (*src != '\\0') *dst++ = *src++;\n    *dst = '\\0';\n    return pStr;\n}\n\nint main(void) {\n    char first[160], second[80];\n    if (scanf(\"%79s %79s\", first, second) != 2) return 0;\n    printf(\"%s\\n\", MyStrcat(first, second));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nchar *MyStrcat(char *dst, const char *src) {\n    // 先保存 dst 首地址，拼接后返回原首地址\n}\n\nint main(void) {\n    char first[160], second[80];\n    scanf(\"%79s %79s\", first, second);\n    printf(\"%s\\n\", MyStrcat(first, second));\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "Hello China\n",
                  "expectedOutput": "HelloChina",
                  "note": "教材例10.7链式打印"
                },
                {
                  "input": "Harbin 2026\n",
                  "expectedOutput": "Harbin2026",
                  "note": "拼接数字串"
                }
              ],
              "note": "关键细节：因为循环移动了指针 <code>dst</code>，所以函数开头<strong>必须先保存 <code>char *pStr = dst;</code></strong>，否则返回移动后的 <code>dst</code> 会指向末尾 <code>'\\0'</code> 变成空串！"
            }
          ]
        },
        {
          "anchor": "s10-8",
          "title": "10.8 const 指针四大写法、<ctype.h> 字符函数与 atoi/atof 转换",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>const 与指针的 4 种组合（从右往左读！）</th><th><code>*p</code>（指向内容）可改？</th><th><code>p</code>（指针指向）可改？</th><th>常见用途</th></tr></thead>\n  <tbody>\n    <tr><td><code>const int *p = &amp;a;</code></td><td><strong>✗ 只读</strong></td><td>✓ 可改（<code>p=&amp;b</code>合法）</td><td><strong>最常用！</strong>保护函数指针形参内容不被修改</td></tr>\n    <tr><td><code>int const *p = &amp;a;</code></td><td><strong>✗ 只读</strong></td><td>✓ 可改</td><td>与上一条完全等价</td></tr>\n    <tr><td><code>int * const p = &amp;a;</code></td><td>✓ 可改（<code>*p=20</code>合法）</td><td><strong>✗ 只读</strong></td><td>指针常量（永远指向同一地址）</td></tr>\n    <tr><td><code>const int * const p = &amp;a;</code></td><td><strong>✗ 只读</strong></td><td><strong>✗ 只读</strong></td><td>双重只读</td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong>口诀速记</strong>：看 <code>const</code> 在 <code>*</code> 的左边还是右边——<strong>左定值（指向内容不可改），右定向（指针自身指向不可改）</strong>！</li>\n  <li><strong>数值字符串转换（<code>&lt;stdlib.h&gt;</code>）</strong>：<code>atoi(s)</code>、<code>atol(s)</code>、<code>atof(s)</code> 自动忽略前导空格，遇到首个不属于该数值类型的字符即停（例如对 <code>\"  123.5\"</code>，<code>atoi</code> 遇到小数点停得 <code>123</code>，<code>atof</code> 继续读得 <code>123.500000</code>）。</li>\n</ul>",
          "examples": [
            {
              "id": "cex-10-8",
              "label": "例 10.8",
              "title": "用 <ctype.h> 字符处理函数分类统计整行字符",
              "desc": "输入一行字符，用 isalpha/isdigit 统计英文字母、数字、空格和其他字符个数。",
              "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char s[200];\n    int i, letter = 0, digit = 0, space = 0, other = 0;\n    if (!fgets(s, sizeof(s), stdin)) return 0;\n    for (i = 0; s[i] != '\\0' && s[i] != '\\n' && s[i] != '\\r'; i++) {\n        if (isalpha((unsigned char)s[i])) letter++;\n        else if (isdigit((unsigned char)s[i])) digit++;\n        else if (s[i] == ' ') space++;\n        else other++;\n    }\n    printf(\"%d %d %d %d\\n\", letter, digit, space, other);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char s[200];\n    fgets(s, sizeof(s), stdin);\n    // 输出 letter digit space other\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "abcd 12345 @#$\n",
                  "expectedOutput": "4 5 2 3",
                  "note": "4字母5数字2空格3符号"
                },
                {
                  "input": "C99 is fast!\n",
                  "expectedOutput": "7 2 2 1",
                  "note": "常规行"
                }
              ],
              "note": "常用 <code>&lt;ctype.h&gt;</code> 函数还有 <code>isupper / islower / isspace / toupper / tolower</code>。"
            },
            {
              "id": "cex-10-9",
              "label": "例 10.9",
              "title": "用 atoi / atol / atof 将数值字符串转为整型与双精度数",
              "desc": "对比 atoi(\"  123.5\") 与 atof(\"  123.5\") 在遇小数点时的停止行为。",
              "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    char str[64];\n    if (!fgets(str, sizeof(str), stdin)) return 0;\n    printf(\"intNum = %d\\n\", atoi(str));\n    printf(\"longNum = %ld\\n\", atol(str));\n    printf(\"doubleNum = %.6f\\n\", atof(str));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    char str[64];\n    fgets(str, sizeof(str), stdin);\n    // 分别用 atoi, atol, atof 转换并输出\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "   123.5\n",
                  "expectedOutput": "intNum = 123\nlongNum = 123\ndoubleNum = 123.500000",
                  "note": "教材例10.9原结果"
                },
                {
                  "input": "-45.25abc\n",
                  "expectedOutput": "intNum = -45\nlongNum = -45\ndoubleNum = -45.250000",
                  "note": "遇字母abc自动停止"
                }
              ],
              "note": "反向（数值转字符串）常用标准库函数 <code>sprintf(buf, \"%d\", num)</code>。"
            }
          ]
        },
        {
          "anchor": "s10-err",
          "title": "第 10 章常见错误与避坑小结",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>'abc'</code> / 误以为 <code>\"a\"</code> 占 1 字节</td><td>字符串必须双引号；<code>\"a\"</code> 含 <code>'\\0'</code> 占 2 字节</td></tr>\n    <tr><td><code>scanf(\"%s\", &amp;str);</code></td><td>字符数组名已是地址，<strong>不能加 <code>&amp;</code></strong></td></tr>\n    <tr><td><code>if (s1 == s2)</code> / <code>s1 = s2;</code></td><td>必须用 <code>strcmp(s1,s2)==0</code> 与 <code>strcpy(s1,s2)</code></td></tr>\n    <tr><td><code>char *p; gets(p);</code> / <code>strcpy(p, \"abc\");</code></td><td>野指针未指向合法字符数组空间 → 立刻崩溃</td></tr>\n    <tr><td>数组没留 <code>'\\0'</code> 空间或手写后忘补 <code>'\\0'</code></td><td>打印越界输出乱码；数组长度至少为最大有效字符数 + 1</td></tr>\n  </tbody>\n</table></div>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 11,
      "id": "c_ch11",
      "title": "第 11 章 指针和数组",
      "subtitle": "11.1 指针与一维数组 · 11.2 二维数组行/列指针 · 11.3 指针数组与命令行参数 · 11.4 内存映像与动态数组 · 11.5 五大内存错误与缓冲区溢出",
      "exChapterId": "c_ch11",
      "units": [
        {
          "anchor": "s11-1",
          "title": "11.1 指针与一维数组的关系、指针算术及形参退化",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>数组名的本质</strong>：一维数组名 <code>a</code> 代表首元素地址 <code>&amp;a[0]</code>，是一个<strong>地址常量</strong>（不可做 <code>a++</code>、<code>a = p</code> 等赋值修改）；而指针变量 <code>p = a;</code> 是变量，可以移动（<code>p++</code>）。</li>\n  <li><strong>四种等价访问写法</strong>（设 <code>int a[5], *p = a;</code>）：<code>a[i]</code> ≡ <code>*(a + i)</code> ≡ <code>p[i]</code> ≡ <code>*(p + i)</code>；地址等价：<code>&amp;a[i]</code> ≡ <code>a + i</code> ≡ <code>p + i</code>。</li>\n  <li><strong>指针算术规则</strong>：\n    <br>① <code>p + 1</code> 指向下一个同类型元素（地址数值加 <code>sizeof(*p)</code> 字节），但<strong>不改变 <code>p</code> 本身</strong>；<code>p++</code> 会改变 <code>p</code>。\n    <br>② 指向<strong>同一数组</strong>的两个指针可以相减 <code>p2 - p1</code>（结果是相隔的<strong>元素个数</strong>，不是字节数），也可以用 <code>&lt;</code>、<code>&gt;</code>、<code>==</code> 比较前后位置；但<strong>两指针相加非法</strong>！\n  </li>\n  <li><strong>形参数组退化为指针（必考陷阱！）</strong>：函数头写 <code>void Func(int a[], int n)</code> 与 <code>void Func(int *a, int n)</code> <strong>完全等价</strong>。因此在函数内部 <code>sizeof(a)</code> 得到的是<strong>指针变量大小（4 或 8 字节）</strong>，绝不是原数组长度，必须显式把长度 <code>n</code> 作为参数传入。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 11.1（四种等价方式遍历输出一维数组）</span><span>展示下标法 / 数组名偏移 / 指针下标 / 指针自增 4 种等价访问（下方例 11.2 进阶为指针形参函数读写数组）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int a[5] = {10, 20, 30, 40, 50}, *p = a, i;\nfor (i = 0; i &lt; 5; i++) printf(\"%d \", a[i]);       /* ① 数组下标法 */\nfor (i = 0; i &lt; 5; i++) printf(\"%d \", *(a + i));   /* ② 数组名偏移法 */\nfor (i = 0; i &lt; 5; i++) printf(\"%d \", p[i]);       /* ③ 指针下标法 */\nfor (p = a; p &lt; a + 5; p++) printf(\"%d \", *p);     /* ④ 指针移动法（循环后 p 已越界指向 a+5！） */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-11-2",
              "label": "例 11.2",
              "mergedNote": "承接例 11.1",
              "title": "用指针形参向函数传递一维数组并实现输入、逆置与输出",
              "desc": "输入整数 n（1≤n≤100）和 n 个整数，利用指针形参函数 InputArray、ReverseArray 和 OutputArray 完成读入、双指针原地逆置并输出。",
              "code": "#include <stdio.h>\n\nvoid InputArray(int *pa, int n) {\n    for (int *p = pa; p < pa + n; p++) {\n        scanf(\"%d\", p);\n    }\n}\n\nvoid ReverseArray(int *pa, int n) {\n    int *left = pa, *right = pa + n - 1;\n    while (left < right) {\n        int t = *left;\n        *left = *right;\n        *right = t;\n        left++;\n        right--;\n    }\n}\n\nvoid OutputArray(const int *pa, int n) {\n    for (int i = 0; i < n; i++) {\n        printf(\"%s%d\", i ? \" \" : \"\", *(pa + i));\n    }\n    printf(\"\\n\");\n}\n\nint main(void) {\n    int n, a[100];\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) return 0;\n    InputArray(a, n);\n    ReverseArray(a, n);\n    OutputArray(a, n);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nvoid InputArray(int *pa, int n) {\n    // 用指针遍历读入 n 个整数\n}\n\nvoid ReverseArray(int *pa, int n) {\n    // 用左右双指针原地交换逆置数组\n}\n\nvoid OutputArray(const int *pa, int n) {\n    // 用指针偏移输出数组，空格分隔\n}\n\nint main(void) {\n    int n, a[100];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    InputArray(a, n);\n    ReverseArray(a, n);\n    OutputArray(a, n);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n1 2 3 4 5\n",
                  "expectedOutput": "5 4 3 2 1",
                  "note": "奇数长度逆置"
                },
                {
                  "input": "4\n10 20 30 40\n",
                  "expectedOutput": "40 30 20 10",
                  "note": "偶数长度逆置"
                },
                {
                  "input": "1\n99\n",
                  "expectedOutput": "99",
                  "note": "单元素"
                }
              ],
              "note": "注意 <code>scanf(\"%d\", p);</code> 中 <code>p</code> 本身就是元素地址，<strong>不要再写 <code>&amp;p</code></strong>；且使用 <code>p++</code> 遍历后原指针位置改变，若后续还要使用数组首地址务必用局部游标指针 <code>p</code> 而非直接移动 <code>pa</code>。"
            }
          ]
        },
        {
          "anchor": "s11-2",
          "title": "11.2 指针与二维数组：行指针 vs 列指针",
          "html": "\n<p>二维数组 <code>int a[3][4]</code> 在内存中按<strong>行优先</strong>连续存放，可视为“含 3 个元素的一维数组，每个元素都是含 4 个 <code>int</code> 的一维数组”。虽然 <code>a+i</code> 与 <code>a[i]</code> 的<strong>地址数值相同</strong>，但它们的<strong>基类型和加 1 步长完全不同</strong>：</p>\n<table class=\"tbl\">\n  <thead><tr><th>指针类型</th><th>典型写法</th><th>基类型与含义</th><th><code>+1</code> 跨过字节数</th><th>向函数传参特点</th></tr></thead>\n  <tbody>\n    <tr><td><strong>行指针（数组指针）</strong></td><td><code>int (*p)[4] = a;</code><br><code>a + i</code></td><td>指向“含 4 个 int 的整行”</td><td><code>4 × sizeof(int) = 16 B</code></td><td>形参 <code>int (*p)[4]</code> 或 <code>int a[][4]</code>，<strong>列数 4 必须固定</strong></td></tr>\n    <tr><td><strong>列指针（元素指针）</strong></td><td><code>int *p = *a;</code>（或 <code>&amp;a[0][0]</code>）<br><code>a[i] + j</code></td><td>指向单个 <code>int</code> 元素</td><td><code>1 × sizeof(int) = 4 B</code></td><td>形参 <code>int *p, int m, int n</code>，按 <code>p[i*n + j]</code> 访问，<strong>支持任意 <code>m×n</code> 矩阵！</strong></td></tr>\n  </tbody>\n</table>\n<div class=\"expl-fig\">\n  <svg viewBox=\"0 0 640 165\" width=\"620\" height=\"160\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"14\" y=\"22\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1e3a8a\">行指针 a+i（步长 = 4×4B = 16B，整行跳跃）</text>\n    <path d=\"M 55 34 L 55 48 M 55 34 L 295 34 L 295 45\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <polygon points=\"290,44 295,52 300,44\" fill=\"#2563eb\"/>\n    <text x=\"175\" y=\"30\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#2563eb\">a + 1（跳过整整第 0 行 4 个 int）</text>\n    <rect x=\"20\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"50\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#1e3a8a\">a[0][0]</text>\n    <rect x=\"80\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"110\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#1e3a8a\">a[0][1]</text>\n    <rect x=\"140\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"170\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#1e3a8a\">a[0][2]</text>\n    <rect x=\"200\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"230\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#1e3a8a\">a[0][3]</text>\n    <rect x=\"265\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"295\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#166534\">a[1][0]</text>\n    <rect x=\"325\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"355\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#166534\">a[1][1]</text>\n    <rect x=\"385\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"415\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#166534\">a[1][2]</text>\n    <rect x=\"445\" y=\"54\" width=\"60\" height=\"38\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"475\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#166534\">a[1][3]</text>\n    <rect x=\"510\" y=\"54\" width=\"110\" height=\"38\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-dasharray=\"4,2\"/><text x=\"565\" y=\"77\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#475569\">a[2][0..3] ...</text>\n    <path d=\"M 50 96 L 50 112 L 110 112 L 110 100\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n    <polygon points=\"105,101 110,94 115,101\" fill=\"#dc2626\"/>\n    <text x=\"150\" y=\"132\" font-size=\"12\" font-weight=\"700\" fill=\"#dc2626\">列指针 a[0]+1（步长 = 4B，移向下一列元素）</text>\n    <text x=\"14\" y=\"154\" font-size=\"11.5\" fill=\"#475569\">元素值等价写法：a[i][j] ≡ *(a[i]+j) ≡ *(*(a+i)+j) ≡ (*(a+i))[j] ≡ p[i*COL + j]（列指针拍平）</text>\n  </svg>\n</div>",
          "examples": [
            {
              "id": "cex-11-3",
              "label": "例 11.3",
              "title": "用列指针向函数传递二维数组：求 m×n 矩阵最大值及其行列下标",
              "desc": "输入矩阵行数 m、列数 n（均 ≤ 10）及全部元素，用列指针形参 int *p 通用接收二维数组，输出最大值及其所在行号、列号（从 0 开始）。",
              "code": "#include <stdio.h>\n\nint FindMax(const int *p, int m, int n, int *pRow, int *pCol) {\n    int maxVal = p[0];\n    *pRow = 0;\n    *pCol = 0;\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            int val = p[i * n + j];\n            if (val > maxVal) {\n                maxVal = val;\n                *pRow = i;\n                *pCol = j;\n            }\n        }\n    }\n    return maxVal;\n}\n\nint main(void) {\n    int m, n, a[100];\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            scanf(\"%d\", &a[i * n + j]);\n        }\n    }\n    int r, c;\n    int mx = FindMax(a, m, n, &r, &c);\n    printf(\"max=%d, row=%d, col=%d\\n\", mx, r, c);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nint FindMax(const int *p, int m, int n, int *pRow, int *pCol) {\n    // 按 p[i * n + j] 遍历求最大值，并通过出口参数 *pRow, *pCol 返回行列号\n    return 0;\n}\n\nint main(void) {\n    int m, n, a[100];\n    scanf(\"%d %d\", &m, &n);\n    for (int i = 0; i < m * n; i++) scanf(\"%d\", &a[i]);\n    int r, c;\n    int mx = FindMax(a, m, n, &r, &c);\n    printf(\"max=%d, row=%d, col=%d\\n\", mx, r, c);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "2 3\n1 5 3\n9 2 8\n",
                  "expectedOutput": "max=9, row=1, col=0",
                  "note": "2×3 矩阵"
                },
                {
                  "input": "3 3\n-5 -2 -9\n-1 -8 -3\n-4 -7 -6\n",
                  "expectedOutput": "max=-1, row=1, col=0",
                  "note": "全负数矩阵"
                },
                {
                  "input": "1 4\n7 7 12 4\n",
                  "expectedOutput": "max=12, row=0, col=2",
                  "note": "单行矩阵"
                }
              ],
              "note": "若在 <code>main</code> 中定义固定列数的 <code>int a[10][10]</code> 并传 <code>&amp;a[0][0]</code>，寻址跨度必须是<strong>定义时的总列数 10</strong>（<code>p[i * 10 + j]</code>）而非 <code>n</code>！只有用一维连续缓冲或动态分配 <code>m*n</code> 内存时才能写 <code>p[i * n + j]</code>，这是机试最容易踩的坑！"
            }
          ]
        },
        {
          "anchor": "s11-3",
          "title": "11.3 指针数组、字符串索引排序与命令行参数",
          "html": "\n<table class=\"tbl\">\n  <thead><tr><th>语法形式</th><th>中文名称</th><th>运算符优先级解析</th><th>典型用途</th></tr></thead>\n  <tbody>\n    <tr><td><code>char *pStr[5];</code></td><td><strong>指针数组</strong></td><td><code>[]</code> 高于 <code>*</code>，先是数组，每个元素为 <code>char*</code></td><td>存储多个字符串的首地址、索引排序、命令行参数 <code>argv</code></td></tr>\n    <tr><td><code>int (*p)[5];</code></td><td><strong>数组指针（行指针）</strong></td><td><code>()</code> 强制先结合 <code>*</code>，单个指针指向含 5 个 <code>int</code> 的数组</td><td>指向二维数组的整行，做二维数组形参</td></tr>\n  </tbody>\n</table>\n<ul class=\"c-kp-list\" style=\"margin-top:10px;\">\n  <li><strong>指针数组必须先指向合法内存</strong>：只写 <code>char *pStr[5];</code> 后直接 <code>scanf(\"%s\", pStr[i])</code> 会崩溃（野指针）；必须先绑定到已有字符数组（如 <code>pStr[i] = str[i]</code>）或指向字符串常量/堆内存。</li>\n  <li><strong>索引排序 vs 物理排序</strong>：对多个字符串排序时，用 <code>char *pStr[N]</code> 指向各行字符串，交换时<strong>只交换指针变量的值</strong>而不调用 <code>strcpy</code> 搬动原字符串，既大幅提速又保留了原始数组顺序！</li>\n  <li><strong>带参数的 <code>main</code> 函数（命令行参数）</strong>：<code>int main(int argc, char *argv[])</code>（或 <code>char **argv</code>）。<code>argc</code> 是命令行参数总个数（<code>argc &gt;= 1</code>）；<code>argv[0]</code> 指向程序名，<code>argv[1]..argv[argc-1]</code> 指向各参数字符串，<code>argv[argc] == NULL</code>。</li>\n</ul>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 11.5（命令行参数 argc 与 argv[] 遍历打印）</span><span>命令行执行 <code>prog hello world</code> 时，argc=3，argv[0]=\"prog\"，argv[1]=\"hello\"，argv[2]=\"world\"</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int main(int argc, char *argv[]) {\n    printf(\"Number of arguments = %d\n\", argc);\n    for (int i = 0; i &lt; argc; i++) printf(\"argv[%d] = %s\n\", i, argv[i]);\n    return 0;\n}</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-11-4",
              "label": "例 11.4",
              "title": "用字符指针数组实现字符串字典序索引排序（不搬动原字符串）",
              "desc": "输入 n（1≤n≤20）个单词（不含空格），用 char *pStr[20] 指向原二维数组各行并按字典序升序排序输出，最后输出原数组首行以验证物理存储未被修改。",
              "code": "#include <stdio.h>\n#include <string.h>\n\nvoid SortString(char *ptr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = i + 1; j < n; j++) {\n            if (strcmp(ptr[j], ptr[i]) < 0) {\n                char *temp = ptr[i];\n                ptr[i] = ptr[j];\n                ptr[j] = temp;\n            }\n        }\n    }\n}\n\nint main(void) {\n    int n;\n    char name[20][30];\n    char *pStr[20];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%29s\", name[i]);\n        pStr[i] = name[i];\n    }\n    SortString(pStr, n);\n    for (int i = 0; i < n; i++) {\n        printf(\"%s\\n\", pStr[i]);\n    }\n    printf(\"origin[0]=%s\\n\", name[0]);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <string.h>\n\nvoid SortString(char *ptr[], int n) {\n    // 仅交换指针 ptr[i] 与 ptr[j]，不要 strcpy 搬动原字符串\n}\n\nint main(void) {\n    int n;\n    char name[20][30], *pStr[20];\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) { scanf(\"%29s\", name[i]); pStr[i] = name[i]; }\n    SortString(pStr, n);\n    for (int i = 0; i < n; i++) printf(\"%s\\n\", pStr[i]);\n    printf(\"origin[0]=%s\\n\", name[0]);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "4\nChina\nAmerica\nJapan\nBrazil\n",
                  "expectedOutput": "America\nBrazil\nChina\nJapan\norigin[0]=China",
                  "note": "教材例11.4国名排序"
                },
                {
                  "input": "3\npear\napple\nbanana\n",
                  "expectedOutput": "apple\nbanana\npear\norigin[0]=pear",
                  "note": "原数组首元素未动"
                },
                {
                  "input": "2\nzoo\nace\n",
                  "expectedOutput": "ace\nzoo\norigin[0]=zoo",
                  "note": "2个单词"
                }
              ],
              "note": "函数形参 <code>char *ptr[]</code> 等价于二级指针 <code>char **ptr</code>（指向字符指针的指针）。比较字符串内容仍须用 <code>strcmp(ptr[j], ptr[i])</code>，切忌误写成 <code>ptr[j] &lt; ptr[i]</code>（那是在比内存地址大小！）。"
            }
          ]
        },
        {
          "anchor": "s11-4",
          "title": "11.4 C 程序内存四区映像与动态内存分配（malloc/calloc/realloc/free）",
          "html": "\n<div class=\"expl-fig\">\n  <svg viewBox=\"0 0 640 165\" width=\"620\" height=\"160\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"15\" y=\"18\" width=\"142\" height=\"122\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"86\" y=\"42\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e293b\">代码段 / 常量区</text>\n    <text x=\"86\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#475569\">机器指令</text>\n    <text x=\"86\" y=\"86\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#475569\">字符串常量 \"abc\"</text>\n    <text x=\"86\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">只读（改写即崩溃）</text>\n\n    <rect x=\"171\" y=\"18\" width=\"142\" height=\"122\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n    <text x=\"242\" y=\"42\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">静态存储区</text>\n    <text x=\"242\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#1d4ed8\">全局变量</text>\n    <text x=\"242\" y=\"86\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#1d4ed8\">static 局部变量</text>\n    <text x=\"242\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">默认清 0 · 全程存活</text>\n\n    <rect x=\"327\" y=\"18\" width=\"142\" height=\"122\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.5\"/>\n    <text x=\"398\" y=\"42\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#166534\">堆区 (Heap)</text>\n    <text x=\"398\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#15803d\">malloc / calloc</text>\n    <text x=\"398\" y=\"86\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#15803d\">realloc 动态申请</text>\n    <text x=\"398\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#166534\">手动 free · 向高地址长</text>\n\n    <rect x=\"483\" y=\"18\" width=\"142\" height=\"122\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n    <text x=\"554\" y=\"42\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#92400e\">栈区 (Stack)</text>\n    <text x=\"554\" y=\"66\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#b45309\">局部变量、形参</text>\n    <text x=\"554\" y=\"86\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#b45309\">函数返回地址</text>\n    <text x=\"554\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">自动回收 · 向低地址长</text>\n    <text x=\"320\" y=\"158\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#64748b\">低地址 ───────────────────────────────────────────────→ 高地址</text>\n  </svg>\n</div>\n<table class=\"tbl\">\n  <thead><tr><th>库函数（<code>&lt;stdlib.h&gt;</code>）</th><th>原型与功能</th><th>内存初始值</th><th>必守规范</th></tr></thead>\n  <tbody>\n    <tr><td><code>malloc</code></td><td><code>void *malloc(size_t size)</code> 分配 <code>size</code> 字节</td><td><strong>随机垃圾值</strong></td><td>写 <code>n * sizeof(int)</code> 勿写死 4；判 <code>== NULL</code></td></tr>\n    <tr><td><code>calloc</code></td><td><code>void *calloc(size_t n, size_t size)</code> 分配 <code>n</code> 块各 <code>size</code> 字节</td><td><strong>全部清零 (0)</strong></td><td>适合动态数组与需要清零的结构体</td></tr>\n    <tr><td><code>realloc</code></td><td><code>void *realloc(void *p, size_t newSize)</code> 调整已分配块大小</td><td>新增部分未初始化</td><td>用临时指针 <code>tmp = realloc(p, ...)</code> 接，防失败丢失原 <code>p</code></td></tr>\n    <tr><td><code>free</code></td><td><code>void free(void *p)</code> 释放堆块归还系统</td><td>原内存内容失效</td><td>释放后立刻 <code>p = NULL;</code>；严禁二次 <code>free</code> 或 <code>free</code> 栈地址</td></tr>\n  </tbody>\n</table>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 11.6（一维动态数组 calloc 分配与释放模板）</span><span>按运行时输入的 n 精准分配内存（下方例 11.7 升级为 m×n 动态二维数组）</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>int *p = (int *)calloc(n, sizeof(int));\nif (p == NULL) { printf(\"No enough memory!\n\"); exit(1); }\n/* ... 使用 p[0]..p[n-1] ... */\nfree(p);\np = NULL;</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-11-7",
              "label": "例 11.7",
              "mergedNote": "承接例 11.6",
              "title": "用 calloc 创建 m×n 动态二维数组并查找最高分（班级与学号）",
              "desc": "输入班级数 m 和每班人数 n，动态申请 m×n 连续整型空间读入成绩，输出最高分及对应班号和学号（均从 1 开始编号），结束前正确释放内存。",
              "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint FindMaxScore(const int *p, int m, int n, int *pClass, int *pStu) {\n    int maxScore = p[0];\n    *pClass = 1;\n    *pStu = 1;\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            if (p[i * n + j] > maxScore) {\n                maxScore = p[i * n + j];\n                *pClass = i + 1;\n                *pStu = j + 1;\n            }\n        }\n    }\n    return maxScore;\n}\n\nint main(void) {\n    int m, n;\n    if (scanf(\"%d %d\", &m, &n) != 2 || m <= 0 || n <= 0) return 0;\n    int *pScore = (int *)calloc((size_t)m * (size_t)n, sizeof(int));\n    if (pScore == NULL) {\n        printf(\"No enough memory!\\n\");\n        return 1;\n    }\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            scanf(\"%d\", &pScore[i * n + j]);\n        }\n    }\n    int cls, stu;\n    int maxS = FindMaxScore(pScore, m, n, &cls, &stu);\n    printf(\"maxScore=%d, class=%d, number=%d\\n\", maxS, cls, stu);\n    free(pScore);\n    pScore = NULL;\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int m, n;\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    // 用 calloc 分配 m*n 个 int，判空，读入并找最高分及 1-based 班级与学号，最后 free 并置 NULL\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "2 3\n78 85 92\n88 96 81\n",
                  "expectedOutput": "maxScore=96, class=2, number=2",
                  "note": "2班每班3人"
                },
                {
                  "input": "3 2\n90 80\n70 90\n85 60\n",
                  "expectedOutput": "maxScore=90, class=1, number=1",
                  "note": "并列最高取首次"
                },
                {
                  "input": "1 4\n60 70 80 100\n",
                  "expectedOutput": "maxScore=100, class=1, number=4",
                  "note": "单班末位最高"
                }
              ],
              "note": "动态申请二维数组最省心高效的方式就是单块连续申请 <code>calloc(m * n, sizeof(int))</code>，只需一次 <code>free(pScore)</code>，缓存命中率也远高于指针数组的二级 <code>malloc</code>！"
            }
          ]
        },
        {
          "anchor": "s11-5",
          "title": "11.5 五大常见内存错误、野指针与缓冲区溢出安全",
          "html": "\n<table class=\"tbl\">\n  <thead><tr><th>序号</th><th>经典内存错误</th><th>危害</th><th>标准防范对策</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>内存分配未成功却直接使用</td><td>解引用 <code>NULL</code> 立即崩溃</td><td>申请后第一件事判 <code>if (p == NULL)</code></td></tr>\n    <tr><td>2</td><td>分配成功但未初始化即引用</td><td>读取随机垃圾值导致不可复现 Bug</td><td>立刻赋初值，或直接用自动清零的 <code>calloc</code></td></tr>\n    <tr><td>3</td><td>数组/动态内存越界读写</td><td>踩踏相邻变量或堆元数据</td><td>严格检查下标 <code>0 &lt;= i &lt; n</code> 与字符串末尾 <code>'\\0'</code></td></tr>\n    <tr><td>4</td><td>忘记释放或中途 <code>return</code> 漏释放</td><td><strong>内存泄漏（Memory Leak）</strong></td><td>配对 <code>malloc/free</code>；多出口函数用统一出口集中 <code>free</code>（例 11.8）</td></tr>\n    <tr><td>5</td><td>释放后继续使用 / 返回局部栈地址</td><td><strong>野指针（悬空指针）</strong></td><td><code>free(p); p = NULL;</code>；绝不返回局部变量地址（例 11.9）</td></tr>\n  </tbody>\n</table>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 11.8 &amp; 例 11.9（防止内存泄漏与严禁返回局部栈数组地址）</span><span>机试改错题高频原题模型！</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>/* 例 11.9 错例：char buf[20] 在栈上，函数返回即被回收，主调拿到的是野指针！ */\nchar *BadGetStr(void)  { char buf[20] = \"hello\"; return buf; }   /* ❌ 严禁！ */\n/* 正确做法 ①：由堆上 malloc 返回（调用方负责 free），或 ②：由调用方传入缓冲区参数 */\nchar *GoodGetStr(void) { char *p = (char *)malloc(20); if (p) strcpy(p, \"hello\"); return p; }</code></pre>\n</div>\n<ul class=\"c-kp-list\" style=\"margin-top:8px;\">\n  <li><strong>缓冲区溢出攻击原理（例 11.10～11.11）</strong>：局部字符数组存放在栈帧内，其紧邻高地址处保存着<strong>函数返回地址</strong>。使用不限长度的 <code>gets()</code>、<code>strcpy()</code>、<code>scanf(\"%s\", s)</code> 写入超长输入会冲垮返回地址，导致崩溃甚至被攻击者植入恶意跳转地址。</li>\n  <li><strong>安全替代写法</strong>：用 <code>fgets(s, sizeof(s), stdin)</code> 替代 <code>gets(s)</code>；用 <code>strncpy</code> / <code>snprintf</code> 替代 <code>strcpy</code>；用带宽度限制的 <code>scanf(\"%19s\", s)</code> 替代无限制 <code>%s</code>。</li>\n</ul>",
          "examples": []
        },
        {
          "anchor": "s11-err",
          "title": "第 11 章 常见错误与机试避坑小结",
          "html": "\n<table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>出错原因</th><th>正确写法</th></tr></thead>\n  <tbody>\n    <tr><td><code>int a[5]; a++;</code></td><td>数组名 <code>a</code> 是地址常量，不可被自增或赋值</td><td><code>int *p = a; p++;</code></td></tr>\n    <tr><td><code>void f(int a[]) { int n = sizeof(a)/4; }</code></td><td>形参数组退化为指针，<code>sizeof(a)</code> 为 4 或 8</td><td>显式增加参数 <code>void f(int a[], int n)</code></td></tr>\n    <tr><td><code>int *p[4] = a;</code>（欲指二维数组行）</td><td><code>*p[4]</code> 是指针数组，不是行指针</td><td>加括号：<code>int (*p)[4] = a;</code></td></tr>\n    <tr><td><code>char *s[5]; scanf(\"%s\", s[0]);</code></td><td>指针数组元素未初始化，指向野地址</td><td>先指向实际数组 <code>s[0] = buf[0];</code> 或 <code>malloc</code></td></tr>\n    <tr><td><code>int *p = malloc(n);</code></td><td>单位是字节！少乘了 <code>sizeof(int)</code></td><td><code>int *p = (int *)malloc(n * sizeof(int));</code></td></tr>\n    <tr><td><code>free(p); *p = 1;</code> 或二次 <code>free(p)</code></td><td>释放后成野指针，读写或重复释放触发未定义行为</td><td><code>free(p); p = NULL;</code>（<code>free(NULL)</code> 安全无害）</td></tr>\n  </tbody>\n</table>",
          "examples": []
        }
      ]
    },
    {
      "chNum": 12,
      "id": "c_ch12",
      "title": "第 12 章 结构体和数据结构基础",
      "subtitle": "12.1~12.2 结构体定义与字节对齐 · 12.3~12.5 结构体数组/指针/传参 · 12.6~12.7 共用体与枚举 · 12.8 单向链表 · 12.9 栈/队列/树/图",
      "exChapterId": "c_ch12",
      "units": [
        {
          "anchor": "s12-1",
          "title": "12.1～12.2 结构体模板、typedef、嵌套访问与内存字节对齐",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>抽象数据类型（ADT）与结构体定义</strong>：结构体将不同类型的数据打包成一个整体。结构体模板定义末尾<strong>必须有分号 <code>;</code></strong>；声明模板本身<strong>不分配任何内存</strong>，定义结构体变量时才分配空间。</li>\n  <li><strong><code>typedef</code> 起别名</strong>：<code>typedef struct student { ... } STUDENT;</code> 只是给 <code>struct student</code> 起了一个简短别名 <code>STUDENT</code>，<strong>不是定义新类型，也不是定义变量</strong>（注意：若忘写 <code>typedef</code>，末尾的 <code>STUDENT</code> 就变成了一个全局结构体变量！）。</li>\n  <li><strong>成员访问与嵌套</strong>：成员选择运算符 <code>.</code> 优先级最高（1 级，左结合）。结构体可嵌套其他结构体，访问时级联使用 <code>.</code>，例如 <code>stu.birthday.year</code>。</li>\n  <li><strong>整体赋值 vs 整体比较</strong>：\n    <br>① 同类型结构体变量<strong>可以直接整体赋值</strong> <code>stu2 = stu1;</code>（哪怕内部含有字符数组，也会整块拷贝）；\n    <br>② <strong>不能用 <code>==</code> 或 <code>!=</code> 整体比较</strong>两个结构体变量（因对齐填充字节内容不确定），必须逐个成员比较；\n    <br>③ 单独修改字符数组成员仍须用 <code>strcpy(stu.name, \"Tom\")</code>，不能用 <code>=</code>。\n  </li>\n  <li><strong>结构体内存字节对齐（机试必考！）</strong>：CPU 访问对齐地址更快，编译器会在成员间插入填充字节（Padding）：① 每个成员的起始偏移必须是其自身对齐值（通常为 <code>sizeof(成员)</code>）的整数倍；② 整个结构体的总大小必须是<strong>最大基本成员对齐值</strong>的整数倍。<strong>结论：永远用 <code>sizeof</code> 获取结构体字节数，严禁手算各成员大小直接相加！</strong></li>\n</ul>\n<div class=\"expl-fig\">\n  <svg viewBox=\"0 0 640 150\" width=\"620\" height=\"145\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"16\" y=\"22\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1e3a8a\">布局 A：struct { char a; int b; char c; }  →  sizeof = 12 字节（浪费 6B 填充）</text>\n    <rect x=\"16\" y=\"30\" width=\"44\" height=\"32\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"38\" y=\"50\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1e3a8a\">a (1B)</text>\n    <rect x=\"60\" y=\"30\" width=\"132\" height=\"32\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-dasharray=\"3,2\"/><text x=\"126\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">填充 3B（对齐 4）</text>\n    <rect x=\"192\" y=\"30\" width=\"176\" height=\"32\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"280\" y=\"50\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#166534\">int b (4B, 偏移 4..7)</text>\n    <rect x=\"368\" y=\"30\" width=\"44\" height=\"32\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"390\" y=\"50\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1e3a8a\">c (1B)</text>\n    <rect x=\"412\" y=\"30\" width=\"132\" height=\"32\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-dasharray=\"3,2\"/><text x=\"478\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">尾填充 3B（总为 4 倍数）</text>\n\n    <text x=\"16\" y=\"92\" font-size=\"12.5\" font-weight=\"700\" fill=\"#166534\">布局 B：struct { char a; char c; int b; }  →  sizeof = 8 字节（调整顺序省 4B！）</text>\n    <rect x=\"16\" y=\"100\" width=\"44\" height=\"32\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"38\" y=\"120\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1e3a8a\">a (1B)</text>\n    <rect x=\"60\" y=\"100\" width=\"44\" height=\"32\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"82\" y=\"120\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1e3a8a\">c (1B)</text>\n    <rect x=\"104\" y=\"100\" width=\"88\" height=\"32\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-dasharray=\"3,2\"/><text x=\"148\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">填充 2B</text>\n    <rect x=\"192\" y=\"100\" width=\"176\" height=\"32\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"280\" y=\"120\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#166534\">int b (4B, 偏移 4..7)</text>\n  </svg>\n</div>",
          "examples": [
            {
              "id": "cex-12-1",
              "label": "例 12.1",
              "title": "嵌套结构体定义、整体赋值与 %02d 日期格式化输出",
              "desc": "定义含嵌套出生日期 DATE 的学生结构体 STUDENT，输入学号、姓名、性别、年月日及 4 门成绩，整体赋值给 stu2 后格式化输出。",
              "code": "#include <stdio.h>\n\ntypedef struct date {\n    int year;\n    int month;\n    int day;\n} DATE;\n\ntypedef struct student {\n    long studentID;\n    char studentName[20];\n    char studentSex;\n    DATE birthday;\n    int score[4];\n} STUDENT;\n\nint main(void) {\n    STUDENT stu1, stu2;\n    if (scanf(\"%ld %19s %c %d %d %d\",\n              &stu1.studentID, stu1.studentName, &stu1.studentSex,\n              &stu1.birthday.year, &stu1.birthday.month, &stu1.birthday.day) != 6) {\n        return 0;\n    }\n    for (int i = 0; i < 4; i++) scanf(\"%d\", &stu1.score[i]);\n    stu2 = stu1; /* 同类型结构体可直接整体赋值（连同数组成员一并拷贝） */\n    printf(\"%ld %s %c %04d/%02d/%02d %d %d %d %d\\n\",\n           stu2.studentID, stu2.studentName, stu2.studentSex,\n           stu2.birthday.year, stu2.birthday.month, stu2.birthday.day,\n           stu2.score[0], stu2.score[1], stu2.score[2], stu2.score[3]);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\ntypedef struct date { int year, month, day; } DATE;\ntypedef struct student {\n    long studentID;\n    char studentName[20];\n    char studentSex;\n    DATE birthday;\n    int score[4];\n} STUDENT;\n\nint main(void) {\n    STUDENT stu1, stu2;\n    // 读入 stu1，执行整体赋值 stu2 = stu1，并按 YYYY/MM/DD 格式输出\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "100310121 WangGang M 1991 5 19 72 83 90 82\n",
                  "expectedOutput": "100310121 WangGang M 1991/05/19 72 83 90 82",
                  "note": "教材例12.1样例"
                },
                {
                  "input": "100310122 LiMing F 2002 11 8 95 88 91 90\n",
                  "expectedOutput": "100310122 LiMing F 2002/11/08 95 88 91 90",
                  "note": "日期个位补零"
                }
              ],
              "note": "注意 <code>scanf</code> 读入字符 <code>%c</code> 前加了一个空格 <code>\" %c\"</code>，可以自动跳过姓名后面的空白字符；且 <code>stu1.studentName</code> 本身是字符数组名（地址），切勿再加 <code>&amp;</code>！"
            },
            {
              "id": "cex-12-2",
              "label": "例 12.2",
              "title": "实测结构体内存字节对齐：成员排列顺序对 sizeof 的影响",
              "desc": "对比成员完全相同但顺序不同的两个结构体 S1（char, int, char）与 S2（char, char, int），打印它们的 sizeof 大小。",
              "code": "#include <stdio.h>\n\nstruct S1 {\n    char a;\n    int b;\n    char c;\n};\n\nstruct S2 {\n    char a;\n    char c;\n    int b;\n};\n\nint main(void) {\n    printf(\"sizeof(S1)=%d, sizeof(S2)=%d\\n\", (int)sizeof(struct S1), (int)sizeof(struct S2));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nstruct S1 { char a; int b; char c; };\nstruct S2 { char a; char c; int b; };\n\nint main(void) {\n    // 输出 sizeof(struct S1) 和 sizeof(struct S2)\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "sizeof(S1)=12, sizeof(S2)=8",
                  "note": "4字节对齐下 S1=12, S2=8"
                }
              ],
              "note": "定义结构体时把成员按类型大小<strong>从大到小或从小到大集中排列</strong>（如 <code>double → int → short → char</code>），可以最大限度减少内存对齐填充空洞。"
            }
          ]
        },
        {
          "anchor": "s12-2",
          "title": "12.3～12.5 结构体数组、结构体指针与向函数传递结构体",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>结构体指针与箭头运算符 <code>-&gt;</code></strong>：设 <code>STUDENT *pt = &amp;stu1;</code>，访问成员的两种等价写法为 <code>pt-&gt;studentID</code> ≡ <code>(*pt).studentID</code>（<strong>括号绝对不能省</strong>，因为 <code>.</code> 的优先级高于 <code>*</code>！）。</li>\n  <li><strong>结构体指针自增</strong>：<code>pt++</code> 会跨过一整个结构体大小（<code>sizeof(STUDENT)</code> 字节），恰好指向结构体数组的下一个元素。</li>\n</ul>\n<table class=\"tbl\">\n  <thead><tr><th>向函数传递结构体方式</th><th>形参示例</th><th>开销</th><th>能否改主调原值</th><th>适用场景</th></tr></thead>\n  <tbody>\n    <tr><td>① 传结构体变量（按值）</td><td><code>void f(DATE d)</code></td><td>大（整块拷贝）</td><td><strong>不能</strong>（只改副本）</td><td>仅极小结构体只读（例 12.4）</td></tr>\n    <tr><td>② <strong>传结构体指针（推荐）</strong></td><td><code>void f(DATE *p)</code></td><td><strong>极小（仅 4/8 B）</strong></td><td><strong>能</strong>（<code>p-&gt;year=...</code>）</td><td>修改原结构体或只读大结构体（加 <code>const</code>，例 12.5）</td></tr>\n    <tr><td>③ 函数返回结构体值</td><td><code>DATE f(DATE d)</code></td><td>较大（拷贝返回）</td><td>靠接收返回值更新</td><td>构造/更新极小结构体（例 12.6）</td></tr>\n    <tr><td>④ 传结构体数组</td><td><code>void f(STUDENT s[], int n)</code></td><td><strong>极小（退化为指针）</strong></td><td><strong>能</strong></td><td>批量处理学生成绩、排序统计（例 12.7）</td></tr>\n  </tbody>\n</table>\n<div class=\"c-inline-ex\">\n  <div class=\"c-inline-ex-head\"><span class=\"pill pill-muted\">例 12.4 vs 例 12.6（按值传结构体修改无效 vs 返回结构体值）</span><span>下方例 12.5 实战最常用的「结构体指针传参修改原值」，例 12.7 实战「结构体数组传参」</span></div>\n  <pre class=\"c-ex-code c-ex-code-sm\"><code>void BadUpdate(DATE d) { d.year = 2026; }            /* 例 12.4: 传值副本，主调变量不变！ */\nDATE RetUpdate(DATE d) { d.year = 2026; return d; }  /* 例 12.6: 主调写 today = RetUpdate(today); */</code></pre>\n</div>",
          "examples": [
            {
              "id": "cex-12-5",
              "label": "例 12.5",
              "mergedNote": "对比例 12.4 & 例 12.6",
              "title": "用结构体指针作函数参数修改日期结构体成员",
              "desc": "输入原日期（年 月 日）以及要修改的目标年月日，调用 UpdateDate(&d, y, m, day) 通过结构体指针直接修改并按 YYYY-MM-DD 输出。",
              "code": "#include <stdio.h>\n\ntypedef struct date {\n    int year;\n    int month;\n    int day;\n} DATE;\n\nvoid UpdateDate(DATE *p, int y, int m, int d) {\n    p->year = y;\n    p->month = m;\n    p->day = d;\n}\n\nint main(void) {\n    DATE today;\n    int ny, nm, nd;\n    if (scanf(\"%d %d %d\", &today.year, &today.month, &today.day) != 3) return 0;\n    if (scanf(\"%d %d %d\", &ny, &nm, &nd) != 3) return 0;\n    UpdateDate(&today, ny, nm, nd);\n    printf(\"%04d-%02d-%02d\\n\", today.year, today.month, today.day);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\ntypedef struct date { int year, month, day; } DATE;\n\nvoid UpdateDate(DATE *p, int y, int m, int d) {\n    // 用箭头运算符 -> 修改 *p 的年月日\n}\n\nint main(void) {\n    DATE today; int ny, nm, nd;\n    scanf(\"%d %d %d %d %d %d\", &today.year, &today.month, &today.day, &ny, &nm, &nd);\n    UpdateDate(&today, ny, nm, nd);\n    printf(\"%04d-%02d-%02d\\n\", today.year, today.month, today.day);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "2000 1 1\n2026 3 25\n",
                  "expectedOutput": "2026-03-25",
                  "note": "修改为复试日期"
                },
                {
                  "input": "1999 12 31\n2000 1 1\n",
                  "expectedOutput": "2000-01-01",
                  "note": "跨世纪修改"
                }
              ],
              "note": "切记区分：结构体<strong>变量</strong>用点号 <code>today.year</code>，结构体<strong>指针</strong>用箭头 <code>p-&gt;year</code>；取成员地址时 <code>&amp;today.year</code> 等价于 <code>&amp;(today.year)</code>。"
            },
            {
              "id": "cex-12-7",
              "label": "例 12.7",
              "mergedNote": "涵盖例 12.3 结构体数组",
              "title": "向函数传递结构体数组：统计多名学生的 4 科平均分",
              "desc": "输入学生人数 n（1≤n≤30），随后每行输入学号、姓名和 4 门整型成绩，通过结构体数组形参计算每人平均分（保留 2 位小数）并输出。",
              "code": "#include <stdio.h>\n\ntypedef struct student {\n    long id;\n    char name[20];\n    int score[4];\n    double aver;\n} STUDENT;\n\nvoid AverScore(STUDENT stu[], int n) {\n    for (int i = 0; i < n; i++) {\n        int sum = 0;\n        for (int j = 0; j < 4; j++) sum += stu[i].score[j];\n        stu[i].aver = sum / 4.0;\n    }\n}\n\nvoid PrintScore(const STUDENT stu[], int n) {\n    for (int i = 0; i < n; i++) {\n        printf(\"%ld %s %.2f\\n\", stu[i].id, stu[i].name, stu[i].aver);\n    }\n}\n\nint main(void) {\n    int n;\n    STUDENT stu[30];\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 30) return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%ld %19s %d %d %d %d\",\n              &stu[i].id, stu[i].name,\n              &stu[i].score[0], &stu[i].score[1], &stu[i].score[2], &stu[i].score[3]);\n    }\n    AverScore(stu, n);\n    PrintScore(stu, n);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\ntypedef struct student {\n    long id; char name[20]; int score[4]; double aver;\n} STUDENT;\n\nvoid AverScore(STUDENT stu[], int n) {\n    // 计算每个学生 4 门课的平均分存入 stu[i].aver\n}\n\nint main(void) {\n    int n; STUDENT stu[30];\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%ld %19s %d %d %d %d\", &stu[i].id, stu[i].name, &stu[i].score[0], &stu[i].score[1], &stu[i].score[2], &stu[i].score[3]);\n    AverScore(stu, n);\n    for (int i = 0; i < n; i++) printf(\"%ld %s %.2f\\n\", stu[i].id, stu[i].name, stu[i].aver);\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "2\n1001 Wang 72 83 90 82\n1002 Li 85 90 95 90\n",
                  "expectedOutput": "1001 Wang 81.75\n1002 Li 90.00",
                  "note": "2名学生均分"
                },
                {
                  "input": "1\n2001 Zhao 100 99 98 97\n",
                  "expectedOutput": "2001 Zhao 98.50",
                  "note": "单人小数组"
                }
              ],
              "note": "计算平均分务必除以浮点常量 <code>4.0</code> 而非整型 <code>4</code>；结构体数组排序时可直接用临时变量 <code>STUDENT tmp = stu[i]; stu[i] = stu[j]; stu[j] = tmp;</code> 整条记录一步交换！"
            }
          ]
        },
        {
          "anchor": "s12-3",
          "title": "12.6～12.7 共用体（union）与枚举类型（enum）",
          "html": "\n<table class=\"tbl\">\n  <thead><tr><th>用户定义类型</th><th>内存布局与 <code>sizeof</code></th><th>核心特性与使用铁律</th></tr></thead>\n  <tbody>\n    <tr><td><code>struct</code>（结构体）</td><td>各成员独立占空间（含对齐填充），大小 ≥ 成员和</td><td>所有成员可同时保存各自的值</td></tr>\n    <tr><td><code>union</code>（共用体）</td><td>所有成员<strong>共享同一首地址</strong>；大小 = 最大成员大小（按最大基本对齐向上取整）</td><td><strong>任意时刻仅最后写入的成员有效</strong>；写入新成员会覆盖旧成员！常配合 <code>tag</code> 类型标志使用；默认初始化仅赋给第 1 个成员</td></tr>\n    <tr><td><code>enum</code>（枚举）</td><td>本质为整型常量（通常占 <code>sizeof(int)</code> = 4 B）</td><td>枚举常量默认从 <code>0, 1, 2...</code> 递增；若某项赋值 <code>MON=1</code>，后续逐项加 1。<strong>枚举常量绝不是字符串，不可赋新值！</strong></td></tr>\n  </tbody>\n</table>",
          "examples": [
            {
              "id": "cex-12-8",
              "label": "例 12.8",
              "title": "实测共用体 union 的字节大小与成员覆盖特性，并与枚举配合使用",
              "desc": "对比同名 union SampleU 与 struct SampleS 的 sizeof 大小，并利用 enum 标记共用体当前存放的整型或字符类型。",
              "code": "#include <stdio.h>\n\nenum DataKind { KIND_INT = 1, KIND_CHAR };\n\nunion SampleU {\n    short i;\n    char ch;\n    float f;\n};\n\nstruct SampleS {\n    short i;\n    char ch;\n    float f;\n};\n\nint main(void) {\n    union SampleU u;\n    enum DataKind kind;\n    printf(\"sizeof(union)=%d, sizeof(struct)=%d\\n\",\n           (int)sizeof(union SampleU), (int)sizeof(struct SampleS));\n    u.i = 65;\n    kind = KIND_INT;\n    printf(\"kind=%d, i=%d\\n\", kind, u.i);\n    u.ch = 'Z';\n    kind = KIND_CHAR;\n    printf(\"kind=%d, ch=%c\\n\", kind, u.ch);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n\nenum DataKind { KIND_INT = 1, KIND_CHAR };\nunion SampleU { short i; char ch; float f; };\nstruct SampleS { short i; char ch; float f; };\n\nint main(void) {\n    // 输出 union 与 struct 的 sizeof，并分别给 u.i=65 与 u.ch='Z' 赋值打印\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "",
                  "expectedOutput": "sizeof(union)=4, sizeof(struct)=8\nkind=1, i=65\nkind=2, ch=Z",
                  "note": "union取最大成员4B，struct对齐后8B"
                }
              ],
              "note": "共用体最大的坑：向 <code>u.f</code> 赋值后立刻读取 <code>u.i</code> 得到的是浮点数 IEEE-754 二进制位解释成的乱码整数，<strong>绝不会自动做类型转换</strong>！"
            }
          ]
        },
        {
          "anchor": "s12-4",
          "title": "12.8 动态数据结构——单向链表（建表、有序插入、按值删除、释放）",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>自引用结构体节点</strong>：<code>struct link { int data; struct link *next; };</code> — 成员必须是<strong>指向自身类型的指针</strong>（绝不能直接包含 <code>struct link next;</code>，否则结构体大小无穷大无法编译）。</li>\n  <li><strong>指针操作黄金铁律（顺序绝不能反！）</strong>：\n    <br>① <strong>中间插入新节点 <code>p</code>（插在 <code>pr</code> 与 <code>pt</code> 之间）</strong>：必须<strong>先连后继</strong> <code>p-&gt;next = pt;</code>，<strong>再断前驱</strong> <code>pr-&gt;next = p;</code>（写反会丢失 <code>pt</code> 之后的整条链！）。\n    <br>② <strong>删除节点 <code>p</code>（前驱为 <code>pr</code>）</strong>：若删头节点则 <code>head = p-&gt;next;</code>，否则 <code>pr-&gt;next = p-&gt;next;</code>；断链后立刻 <code>free(p);</code> 防内存泄漏。\n    <br>③ <strong>销毁整张链表</strong>：循环中必须先 <code>pr = p-&gt;next;</code> 保存后继地址，再 <code>free(p); p = pr;</code>（先 <code>free</code> 再读 <code>p-&gt;next</code> 是严重野指针错误！）。\n  </li>\n</ul>\n<div class=\"expl-fig\">\n  <svg viewBox=\"0 0 640 160\" width=\"620\" height=\"155\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"16\" y=\"20\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1e3a8a\">单向链表：删除节点 p（pr-&gt;next = p-&gt;next; free(p);）与 插入节点 q（① q-&gt;next = pt; ② pr-&gt;next = q;）</text>\n    <rect x=\"16\" y=\"42\" width=\"56\" height=\"30\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#2563eb\"/><text x=\"44\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">head</text>\n    <line x1=\"72\" y1=\"57\" x2=\"104\" y2=\"57\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polygon points=\"103,52 112,57 103,62\" fill=\"#2563eb\"/>\n\n    <rect x=\"114\" y=\"38\" width=\"52\" height=\"38\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"140\" y=\"62\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1e3a8a\">10</text>\n    <rect x=\"166\" y=\"38\" width=\"32\" height=\"38\" fill=\"#ffffff\" stroke=\"#2563eb\"/><text x=\"182\" y=\"61\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#2563eb\">next</text>\n    <text x=\"156\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1d4ed8\">pr (前驱)</text>\n\n    <line x1=\"198\" y1=\"57\" x2=\"246\" y2=\"57\" stroke=\"#94a3b8\" stroke-width=\"1.6\" stroke-dasharray=\"4,2\"/>\n    <rect x=\"248\" y=\"38\" width=\"52\" height=\"38\" fill=\"#fee2e2\" stroke=\"#dc2626\"/><text x=\"274\" y=\"62\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#991b1b\">20</text>\n    <rect x=\"300\" y=\"38\" width=\"32\" height=\"38\" fill=\"#ffffff\" stroke=\"#dc2626\"/><text x=\"316\" y=\"61\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#dc2626\">next</text>\n    <text x=\"290\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#dc2626\">p (待删并free)</text>\n    <path d=\"M 182 38 Q 290 10 388 38\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <polygon points=\"383,33 391,39 382,42\" fill=\"#dc2626\"/>\n\n    <line x1=\"332\" y1=\"57\" x2=\"380\" y2=\"57\" stroke=\"#94a3b8\" stroke-width=\"1.6\" stroke-dasharray=\"4,2\"/>\n    <rect x=\"382\" y=\"38\" width=\"52\" height=\"38\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"408\" y=\"62\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#166534\">30</text>\n    <rect x=\"434\" y=\"38\" width=\"32\" height=\"38\" fill=\"#ffffff\" stroke=\"#16a34a\"/><text x=\"450\" y=\"61\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#16a34a\">next</text>\n    <text x=\"424\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#166534\">pt (后继)</text>\n\n    <line x1=\"466\" y1=\"57\" x2=\"512\" y2=\"57\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polygon points=\"511,52 520,57 511,62\" fill=\"#2563eb\"/>\n    <rect x=\"522\" y=\"42\" width=\"60\" height=\"30\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#64748b\"/><text x=\"552\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#475569\">NULL</text>\n\n    <rect x=\"16\" y=\"108\" width=\"608\" height=\"38\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n    <text x=\"320\" y=\"131\" text-anchor=\"middle\" font-size=\"11.8\" fill=\"#334155\">链表题必查四大边界：① 空表 (head==NULL)  ② 操作表头 (须返回新 head)  ③ 中间节点 (维护 pr/p 双指针)  ④ 表尾节点 (next=NULL)</text>\n  </svg>\n</div>",
          "examples": [
            {
              "id": "cex-12-link",
              "label": "例 12.8-链表",
              "title": "单向链表全套实战：尾插建表、升序插入、按值删除与整表释放",
              "desc": "先输入初始有序数据个数 n 及 n 个递增整数尾插建表；再输入一个待有序插入的值 ins 和一个待删除的值 del，依次执行有序插入、删除并输出最终链表（空表输出 EMPTY）。",
              "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct link {\n    int data;\n    struct link *next;\n};\n\nstruct link *AppendNode(struct link *head, int val) {\n    struct link *p = (struct link *)malloc(sizeof(struct link));\n    if (p == NULL) exit(1);\n    p->data = val;\n    p->next = NULL;\n    if (head == NULL) return p;\n    struct link *pr = head;\n    while (pr->next != NULL) pr = pr->next;\n    pr->next = p;\n    return head;\n}\n\nstruct link *InsertNode(struct link *head, int val) {\n    struct link *p = (struct link *)malloc(sizeof(struct link));\n    if (p == NULL) exit(1);\n    p->data = val;\n    p->next = NULL;\n    if (head == NULL || val < head->data) {\n        p->next = head;\n        return p;\n    }\n    struct link *pr = head, *pt = head->next;\n    while (pt != NULL && pt->data < val) {\n        pr = pt;\n        pt = pt->next;\n    }\n    p->next = pt;\n    pr->next = p;\n    return head;\n}\n\nstruct link *DeleteNode(struct link *head, int val) {\n    if (head == NULL) return NULL;\n    struct link *p = head, *pr = NULL;\n    while (p != NULL && p->data != val) {\n        pr = p;\n        p = p->next;\n    }\n    if (p == NULL) return head;\n    if (pr == NULL) head = p->next;\n    else pr->next = p->next;\n    free(p);\n    return head;\n}\n\nvoid DisplayLink(const struct link *head) {\n    if (head == NULL) {\n        printf(\"EMPTY\\n\");\n        return;\n    }\n    const struct link *p = head;\n    int first = 1;\n    while (p != NULL) {\n        printf(\"%s%d\", first ? \"\" : \" \", p->data);\n        first = 0;\n        p = p->next;\n    }\n    printf(\"\\n\");\n}\n\nvoid DeleteMemory(struct link *head) {\n    struct link *p = head, *pr = NULL;\n    while (p != NULL) {\n        pr = p->next;\n        free(p);\n        p = pr;\n    }\n}\n\nint main(void) {\n    int n, x, ins, del;\n    struct link *head = NULL;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        head = AppendNode(head, x);\n    }\n    scanf(\"%d %d\", &ins, &del);\n    head = InsertNode(head, ins);\n    head = DeleteNode(head, del);\n    DisplayLink(head);\n    DeleteMemory(head);\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct link { int data; struct link *next; };\n\n// 实现 AppendNode, InsertNode(升序), DeleteNode(按值), DisplayLink, DeleteMemory\nint main(void) {\n    int n, x, ins, del;\n    struct link *head = NULL;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    // 读入 n 个数尾插建表，再读入 ins 和 del，先有序插入再删除，输出链表并释放内存\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "3\n10 20 30\n15 20\n",
                  "expectedOutput": "10 15 30",
                  "note": "中间插入+中间删除"
                },
                {
                  "input": "3\n10 20 30\n5 5\n",
                  "expectedOutput": "10 20 30",
                  "note": "表头插入+删除表头"
                },
                {
                  "input": "1\n10\n20 99\n",
                  "expectedOutput": "10 20",
                  "note": "表尾插入+删除不存在元素"
                },
                {
                  "input": "0\n42 42\n",
                  "expectedOutput": "EMPTY",
                  "note": "空表插入后删除变空表"
                }
              ],
              "note": "哈工大机试真题极爱考链表增删改查！只要涉及<strong>可能修改头指针 <code>head</code></strong> 的函数（插入表头、删除表头、空表建表），务必让函数返回 <code>struct link *</code> 并由主调写 <code>head = InsertNode(head, ...);</code>（或者传二级指针 <code>struct link **pHead</code>）。"
            }
          ]
        },
        {
          "anchor": "s12-5",
          "title": "12.9 栈、循环队列、二叉树、图与线性结构选型（表 12-3）",
          "html": "\n<table class=\"tbl\">\n  <thead><tr><th>数据结构</th><th>逻辑特点</th><th>核心实现要点（机试高频）</th></tr></thead>\n  <tbody>\n    <tr><td><strong>栈（Stack）</strong></td><td>后进先出 <strong>LIFO</strong></td><td>仅在栈顶 <code>top</code> 压栈/弹栈；初始化 <code>top = -1</code>，空栈 <code>top == -1</code>；典型题：括号匹配、逆波兰求值、递归转迭代</td></tr>\n    <tr><td><strong>循环队列（Queue）</strong></td><td>先进先出 <strong>FIFO</strong></td><td><code>rear = (rear+1) % MAX</code> 入队，<code>front = (front+1) % MAX</code> 出队；队空 <code>front == rear</code>，队满 <code>(rear+1)%MAX == front</code>（牺牲 1 格防假满）</td></tr>\n    <tr><td><strong>二叉树（Binary Tree）</strong></td><td>每节点最多 2 子树</td><td><code>struct node { int data; struct node *lchild, *rchild; };</code>；先/中/后序递归遍历，层序用队列</td></tr>\n    <tr><td><strong>图（Graph）</strong></td><td>多对多网状关系</td><td>稠密图用邻接矩阵 <code>O(V²)</code>，稀疏图用邻接表 <code>O(V+E)</code>；遍历用 DFS（栈/递归）和 BFS（队列）</td></tr>\n  </tbody>\n</table>\n<p style=\"margin:10px 0 4px 0;font-weight:700;color:var(--navy);\">教材表 12-3：定长数组 vs 动态数组 vs 动态链表选型对比</p>\n<table class=\"tbl\">\n  <thead><tr><th>比较维度</th><th>定长数组</th><th>动态数组（malloc/calloc）</th><th>动态链表（struct link）</th></tr></thead>\n  <tbody>\n    <tr><td>存储方式</td><td>栈/静态区连续空间</td><td>堆区连续空间</td><td>堆区离散节点（靠指针串联）</td></tr>\n    <tr><td>随机访问第 i 项</td><td><strong>O(1)</strong> 直接下标</td><td><strong>O(1)</strong> 直接下标</td><td>O(n) 须从头遍历</td></tr>\n    <tr><td>中间插入 / 删除</td><td>O(n) 需搬移大量元素</td><td>O(n) 需搬移大量元素</td><td><strong>O(1)</strong>（找到位置后仅改 2 个指针）</td></tr>\n    <tr><td>容量灵活性</td><td>编译期写死，易溢出或浪费</td><td>运行期定长，扩容须 <code>realloc</code></td><td><strong>随时按需动态增删节点</strong></td></tr>\n  </tbody>\n</table>",
          "examples": [
            {
              "id": "cex-12-9",
              "label": "例 12.9",
              "title": "用结构体顺序栈计算逆波兰（后缀）表达式的值",
              "desc": "输入 token 个数 n，随后输入 n 个用空格分隔的整数或四则运算符（+ - * /），利用顺序栈计算后缀表达式的整型结果并输出。",
              "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct {\n    int data[100];\n    int top;\n} STACK;\n\nvoid Push(STACK *s, int val) {\n    s->data[++(s->top)] = val;\n}\n\nint Pop(STACK *s) {\n    return s->data[(s->top)--];\n}\n\nint main(void) {\n    int n;\n    char tok[32];\n    STACK st;\n    st.top = -1;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%31s\", tok);\n        if (strlen(tok) == 1 && (tok[0] == '+' || tok[0] == '-' || tok[0] == '*' || tok[0] == '/')) {\n            int b = Pop(&st); /* 注意：先弹出的是右操作数 b！ */\n            int a = Pop(&st); /* 后弹出的是左操作数 a！ */\n            if (tok[0] == '+') Push(&st, a + b);\n            else if (tok[0] == '-') Push(&st, a - b);\n            else if (tok[0] == '*') Push(&st, a * b);\n            else Push(&st, a / b);\n        } else {\n            Push(&st, atoi(tok));\n        }\n    }\n    printf(\"%d\\n\", Pop(&st));\n    return 0;\n}\n",
              "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct { int data[100]; int top; } STACK;\n\nint main(void) {\n    int n; char tok[32];\n    STACK st; st.top = -1;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    // 遇数字压栈，遇 + - * / 先弹右操作数 b 再弹左操作数 a，计算后压栈，最后输出栈顶\n    return 0;\n}\n",
              "testCases": [
                {
                  "input": "5\n3 4 + 2 *\n",
                  "expectedOutput": "14",
                  "note": "(3+4)*2 = 14"
                },
                {
                  "input": "13\n10 6 9 3 + -11 * / * 17 + 5 +\n",
                  "expectedOutput": "22",
                  "note": "含负数 token，需判断 strlen==1 区分负号与减号"
                },
                {
                  "input": "5\n15 5 / 2 -\n",
                  "expectedOutput": "1",
                  "note": "减法与除法左右操作数顺序校验"
                }
              ],
              "note": "逆波兰求值两大必考细节：① 减法和除法<strong>先弹出的是右操作数 <code>b</code>，后弹出的是左操作数 <code>a</code></strong>，顺序写反必错；② 判断运算符务必检查 <code>strlen(tok) == 1</code>，否则负数 <code>-11</code> 会被误判成减号 <code>'-'</code>！"
            }
          ]
        },
        {
          "anchor": "s12-err",
          "title": "第 12 章 常见错误与机试避坑小结",
          "html": "\n<table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>出错原因</th><th>正确写法</th></tr></thead>\n  <tbody>\n    <tr><td><code>struct node { int x; }</code> 漏分号</td><td>结构体定义末尾必须有分号 <code>;</code></td><td><code>struct node { int x; };</code></td></tr>\n    <tr><td><code>if (stu1 == stu2)</code></td><td>结构体不能整体用 <code>==</code> 比较</td><td>逐个成员比较（字符串用 <code>strcmp</code>）</td></tr>\n    <tr><td><code>*p.year</code></td><td><code>.</code> 优先级高于 <code>*</code>，等价 <code>*(p.year)</code> 报错</td><td><code>(*p).year</code> 或直接 <code>p-&gt;year</code></td></tr>\n    <tr><td><code>stu.name = \"Tom\";</code></td><td>字符数组名不可直接赋字符串</td><td><code>strcpy(stu.name, \"Tom\");</code></td></tr>\n    <tr><td>链表插入先 <code>pr-&gt;next = p;</code> 再 <code>p-&gt;next = pt;</code></td><td>若未提前保存 <code>pt</code>，直接断链导致后半段丢失</td><td>先 <code>p-&gt;next = pr-&gt;next;</code> 再 <code>pr-&gt;next = p;</code></td></tr>\n    <tr><td>释放链表写 <code>free(p); p = p-&gt;next;</code></td><td>释放后访问 <code>p-&gt;next</code> 属野指针未定义行为</td><td>先 <code>pr = p-&gt;next;</code>，再 <code>free(p); p = pr;</code></td></tr>\n  </tbody>\n</table>",
          "examples": []
        }
      ]
    }
  ]
};
