/* 苏小红《C语言程序设计（第4版）》第 2～12 章课后编程与改错题库（GCC 全量实测通过） */
window.MOOC_BANKS = window.MOOC_BANKS || {};
window.MOOC_BANKS.c_textbook = {
  "id": "c_textbook",
  "name": "C 语言课后题",
  "desc": "苏小红《C语言程序设计（第4版）》第 2～12 章全部课后编程题与改错题，按章节精练（含 GCC 实测样例与参考代码）",
  "flat": false,
  "highlightPill": "第2~12章",
  "chapters": [
    {
      "id": "c_ch2",
      "title": "第 2 章 基本数据类型",
      "questions": [
        {
          "id": "ctb-2-2",
          "type": "bugfix",
          "subject": "第2章 基本数据类型",
          "sourceLabelOverride": "C语言教材 · 习题 2.2",
          "stem": "<p><strong>【习题 2.2 · 程序改错】</strong>下面程序为变量 <code>x, y, z</code> 赋初值 <code>2.5</code>，然后在屏幕上打印这些变量的值（保留 1 位小数）。程序中存在多处语法与格式错误，请改正错误并运行验证。</p>",
          "starterCode": "#include <stdio.h>\nint main(void)\n{\n    printf(\"These values are :\\n\");\n    int x = y = 2.5;\n    printf(\"x = %d\\n\", X);\n    printf(\"y = %d\\n\", y);\n    printf(\"z = %d\\n\", Z);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\nint main(void)\n{\n    float x = 2.5f, y = 2.5f, z = 2.5f;\n    printf(\"These values are :\\n\");\n    printf(\"x = %.1f\\n\", x);\n    printf(\"y = %.1f\\n\", y);\n    printf(\"z = %.1f\\n\", z);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "These values are :\nx = 2.5\ny = 2.5\nz = 2.5",
              "note": "改正全部错误后的正确输出"
            }
          ],
          "explanation": {
            "st": "原程序共有 4 类典型错误：① <code>int x = y = 2.5;</code> 错误：存储小数 2.5 应用 <code>float</code> 或 <code>double</code>；C 语言定义变量时不能连续赋值初始化，且漏定义了变量 <code>z</code>（按 C89 习惯变量定义也应放在可执行语句之前）；② 标识符区分大小写，第 6、8 行的 <code>X</code>、<code>Z</code> 应改为小写 <code>x</code>、<code>z</code>；③ 格式转换符 <code>%d</code> 用于整数，输出实型变量应改为 <code>%.1f</code>（或 <code>%f</code>）。",
            "sc": "",
            "kp": [
              "变量定义与初始化",
              "实型数据类型",
              "标识符大小写敏感",
              "printf格式符"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch3",
      "title": "第 3 章 基本算术运算",
      "questions": [
        {
          "id": "ctb-3-2",
          "type": "coding",
          "subject": "第3章 基本算术运算",
          "sourceLabelOverride": "C语言教材 · 习题 3.2",
          "stem": "<p><strong>【习题 3.2】</strong>参考例 3.1 程序，从键盘任意输入一个 3 位整数，编程计算并输出它的逆序数（忽略整数前的正负号）。</p><p><strong>示例：</strong>输入 <code>-123</code>，忽略负号后分离出百位 1、十位 2、个位 3，计算 <code>3*100 + 2*10 + 1 = 321</code>，输出 <code>321</code>。</p>",
          "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n, b0, b1, b2, rev;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    n = abs(n);\n    b2 = n / 100;\n    b1 = (n / 10) % 10;\n    b0 = n % 10;\n    rev = b0 * 100 + b1 * 10 + b2;\n    printf(\"%d\\n\", rev);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "-123\n",
              "expectedOutput": "321",
              "note": "负数示例"
            },
            {
              "input": "456\n",
              "expectedOutput": "654",
              "note": "正数示例"
            },
            {
              "input": "-700\n",
              "expectedOutput": "7",
              "note": "末尾含0"
            }
          ],
          "explanation": {
            "st": "先用 <code>abs(n)</code>（或 <code>if (n &lt; 0) n = -n;</code>）去掉负号；再用整除 <code>/</code> 和求余 <code>%</code> 拆分百位 <code>n/100</code>、十位 <code>(n/10)%10</code>、个位 <code>n%10</code>，最后按 <code>b0*100 + b1*10 + b2</code> 拼出逆序数即可。",
            "sc": "",
            "kp": [
              "整除与求余",
              "数位拆分",
              "abs函数"
            ]
          }
        },
        {
          "id": "ctb-3-3",
          "type": "coding",
          "subject": "第3章 基本算术运算",
          "sourceLabelOverride": "C语言教材 · 习题 3.3",
          "stem": "<p><strong>【习题 3.3】</strong>设银行定期存款的年利率 <code>rate</code> 为 <code>2.25%</code>，已知存款期为 <code>n</code> 年，存款本金为 <code>capital</code> 元，试编程以<strong>复利</strong>方式计算并输出 <code>n</code> 年后的本利之和 <code>deposit</code>（保留 2 位小数）。</p><p><strong>输入格式：</strong>一行两个数，依次为本金 <code>capital</code>（实数）和存款年数 <code>n</code>（整数）。</p>",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double capital;\n    int n;\n    scanf(\"%lf %d\", &capital, &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    const double rate = 0.0225;\n    double capital, deposit;\n    int n;\n    if (scanf(\"%lf %d\", &capital, &n) != 2) return 0;\n    deposit = capital * pow(1.0 + rate, n);\n    printf(\"%.2f\\n\", deposit);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "10000 1\n",
              "expectedOutput": "10225.00",
              "note": "存1年"
            },
            {
              "input": "10000 5\n",
              "expectedOutput": "11176.78",
              "note": "存5年复利"
            },
            {
              "input": "5000 10\n",
              "expectedOutput": "6246.02",
              "note": "存10年复利"
            }
          ],
          "explanation": {
            "st": "复利公式为 <code>deposit = capital * (1 + rate)^n</code>。C 语言没有幂运算符，需包含 <code>&lt;math.h&gt;</code> 并调用 <code>pow(1.0 + 0.0225, n)</code> 计算，最后用 <code>%.2f</code> 输出。",
            "sc": "",
            "kp": [
              "const常量",
              "pow数学函数",
              "复利计算"
            ]
          }
        },
        {
          "id": "ctb-3-4",
          "type": "coding",
          "subject": "第3章 基本算术运算",
          "sourceLabelOverride": "C语言教材 · 习题 3.4",
          "stem": "<p><strong>【习题 3.4】</strong>编程计算并输出一元二次方程 <code>ax² + bx + c = 0</code> 的两个实根 <code>x1 = (-b + √(b²-4ac)) / (2a)</code>、<code>x2 = (-b - √(b²-4ac)) / (2a)</code>，其中 <code>a, b, c</code> 由用户输入，保证 <code>a ≠ 0</code> 且 <code>b² - 4ac &gt; 0</code>。</p><p><strong>输出格式：</strong>一行输出 <code>x1 x2</code>（空格分隔，各保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c, disc, p, q;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    disc = b * b - 4.0 * a * c;\n    p = -b / (2.0 * a);\n    q = sqrt(disc) / (2.0 * a);\n    printf(\"%.2f %.2f\\n\", p + q, p - q);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1 -5 6\n",
              "expectedOutput": "3.00 2.00",
              "note": "整数根"
            },
            {
              "input": "1 0 -4\n",
              "expectedOutput": "2.00 -2.00",
              "note": "对称实根"
            },
            {
              "input": "2 -7 3\n",
              "expectedOutput": "3.00 0.50",
              "note": "小数根"
            }
          ],
          "explanation": {
            "st": "分母 <code>2 * a</code> 必须用圆括号括起来（写成 <code>/ 2 * a</code> 会变成先除 2 再乘 <code>a</code>）；同时利用 <code>sqrt(b*b - 4*a*c)</code> 求出判别式平方根，拆成 <code>p = -b/(2*a)</code> 与 <code>q = sqrt(disc)/(2*a)</code> 更简洁不易错。",
            "sc": "",
            "kp": [
              "sqrt函数",
              "算术运算符优先级",
              "浮点数运算"
            ]
          }
        },
        {
          "id": "ctb-3-5",
          "type": "coding",
          "subject": "第3章 基本算术运算",
          "sourceLabelOverride": "C语言教材 · 习题 3.5",
          "stem": "<p><strong>【习题 3.5】</strong>参考例 3.4 和例 3.5，使用宏定义或 <code>const</code> 常量定义 <code>PI = 3.14159</code>，编程从键盘输入球的半径 <code>r</code>，计算并输出球的表面积 <code>S = 4πr²</code> 和体积 <code>V = (4/3)πr³</code>。</p><p><strong>输出格式：</strong>一行输出 <code>表面积 体积</code>（空格分隔，保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n#define PI 3.14159\n\nint main(void) {\n    double r;\n    scanf(\"%lf\", &r);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#define PI 3.14159\n\nint main(void) {\n    double r, area, vol;\n    if (scanf(\"%lf\", &r) != 1) return 0;\n    area = 4.0 * PI * r * r;\n    vol = (4.0 / 3.0) * PI * r * r * r;\n    printf(\"%.2f %.2f\\n\", area, vol);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1\n",
              "expectedOutput": "12.57 4.19",
              "note": "单位球"
            },
            {
              "input": "3\n",
              "expectedOutput": "113.10 113.10",
              "note": "r=3时表面积与体积数值相等"
            },
            {
              "input": "5.5\n",
              "expectedOutput": "380.13 696.91",
              "note": "小数半径"
            }
          ],
          "explanation": {
            "st": "本题最容易踩的坑是把 <code>4/3</code> 直接写成整数除法——在 C 语言中 <code>4/3</code> 等于 <code>1</code> 而非 <code>1.333...</code>！必须写成 <code>4.0 / 3.0</code>（或 <code>4.0 * PI * r * r * r / 3.0</code>）。同时注意 <code>#define PI 3.14159</code> 末尾不能加分号。",
            "sc": "",
            "kp": [
              "宏常量与const常量",
              "整数除法陷阱",
              "浮点数运算"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch4",
      "title": "第 4 章 键盘输入和屏幕输出",
      "questions": [
        {
          "id": "ctb-4-2",
          "type": "bugfix",
          "subject": "第4章 键盘输入和屏幕输出",
          "sourceLabelOverride": "C语言教材 · 习题 4.2",
          "stem": "<p><strong>【习题 4.2 · 程序改错】</strong>下面程序从键盘输入两个 <code>long</code> 型整数 <code>a, b</code> 和两个 <code>float</code> 型实数 <code>x, y</code>（输入数据均以逗号分隔），然后按两行输出它们的值（实数保留 2 位小数）。请找出并改正所有 <code>scanf</code> 与 <code>printf</code> 错误。</p>",
          "starterCode": "#include <stdio.h>\nint main(void)\n{\n    long a, b;\n    float x, y;\n    scanf(\"%d,%d\\n\", a, b);\n    scanf(\"%5.2f,%5.2f\\n\", x, y);\n    printf(\"a = %d, b = %d\\n\", a, b);\n    printf(\"x = %d, y = %d\\n\", x, y);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\nint main(void)\n{\n    long a, b;\n    float x, y;\n    if (scanf(\"%ld,%ld\", &a, &b) != 2) return 0;\n    if (scanf(\"%f,%f\", &x, &y) != 2) return 0;\n    printf(\"a = %ld, b = %ld\\n\", a, b);\n    printf(\"x = %.2f, y = %.2f\\n\", x, y);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "10,20\n3.14,2.50\n",
              "expectedOutput": "a = 10, b = 20\nx = 3.14, y = 2.50",
              "note": "标准输入"
            },
            {
              "input": "-100,200\n0.5,12.34\n",
              "expectedOutput": "a = -100, b = 200\nx = 0.50, y = 12.34",
              "note": "负数与小数"
            },
            {
              "input": "100000,999999\n1.0,9.99\n",
              "expectedOutput": "a = 100000, b = 999999\nx = 1.00, y = 9.99",
              "note": "较大长整型"
            }
          ],
          "explanation": {
            "st": "原程序踩齐了第 4 章全部经典 <code>scanf/printf</code> 雷区：① <code>scanf</code> 参数漏了取地址符 <code>&amp;</code>；② <code>scanf</code> 格式串末尾绝对不能加 <code>\\n</code>（会导致等待多余的非空白字符才结束）；③ <code>scanf</code> 中不能指定小数精度（<code>%5.2f</code> 非法，应改为 <code>%f</code>）；④ <code>long</code> 型对应的格式符是 <code>%ld</code>，<code>float</code> 型输出应为 <code>%.2f</code>（不能用 <code>%d</code>）。",
            "sc": "",
            "kp": [
              "scanf取地址符",
              "scanf禁止加\\n和精度",
              "格式符与类型匹配"
            ]
          }
        },
        {
          "id": "ctb-4-4",
          "type": "coding",
          "subject": "第4章 键盘输入和屏幕输出",
          "sourceLabelOverride": "C语言教材 · 习题 4.4",
          "stem": "<p><strong>【习题 4.4】</strong>参考例 4.2 程序，编程从键盘输入一个小写英文字母，将其转换为大写英文字母后，将转换后的大写英文字母及其十进制 ASCII 码值显示到屏幕上（格式：<code>A 65</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    ch = getchar();\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    if (scanf(\" %c\", &ch) != 1) return 0;\n    ch = ch - 32;\n    printf(\"%c %d\\n\", ch, ch);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "a\n",
              "expectedOutput": "A 65",
              "note": "a -> A"
            },
            {
              "input": "z\n",
              "expectedOutput": "Z 90",
              "note": "z -> Z"
            },
            {
              "input": "m\n",
              "expectedOutput": "M 77",
              "note": "m -> M"
            }
          ],
          "explanation": {
            "st": "ASCII 表中同一字母的小写比大写大 <code>32</code>（即 <code>'a' - 'A' = 32</code>），因此 <code>ch = ch - 32</code>（或 <code>ch = ch - 'a' + 'A'</code>）即可转成大写。同一个字符变量用 <code>%c</code> 输出字符本身，用 <code>%d</code> 输出其十进制 ASCII 码值。",
            "sc": "",
            "kp": [
              "ASCII码转换",
              "%c与%d格式化输出"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch5",
      "title": "第 5 章 选择控制结构",
      "questions": [
        {
          "id": "ctb-5-1",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.1",
          "stem": "<p><strong>【习题 5.1】</strong>从键盘任意输入一个实数，不使用计算绝对值的库函数 <code>fabs()</code>，编程计算并输出该实数的绝对值（保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double x;\n    scanf(\"%lf\", &x);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double x;\n    if (scanf(\"%lf\", &x) != 1) return 0;\n    if (x < 0) x = -x;\n    printf(\"%.2f\\n\", x);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "-3.14\n",
              "expectedOutput": "3.14",
              "note": "负数"
            },
            {
              "input": "5.2\n",
              "expectedOutput": "5.20",
              "note": "正数"
            },
            {
              "input": "0\n",
              "expectedOutput": "0.00",
              "note": "零"
            }
          ],
          "explanation": {
            "st": "使用单分支条件语句 <code>if (x &lt; 0) x = -x;</code> 即可完成求绝对值操作，无需引入 <code>&lt;math.h&gt;</code>。",
            "sc": "",
            "kp": [
              "单分支if语句",
              "绝对值"
            ]
          }
        },
        {
          "id": "ctb-5-2",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.2",
          "stem": "<p><strong>【习题 5.2】</strong>从键盘任意输入一个整数，编程判断它的奇偶性：若为偶数输出 <code>even</code>，若为奇数输出 <code>odd</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    if (n % 2 == 0) printf(\"even\\n\");\n    else printf(\"odd\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "8\n",
              "expectedOutput": "even",
              "note": "正偶数"
            },
            {
              "input": "-7\n",
              "expectedOutput": "odd",
              "note": "负奇数"
            },
            {
              "input": "0\n",
              "expectedOutput": "even",
              "note": "零是偶数"
            }
          ],
          "explanation": {
            "st": "判断奇偶性推荐写成 <code>n % 2 == 0</code>（偶数）或 <code>n % 2 != 0</code>（奇数），不要写 <code>n % 2 == 1</code>，因为负奇数在 C 语言中对 2 取余结果是 <code>-1</code>！",
            "sc": "",
            "kp": [
              "双分支if-else",
              "负数求余陷阱"
            ]
          }
        },
        {
          "id": "ctb-5-3",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.3",
          "stem": "<p><strong>【习题 5.3】</strong>从键盘任意输入三角形的三边长 <code>a, b, c</code>，判断能否构成三角形。若能构成三角形，用海伦公式计算并输出其面积（保留 2 位小数）；否则输出 <code>Not a triangle</code>。</p>",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c;\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a, b, c, s, area;\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) return 0;\n    if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a) {\n        s = (a + b + c) / 2.0;\n        area = sqrt(s * (s - a) * (s - b) * (s - c));\n        printf(\"%.2f\\n\", area);\n    } else {\n        printf(\"Not a triangle\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 4 5\n",
              "expectedOutput": "6.00",
              "note": "直角三角形"
            },
            {
              "input": "1 2 3\n",
              "expectedOutput": "Not a triangle",
              "note": "两边之和等于第三边"
            },
            {
              "input": "5 5 6\n",
              "expectedOutput": "12.00",
              "note": "等腰三角形"
            }
          ],
          "explanation": {
            "st": "构成三角形的充要条件是三边均大于 0 且任意两边之和大于第三边：<code>a + b &gt; c &amp;&amp; a + c &gt; b &amp;&amp; b + c &gt; a</code>。海伦公式半周长 <code>s = (a+b+c)/2.0</code>，面积 <code>sqrt(s*(s-a)*(s-b)*(s-c))</code>。",
            "sc": "",
            "kp": [
              "逻辑与&&",
              "海伦公式",
              "双分支判断"
            ]
          }
        },
        {
          "id": "ctb-5-4",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.4",
          "stem": "<p><strong>【习题 5.4】</strong>已知银行整存整取不同期限的年利率为：1 年 <code>2.25%</code>、2 年 <code>2.43%</code>、3 年 <code>2.70%</code>、5 年 <code>2.88%</code>、8 年 <code>3.00%</code>。输入存款本金 <code>capital</code> 和期限 <code>year</code>，按单利计算并输出到期本利合计（保留 2 位小数）；若期限不在上述范围内，输出 <code>Error year</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double capital;\n    int year;\n    scanf(\"%lf %d\", &capital, &year);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double capital, rate;\n    int year;\n    if (scanf(\"%lf %d\", &capital, &year) != 2) return 0;\n    switch (year) {\n        case 1: rate = 0.0225; break;\n        case 2: rate = 0.0243; break;\n        case 3: rate = 0.0270; break;\n        case 5: rate = 0.0288; break;\n        case 8: rate = 0.0300; break;\n        default:\n            printf(\"Error year\\n\");\n            return 0;\n    }\n    printf(\"%.2f\\n\", capital * (1.0 + rate * year));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "10000 3\n",
              "expectedOutput": "10810.00",
              "note": "3年期"
            },
            {
              "input": "10000 5\n",
              "expectedOutput": "11440.00",
              "note": "5年期"
            },
            {
              "input": "10000 4\n",
              "expectedOutput": "Error year",
              "note": "非法期限"
            }
          ],
          "explanation": {
            "st": "离散整数多路分支非常适合用 <code>switch (year)</code>，每个 <code>case</code> 分支结尾务必加 <code>break;</code> 防止贯穿，非法输入统一交给 <code>default</code> 处理。单利本利和公式：<code>capital * (1 + rate * year)</code>。",
            "sc": "",
            "kp": [
              "switch多路选择",
              "break防贯穿",
              "default分支"
            ]
          }
        },
        {
          "id": "ctb-5-5",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.5",
          "stem": "<p><strong>【习题 5.5】</strong>从键盘输入一个年份 <code>year</code>，使用标志变量 <code>flag</code> 和 <code>if-else</code> 语句判断它是否是闰年：若是闰年输出 <code>Yes</code>，否则输出 <code>No</code>。（闰年条件：能被 4 整除且不能被 100 整除，或者能被 400 整除）</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int year, flag;\n    scanf(\"%d\", &year);\n    // 请补充判断条件与输出\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int year, flag;\n    if (scanf(\"%d\", &year) != 1) return 0;\n    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))\n        flag = 1;\n    else\n        flag = 0;\n    if (flag) printf(\"Yes\\n\");\n    else printf(\"No\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2000\n",
              "expectedOutput": "Yes",
              "note": "400的倍数是闰年"
            },
            {
              "input": "1900\n",
              "expectedOutput": "No",
              "note": "世纪非闰年"
            },
            {
              "input": "2024\n",
              "expectedOutput": "Yes",
              "note": "普通闰年"
            }
          ],
          "explanation": {
            "st": "闰年逻辑表达式是机试高频考点：<code>(year % 4 == 0 &amp;&amp; year % 100 != 0) || (year % 400 == 0)</code>。务必记住测试 1900（平年）和 2000（闰年）两个边界世纪年。",
            "sc": "",
            "kp": [
              "闰年判断公式",
              "逻辑表达式",
              "标志变量"
            ]
          }
        },
        {
          "id": "ctb-5-6",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.6",
          "stem": "<p><strong>【习题 5.6】</strong>将习题 5.5 判断闰年的 <code>if-else</code> 语句改用<strong>条件运算符 <code>?:</code></strong> 重新编写，输入年份 <code>year</code>，若是闰年输出 <code>Yes</code>，否则输出 <code>No</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int year, flag;\n    scanf(\"%d\", &year);\n    // 请使用条件运算符 ?: 完成\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int year, flag;\n    if (scanf(\"%d\", &year) != 1) return 0;\n    flag = ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) ? 1 : 0;\n    printf(\"%s\\n\", flag ? \"Yes\" : \"No\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2020\n",
              "expectedOutput": "Yes",
              "note": "闰年"
            },
            {
              "input": "2100\n",
              "expectedOutput": "No",
              "note": "世纪平年"
            },
            {
              "input": "2025\n",
              "expectedOutput": "No",
              "note": "普通平年"
            }
          ],
          "explanation": {
            "st": "条件运算符 <code>expr1 ? expr2 : expr3</code> 是 C 语言唯一的三目运算符，右结合。可将 <code>flag</code> 赋值和输出字符串都精简成一行。",
            "sc": "",
            "kp": [
              "条件运算符?:",
              "闰年判断"
            ]
          }
        },
        {
          "id": "ctb-5-7",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.7",
          "stem": "<p><strong>【习题 5.7】</strong>从键盘输入一个字符：如果是大写英文字母则转为小写，如果是小写英文字母则转为大写，如果不是英文字母则不转换；最后输出处理后的字符及其十进制 ASCII 码值（格式：<code>字符 ASCII码</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    ch = getchar();\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    int c = getchar();\n    if (c == EOF) return 0;\n    ch = (char)c;\n    if (ch >= 'A' && ch <= 'Z') ch = ch + 32;\n    else if (ch >= 'a' && ch <= 'z') ch = ch - 32;\n    printf(\"%c %d\\n\", ch, ch);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "A\n",
              "expectedOutput": "a 97",
              "note": "大写转小写"
            },
            {
              "input": "k\n",
              "expectedOutput": "K 75",
              "note": "小写转大写"
            },
            {
              "input": "5\n",
              "expectedOutput": "5 53",
              "note": "非字母不变"
            }
          ],
          "explanation": {
            "st": "用 <code>if (ch &gt;= 'A' &amp;&amp; ch &lt;= 'Z')</code> 与 <code>else if (ch &gt;= 'a' &amp;&amp; ch &lt;= 'z')</code> 互斥判断大小写字母（切勿写成两个独立 <code>if</code>，否则大写转完小写会被第二个 <code>if</code> 又转回大写！）。",
            "sc": "",
            "kp": [
              "多分支else-if",
              "字符范围判断",
              "ASCII大小写转换"
            ]
          }
        },
        {
          "id": "ctb-5-8",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.8",
          "stem": "<p><strong>【习题 5.8】</strong>从键盘任意输入一个字符，编程判断该字符的类型，按如下类别输出对应英文单词：数字字符输出 <code>digit</code>，大写字母输出 <code>upper</code>，小写字母输出 <code>lower</code>，空格输出 <code>space</code>，其他字符输出 <code>other</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int c = getchar();\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int c = getchar();\n    if (c == EOF) return 0;\n    if (c >= '0' && c <= '9') printf(\"digit\\n\");\n    else if (c >= 'A' && c <= 'Z') printf(\"upper\\n\");\n    else if (c >= 'a' && c <= 'z') printf(\"lower\\n\");\n    else if (c == ' ') printf(\"space\\n\");\n    else printf(\"other\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "7\n",
              "expectedOutput": "digit",
              "note": "数字字符"
            },
            {
              "input": " \n",
              "expectedOutput": "space",
              "note": "空格字符"
            },
            {
              "input": "#\n",
              "expectedOutput": "other",
              "note": "其他符号"
            }
          ],
          "explanation": {
            "st": "本题需读入空格，因此必须使用 <code>getchar()</code>（而不能用 <code>scanf(\" %c\")</code>，因为空格会跳过空格字符）。按五类互斥区间使用 <code>if / else if / else</code> 逐一判定即可。",
            "sc": "",
            "kp": [
              "getchar读取空格",
              "字符分类",
              "else-if阶梯"
            ]
          }
        },
        {
          "id": "ctb-5-9",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.9",
          "stem": "<p><strong>【习题 5.9】</strong>使用 <code>if-else</code> 语句将输入的百分制成绩 <code>score</code>（整数）转换为五分制等级输出：<code>90≤score≤100</code> 为 <code>A</code>，<code>80≤score&lt;90</code> 为 <code>B</code>，<code>70≤score&lt;80</code> 为 <code>C</code>，<code>60≤score&lt;70</code> 为 <code>D</code>，<code>0≤score&lt;60</code> 为 <code>E</code>；超出 <code>[0, 100]</code> 输出 <code>Invalid</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int score;\n    scanf(\"%d\", &score);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int score;\n    if (scanf(\"%d\", &score) != 1) return 0;\n    if (score < 0 || score > 100) printf(\"Invalid\\n\");\n    else if (score >= 90) printf(\"A\\n\");\n    else if (score >= 80) printf(\"B\\n\");\n    else if (score >= 70) printf(\"C\\n\");\n    else if (score >= 60) printf(\"D\\n\");\n    else printf(\"E\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "95\n",
              "expectedOutput": "A",
              "note": "优秀"
            },
            {
              "input": "60\n",
              "expectedOutput": "D",
              "note": "及格边界"
            },
            {
              "input": "105\n",
              "expectedOutput": "Invalid",
              "note": "非法成绩"
            }
          ],
          "explanation": {
            "st": "先过滤非法范围 <code>score &lt; 0 || score &gt; 100</code>，之后利用 <code>else if</code> 逐级递减判断，注意 C 语言中绝对不能写成数学连不等式 <code>80 &lt;= score &lt; 90</code>（那会被编译器算成 <code>(80 &lt;= score) &lt; 90</code> 恒为真！）。",
            "sc": "",
            "kp": [
              "连不等式错误",
              "else-if区间划分"
            ]
          }
        },
        {
          "id": "ctb-5-10",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.10",
          "stem": "<p><strong>【习题 5.10】</strong>输入某年 <code>year</code> 和某月 <code>month</code>，用 <code>switch</code> 语句编程输出该年该月的天数（考虑闰年 2 月为 29 天、平年为 28 天）；若月份不在 <code>1~12</code> 范围内，输出 <code>Invalid month</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int year, month;\n    scanf(\"%d %d\", &year, &month);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int year, month, days;\n    if (scanf(\"%d %d\", &year, &month) != 2) return 0;\n    switch (month) {\n        case 1: case 3: case 5: case 7: case 8: case 10: case 12:\n            days = 31; break;\n        case 4: case 6: case 9: case 11:\n            days = 30; break;\n        case 2:\n            if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))\n                days = 29;\n            else\n                days = 28;\n            break;\n        default:\n            printf(\"Invalid month\\n\");\n            return 0;\n    }\n    printf(\"%d\\n\", days);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2024 2\n",
              "expectedOutput": "29",
              "note": "闰年2月"
            },
            {
              "input": "2023 2\n",
              "expectedOutput": "28",
              "note": "平年2月"
            },
            {
              "input": "2025 13\n",
              "expectedOutput": "Invalid month",
              "note": "非法月份"
            }
          ],
          "explanation": {
            "st": "巧妙利用多个 <code>case</code> 共用同一执行体（大月 1/3/5/7/8/10/12 共用 31 天，小月 4/6/9/11 共用 30 天），2 月再结合闰年公式判断 29 或 28 天。",
            "sc": "",
            "kp": [
              "switch多case合并",
              "闰年2月天数"
            ]
          }
        },
        {
          "id": "ctb-5-11",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.11",
          "stem": "<p><strong>【习题 5.11 · 身高预测】</strong>已知成人身高预测公式：男性 <code>(faHeight + moHeight) * 0.54</code>，女性 <code>(faHeight * 0.923 + moHeight) / 2</code>；若喜爱体育锻炼（<code>sports == 'Y'</code>）增加 <code>2%</code>，若有良好饮食习惯（<code>diet == 'Y'</code>）增加 <code>1.5%</code>（两者叠加按原基准各自加 2% 和 1.5%，即乘以 <code>1 + 0.02 + 0.015</code>）。</p><p><strong>输入格式：</strong>依次输入性别（<code>M</code>/<code>F</code>）、父亲身高、母亲身高、是否运动（<code>Y</code>/<code>N</code>）、饮食习惯（<code>Y</code>/<code>N</code>），空格分隔。<br><strong>输出格式：</strong>预测身高（保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char sex, sports, diet;\n    double faHeight, moHeight;\n    scanf(\" %c %lf %lf %c %c\", &sex, &faHeight, &moHeight, &sports, &diet);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    char sex, sports, diet;\n    double faHeight, moHeight, h, factor = 1.0;\n    if (scanf(\" %c %lf %lf %c %c\", &sex, &faHeight, &moHeight, &sports, &diet) != 5) return 0;\n    if (sex == 'M' || sex == 'm')\n        h = (faHeight + moHeight) * 0.54;\n    else\n        h = (faHeight * 0.923 + moHeight) / 2.0;\n    if (sports == 'Y' || sports == 'y') factor += 0.02;\n    if (diet == 'Y' || diet == 'y') factor += 0.015;\n    printf(\"%.2f\\n\", h * factor);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "M 175 162 Y Y\n",
              "expectedOutput": "188.35",
              "note": "男性双加成"
            },
            {
              "input": "F 175 162 N N\n",
              "expectedOutput": "161.76",
              "note": "女性无加成"
            },
            {
              "input": "M 180 165 Y N\n",
              "expectedOutput": "190.03",
              "note": "男性仅运动"
            }
          ],
          "explanation": {
            "st": "先用 <code>scanf(\" %c ...\")</code>（注意 <code>%c</code> 前加空格跳过空白符）读取全部 5 个参数；根据性别算出基础身高 <code>h</code>，再根据 <code>sports</code> 和 <code>diet</code> 累加加成系数 <code>factor</code> 后相乘输出。",
            "sc": "",
            "kp": [
              "多条件分支",
              "%c前加空格吃空白符"
            ]
          }
        },
        {
          "id": "ctb-5-12",
          "type": "coding",
          "subject": "第5章 选择控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 5.12",
          "stem": "<p><strong>【习题 5.12 · 体型判断】</strong>输入身高 <code>h</code>（米）和体重 <code>w</code>（千克），计算体指数 <code>t = w / (h * h)</code>：<code>t &lt; 18</code> 输出 <code>Underweight</code>；<code>18 ≤ t &lt; 25</code> 输出 <code>Normal</code>；<code>25 ≤ t &lt; 27</code> 输出 <code>Overweight</code>；<code>t ≥ 27</code> 输出 <code>Obese</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double h, w;\n    scanf(\"%lf %lf\", &h, &w);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double h, w, t;\n    if (scanf(\"%lf %lf\", &h, &w) != 2) return 0;\n    t = w / (h * h);\n    if (t < 18.0) printf(\"Underweight\\n\");\n    else if (t < 25.0) printf(\"Normal\\n\");\n    else if (t < 27.0) printf(\"Overweight\\n\");\n    else printf(\"Obese\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1.75 50\n",
              "expectedOutput": "Underweight",
              "note": "低体重"
            },
            {
              "input": "1.75 68\n",
              "expectedOutput": "Normal",
              "note": "正常体重"
            },
            {
              "input": "1.70 80\n",
              "expectedOutput": "Obese",
              "note": "肥胖"
            }
          ],
          "explanation": {
            "st": "计算 <code>t = w / (h * h)</code>（注意分母括号），再按升序阈值用 <code>if / else if / else</code> 逐段判定即可。",
            "sc": "",
            "kp": [
              "else-if多分支",
              "浮点数比较"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch6",
      "title": "第 6 章 循环控制结构",
      "questions": [
        {
          "id": "ctb-6-3",
          "type": "bugfix",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.3",
          "stem": "<p><strong>【习题 6.3 · 程序改错】</strong>爱因斯坦长阶梯问题：每步跨 2 阶剩 1 阶，跨 3 阶剩 2 阶，跨 5 阶剩 4 阶，跨 6 阶剩 5 阶，跨 7 阶刚好不剩。请找出并改正下面程序中的全部语法和逻辑错误，输出最少阶数。</p>",
          "starterCode": "#include <stdio.h>\nint main(void)\n{\n    int x = 1, find = 0;\n    while (!find);\n    {\n        if (x%2 = 1 && x%3 = 2 && x%5 = 4 && x%6 = 5 && x%7 = 0)\n        {\n            printf(\"x = %d\\n\", x);\n            find = 1;\n            x++;\n        }\n    }\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\nint main(void)\n{\n    int x = 1, find = 0;\n    while (!find)\n    {\n        if (x % 2 == 1 && x % 3 == 2 && x % 5 == 4 && x % 6 == 5 && x % 7 == 0)\n        {\n            printf(\"x = %d\\n\", x);\n            find = 1;\n        }\n        x++;\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "x = 119",
              "note": "最少阶数为119"
            }
          ],
          "explanation": {
            "st": "原程序共有 3 处经典循环错误：① 第 5 行 <code>while (!find);</code> 末尾多了分号，使循环体变成空语句导致死循环；② 第 7 行把判等运算符 <code>==</code> 全错写成了赋值运算符 <code>=</code>；③ 第 11 行 <code>x++;</code> 写进了 <code>if</code> 分支内部，不满足条件时 <code>x</code> 永远停在 1 导致死循环，必须移到 <code>if</code> 外部。",
            "sc": "",
            "kp": [
              "while后多分号死循环",
              "==与=混淆",
              "循环变量更新位置"
            ]
          }
        },
        {
          "id": "ctb-6-4",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.4",
          "stem": "<p><strong>【习题 6.4】</strong>输入正整数 <code>n</code>，编程计算并输出 <code>1</code> 到 <code>n</code> 之间所有整数的平方和立方，每行输出格式：<code>i i² i³</code>（空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        printf(\"%d %d %d\\n\", i, i * i, i * i * i);\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3\n",
              "expectedOutput": "1 1 1\n2 4 8\n3 9 27",
              "note": "n=3"
            },
            {
              "input": "1\n",
              "expectedOutput": "1 1 1",
              "note": "n=1"
            },
            {
              "input": "5\n",
              "expectedOutput": "1 1 1\n2 4 8\n3 9 27\n4 16 64\n5 25 125",
              "note": "n=5"
            }
          ],
          "explanation": {
            "st": "使用计数控制 <code>for (i = 1; i &lt;= n; i++)</code> 逐行输出 <code>i</code>、<code>i*i</code> 和 <code>i*i*i</code> 即可。",
            "sc": "",
            "kp": [
              "for计数循环"
            ]
          }
        },
        {
          "id": "ctb-6-5",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.5",
          "stem": "<p><strong>【习题 6.5】</strong>编程按每隔 <code>10°</code> 输出 <code>0°</code> 到 <code>300°</code> 之间的华氏温度 <code>F</code> 到摄氏温度 <code>C = 5/9 × (F - 32)</code> 对照表，每行输出 <code>F C</code>（<code>F</code> 为整数，<code>C</code> 保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int f;\n    for (f = 0; f <= 300; f += 10) {\n        double c = 5.0 / 9.0 * (f - 32);\n        printf(\"%d %.2f\\n\", f, c);\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "0 -17.78\n10 -12.22\n20 -6.67\n30 -1.11\n40 4.44\n50 10.00\n60 15.56\n70 21.11\n80 26.67\n90 32.22\n100 37.78\n110 43.33\n120 48.89\n130 54.44\n140 60.00\n150 65.56\n160 71.11\n170 76.67\n180 82.22\n190 87.78\n200 93.33\n210 98.89\n220 104.44\n230 110.00\n240 115.56\n250 121.11\n260 126.67\n270 132.22\n280 137.78\n290 143.33\n300 148.89",
              "note": "0~300步长10对照表"
            }
          ],
          "explanation": {
            "st": "步长 <code>f += 10</code> 遍历 0～300，核心易错点是公式必须写 <code>5.0 / 9.0 * (f - 32)</code>（写成 <code>5 / 9</code> 会整除得 0！）。",
            "sc": "",
            "kp": [
              "步长循环",
              "整数除法陷阱"
            ]
          }
        },
        {
          "id": "ctb-6-6",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.6",
          "stem": "<p><strong>【习题 6.6】</strong>银行一年整存零取月息为 <code>1.875%</code>，某人计划今后 5 年每年年底取出 <code>1000</code> 元，到第 5 年年底刚好取完（每年年底结算一次，扣除取出金额，剩余作下年本金；每年利息按月单利 <code>12 × 1.875%</code> 计算）。编程计算第 1 年年初应存入多少钱（保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请用逆推循环计算第1年年初存款额\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double money = 0.0;\n    int i;\n    for (i = 0; i < 5; i++) {\n        money = (money + 1000.0) / (1.0 + 12.0 * 0.01875);\n    }\n    printf(\"%.2f\\n\", money);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "2833.29",
              "note": "5年逆推本金"
            }
          ],
          "explanation": {
            "st": "采用<strong>逆推法</strong>：第 5 年底取完后余额为 0，故第 5 年初需有 <code>(0 + 1000) / (1 + 12 * 0.01875)</code>；一般地，第 <code>i</code> 年初本金 = <code>(第i年底剩余 + 1000) / 1.225</code>，连续逆推 5 次即得第 1 年初应存本金。",
            "sc": "",
            "kp": [
              "逆推法",
              "递推循环"
            ]
          }
        },
        {
          "id": "ctb-6-7",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.7",
          "stem": "<p><strong>【习题 6.7】</strong>假设今年工业产值为 100 万元，年产值增长率 <code>rate</code>（小数形式，如 <code>0.08</code> 表示 8%）由键盘输入，编程计算经过多少年后产值可实现翻一番（达到或超过 200 万元）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double rate;\n    scanf(\"%lf\", &rate);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double rate, output = 100.0;\n    int year = 0;\n    if (scanf(\"%lf\", &rate) != 1) return 0;\n    while (output < 200.0) {\n        output *= (1.0 + rate);\n        year++;\n    }\n    printf(\"%d\\n\", year);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "0.08\n",
              "expectedOutput": "10",
              "note": "增长率8%需10年"
            },
            {
              "input": "0.10\n",
              "expectedOutput": "8",
              "note": "增长率10%需8年"
            },
            {
              "input": "0.06\n",
              "expectedOutput": "12",
              "note": "增长率6%需12年"
            }
          ],
          "explanation": {
            "st": "循环次数未知，属于典型的<strong>条件控制循环</strong>：用 <code>while (output &lt; 200.0)</code> 逐年累乘 <code>1 + rate</code> 并递增 <code>year</code>，跳出循环即得翻番年数。",
            "sc": "",
            "kp": [
              "while条件循环",
              "累乘模拟"
            ]
          }
        },
        {
          "id": "ctb-6-8",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.8",
          "stem": "<p><strong>【习题 6.8】</strong>利用格雷戈里-莱布尼茨级数 <code>π/4 = 1 - 1/3 + 1/5 - 1/7 + ...</code> 编程计算 <code>π</code> 的近似值，直到最后一项的绝对值小于 <code>10⁻⁴</code> 时为止（该项也计入或按教材 <code>do-while</code> 累加至满足条件停止，本题按教材 <code>while (fabs(term) &gt;= 1e-4)</code> 计算并输出 <code>π值 项数</code>，<code>π</code> 保留 4 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double sum = 0.0, term = 1.0;\n    int sign = 1, denom = 1, count = 0;\n    while (fabs(term) >= 1e-4) {\n        sum += term;\n        count++;\n        sign = -sign;\n        denom += 2;\n        term = (double)sign / denom;\n    }\n    printf(\"%.4f %d\\n\", sum * 4.0, count);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "3.1414 5000",
              "note": "精度1e-4共累加5000项"
            }
          ],
          "explanation": {
            "st": "用 <code>sign = -sign</code> 交替变号，分母 <code>denom += 2</code> 依次取 1, 3, 5, ...，当 <code>fabs(term) &gt;= 1e-4</code> 时继续累加（注意分子必须转为 <code>double</code> 避免整除），最后结果乘 4 得 <code>π</code>。",
            "sc": "",
            "kp": [
              "级数逼近",
              "符号交替变量",
              "循环终止精度控制"
            ]
          }
        },
        {
          "id": "ctb-6-9",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.9",
          "stem": "<p><strong>【习题 6.9】</strong>利用级数 <code>e = 1 + 1/1! + 1/2! + 1/3! + ... + 1/n!</code> 编程计算 <code>e</code> 的近似值，直到通项 <code>1/n! &lt; 10⁻⁵</code> 时停止，输出 <code>e值 累加项数</code>（<code>e</code> 保留 5 位小数，项数含首项 <code>1</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请利用前项递推后项计算 e\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double e = 1.0, term = 1.0;\n    int n = 1, count = 1;\n    while (term >= 1e-5) {\n        term = term / n;\n        e += term;\n        count++;\n        n++;\n    }\n    printf(\"%.5f %d\\n\", e, count);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "2.71828 10",
              "note": "精度1e-5共10项"
            }
          ],
          "explanation": {
            "st": "关键技巧是<strong>利用前项推后项</strong>：第 <code>n</code> 项 <code>1/n!</code> 等于前一项除以 <code>n</code>（<code>term /= n</code>），这样只需单层循环且避免阶乘整数溢出。",
            "sc": "",
            "kp": [
              "递推优化级数",
              "避免阶乘溢出"
            ]
          }
        },
        {
          "id": "ctb-6-10",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.10",
          "stem": "<p><strong>【习题 6.10】</strong>水仙花数是指各位数字的立方和等于该数本身的三位数（如 <code>153 = 1³ + 5³ + 3³</code>）。请编程计算并按升序输出所有水仙花数（每行一个）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, a, b, c;\n    for (n = 100; n <= 999; n++) {\n        a = n / 100;\n        b = (n / 10) % 10;\n        c = n % 10;\n        if (a * a * a + b * b * b + c * c * c == n) {\n            printf(\"%d\\n\", n);\n        }\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "153\n370\n371\n407",
              "note": "全部4个水仙花数"
            }
          ],
          "explanation": {
            "st": "枚举全部三位数 <code>100..999</code>，拆出百位 <code>a</code>、十位 <code>b</code>、个位 <code>c</code>，检验 <code>a³ + b³ + c³ == n</code> 即可。",
            "sc": "",
            "kp": [
              "穷举法",
              "数位拆分"
            ]
          }
        },
        {
          "id": "ctb-6-11",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.11",
          "stem": "<p><strong>【习题 6.11】</strong>已知不等式 <code>1! + 2! + ... + m! &lt; n</code>，输入正整数 <code>n</code>（<code>n &gt; 1</code>），编程输出满足该不等式的最大正整数解 <code>m</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    scanf(\"%lld\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    long long n, sum = 0, term = 1;\n    int m = 0;\n    if (scanf(\"%lld\", &n) != 1) return 0;\n    while (1) {\n        m++;\n        term *= m;\n        if (sum + term >= n) {\n            m--;\n            break;\n        }\n        sum += term;\n    }\n    printf(\"%d\\n\", m);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "10\n",
              "expectedOutput": "3",
              "note": "1!+2!+3!=9<10"
            },
            {
              "input": "9\n",
              "expectedOutput": "2",
              "note": "严格小于9"
            },
            {
              "input": "100000\n",
              "expectedOutput": "8",
              "note": "1!+..+8!=46233<100000"
            }
          ],
          "explanation": {
            "st": "用 <code>term *= m</code> 递推阶乘，累加前先判断 <code>sum + term &gt;= n</code>，一旦超限立刻回退 <code>m--</code> 并跳出，既避免嵌套循环又避免越界多加一项。",
            "sc": "",
            "kp": [
              "递推阶乘和",
              "边界条件控制"
            ]
          }
        },
        {
          "id": "ctb-6-12",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.12",
          "stem": "<p><strong>【习题 6.12】</strong>从键盘依次输入若干整数，编程计算并输出这些正数的和；当输入<strong>负数或零</strong>时表示输入结束。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int x, sum = 0;\n    while (scanf(\"%d\", &x) == 1 && x > 0) {\n        sum += x;\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5 10 3 0\n",
              "expectedOutput": "18",
              "note": "遇0结束"
            },
            {
              "input": "4 8 -2 9\n",
              "expectedOutput": "12",
              "note": "遇负数立即结束不读9"
            },
            {
              "input": "-1\n",
              "expectedOutput": "0",
              "note": "首个非正数"
            }
          ],
          "explanation": {
            "st": "利用哨兵值控制 <code>while</code> 循环：一旦读入 <code>x &lt;= 0</code> 立刻终止循环并输出已累加的和 <code>sum</code>。",
            "sc": "",
            "kp": [
              "哨兵值循环",
              "break/条件终止"
            ]
          }
        },
        {
          "id": "ctb-6-13",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.13",
          "stem": "<p><strong>【习题 6.13】</strong>从键盘输入若干整数，编程计算并输出其中所有正数的和：输入<strong>负数时不累加但继续输入</strong>，输入<strong>零</strong>时表示输入结束。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请使用 break 与 continue 完成\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int x, sum = 0;\n    while (scanf(\"%d\", &x) == 1) {\n        if (x == 0) break;\n        if (x < 0) continue;\n        sum += x;\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4 8 -2 9 0\n",
              "expectedOutput": "21",
              "note": "跳过-2继续累加9"
            },
            {
              "input": "-5 -3 -1 0\n",
              "expectedOutput": "0",
              "note": "全负数"
            },
            {
              "input": "10 -4 20 -6 30 0\n",
              "expectedOutput": "60",
              "note": "正负交替"
            }
          ],
          "explanation": {
            "st": "本题专门对比 <code>break</code> 与 <code>continue</code>：遇到 <code>0</code> 用 <code>break</code> 结束整个循环；遇到负数用 <code>continue</code> 跳过本次累加直接进入下一次输入。",
            "sc": "",
            "kp": [
              "break与continue对比"
            ]
          }
        },
        {
          "id": "ctb-6-14",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.14",
          "stem": "<p><strong>【习题 6.14 · 马克思趣味数学题】</strong>男人、女人和小孩总计 30 人在饭店吃饭共花 50 先令，每个男人花 3 先令、每个女人花 2 先令、每个小孩花 1 先令。请用穷举法输出所有非负整数解（按男人人数升序，每行格式：<code>男 女 小孩</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int x, y, z;\n    for (x = 0; x <= 16; x++) {\n        for (y = 0; y <= 25; y++) {\n            z = 30 - x - y;\n            if (z >= 0 && 3 * x + 2 * y + z == 50) {\n                printf(\"%d %d %d\\n\", x, y, z);\n            }\n        }\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "0 20 10\n1 18 11\n2 16 12\n3 14 13\n4 12 14\n5 10 15\n6 8 16\n7 6 17\n8 4 18\n9 2 19\n10 0 20",
              "note": "共11组解"
            }
          ],
          "explanation": {
            "st": "用总人数约束 <code>z = 30 - x - y</code> 将三重循环降为两重循环，只需检验 <code>z &gt;= 0</code> 且 <code>3*x + 2*y + z == 50</code>。",
            "sc": "",
            "kp": [
              "穷举法降维优化",
              "嵌套循环"
            ]
          }
        },
        {
          "id": "ctb-6-15",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.15",
          "stem": "<p><strong>【习题 6.15 · 鸡兔同笼】</strong>鸡兔同笼，共有 98 个头、386 只脚，请用穷举法编程计算并输出鸡和兔各有多少只（格式：<code>鸡 兔</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int chicken, rabbit;\n    for (chicken = 0; chicken <= 98; chicken++) {\n        rabbit = 98 - chicken;\n        if (2 * chicken + 4 * rabbit == 386) {\n            printf(\"%d %d\\n\", chicken, rabbit);\n        }\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "3 95",
              "note": "3只鸡、95只兔"
            }
          ],
          "explanation": {
            "st": "枚举鸡的数量 <code>0..98</code>，则兔为 <code>98 - chicken</code>，单层循环判断总脚数 <code>2*chicken + 4*rabbit == 386</code> 即可。",
            "sc": "",
            "kp": [
              "穷举法",
              "单层循环优化"
            ]
          }
        },
        {
          "id": "ctb-6-16",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.16",
          "stem": "<p><strong>【习题 6.16 · 百钱买百鸡】</strong>公鸡每只 5 元，母鸡每只 3 元，小鸡 3 只 1 元。用 100 元买 100 只鸡，请用穷举法输出所有非负整数方案（按公鸡数量升序，每行格式：<code>公鸡 母鸡 小鸡</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int x, y, z;\n    for (x = 0; x <= 20; x++) {\n        for (y = 0; y <= 33; y++) {\n            z = 100 - x - y;\n            if (z >= 0 && z % 3 == 0 && 5 * x + 3 * y + z / 3 == 100) {\n                printf(\"%d %d %d\\n\", x, y, z);\n            }\n        }\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "0 25 75\n4 18 78\n8 11 81\n12 4 84",
              "note": "经典4组解"
            }
          ],
          "explanation": {
            "st": "核心易错点是<strong>必须判断 <code>z % 3 == 0</code></strong>！因为 C 语言中整数除法 <code>z / 3</code> 会截断小数，不判断整除就会把诸如 <code>z = 76</code> 之类的假解当成真解输出。",
            "sc": "",
            "kp": [
              "穷举法",
              "整除校验陷阱"
            ]
          }
        },
        {
          "id": "ctb-6-17",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.17",
          "stem": "<p><strong>【习题 6.17】</strong>用 100 元人民币兑换 10 元、5 元和 1 元纸币（<strong>每一种都要有，即至少 1 张</strong>）共 50 张，编程输出所有兑换方案（按 10 元张数升序，每行格式：<code>10元张数 5元张数 1元张数</code>）及最后一行输出总方案数。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c, cnt = 0;\n    for (a = 1; a <= 9; a++) {\n        for (b = 1; b <= 19; b++) {\n            c = 50 - a - b;\n            if (c >= 1 && 10 * a + 5 * b + c == 100) {\n                printf(\"%d %d %d\\n\", a, b, c);\n                cnt++;\n            }\n        }\n    }\n    printf(\"%d\\n\", cnt);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "2 8 40\n1",
              "note": "唯一解：2张10元、8张5元、40张1元"
            }
          ],
          "explanation": {
            "st": "每种至少 1 张，因此循环初值均为 1 且需保证 <code>c = 50 - a - b &gt;= 1</code>，同时满足面额总和 <code>10*a + 5*b + c == 100</code>。",
            "sc": "",
            "kp": [
              "穷举法",
              "边界约束"
            ]
          }
        },
        {
          "id": "ctb-6-18",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.18",
          "stem": "<p><strong>【习题 6.18】</strong>按输入模式 <code>mode</code>（<code>1</code>=完整 9×9 矩阵、<code>2</code>=左下三角、<code>3</code>=右上三角）输出九九乘法表数据体（每个数占 4 位 <code>%4d</code>，右上三角缺失位补 4 个空格，行末无多余处理直接换行）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int mode;\n    scanf(\"%d\", &mode);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int mode, i, j;\n    if (scanf(\"%d\", &mode) != 1) return 0;\n    for (i = 1; i <= 9; i++) {\n        for (j = 1; j <= 9; j++) {\n            if (mode == 1) {\n                printf(\"%4d\", i * j);\n            } else if (mode == 2) {\n                if (j <= i) printf(\"%4d\", i * j);\n            } else if (mode == 3) {\n                if (j < i) printf(\"    \");\n                else printf(\"%4d\", i * j);\n            }\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2\n",
              "expectedOutput": "   1\n   2   4\n   3   6   9\n   4   8  12  16\n   5  10  15  20  25\n   6  12  18  24  30  36\n   7  14  21  28  35  42  49\n   8  16  24  32  40  48  56  64\n   9  18  27  36  45  54  63  72  81",
              "note": "左下三角"
            },
            {
              "input": "3\n",
              "expectedOutput": "   1   2   3   4   5   6   7   8   9\n       4   6   8  10  12  14  16  18\n           9  12  15  18  21  24  27\n              16  20  24  28  32  36\n                  25  30  35  40  45\n                      36  42  48  54\n                          49  56  63\n                              64  72\n                                  81",
              "note": "右上三角"
            },
            {
              "input": "1\n",
              "expectedOutput": "   1   2   3   4   5   6   7   8   9\n   2   4   6   8  10  12  14  16  18\n   3   6   9  12  15  18  21  24  27\n   4   8  12  16  20  24  28  32  36\n   5  10  15  20  25  30  35  40  45\n   6  12  18  24  30  36  42  48  54\n   7  14  21  28  35  42  49  56  63\n   8  16  24  32  40  48  56  64  72\n   9  18  27  36  45  54  63  72  81",
              "note": "完整9x9表"
            }
          ],
          "explanation": {
            "st": "通过控制内层列索引 <code>j</code> 与行索引 <code>i</code> 的关系决定图形：完整表打印全部 <code>1..9</code>；左下三角只打印 <code>j &lt;= i</code>；右上三角当 <code>j &lt; i</code> 时打印等宽 4 空格占位。",
            "sc": "",
            "kp": [
              "嵌套循环打印图形",
              "格式化域宽%4d"
            ]
          }
        },
        {
          "id": "ctb-6-19",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.19",
          "stem": "<p><strong>【习题 6.19（选做）】</strong>陌生人每天给百万富翁 10 万元，连续 30 天；百万富翁第 1 天给陌生人 1 分钱，第 2 天 2 分钱，第 3 天 4 分钱……每天翻倍直到第 30 天。编程输出陌生人总计给百万富翁的钱数和百万富翁总计给陌生人的钱数（单位均为元，空格分隔，保留 2 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double stranger = 0.0, rich = 0.0, dayPay = 0.01;\n    int day;\n    for (day = 1; day <= 30; day++) {\n        stranger += 100000.0;\n        rich += dayPay;\n        dayPay *= 2.0;\n    }\n    printf(\"%.2f %.2f\\n\", stranger, rich);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "3000000.00 10737418.23",
              "note": "30天指数爆炸对比"
            }
          ],
          "explanation": {
            "st": "指数增长威力惊人：<code>2³⁰ - 1 = 1073741823</code> 分 = <code>10737418.23</code> 元，远超 300 万元。用 <code>double</code> 累加（或整数以“分”累加后除以 100.0）可避免 32 位 <code>int</code> 溢出。",
            "sc": "",
            "kp": [
              "指数累加",
              "防整数溢出"
            ]
          }
        },
        {
          "id": "ctb-6-20",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.20",
          "stem": "<p><strong>【习题 6.20（选做）】</strong>一辆肇事卡车的 4 位车牌号满足：前两位数字相同，后两位数字相同但与前两位不同，且这个 4 位数恰好是一个整数的平方。请编程找出并输出该车牌号。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b, num, k;\n    for (a = 1; a <= 9; a++) {\n        for (b = 0; b <= 9; b++) {\n            if (a == b) continue;\n            num = a * 1100 + b * 11;\n            for (k = 32; k * k <= num; k++) {\n                if (k * k == num) {\n                    printf(\"%d\\n\", num);\n                }\n            }\n        }\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "7744",
              "note": "7744 = 88^2"
            }
          ],
          "explanation": {
            "st": "枚举前两位数字 <code>a</code>（1..9）与后两位数字 <code>b</code>（0..9，且 <code>a != b</code>），拼出四位数 <code>num = 1100*a + 11*b</code>，用整数 <code>k*k == num</code> 检验完全平方数（比浮点 <code>sqrt</code> 更精准无误差）。",
            "sc": "",
            "kp": [
              "穷举法",
              "完全平方数整数判定"
            ]
          }
        },
        {
          "id": "ctb-6-21",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.21",
          "stem": "<p><strong>【习题 6.21（选做）】</strong>三艘军舰同时开始放礼炮各 21 响：A 舰每隔 5 秒放 1 次，B 舰每隔 6 秒放 1 次，C 舰每隔 7 秒放 1 次（第 1 响在 0 秒同时发出，同一时刻多舰同时开炮只能听到 1 声）。编程计算观众总共可以听到多少次礼炮声。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int t, count = 0;\n    for (t = 0; t <= 20 * 7; t++) {\n        int fired = 0;\n        if (t <= 20 * 5 && t % 5 == 0) fired = 1;\n        if (t <= 20 * 6 && t % 6 == 0) fired = 1;\n        if (t <= 20 * 7 && t % 7 == 0) fired = 1;\n        if (fired) count++;\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "54",
              "note": "63-4-3-3+1=54声"
            }
          ],
          "explanation": {
            "st": "按时间轴 <code>t = 0 .. 140</code> 逐秒扫描：只要三艘舰中<strong>至少有一艘</strong>在时刻 <code>t</code> 放炮（且未超过各自 21 响上限：A 在 0..100、B 在 0..120、C 在 0..140），就计为 1 声。避免容斥漏算边界。",
            "sc": "",
            "kp": [
              "时间轴枚举",
              "去重计数"
            ]
          }
        },
        {
          "id": "ctb-6-22",
          "type": "coding",
          "subject": "第6章 循环控制结构",
          "sourceLabelOverride": "C语言教材 · 习题 6.22",
          "stem": "<p><strong>【习题 6.22 · 国王的许诺】</strong>在 8×8 共 64 格棋盘上放麦粒：第 1 格放 1 粒，第 2 格放 2 粒，第 3 格放 4 粒……每格比前一格加 1 倍。编程计算 64 格总麦粒数和折合立方米数（已知 1 立方米约 <code>1.42×10⁸</code> 粒），按科学计数法 <code>%.4e %.4e</code> 输出。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double term = 1.0, sum = 0.0;\n    int i;\n    for (i = 1; i <= 64; i++) {\n        sum += term;\n        term *= 2.0;\n    }\n    printf(\"%.4e %.4e\\n\", sum, sum / 1.42e8);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "1.8447e+19 1.2991e+11",
              "note": "约1.8447e19粒，约1.2991e11立方米"
            }
          ],
          "explanation": {
            "st": "64 格之和为 <code>2⁶⁴ - 1 ≈ 1.8447×10¹⁹</code>，远超 32 位和有符号 64 位整数上限，必须使用 <code>double</code>（或 <code>unsigned long long</code>）配合递推 <code>term *= 2.0</code> 计算。",
            "sc": "",
            "kp": [
              "科学计数法%e",
              "大数防溢出",
              "前项推后项"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch7",
      "title": "第 7 章 函数与模块化程序设计",
      "questions": [
        {
          "id": "ctb-7-3",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.3",
          "stem": "<p><strong>【习题 7.3】</strong>编写函数 <code>int Max(int a, int b)</code> 计算两整数的最大值，在主函数中调用该函数计算并输出从键盘输入的两个整数的最大值。</p>",
          "starterCode": "#include <stdio.h>\n\nint Max(int a, int b) {\n    // 请补充函数实现\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", Max(a, b));\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint Max(int a, int b) {\n    return a > b ? a : b;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    printf(\"%d\\n\", Max(a, b));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "12 35\n",
              "expectedOutput": "35",
              "note": "正数"
            },
            {
              "input": "-8 -3\n",
              "expectedOutput": "-3",
              "note": "负数"
            },
            {
              "input": "7 7\n",
              "expectedOutput": "7",
              "note": "相等"
            }
          ],
          "explanation": {
            "st": "在 <code>Max(int a, int b)</code> 中直接返回 <code>a &gt; b ? a : b</code>，注意形参列表每个参数都必须单独声明类型（不能写成 <code>int a, b</code>）。",
            "sc": "",
            "kp": [
              "函数定义与调用",
              "返回值"
            ]
          }
        },
        {
          "id": "ctb-7-4",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.4",
          "stem": "<p><strong>【习题 7.4】</strong>编写函数 <code>int Lcm(int a, int b)</code> 计算两个正整数的最小公倍数（LCM），在主函数中调用并输出结果。</p>",
          "starterCode": "#include <stdio.h>\n\nint Lcm(int a, int b) {\n    // 请补充实现\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", Lcm(a, b));\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint Lcm(int a, int b) {\n    int m = a > b ? a : b;\n    while (m % a != 0 || m % b != 0) {\n        m++;\n    }\n    return m;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    printf(\"%d\\n\", Lcm(a, b));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "12 18\n",
              "expectedOutput": "36",
              "note": "有公因数"
            },
            {
              "input": "7 13\n",
              "expectedOutput": "91",
              "note": "互质"
            },
            {
              "input": "6 24\n",
              "expectedOutput": "24",
              "note": "倍数关系"
            }
          ],
          "explanation": {
            "st": "穷举法从 <code>max(a, b)</code> 起逐一递增（或每次加 <code>max(a, b)</code> 加速）找到第一个同时整除 <code>a</code> 和 <code>b</code> 的数；大数场景也可先算最大公约数再用 <code>a / gcd(a, b) * b</code>（先除后乘防溢出）。",
            "sc": "",
            "kp": [
              "最小公倍数LCM",
              "函数封装"
            ]
          }
        },
        {
          "id": "ctb-7-5",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.5",
          "stem": "<p><strong>【习题 7.5】</strong>参考例 7.4，编写求阶乘函数 <code>long long Fact(int n)</code>，输入正整数 <code>n</code>（<code>1 ≤ n ≤ 20</code>），输出 <code>1</code> 到 <code>n</code> 每个整数的阶乘（每行格式：<code>i! = 阶乘值</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nlong long Fact(int n) {\n    // 请补充实现\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请调用 Fact 输出 1..n 的阶乘\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nlong long Fact(int n) {\n    long long res = 1;\n    int i;\n    for (i = 2; i <= n; i++) res *= i;\n    return res;\n}\n\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) {\n        printf(\"%d! = %lld\\n\", i, Fact(i));\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3\n",
              "expectedOutput": "1! = 1\n2! = 2\n3! = 6",
              "note": "n=3"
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
          "explanation": {
            "st": "将单次阶乘封装为独立函数 <code>Fact(int n)</code>，使用 <code>long long</code>（支持到 <code>20!</code> 不溢出），主函数循环调用输出即可。",
            "sc": "",
            "kp": [
              "函数复用",
              "long long防溢出"
            ]
          }
        },
        {
          "id": "ctb-7-6",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.6",
          "stem": "<p><strong>【习题 7.6】</strong>利用求阶乘函数 <code>Fact(int n)</code>，输入正整数 <code>n</code>（<code>1 ≤ n ≤ 20</code>），编程计算并输出 <code>1! + 2! + ... + n!</code> 的值。</p>",
          "starterCode": "#include <stdio.h>\n\nlong long Fact(int n) {\n    // 请补充实现\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nlong long Fact(int n) {\n    long long res = 1;\n    int i;\n    for (i = 2; i <= n; i++) res *= i;\n    return res;\n}\n\nint main(void) {\n    int n, i;\n    long long sum = 0;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 1; i <= n; i++) sum += Fact(i);\n    printf(\"%lld\\n\", sum);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3\n",
              "expectedOutput": "9",
              "note": "1+2+6=9"
            },
            {
              "input": "5\n",
              "expectedOutput": "153",
              "note": "1+2+6+24+120=153"
            },
            {
              "input": "10\n",
              "expectedOutput": "4037913",
              "note": "n=10"
            }
          ],
          "explanation": {
            "st": "主函数累加 <code>sum += Fact(i)</code>，注意累加变量 <code>sum</code> 同样使用 <code>long long</code> 且必须初始化为 <code>0</code>。",
            "sc": "",
            "kp": [
              "函数调用累加",
              "变量初始化"
            ]
          }
        },
        {
          "id": "ctb-7-7",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.7",
          "stem": "<p><strong>【习题 7.7】</strong>编写求两个正整数最大公约数（GCD）的函数 <code>int Gcd(int a, int b)</code>（教材要求掌握穷举法、欧几里得辗转相除法、更相减损递归法三种思路，推荐用欧几里得法），输入两个正整数，输出它们的最大公约数。</p>",
          "starterCode": "#include <stdio.h>\n\nint Gcd(int a, int b) {\n    // 请补充欧几里得辗转相除法或递归法\n}\n\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", Gcd(a, b));\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint Gcd(int a, int b) {\n    int r;\n    while (b != 0) {\n        r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 0;\n    printf(\"%d\\n\", Gcd(a, b));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "50 15\n",
              "expectedOutput": "5",
              "note": "教材示例"
            },
            {
              "input": "48 18\n",
              "expectedOutput": "6",
              "note": "一般情况"
            },
            {
              "input": "17 31\n",
              "expectedOutput": "1",
              "note": "互质"
            }
          ],
          "explanation": {
            "st": "欧几里得算法（辗转相除法）核心性质：<code>Gcd(a, b) = Gcd(b, a % b)</code>，直到余数为 0 时非零除数即为最大公约数，时间复杂度仅 <code>O(log min(a,b))</code>，是机试必背模板！",
            "sc": "",
            "kp": [
              "欧几里得算法",
              "最大公约数GCD",
              "迭代与递归"
            ]
          }
        },
        {
          "id": "ctb-7-8",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.8",
          "stem": "<p><strong>【习题 7.8（选做）】</strong>5 个水手在岛上发现一堆椰子：第 1 个水手把椰子平分 5 份多出 1 个给猴子，藏起 1 份；第 2、3、4、5 个水手依次对剩余椰子同样操作（每次均平分 5 份多出 1 个给猴子，拿走 1 份，第 5 个水手分完后剩下的 4 份均为正整数）。用迭代法计算并输出原来这堆椰子<strong>至少</strong>有多少个。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充逆推迭代代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int last, x, i, ok;\n    for (last = 1; ; last++) {\n        x = last * 5 + 1; /* 第5个水手分之前的数量 */\n        ok = 1;\n        for (i = 4; i >= 1; i--) {\n            if (x % 4 != 0) {\n                ok = 0;\n                break;\n            }\n            x = x / 4 * 5 + 1;\n        }\n        if (ok) {\n            printf(\"%d\\n\", x);\n            break;\n        }\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "3121",
              "note": "5^5 - 4 = 3121"
            }
          ],
          "explanation": {
            "st": "采用<strong>逆推迭代法</strong>：枚举第 5 个水手分得的每份数量 <code>last = 1, 2, ...</code>，第 5 次分前有 <code>x = 5*last + 1</code>；向前反推 4 次，每次必须满足 <code>x % 4 == 0</code> 且前一步为 <code>x / 4 * 5 + 1</code>，首次全部整除的解即最小总数 <code>3121</code>（数学通解 <code>5⁵ - 4</code>）。",
            "sc": "",
            "kp": [
              "逆推迭代法",
              "整除约束"
            ]
          }
        },
        {
          "id": "ctb-7-9",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.9",
          "stem": "<p><strong>【习题 7.9（选做）】</strong>有 <code>n</code> 个人围坐在一起，第 <code>n</code> 个人比第 <code>n-1</code> 个人大 2 岁……第 1 个人说自己 10 岁。请用<strong>递归函数</strong> <code>int Age(int n)</code> 计算并输出第 <code>n</code> 个人的年龄（教材求 <code>n=5</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint Age(int n) {\n    // 请补充递归实现\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", Age(n));\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint Age(int n) {\n    if (n == 1) return 10;\n    return Age(n - 1) + 2;\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    printf(\"%d\\n\", Age(n));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n",
              "expectedOutput": "18",
              "note": "教材第5个人18岁"
            },
            {
              "input": "1\n",
              "expectedOutput": "10",
              "note": "递归基"
            },
            {
              "input": "10\n",
              "expectedOutput": "28",
              "note": "第10个人"
            }
          ],
          "explanation": {
            "st": "最经典的入门递归：明确递归出口 <code>if (n == 1) return 10;</code> 与递推式 <code>Age(n) = Age(n-1) + 2</code>。",
            "sc": "",
            "kp": [
              "递归出口",
              "递归递推式"
            ]
          }
        },
        {
          "id": "ctb-7-10",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.10",
          "stem": "<p><strong>【习题 7.10（选做）· 魔术师猜数】</strong>观众心里想一个 3 位数 <code>abc</code>，报出其余 5 个排列 <code>acb + bac + bca + cab + cba</code> 的和值 <code>m</code>。请编程猜出原数 <code>abc</code>（若有解输出该三位数；若无解输出 <code>Wrong</code>）。</p><p><strong>示例：</strong>输入 <code>1999</code> 输出 <code>443</code>；输入 <code>1998</code> 输出 <code>Wrong</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int m;\n    scanf(\"%d\", &m);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int m, a, b, c;\n    if (scanf(\"%d\", &m) != 1) return 0;\n    for (a = 1; a <= 9; a++) {\n        for (b = 0; b <= 9; b++) {\n            for (c = 0; c <= 9; c++) {\n                int total6 = 222 * (a + b + c);\n                int orig = 100 * a + 10 * b + c;\n                if (total6 - orig == m) {\n                    printf(\"%d\\n\", orig);\n                    return 0;\n                }\n            }\n        }\n    }\n    printf(\"Wrong\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1999\n",
              "expectedOutput": "443",
              "note": "教材有解示例"
            },
            {
              "input": "1998\n",
              "expectedOutput": "Wrong",
              "note": "教材无解示例"
            },
            {
              "input": "1209\n",
              "expectedOutput": "123",
              "note": "123的其余5排列之和"
            }
          ],
          "explanation": {
            "st": "6 个排列的总和恒等于 <code>222 * (a + b + c)</code>，因此其余 5 个数之和为 <code>222*(a+b+c) - (100*a + 10*b + c)</code>。只需穷举 <code>a∈[1..9], b,c∈[0..9]</code> 验证等式是否等于 <code>m</code> 即可。",
            "sc": "",
            "kp": [
              "数学化简",
              "穷举验证"
            ]
          }
        },
        {
          "id": "ctb-7-12",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.12",
          "stem": "<p><strong>【习题 7.12（选做）· 汉诺塔问题】</strong>有 <code>n</code> 个圆盘按从小到大顺序叠放在 <code>A</code> 柱上，需借助 <code>C</code> 柱全部移动到 <code>B</code> 柱上（每次移 1 个，小盘只能在大盘上）。用递归函数编程输出每一步移动方案（每行格式：<code>圆盘编号: 源柱-&gt;目标柱</code>，如 <code>1: A-&gt;B</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid Hanoi(int n, char a, char b, char c) {\n    // 将 n 个盘从 a 借助 c 移到 b\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    Hanoi(n, 'A', 'B', 'C');\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid Move(int n, char from, char to) {\n    printf(\"%d: %c->%c\\n\", n, from, to);\n}\n\nvoid Hanoi(int n, char a, char b, char c) {\n    if (n == 1) {\n        Move(1, a, b);\n    } else {\n        Hanoi(n - 1, a, c, b);\n        Move(n, a, b);\n        Hanoi(n - 1, c, b, a);\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    Hanoi(n, 'A', 'B', 'C');\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1\n",
              "expectedOutput": "1: A->B",
              "note": "1个盘"
            },
            {
              "input": "2\n",
              "expectedOutput": "1: A->C\n2: A->B\n1: C->B",
              "note": "2个盘3步"
            },
            {
              "input": "3\n",
              "expectedOutput": "1: A->B\n2: A->C\n1: B->C\n3: A->B\n1: C->A\n2: C->B\n1: A->B",
              "note": "3个盘7步"
            }
          ],
          "explanation": {
            "st": "分治递归三步走：① 把上面 <code>n-1</code> 个盘从 <code>a</code> 借 <code>b</code> 移到 <code>c</code>；② 把最底的第 <code>n</code> 号盘直接从 <code>a</code> 移到 <code>b</code>；③ 把 <code>c</code> 上的 <code>n-1</code> 个盘借 <code>a</code> 移到 <code>b</code>。总移动步数为 <code>2ⁿ - 1</code>。",
            "sc": "",
            "kp": [
              "汉诺塔递归",
              "分治思想"
            ]
          }
        },
        {
          "id": "ctb-7-13",
          "type": "coding",
          "subject": "第7章 函数与模块化程序设计",
          "sourceLabelOverride": "C语言教材 · 习题 7.13",
          "stem": "<p><strong>【习题 7.13 · 素数探求与质因数分解】</strong>编写函数 <code>int IsPrime(int m)</code>（利用试商到 <code>√m</code> 优化）。从键盘输入正整数 <code>m</code>（<code>m ≥ 2</code>）：若 <code>m</code> 是素数，输出 <code>It is a prime number</code>；若 <code>m</code> 是合数，将其按质因数从小到大顺序分解输出（格式如 <code>90=2*3*3*5</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint IsPrime(int m) {\n    // 请补充实现\n}\n\nint main(void) {\n    int m;\n    scanf(\"%d\", &m);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint IsPrime(int m) {\n    int i;\n    if (m < 2) return 0;\n    for (i = 2; i * i <= m; i++) {\n        if (m % i == 0) return 0;\n    }\n    return 1;\n}\n\nint main(void) {\n    int m, i, first = 1;\n    if (scanf(\"%d\", &m) != 1) return 0;\n    if (IsPrime(m)) {\n        printf(\"It is a prime number\\n\");\n    } else {\n        printf(\"%d=\", m);\n        int t = m;\n        for (i = 2; i * i <= t; i++) {\n            while (t % i == 0) {\n                if (!first) printf(\"*\");\n                printf(\"%d\", i);\n                first = 0;\n                t /= i;\n            }\n        }\n        if (t > 1) {\n            if (!first) printf(\"*\");\n            printf(\"%d\", t);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "90\n",
              "expectedOutput": "90=2*3*3*5",
              "note": "教材合数示例"
            },
            {
              "input": "17\n",
              "expectedOutput": "It is a prime number",
              "note": "教材素数示例"
            },
            {
              "input": "36\n",
              "expectedOutput": "36=2*2*3*3",
              "note": "完全平方合数"
            }
          ],
          "explanation": {
            "st": "试商条件用整数 <code>i * i &lt;= m</code> 替代浮点 <code>sqrt(m)</code> 既快又无精度误差；质因数分解时从 <code>i = 2</code> 起只要 <code>t % i == 0</code> 就不断整除并输出，最后若剩余 <code>t &gt; 1</code> 则它本身是最后一个大质因数。",
            "sc": "",
            "kp": [
              "素数判定√m优化",
              "质因数分解"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch8",
      "title": "第 8 章 数组和算法基础",
      "questions": [
        {
          "id": "ctb-8-3",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.3",
          "stem": "<p><strong>【习题 8.3】</strong>输入某班 <code>n</code> 个学生（<code>1 ≤ n ≤ 40</code>）某门课的成绩，用函数编程统计并输出不及格（<code>&lt; 60</code>）的学生人数。</p><p><strong>输入格式：</strong>第一行整数 <code>n</code>，第二行 <code>n</code> 个整数成绩。</p>",
          "starterCode": "#include <stdio.h>\n\nint CountFail(int score[], int n) {\n    // 请补充实现\n}\n\nint main(void) {\n    int n, i, score[40];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &score[i]);\n    printf(\"%d\\n\", CountFail(score, n));\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint CountFail(int score[], int n) {\n    int i, cnt = 0;\n    for (i = 0; i < n; i++) {\n        if (score[i] < 60) cnt++;\n    }\n    return cnt;\n}\n\nint main(void) {\n    int n, i, score[40];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%d\", &score[i]);\n    printf(\"%d\\n\", CountFail(score, n));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n85 59 60 42 90\n",
              "expectedOutput": "2",
              "note": "含60分边界"
            },
            {
              "input": "4\n70 80 90 100\n",
              "expectedOutput": "0",
              "note": "全及格"
            },
            {
              "input": "3\n30 40 50\n",
              "expectedOutput": "3",
              "note": "全不及格"
            }
          ],
          "explanation": {
            "st": "一维数组作函数参数传递的是数组首地址，因此调用时只写数组名 <code>score</code>（不带方括号），同时另传一个参数 <code>n</code> 指定元素个数。",
            "sc": "",
            "kp": [
              "一维数组传参",
              "数组遍历计数"
            ]
          }
        },
        {
          "id": "ctb-8-4",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.4",
          "stem": "<p><strong>【习题 8.4】</strong>输入某班学生某门课的成绩（最多 40 人），当输入为<strong>负值</strong>时表示输入结束。用函数编程统计并输出成绩<strong>高于平均分</strong>（严格大于）的学生人数。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint ReadScore(int score[]) {\n    int n = 0, x;\n    while (n < 40 && scanf(\"%d\", &x) == 1 && x >= 0) {\n        score[n++] = x;\n    }\n    return n;\n}\n\nint CountAboveAvg(int score[], int n) {\n    int i, sum = 0, cnt = 0;\n    double avg;\n    if (n == 0) return 0;\n    for (i = 0; i < n; i++) sum += score[i];\n    avg = (double)sum / n;\n    for (i = 0; i < n; i++) {\n        if (score[i] > avg) cnt++;\n    }\n    return cnt;\n}\n\nint main(void) {\n    int score[40], n;\n    n = ReadScore(score);\n    printf(\"%d\\n\", CountAboveAvg(score, n));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "70 80 90 100 -1\n",
              "expectedOutput": "2",
              "note": "平均85，高于85有2人"
            },
            {
              "input": "80 80 80 -1\n",
              "expectedOutput": "0",
              "note": "全等于平均分"
            },
            {
              "input": "60 65 95 -5\n",
              "expectedOutput": "1",
              "note": "平均73.33，高于者1人"
            }
          ],
          "explanation": {
            "st": "分两步模块化实现：<code>ReadScore</code> 读入到负数为止并返回实际人数 <code>n</code>；<code>CountAboveAvg</code> 先用 <code>(double)sum / n</code> 精确求平均分（防止整除误差），再统计 <code>score[i] &gt; avg</code> 的人数。",
            "sc": "",
            "kp": [
              "哨兵结束读入数组",
              "浮点数平均分防整除"
            ]
          }
        },
        {
          "id": "ctb-8-5",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.5",
          "stem": "<p><strong>【习题 8.5】</strong>依次输入若干学生的学号（<code>long</code>）和成绩（<code>int</code>），最多 40 人，当输入成绩为负值时结束。用函数通过<strong>返回数组中最大元素的下标</strong>，输出最高分及其对应学号（格式：<code>最高分 学号</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint FindMaxPos(int score[], int n) {\n    // 返回最大值下标\n}\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint FindMaxPos(int score[], int n) {\n    int i, pos = 0;\n    for (i = 1; i < n; i++) {\n        if (score[i] > score[pos]) pos = i;\n    }\n    return pos;\n}\n\nint main(void) {\n    long num[40], id;\n    int score[40], sc, n = 0;\n    while (n < 40 && scanf(\"%ld %d\", &id, &sc) == 2 && sc >= 0) {\n        num[n] = id;\n        score[n] = sc;\n        n++;\n    }\n    if (n > 0) {\n        int p = FindMaxPos(score, n);\n        printf(\"%d %ld\\n\", score[p], num[p]);\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1001 82\n1002 96\n1003 88\n0 -1\n",
              "expectedOutput": "96 1002",
              "note": "常规找最高分"
            },
            {
              "input": "2001 75\n2002 75\n0 -1\n",
              "expectedOutput": "75 2001",
              "note": "同分取先出现"
            },
            {
              "input": "3005 100\n0 -1\n",
              "expectedOutput": "100 3005",
              "note": "单人"
            }
          ],
          "explanation": {
            "st": "用两个平行数组 <code>num[]</code> 和 <code>score[]</code> 按同一下标关联学号与成绩，函数只返回最大值下标 <code>pos</code>，就能同时取到 <code>score[pos]</code> 和 <code>num[pos]</code>！",
            "sc": "",
            "kp": [
              "平行数组",
              "返回最值下标"
            ]
          }
        },
        {
          "id": "ctb-8-6",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.6",
          "stem": "<p><strong>【习题 8.6】</strong>输入 10 个互不相同的整数，用函数编程将其中的最大数与最小数位置互换，然后在一行输出互换后的 10 个整数（空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a[10], i;\n    for (i = 0; i < 10; i++) scanf(\"%d\", &a[i]);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid SwapMaxMin(int a[], int n) {\n    int i, maxPos = 0, minPos = 0, t;\n    for (i = 1; i < n; i++) {\n        if (a[i] > a[maxPos]) maxPos = i;\n        if (a[i] < a[minPos]) minPos = i;\n    }\n    t = a[maxPos];\n    a[maxPos] = a[minPos];\n    a[minPos] = t;\n}\n\nint main(void) {\n    int a[10], i;\n    for (i = 0; i < 10; i++) {\n        if (scanf(\"%d\", &a[i]) != 1) return 0;\n    }\n    SwapMaxMin(a, 10);\n    for (i = 0; i < 10; i++) {\n        if (i) printf(\" \");\n        printf(\"%d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 7 1 9 5 2 8 4 6 0\n",
              "expectedOutput": "3 7 1 0 5 2 8 4 6 9",
              "note": "最大9与最小0互换"
            },
            {
              "input": "10 2 3 4 5 6 7 8 9 1\n",
              "expectedOutput": "1 2 3 4 5 6 7 8 9 10",
              "note": "首尾互换"
            },
            {
              "input": "-5 -2 -9 -1 0 3 4 2 1 8\n",
              "expectedOutput": "-5 -2 8 -1 0 3 4 2 1 -9",
              "note": "含负数"
            }
          ],
          "explanation": {
            "st": "一次扫描同时记录最大值下标 <code>maxPos</code> 和最小值下标 <code>minPos</code>，再交换 <code>a[maxPos]</code> 与 <code>a[minPos]</code>。",
            "sc": "",
            "kp": [
              "最值下标查找",
              "数组元素交换"
            ]
          }
        },
        {
          "id": "ctb-8-7",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.7",
          "stem": "<p><strong>【习题 8.7】</strong>输入 <code>n</code> 个学生对餐厅的评分（范围 <code>1~10</code> 的整数），编程统计每个分数等级（1 到 10）出现的次数，并用对应个数的 <code>*</code> 输出直方图（每行格式：<code>等级 次数 星号串</code>；若次数为 0 则星号串为空，仅输出 <code>等级 0</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i, x, cnt[11] = {0};\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i, j, x, cnt[11] = {0};\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (x >= 1 && x <= 10) cnt[x]++;\n    }\n    for (i = 1; i <= 10; i++) {\n        printf(\"%d %d\", i, cnt[i]);\n        if (cnt[i] > 0) {\n            printf(\" \");\n            for (j = 0; j < cnt[i]; j++) putchar('*');\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "6\n1 3 3 10 3 1\n",
              "expectedOutput": "1 2 **\n2 0\n3 3 ***\n4 0\n5 0\n6 0\n7 0\n8 0\n9 0\n10 1 *",
              "note": "6人评分统计"
            },
            {
              "input": "3\n5 5 5\n",
              "expectedOutput": "1 0\n2 0\n3 0\n4 0\n5 3 ***\n6 0\n7 0\n8 0\n9 0\n10 0",
              "note": "集中打5分"
            },
            {
              "input": "4\n2 4 6 8\n",
              "expectedOutput": "1 0\n2 1 *\n3 0\n4 1 *\n5 0\n6 1 *\n7 0\n8 1 *\n9 0\n10 0",
              "note": "分散评分"
            }
          ],
          "explanation": {
            "st": "利用<strong>桶计数（频次数组）</strong>思想：定义 <code>int cnt[11] = {0};</code>，每读到一个分数 <code>x</code> 直接执行 <code>cnt[x]++</code>，免去 10 个 <code>if/switch</code> 分支！",
            "sc": "",
            "kp": [
              "频次数组/桶计数",
              "数组初始化清零"
            ]
          }
        },
        {
          "id": "ctb-8-8",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.8",
          "stem": "<p><strong>【习题 8.8】</strong>输入 <code>n</code> 个评分（<code>1 ≤ n ≤ 40</code>，取值 <code>1~10</code>），用函数编程计算并输出平均值（Mean，保留 2 位小数）、中位数（Median，保留 1 位小数；偶数个数取中间两数平均）和众数（Mode，整数，保证唯一）。</p><p><strong>输出格式：</strong>一行输出 <code>Mean Median Mode</code>（空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid Sort(int a[], int n) {\n    int i, j, t;\n    for (i = 0; i < n - 1; i++) {\n        for (j = i + 1; j < n; j++) {\n            if (a[j] < a[i]) {\n                t = a[i]; a[i] = a[j]; a[j] = t;\n            }\n        }\n    }\n}\n\ndouble Mean(int a[], int n) {\n    int i, sum = 0;\n    for (i = 0; i < n; i++) sum += a[i];\n    return (double)sum / n;\n}\n\ndouble Median(int a[], int n) {\n    Sort(a, n);\n    if (n % 2 == 1) return a[n / 2];\n    return (a[n / 2 - 1] + a[n / 2]) / 2.0;\n}\n\nint Mode(int a[], int n) {\n    int cnt[11] = {0}, i, best = 1;\n    for (i = 0; i < n; i++) {\n        if (a[i] >= 1 && a[i] <= 10) cnt[a[i]]++;\n    }\n    for (i = 2; i <= 10; i++) {\n        if (cnt[i] > cnt[best]) best = i;\n    }\n    return best;\n}\n\nint main(void) {\n    int n, i, a[40];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    printf(\"%.2f %.1f %d\\n\", Mean(a, n), Median(a, n), Mode(a, n));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n2 8 5 5 10\n",
              "expectedOutput": "6.00 5.0 5",
              "note": "奇数个元素"
            },
            {
              "input": "6\n1 2 3 4 4 10\n",
              "expectedOutput": "4.00 3.5 4",
              "note": "偶数个元素中位数取平均"
            },
            {
              "input": "4\n7 7 3 9\n",
              "expectedOutput": "6.50 7.0 7",
              "note": "4个元素"
            }
          ],
          "explanation": {
            "st": "求中位数前必须先排序；若 <code>n</code> 为偶数，中间两下标是 <code>n/2 - 1</code> 和 <code>n/2</code>，除以 <code>2.0</code> 得浮点中位数；众数直接用频次数组 <code>cnt[11]</code> 找最大值下标即可。",
            "sc": "",
            "kp": [
              "数组排序",
              "中位数奇偶处理",
              "频次数组求众数"
            ]
          }
        },
        {
          "id": "ctb-8-9",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.9",
          "stem": "<p><strong>【习题 8.9】</strong>输入 <code>n × n</code> 阶整数矩阵（<code>1 ≤ n ≤ 10</code>），用函数编程计算并输出其<strong>两条对角线上各元素之和</strong>（注意：当 <code>n</code> 为奇数时，中心交叉点元素只加一次）。</p>",
          "starterCode": "#include <stdio.h>\n#define N 10\n\nint DiagSum(int a[][N], int n) {\n    // 请补充实现\n}\n\nint main(void) {\n    int n, i, j, a[N][N];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    printf(\"%d\\n\", DiagSum(a, n));\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#define N 10\n\nint DiagSum(int a[][N], int n) {\n    int i, sum = 0;\n    for (i = 0; i < n; i++) {\n        sum += a[i][i] + a[i][n - 1 - i];\n    }\n    if (n % 2 == 1) sum -= a[n / 2][n / 2];\n    return sum;\n}\n\nint main(void) {\n    int n, i, j, a[N][N];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    printf(\"%d\\n\", DiagSum(a, n));\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3\n1 2 3\n4 5 6\n7 8 9\n",
              "expectedOutput": "25",
              "note": "奇数阶中心5只算一次"
            },
            {
              "input": "2\n1 2\n3 4\n",
              "expectedOutput": "10",
              "note": "偶数阶无重合"
            },
            {
              "input": "1\n7\n",
              "expectedOutput": "7",
              "note": "1阶矩阵"
            }
          ],
          "explanation": {
            "st": "主对角线坐标满足 <code>j == i</code>，副对角线满足 <code>j == n - 1 - i</code>；只需单层循环累加 <code>a[i][i] + a[i][n-1-i]</code>，若 <code>n</code> 为奇数再减去重复计入一次的中心元素 <code>a[n/2][n/2]</code>。同时牢记二维数组作形参时第二维长度 <code>N</code> 不可省略。",
            "sc": "",
            "kp": [
              "二维数组传参",
              "主副对角线下标",
              "中心元素去重"
            ]
          }
        },
        {
          "id": "ctb-8-10",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.10",
          "stem": "<p><strong>【习题 8.10】</strong>输入两个 <code>m × n</code> 阶整数矩阵 <code>A</code> 和 <code>B</code>（<code>1 ≤ m, n ≤ 10</code>），用函数编程计算并输出 <code>A + B</code>（每行元素以空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n#define N 10\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#define N 10\n\nvoid AddMatrix(int a[][N], int b[][N], int c[][N], int m, int n) {\n    int i, j;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++)\n            c[i][j] = a[i][j] + b[i][j];\n}\n\nint main(void) {\n    int m, n, i, j, a[N][N], b[N][N], c[N][N];\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &b[i][j]);\n    AddMatrix(a, b, c, m, n);\n    for (i = 0; i < m; i++) {\n        for (j = 0; j < n; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", c[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2 3\n1 2 3\n4 5 6\n6 5 4\n3 2 1\n",
              "expectedOutput": "7 7 7\n7 7 7",
              "note": "2x3矩阵相加"
            },
            {
              "input": "2 2\n1 -1\n2 0\n-1 3\n4 -2\n",
              "expectedOutput": "0 2\n6 -2",
              "note": "含负数"
            },
            {
              "input": "1 2\n10 20\n5 15\n",
              "expectedOutput": "15 35",
              "note": "行向量"
            }
          ],
          "explanation": {
            "st": "二维数组对应元素相加 <code>c[i][j] = a[i][j] + b[i][j]</code>，函数形参保留第二维常量长度 <code>N</code>，用 <code>m, n</code> 控制有效行列范围。",
            "sc": "",
            "kp": [
              "二维数组传参",
              "矩阵加法"
            ]
          }
        },
        {
          "id": "ctb-8-11",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.11",
          "stem": "<p><strong>【习题 8.11】</strong>用二维数组和函数编程计算并输出前 <code>n</code> 行（<code>1 ≤ n ≤ 15</code>）杨辉三角形（每行数字以单个空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#define MAXN 20\n\nvoid GenYangHui(int yh[][MAXN], int n) {\n    int i, j;\n    for (i = 0; i < n; i++) {\n        yh[i][0] = 1;\n        yh[i][i] = 1;\n        for (j = 1; j < i; j++) {\n            yh[i][j] = yh[i - 1][j - 1] + yh[i - 1][j];\n        }\n    }\n}\n\nint main(void) {\n    int n, i, j, yh[MAXN][MAXN];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    GenYangHui(yh, n);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j <= i; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", yh[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n",
              "expectedOutput": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1",
              "note": "前5行"
            },
            {
              "input": "1\n",
              "expectedOutput": "1",
              "note": "仅1行"
            },
            {
              "input": "7\n",
              "expectedOutput": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1\n1 6 15 20 15 6 1",
              "note": "教材图8-10的7行"
            }
          ],
          "explanation": {
            "st": "杨辉三角递推规则非常简洁：每行首尾 <code>yh[i][0] = yh[i][i] = 1</code>，内部元素 <code>yh[i][j] = yh[i-1][j-1] + yh[i-1][j]</code>。",
            "sc": "",
            "kp": [
              "杨辉三角形",
              "二维数组递推"
            ]
          }
        },
        {
          "id": "ctb-8-12",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.12",
          "stem": "<p><strong>【习题 8.12（选做）· 兔子繁殖问题】</strong>一对小兔成熟期为 1 个月，第 2 个月起每月生 1 对小兔（新生小兔同样满 1 个月后开始生兔）。输入月数 <code>n</code>（<code>1 ≤ n ≤ 40</code>，教材问 1 年即 12 个月），用数组迭代输出第 <code>n</code> 个月时的总兔子对数。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    long long fib[50];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    fib[1] = 1;\n    fib[2] = 2;\n    for (i = 3; i <= n; i++) {\n        fib[i] = fib[i - 1] + fib[i - 2];\n    }\n    printf(\"%lld\\n\", fib[n]);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "12\n",
              "expectedOutput": "233",
              "note": "第12个月233对（1,2,3,5,...,233）"
            },
            {
              "input": "1\n",
              "expectedOutput": "1",
              "note": "第1个月"
            },
            {
              "input": "6\n",
              "expectedOutput": "13",
              "note": "第6个月"
            }
          ],
          "explanation": {
            "st": "第 1 个月 1 对小兔，第 2 个月长成并生 1 对共 2 对，之后每月满足斐波那契递推 <code>fib[i] = fib[i-1] + fib[i-2]</code>，用数组自底向上递推 <code>O(n)</code> 算出，远快于朴素递归。",
            "sc": "",
            "kp": [
              "斐波那契递推",
              "数组迭代优化"
            ]
          }
        },
        {
          "id": "ctb-8-15",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.15",
          "stem": "<p><strong>【习题 8.15（选做）】</strong>编写函数向一个按升序排列的整型数组中插入整数 <code>x</code>，使插入后的数组仍保持升序。</p><p><strong>输入格式：</strong>第一行整数 <code>n</code>（<code>1 ≤ n ≤ 50</code>），第二行 <code>n</code> 个升序整数，第三行待插入整数 <code>x</code>。<br><strong>输出格式：</strong>一行输出插入后的 <code>n+1</code> 个升序整数（空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid InsertSorted(int a[], int *n, int x) {\n    // 请补充实现\n}\n\nint main(void) {\n    int n, i, x, a[60];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &x);\n    InsertSorted(a, &n, x);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid InsertSorted(int a[], int *n, int x) {\n    int i = *n - 1;\n    while (i >= 0 && a[i] > x) {\n        a[i + 1] = a[i];\n        i--;\n    }\n    a[i + 1] = x;\n    (*n)++;\n}\n\nint main(void) {\n    int n, i, x, a[60];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &x);\n    InsertSorted(a, &n, x);\n    for (i = 0; i < n; i++) {\n        if (i) printf(\" \");\n        printf(\"%d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5\n1 3 5 7 9\n6\n",
              "expectedOutput": "1 3 5 6 7 9",
              "note": "插入中间"
            },
            {
              "input": "4\n2 4 6 8\n1\n",
              "expectedOutput": "1 2 4 6 8",
              "note": "插入队首"
            },
            {
              "input": "4\n2 4 6 8\n10\n",
              "expectedOutput": "2 4 6 8 10",
              "note": "插入队尾"
            }
          ],
          "explanation": {
            "st": "最优雅的做法是<strong>从数组末尾向前扫描</strong>：只要 <code>i &gt;= 0 &amp;&amp; a[i] &gt; x</code> 就顺手把 <code>a[i]</code> 后移一格到 <code>a[i+1]</code>，循环停下时直接 <code>a[i+1] = x</code>，自然兼容插到头部、中间、尾部三种情况！",
            "sc": "",
            "kp": [
              "有序数组插入",
              "逆向移动防覆盖"
            ]
          }
        },
        {
          "id": "ctb-8-16",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.16",
          "stem": "<p><strong>【习题 8.16（选做）· 冒泡排序】</strong>在例 8.8 基础上，输入 <code>n</code> 个学生的学号和成绩（<code>1 ≤ n ≤ 40</code>），用<strong>冒泡排序</strong>按成绩从高到低排序（成绩相同时保持学号升序），逐行输出 <code>学号 成绩</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充冒泡排序代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid BubbleSort(long num[], int score[], int n) {\n    int i, j, swapped;\n    for (i = 0; i < n - 1; i++) {\n        swapped = 0;\n        for (j = 0; j < n - 1 - i; j++) {\n            if (score[j] < score[j + 1] || (score[j] == score[j + 1] && num[j] > num[j + 1])) {\n                int ts = score[j]; score[j] = score[j + 1]; score[j + 1] = ts;\n                long tn = num[j]; num[j] = num[j + 1]; num[j + 1] = tn;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main(void) {\n    int n, i, score[40];\n    long num[40];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%ld %d\", &num[i], &score[i]);\n    BubbleSort(num, score, n);\n    for (i = 0; i < n; i++) printf(\"%ld %d\\n\", num[i], score[i]);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\n101 78\n102 95\n103 88\n104 95\n",
              "expectedOutput": "102 95\n104 95\n103 88\n101 78",
              "note": "同分按学号升序"
            },
            {
              "input": "3\n201 60\n202 70\n203 80\n",
              "expectedOutput": "203 80\n202 70\n201 60",
              "note": "逆序重排"
            },
            {
              "input": "1\n301 99\n",
              "expectedOutput": "301 99",
              "note": "单人"
            }
          ],
          "explanation": {
            "st": "冒泡排序每趟比较相邻元素 <code>j</code> 与 <code>j+1</code>，注意成绩交换时<strong>学号数组必须同步交换</strong>；加上 <code>swapped</code> 标志可在已完全有序时提前终止。",
            "sc": "",
            "kp": [
              "冒泡排序",
              "平行数组同步交换",
              "提前终止优化"
            ]
          }
        },
        {
          "id": "ctb-8-17",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.17",
          "stem": "<p><strong>【习题 8.17（选做）· 高精度大数阶乘】</strong>挑战基本数据类型的存储极限：用整型数组保存大数的每一位，输入正整数 <code>n</code>（<code>1 ≤ n ≤ 40</code>），编程计算并精确输出 <code>n!</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // 请用数组模拟大整数乘法与进位\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i, j, len = 1, carry;\n    int digits[100] = {1};\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 2; i <= n; i++) {\n        carry = 0;\n        for (j = 0; j < len; j++) {\n            int prod = digits[j] * i + carry;\n            digits[j] = prod % 10;\n            carry = prod / 10;\n        }\n        while (carry > 0) {\n            digits[len++] = carry % 10;\n            carry /= 10;\n        }\n    }\n    for (j = len - 1; j >= 0; j--) printf(\"%d\", digits[j]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "10\n",
              "expectedOutput": "3628800",
              "note": "10!"
            },
            {
              "input": "25\n",
              "expectedOutput": "15511210043330985984000000",
              "note": "超出unsigned long long"
            },
            {
              "input": "40\n",
              "expectedOutput": "815915283247897734345611269596115894272000000000",
              "note": "40!共48位"
            }
          ],
          "explanation": {
            "st": "<strong>高精度大数模板</strong>（机试高频压轴考点！）：数组 <code>digits[0..len-1]</code> 倒序存低位到高位，初值 <code>digits[0]=1, len=1</code>。每次乘 <code>i</code> 时逐位计算 <code>prod = digits[j]*i + carry</code>，留余数 <code>prod%10</code>、向高位进位 <code>prod/10</code>，最后从 <code>len-1</code> 倒序输出。",
            "sc": "",
            "kp": [
              "高精度大数阶乘",
              "进位模拟",
              "倒序存储"
            ]
          }
        },
        {
          "id": "ctb-8-18",
          "type": "coding",
          "subject": "第8章 数组和算法基础",
          "sourceLabelOverride": "C语言教材 · 习题 8.18",
          "stem": "<p><strong>【习题 8.18（选做）· 大奖赛现场统分】</strong>有 <code>n</code> 名选手（编号 1..n，<code>1 ≤ n ≤ 20</code>）和 <code>m</code> 名评委（<code>3 ≤ m ≤ 10</code>）。输入 <code>n</code> 行每行 <code>m</code> 个实数打分，每位选手去掉 1 个最高分和 1 个最低分后求平均分作为最终得分。按最终得分从高到低输出选手名次表（每行格式：<code>选手编号 最终得分</code>，得分保留 2 位小数，同分按编号升序）。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, m, i, j;\n    int id[25];\n    double finalScore[25];\n    if (scanf(\"%d %d\", &n, &m) != 2) return 0;\n    for (i = 0; i < n; i++) {\n        double x, sum = 0.0, mx = -1e9, mn = 1e9;\n        for (j = 0; j < m; j++) {\n            scanf(\"%lf\", &x);\n            sum += x;\n            if (x > mx) mx = x;\n            if (x < mn) mn = x;\n        }\n        id[i] = i + 1;\n        finalScore[i] = (sum - mx - mn) / (m - 2);\n    }\n    for (i = 0; i < n - 1; i++) {\n        for (j = i + 1; j < n; j++) {\n            if (finalScore[j] > finalScore[i] + 1e-9 ||\n                (finalScore[j] > finalScore[i] - 1e-9 && id[j] < id[i])) {\n                double ts = finalScore[i]; finalScore[i] = finalScore[j]; finalScore[j] = ts;\n                int ti = id[i]; id[i] = id[j]; id[j] = ti;\n            }\n        }\n    }\n    for (i = 0; i < n; i++) {\n        printf(\"%d %.2f\\n\", id[i], finalScore[i]);\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 5\n8 9 7 10 8\n9 9 9 8 10\n7 8 8 8 9\n",
              "expectedOutput": "2 9.00\n1 8.33\n3 8.00",
              "note": "3选手5评委"
            },
            {
              "input": "2 3\n10 5 8\n9 9 9\n",
              "expectedOutput": "2 9.00\n1 8.00",
              "note": "3评委剩1个中间分"
            },
            {
              "input": "2 4\n8 8 8 8\n8 8 8 8\n",
              "expectedOutput": "1 8.00\n2 8.00",
              "note": "同分按编号升序"
            }
          ],
          "explanation": {
            "st": "读入每位选手的 <code>m</code> 个评委分时顺便求出总和 <code>sum</code>、最大值 <code>mx</code> 和最小值 <code>mn</code>，最终得分即 <code>(sum - mx - mn) / (m - 2)</code>，再同步排序 <code>finalScore[]</code> 和 <code>id[]</code> 即可。",
            "sc": "",
            "kp": [
              "去极值求均值",
              "浮点数容差排序"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch9",
      "title": "第 9 章 指针",
      "questions": [
        {
          "id": "ctb-9-2",
          "type": "bugfix",
          "subject": "第9章 指针",
          "sourceLabelOverride": "C语言教材 · 习题 9.2",
          "stem": "<p><strong>【习题 9.2 · 程序改错】</strong>下面函数 <code>DivArray</code> 希望将数组中所有元素都除以第一个元素（假设第一个元素不为 0，整数整除）。请找出原函数隐藏的致命逻辑错误并改正，读入 <code>n</code> 个整数测试输出。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid DivArray(int *pArray, int n)\n{\n    int i;\n    for (i = 0; i < n; i++)\n    {\n        pArray[i] /= pArray[0];\n    }\n}\n\nint main(void)\n{\n    int n, i, a[50];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    DivArray(a, n);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid DivArray(int *pArray, int n)\n{\n    int i;\n    if (n <= 0 || pArray[0] == 0) return;\n    int base = pArray[0];\n    for (i = 0; i < n; i++)\n    {\n        pArray[i] /= base;\n    }\n}\n\nint main(void)\n{\n    int n, i, a[50];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    DivArray(a, n);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\n3 9 15 21\n",
              "expectedOutput": "1 3 5 7",
              "note": "常规整除"
            },
            {
              "input": "3\n5 10 25\n",
              "expectedOutput": "1 2 5",
              "note": "原错码会输出1 10 25"
            },
            {
              "input": "3\n0 4 8\n",
              "expectedOutput": "0 4 8",
              "note": "首元素为0保护防崩溃"
            }
          ],
          "explanation": {
            "st": "原程序有两大隐患：① 当 <code>i = 0</code> 时执行 <code>pArray[0] /= pArray[0]</code>，立刻把 <code>pArray[0]</code> 改成了 <code>1</code>，导致后面所有元素全都在除以 <code>1</code>（原值不变）！解决办法是先暂存 <code>int base = pArray[0];</code>（或从 <code>n-1</code> 倒序除到 <code>0</code>）；② 必须先检查 <code>pArray[0] == 0</code> 防止除零崩溃。",
            "sc": "",
            "kp": [
              "指针修改数组副作用",
              "除零防御性编程"
            ]
          }
        },
        {
          "id": "ctb-9-3",
          "type": "coding",
          "subject": "第9章 指针",
          "sourceLabelOverride": "C语言教材 · 习题 9.3",
          "stem": "<p><strong>【习题 9.3】</strong>利用指针参数交换函数 <code>void Swap(int *x, int *y)</code>，编程交换两个长度均为 <code>n</code> 的整型数组 <code>a</code> 和 <code>b</code> 中对应位置的元素。</p><p><strong>输入格式：</strong>第一行 <code>n</code>，第二行数组 <code>a</code> 的 <code>n</code> 个数，第三行数组 <code>b</code> 的 <code>n</code> 个数。<br><strong>输出格式：</strong>两行分别输出交换后的数组 <code>a</code> 和数组 <code>b</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    // 请补充实现\n}\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    int t = *x;\n    *x = *y;\n    *y = t;\n}\n\nvoid SwapArray(int a[], int b[], int n) {\n    int i;\n    for (i = 0; i < n; i++) Swap(&a[i], &b[i]);\n}\n\nint main(void) {\n    int n, i, a[50], b[50];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n; i++) scanf(\"%d\", &b[i]);\n    SwapArray(a, b, n);\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    for (i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", b[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "4\n1 2 3 4\n5 6 7 8\n",
              "expectedOutput": "5 6 7 8\n1 2 3 4",
              "note": "常规交换"
            },
            {
              "input": "1\n10\n20\n",
              "expectedOutput": "20\n10",
              "note": "单元素"
            },
            {
              "input": "3\n-1 0 9\n7 8 -2\n",
              "expectedOutput": "7 8 -2\n-1 0 9",
              "note": "含负数"
            }
          ],
          "explanation": {
            "st": "通过传址调用 <code>Swap(&amp;a[i], &amp;b[i])</code> 解引用修改实参内存单元的值，即可逐元素完成两个数组的互换。",
            "sc": "",
            "kp": [
              "指针作函数参数",
              "模拟按引用调用"
            ]
          }
        },
        {
          "id": "ctb-9-4",
          "type": "coding",
          "subject": "第9章 指针",
          "sourceLabelOverride": "C语言教材 · 习题 9.4",
          "stem": "<p><strong>【习题 9.4】</strong>利用 <code>Swap(int *x, int *y)</code>，从键盘输入 10 个整数，找出最大值和最小值并互换它们在数组中的位置，最后输出交换后的 10 个整数。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    int t = *x; *x = *y; *y = t;\n}\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid Swap(int *x, int *y) {\n    int t = *x; *x = *y; *y = t;\n}\n\nvoid FindAndSwap(int a[], int n) {\n    int i, maxPos = 0, minPos = 0;\n    for (i = 1; i < n; i++) {\n        if (a[i] > a[maxPos]) maxPos = i;\n        if (a[i] < a[minPos]) minPos = i;\n    }\n    Swap(&a[maxPos], &a[minPos]);\n}\n\nint main(void) {\n    int a[10], i;\n    for (i = 0; i < 10; i++) {\n        if (scanf(\"%d\", &a[i]) != 1) return 0;\n    }\n    FindAndSwap(a, 10);\n    for (i = 0; i < 10; i++) printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "5 1 9 3 7 2 8 4 6 0\n",
              "expectedOutput": "5 1 0 3 7 2 8 4 6 9",
              "note": "常规"
            },
            {
              "input": "1 2 3 4 5 6 7 8 9 10\n",
              "expectedOutput": "10 2 3 4 5 6 7 8 9 1",
              "note": "首尾极值"
            },
            {
              "input": "4 4 4 4 4 4 4 4 4 4\n",
              "expectedOutput": "4 4 4 4 4 4 4 4 4 4",
              "note": "全相等"
            }
          ],
          "explanation": {
            "st": "将最值下标定位后直接调用 <code>Swap(&amp;a[maxPos], &amp;a[minPos])</code> 完成位置互换。",
            "sc": "",
            "kp": [
              "Swap指针交换",
              "数组最值"
            ]
          }
        },
        {
          "id": "ctb-9-5",
          "type": "coding",
          "subject": "第9章 指针",
          "sourceLabelOverride": "C语言教材 · 习题 9.5",
          "stem": "<p><strong>【习题 9.5 · 日期互转】</strong>按教材原型编写两个函数（均考虑闰年）：<br>① <code>int DayOfYear(int year, int month, int day)</code>：计算该日期是该年第几天；<br>② <code>void MonthDay(int year, int yearDay, int *pMonth, int *pDay)</code>：由年第几天反推月、日（通过指针参数返回多个结果）。</p><p><strong>输入格式：</strong>先输入选择 <code>op</code>：若 <code>op == 1</code> 接着输入 <code>year month day</code>，输出 <code>yearDay</code>；若 <code>op == 2</code> 接着输入 <code>year yearDay</code>，输出 <code>month day</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint DayOfYear(int year, int month, int day);\nvoid MonthDay(int year, int yearDay, int *pMonth, int *pDay);\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nstatic int dayTab[2][13] = {\n    {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31},\n    {0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}\n};\n\nint IsLeap(int y) {\n    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);\n}\n\nint DayOfYear(int year, int month, int day) {\n    int i, leap = IsLeap(year);\n    for (i = 1; i < month; i++) day += dayTab[leap][i];\n    return day;\n}\n\nvoid MonthDay(int year, int yearDay, int *pMonth, int *pDay) {\n    int i = 1, leap = IsLeap(year);\n    while (yearDay > dayTab[leap][i]) {\n        yearDay -= dayTab[leap][i];\n        i++;\n    }\n    *pMonth = i;\n    *pDay = yearDay;\n}\n\nint main(void) {\n    int op, y, m, d, yd;\n    if (scanf(\"%d\", &op) != 1) return 0;\n    if (op == 1) {\n        scanf(\"%d %d %d\", &y, &m, &d);\n        printf(\"%d\\n\", DayOfYear(y, m, d));\n    } else if (op == 2) {\n        scanf(\"%d %d\", &y, &yd);\n        MonthDay(y, yd, &m, &d);\n        printf(\"%d %d\\n\", m, d);\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1 2024 3 1\n",
              "expectedOutput": "61",
              "note": "闰年3月1日是第61天"
            },
            {
              "input": "2 2023 60\n",
              "expectedOutput": "3 1",
              "note": "平年第60天是3月1日"
            },
            {
              "input": "2 2024 60\n",
              "expectedOutput": "2 29",
              "note": "闰年第60天是2月29日"
            }
          ],
          "explanation": {
            "st": "本题是<strong>指针作函数出口参数（返回多个值）</strong>的典范！二维查表数组 <code>dayTab[2][13]</code> 存平年/闰年每月天数，<code>MonthDay</code> 逐月扣减剩余天数并通过 <code>*pMonth = i; *pDay = yearDay;</code> 带回两个结果。",
            "sc": "",
            "kp": [
              "指针作出口参数",
              "二维日期查表法",
              "闰年处理"
            ]
          }
        },
        {
          "id": "ctb-9-6",
          "type": "coding",
          "subject": "第9章 指针",
          "sourceLabelOverride": "C语言教材 · 习题 9.6",
          "stem": "<p><strong>【习题 9.6（选做）· 函数指针求定积分】</strong>按原型 <code>double Integral(double (*f)(double), double a, double b)</code> 用梯形法（将区间 <code>[a, b]</code> 等分为 <code>n = 1000</code> 份）计算两个定积分：<br><code>y1 = ∫[0,1] (1 + x²) dx</code> 和 <code>y2 = ∫[0,3] x / (1 + x²) dx</code>，在一行输出 <code>y1 y2</code>（均保留 4 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n\ndouble Integral(double (*f)(double), double a, double b) {\n    // 请补充梯形法实现\n}\n\nint main(void) {\n    // 请定义 f1, f2 并调用 Integral 输出 y1 y2\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\ndouble F1(double x) {\n    return 1.0 + x * x;\n}\n\ndouble F2(double x) {\n    return x / (1.0 + x * x);\n}\n\ndouble Integral(double (*f)(double), double a, double b) {\n    int n = 1000, i;\n    double h = (b - a) / n;\n    double sum = ((*f)(a) + (*f)(b)) / 2.0;\n    for (i = 1; i < n; i++) {\n        sum += (*f)(a + i * h);\n    }\n    return sum * h;\n}\n\nint main(void) {\n    double y1 = Integral(F1, 0.0, 1.0);\n    double y2 = Integral(F2, 0.0, 3.0);\n    printf(\"%.4f %.4f\\n\", y1, y2);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "1.3333 1.1513",
              "note": "精确值分别为4/3≈1.3333与(ln10)/2≈1.1513"
            }
          ],
          "explanation": {
            "st": "函数指针形参 <code>double (*f)(double)</code>（注意 <code>(*f)</code> 的括号不可省！）让同一个 <code>Integral</code> 函数能对任意被积函数通用求积分。复化梯形公式：<code>h * ( (f(a)+f(b))/2 + Σ f(a + i*h) )</code>。",
            "sc": "",
            "kp": [
              "函数指针作形参",
              "梯形法数值积分"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch10",
      "title": "第 10 章 字符串",
      "questions": [
        {
          "id": "ctb-10-4",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.4",
          "stem": "<p><strong>【习题 10.4】</strong>输入一行字符（可能含前导、尾随或多个连续空格），用函数编程统计并输出其中有多少个单词（单词之间以空格分隔）。</p>",
          "starterCode": "#include <stdio.h>\n\nint CountWords(const char *s) {\n    // 请补充实现\n}\n\nint main(void) {\n    char s[256];\n    if (fgets(s, sizeof(s), stdin)) {\n        printf(\"%d\\n\", CountWords(s));\n    }\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint CountWords(const char *s) {\n    int inWord = 0, cnt = 0, i;\n    for (i = 0; s[i] != '\\0' && s[i] != '\\n' && s[i] != '\\r'; i++) {\n        if (s[i] != ' ' && s[i] != '\\t') {\n            if (!inWord) {\n                cnt++;\n                inWord = 1;\n            }\n        } else {\n            inWord = 0;\n        }\n    }\n    return cnt;\n}\n\nint main(void) {\n    char s[256];\n    if (fgets(s, sizeof(s), stdin)) {\n        printf(\"%d\\n\", CountWords(s));\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "Hello world from HIT\n",
              "expectedOutput": "4",
              "note": "常规4词"
            },
            {
              "input": "   C   language  is   great   \n",
              "expectedOutput": "4",
              "note": "前后与中间多空格"
            },
            {
              "input": "    \n",
              "expectedOutput": "0",
              "note": "全空格"
            }
          ],
          "explanation": {
            "st": "使用状态标志 <code>inWord</code>：仅在<strong>由空格进入非空格字符</strong>的瞬间计数 <code>cnt++</code>，这样无论前导空格、尾随空格还是连续多个空格都能 100% 准确计数！（比单纯数空格数加 1 健壮得多）",
            "sc": "",
            "kp": [
              "fgets读整行",
              "状态机单词计数"
            ]
          }
        },
        {
          "id": "ctb-10-5",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.5",
          "stem": "<p><strong>【习题 10.5】</strong>输入一个字符串（不含换行）和一个待删除字符 <code>ch</code>，用函数编程删除字符串中所有与 <code>ch</code> 相同的字符并输出结果。</p><p><strong>输入格式：</strong>第一行字符串，第二行一个字符 <code>ch</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid Squeeze(char s[], char ch) {\n    // 请补充原地双指针删除实现\n}\n\nint main(void) {\n    char s[200], ch;\n    fgets(s, sizeof(s), stdin);\n    scanf(\"%c\", &ch);\n    Squeeze(s, ch);\n    printf(\"%s\\n\", s);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid Squeeze(char s[], char ch) {\n    int i, j = 0;\n    for (i = 0; s[i] != '\\0' && s[i] != '\\n' && s[i] != '\\r'; i++) {\n        if (s[i] != ch) {\n            s[j++] = s[i];\n        }\n    }\n    s[j] = '\\0';\n}\n\nint main(void) {\n    char s[200], ch;\n    if (!fgets(s, sizeof(s), stdin)) return 0;\n    if (scanf(\"%c\", &ch) != 1) return 0;\n    Squeeze(s, ch);\n    printf(\"%s\\n\", s);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "hello world\nl\n",
              "expectedOutput": "heo word",
              "note": "删除所有l"
            },
            {
              "input": "aaaaab\na\n",
              "expectedOutput": "b",
              "note": "连续重复字符"
            },
            {
              "input": "harbin\nz\n",
              "expectedOutput": "harbin",
              "note": "不存在该字符"
            }
          ],
          "explanation": {
            "st": "<strong>读写双指针原地过滤</strong>：读下标 <code>i</code> 遍历全串，仅当 <code>s[i] != ch</code> 时才写到 <code>s[j++]</code>，循环结束后<strong>务必补写 <code>s[j] = '\\0'</code></strong>，时间复杂度 <code>O(n)</code>。",
            "sc": "",
            "kp": [
              "双指针原地删字符",
              "末尾补'\\0'"
            ]
          }
        },
        {
          "id": "ctb-10-6",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.6",
          "stem": "<p><strong>【习题 10.6】</strong>输入一个不含空格的字符串，编程实现在字符串每两个相邻字符之间插入一个空格（首尾不加多余空格）并输出。</p>",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[200];\n    scanf(\"%s\", s);\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nvoid InsertSpace(char s[]) {\n    int len = (int)strlen(s);\n    int i;\n    if (len <= 1) return;\n    s[2 * len - 1] = '\\0';\n    for (i = len - 1; i >= 0; i--) {\n        s[2 * i] = s[i];\n        if (i > 0) s[2 * i - 1] = ' ';\n    }\n}\n\nint main(void) {\n    char s[200];\n    if (scanf(\"%s\", s) != 1) return 0;\n    InsertSpace(s);\n    printf(\"%s\\n\", s);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "abcd\n",
              "expectedOutput": "a b c d",
              "note": "4字符"
            },
            {
              "input": "HIT\n",
              "expectedOutput": "H I T",
              "note": "3字符"
            },
            {
              "input": "X\n",
              "expectedOutput": "X",
              "note": "单字符不变"
            }
          ],
          "explanation": {
            "st": "原地插空格的精妙技巧是<strong>从右向左搬运</strong>：原第 <code>i</code> 个字符放到 <code>2*i</code>，其左侧 <code>2*i - 1</code> 放空格，最后封口 <code>s[2*len - 1] = '\\0'</code>，不会覆盖尚未处理的字符。",
            "sc": "",
            "kp": [
              "字符串原地扩充",
              "逆向搬移防覆盖"
            ]
          }
        },
        {
          "id": "ctb-10-7",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.7",
          "stem": "<p><strong>【习题 10.7】</strong>输入一个字符串，用函数编程实现将该字符串<strong>原地逆序存放</strong>后输出。</p>",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\nvoid ReverseStr(char *s) {\n    // 请补充首尾双指针原地逆序\n}\n\nint main(void) {\n    char s[200];\n    scanf(\"%s\", s);\n    ReverseStr(s);\n    printf(\"%s\\n\", s);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nvoid ReverseStr(char *s) {\n    int i = 0, j = (int)strlen(s) - 1;\n    while (i < j) {\n        char t = s[i];\n        s[i] = s[j];\n        s[j] = t;\n        i++;\n        j--;\n    }\n}\n\nint main(void) {\n    char s[200];\n    if (scanf(\"%s\", s) != 1) return 0;\n    ReverseStr(s);\n    printf(\"%s\\n\", s);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "abcdef\n",
              "expectedOutput": "fedcba",
              "note": "偶数长"
            },
            {
              "input": "harbin\n",
              "expectedOutput": "nibrah",
              "note": "常规"
            },
            {
              "input": "12321\n",
              "expectedOutput": "12321",
              "note": "回文串"
            }
          ],
          "explanation": {
            "st": "首尾双指针 <code>i = 0, j = strlen(s) - 1</code> 相向靠拢并交换 <code>s[i]</code> 与 <code>s[j]</code>，直到 <code>i &gt;= j</code> 为止，原地 <code>O(1)</code> 额外空间完成逆序。",
            "sc": "",
            "kp": [
              "双指针原地逆序",
              "strlen长度"
            ]
          }
        },
        {
          "id": "ctb-10-8",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.8",
          "stem": "<p><strong>【习题 10.8】</strong>不使用标准库 <code>strcat()</code>，手写函数 <code>void MyStrcat(char *dst, const char *src)</code> 将字符串 <code>src</code> 连接到 <code>dst</code> 末尾，输入两个字符串并输出连接结果。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid MyStrcat(char *dst, const char *src) {\n    // 请补充手写实现\n}\n\nint main(void) {\n    char a[200], b[100];\n    scanf(\"%s %s\", a, b);\n    MyStrcat(a, b);\n    printf(\"%s\\n\", a);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid MyStrcat(char *dst, const char *src) {\n    while (*dst != '\\0') dst++;\n    while ((*dst++ = *src++) != '\\0') {\n        ;\n    }\n}\n\nint main(void) {\n    char a[200], b[100];\n    if (scanf(\"%s %s\", a, b) != 2) return 0;\n    MyStrcat(a, b);\n    printf(\"%s\\n\", a);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "Hello World\n",
              "expectedOutput": "HelloWorld",
              "note": "常规拼接"
            },
            {
              "input": "HIT 2026\n",
              "expectedOutput": "HIT2026",
              "note": "字母加数字"
            },
            {
              "input": "a b\n",
              "expectedOutput": "ab",
              "note": "单字符拼接"
            }
          ],
          "explanation": {
            "st": "先用 <code>while (*dst != '\\0') dst++;</code> 把目标指针移到结束符 <code>'\\0'</code> 处，再用经典的 <code>while ((*dst++ = *src++) != '\\0');</code> 逐字符拷贝并顺带把末尾的 <code>'\\0'</code> 也复制过去！",
            "sc": "",
            "kp": [
              "手写strcat",
              "字符指针遍历与拷贝"
            ]
          }
        },
        {
          "id": "ctb-10-9",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.9",
          "stem": "<p><strong>【习题 10.9】</strong>参考例 10.4，输入 5 个国家英文名称（每个不含空格），编程找出并输出按字典序排在最前面的国名。</p>",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[50], best[50];\n    int i;\n    if (scanf(\"%s\", best) != 1) return 0;\n    for (i = 1; i < 5; i++) {\n        scanf(\"%s\", s);\n        if (strcmp(s, best) < 0) {\n            strcpy(best, s);\n        }\n    }\n    printf(\"%s\\n\", best);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "China Japan America France Britain\n",
              "expectedOutput": "America",
              "note": "America最前"
            },
            {
              "input": "Germany Italy Spain Brazil Canada\n",
              "expectedOutput": "Brazil",
              "note": "Brazil最前"
            },
            {
              "input": "Korea Russia India Egypt Australia\n",
              "expectedOutput": "Australia",
              "note": "最后一个最小"
            }
          ],
          "explanation": {
            "st": "字符串比较必须用 <code>strcmp(s, best) &lt; 0</code>（不能用 <code>&lt;</code>），字符串赋值必须用 <code>strcpy(best, s)</code>（不能用 <code>=</code>）。打擂台一次遍历即可得出字典序最小国名。",
            "sc": "",
            "kp": [
              "strcmp比较",
              "strcpy复制",
              "字符串打擂台"
            ]
          }
        },
        {
          "id": "ctb-10-10",
          "type": "coding",
          "subject": "第10章 字符串",
          "sourceLabelOverride": "C语言教材 · 习题 10.10",
          "stem": "<p><strong>【习题 10.10（选做）】</strong>输入一个英文星期名（首字母大写，如 <code>Sunday</code>、<code>Monday</code> … <code>Saturday</code>），查找星期表并输出对应数字（<code>Sunday</code> 对应 <code>0</code>，…，<code>Saturday</code> 对应 <code>6</code>）；若未找到，输出 <code>Not found</code>。</p>",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *week[7] = {\n        \"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\",\n        \"Thursday\", \"Friday\", \"Saturday\"\n    };\n    char input[32];\n    int i;\n    if (scanf(\"%s\", input) != 1) return 0;\n    for (i = 0; i < 7; i++) {\n        if (strcmp(input, week[i]) == 0) {\n            printf(\"%d\\n\", i);\n            return 0;\n        }\n    }\n    printf(\"Not found\\n\");\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "Sunday\n",
              "expectedOutput": "0",
              "note": "星期日为0"
            },
            {
              "input": "Wednesday\n",
              "expectedOutput": "3",
              "note": "星期三为3"
            },
            {
              "input": "Funday\n",
              "expectedOutput": "Not found",
              "note": "非法星期名"
            }
          ],
          "explanation": {
            "st": "用字符串数组（或指针数组）建立下标 <code>0..6</code> 与星期英文名的映射，线性查找并用 <code>strcmp(input, week[i]) == 0</code> 判等。",
            "sc": "",
            "kp": [
              "字符串表查找",
              "strcmp判等"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch11",
      "title": "第 11 章 指针和数组",
      "questions": [
        {
          "id": "ctb-11-2-1",
          "type": "bugfix",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.2(1)",
          "stem": "<p><strong>【习题 11.2(1) · 程序改错】</strong>下面程序希望先输出 <code>Total string numbers = 3</code>，再在下一行输出 <code>How are you</code>，但运行结果错误甚至崩溃。请找出并改正指针数组元素个数计算错误。</p>",
          "starterCode": "#include <stdio.h>\nvoid Print(char *arr[], int len);\nint main(void)\n{\n    char *pArray[] = {\"How\", \"are\", \"you\"};\n    int num = sizeof(pArray) / sizeof(char);\n    printf(\"Total string numbers = %d\\n\", num);\n    Print(pArray, num);\n    return 0;\n}\nvoid Print(char *arr[], int len)\n{\n    int i;\n    for (i = 0; i < len; i++)\n    {\n        printf(\"%s \", arr[i]);\n    }\n    printf(\"\\n\");\n}\n",
          "referenceCode": "#include <stdio.h>\nvoid Print(char *arr[], int len);\nint main(void)\n{\n    char *pArray[] = {\"How\", \"are\", \"you\"};\n    int num = (int)(sizeof(pArray) / sizeof(char *));\n    printf(\"Total string numbers = %d\\n\", num);\n    Print(pArray, num);\n    return 0;\n}\nvoid Print(char *arr[], int len)\n{\n    int i;\n    for (i = 0; i < len; i++)\n    {\n        if (i) printf(\" \");\n        printf(\"%s\", arr[i]);\n    }\n    printf(\"\\n\");\n}\n",
          "testCases": [
            {
              "input": "",
              "expectedOutput": "Total string numbers = 3\nHow are you",
              "note": "正确算出3个字符串指针"
            }
          ],
          "explanation": {
            "st": "<code>pArray</code> 是<strong>字符指针数组</strong>，它的每个元素类型是 <code>char *</code>（占 4 或 8 字节），而不是 <code>char</code>（1 字节）！原代码 <code>sizeof(pArray) / sizeof(char)</code> 算成了总字节数（12 或 24），会导致严重越界访问；应改为 <code>sizeof(pArray) / sizeof(char *)</code>（或 <code>sizeof(pArray[0])</code>）。",
            "sc": "",
            "kp": [
              "指针数组sizeof陷阱",
              "数组元素个数公式"
            ]
          }
        },
        {
          "id": "ctb-11-2-2",
          "type": "bugfix",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.2(2)",
          "stem": "<p><strong>【习题 11.2(2) · 程序改错】</strong>下面程序意图从键盘输入 5 个整数并原样输出（空格分隔），但运行陷入死循环并越界崩溃。请找出 <code>InputArray</code> 和 <code>OutputArray</code> 中的指针循环条件错误并改正。</p>",
          "starterCode": "#include <stdio.h>\nvoid InputArray(int *pa, int n);\nvoid OutputArray(int *pa, int n);\nint main(void)\n{\n    int a[5];\n    InputArray(a, 5);\n    OutputArray(a, 5);\n    return 0;\n}\nvoid InputArray(int *pa, int n)\n{\n    for (; pa < pa + n; pa++)\n    {\n        scanf(\"%d\", pa);\n    }\n}\nvoid OutputArray(int *pa, int n)\n{\n    for (; pa < pa + n; pa++)\n    {\n        printf(\"%d \", *pa);\n    }\n    printf(\"\\n\");\n}\n",
          "referenceCode": "#include <stdio.h>\nvoid InputArray(int *pa, int n);\nvoid OutputArray(int *pa, int n);\nint main(void)\n{\n    int a[5];\n    InputArray(a, 5);\n    OutputArray(a, 5);\n    return 0;\n}\nvoid InputArray(int *pa, int n)\n{\n    int *p = pa;\n    for (; p < pa + n; p++)\n    {\n        scanf(\"%d\", p);\n    }\n}\nvoid OutputArray(int *pa, int n)\n{\n    int *p = pa;\n    for (; p < pa + n; p++)\n    {\n        if (p != pa) printf(\" \");\n        printf(\"%d\", *p);\n    }\n    printf(\"\\n\");\n}\n",
          "testCases": [
            {
              "input": "10 20 30 40 50\n",
              "expectedOutput": "10 20 30 40 50",
              "note": "5个正数"
            },
            {
              "input": "-3 0 7 9 -1\n",
              "expectedOutput": "-3 0 7 9 -1",
              "note": "含负数与0"
            },
            {
              "input": "1 1 2 3 5\n",
              "expectedOutput": "1 1 2 3 5",
              "note": "常规输入"
            }
          ],
          "explanation": {
            "st": "极易忽略的经典指针死循环：在 <code>for (; pa &lt; pa + n; pa++)</code> 中，每次 <code>pa++</code> 同时把右边界 <code>pa + n</code> 也往后推了 1 格，因此当 <code>n &gt; 0</code> 时 <code>pa &lt; pa + n</code> 永远为真！必须另设游标指针 <code>int *p = pa;</code>（或提前存死边界 <code>int *end = pa + n;</code>）。",
            "sc": "",
            "kp": [
              "指针边界同步移动死循环",
              "游标指针遍历数组"
            ]
          }
        },
        {
          "id": "ctb-11-2-3",
          "type": "bugfix",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.2(3)",
          "stem": "<p><strong>【习题 11.2(3) · 程序改错】</strong>输入 <code>m</code> 个学生（≤30）、<code>n</code> 门课程（≤5）的成绩，计算并打印每个学生的各科成绩、总分和平均分（保留 1 位小数）。原程序在 <code>n &lt; 5</code> 时算出的成绩完全错乱！请找出二维数组转列指针寻址时的步长错误并改正。</p><p><strong>输入格式：</strong>第一行 <code>m n</code>，接下来 <code>m</code> 行每行 <code>n</code> 个整数。<br><strong>输出格式：</strong><code>m</code> 行，每行输出该生 <code>n</code> 科成绩、总分及平均分（空格分隔，平均分保留 1 位小数）。</p>",
          "starterCode": "#include <stdio.h>\n#define STUD 30\n#define COURSE 5\nvoid Total(int *pScore, int sum[], float aver[], int m, int n);\nvoid Print(int *pScore, int sum[], float aver[], int m, int n);\nint main(void)\n{\n    int i, j, m, n, score[STUD][COURSE], sum[STUD];\n    float aver[STUD];\n    scanf(\"%d %d\", &m, &n);\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++)\n            scanf(\"%d\", &score[i][j]);\n    Total(*score, sum, aver, m, n);\n    Print(*score, sum, aver, m, n);\n    return 0;\n}\nvoid Total(int *pScore, int sum[], float aver[], int m, int n)\n{\n    int i, j;\n    for (i = 0; i < m; i++)\n    {\n        sum[i] = 0;\n        for (j = 0; j < n; j++)\n            sum[i] = sum[i] + pScore[i * n + j];\n        aver[i] = (float)sum[i] / n;\n    }\n}\nvoid Print(int *pScore, int sum[], float aver[], int m, int n)\n{\n    int i, j;\n    for (i = 0; i < m; i++)\n    {\n        for (j = 0; j < n; j++)\n            printf(\"%d \", pScore[i * n + j]);\n        printf(\"%d %.1f\\n\", sum[i], aver[i]);\n    }\n}\n",
          "referenceCode": "#include <stdio.h>\n#define STUD 30\n#define COURSE 5\nvoid Total(int *pScore, int sum[], float aver[], int m, int n);\nvoid Print(int *pScore, int sum[], float aver[], int m, int n);\nint main(void)\n{\n    int i, j, m, n, score[STUD][COURSE], sum[STUD];\n    float aver[STUD];\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++)\n            scanf(\"%d\", &score[i][j]);\n    Total(*score, sum, aver, m, n);\n    Print(*score, sum, aver, m, n);\n    return 0;\n}\nvoid Total(int *pScore, int sum[], float aver[], int m, int n)\n{\n    int i, j;\n    for (i = 0; i < m; i++)\n    {\n        sum[i] = 0;\n        for (j = 0; j < n; j++)\n            sum[i] = sum[i] + pScore[i * COURSE + j];\n        aver[i] = (float)sum[i] / n;\n    }\n}\nvoid Print(int *pScore, int sum[], float aver[], int m, int n)\n{\n    int i, j;\n    for (i = 0; i < m; i++)\n    {\n        for (j = 0; j < n; j++)\n            printf(\"%d \", pScore[i * COURSE + j]);\n        printf(\"%d %.1f\\n\", sum[i], aver[i]);\n    }\n}\n",
          "testCases": [
            {
              "input": "2 3\n80 90 70\n60 70 80\n",
              "expectedOutput": "80 90 70 240 80.0\n60 70 80 210 70.0",
              "note": "n=3<COURSE=5检验步长bug"
            },
            {
              "input": "2 2\n100 90\n85 95\n",
              "expectedOutput": "100 90 190 95.0\n85 95 180 90.0",
              "note": "n=2"
            },
            {
              "input": "1 5\n80 85 90 95 100\n",
              "expectedOutput": "80 85 90 95 100 450 90.0",
              "note": "n=5满列"
            }
          ],
          "explanation": {
            "st": "哈工大机试超经典考点！主函数中定义的 <code>score[STUD][COURSE]</code> 在内存中<strong>每一行实际占 <code>COURSE = 5</code> 个 <code>int</code></strong>（而不是实际输入的 <code>n</code>）。把列指针 <code>*score</code> 传入后，访问第 <code>i</code> 行第 <code>j</code> 列必须按物理列宽寻址：<code>pScore[i * COURSE + j]</code>！写成 <code>i * n + j</code> 会在 <code>n &lt; 5</code> 时读到第一行未初始化的垃圾内存。",
            "sc": "",
            "kp": [
              "二维数组内存行步长",
              "列指针寻址公式i*COL+j"
            ]
          }
        },
        {
          "id": "ctb-11-3",
          "type": "coding",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.3",
          "stem": "<p><strong>【习题 11.3】</strong>从键盘输入一个整型月份值，用<strong>字符指针数组</strong>编程输出该月份的英文名称（如 <code>1</code>→<code>January</code>，…，<code>12</code>→<code>December</code>）；若不在 <code>1~12</code> 之间，输出 <code>Illegal month</code>。</p>",
          "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int m;\n    scanf(\"%d\", &m);\n    // 请使用 char *months[] 指针数组实现\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    const char *months[13] = {\n        \"Illegal month\",\n        \"January\", \"February\", \"March\", \"April\", \"May\", \"June\",\n        \"July\", \"August\", \"September\", \"October\", \"November\", \"December\"\n    };\n    int m;\n    if (scanf(\"%d\", &m) != 1) return 0;\n    if (m >= 1 && m <= 12) printf(\"%s\\n\", months[m]);\n    else printf(\"%s\\n\", months[0]);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "1\n",
              "expectedOutput": "January",
              "note": "1月"
            },
            {
              "input": "12\n",
              "expectedOutput": "December",
              "note": "12月"
            },
            {
              "input": "15\n",
              "expectedOutput": "Illegal month",
              "note": "非法月份"
            }
          ],
          "explanation": {
            "st": "将 0 号位设为 <code>\"Illegal month\"</code>、1～12 号位依次存放 12 个英文月份常量指针，查表时间 <code>O(1)</code> 且比二维字符数组更节省内存。",
            "sc": "",
            "kp": [
              "字符指针数组查表"
            ]
          }
        },
        {
          "id": "ctb-11-4",
          "type": "coding",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.4",
          "stem": "<p><strong>【习题 11.4】</strong>利用 <code>Swap</code> 函数与二维数组/指针传参（如 <code>void Transpose(int (*a)[N], int n)</code>），输入 <code>n × n</code> 阶方阵（<code>1 ≤ n ≤ 10</code>），编程实现<strong>原地转置</strong>并输出转置后的矩阵。</p>",
          "starterCode": "#include <stdio.h>\n#define N 10\n\nvoid Swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }\n\nvoid Transpose(int (*a)[N], int n) {\n    // 请补充原地转置实现\n}\n\nint main(void) {\n    int n, i, j, a[N][N];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    Transpose(a, n);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) printf(\"%s%d\", j ? \" \" : \"\", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#define N 10\n\nvoid Swap(int *x, int *y) {\n    int t = *x; *x = *y; *y = t;\n}\n\nvoid Transpose(int (*a)[N], int n) {\n    int i, j;\n    for (i = 0; i < n; i++) {\n        for (j = i + 1; j < n; j++) {\n            Swap(&a[i][j], &a[j][i]);\n        }\n    }\n}\n\nint main(void) {\n    int n, i, j, a[N][N];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    Transpose(a, n);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) printf(\"%s%d\", j ? \" \" : \"\", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3\n1 2 3\n4 5 6\n7 8 9\n",
              "expectedOutput": "1 4 7\n2 5 8\n3 6 9",
              "note": "3阶方阵"
            },
            {
              "input": "2\n1 2\n3 4\n",
              "expectedOutput": "1 3\n2 4",
              "note": "2阶方阵"
            },
            {
              "input": "1\n8\n",
              "expectedOutput": "8",
              "note": "1阶方阵"
            }
          ],
          "explanation": {
            "st": "原地转置的关键是内层循环只遍历上三角 <code>j = i + 1 .. n - 1</code>（若遍历整个矩阵会把每个元素交换两次又换回原样！）。形参 <code>int (*a)[N]</code> 是指向含 <code>N</code> 个整型元素的行指针。",
            "sc": "",
            "kp": [
              "行指针作形参",
              "方阵上三角原地转置"
            ]
          }
        },
        {
          "id": "ctb-11-5",
          "type": "coding",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.5",
          "stem": "<p><strong>【习题 11.5】</strong>在习题 11.4 基础上，输入 <code>m × n</code> 阶矩阵（<code>1 ≤ m, n ≤ 10</code>），用函数将它转置存入 <code>n × m</code> 矩阵 <code>at</code> 并输出。</p>",
          "starterCode": "#include <stdio.h>\n#define M 10\n#define N 10\n\nvoid Transpose(int (*a)[N], int (*at)[M], int m, int n) {\n    // 请补充实现\n}\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#define M 10\n#define N 10\n\nvoid Transpose(int (*a)[N], int (*at)[M], int m, int n) {\n    int i, j;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++)\n            at[j][i] = a[i][j];\n}\n\nint main(void) {\n    int m, n, i, j, a[M][N], at[N][M];\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    Transpose(a, at, m, n);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < m; j++) printf(\"%s%d\", j ? \" \" : \"\", at[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2 3\n1 2 3\n4 5 6\n",
              "expectedOutput": "1 4\n2 5\n3 6",
              "note": "2x3转3x2"
            },
            {
              "input": "3 1\n7\n8\n9\n",
              "expectedOutput": "7 8 9",
              "note": "列向量转行向量"
            },
            {
              "input": "1 3\n1 2 3\n",
              "expectedOutput": "1\n2\n3",
              "note": "行向量转列向量"
            }
          ],
          "explanation": {
            "st": "非方阵不能原地交换，需开目标数组 <code>at[N][M]</code> 并赋值 <code>at[j][i] = a[i][j]</code>，输出时外层循环为 <code>n</code> 行、内层循环为 <code>m</code> 列。",
            "sc": "",
            "kp": [
              "一般矩阵转置",
              "行指针形参"
            ]
          }
        },
        {
          "id": "ctb-11-6",
          "type": "coding",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.6",
          "stem": "<p><strong>【习题 11.6】</strong>按教材原型 <code>void InputArray(int *p, int m, int n)</code> 和 <code>int FindMax(int *p, int m, int n, int *pRow, int *pCol)</code>，用列指针遍历 <code>m × n</code> 矩阵，计算并输出最大值及其所在行、列下标（从 0 开始，格式：<code>最大值 行下标 列下标</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\nvoid InputArray(int *p, int m, int n);\nint FindMax(int *p, int m, int n, int *pRow, int *pCol);\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\nvoid InputArray(int *p, int m, int n) {\n    int i, j;\n    for (i = 0; i < m; i++)\n        for (j = 0; j < n; j++)\n            scanf(\"%d\", &p[i * n + j]);\n}\n\nint FindMax(int *p, int m, int n, int *pRow, int *pCol) {\n    int i, j, maxVal = p[0];\n    *pRow = 0;\n    *pCol = 0;\n    for (i = 0; i < m; i++) {\n        for (j = 0; j < n; j++) {\n            if (p[i * n + j] > maxVal) {\n                maxVal = p[i * n + j];\n                *pRow = i;\n                *pCol = j;\n            }\n        }\n    }\n    return maxVal;\n}\n\nint main(void) {\n    int m, n, row, col, a[100];\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    InputArray(a, m, n);\n    int mx = FindMax(a, m, n, &row, &col);\n    printf(\"%d %d %d\\n\", mx, row, col);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2 3\n1 5 3\n9 2 4\n",
              "expectedOutput": "9 1 0",
              "note": "最大值9在(1,0)"
            },
            {
              "input": "3 3\n-5 -2 -9\n-1 -4 -3\n-8 -7 -6\n",
              "expectedOutput": "-1 1 0",
              "note": "全负数初值取p[0]"
            },
            {
              "input": "1 4\n7 7 7 7\n",
              "expectedOutput": "7 0 0",
              "note": "全相等取首个"
            }
          ],
          "explanation": {
            "st": "将二维数据按紧凑的 <code>m * n</code> 一维内存块存储（或用 <code>malloc</code> 动态分配），即可统一用 <code>p[i * n + j]</code> 寻址，并借助指针出口参数 <code>*pRow, *pCol</code> 同时带回行列下标。",
            "sc": "",
            "kp": [
              "列指针紧凑存储",
              "多返回值指针出口参数"
            ]
          }
        },
        {
          "id": "ctb-11-7",
          "type": "coding",
          "subject": "第11章 指针和数组",
          "sourceLabelOverride": "C语言教材 · 习题 11.7",
          "stem": "<p><strong>【习题 11.7（选做）· 动态二维数组】</strong>使用动态内存分配 <code>malloc()</code> 读入 <code>m</code> 个班、每班 <code>n</code> 名学生的成绩（不预设数组上限），计算最高分并指出是第几个班的第几个学生（编号均从 1 开始，输出格式：<code>最高分 班号 学生序号</code>），最后用 <code>free()</code> 释放内存。</p>",
          "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    // 请使用 malloc 动态分配 m*n 个 int 并记得 free\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int m, n, i, j, bestR = 0, bestC = 0;\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    int *p = (int *)malloc((size_t)m * n * sizeof(int));\n    if (p == NULL) return 0;\n    for (i = 0; i < m; i++) {\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &p[i * n + j]);\n        }\n    }\n    int maxVal = p[0];\n    for (i = 0; i < m; i++) {\n        for (j = 0; j < n; j++) {\n            if (p[i * n + j] > maxVal) {\n                maxVal = p[i * n + j];\n                bestR = i;\n                bestC = j;\n            }\n        }\n    }\n    printf(\"%d %d %d\\n\", maxVal, bestR + 1, bestC + 1);\n    free(p);\n    p = NULL;\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "2 4\n78 85 92 80\n88 96 75 91\n",
              "expectedOutput": "96 2 2",
              "note": "第2班第2人"
            },
            {
              "input": "3 2\n100 60\n90 80\n70 85\n",
              "expectedOutput": "100 1 1",
              "note": "第1班第1人"
            },
            {
              "input": "1 3\n55 66 77\n",
              "expectedOutput": "77 1 3",
              "note": "单班"
            }
          ],
          "explanation": {
            "st": "动态二维数组标准三步规范：① <code>malloc(m * n * sizeof(int))</code> 申请连续内存；② 判空 <code>if (p == NULL)</code>；③ 使用完毕立刻 <code>free(p); p = NULL;</code> 避免内存泄漏与野指针。",
            "sc": "",
            "kp": [
              "malloc动态二维数组",
              "判空检查",
              "free防泄漏与野指针"
            ]
          }
        }
      ]
    },
    {
      "id": "c_ch12",
      "title": "第 12 章 结构体和数据结构基础",
      "questions": [
        {
          "id": "ctb-12-2",
          "type": "coding",
          "subject": "第12章 结构体和数据结构基础",
          "sourceLabelOverride": "C语言教材 · 习题 12.2",
          "stem": "<p><strong>【习题 12.2】</strong>定义时钟结构体 <code>typedef struct clock { int hour, minute, second; } CLOCK;</code>，用结构体指针 <code>void Update(CLOCK *t)</code> 实现每次加 1 秒并处理进位（24 小时制）。输入初始 <code>hour minute second</code> 及经过的秒数 <code>k</code>（<code>0 ≤ k ≤ 100000</code>），输出 <code>k</code> 秒后的时间（格式 <code>%02d:%02d:%02d</code>）。</p>",
          "starterCode": "#include <stdio.h>\n\ntypedef struct clock {\n    int hour;\n    int minute;\n    int second;\n} CLOCK;\n\nvoid Update(CLOCK *t) {\n    // 请补充逐秒进位实现\n}\n\nint main(void) {\n    CLOCK t;\n    int k, i;\n    scanf(\"%d %d %d %d\", &t.hour, &t.minute, &t.second, &k);\n    for (i = 0; i < k; i++) Update(&t);\n    printf(\"%02d:%02d:%02d\\n\", t.hour, t.minute, t.second);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\ntypedef struct clock {\n    int hour;\n    int minute;\n    int second;\n} CLOCK;\n\nvoid Update(CLOCK *t) {\n    t->second++;\n    if (t->second == 60) {\n        t->second = 0;\n        t->minute++;\n        if (t->minute == 60) {\n            t->minute = 0;\n            t->hour++;\n            if (t->hour == 24) {\n                t->hour = 0;\n            }\n        }\n    }\n}\n\nint main(void) {\n    CLOCK t;\n    int k, i;\n    if (scanf(\"%d %d %d %d\", &t.hour, &t.minute, &t.second, &k) != 4) return 0;\n    for (i = 0; i < k; i++) Update(&t);\n    printf(\"%02d:%02d:%02d\\n\", t.hour, t.minute, t.second);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "23 59 58 5\n",
              "expectedOutput": "00:00:03",
              "note": "跨零点进位"
            },
            {
              "input": "12 30 0 90\n",
              "expectedOutput": "12:31:30",
              "note": "加90秒"
            },
            {
              "input": "0 0 0 0\n",
              "expectedOutput": "00:00:00",
              "note": "0秒增量"
            }
          ],
          "explanation": {
            "st": "结构体指针作参数传址调用，通过指向运算符 <code>-&gt;</code> 直接修改原结构体成员（<code>t-&gt;second</code> 等价于 <code>(*t).second</code>），输出用 <code>%02d</code> 补前导零。",
            "sc": "",
            "kp": [
              "结构体指针传参",
              "->指向运算符",
              "%02d前导补零"
            ]
          }
        },
        {
          "id": "ctb-12-3",
          "type": "coding",
          "subject": "第12章 结构体和数据结构基础",
          "sourceLabelOverride": "C语言教材 · 习题 12.3",
          "stem": "<p><strong>【习题 12.3】</strong>改写习题 12.2 的 <code>Update(CLOCK *t, long long delta)</code>，改用<strong>整除 <code>/</code> 和求余 <code>%</code> 运算</strong>一次性完成任意 <code>delta</code> 秒后的时钟更新（无需逐秒循环，支持大增量），输出格式 <code>%02d:%02d:%02d</code>。</p>",
          "starterCode": "#include <stdio.h>\n\ntypedef struct clock {\n    int hour, minute, second;\n} CLOCK;\n\nvoid Update(CLOCK *t, long long delta) {\n    // 请用整除与求余 O(1) 完成更新\n}\n\nint main(void) {\n    CLOCK t;\n    long long delta;\n    scanf(\"%d %d %d %lld\", &t.hour, &t.minute, &t.second, &delta);\n    Update(&t, delta);\n    printf(\"%02d:%02d:%02d\\n\", t.hour, t.minute, t.second);\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n\ntypedef struct clock {\n    int hour, minute, second;\n} CLOCK;\n\nvoid Update(CLOCK *t, long long delta) {\n    long long total = (long long)t->hour * 3600 + t->minute * 60 + t->second + delta;\n    total %= 86400;\n    t->hour = (int)(total / 3600);\n    t->minute = (int)((total % 3600) / 60);\n    t->second = (int)(total % 60);\n}\n\nint main(void) {\n    CLOCK t;\n    long long delta;\n    if (scanf(\"%d %d %d %lld\", &t.hour, &t.minute, &t.second, &delta) != 4) return 0;\n    Update(&t, delta);\n    printf(\"%02d:%02d:%02d\\n\", t.hour, t.minute, t.second);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "23 59 58 5\n",
              "expectedOutput": "00:00:03",
              "note": "跨日"
            },
            {
              "input": "10 20 30 86400\n",
              "expectedOutput": "10:20:30",
              "note": "整一天不变"
            },
            {
              "input": "8 0 0 1000000\n",
              "expectedOutput": "21:46:40",
              "note": "百万秒O(1)秒算"
            }
          ],
          "explanation": {
            "st": "将时分秒统一换算为总秒数加上 <code>delta</code> 后对一天总秒数 <code>86400</code> 取余，再依次 <code>/ 3600</code>、<code>% 3600 / 60</code>、<code>% 60</code> 拆回时分秒，时间复杂度由 <code>O(delta)</code> 降为 <code>O(1)</code>。",
            "sc": "",
            "kp": [
              "结构体指针",
              "整除求余时间换算"
            ]
          }
        },
        {
          "id": "ctb-12-4",
          "type": "coding",
          "subject": "第12章 结构体和数据结构基础",
          "sourceLabelOverride": "C语言教材 · 习题 12.4",
          "stem": "<p><strong>【习题 12.4 · 结构体数组计票】</strong>有 3 位候选人 <code>zhang</code>、<code>li</code>、<code>wang</code>（输入名字<strong>不区分大小写</strong>），10 位选民依次投票（每行一个名字），输错姓名计为废票。用结构体数组 <code>candidate</code> 统计并依次输出三人的票数及废票数（格式：<code>zhang:票数</code>、<code>li:票数</code>、<code>wang:票数</code>、<code>invalid:废票数</code>，各占一行）。</p>",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\ntypedef struct {\n    char name[20];\n    int count;\n} CANDIDATE;\n\nint main(void) {\n    // 请补充代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\ntypedef struct {\n    char name[20];\n    int count;\n} CANDIDATE;\n\nvoid ToLowerStr(char *s) {\n    int i;\n    for (i = 0; s[i] != '\\0'; i++) {\n        s[i] = (char)tolower((unsigned char)s[i]);\n    }\n}\n\nint main(void) {\n    CANDIDATE cand[3] = {{\"zhang\", 0}, {\"li\", 0}, {\"wang\", 0}};\n    char vote[40];\n    int i, j, invalid = 0;\n    for (i = 0; i < 10; i++) {\n        if (scanf(\"%39s\", vote) != 1) break;\n        ToLowerStr(vote);\n        int matched = 0;\n        for (j = 0; j < 3; j++) {\n            if (strcmp(vote, cand[j].name) == 0) {\n                cand[j].count++;\n                matched = 1;\n                break;\n            }\n        }\n        if (!matched) invalid++;\n    }\n    for (j = 0; j < 3; j++) {\n        printf(\"%s:%d\\n\", cand[j].name, cand[j].count);\n    }\n    printf(\"invalid:%d\\n\", invalid);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "zhang\nLI\nWang\nZHANG\nli\nfoo\nwang\nzhang\nbar\nLi\n",
              "expectedOutput": "zhang:3\nli:3\nwang:2\ninvalid:2",
              "note": "大小写混合含废票"
            },
            {
              "input": "zhang\nzhang\nzhang\nzhang\nzhang\nzhang\nzhang\nzhang\nzhang\nzhang\n",
              "expectedOutput": "zhang:10\nli:0\nwang:0\ninvalid:0",
              "note": "全投同一人"
            },
            {
              "input": "a\nb\nc\nd\ne\nf\ng\nh\ni\nj\n",
              "expectedOutput": "zhang:0\nli:0\nwang:0\ninvalid:10",
              "note": "全废票"
            }
          ],
          "explanation": {
            "st": "结构体数组初始化 <code>cand[3]</code> 保存姓名与票数；为实现不区分大小写，先用 <code>tolower</code> 将输入统一转小写后再 <code>strcmp</code> 匹配，未命中则 <code>invalid++</code>。",
            "sc": "",
            "kp": [
              "结构体数组初始化",
              "tolower忽略大小写",
              "strcmp匹配"
            ]
          }
        },
        {
          "id": "ctb-12-5",
          "type": "coding",
          "subject": "第12章 结构体和数据结构基础",
          "sourceLabelOverride": "C语言教材 · 习题 12.5",
          "stem": "<p><strong>【习题 12.5 · 扑克牌结构体数组】</strong>用结构体数组 <code>CARD deck[52]</code> 表示一副 52 张扑克牌（花色依次为 <code>Spades, Hearts, Clubs, Diamonds</code>，牌面依次为 <code>A, 2..10, Jack, Queen, King</code>）。输入一个发牌索引 <code>k</code>（<code>0 ≤ k ≤ 51</code>），初始化整副牌并按给定交换步长 <code>step</code>（<code>0 ≤ step ≤ 51</code>，对 <code>i = 0..51</code> 依次交换 <code>deck[i]</code> 与 <code>deck[(i + step) % 52]</code> 完成确定性洗牌）后，输出第 <code>k</code> 张牌的花色与牌面（格式：<code>Suit Face</code>）。</p>",
          "starterCode": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct card {\n    char suit[10];\n    char face[10];\n} CARD;\n\nint main(void) {\n    // 请补充初始化、确定性洗牌与输出代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct card {\n    char suit[10];\n    char face[10];\n} CARD;\n\nint main(void) {\n    const char *suits[4] = {\"Spades\", \"Hearts\", \"Clubs\", \"Diamonds\"};\n    const char *faces[13] = {\"A\", \"2\", \"3\", \"4\", \"5\", \"6\", \"7\", \"8\", \"9\", \"10\", \"Jack\", \"Queen\", \"King\"};\n    CARD deck[52], tmp;\n    int i, k, step;\n    if (scanf(\"%d %d\", &k, &step) != 2) return 0;\n    for (i = 0; i < 52; i++) {\n        strcpy(deck[i].suit, suits[i / 13]);\n        strcpy(deck[i].face, faces[i % 13]);\n    }\n    if (step > 0) {\n        for (i = 0; i < 52; i++) {\n            int j = (i + step) % 52;\n            tmp = deck[i];\n            deck[i] = deck[j];\n            deck[j] = tmp;\n        }\n    }\n    printf(\"%s %s\\n\", deck[k].suit, deck[k].face);\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "0 0\n",
              "expectedOutput": "Spades A",
              "note": "不洗牌第0张"
            },
            {
              "input": "51 0\n",
              "expectedOutput": "Diamonds King",
              "note": "不洗牌最后一张"
            },
            {
              "input": "13 13\n",
              "expectedOutput": "Clubs A",
              "note": "步长13洗牌后第13张"
            }
          ],
          "explanation": {
            "st": "利用 <code>i / 13</code> 定花色、<code>i % 13</code> 定牌面即可单循环填满 52 张结构体数组；同类型结构体变量支持直接整体赋值 <code>tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;</code> 实现整张牌交换。",
            "sc": "",
            "kp": [
              "结构体数组",
              "同类型结构体整体赋值"
            ]
          }
        },
        {
          "id": "ctb-12-6",
          "type": "coding",
          "subject": "第12章 结构体和数据结构基础",
          "sourceLabelOverride": "C语言教材 · 习题 12.6",
          "stem": "<p><strong>【习题 12.6（选做）· 共用体混合类型逆波兰表达式求值】</strong>使用教材定义的含共用体 <code>union</code> 的结构体 <code>NodeType</code>（区分 <code>int</code> 与 <code>double</code>）和顺序栈，输入一行以空格分隔的逆波兰表达式（后缀表达式，支持 <code>+ - * /</code>，整数与浮点数可混合运算，以 <code>#</code> 结束）。若最终结果为纯整型且未经过浮点运算则按整数输出，否则按 <code>%.2f</code> 输出。</p><p><strong>示例：</strong>输入 <code>3 4 + 2 * #</code> 输出 <code>14</code>；输入 <code>3 2.5 + 2 * #</code> 输出 <code>11.00</code>。</p>",
          "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct node {\n    int type; /* 0: int, 1: double */\n    union {\n        int ival;\n        double dval;\n    } dat;\n} NodeType;\n\nint main(void) {\n    // 请补充基于 NodeType 栈的逆波兰求值代码\n    return 0;\n}\n",
          "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct node {\n    int type; /* 0: int, 1: double */\n    union {\n        int ival;\n        double dval;\n    } dat;\n} NodeType;\n\nstatic double AsDouble(NodeType n) {\n    return n.type == 1 ? n.dat.dval : (double)n.dat.ival;\n}\n\nint main(void) {\n    NodeType st[100];\n    int top = 0;\n    char tok[64];\n    while (scanf(\"%63s\", tok) == 1 && strcmp(tok, \"#\") != 0) {\n        if (strlen(tok) == 1 && (tok[0] == '+' || tok[0] == '-' || tok[0] == '*' || tok[0] == '/')) {\n            NodeType b = st[--top];\n            NodeType a = st[--top];\n            NodeType r;\n            if (a.type == 0 && b.type == 0 && tok[0] != '/') {\n                r.type = 0;\n                if (tok[0] == '+') r.dat.ival = a.dat.ival + b.dat.ival;\n                else if (tok[0] == '-') r.dat.ival = a.dat.ival - b.dat.ival;\n                else r.dat.ival = a.dat.ival * b.dat.ival;\n            } else if (a.type == 0 && b.type == 0 && tok[0] == '/' && b.dat.ival != 0 && a.dat.ival % b.dat.ival == 0) {\n                r.type = 0;\n                r.dat.ival = a.dat.ival / b.dat.ival;\n            } else {\n                double da = AsDouble(a), db = AsDouble(b);\n                r.type = 1;\n                if (tok[0] == '+') r.dat.dval = da + db;\n                else if (tok[0] == '-') r.dat.dval = da - db;\n                else if (tok[0] == '*') r.dat.dval = da * db;\n                else r.dat.dval = da / db;\n            }\n            st[top++] = r;\n        } else {\n            NodeType n;\n            if (strchr(tok, '.') != NULL) {\n                n.type = 1;\n                n.dat.dval = atof(tok);\n            } else {\n                n.type = 0;\n                n.dat.ival = atoi(tok);\n            }\n            st[top++] = n;\n        }\n    }\n    if (top > 0) {\n        NodeType ans = st[top - 1];\n        if (ans.type == 0) printf(\"%d\\n\", ans.dat.ival);\n        else printf(\"%.2f\\n\", ans.dat.dval);\n    }\n    return 0;\n}\n",
          "testCases": [
            {
              "input": "3 4 + 2 * #\n",
              "expectedOutput": "14",
              "note": "纯整数逆波兰"
            },
            {
              "input": "3 2.5 + 2 * #\n",
              "expectedOutput": "11.00",
              "note": "整浮混合运算"
            },
            {
              "input": "10 4 / 1.5 + #\n",
              "expectedOutput": "4.00",
              "note": "不能整除自动升级double"
            }
          ],
          "explanation": {
            "st": "结构体嵌套<strong>共用体 <code>union</code></strong> + 类型标签 <code>type</code> 是 C 语言实现“多态数据节点”的标准手法：共用体让 <code>ival</code> 与 <code>dval</code> 共享同一段内存；遇运算符时先弹右操作数 <code>b</code> 再弹左操作数 <code>a</code>（顺序切勿搞反！），按类型标签自动提升运算并压栈。",
            "sc": "",
            "kp": [
              "结构体嵌套共用体union",
              "顺序栈",
              "逆波兰表达式求值"
            ]
          }
        }
      ]
    }
  ]
};
