/* 苏小红《C语言程序设计（第4版）》第 2～12 章教材例题库 v3（独立完整题干，全部 GCC 实测通过） */
window.STUDY_C_BOOK = {
  "title": "C 语言程序设计",
  "subtitle": "苏小红《C语言程序设计（第4版）》第 2～12 章 57 道带编号教材例题，按章练习；每章末题直达对应课后题",
  "chapters": [
    {
      "chNum": 2,
      "id": "c_ch2",
      "title": "第 2 章 基本数据类型",
      "exChapterId": "c_ch2",
      "examples": [
        {
          "id": "cex-2-1b",
          "label": "例 2.1b",
          "title": "定义并初始化整型、实型、字符型变量并屏幕输出",
          "stemHtml": "<p><strong>题目要求：</strong>编写一个完整的 C 程序，在 <code>main()</code> 函数中依次定义并初始化三个变量：整型变量 <code>int a = 1;</code>、单精度实型变量 <code>float b = 2.5f;</code>、字符型变量 <code>char c = 'A';</code>，然后分别用 <code>%d</code>、<code>%f</code>、<code>%c</code> 输出它们的值，并在最后输出一行结束提示语。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 4 行，严格按以下格式（注意等号两侧各有一个空格）：<br>第 1 行：<code>a = 1</code><br>第 2 行：<code>b = 2.500000</code>（<code>%f</code> 默认输出 6 位小数）<br>第 3 行：<code>c = A</code><br>第 4 行：<code>End of program</code></p>",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 1;\n    float b = 2.5f;\n    char c = 'A';\n    printf(\"a = %d\\n\", a);\n    printf(\"b = %f\\n\", b);\n    printf(\"c = %c\\n\", c);\n    printf(\"End of program\\n\");\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 定义并初始化 a=1, b=2.5f, c='A'，依次用 %d, %f, %c 输出并打印 End of program\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "a = 1\nb = 2.500000\nc = A\nEnd of program",
              "note": "%f 默认输出6位小数"
            }
          ],
          "note": "<code>#include &lt;stdio.h&gt;</code> 是编译预处理命令，末尾<strong>不加分号</strong>；<code>%f</code> 未指定精度时默认输出 <strong>6 位小数</strong>。",
          "mergedNote": "承接例 2.1a"
        },
        {
          "id": "cex-2-2",
          "label": "例 2.2",
          "title": "用 sizeof 计算并显示各基本数据类型所占字节数",
          "stemHtml": "<p><strong>题目要求：</strong>使用 C 语言内置运算符 <code>sizeof</code>，分别计算并输出当前编译环境下 <code>char</code>、<code>short</code>、<code>int</code>、<code>long long</code>、<code>float</code>、<code>double</code> 这 6 种基本数据类型各自占用的内存字节数。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 6 行，每行格式为 <code>类型名: 字节数</code>（冒号后有一个空格），按顺序依次为：<br><code>char: 1</code><br><code>short: 2</code><br><code>int: 4</code><br><code>long long: 8</code><br><code>float: 4</code><br><code>double: 8</code></p>\n<p><strong>说明：</strong>建议把 <code>sizeof(...)</code> 的返回值强转为 <code>(int)</code> 后用 <code>%d</code> 输出，以兼容不同编译器平台。</p>",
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
        },
        {
          "id": "cex-2-3",
          "label": "例 2.3",
          "title": "单精度 float 与双精度 double 有效数字截断对比",
          "stemHtml": "<p><strong>题目要求：</strong>验证单精度浮点数 <code>float</code> 与双精度浮点数 <code>double</code> 的有效数字精度差异：将科学计数法实数常量 <code>123456.789e4</code> 分别赋给 <code>float a</code>（写成 <code>123456.789e4f</code>）和 <code>double b</code>，再用 <code>%f</code> 分两行输出两者的实际存储值。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 2 行，均为默认 6 位小数的 <code>%f</code> 输出：<br>第 1 行输出 <code>float a</code> 的值（约在第 8 位起发生舍入失真：<code>1234567936.000000</code>）<br>第 2 行输出 <code>double b</code> 的值（精确保持：<code>1234567890.000000</code>）</p>",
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
      "chNum": 3,
      "id": "c_ch3",
      "title": "第 3 章 基本算术运算",
      "exChapterId": "c_ch3",
      "examples": [
        {
          "id": "cex-3-1",
          "label": "例 3.1",
          "title": "拆分三位整数的百位、十位、个位并求和",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入一个三位正整数 <code>x</code>（例如 <code>153</code>），利用整数除法 <code>/</code> 和求余运算符 <code>%</code> 分别拆出它的百位数字 <code>b2</code>、十位数字 <code>b1</code>、个位数字 <code>b0</code>，并计算三位数字之和 <code>sum = b2 + b1 + b0</code>。</p>\n<p><strong>输入格式：</strong>一行，输入一个三位正整数 <code>x</code>（100 ≤ x ≤ 999）。</p>\n<p><strong>输出格式：</strong>一行，严格按格式 <code>b2 = 百位, b1 = 十位, b0 = 个位, sum = 数字和</code> 输出（等号两侧各一空格，逗号后一空格）。例如输入 <code>153</code> 时输出：<code>b2 = 1, b1 = 5, b0 = 3, sum = 9</code>。</p>",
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
        },
        {
          "id": "cex-3-5",
          "label": "例 3.5",
          "title": "使用 const 常量定义 PI，输入半径计算圆周长和面积",
          "stemHtml": "<p><strong>题目要求：</strong>使用 <code>const double PI = 3.14159;</code> 定义圆周率常量。从键盘输入圆的半径 <code>r</code>（双精度浮点型 <code>double</code>），编程计算并输出该圆的周长（<code>2 * PI * r</code>）和面积（<code>PI * r * r</code>）。</p>\n<p><strong>输入格式：</strong>一行，输入一个正实数 <code>r</code>（使用 <code>%lf</code> 读入）。</p>\n<p><strong>输出格式：</strong>共输出 2 行，结果均保留 2 位小数（<code>%.2f</code>）：<br>第 1 行：<code>circumference = 周长</code><br>第 2 行：<code>area = 面积</code></p>",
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
          "note": "切记 <code>double</code> 在 <code>scanf</code> 中必须用 <code>%lf</code>，而 <code>printf</code> 中 <code>%f</code> 即可输出 <code>float</code> 和 <code>double</code>。",
          "mergedNote": "承接例 3.2～3.4"
        },
        {
          "id": "cex-3-6",
          "label": "例 3.6",
          "title": "强制类型转换运算符与整数除法对比",
          "stemHtml": "<p><strong>题目要求：</strong>验证强制类型转换运算符与整数除法的区别：定义整型变量 <code>int m = 5;</code>，依次计算并输出 <code>m / 2</code>、<code>(float)(m / 2)</code>、<code>(float)m / 2</code> 的结果，最后再输出一次变量 <code>m</code> 本身的值，观察强制类型转换不会改变原变量类型与数值。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 4 行，浮点结果均保留 2 位小数：<br>第 1 行：<code>m/2 = 2</code><br>第 2 行：<code>(float)(m/2) = 2.00</code><br>第 3 行：<code>(float)m/2 = 2.50</code><br>第 4 行：<code>m = 5</code></p>",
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
        },
        {
          "id": "cex-3-7",
          "label": "例 3.7",
          "title": "海伦公式与 sqrt() 计算三角形面积",
          "stemHtml": "<p><strong>题目要求：</strong>已知三角形的三条边长 <code>a</code>、<code>b</code>、<code>c</code>（保证输入能构成合法三角形），使用海伦公式计算三角形面积：先求半周长 <code>s = (a + b + c) / 2.0</code>，再由 <code>area = sqrt(s * (s - a) * (s - b) * (s - c))</code> 求得面积。</p>\n<p><strong>输入格式：</strong>一行，输入三个正实数 <code>a</code>、<code>b</code>、<code>c</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>area = 面积</code> 输出，面积保留 2 位小数（<code>%.2f</code>）。例如输入 <code>3 4 5</code> 输出 <code>area = 6.00</code>。</p>\n<p><strong>说明：</strong>调用平方根函数 <code>sqrt()</code> 须包含头文件 <code>&lt;math.h&gt;</code>。</p>",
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
      "chNum": 4,
      "id": "c_ch4",
      "title": "第 4 章 键盘输入和屏幕输出",
      "exChapterId": "c_ch4",
      "examples": [
        {
          "id": "cex-4-2",
          "label": "例 4.2",
          "title": "大写英文字母转小写并输出字符及其十进制 ASCII 码",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入一个大写英文字母（<code>'A'</code>～<code>'Z'</code>），将其转换为对应的小写英文字母（利用 ASCII 码差值 <code>+32</code> 或 <code>+'a'-'A'</code>），然后同时输出转换后的小写字符及其十进制 ASCII 码值。</p>\n<p><strong>输入格式：</strong>一行，输入一个大写英文字母（建议用 <code>scanf(\" %c\", &amp;ch)</code> 跳过可能的前导空白）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>小写字母, ASCII码</code> 输出（逗号后有一个空格）。例如输入 <code>B</code>，输出 <code>b, 98</code>。</p>",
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
          "note": "<code>printf(\"%c\", ch)</code> 等价于 <code>putchar(ch)</code>；但 <code>printf(\"%d\", ch)</code> 可直接打印其十进制 ASCII 码。",
          "mergedNote": "承接例 4.1"
        },
        {
          "id": "cex-4-3",
          "label": "例 4.3",
          "title": "域宽与精度修饰符 %7.2f 格式化输出对照",
          "stemHtml": "<p><strong>题目要求：</strong>使用 <code>const double PI = 3.14159;</code>，从键盘输入圆半径 <code>r</code>，计算圆周长 <code>circum = 2 * PI * r</code> 和面积 <code>area = PI * r * r</code>，并按 3 种不同 <code>printf</code> 域宽/精度格式对照输出。</p>\n<p><strong>输入格式：</strong>一行，输入一个正实数 <code>r</code>。</p>\n<p><strong>输出格式：</strong>共输出 3 行（注意标签后的空格数以及逗号后 1 个空格）：<br>第 1 行（默认 6 位小数）：<code>default: %.6f, %.6f</code><br>第 2 行（总宽 7 列、保留 2 位小数，右对齐）：<code>width7:  %7.2f, %7.2f</code>（<code>width7:</code> 后有 2 个空格）<br>第 3 行（总宽 7 列、四舍五入取整 0 位小数）：<code>round0:  %7.0f, %7.0f</code>（<code>round0:</code> 后有 2 个空格）</p>",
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
        },
        {
          "id": "cex-4-4",
          "label": "例 4.4",
          "title": "scanf 输入域宽 %2d 与忽略修饰符 %*2d 实战",
          "stemHtml": "<p><strong>题目要求：</strong>练习 <code>scanf</code> 的字段宽度限制（<code>%2d</code>）与赋值抑制符（<code>%*2d</code>）：从键盘输入一串 6 位连续数字（例如 <code>123456</code>），要求用一条 <code>scanf(\"%2d%*2d%2d\", &amp;a, &amp;b)</code> 语句截取前 2 位存入整型变量 <code>a</code>、跳过中间 2 位、再截取最后 2 位存入整型变量 <code>b</code>，并输出 <code>a</code> 和 <code>b</code>。</p>\n<p><strong>输入格式：</strong>一行，输入一个 6 位连续数字串（如 <code>123456</code>）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>a = 整数1, b = 整数2</code> 输出。例如输入 <code>123456</code> 时输出 <code>a = 12, b = 56</code>。</p>",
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
        },
        {
          "id": "cex-4-6",
          "label": "例 4.6",
          "title": "用 \" %c\" 彻底解决先后输入 int、char、float 时的回车残留问题",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘依次输入一个整型数据 <code>a</code>、一个可见字符 <code>b</code> 和一个单精度实型数据 <code>c</code>（三项之间可能用换行符分隔，也可能用空格分隔）。要求正确处理读入字符前缓冲区可能残留的换行/空格字符（在 <code>%c</code> 前加空格写成 <code>\" %c\"</code>），避免字符变量误读到回车符。</p>\n<p><strong>输入格式：</strong>分 3 行或同行空格依次输入：1 个整数 <code>a</code>、1 个非空白字符 <code>b</code>、1 个浮点数 <code>c</code>。</p>\n<p><strong>输出格式：</strong>共输出 3 行（浮点数保留 2 位小数）：<br>第 1 行：<code>integer: 整数值</code><br>第 2 行：<code>character: 字符</code><br>第 3 行：<code>float: 浮点值</code></p>",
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
          "note": "养成条件反射：只要前面有数值输入、后面要读非空白字符，一律写 <code>scanf(\" %c\", &amp;b)</code>。",
          "mergedNote": "承接例 4.5"
        }
      ]
    },
    {
      "chNum": 5,
      "id": "c_ch5",
      "title": "第 5 章 选择控制结构",
      "exChapterId": "c_ch5",
      "examples": [
        {
          "id": "cex-5-3",
          "label": "例 5.3",
          "title": "使用条件运算符 ?: 求两整数的最大值",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入两个整数 <code>a</code> 和 <code>b</code>，要求使用 C 语言的条件运算符（三目运算符 <code>a &gt; b ? a : b</code>）求出两数中的较大值并输出。</p>\n<p><strong>输入格式：</strong>一行，输入两个整数 <code>a</code> 和 <code>b</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>max = 较大值</code> 输出。例如输入 <code>3 5</code> 输出 <code>max = 5</code>。</p>",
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
          "note": "条件运算符优先级高于赋值运算符，但低于关系/算术运算符，复杂嵌套建议加圆括号。",
          "mergedNote": "承接例 5.1～5.2"
        },
        {
          "id": "cex-5-4",
          "label": "例 5.4",
          "title": "多分支求解一元二次方程全部 4 种情况（含共轭复根）",
          "stemHtml": "<p><strong>题目要求：</strong>编程求解一元二次方程 <code>ax² + bx + c = 0</code> 的根，需完整处理以下 4 种情况（浮点判零阈值取 <code>EPS = 1e-6</code>，判别式 <code>disc = b*b - 4*a*c</code>，令 <code>p = -b/(2*a)</code>、<code>q = sqrt(fabs(disc))/(2*a)</code>）：<br>1. 若 <code>fabs(a) &lt;= EPS</code>，不是一元二次方程；<br>2. 若 <code>fabs(disc) &lt;= EPS</code>，有两个相等实根 <code>x1 = x2 = p</code>；<br>3. 若 <code>disc &gt; EPS</code>，有两个不等实根 <code>x1 = p + q</code>、<code>x2 = p - q</code>；<br>4. 若 <code>disc &lt; -EPS</code>，有一对共轭复根 <code>p ± |q|i</code>。</p>\n<p><strong>输入格式：</strong>一行，输入三个实数 <code>a</code>、<code>b</code>、<code>c</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，所有数值保留 2 位小数，严格对应上述 4 种情况输出：<br>• 非二次方程：<code>It is not a quadratic equation!</code><br>• 等实根：<code>x1=x2=%.2f</code><br>• 不等实根：<code>x1=%.2f,x2=%.2f</code><br>• 共轭复根：<code>x1=%.2f+%.2fi,x2=%.2f-%.2fi</code>（虚部取 <code>fabs(q)</code>）</p>",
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
        },
        {
          "id": "cex-5-6",
          "label": "例 5.6",
          "title": "switch 实现浮点计算器（支持 */x/X 乘号与任意空格）",
          "stemHtml": "<p><strong>题目要求：</strong>使用 <code>switch</code> 语句编写一个支持加（<code>+</code>）、减（<code>-</code>）、乘（支持 <code>*</code>、<code>x</code>、<code>X</code> 三种符号）、除（<code>/</code>）的四则运算浮点计算器。运算符前后允许存在任意空格，除法需判断除数 <code>fabs(b) &lt;= 1e-7</code> 防止除零错误，其余未知字符判为非法运算符。</p>\n<p><strong>输入格式：</strong>一行，按 <code>数1 运算符 数2</code> 格式输入（例如 <code>3.5 x 2</code> 或 <code>10 / 0</code>，用 <code>scanf(\"%lf %c %lf\", &amp;a, &amp;op, &amp;b)</code> 读入）。</p>\n<p><strong>输出格式：</strong>一行：<br>• 正常运算结果保留 2 位小数（<code>%.2f</code>）；<br>• 除数为 0 时输出：<code>Division by zero!</code><br>• 非法运算符时输出：<code>Invalid operator!</code></p>",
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
          "note": "浮点判断除零不能写 <code>0 == b</code>，应改为 <code>fabs(b) &lt;= 1e-7</code>。",
          "mergedNote": "承接例 5.5"
        },
        {
          "id": "cex-5-7",
          "label": "例 5.7",
          "title": "三角形类型判定（并列 if 处理等腰直角 + 先等边后等腰）",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入三个正实数 <code>a</code>、<code>b</code>、<code>c</code> 作为三条边长，编程判定它们能否构成三角形以及具体属于哪类三角形（浮点数相等判断精度取 <code>EPS = 1e-1</code>）：<br>1. 首先判断是否满足任意两边之和大于第三边；不满足则不能构成三角形；<br>2. 能构成三角形时：三边近似相等为等边（<code>Equilateral</code>），否则任意两边近似相等为等腰（<code>Isosceles</code>）；<br>3. 并列判断是否满足勾股定理（如 <code>fabs(a*a + b*b - c*c) &lt;= EPS</code> 等三者之一），若是则附加直角（<code>Right</code>），例如等腰直角三角形应同时输出 <code>Isosceles Right triangle</code>；<br>4. 若以上特殊性质都不满足，则为一般三角形（<code>General</code>）。</p>\n<p><strong>输入格式：</strong>一行，输入三个正实数 <code>a</code>、<code>b</code>、<code>c</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，严格按以下英文短语之一输出：<br>• <code>Not a triangle</code><br>• <code>Equilateral triangle</code><br>• <code>Isosceles triangle</code><br>• <code>Right triangle</code><br>• <code>Isosceles Right triangle</code><br>• <code>General triangle</code></p>",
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
          "stemHtml": "<p><strong>题目要求：</strong>输入一个百分制整型成绩 <code>score</code>，使用 <code>switch</code> 语句将其转换为五级制成绩并输出：90～100 为 <code>A</code>，80～89 为 <code>B</code>，70～79 为 <code>C</code>，60～69 为 <code>D</code>，0～59 为 <code>E</code>；若 <code>score &lt; 0</code> 或 <code>score &gt; 100</code>，必须先拦截并报错（注意：直接用 <code>score / 10</code> 会导致 <code>-9～-1</code> 整除得 0 误判为 E、<code>101～109</code> 整除得 10 误判为 A！）。</p>\n<p><strong>输入格式：</strong>一行，输入一个整数 <code>score</code>。</p>\n<p><strong>输出格式：</strong>一行，合法成绩输出单个大写字母 <code>A</code> / <code>B</code> / <code>C</code> / <code>D</code> / <code>E</code>，越界成绩输出 <code>Input error!</code>。</p>",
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
          "title": "检查 scanf 返回值拦截非法输入求两数最大值",
          "stemHtml": "<p><strong>题目要求：</strong>练习利用 <code>scanf</code> 的返回值检测键盘输入是否合法：程序期望从键盘读入 2 个整数 <code>a</code> 和 <code>b</code>，若 <code>scanf(\"%d %d\", &amp;a, &amp;b)</code> 的返回值等于 2，说明输入合法，输出两数中的较大值；若返回值不等于 2（例如输入了字母或小数导致格式不匹配），则输出输入错误提示。</p>\n<p><strong>输入格式：</strong>一行，输入任意待测数据（可能为合法两整数，也可能含字母或小数）。</p>\n<p><strong>输出格式：</strong>一行：输入合法时输出 <code>max = 较大值</code>；不合法时输出 <code>Input error!</code>。</p>",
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
          "note": "检验 <code>scanf</code> 返回值是写出健壮多组输入循环（如 <code>while (scanf(...) == 2)</code>）的必备基本功。",
          "mergedNote": "承接例 5.9"
        },
        {
          "id": "cex-5-11",
          "label": "例 5.11",
          "title": "逻辑运算与按位运算对比（含 ~12 补码演示）",
          "stemHtml": "<p><strong>题目要求：</strong>对比 C 语言的逻辑运算符（<code>!</code>、<code>||</code>、<code>&amp;&amp;</code>）与按位运算符（<code>~</code>、<code>|</code>、<code>&amp;</code>）的区别：定义 <code>short x = 12, y = 8;</code>，第 1 行依次输出 <code>!x</code>、<code>x || y</code>、<code>x &amp;&amp; y</code>，第 2 行依次输出 <code>(short)(~x)</code>、<code>(short)(x | y)</code>、<code>(short)(x &amp; y)</code>。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 2 行，每行 3 个整数以单个空格分隔：<br>第 1 行：<code>0 1 1</code><br>第 2 行：<code>-13 12 8</code>（12 的补码按位取反为 -13）</p>",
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
      "chNum": 6,
      "id": "c_ch6",
      "title": "第 6 章 循环控制结构",
      "exChapterId": "c_ch6",
      "examples": [
        {
          "id": "cex-6-1",
          "label": "例 6.1",
          "title": "累加求和 1 + 2 + ... + n（for / while / do-while 对比）",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入一个正整数 <code>n</code>，使用循环结构计算等差数列前 <code>n</code> 项和 <code>sum = 1 + 2 + ... + n</code> 并输出结果。</p>\n<p><strong>输入格式：</strong>一行，输入一个正整数 <code>n</code>（1 ≤ n ≤ 10000）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>sum = 和</code> 输出。例如输入 <code>100</code> 时输出 <code>sum = 5050</code>。</p>",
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
        },
        {
          "id": "cex-6-4",
          "label": "例 6.4",
          "title": "计算阶乘和 1! + 2! + ... + n!（递推优化单层循环）",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入一个正整数 <code>n</code>（1 ≤ n ≤ 20），编程计算阶乘之和 <code>sum = 1! + 2! + 3! + ... + n!</code>。要求利用递推关系 <code>p *= i</code> 在单层循环内高效求解，并使用 <code>long long</code> 防止阶乘溢出。</p>\n<p><strong>输入格式：</strong>一行，输入一个正整数 <code>n</code>（1 ≤ n ≤ 20）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>sum = 阶乘和</code> 输出（使用 <code>%lld</code>）。例如输入 <code>4</code> 输出 <code>sum = 33</code>，输入 <code>10</code> 输出 <code>sum = 4037913</code>。</p>",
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
          "note": "如果用双重嵌套循环写，切记内层每次开始前必须把 <code>p = 1</code> 放在<strong>外层循环体内、内层循环前</strong>重置！",
          "mergedNote": "承接例 6.2～6.3"
        },
        {
          "id": "cex-6-5",
          "label": "例 6.5",
          "title": "嵌套循环执行过程跟踪（外 3 × 内 4）",
          "stemHtml": "<p><strong>题目要求：</strong>编写一个两层嵌套 <code>for</code> 循环，外层变量 <code>i</code> 从 0 变化到 2（共 3 轮），内层变量 <code>j</code> 从 0 变化到 3（共 4 轮），按行打印每轮外层 <code>i</code> 对应的所有内层 <code>j</code> 值，直观展示嵌套循环的执行轨迹。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 3 行，每行格式为 <code>i=外层值: j=0 j=1 j=2 j=3</code>（冒号及每个 <code>j=...</code> 前均有一个空格）。</p>",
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
        },
        {
          "id": "cex-6-9",
          "label": "例 6.9",
          "title": "确定性猜数模拟：遇非法字符自动清空缓冲区并限 10 次猜测",
          "stemHtml": "<p><strong>题目要求：</strong>编写一个具备输入容错能力的猜数模拟程序：先读入目标秘密整数 <code>magic</code>，随后循环读入用户的猜测整数 <code>guess</code>（最多允许合法猜测 <strong>10 次</strong>，猜中或满 10 次即结束）：<br>• 若某次输入不是合法整数（<code>scanf(\"%d\", &amp;guess) != 1</code>），必须用 <code>while ((ch = getchar()) != '\\n' &amp;&amp; ch != EOF);</code> 清空该行残留非法字符并重新读入，<strong>且不计入猜测次数</strong>；<br>• 每次合法猜测将计数器 <code>counter</code> 加 1：若 <code>guess &gt; magic</code> 输出 <code>Too big</code>；若 <code>guess &lt; magic</code> 输出 <code>Too small</code>；若猜中输出 <code>Right</code> 并结束循环。<br>• 循环结束后输出最终的合法猜测总次数。</p>\n<p><strong>输入格式：</strong>第 1 行输入目标整数 <code>magic</code>；之后若干行每行输入一个猜测（中间可能夹杂如 <code>abc</code> 的非法字符串行）。</p>\n<p><strong>输出格式：</strong>每次合法猜测输出一行 <code>Too big</code> / <code>Too small</code> / <code>Right</code>；最后一行输出 <code>counter = 合法猜测次数</code>。</p>",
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
          "note": "掌握 <code>while (getchar() != '\\n')</code> 这句标准清缓冲写法（无需依赖非标准的 <code>fflush(stdin)</code>），可移植性 100%！",
          "mergedNote": "浓缩例 6.6～6.10"
        },
        {
          "id": "cex-6-12",
          "label": "例 6.12",
          "title": "break 与 continue 处理含负数序列行为对比",
          "stemHtml": "<p><strong>题目要求：</strong>对比 <code>break</code> 与 <code>continue</code> 在循环中的行为差异：从键盘输入 5 个整数存入数组，分两遍遍历这 5 个整数：<br>1. 第一遍遇到负数时执行 <code>break</code>（立刻终止整轮遍历），输出终止前的所有非负整数；<br>2. 第二遍遇到负数时执行 <code>continue</code>（仅跳过当前负数），输出全部非负整数。</p>\n<p><strong>输入格式：</strong>一行，输入 5 个整数，以空格分隔（例如 <code>10 -10 20 -20 30</code>）。</p>\n<p><strong>输出格式：</strong>共输出 2 行（冒号后每个输出数字前带一个空格；若无数字则冒号后不加空格直接换行）：<br>第 1 行：<code>break: ...</code><br>第 2 行：<code>continue: ...</code></p>",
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
          "note": "一眼记住：<code>break</code> 断全局，<code>continue</code> 跳本次。",
          "mergedNote": "对比含例 6.11"
        },
        {
          "id": "cex-6-13",
          "label": "例 6.13",
          "title": "穷举法经典实例：韩信点兵（标志变量 find）",
          "stemHtml": "<p><strong>题目要求：</strong>用穷举法求解经典“韩信点兵”问题：求满足以下全部同余条件的<strong>最小正整数</strong> <code>x</code>：<br>• 5 人一排多 1 人（<code>x % 5 == 1</code>）<br>• 6 人一排多 5 人（<code>x % 6 == 5</code>）<br>• 7 人一排多 4 人（<code>x % 7 == 4</code>）<br>• 11 人一排多 10 人（<code>x % 11 == 10</code>）</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>x = 最小正整数解</code> 输出（正确结果为 <code>x = 2111</code>）。</p>",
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
        },
        {
          "id": "cex-6-14",
          "label": "例 6.14",
          "title": "类型溢出排错：累加自然数立方和直至 ≥ 1000000",
          "stemHtml": "<p><strong>题目要求：</strong>从 1 开始依次累加自然数的立方和 <code>sum = 1³ + 2³ + 3³ + ... + i³</code>，编程求出当累加和<strong>首次大于等于 1000000</strong> 时，一共累加了多少项（即此时的 <code>i</code>）。注意选用 <code>int</code> 或 <code>long long</code> 存储 <code>sum</code>，避免原书错例中 <code>short</code> 溢出导致死循环。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>count = 项数</code> 输出（正确结果为 <code>count = 45</code>）。</p>",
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
          "stemHtml": "<p><strong>题目要求：</strong>使用沃利斯（Wallis）公式 <code>π / 2 = (2/1)×(2/3) × (4/3)×(4/5) × ... × (n/(n-1))×(n/(n+1))</code> 近似计算圆周率 <code>π</code>：令偶数 <code>n</code> 从 2 取到 100（步长为 2，共 50 组），将每项 <code>(double)(n * n) / ((double)(n - 1) * (n + 1))</code> 累乘到 <code>result</code>（初值 1.0），最终输出 <code>2.0 * result</code>。注意必须转为浮点除法，避免整数除法截断导致结果恒为 2。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>pi = 圆周率近似值</code> 输出，保留 6 位小数（正确结果为 <code>pi = 3.126079</code>）。</p>",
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
      "chNum": 7,
      "id": "c_ch7",
      "title": "第 7 章 函数与模块化程序设计",
      "exChapterId": "c_ch7",
      "examples": [
        {
          "id": "cex-7-4",
          "label": "例 7.4",
          "title": "复用阶乘函数 Fact() 计算组合数 C(m, k)",
          "stemHtml": "<p><strong>题目要求：</strong>编写计算阶乘的子函数 <code>long long Fact(int n)</code>，在 <code>main()</code> 中读入两个整数 <code>m</code> 和 <code>k</code>（要求合法范围为 <code>0 ≤ k ≤ m ≤ 20</code>），复用 <code>Fact()</code> 计算并输出组合数 <code>C(m, k) = m! / (k! * (m - k)!)</code>。若输入不满足 <code>m &gt;= 0 &amp;&amp; k &gt;= 0 &amp;&amp; k &lt;= m</code>，则报错拦截。</p>\n<p><strong>输入格式：</strong>一行，输入两个整数 <code>m</code> 和 <code>k</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行：输入合法时输出 <code>p = 组合数值</code>；输入非法时输出 <code>Input error!</code>。</p>",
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
          "note": "函数设计核心原则：规模小、功能单一、高内聚低耦合、入口验参、出参/返回值清晰。",
          "mergedNote": "复用例 7.1～7.3"
        },
        {
          "id": "cex-7-5",
          "label": "例 7.5",
          "title": "用递归方法计算整数 n 的阶乘",
          "stemHtml": "<p><strong>题目要求：</strong>编写一个<strong>递归函数</strong> <code>long long Fact(int n)</code> 计算非负整数 <code>n</code> 的阶乘（规定 <code>0! = 1</code>、<code>1! = 1</code>，当 <code>n &gt; 1</code> 时递归返回 <code>n * Fact(n - 1)</code>；当 <code>n &lt; 0</code> 时返回 <code>-1</code> 表示非法数据）。在 <code>main()</code> 中读入整数 <code>n</code> 并输出结果或错误提示。</p>\n<p><strong>输入格式：</strong>一行，输入一个整数 <code>n</code>（n ≤ 20，可能为负数）。</p>\n<p><strong>输出格式：</strong>一行：若 <code>n &lt; 0</code> 输出 <code>data error!</code>；否则按格式 <code>n! = 阶乘值</code> 输出（例如输入 <code>5</code> 输出 <code>5! = 120</code>，输入 <code>0</code> 输出 <code>0! = 1</code>）。</p>",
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
          "title": "递归计算 Fibonacci 数列并用全局变量统计递归调用次数",
          "stemHtml": "<p><strong>题目要求：</strong>定义 Fibonacci 数列：<code>Fib(0) = 0</code>，<code>Fib(1) = 1</code>，<code>Fib(n) = Fib(n - 1) + Fib(n - 2)</code>（<code>n ≥ 2</code>）。编写递归函数 <code>long long Fib(int n)</code>，并利用全局变量 <code>int count</code> 统计计算 <code>Fib(n)</code> 一共触发了多少次 <code>Fib()</code> 函数调用（每次进入 <code>Fib</code> 函数体时 <code>count++</code>）。</p>\n<p><strong>输入格式：</strong>一行，输入一个非负整数 <code>n</code>（0 ≤ n ≤ 30）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>Fib(n) = 数值, count = 递归调用总次数</code> 输出。例如输入 <code>5</code> 输出 <code>Fib(5) = 5, count = 15</code>。</p>",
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
          "note": "注意每次计算新一轮前务必将全局变量 <code>count = 0</code> 清零；全局变量会破坏封装性，平时应尽量少用。",
          "mergedNote": "进阶含例 7.6"
        },
        {
          "id": "cex-7-8",
          "label": "例 7.8",
          "title": "单向值传递反例：Swap(int a, int b) 无法交换主函数实参",
          "stemHtml": "<p><strong>题目要求：</strong>验证 C 语言函数参数的<strong>单向值传递</strong>特性：编写普通值传递函数 <code>void Swap(int a, int b)</code>，在函数内部交换形参 <code>a</code> 与 <code>b</code> 的值并打印 <code>In Swap(): a=..., b=...</code>；在 <code>main()</code> 中读入两个整数 <code>a</code> 和 <code>b</code>，调用 <code>Swap(a, b)</code> 后再打印 <code>In main(): a=..., b=...</code>，观察主调函数中的实参并未被交换。</p>\n<p><strong>输入格式：</strong>一行，输入两个整数 <code>a</code> 和 <code>b</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>共输出 2 行：<br>第 1 行：<code>In Swap(): a=交换后a, b=交换后b</code><br>第 2 行：<code>In main(): a=原a, b=原b</code></p>",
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
          "title": "利用 static 静态局部变量跨次调用累积计算 1!～n!",
          "stemHtml": "<p><strong>题目要求：</strong>利用<strong>静态局部变量</strong>（<code>static long long p = 1;</code>）在函数退出后依然保留数值的特性，编写函数 <code>long long Func(int n)</code>：每次调用时执行 <code>p *= n; return p;</code>。在 <code>main()</code> 中输入正整数 <code>n</code>，循环令 <code>i</code> 从 1 到 <code>n</code> 依次调用 <code>Func(i)</code>，逐行输出 <code>1!</code> 到 <code>n!</code>。</p>\n<p><strong>输入格式：</strong>一行，输入一个正整数 <code>n</code>（1 ≤ n ≤ 20）。</p>\n<p><strong>输出格式：</strong>共输出 <code>n</code> 行，第 <code>i</code> 行按格式 <code>i! = 阶乘值</code> 输出（例如输入 <code>3</code> 输出 <code>1! = 1</code>、<code>2! = 2</code>、<code>3! = 6</code>）。</p>",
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
          "note": "机试选择题/读程序写结果题超爱考 <code>static</code> 局部变量！牢记：<strong>只初始化一次，退出函数保留原值</strong>。",
          "mergedNote": "对比含例 7.9"
        }
      ]
    },
    {
      "chNum": 8,
      "id": "c_ch8",
      "title": "第 8 章 数组和算法基础",
      "exChapterId": "c_ch8",
      "examples": [
        {
          "id": "cex-8-3",
          "label": "例 8.3",
          "title": "二维数组查表法求某年某月天数（含闰年与非法月份拦截）",
          "stemHtml": "<p><strong>题目要求：</strong>使用二维数组 <code>int days[2][12]</code> 预先存放平年（第 0 行）和闰年（第 1 行）每个月的天数。从键盘输入年份 <code>year</code> 和月份 <code>month</code>：若月份不在 1～12 范围内输出非法提示；否则判定闰年（能被 4 整除且不能被 100 整除，或能被 400 整除），直接通过查表 <code>days[leap][month - 1]</code> 输出该月天数。</p>\n<p><strong>输入格式：</strong>一行，输入两个整数 <code>year</code> 和 <code>month</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行：月份合法时输出该月天数整数（如 <code>29</code>）；月份越界时输出 <code>Invalid month</code>。</p>",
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
          "note": "先校验 <code>month</code> 在 <code>1..12</code> 内防止下标越界，再将布尔值 <code>leap</code> 直接作为行下标，代码极其精炼！",
          "mergedNote": "升级含例 8.1"
        },
        {
          "id": "cex-8-6",
          "label": "例 8.6",
          "title": "数组传参 + 负值结束输入，求全班人数与最高分",
          "stemHtml": "<p><strong>题目要求：</strong>使用模块化函数与数组传参统计全班成绩：编写 <code>int ReadScore(int score[])</code> 读入若干个非负整数成绩（最多 40 人，遇到负数时停止读入，负数不计入人数），返回实际读入人数 <code>n</code>；再编写 <code>int FindMax(int score[], int n)</code> 返回这 <code>n</code> 个成绩中的最高分。</p>\n<p><strong>输入格式：</strong>一行，输入若干个非负整数成绩，最后以一个负整数（如 <code>-1</code>）作为结束标志，数之间以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>n=人数, max=最高分</code> 输出（逗号后一空格，等号两侧无空格）。例如输入 <code>80 100 90 60 -1</code> 输出 <code>n=4, max=100</code>。</p>",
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
          "note": "打擂台求最值时，初值永远取 <code>max = score[0]</code>（不要随便设 <code>0</code>，防止全负数数据出错！）。",
          "mergedNote": "承接例 8.4～8.5"
        },
        {
          "id": "cex-8-8",
          "label": "例 8.8",
          "title": "选择法排序：按成绩降序并将学号同步随分数输出",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入若干名学生的“学号 成绩”记录（最多 40 人，学号为正长整型、成绩为非负整型；当读到学号 ≤ 0 或成绩 &lt; 0 如 <code>-1 -1</code> 时停止输入）。编写选择排序函数 <code>void DataSort(int score[], long num[], int n)</code>，按成绩从高到低降序排列，注意交换成绩时必须<strong>同步交换对应的学号</strong>，最后按排序结果逐行输出。</p>\n<p><strong>输入格式：</strong>若干行，每行输入 <code>学号 成绩</code>，最后一行输入 <code>-1 -1</code> 表示结束。</p>\n<p><strong>输出格式：</strong>共输出 <code>n</code> 行，按成绩降序每行输出 <code>学号 成绩</code>（单个空格分隔）。</p>",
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
          "note": "交换两数必须借助临时变量 <code>temp</code>（空瓶原理），且平行数组 <code>score[]</code> 与 <code>num[]</code> 必须同步交换。",
          "mergedNote": "进阶含例 8.7"
        },
        {
          "id": "cex-8-10",
          "label": "例 8.10",
          "title": "有序数组折半查找（二分查找，防 mid 加法溢出）",
          "stemHtml": "<p><strong>题目要求：</strong>实现有序数组的<strong>折半查找（二分查找）</strong>：给定 <code>n</code> 名学生已经按<strong>学号升序</strong>排好的“学号 成绩”记录，以及一个待查找的目标学号 <code>x</code>。编写 <code>int BinSearch(long num[], long x, int n)</code>（使用 <code>mid = low + (high - low) / 2</code> 避免溢出），找到则返回下标并输出对应成绩，未找到则返回 -1 并输出未找到提示。</p>\n<p><strong>输入格式：</strong>第 1 行输入学生人数 <code>n</code>（1 ≤ n ≤ 40）；<br>接下来 <code>n</code> 行每行输入按学号升序排列的 <code>学号 成绩</code>；<br>最后 1 行输入待查找的学号 <code>x</code>。</p>\n<p><strong>输出格式：</strong>一行：查找到时输出 <code>score = 对应成绩</code>；未找到时输出 <code>Not found!</code>。</p>",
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
          "note": "二分查找三个必背细节：① 前提是有序；② 条件是 <code>low &lt;= high</code>；③ 缩小区间是 <code>mid + 1</code> 与 <code>mid - 1</code>（否则区间长度为 1 时死循环）。",
          "mergedNote": "对比含例 8.9"
        },
        {
          "id": "cex-8-11",
          "label": "例 8.11",
          "title": "二维数组传参：计算每个学生总分/均分 & 每门课程总分/均分",
          "stemHtml": "<p><strong>题目要求：</strong>使用二维数组作函数参数统计成绩表：共有 <code>n</code> 名学生（1 ≤ n ≤ 40），每人修读 3 门课程（数学、英语、物理）。编写两个函数：<br>1. <code>AverForStud(...)</code> 计算每位学生的 3 科总分和平均分；<br>2. <code>AverForCourse(...)</code> 计算每门课程的全班总分和平均分。</p>\n<p><strong>输入格式：</strong>第 1 行输入学生人数 <code>n</code>；<br>接下来 <code>n</code> 行，每行输入该学生的 3 门课整型成绩，以空格分隔。</p>\n<p><strong>输出格式：</strong>共输出 <code>n + 3</code> 行，每行格式为 <code>总分 平均分</code>（平均分保留 1 位小数，空格分隔）：<br>• 前 <code>n</code> 行依次输出第 1～<code>n</code> 名学生的总分与平均分；<br>• 后 3 行依次输出第 1～3 门课程的全班总分与平均分。</p>",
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
      "chNum": 9,
      "id": "c_ch9",
      "title": "第 9 章 指针",
      "exChapterId": "c_ch9",
      "examples": [
        {
          "id": "cex-9-3",
          "label": "例 9.3",
          "title": "通过指针变量间接寻址读写原变量的值",
          "stemHtml": "<p><strong>题目要求：</strong>练习指针变量的初始化与间接寻址（解引用 <code>*</code>）：定义 <code>int a = 0, b = 1; char c = 'A';</code>，再定义指针 <code>int *pa = &amp;a, *pb = &amp;b; char *pc = &amp;c;</code>。通过执行 <code>*pa = 9;</code> 间接修改变量 <code>a</code> 的值，然后分别打印原变量与对应指针解引用的值，验证两者同步变化。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 3 行（严格保持逗号后一空格、等号两侧无空格）：<br>第 1 行：<code>a=9, *pa=9</code><br>第 2 行：<code>b=1, *pb=1</code><br>第 3 行：<code>c=A, *pc=A</code></p>",
          "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 1;\n    char c = 'A';\n    int *pa = &a, *pb = &b;\n    char *pc = &c;\n    *pa = 9;\n    printf(\"a=%d, *pa=%d\\n\", a, *pa);\n    printf(\"b=%d, *pb=%d\\n\", b, *pb);\n    printf(\"c=%c, *pc=%c\\n\", c, *pc);\n    return 0;\n}\n",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 1; char c = 'A';\n    // 定义指针 pa, pb, pc 分别指向 a, b, c，通过 *pa = 9 修改 a 并打印对比\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "a=9, *pa=9\nb=1, *pb=1\nc=A, *pc=A",
              "note": "修改 *pa 等价直接修改 a"
            }
          ],
          "note": "同基类型指针才能互相赋值，不同基类型（如 <code>int*</code> 与 <code>float*</code>）直接赋值会产生类型不兼容警告，<code>void*</code> 不能直接解引用。",
          "mergedNote": "承接例 9.1～9.2"
        },
        {
          "id": "cex-9-6",
          "label": "例 9.6",
          "title": "用指针变量作函数参数真正实现两整数互换 Swap()",
          "stemHtml": "<p><strong>题目要求：</strong>编写指针形参函数 <code>void Swap(int *x, int *y)</code>，在函数内部借助普通临时整型变量 <code>temp</code> 交换 <code>*x</code> 和 <code>*y</code> 所指向内存中的数值，从而在主函数中真正完成两个整数 <code>a</code> 和 <code>b</code> 的互换。</p>\n<p><strong>输入格式：</strong>一行，输入两个整数 <code>a</code> 和 <code>b</code>，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>After swap: a=交换后a, b=交换后b</code> 输出。例如输入 <code>15 8</code> 输出 <code>After swap: a=8, b=15</code>。</p>",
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
          "note": "两大经典错误写法（习题 9.1 必考！）：① <code>int *pTemp; *pTemp = *x;</code>（野指针崩溃）；② <code>pTemp = x; x = y; y = pTemp;</code>（只交换了指针形参自身指向，主调实参没变！）。",
          "mergedNote": "承接例 9.4～9.5"
        },
        {
          "id": "cex-9-7",
          "label": "例 9.7",
          "title": "指针出口参数：一次调用同时返回最高分和对应学号",
          "stemHtml": "<p><strong>题目要求：</strong>练习用<strong>指针出口参数</strong>实现 C 函数的“多返回值”：编写函数 <code>void FindMax(int score[], long num[], int n, int *pMaxScore, long *pMaxNum)</code>，遍历 <code>n</code> 名学生的学号和成绩，通过指针参数 <code>*pMaxScore</code> 和 <code>*pMaxNum</code> 一次性把最高分及对应的学号带回主函数（若有并列最高分取首次出现者）。</p>\n<p><strong>输入格式：</strong>第 1 行输入学生人数 <code>n</code>（1 ≤ n ≤ 40）；<br>接下来 <code>n</code> 行，每行输入一名学生的 <code>学号 成绩</code>（长整型学号 + 整型成绩）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>maxScore = 最高分, maxNum = 对应学号</code> 输出。</p>",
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
        },
        {
          "id": "cex-9-9",
          "label": "例 9.9",
          "title": "用函数指针作形参实现通用升序/降序排序",
          "stemHtml": "<p><strong>题目要求：</strong>使用<strong>函数指针作形参</strong>实现通用排序框架：编写比较函数 <code>int Ascending(int a, int b)</code>（返回 <code>a &lt; b</code>）与 <code>int Descending(int a, int b)</code>（返回 <code>a &gt; b</code>），再编写选择排序函数 <code>void SelectionSort(int a[], int n, int (*compare)(int, int))</code>。读入排序指令 <code>order</code>（<code>1</code> 表示升序，<code>2</code> 表示降序）及若干非负整数（以负数结束），通过向排序函数传入不同函数指针完成排序。</p>\n<p><strong>输入格式：</strong>一行，第 1 个整数为排序方式 <code>order</code>（1=升序，2=降序），随后输入若干非负整数（最多 40 个），以一个负数（如 <code>-1</code>）结尾。</p>\n<p><strong>输出格式：</strong>一行，输出排序后的全部非负整数，数字之间以单个空格分隔（行末无多余空格）。</p>",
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
          "note": "调用函数指针推荐写 <code>(*compare)(a[j], a[k])</code>，一眼看出是在通过指针回调，不易与普通函数混淆。",
          "mergedNote": "重构例 9.8"
        }
      ]
    },
    {
      "chNum": 10,
      "id": "c_ch10",
      "title": "第 10 章 字符串",
      "exChapterId": "c_ch10",
      "examples": [
        {
          "id": "cex-10-3",
          "label": "例 10.3",
          "title": "安全读入含空格人名并拼接含转义双引号的问候语",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘安全读入一行可能包含空格的英文人名（使用 <code>fgets()</code> 并去除末尾可能带有的 <code>'\\n'</code> 和 <code>'\\r'</code>），然后将其与前缀字符串 <code>\"\\\"Hello\\\", I said to \"</code>（注意双引号转义）及结尾句点拼接输出。</p>\n<p><strong>输入格式：</strong>一行，输入一个可能包含空格的英文人名（长度不超过 60，例如 <code>Yang Li-wei</code>）。</p>\n<p><strong>输出格式：</strong>一行，输出格式为 <code>\"Hello\", I said to 人名.</code>。例如输入 <code>Yang Li-wei</code> 时输出：<code>\"Hello\", I said to Yang Li-wei.</code></p>",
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
          "note": "学会这段去掉 <code>fgets</code> 末尾 <code>\\r\\n</code> 的两行小代码，以后在机试里读任意含空格行都稳如泰山！",
          "mergedNote": "承接例 10.1～10.2"
        },
        {
          "id": "cex-10-4",
          "label": "例 10.4",
          "title": "二维字符数组 + strcmp/strcpy 对国名按字典序排序",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘输入整数 <code>n</code> 和 <code>n</code> 个英文单词/国家名（不含空格，每个长度不超过 29），存放在二维字符数组 <code>char name[50][30]</code> 中。编写排序函数 <code>void SortString(char str[][30], int n)</code>，使用 <code>strcmp()</code> 比较大小、<code>strcpy()</code> 交换字符串，按字典序（ASCII 升序）排序并逐行输出。</p>\n<p><strong>输入格式：</strong>第 1 行输入单词个数 <code>n</code>（1 ≤ n ≤ 50）；<br>接下来输入 <code>n</code> 个不含空格的字符串（以空格或换行分隔）。</p>\n<p><strong>输出格式：</strong>共输出 <code>n</code> 行，每行一个按字典序升序排列后的字符串。</p>",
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
          "stemHtml": "<p><strong>题目要求：</strong>不允许调用 <code>&lt;string.h&gt;</code> 中的 <code>strcpy</code> 和 <code>strlen</code>，自己用字符指针实现两个基础字符串函数：<br>1. <code>void MyStrcpy(char *dst, const char *src)</code>：将 <code>src</code> 复制到 <code>dst</code>（务必在末尾补 <code>'\\0'</code>）；<br>2. <code>unsigned int MyStrlen(const char *p)</code>：计算并返回字符串有效字符长度（不含 <code>'\\0'</code>）。<br>在 <code>main()</code> 中读入一个单词存入 <code>a</code>，复制到 <code>b</code> 后输出 <code>b</code> 及其长度。</p>\n<p><strong>输入格式：</strong>一行，输入一个不含空格的字符串（长度不超过 99）。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>复制后的字符串 长度</code> 输出（单个空格分隔）。例如输入 <code>HelloChina</code> 输出 <code>HelloChina 10</code>。</p>",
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
          "stemHtml": "<p><strong>题目要求：</strong>不允许调用 <code>strcat</code>，自己实现返回字符指针的字符串拼接函数 <code>char *MyStrcat(char *dst, const char *src)</code>：先保存 <code>dst</code> 原始首地址 <code>pStr</code>，将 <code>dst</code> 指针移到串尾 <code>'\\0'</code> 处，再把 <code>src</code> 逐字符追加上去并补 <code>'\\0'</code>，最后返回 <code>pStr</code>，以支持在 <code>printf(\"%s\\n\", MyStrcat(first, second))</code> 中链式调用。</p>\n<p><strong>输入格式：</strong>一行，输入两个不含空格的字符串 <code>first</code> 和 <code>second</code>（各不超过 79 字符），以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，输出直接拼接后的字符串（中间不加空格）。例如输入 <code>Hello China</code> 输出 <code>HelloChina</code>。</p>",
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
        },
        {
          "id": "cex-10-8",
          "label": "例 10.8",
          "title": "用 <ctype.h> 字符处理函数分类统计整行字符",
          "stemHtml": "<p><strong>题目要求：</strong>从键盘读入一整行字符（可能包含空格、数字、标点，使用 <code>fgets</code> 读入且不统计末尾换行符），利用 <code>&lt;ctype.h&gt;</code> 中的字符分类函数 <code>isalpha()</code>、<code>isdigit()</code> 等，分别统计该行中<strong>英文字母</strong>、<strong>数字字符</strong>、<strong>空格</strong>（仅 <code>' '</code>）以及<strong>其他字符</strong>的个数。</p>\n<p><strong>输入格式：</strong>一行，输入任意非空文本行（长度不超过 190）。</p>\n<p><strong>输出格式：</strong>一行，依次输出 4 个整数（以单个空格分隔）：<code>英文字母数 数字数 空格数 其他字符数</code>。例如输入 <code>abcd 12345 @#$</code> 输出 <code>4 5 2 3</code>。</p>",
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
          "stemHtml": "<p><strong>题目要求：</strong>使用标准库 <code>&lt;stdlib.h&gt;</code> 中的字符串转数值函数 <code>atoi()</code>、<code>atol()</code>、<code>atof()</code>，将从键盘读入的一行字符串（可能带前导空格、小数点或尾随非数字字符，如 <code>   123.5</code> 或 <code>-45.25abc</code>）分别转换为 <code>int</code>、<code>long</code> 和 <code>double</code> 并输出，观察各函数在遇到小数点或字母时的截断行为。</p>\n<p><strong>输入格式：</strong>一行，输入一个带前导空格或小数/字母的数字字符串。</p>\n<p><strong>输出格式：</strong>共输出 3 行（<code>double</code> 保留 6 位小数）：<br>第 1 行：<code>intNum = atoi结果</code><br>第 2 行：<code>longNum = atol结果</code><br>第 3 行：<code>doubleNum = atof结果</code></p>",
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
      "chNum": 11,
      "id": "c_ch11",
      "title": "第 11 章 指针和数组",
      "exChapterId": "c_ch11",
      "examples": [
        {
          "id": "cex-11-2",
          "label": "例 11.2",
          "title": "用指针形参向函数传递一维数组并实现输入、逆置与输出",
          "stemHtml": "<p><strong>题目要求：</strong>使用指针形参操作一维数组，要求编写 3 个模块化函数：<br>1. <code>void InputArray(int *pa, int n)</code>：用指针遍历读入 <code>n</code> 个整数；<br>2. <code>void ReverseArray(int *pa, int n)</code>：用首尾双指针原地交换实现数组逆置；<br>3. <code>void OutputArray(const int *pa, int n)</code>：用指针偏移输出逆置后的数组。</p>\n<p><strong>输入格式：</strong>第 1 行输入整数 <code>n</code>（1 ≤ n ≤ 100）；<br>第 2 行输入 <code>n</code> 个整数，以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，输出逆置后的 <code>n</code> 个整数，数字间以单个空格分隔（行末无多余空格）。</p>",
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
          "note": "注意 <code>scanf(\"%d\", p);</code> 中 <code>p</code> 本身就是元素地址，<strong>不要再写 <code>&amp;p</code></strong>；且使用 <code>p++</code> 遍历后原指针位置改变，若后续还要使用数组首地址务必用局部游标指针 <code>p</code> 而非直接移动 <code>pa</code>。",
          "mergedNote": "承接例 11.1"
        },
        {
          "id": "cex-11-3",
          "label": "例 11.3",
          "title": "用列指针向函数传递二维数组：求 m×n 矩阵最大值及其行列下标",
          "stemHtml": "<p><strong>题目要求：</strong>练习用<strong>列指针（一维拍平寻址 <code>p[i * n + j]</code>）</strong>向函数通用传递任意尺寸的 <code>m × n</code> 矩阵：编写函数 <code>int FindMax(const int *p, int m, int n, int *pRow, int *pCol)</code>，返回矩阵中的最大元素值，并通过指针出口参数 <code>*pRow</code>、<code>*pCol</code> 带回最大值首次出现时的行下标和列下标（均从 <strong>0</strong> 开始计数）。</p>\n<p><strong>输入格式：</strong>第 1 行输入矩阵行数 <code>m</code> 和列数 <code>n</code>（1 ≤ m, n ≤ 10）；<br>接下来 <code>m</code> 行，每行输入 <code>n</code> 个整数。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>max=最大值, row=行下标, col=列下标</code> 输出（下标从 0 开始）。例如最大值 9 在第 2 行第 1 列时输出 <code>max=9, row=1, col=0</code>。</p>",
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
        },
        {
          "id": "cex-11-4",
          "label": "例 11.4",
          "title": "用字符指针数组实现字符串字典序索引排序（不搬动原字符串）",
          "stemHtml": "<p><strong>题目要求：</strong>使用<strong>字符指针数组</strong>实现字符串的<strong>索引排序</strong>（不搬动原二维数组中的字符串，仅交换指针数组中保存的地址）：输入 <code>n</code> 个单词存入 <code>char name[20][30]</code>，令指针数组 <code>char *pStr[20]</code> 各元素依次指向 <code>name[i]</code>，编写 <code>void SortString(char *ptr[], int n)</code> 对指针数组按所指字符串字典升序排序。最后先按指针数组输出有序结果，再输出原数组首行 <code>name[0]</code> 验证原始存储未被改动。</p>\n<p><strong>输入格式：</strong>第 1 行输入单词数 <code>n</code>（1 ≤ n ≤ 20）；<br>接下来 <code>n</code> 行，每行输入一个不含空格的单词（长度不超过 29）。</p>\n<p><strong>输出格式：</strong>共输出 <code>n + 1</code> 行：<br>• 前 <code>n</code> 行按字典升序输出排序后的单词；<br>• 第 <code>n + 1</code> 行输出 <code>origin[0]=原输入的第1个单词</code>。</p>",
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
        },
        {
          "id": "cex-11-7",
          "label": "例 11.7",
          "title": "用 calloc 创建 m×n 动态二维数组并查找最高分（班级与学号）",
          "stemHtml": "<p><strong>题目要求：</strong>练习动态内存分配：从键盘输入班级数 <code>m</code> 和每班人数 <code>n</code>，调用 <code>calloc((size_t)m * n, sizeof(int))</code> 在堆上申请一块连续的动态二维数组空间（务必检查返回值是否为 <code>NULL</code>），按班读入全部成绩，找出最高分及首次出现时的班号和学号（班号、学号均从 <strong>1</strong> 开始编号），输出后正确调用 <code>free()</code> 释放内存并将指针置 <code>NULL</code>。</p>\n<p><strong>输入格式：</strong>第 1 行输入班级数 <code>m</code> 和每班人数 <code>n</code>（m, n ≥ 1）；<br>接下来 <code>m</code> 行，每行输入该班 <code>n</code> 名学生的整型成绩。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>maxScore=最高分, class=班号, number=学号</code> 输出（均从 1 开始编号）。</p>",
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
          "note": "动态申请二维数组最省心高效的方式就是单块连续申请 <code>calloc(m * n, sizeof(int))</code>，只需一次 <code>free(pScore)</code>，缓存命中率也远高于指针数组的二级 <code>malloc</code>！",
          "mergedNote": "承接例 11.6"
        }
      ]
    },
    {
      "chNum": 12,
      "id": "c_ch12",
      "title": "第 12 章 结构体和数据结构基础",
      "exChapterId": "c_ch12",
      "examples": [
        {
          "id": "cex-12-1",
          "label": "例 12.1",
          "title": "嵌套结构体定义、整体赋值与 %02d 日期格式化输出",
          "stemHtml": "<p><strong>题目要求：</strong>练习嵌套结构体定义与同类型结构体整体赋值：先定义日期结构体 <code>DATE</code>（含整型 <code>year</code>、<code>month</code>、<code>day</code>），再定义学生结构体 <code>STUDENT</code>（含长整型学号 <code>studentID</code>、字符数组姓名 <code>studentName[20]</code>、字符性别 <code>studentSex</code>、嵌套结构体 <code>DATE birthday</code> 和 4 门整型成绩 <code>score[4]</code>）。读入 <code>stu1</code> 后执行整体赋值 <code>stu2 = stu1;</code>，再将 <code>stu2</code> 格式化输出（出生月、日不足 2 位须前补 0）。</p>\n<p><strong>输入格式：</strong>一行，依次输入：学号、姓名（无空格）、性别（单个字符）、年、月、日以及 4 门整型成绩，均以空格分隔。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>学号 姓名 性别 YYYY/MM/DD 成绩1 成绩2 成绩3 成绩4</code> 输出（使用 <code>%04d/%02d/%02d</code> 补零）。</p>",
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
          "stemHtml": "<p><strong>题目要求：</strong>验证结构体的<strong>内存字节对齐</strong>规则：定义成员完全相同但声明顺序不同的两个结构体——<code>struct S1 { char a; int b; char c; };</code> 与 <code>struct S2 { char a; char c; int b; };</code>，使用 <code>sizeof</code> 分别测量并输出两个结构体在当前平台占用的总字节数。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>一行，按格式 <code>sizeof(S1)=字节数, sizeof(S2)=字节数</code> 输出（4 字节对齐平台下输出 <code>sizeof(S1)=12, sizeof(S2)=8</code>）。</p>",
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
        },
        {
          "id": "cex-12-5",
          "label": "例 12.5",
          "title": "用结构体指针作函数参数修改日期结构体成员",
          "stemHtml": "<p><strong>题目要求：</strong>练习使用<strong>结构体指针</strong>作为函数参数修改原结构体：定义日期结构体 <code>DATE</code>（含 <code>year</code>、<code>month</code>、<code>day</code>），编写函数 <code>void UpdateDate(DATE *p, int y, int m, int d)</code>，利用箭头运算符 <code>-&gt;</code> 直接把 <code>p</code> 指向的日期修改为新的年月日。</p>\n<p><strong>输入格式：</strong>第 1 行输入原日期的 <code>年 月 日</code>；<br>第 2 行输入要修改成的目标 <code>年 月 日</code>（均以空格分隔）。</p>\n<p><strong>输出格式：</strong>一行，按 <code>YYYY-MM-DD</code> 格式（使用 <code>%04d-%02d-%02d</code>）输出修改后的日期。例如目标为 2026 3 25 时输出 <code>2026-03-25</code>。</p>",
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
          "note": "切记区分：结构体<strong>变量</strong>用点号 <code>today.year</code>，结构体<strong>指针</strong>用箭头 <code>p-&gt;year</code>；取成员地址时 <code>&amp;today.year</code> 等价于 <code>&amp;(today.year)</code>。",
          "mergedNote": "对比例 12.4 & 例 12.6"
        },
        {
          "id": "cex-12-7",
          "label": "例 12.7",
          "title": "向函数传递结构体数组：统计多名学生的 4 科平均分",
          "stemHtml": "<p><strong>题目要求：</strong>练习向函数传递<strong>结构体数组</strong>：定义学生结构体 <code>STUDENT</code>（含长整型 <code>id</code>、姓名 <code>name[20]</code>、4 门课整型数组 <code>score[4]</code>、双精度平均分 <code>aver</code>）。输入 <code>n</code> 名学生数据后，编写 <code>void AverScore(STUDENT stu[], int n)</code> 计算每位学生的 4 科平均分并存入 <code>stu[i].aver</code>，最后逐行输出每位学生的学号、姓名与平均分。</p>\n<p><strong>输入格式：</strong>第 1 行输入学生人数 <code>n</code>（1 ≤ n ≤ 30）；<br>接下来 <code>n</code> 行，每行依次输入 <code>学号 姓名 成绩1 成绩2 成绩3 成绩4</code>（空格分隔）。</p>\n<p><strong>输出格式：</strong>共输出 <code>n</code> 行，每行按格式 <code>学号 姓名 平均分</code> 输出（平均分保留 2 位小数 <code>%.2f</code>）。</p>",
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
          "note": "计算平均分务必除以浮点常量 <code>4.0</code> 而非整型 <code>4</code>；结构体数组排序时可直接用临时变量 <code>STUDENT tmp = stu[i]; stu[i] = stu[j]; stu[j] = tmp;</code> 整条记录一步交换！",
          "mergedNote": "涵盖例 12.3 结构体数组"
        },
        {
          "id": "cex-12-8",
          "label": "例 12.8",
          "title": "实测共用体 union 的字节大小与成员覆盖特性，并与枚举配合使用",
          "stemHtml": "<p><strong>题目要求：</strong>对比<strong>共用体（union）</strong>与<strong>结构体（struct）</strong>的内存大小并配合<strong>枚举（enum）</strong>标记当前有效成员：<br>1. 定义枚举 <code>enum DataKind { KIND_INT = 1, KIND_CHAR };</code>；<br>2. 定义成员完全相同的 <code>union SampleU</code> 与 <code>struct SampleS</code>，均包含 <code>short i; char ch; float f;</code>；<br>3. 先打印两者的 <code>sizeof</code> 对比；再先给共用体 <code>u.i = 65</code> 并设 <code>kind = KIND_INT</code> 输出，再改写 <code>u.ch = 'Z'</code> 并设 <code>kind = KIND_CHAR</code> 输出。</p>\n<p><strong>输入格式：</strong>本题无输入。</p>\n<p><strong>输出格式：</strong>共输出 3 行：<br>第 1 行：<code>sizeof(union)=4, sizeof(struct)=8</code><br>第 2 行：<code>kind=1, i=65</code><br>第 3 行：<code>kind=2, ch=Z</code></p>",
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
        },
        {
          "id": "cex-12-link",
          "label": "例 12.8-链表",
          "title": "单向链表全套实战：尾插建表、升序插入、按值删除与整表释放",
          "stemHtml": "<p><strong>题目要求：</strong>实现单向链表的全套核心操作（节点定义 <code>struct link { int data; struct link *next; };</code>）：<br>1. <strong>尾插建表</strong> <code>AppendNode(head, val)</code>：按输入顺序依次追加 <code>n</code> 个升序整数（<code>n</code> 可为 0 表示空表）；<br>2. <strong>升序插入</strong> <code>InsertNode(head, ins)</code>：将新值 <code>ins</code> 插入合适位置保持链表升序（须兼容空表、插表头、插中间、插表尾）；<br>3. <strong>按值删除</strong> <code>DeleteNode(head, del)</code>：删除链表中首个值等于 <code>del</code> 的节点并 <code>free</code>（不存在则不变；须兼容删表头与删后变空表）；<br>4. <strong>输出与释放</strong>：打印最终链表并在程序结束前调用 <code>DeleteMemory(head)</code> 释放全部节点。</p>\n<p><strong>输入格式：</strong>第 1 行输入初始元素个数 <code>n</code>（n ≥ 0）；<br>若 <code>n &gt; 0</code>，第 2 行输入 <code>n</code> 个升序整数（空格分隔）；<br>最后一行输入两个整数 <code>ins del</code>（待升序插入的值与待删除的值）。</p>\n<p><strong>输出格式：</strong>一行：若最终链表非空，按顺序输出所有节点值（单空格分隔，行末无多余空格）；若链表为空，输出 <code>EMPTY</code>。</p>",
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
        },
        {
          "id": "cex-12-9",
          "label": "例 12.9",
          "title": "用结构体顺序栈计算逆波兰（后缀）表达式的值",
          "stemHtml": "<p><strong>题目要求：</strong>使用结构体顺序栈（<code>typedef struct { int data[100]; int top; } STACK;</code>）计算<strong>逆波兰（后缀）表达式</strong>的整型值：<br>• 顺序读入 <code>n</code> 个以空格分隔的符号（token），每个 token 要么是一个整型操作数（可能为负数，如 <code>-11</code>），要么是一个四则运算符（<code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>，除法按 C 整数向零截断）；<br>• 遇到数字压栈；遇到运算符时先弹出右操作数 <code>b</code>，再弹出左操作数 <code>a</code>，计算 <code>a op b</code> 后将结果压回栈中；<br>• 全部 token 处理完毕后弹出栈顶并输出最终结果。</p>\n<p><strong>输入格式：</strong>第 1 行输入 token 总个数 <code>n</code>（1 ≤ n ≤ 100）；<br>第 2 行输入 <code>n</code> 个以空格分隔的整数或运算符（例如 <code>3 4 + 2 *</code> 表示 <code>(3 + 4) * 2</code>）。</p>\n<p><strong>输出格式：</strong>一行，输出计算得到的最终整数结果（例如输入 <code>3 4 + 2 *</code> 输出 <code>14</code>）。</p>\n<p><strong>说明：</strong>注意区分负数（如 <code>-11</code>，<code>strlen(tok) &gt; 1</code>）与减号运算符 <code>-</code>（<code>strlen(tok) == 1</code>）。</p>",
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
    }
  ]
};
