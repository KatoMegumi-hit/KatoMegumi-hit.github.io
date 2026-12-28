/* 哈工大计算机复试机试 · 基础学习路线、网课链接与复习资料配置 */
window.STUDY_GUIDE = {
  overview: {
    title: '机试备考总路线（按投入产出比分配时间）',
    summary: '机试共 200 分（只有编程是大题，其余全是选择题）。主要精力投入给【C 语言编程（约 100 分）】和【数据库（35～45 分）】，其次主攻【集合论与图论（约 30 分）】；近世代数、数理逻辑与算法过一遍整合 PPT 和速成手册即可，逻辑分析直接看真题熟悉题型。',
    codingTip: 'C 语言编程（约 100 分）：不看网课，买苏小红《C语言程序设计》（正版含 SSE 账号），例题尽量看一遍，课后题至少刷 2 遍；闲暇可去哈工大作业系统刷中等题练手。压轴力扣题（如 N 皇后）最多考一道，其余编程题务必拿满。',
    sseUrl: 'https://sse.hit.edu.cn/t/'
  },
  subjects: [
    {
      id: 'c_lang',
      kind: 'c_book',
      featured: true,
      name: 'C 语言程序设计（第 2～12 章）',
      scoreBadge: '约 70～110 分',
      priorityBadge: '机试第一拿分主力 · 教材精讲 + 例题实操 + 课后编程改错',
      shortDesc: '完整覆盖苏小红《C语言程序设计（第4版）》第 2～12 章全部小节知识点、速查表、内存/指针图示与 57 道带编号实操例题（按教材「知识点→例题」穿插排布，高度重合的递进例题行内对比前序版本、末版一键编写运行），章末直达对应章节课后编程与改错题（共 88 题），可直接替代翻书自学。',
      roadmap: [
        '按第 2～12 章顺序快速过一遍每章的知识点速查表与易错点表格，跳过冗长文字，重点记住格式符、指针/二维数组步长、字符串结束符与动态内存/链表规范。',
        '每道带编号的教材例题（例 2.1b、例 3.1、例 5.3……）尽量亲手点下方「去编写并运行」敲一遍并跑通样例。',
        '学完一章立刻点章末「去刷本章课后题」进入对应章节的编程/改错题实战，全部课后题至少刷 2 遍；闲暇再去哈工大 SSE 作业系统刷中等题巩固。'
      ],
      practiceLinks: [
        { label: '去刷 C 语言课后题（第 2～12 章 · 88 题）', action: 'mooc_chapters', target: 'c_textbook' },
        { label: '去刷历年 C 语言编程真题（36 题）', action: 'mooc_flat', target: 'coding' },
        { label: '去刷历年 C 语言改错真题（15 题）', action: 'mooc_flat', target: 'bugfix' }
      ],
      videos: [],
      docs: []
    },
    {
      id: 'db',
      name: '数据库',
      scoreBadge: '约 35～45 分',
      priorityBadge: '拿分主力 · 尽量拿满',
      shortDesc: '考试基本只考原题，二倍速看网课 + 刷 MOOC 课后题即可稳拿高分。',
      roadmap: [
        '打开下方 B 站 23 讲网课，二倍速只看一遍，看一节立刻写一节对应的 MOOC 课后题。',
        '很多偏难的内容压根不考，能看懂最好，看不懂直接跳过，把精力聚焦在题目涉及的知识点上。',
        '写 MOOC 题时优先理解；实在理解不了的也不用死磕，多刷几遍把题干和答案记牢就足够拿满。'
      ],
      practiceLinks: [
        { label: '去刷数据库 MOOC 章节题（393 题）', action: 'mooc_chapters', target: 'db' }
      ],
      videos: [
        {
          title: '哈工大 · 数据库系统（全 23 讲）',
          platform: 'Bilibili',
          note: '二倍速只看一遍，看一节做一节 MOOC 课后题',
          url: 'https://www.bilibili.com/video/BV1NMUwBiEEE/?spm_id_from=333.1391.0.0'
        }
      ],
      docs: [
        {
          title: '数据库上（第 1～10 讲）整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 118 页 · 14.98 MB',
          desc: '已转换为网页直看 PDF，覆盖全部重点概念与 SQL/关系代数考点',
          url: 'docs/db_ppt_1_10.pdf',
          downloadName: '数据库上(1-10讲)-by惠.pdf'
        },
        {
          title: '数据库中（第 11～16 讲）整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 52 页 · 7.26 MB',
          desc: '覆盖数据库设计、E-R / IDEF1X 与函数依赖/范式等核心内容',
          url: 'docs/db_ppt_11_16.pdf',
          downloadName: '数据库中(11-16讲).pdf'
        },
        {
          title: '数据库下（第 17～23 讲）整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 109 页 · 17.43 MB',
          desc: '覆盖事务管理、并发控制封锁协议、日志恢复与查询优化等考点',
          url: 'docs/db_ppt_17_23.pdf',
          downloadName: '数据库下(17-23讲)-by惠.pdf'
        },
        {
          title: '数据库 MOOC 题目（无答案原卷）',
          tag: '原卷PDF',
          meta: 'PDF · 123 页 · 7.36 MB',
          desc: '适合打印或离线对照刷题（也可直接在本站“MOOC 练习”交互刷题）',
          url: 'docs/db_mooc_questions.pdf',
          downloadName: '数据库mooc题目(无答案).pdf'
        },
        {
          title: '数据库系统 MOOC 总答案',
          tag: '答案PDF',
          meta: 'PDF · 108 页 · 3.11 MB',
          desc: '配套 MOOC 全部章节标准答案汇总，方便快速核对背诵',
          url: 'docs/db_mooc_answers.pdf',
          downloadName: '数据库系统总答案.pdf'
        }
      ]
    },
    {
      id: 'set_graph',
      name: '集合论和图论',
      scoreBadge: '约 30 分',
      priorityBadge: '离散数学核心拿分点',
      shortDesc: '速成视频 + 整合 PPT 抓概念、跳过复杂证明，配合 MOOC 课后题逐题吃透。',
      roadmap: [
        '优先看下方「集合论与图论期末速成视频」搭配整合 PPT，重在理解核心概念与定理结论；但凡复杂的证明过程一律跳过（机试只考选择）。',
        '学完每讲立刻配合 MOOC 课后题巩固练习：虽然机试不一定考原题，但考点重合度极高，课后题尽量每一道都弄懂。',
        '若速成视频里某个知识点没听懂，再到下方「哈工大 2017 全 48 集原课」中定位对应知识点补看（同样跳过证明，只懂概念）。'
      ],
      practiceLinks: [
        { label: '去刷集合论 MOOC（180 题）', action: 'mooc_chapters', target: 'set' },
        { label: '去刷图论 MOOC（143 题）', action: 'mooc_chapters', target: 'graph' }
      ],
      videos: [
        {
          title: '集合论与图论 — 期末速成复习（首选）',
          platform: 'Bilibili',
          note: '搭配整合 PPT 快速掌握核心概念与结论，跳过复杂证明',
          url: 'https://www.bilibili.com/video/BV1qP411Q7Tn?vd_source=1a59a8453d471d8a9429a5e232117810&spm_id_from=333.788.videopod.sections'
        },
        {
          title: '哈工大 · 离散数学之集合论与图论 2017（全 48 集）',
          platform: 'Bilibili',
          note: '速成视频有听不懂的知识点时，按目录定位对应集数查漏补缺',
          url: 'https://www.bilibili.com/video/BV1Eb41137gB/?spm_id_from=333.337.search-card.all.click&vd_source=1a59a8453d471d8a9429a5e232117810'
        }
      ],
      docs: [
        {
          title: '集合论 整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 92 页 · 1.78 MB',
          desc: '覆盖集合运算、映射、二元关系、等价/偏序与基数等高频考点',
          url: 'docs/set_ppt.pdf',
          downloadName: '集合论-by惠.pdf'
        },
        {
          title: '图论 整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 87 页 · 2.83 MB',
          desc: '覆盖连通图、欧拉/哈密顿图、树、平面图、着色与有向图等考点',
          url: 'docs/graph_ppt.pdf',
          downloadName: '图论-by惠.pdf'
        },
        {
          title: '集合论与图论 · 2021 春复习手册（上）',
          tag: '复习手册',
          meta: 'PDF · 18 页 · 0.74 MB',
          desc: '集合论部分定理、公式与经典结论速查手册',
          url: 'docs/set_graph_handbook_1.pdf',
          downloadName: '集合论与图论-2021春-复习手册上.pdf'
        },
        {
          title: '集合论与图论 · 2021 春复习手册（下）',
          tag: '复习手册',
          meta: 'PDF · 14 页 · 0.54 MB',
          desc: '图论部分定理、充要条件与典型反例速查手册',
          url: 'docs/set_graph_handbook_2.pdf',
          downloadName: '集合论与图论-2021春-复习手册下.pdf'
        },
        {
          title: '集合论与图论 MOOC 答案（上）',
          tag: '答案PDF',
          meta: 'PDF · 40 页 · 2.42 MB',
          desc: '集合论 MOOC 全部章节题库与参考答案原版 PDF',
          url: 'docs/set_graph_mooc_1.pdf',
          downloadName: '集合论与图论mooc答案（上）.pdf'
        },
        {
          title: '集合论与图论 MOOC 答案（下）',
          tag: '答案PDF',
          meta: 'PDF · 49 页 · 3.16 MB',
          desc: '图论 MOOC 全部章节题库与参考答案原版 PDF',
          url: 'docs/set_graph_mooc_2.pdf',
          downloadName: '集合论与图论mooc答案（下）.pdf'
        }
      ]
    },
    {
      id: 'algebra_logic',
      name: '近世代数和数理逻辑',
      scoreBadge: '约 10～15 分',
      priorityBadge: '掌握基本概念即可',
      shortDesc: '分值较少且概念偏抽象，过一遍整合 PPT + 手册，不懂处看速成视频即可。',
      roadmap: [
        '优先浏览下方整理好的数理逻辑 PPT、近世代数 PPT 以及 9 页《复习手册》，建立核心概念印象（命题/谓词/范式；半群/群/环/域/格）。',
        '如果觉得直接看 PPT 太抽象、学不进去，再点开下方对应的 B 站速成视频辅助理解。',
        '本部分分值占比低，不必深究繁琐证明；过完概念后直接刷本站的近世代数 MOOC 与数理逻辑历年真题专项即可。'
      ],
      practiceLinks: [
        { label: '去刷近世代数 MOOC（41 题）', action: 'mooc_chapters', target: 'algebra' },
        { label: '去刷数理逻辑真题专项（20 题）', action: 'mooc_flat', target: 'logic_math' }
      ],
      videos: [
        {
          title: '数理逻辑：谓词概念、命题函数与量词',
          platform: 'Bilibili',
          note: '针对数理逻辑一阶谓词与命题逻辑等抽象部分配合观看',
          url: 'https://www.bilibili.com/video/BV1stZAYeEjm?spm_id_from=333.788.videopod.sections&vd_source=1a59a8453d471d8a9429a5e232117810'
        },
        {
          title: '【近世代数】期末速成复习（复试/调剂适用）',
          platform: 'Bilibili',
          note: '硬看 PPT 觉得群/环/域/格太抽象时，用这个速成课快速入脑',
          url: 'https://www.bilibili.com/video/BV1FsuF6bEX5/?spm_id_from=333.788.videopod.sections&vd_source=1a59a8453d471d8a9429a5e232117810'
        }
      ],
      docs: [
        {
          title: '数理逻辑 整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 63 页 · 2.92 MB',
          desc: '覆盖命题逻辑、等值演算、主范式、联结词完备集与一阶谓词逻辑',
          url: 'docs/logic_ppt.pdf',
          downloadName: '数理逻辑-by惠.pdf'
        },
        {
          title: '近世代数 整理版 PPT',
          tag: '整合PPT',
          meta: 'PDF · 89 页 · 2.92 MB',
          desc: '覆盖半群与幺半群、群与正规子群、环与域、格与布尔代数核心概念',
          url: 'docs/algebra_ppt.pdf',
          downloadName: '近世代数-by惠.pdf'
        },
        {
          title: '数理逻辑与近世代数 · 2022 秋复习手册',
          tag: '复习手册',
          meta: 'PDF · 9 页 · 0.45 MB',
          desc: '精简 9 页核心概念与定理速览，考前快速过一遍非常省力',
          url: 'docs/algebra_logic_handbook.pdf',
          downloadName: '数理逻辑与近世代数-2022秋-复习手册.pdf'
        }
      ]
    },
    {
      id: 'algo',
      name: '算法',
      scoreBadge: '小于 10 分',
      priorityBadge: '考前速背复杂度与策略',
      shortDesc: '不要啃大黑书！记住常考算法的时空复杂度、设计策略与 s-t 流网络核心概念即可。',
      roadmap: [
        '算法导论占比很小（<10 分），完全没必要去啃《算法导论》大黑书，既来不及也看不完。',
        '最高效的做法：把常考算法的【时间复杂度、空间复杂度】以及所采用的【核心策略（分治、贪心、动态规划、回溯、分支限界、随机算法等）】记住。',
        '考前精读下方 8 页《算法设计与分析-by惠.pdf》（纯概念精简版，专设 s-t 流网络模块），再刷一遍本站算法真题专项即可，把大块时间留给编程和数据库。'
      ],
      practiceLinks: [
        { label: '去刷算法真题专项（33 题）', action: 'mooc_flat', target: 'algo' }
      ],
      videos: [],
      docs: [
        {
          title: '算法设计与分析 · 复试纯概念速成手册（by 惠）',
          tag: '必看速成',
          meta: 'PDF · 8 页 · 2.33 MB',
          desc: '专为机试选择题整理：常考算法时空复杂度、策略对照表 + s-t 流网络专题',
          url: 'docs/algo_handbook_hui.pdf',
          downloadName: '算法设计与分析-by惠.pdf'
        },
        {
          title: '算法设计与分析 · 哈工大本科生复习手册',
          tag: '扩展参考',
          meta: 'PDF · 114 页 · 22.34 MB',
          desc: '哈工大本科完整知识点汇编，追求高分或查漏补缺时按需翻阅',
          url: 'docs/algo_hit_handbook.pdf',
          downloadName: '算法设计与分析-哈工大本科生复习手册.pdf'
        }
      ]
    }
  ]
};
