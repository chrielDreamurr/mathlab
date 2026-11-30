# 高等数学课程数据规范（SPEC v1）

你负责编写一个章节数据文件 `data/chN.js`（N 为你的章节号）。目标读者：**高中毕业、从零开始的中国大学生**，目标是期末考试 + 考研基础。内容必须**讲解明白、有实例、可读性强且严谨、条理清晰**，习题要**足够且分级**，能锻炼应试能力。

## 1. 文件格式（严格遵守）

文件是纯 JS（UTF-8，无 BOM），通过全局数组注册，可直接在浏览器 file:// 下运行：

```js
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch1",            // 章节 id：chN
  order: 1,             // 章节序号 N
  title: "函数、极限与连续",
  intro: String.raw`<p>一两句本章导语：学什么、为什么重要、与前后章的关系。</p>`,
  sections: [ /* 见下 */ ]
});
```

### 字符串规则（极其重要，违反会导致页面崩溃）
- **所有含数学公式或 HTML 的字符串一律用 `String.raw` + 反引号**：`String.raw`...``。这样 LaTeX 反斜杠无需转义。
- 字符串内部**绝对禁止出现反引号字符 ` 和序列 ${**。引用一律用中文引号「」或双引号（HTML 属性用双引号）。
- 纯中文短字符串（如 title、tags）可用普通双引号字符串。
- 行内公式用 `$...$`，独立公式用 `$$...$$`（前后留空行或独立成段）。除公式外不要出现裸 `$` 字符。
- 只使用 KaTeX 支持的 LaTeX：`\frac \dfrac \sqrt \lim \int \sum \infty \to \Rightarrow \iff \le \ge \ne \approx \cdot \times \pm \mp \alpha \beta \gamma \delta \varepsilon \theta \lambda \mu \pi \sigma \varphi \omega \Delta \ln \log \sin \cos \tan \cot \sec \csc \arcsin \arctan \sinh \cosh \tanh \mathrm{e} \mathrm{d} \mathbf \text \left \right \begin{cases}...\end{cases} \begin{aligned}...\end{aligned}`（aligned/cases 只能放在 `$$...$$` 内）。
- **禁止**：`\bm`、`\require`、`\newcommand`、`\label`、`\ref`、`\begin{align}`（用 aligned）、`\begin{equation}`、图片、外链、`<script>`。
- 自然对数的底写 `\mathrm{e}`，微分算子写 `\mathrm{d}x`，中文出现在公式里用 `\text{中文}`。

### HTML 规则
concept / solution / hint 字段是 HTML 片段，允许标签：`<p> <h4> <ul> <ol> <li> <strong> <em> <br> <span> <div> <table> <thead> <tbody> <tr> <th> <td>`。
语义化 div 类（页面有对应样式，务必使用）：
- `<div class="def"><strong>定义 1.1</strong> ...</div>` 定义
- `<div class="thm"><strong>定理 1.2（名称）</strong> ...</div>` 定理/法则
- `<div class="warn"><strong>易错警示</strong> ...</div>` 常见错误
- `<div class="tip"><strong>直觉理解</strong> ...</div>` 直观解释/几何意义/记忆技巧
- `<div class="method"><strong>解题套路</strong> <ol><li>...</li></ol></div>` 应试步骤总结

## 2. section 结构

```js
{
  id: "ch1s1",              // chN sM
  title: "数列的极限",
  minutes: 30,              // 建议学习分钟数（20~45）
  concept: String.raw`...`, // 讲解正文，见下方质量要求
  examples: [               // 2~3 个典型例题，必须有完整过程
    { title: "例1 用定义验证极限",
      problem: String.raw`<p>题目...</p>`,
      solution: String.raw`<p>【分析】...【解】...【点评】...</p>` }
  ],
  exercises: [ /* 8~10 题，见下 */ ]
}
```

### concept 质量要求
- 长度约 900~1600 字（含公式），结构：直觉引入（生活/几何类比）→ 严格定义/定理（编号）→ 关键说明与条件剖析 → 易错警示 → 解题套路（若适用）。
- 严谨：定理条件写全（如洛必达法则的三个条件、中值定理的闭区间连续开区间可导）；不跳步、不含糊。
- 可读：多用短段落、列表；每个抽象概念至少一个具体数字/几何例子；先讲「为什么」再讲「是什么」。
- 高中衔接：第一章需简要回顾函数、三角公式、常用不等式等预备知识；后续章节默认已学前序章节。

## 3. exercise 结构（三种题型）

公共字段：
```js
{
  id: "ch1s1q1",        // 全文件唯一：chN sM qK
  type: "choice",       // choice | numeric | fill
  difficulty: 2,        // 1~5 整数
  tags: ["极限运算"],    // 1~2 个知识点标签，短中文，本章内命名一致
  style: "期末",         // "期末" | "考研" | "概念"
  stem: String.raw`<p>题干...</p>`,
  hint: String.raw`<p>一句话提示（不直接给答案）</p>`,
  solution: String.raw`<p>【思路】...【解】逐步过程...【答案】...【易错点】...</p>`
}
```

- **choice**：`options: [String.raw`...`, ...]` 恰好 4 个选项；`answer: 0`（正确项下标 0~3）。选项要含典型错误结果（干扰项来自真实易错计算）。正确答案位置随机分布，不要全是同一位置。
- **numeric**：`answer: 0.5`（数字）；可选 `tolerance: 0.001`（默认 0.0001）。题干必须明确「结果用小数/分数值作答」，答案必须是唯一确定的数（不要答案为表达式）。适合极限值、导数值、积分值、面积体积等。
- **fill**：`answer: ["2", "2.0"]`（可接受答案字符串数组，第一个为标准写法）。仅用于极简单的表达式/数字/区间（如 "x=2"、"(0,1)"、"发散"、"条件收敛"）。比较时会去空格、全角转半角，但仍要避免复杂表达式，能用 numeric/choice 就不用 fill。

### 习题质量与分布
- 每节 8~10 题，难度分布约：1~2 题 difficulty 1-2（概念/基础）、4~5 题 difficulty 2-3（标准计算，期末主力）、2 题 difficulty 4（综合/考研基础）、1 题 difficulty 5（挑战，可选考研真题改编，注明「改编自 XXXX 年考研真题」仅当你确定原题时，否则写 style 考研即可，不要编造年份）。
- choice 与 numeric 合计 ≥ 70%。
- **答案正确性是最高优先级**：每道题出完后必须自己重新独立计算一遍核对；solution 中的每一步都要可验证。宁可题目简单，不可答案错误。
- solution 要写出应试得分点：关键步骤、常用结论、易错点。
- 题干自包含（不引用「如上题」），不依赖图片。

## 4. 自检（必须执行）
写完后运行：`node --check data/chN.js`（工作目录 D:\dsh2\dshtalking\mathlab）。
再自查：id 无重复；choice 的 answer 在 0~3；numeric 的 answer 是数字；所有 String.raw 内无反引号、无 ${；公式 $ 配对。
完成后回报：章节名、节数、例题数、习题数、难度分布。