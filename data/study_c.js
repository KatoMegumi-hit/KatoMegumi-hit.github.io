/* 苏小红《C语言程序设计（第4版）》第 2～12 章基础学习精讲数据（全部例题 GCC 实测通过） */
window.STUDY_C_BOOK = {
  "title": "C 语言程序设计（第 2～12 章精讲）",
  "subtitle": "对照苏小红《C语言程序设计（第4版）》提炼每章核心速查表、避坑注意事项与带编号教材例题（支持点击一键去编写运行 + 章末直达课后题）",
  "chapters": [
    {
      "chNum": 2,
      "id": "c_ch2",
      "title": "第 2 章 基本数据类型",
      "subtitle": "常量与变量 · 基本数据类型 · sizeof · 赋值运算",
      "exChapterId": "c_ch2",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>标识符命名规则</strong>：只能由字母、数字、下划线组成，且<strong>不能以数字开头</strong>；严格区分大小写（<code>Sum</code> 与 <code>sum</code> 不同）；不能与 C 关键字（<code>int/if/return</code> 等）重名。</li>\n  <li><strong><code>sizeof</code> 是运算符而非函数</strong>：用于计算类型或变量占用的字节数（如 <code>sizeof(int)</code>），编译期即可求值，提高跨平台可移植性。</li>\n  <li><strong>赋值运算符 <code>=</code> 右结合</strong>：左侧必须是可修改的左值变量（<code>a + b = c</code> 非法，<code>x = x + 1</code> 合法）；定义变量时<strong>不能连续赋初值</strong>（<code>int a = b = 1;</code> 错，应写 <code>int a = 1, b = 1;</code>）。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>数据类型</th><th>常见字节数(32/64位)</th><th>printf / scanf 格式符</th><th>有效数字 / 常用范围</th></tr></thead>\n  <tbody>\n    <tr><td><code>char</code></td><td>1 B</td><td><code>%c</code></td><td>-128 ～ 127（存 ASCII 码）</td></tr>\n    <tr><td><code>short</code></td><td>2 B</td><td><code>%hd</code></td><td>-32768 ～ 32767</td></tr>\n    <tr><td><code>int</code></td><td>4 B</td><td><code>%d</code></td><td>约 ±2.1×10<sup>9</sup></td></tr>\n    <tr><td><code>long long</code></td><td>8 B</td><td><code>%lld</code></td><td>约 ±9.2×10<sup>18</sup>（防阶乘/大数溢出）</td></tr>\n    <tr><td><code>float</code></td><td>4 B</td><td><code>%f</code> / <code>%f</code></td><td>约 <strong>6～7 位</strong>有效数字</td></tr>\n    <tr><td><code>double</code></td><td>8 B</td><td><code>%f</code> / <code>%lf</code></td><td>约 <strong>15～16 位</strong>有效数字（机试首选）</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>错因与正确做法</th><th>类型</th></tr></thead>\n  <tbody>\n    <tr><td><code>int x = y = 2.5;</code></td><td>定义时不可连续赋值且 2.5 为小数，应写 <code>double x = 2.5, y = 2.5;</code></td><td>编译/精度错</td></tr>\n    <tr><td><code>printf(\"%d\", 2.5);</code></td><td>格式符与实参类型不匹配，实型必须用 <code>%f</code> / <code>%.2f</code></td><td>运行时错</td></tr>\n    <tr><td>大实数赋给 <code>float</code></td><td><code>float</code> 仅保证约 7 位有效数字，会发生精度截断；机试实数统一优先用 <code>double</code></td><td>精度损失</td></tr>\n    <tr><td>变量未初始化即参与累加</td><td>局部变量默认值为随机垃圾值，累加/计数变量务必显式初始化为 <code>0</code> 或 <code>1</code></td><td>运行时错</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-2-1b",
          "label": "例 2.1b",
          "title": "定义整型、实型和字符型变量并输出",
          "desc": "演示基本变量的声明、初始化以及 %d、%f、%c 格式化输出。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 1;\n    float b = 2.5f;\n    char c = 'A';\n    printf(\"a = %d\\n\", a);\n    printf(\"b = %.1f\\n\", b);\n    printf(\"c = %c\\n\", c);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 定义 int a = 1, float b = 2.5f, char c = 'A' 并分行输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "a = 1\nb = 2.5\nc = A",
              "note": "直接运行输出"
            }
          ],
          "note": "注意字符常量用单引号 <code>'A'</code>，输出时格式符与变量类型必须严格一一对应。"
        },
        {
          "id": "cex-2-2",
          "label": "例 2.2",
          "title": "用 sizeof 计算各基本数据类型占用的字节数",
          "desc": "验证当前编译器环境下 char、short、int、float、double 所占内存大小。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"char: %d\\n\", (int)sizeof(char));\n    printf(\"short: %d\\n\", (int)sizeof(short));\n    printf(\"int: %d\\n\", (int)sizeof(int));\n    printf(\"float: %d\\n\", (int)sizeof(float));\n    printf(\"double: %d\\n\", (int)sizeof(double));\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 用 sizeof 输出 char/short/int/float/double 字节数\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "char: 1\nshort: 2\nint: 4\nfloat: 4\ndouble: 8",
              "note": "标准32/64位结果"
            }
          ],
          "note": "<code>sizeof</code> 返回 <code>size_t</code> 无符号整型，可用 <code>(int)sizeof(...)</code> 配 <code>%d</code> 兼容新旧编译器。"
        },
        {
          "id": "cex-2-3",
          "label": "例 2.3",
          "title": "单精度 float 与双精度 double 有效位数对比",
          "desc": "将 1234567890 分别存入 float 与 double，观察 float 的精度截断现象。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    float a = 1234567890.0f;\n    double b = 1234567890.0;\n    printf(\"%.2f\\n\", a);\n    printf(\"%.2f\\n\", b);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 定义 float a 和 double b 均赋 1234567890.0，以 %.2f 输出对比\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "1234567936.00\n1234567890.00",
              "note": "float后几位出现舍入误差"
            }
          ],
          "note": "<code>float</code> 仅有约 7 位有效数字，超出部分会产生误差；机试编程凡涉及小数计算强烈建议一律用 <code>double</code>。"
        }
      ]
    },
    {
      "chNum": 3,
      "id": "c_ch3",
      "title": "第 3 章 基本算术运算",
      "subtitle": "算术与复合赋值 · ++/-- · 宏与const常量 · 类型转换 · 数学库函数",
      "exChapterId": "c_ch3",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>整数除法与求余</strong>：两整数相除直接截断小数（<code>5 / 2 == 2</code>，<code>4 / 3 == 1</code>）；求余 <code>%</code> <strong>只允许整型操作数</strong>，余数符号与<strong>被除数</strong>一致（<code>-7 % 3 == -1</code>）。</li>\n  <li><strong>前缀/后缀自增</strong>：<code>m = ++n</code> 先加 1 再取值；<code>m = n++</code> 先取值再加 1；<code>++</code> 只能作用于变量，不能写 <code>(a+b)++</code>。</li>\n  <li><strong>宏常量 vs <code>const</code> 常量</strong>：<code>#define PI 3.14159</code> 末尾<strong>不加分号</strong>、无类型检查，仅做“傻瓜式”纯文本替换；<code>const double PI = 3.14159;</code> 有类型检查、更安全。</li>\n  <li><strong>类型转换</strong>：自动提升方向 <code>char/short → int → unsigned → long → double</code>；强制转换 <code>(double)m / 2</code> 只产生临时转换值，<strong>不改变变量 <code>m</code> 本身的类型和值</strong>。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常用数学函数（<code>#include &lt;math.h&gt;</code>）</th><th>功能</th><th>参数与注意点</th></tr></thead>\n  <tbody>\n    <tr><td><code>sqrt(x)</code></td><td>求平方根 √x</td><td><code>x &gt;= 0</code>，返回 <code>double</code></td></tr>\n    <tr><td><code>pow(x, y)</code></td><td>求幂 x<sup>y</sup></td><td>C 语言没有 <code>^</code> 幂运算符（<code>^</code> 是按位异或！）</td></tr>\n    <tr><td><code>fabs(x)</code> / <code>abs(n)</code></td><td>实数 / 整数绝对值</td><td><code>abs</code> 在 <code>&lt;stdlib.h&gt;</code>，<code>fabs</code> 在 <code>&lt;math.h&gt;</code></td></tr>\n    <tr><td><code>sin(x), cos(x)</code></td><td>正弦、余弦</td><td>参数 <code>x</code> 为<strong>弧度</strong>（角度转弧度：<code>deg * PI / 180</code>）</td></tr>\n    <tr><td><code>exp(x), log(x), log10(x)</code></td><td>e<sup>x</sup>、ln x、lg x</td><td>注意 <code>log(x)</code> 是自然对数 ln</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>正确写法 / 解释</th></tr></thead>\n  <tbody>\n    <tr><td><code>#define PI 3.14159;</code></td><td>宏定义不是语句，<strong>不能加分号</strong>，也不要在宏名后写 <code>=</code></td></tr>\n    <tr><td><code>1/2 * a * h</code> 或 <code>float(m)/2</code></td><td>写 <code>0.5 * a * h</code>；强转类型名必须加括号：<code>(float)m / 2</code></td></tr>\n    <tr><td><code>a += a -= a * a</code></td><td>复合赋值运算符<strong>右结合</strong>：先算右侧 <code>a -= a*a</code>，再做 <code>a += ...</code>；运算符中间不可加空格</td></tr>\n    <tr><td>省略乘号 <code>4ac</code> 或 <code>s(s-a)</code></td><td>C 语言乘号 <code>*</code> 不可省略，且括号只能全部用圆括号 <code>()</code></td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-3-1",
          "label": "例 3.1",
          "title": "计算三位整数的百位、十位、个位数字之和",
          "desc": "利用整除 / 与求余 % 进行数位拆分的经典模板。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int x, b2, b1, b0;\n    if (scanf(\"%d\", &x) != 1) return 0;\n    b2 = x / 100;\n    b1 = (x / 10) % 10;\n    b0 = x % 10;\n    printf(\"%d\\n\", b2 + b1 + b0);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x;\n    scanf(\"%d\", &x);\n    // 分离百位、十位、个位并输出之和\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "153\n",
              "expectedOutput": "9",
              "note": "教材示例153 -> 1+5+3=9"
            },
            {
              "input": "999\n",
              "expectedOutput": "27",
              "note": "最大三位数"
            },
            {
              "input": "405\n",
              "expectedOutput": "9",
              "note": "十位为0"
            }
          ],
          "note": "分离十位有两种等价写法：<code>(x / 10) % 10</code> 或 <code>(x % 100) / 10</code>，推荐前者，便于推广到任意多位整数。"
        },
        {
          "id": "cex-3-4",
          "label": "例 3.4",
          "title": "使用宏常量 #define PI 计算圆周长与面积",
          "desc": "演示宏定义用法，输入半径 r，输出周长与面积（保留 2 位小数）。",
          "code": "#include <stdio.h>\n#define PI 3.14159\n\nint main(void) {\n    double r;\n    if (scanf(\"%lf\", &r) != 1) return 0;\n    printf(\"circum = %.2f\\n\", 2 * PI * r);\n    printf(\"area = %.2f\\n\", PI * r * r);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#define PI 3.14159\n\nint main(void) {\n    double r;\n    scanf(\"%lf\", &r);\n    // 输出 circum 和 area\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5.3\n",
              "expectedOutput": "circum = 33.30\narea = 88.25",
              "note": "教材示例r=5.3"
            },
            {
              "input": "1\n",
              "expectedOutput": "circum = 6.28\narea = 3.14",
              "note": "单位圆"
            },
            {
              "input": "10\n",
              "expectedOutput": "circum = 62.83\narea = 314.16",
              "note": "r=10"
            }
          ],
          "note": "宏替换在编译预处理阶段完成，宏名习惯全大写以区别普通变量。"
        },
        {
          "id": "cex-3-7",
          "label": "例 3.7",
          "title": "强制类型转换运算符与整数除法对比",
          "desc": "对比 m/2、(float)(m/2)、(float)m/2 三者结果，验证强转不改变原变量 m。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int m = 5;\n    printf(\"m/2 = %d\\n\", m / 2);\n    printf(\"(float)(m/2) = %.2f\\n\", (float)(m / 2));\n    printf(\"(float)m/2 = %.2f\\n\", (float)m / 2);\n    printf(\"m = %d\\n\", m);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int m = 5;\n    // 依次输出 m/2, (float)(m/2), (float)m/2, m\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "m/2 = 2\n(float)(m/2) = 2.00\n(float)m/2 = 2.50\nm = 5",
              "note": "教材例3.7输出"
            }
          ],
          "note": "<code>(float)(m / 2)</code> 先做整数除法丢掉了 0.5 再转浮点，依然是 2.00；只有先转操作数 <code>(float)m / 2</code> 才执行浮点除法！"
        },
        {
          "id": "cex-3-8",
          "label": "例 3.8",
          "title": "用海伦公式与 sqrt() 计算三角形面积",
          "desc": "输入能构成三角形的三边 a, b, c，利用 <math.h> 中 sqrt() 求面积。",
          "code": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c, s, area;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    s = (a + b + c) / 2.0;\n    area = sqrt(s * (s - a) * (s - b) * (s - c));\n    printf(\"%.2f\\n\", area);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 计算半周长 s 与海伦面积并 %.2f 输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 4 5\n",
              "expectedOutput": "6.00",
              "note": "直角三角形"
            },
            {
              "input": "6 8 10\n",
              "expectedOutput": "24.00",
              "note": "放大2倍"
            },
            {
              "input": "5 5 6\n",
              "expectedOutput": "12.00",
              "note": "等腰三角形"
            }
          ],
          "note": "注意计算半周长写 <code>/ 2.0</code>，且括号之间每个乘号 <code>*</code> 都不可省略。"
        }
      ]
    },
    {
      "chNum": 4,
      "id": "c_ch4",
      "title": "第 4 章 键盘输入和屏幕输出",
      "subtitle": "转义字符 · getchar/putchar · printf/scanf 格式化 · %c 缓冲区陷阱",
      "exChapterId": "c_ch4",
      "sections": [
        {
          "title": "核心知识点与速查表（对应教材表 4-1 ～ 表 4-5）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常用转义字符</th><th>含义</th><th>常用格式说明符 / 修饰符</th><th>作用</th></tr></thead>\n  <tbody>\n    <tr><td><code>\\n</code> / <code>\\t</code></td><td>换行 / 水平制表符</td><td><code>%d</code> / <code>%ld</code> / <code>%lld</code></td><td>十进制 <code>int</code> / <code>long</code> / <code>long long</code></td></tr>\n    <tr><td><code>\\0</code></td><td>空字符（ASCII=0，串尾标志）</td><td><code>%f</code> / <code>%lf</code></td><td>输出 <code>float/double</code>；输入 <code>double</code> 必须 <code>%lf</code></td></tr>\n    <tr><td><code>\\\\</code> / <code>\\'</code> / <code>\\\"</code></td><td>反斜杠 / 单引号 / 双引号</td><td><code>%c</code> / <code>%s</code> / <code>%p</code></td><td>单字符 / 字符串 / 内存地址</td></tr>\n    <tr><td><code>\\ddd</code> / <code>\\xhh</code></td><td>1~3位八进制 / 十六进制字符</td><td><code>%7.2f</code> / <code>%-6d</code> / <code>%02d</code></td><td>总宽7保留2位小数 / 左对齐 / 左侧补零</td></tr>\n    <tr><td><code>%%</code></td><td>在 <code>printf</code> 中输出一个 <code>%</code></td><td><code>%*d</code>（仅 <code>scanf</code>）</td><td><code>*</code> 表示读入并<strong>丢弃</strong>该数据项</td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong><code>getchar()</code> 与 <code>putchar(c)</code></strong>：<code>getchar()</code> 无参数，返回值是读到的字符（或 <code>EOF</code>），切勿写成 <code>getchar(ch);</code>！</li>\n  <li><strong><code>%c</code> 吃回车陷阱（高频必考！）</strong>：数值输入后按下的回车 <code>'\\n'</code> 会留在输入缓冲区，紧接着的 <code>scanf(\"%c\", &amp;ch)</code> 会直接读走这个回车！<strong>两大解法</strong>：① 在 <code>%c</code> 前加空格：<code>scanf(\" %c\", &amp;ch)</code>（自动跳过一切前导空白符）；② 先用一次 <code>getchar()</code> 吸走回车。</li>\n</ul>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>scanf(\"%d\", a);</code></td><td>漏了取地址符 <code>&amp;</code>（读字符串数组名除外），应写 <code>&amp;a</code></td></tr>\n    <tr><td><code>scanf(\"%d\\n\", &amp;a);</code></td><td><code>scanf</code> 格式串末尾<strong>禁止加 <code>\\n</code></strong>，否则会卡住等待下一个非空白字符</td></tr>\n    <tr><td><code>scanf(\"%5.2f\", &amp;x);</code></td><td><code>scanf</code> 可以指定域宽（如 <code>%2d</code>），但<strong>绝对不能指定小数精度</strong>，应写 <code>%f</code></td></tr>\n    <tr><td><code>scanf(\"%d,%d\", &amp;a, &amp;b);</code></td><td>格式串里的普通字符（如逗号 <code>,</code>）要求用户按原样输入；机试通常用空格分隔，直接写 <code>\"%d%d\"</code> 最稳妥</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-4-2",
          "label": "例 4.2",
          "title": "大写英文字母转小写并输出十进制 ASCII 码",
          "desc": "同时用 %c 与 %d 输出同一个字符变量。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    if (scanf(\" %c\", &ch) != 1) return 0;\n    ch = ch + 32;\n    printf(\"%c %d\\n\", ch, ch);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    // 读入大写字母，转为小写后输出字符及其 ASCII 码\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "A\n",
              "expectedOutput": "a 97",
              "note": "A -> a(97)"
            },
            {
              "input": "Z\n",
              "expectedOutput": "z 122",
              "note": "Z -> z(122)"
            },
            {
              "input": "H\n",
              "expectedOutput": "h 104",
              "note": "H -> h(104)"
            }
          ],
          "note": "大写字母 ASCII 范围 65～90，小写 97～122，两者恒差 32。"
        },
        {
          "id": "cex-4-3",
          "label": "例 4.3",
          "title": "const 常量与 %7.2f 域宽精度控制输出",
          "desc": "演示 const 定义常量 PI 及小数点也占 1 个字符宽度的域宽对齐。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r;\n    if (scanf(\"%lf\", &r) != 1) return 0;\n    printf(\"circum = %7.2f\\n\", 2 * PI * r);\n    printf(\"area = %7.2f\\n\", PI * r * r);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r;\n    scanf(\"%lf\", &r);\n    // 按 %7.2f 输出周长和面积\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5.3\n",
              "expectedOutput": "circum =   33.30\narea =   88.25",
              "note": "占7格左补2空格"
            },
            {
              "input": "10\n",
              "expectedOutput": "circum =   62.83\narea =  314.16",
              "note": "右对齐域宽7"
            },
            {
              "input": "1\n",
              "expectedOutput": "circum =    6.28\narea =    3.14",
              "note": "r=1"
            }
          ],
          "note": "<code>%7.2f</code> 中小数点也占 1 列，不足 7 列默认右侧对齐、左侧补空格（加 <code>-</code> 如 <code>%-7.2f</code> 则左对齐）。"
        },
        {
          "id": "cex-4-6",
          "label": "例 4.6",
          "title": "用 \" %c\" 解决输入整型后再读字符的缓冲回车陷阱",
          "desc": "依次输入 int、char、float 三种类型数据并正确输出。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a;\n    char b;\n    float c;\n    if (scanf(\"%d %c %f\", &a, &b, &c) != 3) return 0;\n    printf(\"%d %c %.2f\\n\", a, b, c);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a;\n    char b;\n    float c;\n    // 请正确读入跨行或空格分隔的 int、char、float 并输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "12\nA\n3.5\n",
              "expectedOutput": "12 A 3.50",
              "note": "换行分隔不吃回车"
            },
            {
              "input": "100 k 9.25\n",
              "expectedOutput": "100 k 9.25",
              "note": "空格分隔"
            },
            {
              "input": "-7 # 0.5\n",
              "expectedOutput": "-7 # 0.50",
              "note": "符号字符"
            }
          ],
          "note": "<code>%c</code> 前面加一个空格 <code>\" %c\"</code> 是机试最省心的写法，无论前一个数据后跟空格、Tab 还是换行都能自动跳过。"
        }
      ]
    },
    {
      "chNum": 5,
      "id": "c_ch5",
      "title": "第 5 章 选择控制结构",
      "subtitle": "关系/逻辑/位运算 · 短路特性 · if-else · 条件运算符 · switch",
      "exChapterId": "c_ch5",
      "sections": [
        {
          "title": "核心知识点与速查表（对应教材表 5-1 ～ 表 5-6）",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>C 语言真假值</strong>：<code>0</code> 为假，<strong>所有非零值</strong>为真；关系/逻辑表达式求值结果只能是 <code>1</code>（真）或 <code>0</code>（假）。</li>\n  <li><strong>短路特性（必考）</strong>：<code>A &amp;&amp; B</code> 若 <code>A</code> 为假则不计算 <code>B</code>；<code>A || B</code> 若 <code>A</code> 为真则不计算 <code>B</code>（可用来保护 <code>x != 0 &amp;&amp; 10/x &gt; 1</code>，但也注意 <code>B</code> 中的 <code>++</code> 可能不执行！）。</li>\n  <li><strong><code>else</code> 配对规则</strong>：<code>else</code> 总是与<strong>上面最近且尚未配对的 <code>if</code></strong> 配对，与缩进无关，嵌套时建议一律加花括号 <code>{}</code>。</li>\n  <li><strong><code>switch</code> 规则</strong>：表达式必须是<strong>整型或字符型</strong>；<code>case</code> 后必须是常量表达式（不能写区间或变量）；每个分支结束按需加 <code>break</code> 防穿透。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>优先级（高→低）</th><th>运算符</th><th>结合性</th><th>高频考点</th></tr></thead>\n  <tbody>\n    <tr><td>1（最高）</td><td><code>!</code> <code>~</code> <code>++</code> <code>--</code> <code>(类型)</code></td><td>右结合</td><td>逻辑非 <code>!</code>、按位取反 <code>~</code></td></tr>\n    <tr><td>2</td><td><code>*</code> <code>/</code> <code>%</code> → <code>+</code> <code>-</code></td><td>左结合</td><td>算术高于移位和关系</td></tr>\n    <tr><td>3</td><td><code>&lt;&lt;</code> <code>&gt;&gt;</code></td><td>左结合</td><td>左移 1 位≈×2，右移 1 位≈÷2（移出位丢弃）</td></tr>\n    <tr><td>4</td><td><code>&lt; &lt;= &gt; &gt;=</code> → <code>== !=</code></td><td>左结合</td><td>不能连写 <code>a &lt; b &lt; c</code>，必须 <code>a&lt;b &amp;&amp; b&lt;c</code></td></tr>\n    <tr><td>5</td><td><code>&amp;</code> → <code>^</code> → <code>|</code></td><td>左结合</td><td>按位与/异或/或优先级<strong>低于 <code>==</code></strong>，位运算务必加括号！</td></tr>\n    <tr><td>6</td><td><code>&amp;&amp;</code> → <code>||</code></td><td>左结合</td><td><code>&amp;&amp;</code> 优先级高于 <code>||</code></td></tr>\n    <tr><td>7</td><td><code>?:</code> → <code>= += -=</code></td><td>右结合</td><td>条件运算符、赋值运算符均右结合</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>if (a == b); { ... }</code></td><td><code>if (...)</code> 后多了分号，条件失效，后面语句恒执行</td></tr>\n    <tr><td><code>if (x = 0)</code></td><td>把判等 <code>==</code> 写成赋值 <code>=</code>；判断相等务必双等号</td></tr>\n    <tr><td><code>if (x == 0.0)</code>（浮点数判等）</td><td>浮点有舍入误差，应判断 <code>fabs(x) &lt;= 1e-6</code>（两数判等 <code>fabs(a-b) &lt;= 1e-6</code>）</td></tr>\n    <tr><td><code>case 90..100:</code> / <code>case x&gt;60:</code></td><td><code>case</code> 后只能是单个整型/字符常量，可用 <code>score / 10</code> 映射成 <code>case 10: case 9:</code></td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-5-3",
          "label": "例 5.3",
          "title": "使用条件运算符 ?: 求两个整数的最大值",
          "desc": "对比例 5.2 双分支 if-else，用三目条件运算符一行求两数较大值。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b, max;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    max = a > b ? a : b;\n    printf(\"max = %d\\n\", max);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b, max;\n    scanf(\"%d %d\", &a, &b);\n    // 用条件运算符求 max 并输出 max = ...\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "12 28\n",
              "expectedOutput": "max = 28",
              "note": "常规"
            },
            {
              "input": "-5 -9\n",
              "expectedOutput": "max = -5",
              "note": "负数"
            },
            {
              "input": "7 7\n",
              "expectedOutput": "max = 7",
              "note": "相等"
            }
          ],
          "note": "等价于例 5.2 的 <code>if (a &gt; b) max = a; else max = b;</code>，简洁明了。"
        },
        {
          "id": "cex-5-4",
          "label": "例 5.4",
          "title": "多分支求解一元二次方程的根（含复根与浮点判零）",
          "desc": "用 EPS=1e-6 判断 a==0 与判别式 Δ==0，分 4 种情况输出方程解。",
          "code": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-6\n\nint main(void) {\n    double a, b, c, disc, p, q;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    if (fabs(a) <= EPS) {\n        printf(\"Not quadratic\\n\");\n    } else {\n        disc = b * b - 4 * a * c;\n        p = -b / (2 * a);\n        q = sqrt(fabs(disc)) / (2 * a);\n        if (fabs(disc) <= EPS) {\n            printf(\"x1=x2=%.2f\\n\", p);\n        } else if (disc > EPS) {\n            printf(\"x1=%.2f,x2=%.2f\\n\", p + q, p - q);\n        } else {\n            printf(\"x1=%.2f+%.2fi,x2=%.2f-%.2fi\\n\", p, fabs(q), p, fabs(q));\n        }\n    }\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-6\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 分 a=0, disc=0, disc>0, disc<0 四种情况输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "0 2 3\n",
              "expectedOutput": "Not quadratic",
              "note": "非二次方程"
            },
            {
              "input": "1 2 1\n",
              "expectedOutput": "x1=x2=-1.00",
              "note": "等实根"
            },
            {
              "input": "1 2 5\n",
              "expectedOutput": "x1=-1.00+2.00i,x2=-1.00-2.00i",
              "note": "共轭复根"
            }
          ],
          "note": "重点掌握浮点数与 0 比较的规范写法 <code>fabs(x) &lt;= 1e-6</code>，切忌写 <code>disc == 0</code>。"
        },
        {
          "id": "cex-5-6",
          "label": "例 5.6",
          "title": "switch 实现浮点数四则运算计算器",
          "desc": "支持 + - * /（允许 *、x、X 作乘号），并检查除数为 0 的边界情况。",
          "code": "#include <stdio.h>\n#include <math.h>\n#define EPS 1e-6\n\nint main(void) {\n    double a, b;\n    char op;\n    if (scanf(\"%lf %c %lf\", &a, &op, &b) != 3) return 0;\n    switch (op) {\n        case '+': printf(\"%.2f\\n\", a + b); break;\n        case '-': printf(\"%.2f\\n\", a - b); break;\n        case '*': case 'x': case 'X': printf(\"%.2f\\n\", a * b); break;\n        case '/':\n            if (fabs(b) <= EPS) printf(\"Division by zero\\n\");\n            else printf(\"%.2f\\n\", a / b);\n            break;\n        default: printf(\"Unknown operator\\n\");\n    }\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b;\n    char op;\n    scanf(\"%lf %c %lf\", &a, &op, &b);\n    // 用 switch 实现四则运算\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3.5 x 2\n",
              "expectedOutput": "7.00",
              "note": "支持x作乘号"
            },
            {
              "input": "10 / 0\n",
              "expectedOutput": "Division by zero",
              "note": "除零保护"
            },
            {
              "input": "7.5 - 2.25\n",
              "expectedOutput": "5.25",
              "note": "减法"
            }
          ],
          "note": "<code>scanf(\"%lf %c %lf\")</code> 中的空格让操作数和运算符之间可以有任意个空格，多 <code>case</code> 合并支持 <code>*/x/X</code>。"
        },
        {
          "id": "cex-5-11",
          "label": "例 5.11",
          "title": "逻辑运算与按位运算对比演示",
          "desc": "对比 a && b 与 a & b、a || b 与 a | b，以及按位异或 ^ 和移位结果。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 12, b = 5; /* 12=1100b, 5=0101b */\n    printf(\"a&&b=%d, a&b=%d\\n\", a && b, a & b);\n    printf(\"a||b=%d, a|b=%d\\n\", a || b, a | b);\n    printf(\"a^b=%d, b<<1=%d, a>>2=%d\\n\", a ^ b, b << 1, a >> 2);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 12, b = 5;\n    // 对比逻辑运算与按位运算输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "a&&b=1, a&b=4\na||b=1, a|b=13\na^b=9, b<<1=10, a>>2=3",
              "note": "逻辑结果只能是0/1，位运算逐位计算"
            }
          ],
          "note": "逻辑运算把操作数整体看作真/假，结果只能是 <code>0</code> 或 <code>1</code>；按位运算对二进制每一位独立计算。"
        }
      ]
    },
    {
      "chNum": 6,
      "id": "c_ch6",
      "title": "第 6 章 循环控制结构",
      "subtitle": "for / while / do-while · 嵌套循环 · break与continue · 递推与穷举",
      "exChapterId": "c_ch6",
      "sections": [
        {
          "title": "核心知识点与速查表（对应教材表 6-1 ～ 表 6-2）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>循环语句</th><th>判断时机</th><th>最少执行次数</th><th>最适用场景</th></tr></thead>\n  <tbody>\n    <tr><td><code>for (初值; 条件; 步进)</code></td><td>先判断后执行</td><td>0 次</td><td><strong>计数控制</strong>（已知循环次数、数组遍历）</td></tr>\n    <tr><td><code>while (条件)</code></td><td>先判断后执行</td><td>0 次</td><td><strong>条件控制</strong>（哨兵值结束、精度逼近）</td></tr>\n    <tr><td><code>do { ... } while (条件);</code></td><td>先执行后判断</td><td><strong>1 次</strong></td><td>菜单交互、至少做一次的输入/级数累加（末尾<strong>必须有分号</strong>！）</td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong><code>break</code> vs <code>continue</code></strong>：两者均<strong>只对包含它们的最内层循环生效</strong>；<code>break</code> 立刻结束本层整个循环，<code>continue</code> 跳过本次剩余语句直接进入下一轮（注意在 <code>for</code> 中会先执行步进表达式，而在 <code>while</code> 中若步进语句在 <code>continue</code> 后面会造成死循环！）。</li>\n  <li><strong>两大核心算法思维</strong>：① <strong>递推（前项推后项）</strong>：如算 <code>1!+2!+...+n!</code> 用 <code>term *= i; sum += term;</code> 把 O(n²) 降为 O(n)；② <strong>穷举降维</strong>：用总和约束消去一个自由变量（如百钱买百鸡只需两层循环）。</li>\n</ul>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>后果与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>while (i &lt;= n); { i++; }</code></td><td>括号后多分号使循环体变空语句，条件为真直接<strong>死循环</strong></td></tr>\n    <tr><td><code>for (i=1, i&lt;=n, i++)</code></td><td><code>for</code> 括号内必须是<strong>两个分号</strong>，不能用逗号替代</td></tr>\n    <tr><td><code>do { ... } while (cond)</code></td><td><code>do-while</code> 末尾漏分号 → 编译错误</td></tr>\n    <tr><td>累加 <code>sum</code> / 累乘 <code>p</code> 未赋初值</td><td>累加必须初始化 <code>sum = 0</code>，累乘必须初始化 <code>p = 1</code></td></tr>\n    <tr><td>内外层嵌套循环共用变量 <code>i</code></td><td>内层修改了外层循环变量，导致循环次数错乱甚至死循环</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-6-2",
          "label": "例 6.2",
          "title": "计数控制循环计算 n!",
          "desc": "输入非负整数 n（0≤n≤20），用累乘循环计算 n!。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int i, n;\n    long long p = 1;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        p *= i;\n    }\n    printf(\"%d! = %lld\\n\", n, p);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 计算并输出 n! = ...\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n",
              "expectedOutput": "5! = 120",
              "note": "5!=120"
            },
            {
              "input": "0\n",
              "expectedOutput": "0! = 1",
              "note": "0!=1自然满足"
            },
            {
              "input": "15\n",
              "expectedOutput": "15! = 1307674368000",
              "note": "超32位int需long long"
            }
          ],
          "note": "退出循环时 <code>i</code> 的值为 <code>n + 1</code>；用 <code>long long</code> 可准确算到 <code>20!</code>，且 <code>n=0</code> 时不进循环自然返回 1。"
        },
        {
          "id": "cex-6-4",
          "label": "例 6.4",
          "title": "单层递推高效计算 1! + 2! + ... + n!",
          "desc": "利用前项 p *= i 直接得到当前项 i!，无需双重循环。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int i, n;\n    long long p = 1, sum = 0;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        p *= i;\n        sum += p;\n    }\n    printf(\"sum = %lld\\n\", sum);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 单层循环递推计算 1!+2!+...+n!\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\n",
              "expectedOutput": "sum = 33",
              "note": "1+2+6+24=33"
            },
            {
              "input": "5\n",
              "expectedOutput": "sum = 153",
              "note": "n=5"
            },
            {
              "input": "1\n",
              "expectedOutput": "sum = 1",
              "note": "n=1"
            }
          ],
          "note": "时间复杂度从二重循环的 O(n²) 降为 O(n)，这是教材强调的“递推思维”核心范例。"
        },
        {
          "id": "cex-6-11",
          "label": "例 6.11 / 6.12",
          "title": "break 与 continue 行为对比（读入 5 个整数）",
          "desc": "输入 5 个整数：第一行按 break（遇负数立即终止）输出已读正数，第二行按 continue（跳过负数继续读完）输出所有正数。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a[5], i, first;\n    for (i = 0; i < 5; i++) {\n        if (scanf(\"%d\", &a[i]) != 1) return 0;\n    }\n    /* 例 6.11: break 遇负数终止 */\n    printf(\"break:\");\n    for (i = 0; i < 5; i++) {\n        if (a[i] < 0) break;\n        printf(\" %d\", a[i]);\n    }\n    printf(\"\\n\");\n    /* 例 6.12: continue 跳过负数继续 */\n    printf(\"continue:\");\n    for (i = 0; i < 5; i++) {\n        if (a[i] < 0) continue;\n        printf(\" %d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a[5], i;\n    for (i = 0; i < 5; i++) scanf(\"%d\", &a[i]);\n    // 分别演示 break 和 continue 处理这 5 个数\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1 2 -3 4 5\n",
              "expectedOutput": "break: 1 2\ncontinue: 1 2 4 5",
              "note": "教材典型对比"
            },
            {
              "input": "-1 2 3 4 5\n",
              "expectedOutput": "break:\ncontinue: 2 3 4 5",
              "note": "首数为负"
            },
            {
              "input": "1 2 3 4 5\n",
              "expectedOutput": "break: 1 2 3 4 5\ncontinue: 1 2 3 4 5",
              "note": "全正数"
            }
          ],
          "note": "一眼看懂区别：<code>break</code> 遇 <code>-3</code> 后直接结束整个循环（4 和 5 不再处理），<code>continue</code> 只跳过 <code>-3</code> 继续处理 4 和 5。"
        }
      ]
    },
    {
      "chNum": 7,
      "id": "c_ch7",
      "title": "第 7 章 函数与模块化程序设计",
      "subtitle": "函数定义与原型 · 值传递 · 递归调用 · 作用域与生存期 · static 变量",
      "exChapterId": "c_ch7",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>函数原型</strong>：若函数定义在 <code>main()</code> 之后，调用前必须给出函数原型声明（末尾有<strong>分号</strong>）；函数定义首部末尾<strong>绝对不能加分号</strong>。</li>\n  <li><strong>值传递（单向传递）</strong>：普通变量作实参时，只是把值复制一份给形参；在被调函数里修改形参<strong>不会影响主调函数的实参</strong>（要修改实参必须用第 9 章指针！）。</li>\n  <li><strong>递归两要素</strong>：① <strong>递归出口（基例）</strong>防止无限递归栈溢出；② <strong>递推关系</strong>把规模 <code>n</code> 缩小为更小规模。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>变量类别</th><th>定义位置 / 关键字</th><th>存储区</th><th>默认初值</th><th>生存期 &amp; 作用域</th></tr></thead>\n  <tbody>\n    <tr><td>动态局部变量（<code>auto</code>）</td><td>函数内普通定义</td><td>栈（动态存储区）</td><td><strong>随机垃圾值</strong></td><td>进入块创建、退出块销毁；仅本块可见</td></tr>\n    <tr><td>静态局部变量（<code>static</code>）</td><td>函数内加 <code>static</code></td><td>静态存储区</td><td><strong>自动清 0</strong></td><td>整个程序运行期存活（<strong>只初始化一次</strong>！），仅本函数可见</td></tr>\n    <tr><td>全局变量</td><td>函数外部定义</td><td>静态存储区</td><td><strong>自动清 0</strong></td><td>整个程序运行期存活；从定义处到文件末尾可见</td></tr>\n    <tr><td>静态全局变量（<code>static</code>）</td><td>函数外加 <code>static</code></td><td>静态存储区</td><td>自动清 0</td><td>限制为仅当前源程序文件可见（信息隐藏）</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>void Fun(double x, y)</code></td><td>形参表中每个变量都必须单独写类型：<code>double x, double y</code></td></tr>\n    <tr><td><code>long Fact(int n); { ... }</code></td><td>函数定义首部多写了分号 → 编译错误</td></tr>\n    <tr><td>试图返回多个值或返回局部数组地址</td><td>函数 <code>return</code> 只能返回一个值；多返回值需靠第 9 章指针出口参数</td></tr>\n    <tr><td>在函数体内嵌套定义另一个函数</td><td>标准 C 不允许函数嵌套定义，但允许嵌套调用与自身递归调用</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-7-4",
          "label": "例 7.4",
          "title": "复用阶乘函数 Fact() 计算组合数 C(m, k)",
          "desc": "体现模块化复用思想：C(m, k) = m! / (k! * (m-k)!)。",
          "code": "#include <stdio.h>\n\nlong long Fact(int n) {\n    long long res = 1;\n    int i;\n    for (i = 2; i <= n; i++) res *= i;\n    return res;\n}\n\nint main(void) {\n    int m, k;\n    if (scanf(\"%d %d\", &m, &k) != 2) return 0;\n    if (k < 0 || k > m) {\n        printf(\"Invalid\\n\");\n    } else {\n        long long c = Fact(m) / (Fact(k) * Fact(m - k));\n        printf(\"%lld\\n\", c);\n    }\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nlong long Fact(int n) {\n    // 计算 n!\n}\n\nint main(void) {\n    int m, k;\n    scanf(\"%d %d\", &m, &k);\n    // 调用 Fact 计算组合数 C(m, k)\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5 2\n",
              "expectedOutput": "10",
              "note": "C(5,2)=10"
            },
            {
              "input": "10 3\n",
              "expectedOutput": "120",
              "note": "C(10,3)=120"
            },
            {
              "input": "6 0\n",
              "expectedOutput": "1",
              "note": "C(6,0)=1"
            }
          ],
          "note": "先检验 <code>k &lt; 0 || k &gt; m</code> 是教材强调的<strong>防御性程序设计</strong>思想。"
        },
        {
          "id": "cex-7-6",
          "label": "例 7.6",
          "title": "用递归方法计算 Fibonacci 数列第 n 项",
          "desc": "fib(1)=1, fib(2)=1, fib(n)=fib(n-1)+fib(n-2)。",
          "code": "#include <stdio.h>\n\nlong long Fib(int n) {\n    if (n == 1 || n == 2) return 1;\n    return Fib(n - 1) + Fib(n - 2);\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    printf(\"%lld\\n\", Fib(n));\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nlong long Fib(int n) {\n    // 请补充递归出口与递推式\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%lld\\n\", Fib(n));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1\n",
              "expectedOutput": "1",
              "note": "第1项"
            },
            {
              "input": "7\n",
              "expectedOutput": "13",
              "note": "1,1,2,3,5,8,13"
            },
            {
              "input": "10\n",
              "expectedOutput": "55",
              "note": "第10项"
            }
          ],
          "note": "朴素递归存在大量重复子问题（时间复杂度 O(2<sup>n</sup>)），n 较大时应改用数组/迭代或记忆化。"
        },
        {
          "id": "cex-7-8",
          "label": "例 7.8",
          "title": "反例验证：按值传递无法实现两数互换",
          "desc": "演示 Swap(int x, int y) 只交换形参副本，不影响 main 中的实参 a、b。",
          "code": "#include <stdio.h>\n\nvoid Swap(int x, int y) {\n    int t = x;\n    x = y;\n    y = t;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    Swap(a, b);\n    printf(\"After Swap: a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nvoid Swap(int x, int y) {\n    int t = x; x = y; y = t;\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    Swap(a, b);\n    printf(\"After Swap: a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 8\n",
              "expectedOutput": "After Swap: a=3, b=8",
              "note": "实参未被交换！"
            }
          ],
          "note": "记住这个经典反例：值传递是单向的；真正要交换实参请看第 9 章 <code>例 9.5</code>（指针传址）。"
        },
        {
          "id": "cex-7-10",
          "label": "例 7.10",
          "title": "利用 static 静态局部变量跨次调用累加阶乘",
          "desc": "演示 static 局部变量的“只初始化一次、退出函数不销毁”特性。",
          "code": "#include <stdio.h>\n\nlong long Func(int n) {\n    static long long p = 1;\n    p = p * n;\n    return p;\n}\n\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        printf(\"%d! = %lld\\n\", i, Func(i));\n    }\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nlong long Func(int n) {\n    // 使用 static long long p = 1 保存上次阶乘结果\n}\n\nint main(void) {\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) printf(\"%d! = %lld\\n\", i, Func(i));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\n",
              "expectedOutput": "1! = 1\n2! = 2\n3! = 6\n4! = 24",
              "note": "每次乘新i保留上次p值"
            },
            {
              "input": "5\n",
              "expectedOutput": "1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120",
              "note": "n=5"
            },
            {
              "input": "1\n",
              "expectedOutput": "1! = 1",
              "note": "n=1"
            }
          ],
          "note": "如果把 <code>static</code> 去掉，每次进 <code>Func</code> 都会把 <code>p</code> 重置为 1，输出就会变成 1, 2, 3, 4 而非阶乘！"
        }
      ]
    },
    {
      "chNum": 8,
      "id": "c_ch8",
      "title": "第 8 章 数组和算法基础",
      "subtitle": "一维/二维数组 · 数组传参 · 排序（交换/选择/冒泡）· 线性与二分查找",
      "exChapterId": "c_ch8",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>数组下标与内存</strong>：下标从 <code>0</code> 到 <code>N-1</code>，C 语言<strong>不检查下标越界</strong>；部分初始化时未给出的元素自动清 <code>0</code>（如 <code>int a[10] = {0};</code> 全部清零）。</li>\n  <li><strong>数组作函数参数</strong>：实参<strong>只写数组名</strong>（传递首地址，被调函数修改元素会直接改变原数组！）；一维形参可省长度 <code>int a[]</code>，<strong>二维形参可省第一维但绝对不能省第二维</strong>（如 <code>int a[][4]</code>），因为内存按行连续存放需靠列宽算偏移。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>教材核心基础算法</th><th>前置要求</th><th>时间复杂度</th><th>关键代码特征</th></tr></thead>\n  <tbody>\n    <tr><td>交换排序 / 选择排序</td><td>无</td><td>O(n²)</td><td>选择排序每趟找极值下标 <code>k</code>，趟末仅交换 1 次</td></tr>\n    <tr><td>冒泡排序</td><td>无</td><td>O(n²)（有序时 O(n)）</td><td>相邻元素两两比较交换，加 <code>swapped</code> 提前结束</td></tr>\n    <tr><td>线性查找</td><td>无</td><td>O(n)</td><td>从头扫描直到命中返回下标，否则返回 <code>-1</code></td></tr>\n    <tr><td><strong>折半（二分）查找</strong></td><td><strong>必须有序</strong></td><td><strong>O(log n)</strong></td><td><code>mid = low + (high - low) / 2</code>（防加法溢出），不断缩减半区间</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>a[2, 3]</code> 访问二维数组</td><td>逗号表达式等价于 <code>a[3]</code>（不报错但逻辑全错！），必须写 <code>a[2][3]</code></td></tr>\n    <tr><td><code>b = a;</code> 整体赋值数组</td><td>数组名是地址常量，不能作左值；复制数组需逐元素循环或 <code>memcpy</code></td></tr>\n    <tr><td><code>FindMax(score[], n);</code></td><td>函数<strong>调用</strong>时实参只写数组名 <code>FindMax(score, n)</code>，不能加 <code>[]</code></td></tr>\n    <tr><td><code>void Func(int a[][], int m)</code></td><td>二维数组形参<strong>不能省略列数</strong>（第二维），应写 <code>int a[][COL]</code></td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-8-3",
          "label": "例 8.3",
          "title": "用二维数组查表法求某年某月天数",
          "desc": "用 dayTab[2][12] 替代冗长 switch，一行查出平/闰年每月天数。",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int days[2][12] = {\n        {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31},\n        {31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}\n    };\n    int year, month, leap;\n    if (scanf(\"%d %d\", &year, &month) != 2) return 0;\n    leap = ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) ? 1 : 0;\n    printf(\"%d\\n\", days[leap][month - 1]);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 定义二维查表数组 days[2][12] 并查出 year 年 month 月天数\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2024 2\n",
              "expectedOutput": "29",
              "note": "闰年2月"
            },
            {
              "input": "2025 2\n",
              "expectedOutput": "28",
              "note": "平年2月"
            },
            {
              "input": "2025 11\n",
              "expectedOutput": "30",
              "note": "小月30天"
            }
          ],
          "note": "查表法是机试化繁为简的利器：把逻辑分支变成数组下标索引（注意月份 1～12 映射到下标 <code>month - 1</code>）。"
        },
        {
          "id": "cex-8-7",
          "label": "例 8.7",
          "title": "用函数实现选择排序对成绩从高到低排序",
          "desc": "读入若干非负成绩（负值结束），按降序排序输出。",
          "code": "#include <stdio.h>\n\nvoid SelectionSortDesc(int a[], int n) {\n    int i, j, k, t;\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++) {\n            if (a[j] > a[k]) k = j;\n        }\n        if (k != i) {\n            t = a[i]; a[i] = a[k]; a[k] = t;\n        }\n    }\n}\n\nint main(void) {\n    int a[40], x, n = 0, i;\n    while (n < 40 && scanf(\"%d\", &x) == 1 && x >= 0) a[n++] = x;\n    SelectionSortDesc(a, n);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nvoid SelectionSortDesc(int a[], int n) {\n    // 请补充选择排序（降序）\n}\n\nint main(void) {\n    int a[40], x, n = 0, i;\n    while (n < 40 && scanf(\"%d\", &x) == 1 && x >= 0) a[n++] = x;\n    SelectionSortDesc(a, n);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "78 95 62 88 91 -1\n",
              "expectedOutput": "95 91 88 78 62",
              "note": "常规降序"
            },
            {
              "input": "60 70 80 -1\n",
              "expectedOutput": "80 70 60",
              "note": "升序转降序"
            },
            {
              "input": "100 -1\n",
              "expectedOutput": "100",
              "note": "单元素"
            }
          ],
          "note": "选择排序每趟只记最大元素下标 <code>k</code>，内层循环结束后才交换一次，交换次数最多 <code>n-1</code> 次。"
        },
        {
          "id": "cex-8-10",
          "label": "例 8.10",
          "title": "有序数组折半查找（二分查找）",
          "desc": "输入 n 个升序学号及待查学号 key，输出所在下标（未找到输出 -1）。",
          "code": "#include <stdio.h>\n\nint BinSearch(long a[], int n, long key) {\n    int low = 0, high = n - 1, mid;\n    while (low <= high) {\n        mid = low + (high - low) / 2;\n        if (key > a[mid]) low = mid + 1;\n        else if (key < a[mid]) high = mid - 1;\n        else return mid;\n    }\n    return -1;\n}\n\nint main(void) {\n    int n, i;\n    long a[50], key;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%ld\", &a[i]);\n    scanf(\"%ld\", &key);\n    printf(\"%d\\n\", BinSearch(a, n, key));\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint BinSearch(long a[], int n, long key) {\n    // 请补充折半查找\n}\n\nint main(void) {\n    int n, i;\n    long a[50], key;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%ld\", &a[i]);\n    scanf(\"%ld\", &key);\n    printf(\"%d\\n\", BinSearch(a, n, key));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n1001 1005 1008 1012 1020\n1012\n",
              "expectedOutput": "3",
              "note": "命中下标3"
            },
            {
              "input": "5\n1001 1005 1008 1012 1020\n1001\n",
              "expectedOutput": "0",
              "note": "命中左边界"
            },
            {
              "input": "5\n1001 1005 1008 1012 1020\n1010\n",
              "expectedOutput": "-1",
              "note": "查找失败"
            }
          ],
          "note": "循环条件务必带等号 <code>low &lt;= high</code>，中点写成 <code>low + (high - low) / 2</code> 可防止 <code>low + high</code> 整型溢出。"
        }
      ]
    },
    {
      "chNum": 9,
      "id": "c_ch9",
      "title": "第 9 章 指针",
      "subtitle": "指针定义与解引用 · 指针作函数参数（模拟引用/多返回值）· 函数指针",
      "exChapterId": "c_ch9",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>指针本质</strong>：指针变量存放的是另一个变量的<strong>内存地址</strong>；<code>&amp;a</code> 取变量地址，<code>*pa</code> 间接寻址（解引用，读写 <code>pa</code> 所指向内存的值）。</li>\n  <li><strong>使用指针两大铁律</strong>：① 永远清楚指针指向哪里，<strong>定义指针务必初始化</strong>（或置 <code>NULL</code>），切忌解引用野指针；② 指针的基类型决定解引用读写的字节数和 <code>p+1</code> 的步长。</li>\n  <li><strong>函数指针</strong>：形如 <code>int (*cmp)(int, int)</code>（注意 <code>(*cmp)</code> 的括号不可省，否则变成返回指针的函数！），可作为回调函数传给通用排序、通用积分等函数。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>写法</th><th>含义</th><th>常见陷阱</th></tr></thead>\n  <tbody>\n    <tr><td><code>int *pa, *pb;</code></td><td>同时定义两个 <code>int*</code> 指针</td><td>写成 <code>int *pa, pb;</code> 时 <code>pb</code> 只是普通 <code>int</code>！</td></tr>\n    <tr><td><code>int *p = &amp;a;</code></td><td>初始化 <code>p</code> 指向 <code>a</code>（等价 <code>p = &amp;a</code>）</td><td>声明里的 <code>*</code> 是类型标志，不是 <code>*p = &amp;a</code></td></tr>\n    <tr><td><code>void Swap(int *x, int *y)</code></td><td>传址调用，修改 <code>*x, *y</code> 生效</td><td>只交换指针形参 <code>x = y</code> 对实参无效！</td></tr>\n    <tr><td><code>int (*f)(int, int)</code></td><td>指向“接收两 int 返回 int”的函数指针</td><td>去掉括号 <code>int *f(int, int)</code> 是返回 <code>int*</code> 的函数声明</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>int *p; scanf(\"%d\", p);</code></td><td><code>p</code> 未指向任何合法内存就写入 → 非法内存访问崩溃（段错误）</td></tr>\n    <tr><td><code>void *p; *p = 10;</code></td><td><code>void *</code> 无基类型，<strong>不能直接解引用</strong>，必须先强制类型转换</td></tr>\n    <tr><td>不同基类型指针直接赋值 <code>pa = pb</code></td><td>指向 <code>int</code> 与指向 <code>float</code> 的指针步长/解释不同，不可直接混赋</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-9-5",
          "label": "例 9.5 / 9.6",
          "title": "指针作函数参数实现两数互换（模拟按引用调用）",
          "desc": "对比第 7 章例 7.8，传变量地址 &a, &b 并通过解引用 *x, *y 真正完成交换。",
          "code": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    int temp = *x;\n    *x = *y;\n    *y = temp;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    Swap(&a, &b);\n    printf(\"After Swap: a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    // 通过解引用交换两个实参的值\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    Swap(&a, &b);\n    printf(\"After Swap: a=%d, b=%d\\n\", a, b);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 8\n",
              "expectedOutput": "After Swap: a=8, b=3",
              "note": "成功交换"
            },
            {
              "input": "-10 25\n",
              "expectedOutput": "After Swap: a=25, b=-10",
              "note": "负数交换"
            },
            {
              "input": "5 5\n",
              "expectedOutput": "After Swap: a=5, b=5",
              "note": "相等"
            }
          ],
          "note": "切忌写成 <code>int *pTemp; *pTemp = *x;</code>（野指针崩溃！）——临时变量直接用普通 <code>int temp</code> 即可。"
        },
        {
          "id": "cex-9-7",
          "label": "例 9.7",
          "title": "用指针出口参数同时返回最高分和对应学号",
          "desc": "演示函数如何通过指针参数向主调函数“带回多个结果”。",
          "code": "#include <stdio.h>\n\nvoid FindMax(int score[], long num[], int n, int *pMaxScore, long *pMaxNum) {\n    int i;\n    *pMaxScore = score[0];\n    *pMaxNum = num[0];\n    for (i = 1; i < n; i++) {\n        if (score[i] > *pMaxScore) {\n            *pMaxScore = score[i];\n            *pMaxNum = num[i];\n        }\n    }\n}\n\nint main(void) {\n    int n, i, score[40], maxScore;\n    long num[40], maxNum;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    FindMax(score, num, n, &maxScore, &maxNum);\n    printf(\"maxScore = %d, maxNum = %ld\\n\", maxScore, maxNum);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nvoid FindMax(int score[], long num[], int n, int *pMaxScore, long *pMaxNum) {\n    // 用指针出口参数同时带回最高分与学号\n}\n\nint main(void) {\n    int n, i, score[40], maxScore;\n    long num[40], maxNum;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    FindMax(score, num, n, &maxScore, &maxNum);\n    printf(\"maxScore = %d, maxNum = %ld\\n\", maxScore, maxNum);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3\n101 85\n102 98\n103 91\n",
              "expectedOutput": "maxScore = 98, maxNum = 102",
              "note": "常规3人"
            },
            {
              "input": "2\n201 77\n202 66\n",
              "expectedOutput": "maxScore = 77, maxNum = 201",
              "note": "首人最高"
            },
            {
              "input": "1\n305 100\n",
              "expectedOutput": "maxScore = 100, maxNum = 305",
              "note": "单人"
            }
          ],
          "note": "C 函数只有一个 <code>return</code> 返回值，遇到需要同时返回“值 + 位置 / 月 + 日”等场景，标准解法就是加指针出口参数。"
        },
        {
          "id": "cex-9-9",
          "label": "例 9.9",
          "title": "函数指针作形参实现通用升序/降序排序",
          "desc": "输入排序模式 mode（1=升序, 2=降序）与 n 个整数，向通用 SelectionSort 传入不同比较函数指针。",
          "code": "#include <stdio.h>\n\nint Ascending(int a, int b) { return a < b; }\nint Descending(int a, int b) { return a > b; }\n\nvoid SelectionSort(int a[], int n, int (*compare)(int, int)) {\n    int i, j, k, t;\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++) {\n            if ((*compare)(a[j], a[k])) k = j;\n        }\n        if (k != i) {\n            t = a[i]; a[i] = a[k]; a[k] = t;\n        }\n    }\n}\n\nint main(void) {\n    int mode, n, i, a[50];\n    if (scanf(\"%d %d\", &mode, &n) != 2) return 0;\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    SelectionSort(a, n, mode == 1 ? Ascending : Descending);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint Ascending(int a, int b) { return a < b; }\nint Descending(int a, int b) { return a > b; }\n\nvoid SelectionSort(int a[], int n, int (*compare)(int, int)) {\n    // 使用 (*compare)(a[j], a[k]) 实现通用排序\n}\n\nint main(void) {\n    int mode, n, i, a[50];\n    scanf(\"%d %d\", &mode, &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    SelectionSort(a, n, mode == 1 ? Ascending : Descending);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1 5\n4 1 5 2 3\n",
              "expectedOutput": "1 2 3 4 5",
              "note": "升序回调"
            },
            {
              "input": "2 5\n4 1 5 2 3\n",
              "expectedOutput": "5 4 3 2 1",
              "note": "降序回调"
            },
            {
              "input": "2 3\n-2 9 0\n",
              "expectedOutput": "9 0 -2",
              "note": "含负数降序"
            }
          ],
          "note": "这正是标准库 <code>qsort()</code> 回调函数的设计原理：把“排序框架”与“比较规则”解耦。"
        }
      ]
    },
    {
      "chNum": 10,
      "id": "c_ch10",
      "title": "第 10 章 字符串",
      "subtitle": "字符串存储与'\\0' · 输入输出 · <string.h> 常用库函数 · const 指针",
      "exChapterId": "c_ch10",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<ul class=\"c-kp-list\">\n  <li><strong>结束标志 <code>'\\0'</code></strong>：C 字符串是以空字符 <code>'\\0'</code>（ASCII=0）结尾的字符数组；<code>\"a\"</code> 占 <strong>2 字节</strong>（<code>'a'</code> + <code>'\\0'</code>），而 <code>'a'</code> 占 1 字节。</li>\n  <li><strong>数组 vs 字符串指针</strong>：<code>char s[] = \"hi\";</code> 存在可修改栈区（<code>s[0]='H'</code> 合法，但 <code>s++</code> 非法）；<code>char *p = \"hi\";</code> 指向<strong>只读常量区</strong>（<code>p++</code> 合法，但 <code>*p='H'</code> 非法崩溃！）。</li>\n  <li><strong>读入带空格的一行</strong>：<code>scanf(\"%s\", s)</code> 遇空格即停（数组名 <code>s</code> 前<strong>不加 <code>&amp;</code></strong>）；读含空格整行应用 <code>fgets(s, sizeof(s), stdin)</code>（安全替代已废止的 <code>gets</code>，注意末尾可能带 <code>'\\n'</code>）。</li>\n</ul>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常用库函数（<code>#include &lt;string.h&gt;</code> / <code>&lt;stdlib.h&gt;</code> / <code>&lt;ctype.h&gt;</code>）</th><th>功能与易错点</th></tr></thead>\n  <tbody>\n    <tr><td><code>strlen(s)</code></td><td>返回有效字符数（<strong>不含 <code>'\\0'</code></strong>），与 <code>sizeof(s)</code> 区分！</td></tr>\n    <tr><td><code>strcpy(dst, src)</code></td><td>将 <code>src</code> 复制到 <code>dst</code>（<strong>目标在左、源在右</strong>，<code>dst</code> 空间须足够大）</td></tr>\n    <tr><td><code>strcat(dst, src)</code></td><td>把 <code>src</code> 接到 <code>dst</code> 末尾</td></tr>\n    <tr><td><code>strcmp(s1, s2)</code></td><td>按字典序比较：相等返回 <code>0</code>，<code>s1&gt;s2</code> 返回正数，<code>s1&lt;s2</code> 返回负数（切忌用 <code>==</code>！）</td></tr>\n    <tr><td><code>atoi / atol / atof</code>（<code>&lt;stdlib.h&gt;</code>）</td><td>将数字字符串转为 <code>int / long / double</code>（自动跳过前导空格）</td></tr>\n    <tr><td><code>isalpha / isdigit / tolower / toupper</code>（<code>&lt;ctype.h&gt;</code>）</td><td>字符类别判断与大小写转换</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误写法</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>if (s1 == s2)</code> / <code>s1 = s2;</code></td><td>这是在比较/赋值地址而非内容！必须用 <code>strcmp(s1,s2)==0</code> 与 <code>strcpy(s1,s2)</code></td></tr>\n    <tr><td>手工构造字符数组忘记补 <code>'\\0'</code></td><td><code>printf(\"%s\")</code> 会一直向后越界打印乱码直到偶然遇到 0 字节</td></tr>\n    <tr><td><code>const char *p</code> vs <code>char * const p</code></td><td><code>const</code> 在 <code>*</code> 左：指向内容只读；<code>const</code> 在 <code>*</code> 右：指针指向不可变</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-10-4",
          "label": "例 10.4",
          "title": "二维字符数组对多个国家名按字典序排序",
          "desc": "输入 n 个英文国名（不含空格），用 strcmp 比较、strcpy 交换按字典升序输出。",
          "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[20][40], temp[40];\n    int n, i, j;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%39s\", name[i]);\n    for (i = 0; i < n - 1; i++) {\n        for (j = i + 1; j < n; j++) {\n            if (strcmp(name[j], name[i]) < 0) {\n                strcpy(temp, name[i]);\n                strcpy(name[i], name[j]);\n                strcpy(name[j], temp);\n            }\n        }\n    }\n    for (i = 0; i < n; i++) printf(\"%s\\n\", name[i]);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    // 读入 n 个字符串，用 strcmp + strcpy 按字典序排序输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\nChina America Japan France\n",
              "expectedOutput": "America\nChina\nFrance\nJapan",
              "note": "4国按字典序"
            },
            {
              "input": "3\npear apple banana\n",
              "expectedOutput": "apple\nbanana\npear",
              "note": "小写单词"
            },
            {
              "input": "2\nHIT hit\n",
              "expectedOutput": "HIT\nhit",
              "note": "大写ASCII小于小写"
            }
          ],
          "note": "二维数组交换字符串需要三次 <code>strcpy</code> 搬运全部字符；第 11 章 <code>例 11.4</code> 将用指针数组优化为只交换指针！"
        },
        {
          "id": "cex-10-5",
          "label": "例 10.5",
          "title": "手写字符串复制函数 MyStrcpy()",
          "desc": "不使用 strcpy()，以 '\\0' 作为循环终止标志逐字符复制并手动封口。",
          "code": "#include <stdio.h>\n\nvoid MyStrcpy(char dst[], const char src[]) {\n    int i = 0;\n    while (src[i] != '\\0') {\n        dst[i] = src[i];\n        i++;\n    }\n    dst[i] = '\\0';\n}\n\nint main(void) {\n    char a[100], b[100];\n    if (scanf(\"%99s\", a) != 1) return 0;\n    MyStrcpy(b, a);\n    printf(\"%s\\n\", b);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nvoid MyStrcpy(char dst[], const char src[]) {\n    // 请手写逐字符复制并添加 '\\0'\n}\n\nint main(void) {\n    char a[100], b[100];\n    scanf(\"%99s\", a);\n    MyStrcpy(b, a);\n    printf(\"%s\\n\", b);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "Harbin\n",
              "expectedOutput": "Harbin",
              "note": "常规复制"
            },
            {
              "input": "C_Language_2026\n",
              "expectedOutput": "C_Language_2026",
              "note": "含下划线数字"
            },
            {
              "input": "A\n",
              "expectedOutput": "A",
              "note": "单字符"
            }
          ],
          "note": "循环结束后绝不能漏掉 <code>dst[i] = '\\0';</code>！指针极简写法为 <code>while ((*dst++ = *src++) != '\\0');</code>。"
        },
        {
          "id": "cex-10-8",
          "label": "例 10.8",
          "title": "统计一行字符串中字母、数字、空格和其他字符的个数",
          "desc": "使用 fgets 读入整行（含空格），分别统计 4 类字符个数。",
          "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char s[200];\n    int i, letter = 0, digit = 0, space = 0, other = 0;\n    if (!fgets(s, sizeof(s), stdin)) return 0;\n    for (i = 0; s[i] != '\\0' && s[i] != '\\n' && s[i] != '\\r'; i++) {\n        if (isalpha((unsigned char)s[i])) letter++;\n        else if (isdigit((unsigned char)s[i])) digit++;\n        else if (s[i] == ' ') space++;\n        else other++;\n    }\n    printf(\"%d %d %d %d\\n\", letter, digit, space, other);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char s[200];\n    fgets(s, sizeof(s), stdin);\n    // 分别统计 letter, digit, space, other 并空格分隔输出\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "Hello 123!\n",
              "expectedOutput": "5 3 1 1",
              "note": "5字母3数字1空格1符号"
            },
            {
              "input": "HIT CS 2026\n",
              "expectedOutput": "5 4 2 0",
              "note": "无其他符号"
            },
            {
              "input": "@#$%\n",
              "expectedOutput": "0 0 0 4",
              "note": "全符号"
            }
          ],
          "note": "使用 <code>fgets</code> 读整行时，遍历条件加上 <code>s[i] != '\\n' &amp;&amp; s[i] != '\\r'</code> 可防止把行尾换行符误计为“其他字符”。"
        }
      ]
    },
    {
      "chNum": 11,
      "id": "c_ch11",
      "title": "第 11 章 指针和数组",
      "subtitle": "指针与一维/二维数组 · 行指针与列指针 · 指针数组 · malloc/free 动态数组",
      "exChapterId": "c_ch11",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>概念</th><th>声明示例</th><th>步长 <code>p + 1</code></th><th>访问 <code>a[i][j]</code> 的等价写法</th></tr></thead>\n  <tbody>\n    <tr><td>指向一维数组的指针</td><td><code>int *p = a;</code></td><td>跨 1 个 <code>int</code></td><td><code>a[i]</code> ≡ <code>p[i]</code> ≡ <code>*(a+i)</code> ≡ <code>*(p+i)</code></td></tr>\n    <tr><td><strong>二维数组行指针</strong></td><td><code>int (*p)[N] = a;</code></td><td>跨 <strong>1 整行</strong>（N 个 int）</td><td><code>p[i][j]</code> ≡ <code>*(*(p+i)+j)</code></td></tr>\n    <tr><td><strong>二维数组列指针</strong></td><td><code>int *p = *a;</code>（或 <code>&amp;a[0][0]</code>）</td><td>跨 <strong>1 个元素</strong></td><td><code>p[i * COL + j]</code>（<strong>必须乘物理列宽 COL！</strong>）</td></tr>\n    <tr><td><strong>指针数组</strong></td><td><code>char *pArr[N];</code></td><td>数组元素本身是指针</td><td>存多个不等长字符串首地址，排序只换指针不搬字符</td></tr>\n  </tbody>\n</table></div>\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>动态内存函数（<code>#include &lt;stdlib.h&gt;</code>）</th><th>功能</th><th>必须遵守的安全规范</th></tr></thead>\n  <tbody>\n    <tr><td><code>malloc(n * sizeof(T))</code></td><td>在<strong>堆区</strong>分配未初始化字节块</td><td>分配后必须检查 <code>if (p == NULL)</code></td></tr>\n    <tr><td><code>calloc(n, sizeof(T))</code></td><td>分配 <code>n</code> 个元素并<strong>自动清零</strong></td><td>同样需判空</td></tr>\n    <tr><td><code>realloc(p, newSize)</code></td><td>调整已分配块大小</td><td>用临时指针接收防止失败丢原指针</td></tr>\n    <tr><td><code>free(p)</code></td><td>释放堆内存还给系统</td><td>释放后立刻置 <strong><code>p = NULL;</code></strong> 防止悬空野指针与二次释放</td></tr>\n  </tbody>\n</table></div>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td>混淆 <code>int *p[4]</code> 与 <code>int (*p)[4]</code></td><td><code>[]</code> 优先级高于 <code>*</code>：前者是<strong>指针数组</strong>（4个指针），后者是<strong>数组指针/行指针</strong>（1个指针）</td></tr>\n    <tr><td>对数组名做 <code>a++</code></td><td>数组名是地址常量不可修改；只能对指针变量做 <code>p++</code></td></tr>\n    <tr><td><code>for (; p &lt; p + n; p++)</code></td><td><code>p</code> 与 <code>p+n</code> 同步递增导致死循环！应另用游标或存死 <code>end = p + n</code></td></tr>\n    <tr><td><code>malloc</code> 后忘记 <code>free</code> / <code>free</code> 后继续用</td><td>前者造成<strong>内存泄漏</strong>，后者构成<strong>野指针</strong>非法访问</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-11-3",
          "label": "例 11.3",
          "title": "用行指针 int (*p)[4] 向函数传递二维数组",
          "desc": "输入 3×4 矩阵并按行原样输出，演示行指针形参的规范用法。",
          "code": "#include <stdio.h>\n\nvoid InputMatrix(int (*p)[4], int m) {\n    int i, j;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < 4; j++)\n            scanf(\"%d\", &p[i][j]);\n}\n\nvoid PrintMatrix(int (*p)[4], int m) {\n    int i, j;\n    for (i = 0; i < m; i++) {\n        for (j = 0; j < 4; j++)\n            printf(\"%s%d\", j ? \" \" : \"\", p[i][j]);\n        printf(\"\\n\");\n    }\n}\n\nint main(void) {\n    int a[3][4];\n    InputMatrix(a, 3);\n    PrintMatrix(a, 3);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nvoid InputMatrix(int (*p)[4], int m) {\n    // 使用行指针输入 m*4 矩阵\n}\n\nvoid PrintMatrix(int (*p)[4], int m) {\n    // 使用行指针输出 m*4 矩阵\n}\n\nint main(void) {\n    int a[3][4];\n    InputMatrix(a, 3);\n    PrintMatrix(a, 3);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1 2 3 4\n5 6 7 8\n9 10 11 12\n",
              "expectedOutput": "1 2 3 4\n5 6 7 8\n9 10 11 12",
              "note": "3x4矩阵原样输入输出"
            }
          ],
          "note": "二维数组名 <code>a</code> 的类型正是行指针 <code>int (*)[4]</code>，因此形参写 <code>int p[][4]</code> 与 <code>int (*p)[4]</code> 在编译器眼中完全等价！"
        },
        {
          "id": "cex-11-4",
          "label": "例 11.4",
          "title": "字符指针数组实现字符串索引排序（只换指针不搬字符串）",
          "desc": "优化例 10.4：用 char *ptr[] 存各字符串首地址，排序时只交换指针变量。",
          "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char buf[20][40];\n    char *ptr[20], *tmp;\n    int n, i, j;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) {\n        scanf(\"%39s\", buf[i]);\n        ptr[i] = buf[i];\n    }\n    for (i = 0; i < n - 1; i++) {\n        for (j = i + 1; j < n; j++) {\n            if (strcmp(ptr[j], ptr[i]) < 0) {\n                tmp = ptr[i]; ptr[i] = ptr[j]; ptr[j] = tmp;\n            }\n        }\n    }\n    for (i = 0; i < n; i++) printf(\"%s\\n\", ptr[i]);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    // 用 char *ptr[20] 指向 buf[i]，排序时只交换指针\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\nChina America Japan France\n",
              "expectedOutput": "America\nChina\nFrance\nJapan",
              "note": "只换指针排序"
            },
            {
              "input": "3\nzebra cat dog\n",
              "expectedOutput": "cat\ndog\nzebra",
              "note": "3单词"
            }
          ],
          "note": "交换两个指针仅需 O(1) 时间，完全省去 <code>strcpy</code> 整串拷贝开销，且原始 <code>buf</code> 顺序保持不变！"
        },
        {
          "id": "cex-11-7",
          "label": "例 11.7",
          "title": "动态二维数组（malloc）计算 m 个班每班 n 人的平均分",
          "desc": "运行时才确定 m 和 n，用 malloc(m*n*sizeof(int)) 分配并计算总平均分（保留 2 位小数）。",
          "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int m, n, i, j;\n    long long sum = 0;\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    int *p = (int *)malloc((size_t)m * n * sizeof(int));\n    if (p == NULL) return 0;\n    for (i = 0; i < m; i++) {\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &p[i * n + j]);\n            sum += p[i * n + j];\n        }\n    }\n    printf(\"%.2f\\n\", (double)sum / (m * n));\n    free(p);\n    p = NULL;\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    // 用 malloc 动态分配 m*n 个 int，求总平均分并 free\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2 3\n80 90 70\n60 80 100\n",
              "expectedOutput": "80.00",
              "note": "2班每班3人"
            },
            {
              "input": "1 4\n75 85 95 90\n",
              "expectedOutput": "86.25",
              "note": "1班4人"
            }
          ],
          "note": "动态申请一块连续的 <code>m * n</code> 内存，既支持任意运行期维度，又只需一次 <code>free(p)</code> 干净释放。"
        }
      ]
    },
    {
      "chNum": 12,
      "id": "c_ch12",
      "title": "第 12 章 结构体和数据结构基础",
      "subtitle": "结构体与typedef · 结构体对齐 · 指针与函数传参 · 共用体与枚举 · 单向链表",
      "exChapterId": "c_ch12",
      "sections": [
        {
          "title": "核心知识点与速查表",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>自定义复合类型</th><th>核心特征</th><th>内存大小</th><th>高频考点</th></tr></thead>\n  <tbody>\n    <tr><td><strong>结构体 <code>struct</code></strong></td><td>各成员独立占空间，可嵌套</td><td><strong>≥ 各成员大小之和</strong>（存在<strong>内存字节对齐</strong>！）</td><td>同类型可整体赋值，但<strong>不能直接用 <code>==</code> 比较</strong></td></tr>\n    <tr><td><strong>共用体 <code>union</code></strong></td><td>所有成员<strong>共享同一首地址</strong></td><td>最大成员大小（含对齐）</td><td>任一时刻仅最后写入的成员有效</td></tr>\n    <tr><td><strong>枚举 <code>enum</code></strong></td><td>列举具名整型常量（默认 0, 1, 2...）</td><td>通常同 <code>int</code></td><td>枚举值是<strong>整型常量而非字符串</strong></td></tr>\n  </tbody>\n</table></div>\n<ul class=\"c-kp-list\">\n  <li><strong>成员访问</strong>：结构体变量用点号 <code>stu.score</code>；结构体指针用指向符 <code>p-&gt;score</code>（等价于 <code>(*p).score</code>）；向函数传递大结构体应传<strong>结构体指针</strong>（避免整块拷贝且可修改原结构体）。</li>\n  <li><strong>单向链表核心三操作（机试大题高频！）</strong>：① 定义节点 <code>struct link { int data; struct link *next; };</code>（成员只能是指向自身的指针，不能直接包含自身结构体！）；② <strong>尾插/头插建表</strong>用 <code>malloc</code> 申请节点并设 <code>p-&gt;next = NULL</code>；③ <strong>删除节点</strong>必须先用 <code>pr-&gt;next = p-&gt;next</code> 断链，再 <code>free(p)</code> 释放内存（注意处理删除头节点特例！）。</li>\n</ul>"
        },
        {
          "title": "易错点与注意事项（教材小结）",
          "html": "\n<div class=\"expl-tbl-wrap\"><table class=\"tbl\">\n  <thead><tr><th>常见错误</th><th>错因与正确做法</th></tr></thead>\n  <tbody>\n    <tr><td><code>struct node { ... }</code> 末尾漏分号</td><td>结构体/共用体/枚举模板定义结束花括号后<strong>必须有分号 <code>;</code></strong></td></tr>\n    <tr><td>误以为 <code>sizeof(struct)</code> 等于成员字节简单相加</td><td>编译器会按成员自然边界做<strong>内存对齐填充</strong>，必须用 <code>sizeof</code> 实测</td></tr>\n    <tr><td>误以为 <code>typedef</code> 定义了新类型</td><td><code>typedef</code> 只是为已有类型起<strong>别名</strong>，并不创建新数据类型</td></tr>\n    <tr><td>链表删节点只断链不 <code>free(p)</code></td><td>会造成内存泄漏；且要区分删除首节点（更新 <code>head</code>）与中间节点</td></tr>\n  </tbody>\n</table></div>"
        }
      ],
      "examples": [
        {
          "id": "cex-12-3",
          "label": "例 12.3",
          "title": "结构体数组计算每名学生 4 门课平均分",
          "desc": "演示 typedef 定义嵌套结构体数组、成员访问与批量计算。",
          "code": "#include <stdio.h>\n\ntypedef struct {\n    long id;\n    char name[20];\n    int score[4];\n    double avg;\n} STUDENT;\n\nint main(void) {\n    STUDENT stu[30];\n    int n, i, j;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) {\n        int sum = 0;\n        scanf(\"%ld %19s\", &stu[i].id, stu[i].name);\n        for (j = 0; j < 4; j++) {\n            scanf(\"%d\", &stu[i].score[j]);\n            sum += stu[i].score[j];\n        }\n        stu[i].avg = sum / 4.0;\n    }\n    for (i = 0; i < n; i++) {\n        printf(\"%ld %s %.2f\\n\", stu[i].id, stu[i].name, stu[i].avg);\n    }\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\ntypedef struct {\n    long id;\n    char name[20];\n    int score[4];\n    double avg;\n} STUDENT;\n\nint main(void) {\n    // 读入 n 名学生学号、姓名和4科成绩，输出学号、姓名和平均分\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2\n1001 Zhang 80 90 85 95\n1002 Li 70 75 80 85\n",
              "expectedOutput": "1001 Zhang 87.50\n1002 Li 77.50",
              "note": "2名学生4科平均"
            }
          ],
          "note": "结构体把原本分散的平行数组 <code>id[]/name[]/score[][]</code> 封装成一个整体对象，排序和传参都清爽得多！"
        },
        {
          "id": "cex-12-5",
          "label": "例 12.5",
          "title": "结构体指针作函数参数修改结构体成员",
          "desc": "对比传值调用（例 12.4 无效），用指向运算符 -> 直接修改原日期结构体。",
          "code": "#include <stdio.h>\n\ntypedef struct {\n    int year, month, day;\n} DATE;\n\nvoid SetDate(DATE *p, int y, int m, int d) {\n    p->year = y;\n    p->month = m;\n    p->day = d;\n}\n\nint main(void) {\n    DATE d = {2000, 1, 1};\n    int y, m, day;\n    if (scanf(\"%d %d %d\", &y, &m, &day) != 3) return 0;\n    SetDate(&d, y, m, day);\n    printf(\"%04d/%02d/%02d\\n\", d.year, d.month, d.day);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\ntypedef struct { int year, month, day; } DATE;\n\nvoid SetDate(DATE *p, int y, int m, int d) {\n    // 用 -> 修改结构体成员\n}\n\nint main(void) {\n    DATE d = {2000, 1, 1};\n    int y, m, day;\n    scanf(\"%d %d %d\", &y, &m, &day);\n    SetDate(&d, y, m, day);\n    printf(\"%04d/%02d/%02d\\n\", d.year, d.month, d.day);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2026 3 28\n",
              "expectedOutput": "2026/03/28",
              "note": "前导补零输出"
            },
            {
              "input": "1991 5 19\n",
              "expectedOutput": "1991/05/19",
              "note": "教材日期示例"
            }
          ],
          "note": "注意 <code>-&gt;</code> 中间不能加空格；如果只需只读传递大结构体，推荐写成 <code>const DATE *p</code> 既省拷贝又防误改。"
        },
        {
          "id": "cex-12-8",
          "label": "例 12.8",
          "title": "单向链表全套模板：尾插建表、删除指定节点与整表释放",
          "desc": "输入 n 个整数尾插建表，再输入待删值 del，删除首次出现的 del 节点后输出链表（空表输出 EMPTY）。",
          "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct link {\n    int data;\n    struct link *next;\n} NODE;\n\nNODE *AppendNode(NODE *head, int val) {\n    NODE *p = (NODE *)malloc(sizeof(NODE));\n    if (p == NULL) return head;\n    p->data = val;\n    p->next = NULL;\n    if (head == NULL) return p;\n    NODE *pr = head;\n    while (pr->next != NULL) pr = pr->next;\n    pr->next = p;\n    return head;\n}\n\nNODE *DeleteNode(NODE *head, int val) {\n    NODE *p = head, *pr = NULL;\n    while (p != NULL && p->data != val) {\n        pr = p;\n        p = p->next;\n    }\n    if (p == NULL) return head;\n    if (pr == NULL) head = p->next;\n    else pr->next = p->next;\n    free(p);\n    return head;\n}\n\nvoid FreeList(NODE *head) {\n    NODE *p;\n    while (head != NULL) {\n        p = head;\n        head = head->next;\n        free(p);\n    }\n}\n\nint main(void) {\n    NODE *head = NULL, *p;\n    int n, i, x, del;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        head = AppendNode(head, x);\n    }\n    scanf(\"%d\", &del);\n    head = DeleteNode(head, del);\n    if (head == NULL) {\n        printf(\"EMPTY\\n\");\n    } else {\n        for (p = head; p != NULL; p = p->next) {\n            if (p != head) printf(\" \");\n            printf(\"%d\", p->data);\n        }\n        printf(\"\\n\");\n    }\n    FreeList(head);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct link {\n    int data;\n    struct link *next;\n} NODE;\n\nint main(void) {\n    // 请实现单向链表尾插建表、删除指定节点、打印与释放\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\n10 20 30 40\n20\n",
              "expectedOutput": "10 30 40",
              "note": "删除中间节点"
            },
            {
              "input": "3\n10 20 30\n10\n",
              "expectedOutput": "20 30",
              "note": "删除头节点"
            },
            {
              "input": "1\n5\n5\n",
              "expectedOutput": "EMPTY",
              "note": "删成空表"
            }
          ],
          "note": "机试压轴高频模板！务必熟练掌握：① 建表时新节点 <code>p-&gt;next = NULL</code>；② 删头节点时更新 <code>head = p-&gt;next</code>；③ 释放整表时先保存 <code>next</code> 再 <code>free(p)</code>。"
        }
      ]
    }
  ]
};
