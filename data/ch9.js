window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch9",
  order: 9,
  title: "无穷级数",
  intro: String.raw`<p>无穷多个数相加有意义吗？芝诺悖论说「走不完的路」，而级数理论告诉我们 $\frac12+\frac14+\frac18+\cdots=1$：无穷项之和可以是一个有限的数。本章从常数项级数的收敛概念与审敛法出发，进入幂级数——把函数写成「无穷次多项式」，这是近似计算与后续傅里叶分析的基础。它综合运用极限、导数、积分三大工具，是期末与考研的必考章节。</p>`,
  sections: [ {
      id: "ch9s1",
      title: "常数项级数的概念与性质",
      minutes: 35,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 你从教室走向门口：先走全程的一半，再走剩下的一半，再走剩下的一半……每一步都走不完，但所有步长加起来恰好是全程：$\frac12+\frac14+\frac18+\cdots=1$。这说明「无穷多个数相加」未必是无穷大——关键在于加的数<strong>缩小得足够快</strong>。反过来，$1+1+1+\cdots$ 显然越加越大；而 $1+\frac12+\frac13+\cdots$ 每项也在变小，和却是无穷大（后面会证明）。所以「项趋于零」并不保证「和有限」，需要严格的判别工具。</div>
<div class="def"><strong>定义 9.1（级数与收敛）</strong> 给定数列 $u_1,u_2,\cdots,u_n,\cdots$，表达式 $\sum_{n=1}^{\infty}u_n=u_1+u_2+\cdots+u_n+\cdots$ 称为<strong>常数项无穷级数</strong>，$u_n$ 称为通项。记前 $n$ 项和（<strong>部分和</strong>）$S_n=u_1+u_2+\cdots+u_n$。若 $\lim_{n\to\infty}S_n=S$ 存在（有限），称级数<strong>收敛</strong>，$S$ 称为级数的和；若极限不存在，称级数<strong>发散</strong>。</div>
<p><strong>条件剖析：</strong>级数的和<strong>定义为部分和数列的极限</strong>，不是「真的把无穷个数加完」。因此判断敛散性 = 判断数列 $\{S_n\}$ 的极限是否存在，第一章的极限工具全部可用。$r_n=S-S_n=u_{n+1}+u_{n+2}+\cdots$ 称为余项，收敛 $\iff r_n\to 0$。</p>
<div class="thm"><strong>定理 9.1（几何级数）</strong> $\sum_{n=0}^{\infty}aq^{n}=a+aq+aq^2+\cdots$（$a\ne 0$）：当 $|q|<1$ 时收敛，和为 $\dfrac{a}{1-q}$；当 $|q|\ge 1$ 时发散。</div>
<p>证明只需算部分和：$q\ne 1$ 时 $S_n=\dfrac{a(1-q^n)}{1-q}$，$|q|<1$ 时 $q^n\to 0$ 得和 $\dfrac{a}{1-q}$；$|q|\ge 1$ 时 $q^n$ 不趋于零（$q=1$ 时 $S_n=na$），发散。<strong>首项除以「1 减公比」</strong>，注意首项从哪一项算起：$\sum_{n=1}^{\infty}\frac{1}{2^n}$ 的首项是 $\frac12$，和为 $\frac{1/2}{1-1/2}=1$。</p>
<div class="thm"><strong>定理 9.2（$p$-级数）</strong> $\sum_{n=1}^{\infty}\dfrac{1}{n^{p}}$：当 $p>1$ 时收敛，当 $p\le 1$ 时发散。特别地 $p=1$ 是<strong>调和级数</strong> $\sum\frac1n$，发散（尽管 $\frac1n\to 0$）。</div>
<p>这两个结论是后面一切比较判别法的「标尺」，必须背熟。$p=2$ 时收敛（和为 $\frac{\pi^2}{6}$，结论了解即可）；$p=\frac12$ 时 $\sum\frac{1}{\sqrt n}$ 发散。调和级数发散的一个直观理由：$\frac13+\frac14>\frac12$，$\frac15+\cdots+\frac18>\frac12$，每翻倍一段就多出至少 $\frac12$，部分和无界。</p>
<div class="thm"><strong>定理 9.3（收敛的必要条件）</strong> 若 $\sum u_n$ 收敛，则 $\lim_{n\to\infty}u_n=0$。</div>
<p>证明：$u_n=S_n-S_{n-1}\to S-S=0$。<strong>逆否命题才是考点</strong>：若 $u_n$ 不趋于 $0$（极限非零或不存在），级数必发散。例如 $\sum\frac{n}{2n+1}$ 的通项 $\to\frac12\ne 0$，立即判发散。</p>
<div class="thm"><strong>定理 9.4（基本性质）</strong> ① <strong>线性</strong>：若 $\sum u_n=S$、$\sum v_n=T$ 均收敛，则 $\sum(cu_n\pm v_n)=cS\pm T$；收敛级数与发散级数逐项相加必发散。② <strong>去掉、增加或改变有限项</strong>不改变级数的敛散性（但收敛时和一般会变）。③ <strong>加括号</strong>：收敛级数任意加括号后仍收敛且和不变；反之不真——$(1-1)+(1-1)+\cdots$ 收敛于 $0$，但去括号后的 $1-1+1-1+\cdots$ 发散（部分和在 $1,0$ 间跳动）。推论：加括号后发散，原级数必发散。</div>
<div class="warn"><strong>易错警示</strong> ① 把必要条件当充分条件：$u_n\to 0$ <strong>推不出</strong>收敛，调和级数是标准反例。② 两个发散级数逐项相加可能收敛：$\sum 1$ 与 $\sum(-1)$ 都发散，逐项相加得 $\sum 0$ 收敛，所以「发散 + 发散 = 发散」是错的。③ 加括号保收敛、去括号不保收敛，方向别记反。④ 用几何级数公式时首项、公比要核对：$\sum_{n=1}^{\infty}\frac{2^n}{3^n}$ 首项是 $\frac23$ 而不是 $1$。</div>
<div class="method"><strong>解题套路</strong> 判断敛散性 / 求和三步：<ol><li>先看通项是否趋于 $0$：不趋于 $0$ 直接判发散（选择填空秒杀）；</li><li>识别结构：几何级数、$p$-级数直接套结论；分式通项试<strong>裂项</strong>（如 $\frac{1}{n(n+1)}=\frac1n-\frac{1}{n+1}$），写出 $S_n$ 相消后取极限；</li><li>能求出 $\lim S_n$ 就同时得到敛散性与和；正项级数的一般审敛法见下一节。</li></ol></div>`,
      examples: [
        { title: "例1 裂项求部分和：判定敛散性并求和",
          problem: String.raw`<p>讨论级数 $\sum_{n=1}^{\infty}\dfrac{1}{n(n+1)}$ 的敛散性；若收敛，求其和。</p>`,
          solution: String.raw`<p>【分析】通项是分式且分母可分解为相邻因子，标准做法是裂项后写部分和，让中间项相消。</p><p>【解】裂项：$\dfrac{1}{n(n+1)}=\dfrac1n-\dfrac{1}{n+1}$。于是</p><p>$$S_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac{1}{n+1}\right)=1-\frac{1}{n+1}.$$</p><p>故 $\lim_{n\to\infty}S_n=1$，级数<strong>收敛</strong>，和为 $1$。</p><p>【点评】「裂项相消」是定义法求和的第一套路。变式 $\frac{1}{n(n+2)}=\frac12\left(\frac1n-\frac{1}{n+2}\right)$ 相消后剩<strong>头两项、尾两项</strong>，别只留一项。注意：仅由通项 $\frac{1}{n(n+1)}\to 0$ 不能断言收敛，必须算 $S_n$ 或用审敛法。</p>` },
        { title: "例2 利用几何级数与线性性质求和",
          problem: String.raw`<p>判定级数 $\sum_{n=1}^{\infty}\dfrac{2^n+3^n}{6^n}$ 的敛散性；若收敛，求其和。</p>`,
          solution: String.raw`<p>【分析】通项拆成两个几何级数之和，分别求和再用线性性质。</p><p>【解】$\dfrac{2^n+3^n}{6^n}=\left(\dfrac13\right)^{n}+\left(\dfrac12\right)^{n}$。两个几何级数公比分别为 $\frac13,\frac12$，绝对值均小于 $1$，都收敛：</p><p>$$\sum_{n=1}^{\infty}\left(\frac13\right)^{n}=\frac{1/3}{1-1/3}=\frac12,\qquad \sum_{n=1}^{\infty}\left(\frac12\right)^{n}=\frac{1/2}{1-1/2}=1.$$</p><p>由线性性质，原级数收敛，和为 $\dfrac12+1=\dfrac32$。</p><p>【点评】① 首项从 $n=1$ 起算，公式「首项 $/(1-q)$」中首项是 $q$ 本身，不是 $1$——这是最常见丢分点。② 拆分的前提是<strong>拆出的两个级数都收敛</strong>；若拆成两个发散级数则不能这样运算。</p>` }
      ],
      exercises: [
        { id: "ch9s1q1", type: "choice", difficulty: 1, tags: ["几何级数"], style: "期末",
          stem: String.raw`<p>级数 $\sum_{n=0}^{\infty}\left(\dfrac23\right)^{n}$ 的和为（　）</p>`,
          options: [ String.raw`$2$`, String.raw`$3$`, String.raw`$\dfrac32$`, String.raw`发散` ],
          answer: 1,
          hint: String.raw`<p>几何级数，首项为 $1$、公比为 $\frac23$，用「首项除以 $1$ 减公比」。</p>`,
          solution: String.raw`<p>【思路】$|q|=\frac23<1$，收敛，和 $=\dfrac{a}{1-q}$。</p><p>【解】首项 $a=1$（$n=0$ 项），$S=\dfrac{1}{1-2/3}=3$。</p><p>【答案】B</p><p>【易错点】把首项当成 $\frac23$ 得 $2$（选项 A）；把公式记成 $\frac{1}{q}$ 之类得 $\frac32$（选项 C）。</p>` },
        { id: "ch9s1q2", type: "fill", difficulty: 1, tags: ["级数收敛"], style: "概念",
          stem: String.raw`<p>若级数 $\sum_{n=1}^{\infty}u_n$ 收敛，则必有 $\lim_{n\to\infty}u_n=$ ______。（填一个数）</p>`,
          answer: ["0"],
          hint: String.raw`<p>$u_n=S_n-S_{n-1}$，两边取极限。</p>`,
          solution: String.raw`<p>【思路】收敛的必要条件。</p><p>【解】设 $S_n\to S$，则 $u_n=S_n-S_{n-1}\to S-S=0$。</p><p>【答案】$0$</p><p>【易错点】反向使用：$u_n\to 0$ 推不出收敛（调和级数 $\sum\frac1n$ 通项趋于 $0$ 却发散）。</p>` },
        { id: "ch9s1q3", type: "choice", difficulty: 2, tags: ["p-级数"], style: "概念",
          stem: String.raw`<p>$p$-级数 $\sum_{n=1}^{\infty}\dfrac{1}{n^{p}}$ 收敛的充要条件是（　）</p>`,
          options: [ String.raw`$p>0$`, String.raw`$p\ge 1$`, String.raw`$p>1$`, String.raw`$p<1$` ],
          answer: 2,
          hint: String.raw`<p>分界点是 $p=1$（调和级数），想清楚分界点本身归哪边。</p>`,
          solution: String.raw`<p>【思路】背结论：$p>1$ 收敛，$p\le 1$ 发散。</p><p>【解】$p=1$ 时为调和级数，发散，故分界点归入发散一侧，收敛当且仅当 $p>1$。</p><p>【答案】C</p><p>【易错点】误以为 $p=1$ 收敛（选项 B）；或以为只要通项趋于零（$p>0$）就收敛（选项 A）。</p>` },
        { id: "ch9s1q4", type: "numeric", difficulty: 2, tags: ["裂项求和"], style: "期末",
          stem: String.raw`<p>求级数 $\sum_{n=1}^{\infty}\dfrac{1}{n(n+2)}$ 的和。（结果用小数作答）</p>`,
          answer: 0.75,
          hint: String.raw`<p>裂项 $\frac{1}{n(n+2)}=\frac12\left(\frac1n-\frac{1}{n+2}\right)$，相消后头部剩两项。</p>`,
          solution: String.raw`<p>【思路】裂项相消求 $S_n$ 再取极限。</p><p>【解】$S_n=\dfrac12\left[\left(1-\dfrac13\right)+\left(\dfrac12-\dfrac14\right)+\cdots+\left(\dfrac1n-\dfrac{1}{n+2}\right)\right]=\dfrac12\left(1+\dfrac12-\dfrac{1}{n+1}-\dfrac{1}{n+2}\right)$。</p><p>令 $n\to\infty$：$S=\dfrac12\cdot\dfrac32=\dfrac34=0.75$。</p><p>【答案】$0.75$</p><p>【易错点】间隔为 $2$ 的裂项头部剩 $1+\frac12$ 两项，漏掉 $\frac12$ 会错得 $0.5$；系数 $\frac12$ 也常漏。</p>` },
        { id: "ch9s1q5", type: "choice", difficulty: 3, tags: ["级数收敛"], style: "期末",
          stem: String.raw`<p>级数 $\sum_{n=1}^{\infty}\left(\sqrt{n+1}-\sqrt{n}\right)$（　）</p>`,
          options: [ String.raw`收敛，和为 $1$`, String.raw`收敛，和为 $0$`, String.raw`发散，因为通项不趋于 $0$`, String.raw`通项趋于 $0$，但部分和无界，故发散` ],
          answer: 3,
          hint: String.raw`<p>先算部分和（相消），再单独验证通项极限：有理化 $\sqrt{n+1}-\sqrt n=\frac{1}{\sqrt{n+1}+\sqrt n}$。</p>`,
          solution: String.raw`<p>【思路】部分和相消：$S_n=\sqrt{n+1}-1$。</p><p>【解】$S_n=(\sqrt2-1)+(\sqrt3-\sqrt2)+\cdots+(\sqrt{n+1}-\sqrt n)=\sqrt{n+1}-1\to+\infty$，发散。而通项 $\sqrt{n+1}-\sqrt n=\dfrac{1}{\sqrt{n+1}+\sqrt n}\to 0$。</p><p>【答案】D</p><p>【易错点】看到「相邻项相消」就以为收敛（选项 A/B）；本题正是「通项趋于 $0$ 仍发散」的实例，说明必要条件不充分。</p>` },
        { id: "ch9s1q6", type: "numeric", difficulty: 3, tags: ["部分和"], style: "期末",
          stem: String.raw`<p>已知级数 $\sum_{n=1}^{\infty}u_n$ 的部分和为 $S_n=\dfrac{3n+1}{n+2}$，求该级数的和。（结果用数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>级数的和就是 $\lim_{n\to\infty}S_n$，不需要先求 $u_n$。</p>`,
          solution: String.raw`<p>【思路】按定义，和 $S=\lim S_n$。</p><p>【解】$\lim_{n\to\infty}\dfrac{3n+1}{n+2}=\lim_{n\to\infty}\dfrac{3+1/n}{1+2/n}=3$，故级数收敛且和为 $3$。</p><p>【答案】$3$</p><p>【易错点】误把 $u_n=S_n-S_{n-1}$ 的极限（为 $0$）当作级数的和；或去算 $u_1=S_1=\frac43$ 当作和。</p>` },
        { id: "ch9s1q7", type: "choice", difficulty: 4, tags: ["级数收敛", "p-级数"], style: "考研",
          stem: String.raw`<p>下列级数中收敛的是（　）</p>`,
          options: [ String.raw`$\sum_{n=1}^{\infty}\dfrac{1}{\sqrt{n}}$`, String.raw`$\sum_{n=1}^{\infty}\dfrac{n}{2n+1}$`, String.raw`$\sum_{n=1}^{\infty}\dfrac{1}{n^{1.01}}$`, String.raw`$\sum_{n=1}^{\infty}\left(1+\dfrac1n\right)^{n}$` ],
          answer: 2,
          hint: String.raw`<p>先用必要条件排除通项不趋于零的，再用 $p$-级数结论。</p>`,
          solution: String.raw`<p>【思路】逐个检查：A 是 $p=\frac12$ 的 $p$-级数；B、D 看通项极限；C 是 $p=1.01$。</p><p>【解】A：$p=\frac12\le 1$，发散。B：$\frac{n}{2n+1}\to\frac12\ne 0$，发散。D：$\left(1+\frac1n\right)^{n}\to\mathrm{e}\ne 0$，发散。C：$p=1.01>1$，收敛。</p><p>【答案】C</p><p>【易错点】以为 $p$ 只要大于 $1$ 一点点也「差不多是调和级数」而误判发散——$p>1$ 无论多接近 $1$ 都收敛；D 的通项极限是重要极限 $\mathrm{e}$，不是 $1$ 也不是 $0$。</p>` },
        { id: "ch9s1q8", type: "numeric", difficulty: 4, tags: ["裂项求和"], style: "考研",
          stem: String.raw`<p>求级数 $\sum_{n=1}^{\infty}\dfrac{1}{n(n+1)(n+2)}$ 的和。（结果用小数作答）</p>`,
          answer: 0.25,
          hint: String.raw`<p>把 $\frac{1}{n(n+1)(n+2)}$ 写成 $\frac12\left[\frac{1}{n(n+1)}-\frac{1}{(n+1)(n+2)}\right]$，对「块」裂项相消。</p>`,
          solution: String.raw`<p>【思路】三因子分式先降为相邻「双因子块」之差，再相消。</p><p>【解】验证裂项：$\dfrac12\left[\dfrac{1}{n(n+1)}-\dfrac{1}{(n+1)(n+2)}\right]=\dfrac12\cdot\dfrac{(n+2)-n}{n(n+1)(n+2)}=\dfrac{1}{n(n+1)(n+2)}$。于是</p><p>$$S_n=\frac12\left[\frac{1}{1\cdot 2}-\frac{1}{(n+1)(n+2)}\right]\to\frac12\cdot\frac12=\frac14.$$</p><p>【答案】$0.25$</p><p>【易错点】漏系数 $\frac12$ 得 $0.5$；或把首块 $\frac{1}{1\cdot2}$ 误写成 $1$ 得 $0.5$。相消后只剩首块与尾块，务必写清楚。</p>` }
      ]
    },
    {
      id: "ch9s2",
      title: "正项级数与交错级数审敛法",
      minutes: 45,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 正项级数的部分和只增不减，像一个只往上爬的楼梯：要么爬到某个「天花板」下停住（收敛），要么冲破一切高度（发散）。所以正项级数<strong>收敛 $\iff$ 部分和有界</strong>。审敛法的本质就是找一个已知敛散性的「参照级数」来比：比收敛的小则收敛，比发散的大则发散。最常用的参照物就是上一节的几何级数与 $p$-级数。</div>
<div class="thm"><strong>定理 9.5（比较判别法）</strong> 设正项级数 $\sum u_n,\sum v_n$ 满足从某项起 $0\le u_n\le v_n$，则：$\sum v_n$ 收敛 $\Rightarrow\sum u_n$ 收敛；$\sum u_n$ 发散 $\Rightarrow\sum v_n$ 发散。</div>
<div class="thm"><strong>定理 9.6（比较判别法的极限形式）</strong> 设 $u_n\ge 0,v_n>0$，$\lim_{n\to\infty}\dfrac{u_n}{v_n}=l$。① 若 $0<l<+\infty$，两级数<strong>同敛散</strong>；② 若 $l=0$ 且 $\sum v_n$ 收敛，则 $\sum u_n$ 收敛；③ 若 $l=+\infty$ 且 $\sum v_n$ 发散，则 $\sum u_n$ 发散。</div>
<p><strong>用法：</strong>把通项做等价无穷小替换，找「量级」。如 $u_n=\sin\frac1n\sim\frac1n$，与调和级数比，$l=1$，故发散；$u_n=1-\cos\frac1n\sim\frac{1}{2n^2}$，与 $\sum\frac{1}{n^2}$ 比，收敛。<strong>分式看分子分母的最高次幂之差</strong>：$\frac{n+1}{n^3+2}$ 量级为 $\frac{1}{n^2}$，收敛。</p>
<div class="thm"><strong>定理 9.7（比值判别法，达朗贝尔）</strong> 设正项级数 $\sum u_n$ 满足 $\lim_{n\to\infty}\dfrac{u_{n+1}}{u_n}=\rho$，则 $\rho<1$ 时收敛；$\rho>1$（含 $+\infty$）时发散；$\rho=1$ 时<strong>失效</strong>。</div>
<div class="thm"><strong>定理 9.8（根值判别法，柯西）</strong> 设正项级数 $\sum u_n$ 满足 $\lim_{n\to\infty}\sqrt[n]{u_n}=\rho$，结论与比值判别法完全相同（$\rho=1$ 失效）。</div>
<p><strong>选择信号：</strong>通项含 $n!$、$a^n$、$n^n$ 用<strong>比值</strong>（相邻项相除大量约掉）；通项整体是 $(\cdots)^n$ 形状用<strong>根值</strong>。两者失效的典型是 $p$-级数：$\frac{u_{n+1}}{u_n}=\left(\frac{n}{n+1}\right)^p\to 1$，所以<strong>幂函数型通项别用比值/根值，用比较法</strong>。</p>
<div class="thm"><strong>定理 9.9（积分判别法，简介）</strong> 设 $f(x)$ 在 $[1,+\infty)$ 上非负、连续、单调递减，$u_n=f(n)$，则 $\sum_{n=1}^{\infty}u_n$ 与反常积分 $\int_1^{+\infty}f(x)\,\mathrm{d}x$ 同敛散。</div>
<p>几何直观：级数是宽为 $1$ 的矩形面积之和，积分是曲边梯形面积，单调性保证两者互相夹住。典型应用：$\sum_{n=2}^{\infty}\frac{1}{n\ln n}$，因 $\int_2^{+\infty}\frac{\mathrm{d}x}{x\ln x}=\ln\ln x\Big|_2^{+\infty}=+\infty$ 而发散；$p$-级数结论也由此而来。</p>
<div class="thm"><strong>定理 9.10（莱布尼茨判别法）</strong> 若交错级数 $\sum_{n=1}^{\infty}(-1)^{n-1}u_n$（$u_n>0$）满足：① $u_n\ge u_{n+1}$（单调递减）；② $\lim u_n=0$，则级数收敛，且和 $S\le u_1$，余项 $|r_n|\le u_{n+1}$。</div>
<div class="def"><strong>定义 9.2（绝对收敛与条件收敛）</strong> 若 $\sum|u_n|$ 收敛，称 $\sum u_n$ <strong>绝对收敛</strong>；若 $\sum u_n$ 收敛但 $\sum|u_n|$ 发散，称<strong>条件收敛</strong>。<strong>定理：</strong>绝对收敛 $\Rightarrow$ 收敛（反之不真）。</div>
<p>典型例子：$\sum\frac{(-1)^{n-1}}{n}$ 条件收敛（莱布尼茨收敛，取绝对值后是调和级数）；$\sum\frac{(-1)^{n-1}}{n^2}$ 绝对收敛。绝对收敛的级数可任意重排而不改变和，条件收敛的级数重排后和可能改变——这就是「条件」二字的分量。</p>
<div class="warn"><strong>易错警示</strong> ① $\rho=1$ 时比值/根值法<strong>什么都推不出</strong>，必须换方法，不能写「收敛」。② 莱布尼茨的<strong>单调性条件不可省</strong>：只验证 $u_n\to 0$ 不够。③ 交错级数通项不趋于 $0$ 时直接发散（必要条件对任意级数成立），别硬套莱布尼茨。④ 「$\sum u_n$ 收敛 $\Rightarrow\sum u_n^2$ 收敛」对<strong>正项</strong>级数成立，对一般级数不成立（反例 $u_n=\frac{(-1)^n}{\sqrt n}$）。⑤ 比值法 $\rho>1$ 时通项其实不趋于零，发散是「彻底的」。</div>
<div class="method"><strong>解题套路（审敛法选择流程，应试核心）</strong><ol><li><strong>先看通项极限</strong>：$u_n\not\to 0\Rightarrow$ 发散，结束；</li><li><strong>正项级数</strong>：含 $n!,a^n\Rightarrow$ 比值法；整体 $n$ 次方 $\Rightarrow$ 根值法；幂函数量级（分式、$\sin\frac1n$ 等）$\Rightarrow$ 与 $p$-级数作<strong>极限比较</strong>；含 $\ln n$ 且易积分 $\Rightarrow$ 积分判别法；</li><li><strong>交错级数</strong>：先取绝对值判 $\sum|u_n|$——收敛则答「绝对收敛」；发散再验莱布尼茨两条件——满足则答「条件收敛」，不满足且通项不趋于零则发散；</li><li>抽象级数用性质与反例（$\frac1n$、$\frac{(-1)^n}{\sqrt n}$、$\frac{1}{n^2}$ 是三大反例库）。</li></ol></div>`,
      examples: [
        { title: "例1 比值判别法：通项含指数与幂",
          problem: String.raw`<p>判定级数 $\sum_{n=1}^{\infty}\dfrac{n^2}{2^n}$ 的敛散性。</p>`,
          solution: String.raw`<p>【分析】通项含 $2^n$，相邻项相除可约掉指数，首选比值判别法。</p><p>【解】$u_n=\dfrac{n^2}{2^n}>0$，</p><p>$$\rho=\lim_{n\to\infty}\frac{u_{n+1}}{u_n}=\lim_{n\to\infty}\frac{(n+1)^2}{2^{n+1}}\cdot\frac{2^n}{n^2}=\lim_{n\to\infty}\frac12\left(\frac{n+1}{n}\right)^2=\frac12<1.$$</p><p>由比值判别法，级数<strong>收敛</strong>。</p><p>【点评】① 「指数增长压倒幂增长」：$\frac{n^k}{a^n}$（$a>1$）对任意 $k$ 都收敛，比值极限恒为 $\frac1a$。② 写比值时是 $u_{n+1}$ 除以 $u_n$，顺序颠倒会把 $\frac12$ 算成 $2$ 而误判发散——这是本题最常见错误。</p>` },
        { title: "例2 交错级数：条件收敛的完整论证",
          problem: String.raw`<p>判定级数 $\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{\sqrt{n}}$ 是绝对收敛、条件收敛还是发散。</p>`,
          solution: String.raw`<p>【分析】交错级数标准两步：先取绝对值判正项级数，再用莱布尼茨。</p><p>【解】第一步：$\sum\left|\dfrac{(-1)^{n-1}}{\sqrt n}\right|=\sum\dfrac{1}{n^{1/2}}$ 是 $p=\frac12\le 1$ 的 $p$-级数，<strong>发散</strong>，故不绝对收敛。</p><p>第二步：令 $u_n=\dfrac{1}{\sqrt n}$，则 ① $u_n=\dfrac{1}{\sqrt n}>\dfrac{1}{\sqrt{n+1}}=u_{n+1}$，单调递减；② $u_n\to 0$。由莱布尼茨判别法，原级数<strong>收敛</strong>。</p><p>综上，原级数<strong>条件收敛</strong>。</p><p>【点评】答题必须两步都写：只写莱布尼茨收敛不能得「条件收敛」的结论，还必须说明取绝对值后发散。对照：$\sum\frac{(-1)^{n-1}}{n^{2}}$ 取绝对值后 $p=2>1$ 收敛，应答「绝对收敛」，此时无需莱布尼茨。</p>` }
      ],
      exercises: [
        { id: "ch9s2q1", type: "choice", difficulty: 1, tags: ["比值判别法"], style: "期末",
          stem: String.raw`<p>用比值判别法判定级数 $\sum_{n=1}^{\infty}\dfrac{1}{n!}$ 的敛散性，结论是（　）</p>`,
          options: [ String.raw`收敛`, String.raw`发散`, String.raw`$\rho=1$，判别法失效`, String.raw`条件收敛` ],
          answer: 0,
          hint: String.raw`<p>算 $\frac{u_{n+1}}{u_n}=\frac{n!}{(n+1)!}$，约掉阶乘。</p>`,
          solution: String.raw`<p>【思路】含 $n!$ 用比值法。</p><p>【解】$\rho=\lim_{n\to\infty}\dfrac{1/(n+1)!}{1/n!}=\lim_{n\to\infty}\dfrac{1}{n+1}=0<1$，收敛。</p><p>【答案】A</p><p>【易错点】正项级数不可能「条件收敛」（选项 D 概念错误）；阶乘约分 $(n+1)!=(n+1)\cdot n!$ 要熟。</p>` },
        { id: "ch9s2q2", type: "choice", difficulty: 2, tags: ["比较判别法"], style: "期末",
          stem: String.raw`<p>级数 $\sum_{n=1}^{\infty}\sin\dfrac1n$ 的敛散性为（　）</p>`,
          options: [ String.raw`收敛`, String.raw`发散`, String.raw`条件收敛`, String.raw`无法判定` ],
          answer: 1,
          hint: String.raw`<p>$n\to\infty$ 时 $\sin\frac1n\sim\frac1n$，与调和级数作极限比较。</p>`,
          solution: String.raw`<p>【思路】$n\ge 1$ 时 $0<\frac1n\le 1<\pi$，故 $\sin\frac1n>0$，是正项级数，用极限比较法。</p><p>【解】$\lim_{n\to\infty}\dfrac{\sin(1/n)}{1/n}=1\in(0,+\infty)$，而 $\sum\frac1n$ 发散，故原级数发散。</p><p>【答案】B</p><p>【易错点】看到通项 $\sin\frac1n\to 0$ 就以为收敛；正项级数没有「条件收敛」一说（选项 C）。</p>` },
        { id: "ch9s2q3", type: "numeric", difficulty: 2, tags: ["比值判别法"], style: "期末",
          stem: String.raw`<p>对级数 $\sum_{n=1}^{\infty}\dfrac{n}{2^n}$ 使用比值判别法，求极限 $\rho=\lim_{n\to\infty}\dfrac{u_{n+1}}{u_n}$。（结果用小数作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>写出 $u_{n+1}=\frac{n+1}{2^{n+1}}$，与 $u_n$ 相除后约掉 $2^n$。</p>`,
          solution: String.raw`<p>【思路】按定义算相邻项之比。</p><p>【解】$\dfrac{u_{n+1}}{u_n}=\dfrac{n+1}{2^{n+1}}\cdot\dfrac{2^n}{n}=\dfrac12\cdot\dfrac{n+1}{n}\to\dfrac12$。故 $\rho=0.5$（顺带 $\rho<1$，级数收敛）。</p><p>【答案】$0.5$</p><p>【易错点】比值方向写反得 $2$；漏掉 $\frac{n+1}{n}\to 1$ 的说明不影响数值，但极限过程要写。</p>` },
        { id: "ch9s2q4", type: "choice", difficulty: 3, tags: ["根值判别法"], style: "期末",
          stem: String.raw`<p>级数 $\sum_{n=1}^{\infty}\left(\dfrac{n}{2n+1}\right)^{n}$ 的敛散性为（　）</p>`,
          options: [ String.raw`发散`, String.raw`收敛`, String.raw`$\rho=1$，根值法失效`, String.raw`通项不趋于 $0$` ],
          answer: 1,
          hint: String.raw`<p>通项整体是 $n$ 次方，开 $n$ 次方根后极限一目了然。</p>`,
          solution: String.raw`<p>【思路】$(\cdots)^n$ 形状首选根值法。</p><p>【解】$\rho=\lim_{n\to\infty}\sqrt[n]{u_n}=\lim_{n\to\infty}\dfrac{n}{2n+1}=\dfrac12<1$，由根值判别法级数收敛。</p><p>【答案】B</p><p>【易错点】把 $\frac{n}{2n+1}$ 的极限算成 $1$（只看分子分母都有 $n$）；或用比值法陷入复杂计算。</p>` },
        { id: "ch9s2q5", type: "choice", difficulty: 3, tags: ["交错级数", "条件收敛"], style: "期末",
          stem: String.raw`<p>级数 $\sum_{n=1}^{\infty}\dfrac{(-1)^{n}}{n}$（　）</p>`,
          options: [ String.raw`条件收敛`, String.raw`绝对收敛`, String.raw`发散`, String.raw`敛散性无法判定` ],
          answer: 0,
          hint: String.raw`<p>两步：取绝对值后是什么级数？原级数是否满足莱布尼茨条件？</p>`,
          solution: String.raw`<p>【思路】先判绝对收敛性，再判自身收敛性。</p><p>【解】取绝对值得调和级数 $\sum\frac1n$，发散，故不绝对收敛。原级数中 $u_n=\frac1n$ 单调递减趋于 $0$，由莱布尼茨判别法收敛。故<strong>条件收敛</strong>。</p><p>【答案】A</p><p>【易错点】只验莱布尼茨就答「绝对收敛」；或看到绝对值级数发散就答「发散」——绝对值发散不能推出原级数发散。</p>` },
        { id: "ch9s2q6", type: "choice", difficulty: 3, tags: ["交错级数", "级数收敛"], style: "期末",
          stem: String.raw`<p>级数 $\sum_{n=1}^{\infty}(-1)^{n}\dfrac{n}{n+1}$（　）</p>`,
          options: [ String.raw`绝对收敛`, String.raw`条件收敛`, String.raw`发散`, String.raw`收敛且和为 $0$` ],
          answer: 2,
          hint: String.raw`<p>先查必要条件：通项 $(-1)^n\frac{n}{n+1}$ 趋于 $0$ 吗？</p>`,
          solution: String.raw`<p>【思路】任何级数收敛都要求通项趋于 $0$，先做这一步。</p><p>【解】$\left|(-1)^n\dfrac{n}{n+1}\right|=\dfrac{n}{n+1}\to 1\ne 0$，通项在 $\pm 1$ 附近振荡，不趋于 $0$，级数发散。</p><p>【答案】C</p><p>【易错点】看到「交错」就套莱布尼茨——莱布尼茨要求 $u_n\to 0$，本题不满足；必要条件对一切级数（不只正项）成立。</p>` },
        { id: "ch9s2q7", type: "choice", difficulty: 4, tags: ["条件收敛", "比较判别法"], style: "考研",
          stem: String.raw`<p>级数 $\sum_{n=1}^{\infty}(-1)^{n}\left(1-\cos\dfrac1n\right)$（　）</p>`,
          options: [ String.raw`发散`, String.raw`条件收敛`, String.raw`绝对收敛`, String.raw`敛散性无法判定` ],
          answer: 2,
          hint: String.raw`<p>取绝对值后用等价无穷小 $1-\cos t\sim\frac{t^2}{2}$ 估量级。</p>`,
          solution: String.raw`<p>【思路】交错级数先判绝对收敛性。</p><p>【解】$|u_n|=1-\cos\dfrac1n\sim\dfrac{1}{2n^2}$（$n\to\infty$），与收敛的 $p$-级数 $\sum\frac{1}{n^2}$（$p=2>1$）作极限比较：$\lim\dfrac{1-\cos(1/n)}{1/n^2}=\dfrac12\in(0,+\infty)$，故 $\sum|u_n|$ 收敛，原级数<strong>绝对收敛</strong>。</p><p>【答案】C</p><p>【易错点】把 $1-\cos\frac1n$ 的量级记成 $\frac1n$（那是 $\sin\frac1n$ 的量级）而误判条件收敛；绝对收敛时无需再用莱布尼茨。</p>` },
        { id: "ch9s2q8", type: "choice", difficulty: 4, tags: ["积分判别法"], style: "考研",
          stem: String.raw`<p>用积分判别法判定级数 $\sum_{n=2}^{\infty}\dfrac{1}{n\ln n}$ 的敛散性，结论是（　）</p>`,
          options: [ String.raw`收敛`, String.raw`发散`, String.raw`条件收敛`, String.raw`$f(x)=\frac{1}{x\ln x}$ 不单调，积分法不适用` ],
          answer: 1,
          hint: String.raw`<p>算 $\int_2^{+\infty}\frac{\mathrm{d}x}{x\ln x}$，凑微分 $\frac{\mathrm{d}x}{x}=\mathrm{d}(\ln x)$。</p>`,
          solution: String.raw`<p>【思路】$f(x)=\frac{1}{x\ln x}$ 在 $[2,+\infty)$ 非负、连续、单调递减，满足积分判别法条件。</p><p>【解】$\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x\ln x}=\int_2^{+\infty}\frac{\mathrm{d}(\ln x)}{\ln x}=\ln\ln x\Big|_2^{+\infty}=+\infty$，反常积分发散，故级数发散。</p><p>【答案】B</p><p>【易错点】以为「分母比 $n$ 大就收敛」——$\frac{1}{n\ln n}<\frac1n$ 只说明比发散级数小，推不出收敛；对照 $\sum\frac{1}{n(\ln n)^2}$ 则收敛（积分得 $-\frac{1}{\ln x}$ 有界），$\ln$ 的幂次是分界。</p>` }
      ]
    },
    {
      id: "ch9s3",
      title: "幂级数",
      minutes: 45,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 把常数项级数的每一项装上「变量开关」$x^n$，就得到幂级数 $\sum a_n x^n$——一个「无穷次多项式」。$x$ 取不同值，开关的开合程度不同：$x$ 小时 $x^n$ 衰减快，级数收敛；$x$ 大时压不住系数，级数发散。神奇的是，收敛与发散的分界<strong>恰好是一个以原点为中心的对称区间</strong>，边界到中心的距离叫收敛半径。几何级数 $\sum x^n=\frac{1}{1-x}$（$|x|<1$）就是最简单的样板：一个函数被「拆」成了无穷多项式。</div>
<div class="def"><strong>定义 9.3（幂级数）</strong> 形如 $\sum_{n=0}^{\infty}a_n(x-x_0)^n$ 的级数称为幂级数，$a_n$ 为系数，$x_0$ 为中心。$x_0=0$ 时即 $\sum_{n=0}^{\infty}a_n x^n$。对每个固定的 $x$，它是一个常数项级数，可能收敛也可能发散。</div>
<div class="thm"><strong>定理 9.11（阿贝尔定理）</strong> 若 $\sum a_n x^n$ 在 $x=x_1\ne 0$ 处收敛，则对一切 $|x|<|x_1|$ 绝对收敛；若在 $x=x_2$ 处发散，则对一切 $|x|>|x_2|$ 发散。</div>
<p>直观：收敛点「向内传染」，发散点「向外传染」。于是必存在 $R\in[0,+\infty]$（<strong>收敛半径</strong>）：$|x|<R$ 绝对收敛，$|x|>R$ 发散，$|x|=R$ 的两个端点<strong>敛散性不定，必须单独代入判别</strong>。收敛的全部 $x$ 构成<strong>收敛域</strong>，是 $(-R,R)$ 加上可能有的端点。</p>
<div class="thm"><strong>定理 9.12（收敛半径求法）</strong> 若 $\lim_{n\to\infty}\left|\dfrac{a_{n+1}}{a_n}\right|=\lambda$（或 $\lim\sqrt[n]{|a_n|}=\lambda$），则 $R=\dfrac1\lambda$（$\lambda=0$ 时 $R=+\infty$，$\lambda=+\infty$ 时 $R=0$）。</div>
<p><strong>实操：</strong>不必背公式，直接对通项用比值法：$\lim\left|\dfrac{u_{n+1}}{u_n}\right|=\lambda|x|<1$ 解出 $|x|<\frac1\lambda$。<strong>缺项级数</strong>（如只有偶次幂 $\sum\frac{x^{2n}}{n}$）不能套系数比公式，要么整体用比值法，要么令 $t=x^2$ 换元。<strong>端点讨论</strong>：把 $x=\pm R$ 代入得常数项级数，用上一节审敛法（常出现 $p$-级数与交错级数）。一般幂级数 $\sum a_n(x-x_0)^n$ 的收敛区间以 $x_0$ 为中心：$|x-x_0|<R$。</p>
<div class="thm"><strong>定理 9.13（逐项求导与逐项积分）</strong> 设 $\sum a_n x^n$ 的收敛半径为 $R$，和函数为 $S(x)$，则在 $(-R,R)$ 内 $S(x)$ 连续、可导，且<br>
逐项求导：$S'(x)=\sum_{n=1}^{\infty}na_n x^{n-1}$；逐项积分：$\int_0^x S(t)\,\mathrm{d}t=\sum_{n=0}^{\infty}\dfrac{a_n}{n+1}x^{n+1}$。<br>
两个新级数的收敛半径<strong>仍是 $R$</strong>，但<strong>端点敛散性可能改变</strong>（积分可能「救活」端点，求导可能「杀死」端点）。</div>
<p><strong>和函数求法（核心技巧）：</strong>一切从几何级数 $\sum_{n=0}^{\infty}x^n=\dfrac{1}{1-x}$（$|x|<1$）出发。系数含 $n$（如 $\sum nx^n$）→ <strong>先求导后处理</strong>：把 $n$ 看作求导产生的因子；系数含 $\frac1n$（如 $\sum\frac{x^n}{n}$）→ <strong>先积分后求导</strong>：先逐项积分消去分母，求出和后再求导还原。口诀：<strong>「系数在分子先求导，系数在分母先积分」</strong>，最终都要「做逆运算还原」。</p>
<div class="warn"><strong>易错警示</strong> ① 收敛半径 $R$ 与收敛域是两回事：求收敛域<strong>必须讨论端点</strong>，漏讨论是期末最常见扣分。② 缺项级数直接套 $R=\lim|a_n/a_{n+1}|$ 会出错（系数序列里夹着 $0$）。③ 逐项求导/积分后<strong>半径不变、端点要重查</strong>：$\sum x^n$ 收敛域 $(-1,1)$，积分后 $\sum\frac{x^{n+1}}{n+1}$ 在 $x=-1$ 收敛。④ 求和函数时运算只在<strong>开区间</strong> $(-R,R)$ 内合法，端点处的和要用连续性（阿贝尔定理的推论）另行说明。⑤ 求导后下标从 $n=1$ 起（常数项导数为 $0$），别把 $n=0$ 项写出 $0\cdot x^{-1}$。</div>
<div class="method"><strong>解题套路</strong><ol><li><strong>求收敛域</strong>：比值法解 $\lambda|x|<1$ 得 $R$ → 分别代入 $x=\pm R$ 判常数项级数 → 写出区间（中心非零时平移）；</li><li><strong>求和函数</strong>：识别系数结构，含 $n$ 先逐项求导、含 $\frac1n$ 先逐项积分，化到几何级数求和，再做逆运算还原，注明 $|x|<R$；</li><li><strong>求数项级数的和</strong>：先求含 $x$ 的和函数 $S(x)$，再代入具体的 $x$ 值（该值必须在收敛域内）。</li></ol></div>`,
      examples: [
        { title: "例1 求收敛半径与收敛域（端点讨论）",
          problem: String.raw`<p>求幂级数 $\sum_{n=1}^{\infty}\dfrac{x^{n}}{n}$ 的收敛半径与收敛域。</p>`,
          solution: String.raw`<p>【分析】标准三步：比值法定半径，两端点分别代入判别。</p><p>【解】$a_n=\dfrac1n$，$\lambda=\lim_{n\to\infty}\left|\dfrac{a_{n+1}}{a_n}\right|=\lim_{n\to\infty}\dfrac{n}{n+1}=1$，故 $R=1$。</p><p>端点 $x=1$：级数为 $\sum\dfrac1n$，调和级数，<strong>发散</strong>；</p><p>端点 $x=-1$：级数为 $\sum\dfrac{(-1)^n}{n}$，由莱布尼茨判别法<strong>收敛</strong>（条件收敛）。</p><p>故收敛域为 $[-1,1)$。</p><p>【点评】两个端点一个收敛一个发散是常态，必须<strong>逐点</strong>讨论，不能想当然对称。对照记忆：$\sum\frac{x^n}{n}$ 收敛域 $[-1,1)$；$\sum\frac{x^n}{n^2}$ 两端都绝对收敛，收敛域 $[-1,1]$；$\sum x^n$ 两端都发散，收敛域 $(-1,1)$。</p>` },
        { title: "例2 求和函数：先求导化归几何级数",
          problem: String.raw`<p>求幂级数 $\sum_{n=1}^{\infty}nx^{n}$ 的和函数 $S(x)$，并指出定义区间。</p>`,
          solution: String.raw`<p>【分析】系数 $n$ 在分子，是「求导产生」的因子：先提出 $x$，把 $\sum nx^{n-1}$ 认作某个几何级数的导数。</p><p>【解】收敛半径：$\lambda=\lim\frac{n+1}{n}=1$，$R=1$（端点 $x=\pm1$ 通项不趋于零，发散）。在 $|x|<1$ 内，由 $\sum_{n=0}^{\infty}x^n=\dfrac{1}{1-x}$ 逐项求导：</p><p>$$\sum_{n=1}^{\infty}nx^{n-1}=\left(\frac{1}{1-x}\right)'=\frac{1}{(1-x)^2}.$$</p><p>两边乘 $x$：$S(x)=\sum_{n=1}^{\infty}nx^{n}=\dfrac{x}{(1-x)^2}$，$x\in(-1,1)$。</p><p>【点评】① 「提出 $x$ 凑导数形状」是关键一步：$nx^n=x\cdot nx^{n-1}$。② 应用：取 $x=\frac12$ 得 $\sum\frac{n}{2^n}=\frac{1/2}{(1/2)^2}=2$——数项级数求和的标准套路是「先求和函数再代值」。③ 若系数是 $\frac1n$，则反过来先逐项积分，见习题。</p>` }
      ],
      exercises: [
        { id: "ch9s3q1", type: "numeric", difficulty: 1, tags: ["收敛半径"], style: "期末",
          stem: String.raw`<p>求幂级数 $\sum_{n=0}^{\infty}\dfrac{x^{n}}{2^{n}}$ 的收敛半径 $R$。（结果用数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>这就是公比为 $\frac x2$ 的几何级数，收敛条件 $\left|\frac x2\right|<1$。</p>`,
          solution: String.raw`<p>【思路】几何级数按公比绝对值小于 $1$ 收敛。</p><p>【解】$\left|\dfrac x2\right|<1\iff|x|<2$，故 $R=2$。</p><p>【答案】$2$</p><p>【易错点】把 $R$ 写成 $\frac12$——$R$ 是 $x$ 的范围半径，不是公比系数。</p>` },
        { id: "ch9s3q2", type: "numeric", difficulty: 2, tags: ["收敛半径"], style: "期末",
          stem: String.raw`<p>求幂级数 $\sum_{n=1}^{\infty}\dfrac{x^{n}}{n\cdot 3^{n}}$ 的收敛半径 $R$。（结果用数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>系数 $a_n=\frac{1}{n\cdot 3^n}$，算 $\lim|a_n/a_{n+1}|$，多项式因子之比的极限是 $1$。</p>`,
          solution: String.raw`<p>【思路】比值法求半径。</p><p>【解】$R=\lim_{n\to\infty}\left|\dfrac{a_n}{a_{n+1}}\right|=\lim_{n\to\infty}\dfrac{(n+1)3^{n+1}}{n\cdot 3^n}=3\lim_{n\to\infty}\dfrac{n+1}{n}=3$。</p><p>【答案】$3$</p><p>【易错点】把 $n$ 也算进半径（$n$ 的幂次因子极限为 $1$，不影响 $R$）；指数底 $3$ 才决定半径。</p>` },
        { id: "ch9s3q3", type: "choice", difficulty: 3, tags: ["收敛域"], style: "期末",
          stem: String.raw`<p>幂级数 $\sum_{n=1}^{\infty}\dfrac{(-1)^{n}x^{n}}{n}$ 的收敛域是（　）</p>`,
          options: [ String.raw`$(-1,1)$`, String.raw`$[-1,1)$`, String.raw`$(-1,1]$`, String.raw`$[-1,1]$` ],
          answer: 2,
          hint: String.raw`<p>$R=1$；分别代入 $x=1$ 与 $x=-1$，注意 $(-1)^n$ 与 $x^n$ 的符号会叠加。</p>`,
          solution: String.raw`<p>【思路】先定 $R=1$，再逐点讨论端点。</p><p>【解】$x=1$：$\sum\dfrac{(-1)^n}{n}$，莱布尼茨收敛；$x=-1$：$\sum\dfrac{(-1)^n(-1)^n}{n}=\sum\dfrac1n$，发散。收敛域 $(-1,1]$。</p><p>【答案】C</p><p>【易错点】忽略 $(-1)^n$ 与端点符号的叠加，照搬 $\sum\frac{x^n}{n}$ 的 $[-1,1)$（选项 B）——系数带符号时端点结论正好对调。</p>` },
        { id: "ch9s3q4", type: "numeric", difficulty: 3, tags: ["收敛半径"], style: "期末",
          stem: String.raw`<p>求幂级数 $\sum_{n=1}^{\infty}\dfrac{(2x)^{n}}{n}$ 的收敛半径 $R$。（结果用小数作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>令 $t=2x$，先对 $t$ 求收敛范围，再换回 $x$。</p>`,
          solution: String.raw`<p>【思路】换元或直接对通项用比值法。</p><p>【解】$\sum\dfrac{t^n}{n}$ 的收敛半径为 $1$（$t$ 的范围 $|t|<1$），故 $|2x|<1\iff|x|<\dfrac12$，$R=0.5$。</p><p>【答案】$0.5$</p><p>【易错点】直接把 $t$ 的半径 $1$ 当作 $x$ 的半径；系数里的 $2^n$ 使半径缩小一半。</p>` },
        { id: "ch9s3q5", type: "choice", difficulty: 3, tags: ["收敛域"], style: "期末",
          stem: String.raw`<p>幂级数 $\sum_{n=1}^{\infty}\dfrac{x^{n}}{n^{2}}$ 的收敛域是（　）</p>`,
          options: [ String.raw`$(-1,1)$`, String.raw`$[-1,1)$`, String.raw`$(-1,1]$`, String.raw`$[-1,1]$` ],
          answer: 3,
          hint: String.raw`<p>端点代入后是 $p=2$ 的 $p$-级数（或其交错形式），两端都收敛。</p>`,
          solution: String.raw`<p>【思路】$R=1$，再查两端点。</p><p>【解】$x=1$：$\sum\dfrac{1}{n^2}$，$p=2>1$ 收敛；$x=-1$：$\sum\dfrac{(-1)^n}{n^2}$ 绝对收敛。两端点都收敛，收敛域 $[-1,1]$。</p><p>【答案】D</p><p>【易错点】与 $\sum\frac{x^n}{n}$ 的收敛域 $[-1,1)$ 混淆——分母是 $n$ 还是 $n^2$ 决定 $x=1$ 端点的命运。</p>` },
        { id: "ch9s3q6", type: "numeric", difficulty: 3, tags: ["和函数"], style: "期末",
          stem: String.raw`<p>求数项级数 $\sum_{n=1}^{\infty}\dfrac{n}{2^{n}}$ 的和。（结果用数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>先求 $\sum nx^n=\frac{x}{(1-x)^2}$（$|x|<1$），再代入 $x=\frac12$。</p>`,
          solution: String.raw`<p>【思路】「先求和函数，再代值」。</p><p>【解】由 $\sum_{n=0}^{\infty}x^n=\frac{1}{1-x}$ 逐项求导得 $\sum_{n=1}^{\infty}nx^{n-1}=\frac{1}{(1-x)^2}$，乘 $x$ 得 $S(x)=\frac{x}{(1-x)^2}$（$|x|<1$）。代入 $x=\frac12$：$S\left(\frac12\right)=\dfrac{1/2}{(1/2)^2}=2$。</p><p>【答案】$2$</p><p>【易错点】忘记乘回 $x$，用 $\frac{1}{(1-x)^2}$ 代值得 $4$；或代值点不在收敛域内仍硬代。</p>` },
        { id: "ch9s3q7", type: "choice", difficulty: 4, tags: ["和函数"], style: "考研",
          stem: String.raw`<p>幂级数 $\sum_{n=1}^{\infty}\dfrac{x^{n}}{n}$ 在 $(-1,1)$ 内的和函数为（　）</p>`,
          options: [ String.raw`$\ln(1+x)$`, String.raw`$-\ln(1-x)$`, String.raw`$\dfrac{1}{1-x}$`, String.raw`$\dfrac{x}{(1-x)^2}$` ],
          answer: 1,
          hint: String.raw`<p>系数 $\frac1n$ 在分母：先逐项求导消去分母，求出导数的和后积分还原，注意 $S(0)=0$。</p>`,
          solution: String.raw`<p>【思路】「分母含 $n$ 先求导」：$S'(x)=\sum_{n=1}^{\infty}x^{n-1}=\dfrac{1}{1-x}$。</p><p>【解】$S(x)=S(0)+\displaystyle\int_0^x\frac{\mathrm{d}t}{1-t}=-\ln(1-x)$（$S(0)=0$）。</p><p>【答案】B</p><p>【易错点】积分 $\int_0^x\frac{\mathrm{d}t}{1-t}$ 漏负号得 $\ln(1-x)$；与 $\ln(1+x)=\sum\frac{(-1)^{n-1}x^n}{n}$ 混淆（选项 A）；选项 D 是 $\sum nx^n$ 的和。</p>` },
        { id: "ch9s3q8", type: "numeric", difficulty: 4, tags: ["和函数"], style: "考研",
          stem: String.raw`<p>求数项级数 $\sum_{n=1}^{\infty}\dfrac{n^{2}}{2^{n}}$ 的和。（结果用数值作答）</p>`,
          answer: 6,
          hint: String.raw`<p>从 $\sum nx^n=\frac{x}{(1-x)^2}$ 出发再求导一次：$\sum n^2x^{n-1}=\left[\frac{x}{(1-x)^2}\right]'$，乘 $x$ 后代 $x=\frac12$。</p>`,
          solution: String.raw`<p>【思路】系数 $n^2$ 需要「求导两次」的量级：对 $S_1(x)=\sum nx^n=\frac{x}{(1-x)^2}$ 再逐项求导。</p><p>【解】$S_1'(x)=\sum_{n=1}^{\infty}n^2x^{n-1}=\left[\dfrac{x}{(1-x)^2}\right]'=\dfrac{(1-x)^2+2x(1-x)}{(1-x)^4}=\dfrac{1+x}{(1-x)^3}$。</p><p>乘 $x$：$\sum_{n=1}^{\infty}n^2x^n=\dfrac{x(1+x)}{(1-x)^3}$（$|x|<1$）。代入 $x=\frac12$：$\dfrac{(1/2)(3/2)}{(1/2)^3}=\dfrac{3/4}{1/8}=6$。</p><p>【答案】$6$</p><p>【易错点】商法则求导算错；忘记最后乘 $x$（得 $12$）；$(1/2)^3=1/8$ 算错。验证：前几项 $0.5+1+1.125+1+0.78125+\cdots$ 逐步逼近 $6$。</p>` }
      ]
    },
    {
      id: "ch9s4",
      title: "函数展开成幂级数",
      minutes: 45,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 上一节把幂级数「加起来」变成函数；本节反着走：把函数「拆开来」写成幂级数。为什么值得拆？多项式最好算——计算器算 $\sin 1$、$\mathrm{e}^{0.1}$，本质就是取展开式的前几项。泰勒公式说「函数 $\approx$ 多项式 + 余项」，若让项数趋于无穷时余项趋于 $0$，近似就升级为<strong>精确相等</strong>：函数 = 无穷次多项式。</div>
<div class="def"><strong>定义 9.4（泰勒级数与麦克劳林级数）</strong> 若 $f$ 在 $x_0$ 处任意阶可导，称 $\sum_{n=0}^{\infty}\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 为 $f$ 的<strong>泰勒级数</strong>；$x_0=0$ 时称<strong>麦克劳林级数</strong> $\sum_{n=0}^{\infty}\dfrac{f^{(n)}(0)}{n!}x^n$。</div>
<div class="thm"><strong>定理 9.14（可展开的条件）</strong> $f(x)$ 在 $x_0$ 的某邻域内等于其泰勒级数的和 $\iff$ 在该邻域内泰勒余项 $R_n(x)\to 0$（$n\to\infty$）。且展开式<strong>唯一</strong>：无论用什么手段凑出幂级数，系数必是 $\frac{f^{(n)}(x_0)}{n!}$。</div>
<p><strong>常用麦克劳林展开表（必背，含收敛域）：</strong></p>
<table><thead><tr><th>函数</th><th>展开式</th><th>收敛域</th></tr></thead><tbody>
<tr><td>$\mathrm{e}^{x}$</td><td>$\sum_{n=0}^{\infty}\dfrac{x^{n}}{n!}=1+x+\dfrac{x^2}{2!}+\cdots$</td><td>$(-\infty,+\infty)$</td></tr>
<tr><td>$\sin x$</td><td>$\sum_{n=0}^{\infty}\dfrac{(-1)^{n}x^{2n+1}}{(2n+1)!}=x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\cdots$</td><td>$(-\infty,+\infty)$</td></tr>
<tr><td>$\cos x$</td><td>$\sum_{n=0}^{\infty}\dfrac{(-1)^{n}x^{2n}}{(2n)!}=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\cdots$</td><td>$(-\infty,+\infty)$</td></tr>
<tr><td>$\ln(1+x)$</td><td>$\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}x^{n}}{n}=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\cdots$</td><td>$(-1,1]$</td></tr>
<tr><td>$\dfrac{1}{1-x}$</td><td>$\sum_{n=0}^{\infty}x^{n}$</td><td>$(-1,1)$</td></tr>
<tr><td>$(1+x)^{\alpha}$</td><td>$1+\alpha x+\dfrac{\alpha(\alpha-1)}{2!}x^2+\cdots$</td><td>$(-1,1)$（端点随 $\alpha$ 而定）</td></tr>
</tbody></table>
<p><strong>间接展开法（应试主流）：</strong>直接算 $f^{(n)}(0)$ 往往很苦，利用<strong>唯一性</strong>，从表出发做三种操作：① <strong>代换</strong>：$\frac{1}{1+x^2}$ 把 $x$ 换成 $-x^2$ 得 $\sum(-1)^n x^{2n}$；② <strong>逐项求导</strong>：$(\arctan x)'=\frac{1}{1+x^2}$，对展开式逐项积分得 $\arctan x=\sum\frac{(-1)^n x^{2n+1}}{2n+1}$（$|x|\le 1$）；③ <strong>逐项积分</strong>：$\ln(1+x)=\int_0^x\frac{\mathrm{d}t}{1+t}$。有理函数先<strong>部分分式分解</strong>再套几何级数。别忘了同步变换<strong>收敛域</strong>。</p>
<p><strong>近似计算：</strong>取前几项算函数值，用下一项或余项估误差。如 $\mathrm{e}^{0.1}\approx 1+0.1+\frac{0.01}{2}+\frac{0.001}{6}=1.10517$，误差小于 $10^{-5}$（首个略去项约 $4.2\times 10^{-6}$，且后续项迅速衰减）。交错级数截断时误差不超过首个略去项的绝对值（莱布尼茨余项估计）。</p>
<div class="thm"><strong>定理 9.15（傅里叶级数简介：狄利克雷收敛定理）</strong> 幂级数用「幂函数」拼装函数，傅里叶级数改用「正弦余弦」拼装<strong>周期函数</strong>，是信号处理的数学基础。设 $f(x)$ 以 $2\pi$ 为周期，在一个周期上连续或只有有限个第一类间断点、且只有有限个极值点，则其傅里叶级数 $$\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right),\quad a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,\mathrm{d}x,\ b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,\mathrm{d}x$$ 处处收敛：在连续点收敛于 $f(x)$；在间断点收敛于 $\dfrac{f(x^-)+f(x^+)}{2}$（左右极限的平均）。</div>
<p><strong>奇偶性简化：</strong>$f$ 为奇函数 $\Rightarrow a_n=0$，只有正弦项（正弦级数）；$f$ 为偶函数 $\Rightarrow b_n=0$，只有余弦项。例如周期 $2\pi$ 的方波（$-\pi<x<0$ 时 $-1$，$0<x<\pi$ 时 $1$）是奇函数，$b_n=\frac{2}{\pi}\int_0^{\pi}\sin nx\,\mathrm{d}x=\frac{2(1-\cos n\pi)}{n\pi}$，偶数 $n$ 为 $0$、奇数 $n$ 为 $\frac{4}{n\pi}$。</p>
<div class="warn"><strong>易错警示</strong> ① 展开式的<strong>收敛域必须跟着写</strong>：$\ln(1+x)$ 是 $(-1,1]$，$\frac{1}{1-x}$ 是 $(-1,1)$，端点差一点选择题就错。② $\sin x$ 只有奇次幂、$\cos x$ 只有偶次幂，分母是<strong>阶乘</strong>；$\ln(1+x)$ 分母是 $n$ 不是 $n!$。③ 代换后收敛域要同步代换：$\frac{1}{1+x^2}$ 中 $|-x^2|<1$ 即 $|x|<1$。④ 傅里叶级数在<strong>间断点不等于函数值</strong>，而是左右极限的平均；在区间端点 $\pm\pi$ 处收敛于 $\frac{f(-\pi^+)+f(\pi^-)}{2}$。⑤ 常数项是 $\frac{a_0}{2}$ 不是 $a_0$。</div>
<div class="method"><strong>解题套路</strong><ol><li>展开有理函数：部分分式分解 → 每项化成 $\frac{c}{1-t}$ 形状 → 套几何级数 → 合并同次幂、取收敛域交集；</li><li>展开 $\arctan$、$\ln$ 型：先求导（或先看导数）化到表中函数，展开后逐项积分还原，用 $f(0)$ 定常数；</li><li>近似计算：代入展开式取前几项，按精度要求用下一项估误差；</li><li>傅里叶题：先判奇偶省一半计算，再套系数公式积分，最后按狄利克雷定理写出收敛值。</li></ol></div>`,
      examples: [
        { title: "例1 间接展开：有理函数展开成 x 的幂级数",
          problem: String.raw`<p>将 $f(x)=\dfrac{1}{x^{2}-3x+2}$ 展开成 $x$ 的幂级数，并写出收敛域。</p>`,
          solution: String.raw`<p>【分析】分母因式分解后作部分分式，把每块凑成 $\frac{c}{1-t}$ 套几何级数。</p><p>【解】$x^2-3x+2=(x-1)(x-2)$，分解得 $f(x)=\dfrac{1}{1-x}-\dfrac{1}{2-x}$。第一块：$\dfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n$（$|x|<1$）；第二块：$\dfrac{1}{2-x}=\dfrac12\cdot\dfrac{1}{1-x/2}=\sum_{n=0}^{\infty}\dfrac{x^n}{2^{n+1}}$（$|x|<2$）。</p><p>相减并取收敛域交集：</p><p>$$f(x)=\sum_{n=0}^{\infty}\left(1-\frac{1}{2^{n+1}}\right)x^{n},\qquad |x|<1.$$</p><p>【点评】① 验证：$x=0$ 时右端首项 $1-\frac12=\frac12=f(0)$，可快速自检。② 收敛域取<strong>交集</strong> $(-1,1)$；端点 $x=\pm1$ 处通项 $1-\frac{1}{2^{n+1}}\to 1\ne 0$，发散。③ 「凑 $\frac{1}{1-t}$」时系数 $\frac12$ 最容易漏。</p>` },
        { title: "例2 傅里叶级数：周期方波的展开",
          problem: String.raw`<p>设 $f(x)$ 以 $2\pi$ 为周期，在 $(-\pi,\pi)$ 上 $$f(x)=\begin{cases}-1,&-\pi<x<0,\\ 1,&0<x<\pi.\end{cases}$$ 求 $f$ 的傅里叶级数，并说明在 $x=0$ 处级数收敛于何值。</p>`,
          solution: String.raw`<p>【分析】方波是奇函数，余弦系数全为零，只算 $b_n$。</p><p>【解】$f$ 为奇函数，$a_n=0$（$n=0,1,2,\cdots$）。</p><p>$$b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,\mathrm{d}x=\frac2\pi\int_0^{\pi}\sin nx\,\mathrm{d}x=\frac{2}{n\pi}\left(1-\cos n\pi\right)=\begin{cases}\dfrac{4}{n\pi},&n\text{ 为奇数},\\ 0,&n\text{ 为偶数}.\end{cases}$$</p><p>故 $f(x)\sim\dfrac4\pi\left(\sin x+\dfrac{\sin 3x}{3}+\dfrac{\sin 5x}{5}+\cdots\right)$。$f$ 满足狄利克雷条件：在连续点（$x\ne k\pi$）级数收敛于 $f(x)$；在 $x=0$ 处是跳跃间断点，收敛于 $\dfrac{f(0^-)+f(0^+)}{2}=\dfrac{-1+1}{2}=0$。</p><p>【点评】① 奇偶性先判断，计算量减半。② $\cos n\pi=(-1)^n$ 是化简关键。③ 间断点处写「收敛于 $0$」而不是「等于 $f(0)$」——这正是狄利克雷定理的考点；顺带取 $x=\frac\pi2$ 得 $1=\frac4\pi\left(1-\frac13+\frac15-\cdots\right)$，即著名的莱布尼茨公式。</p>` }
      ],
      exercises: [
        { id: "ch9s4q1", type: "choice", difficulty: 1, tags: ["麦克劳林展开"], style: "期末",
          stem: String.raw`<p>$\sin x$ 的麦克劳林展开式中 $x^{3}$ 的系数为（　）</p>`,
          options: [ String.raw`$\dfrac16$`, String.raw`$-\dfrac16$`, String.raw`$\dfrac13$`, String.raw`$-\dfrac13$` ],
          answer: 1,
          hint: String.raw`<p>$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots$，注意符号与阶乘。</p>`,
          solution: String.raw`<p>【思路】背表：正弦展开正负交替，分母是奇数阶乘。</p><p>【解】$x^3$ 项为 $-\dfrac{x^3}{3!}=-\dfrac{x^3}{6}$，系数 $-\dfrac16$。</p><p>【答案】B</p><p>【易错点】漏负号（选项 A）；把 $3!$ 写成 $3$（选项 D）。</p>` },
        { id: "ch9s4q2", type: "choice", difficulty: 2, tags: ["麦克劳林展开", "收敛域"], style: "概念",
          stem: String.raw`<p>展开式 $\ln(1+x)=\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}x^{n}}{n}$ 成立的收敛域是（　）</p>`,
          options: [ String.raw`$(-1,1]$`, String.raw`$(-1,1)$`, String.raw`$[-1,1)$`, String.raw`$[-1,1]$` ],
          answer: 0,
          hint: String.raw`<p>分别代入 $x=1$（交错调和）与 $x=-1$（负的调和级数）。</p>`,
          solution: String.raw`<p>【思路】端点逐个检验。</p><p>【解】$x=1$：$\sum\frac{(-1)^{n-1}}{n}$ 莱布尼茨收敛（和为 $\ln 2$）；$x=-1$：$\sum\frac{(-1)^{n-1}(-1)^n}{n}=-\sum\frac1n$ 发散。收敛域 $(-1,1]$。</p><p>【答案】A</p><p>【易错点】与 $\frac{1}{1-x}$ 的 $(-1,1)$ 混淆；$x=-1$ 时 $\ln 0$ 无意义也可辅助记忆。</p>` },
        { id: "ch9s4q3", type: "choice", difficulty: 3, tags: ["间接展开"], style: "期末",
          stem: String.raw`<p>$\dfrac{1}{1+x^{2}}$ 展开成 $x$ 的幂级数为（　）</p>`,
          options: [ String.raw`$\sum_{n=0}^{\infty}x^{2n}$，$|x|<1$`, String.raw`$\sum_{n=0}^{\infty}(-1)^{n}x^{n}$，$|x|<1$`, String.raw`$\sum_{n=0}^{\infty}(-1)^{n}x^{2n+1}$，$|x|<1$`, String.raw`$\sum_{n=0}^{\infty}(-1)^{n}x^{2n}$，$|x|<1$` ],
          answer: 3,
          hint: String.raw`<p>在 $\frac{1}{1-t}=\sum t^n$ 中令 $t=-x^2$。</p>`,
          solution: String.raw`<p>【思路】代换法：$\dfrac{1}{1+x^2}=\dfrac{1}{1-(-x^2)}$。</p><p>【解】$\dfrac{1}{1+x^2}=\sum_{n=0}^{\infty}(-x^2)^n=\sum_{n=0}^{\infty}(-1)^n x^{2n}$，收敛条件 $|-x^2|<1$ 即 $|x|<1$。</p><p>【答案】D</p><p>【易错点】漏 $(-1)^n$（选项 A 是 $\frac{1}{1-x^2}$）；幂次写成 $n$ 或 $2n+1$（选项 B/C）。</p>` },
        { id: "ch9s4q4", type: "choice", difficulty: 3, tags: ["间接展开"], style: "期末",
          stem: String.raw`<p>$\arctan x$ 在 $(-1,1)$ 内展开成 $x$ 的幂级数为（　）</p>`,
          options: [ String.raw`$\sum_{n=0}^{\infty}\dfrac{x^{2n+1}}{2n+1}$`, String.raw`$\sum_{n=0}^{\infty}(-1)^{n+1}\dfrac{x^{2n+1}}{2n+1}$`, String.raw`$\sum_{n=0}^{\infty}(-1)^{n}\dfrac{x^{2n+1}}{2n+1}$`, String.raw`$\sum_{n=0}^{\infty}(-1)^{n}\dfrac{x^{2n+1}}{(2n+1)!}$` ],
          answer: 2,
          hint: String.raw`<p>$(\arctan x)'=\frac{1}{1+x^2}$，先展开导数再逐项积分。</p>`,
          solution: String.raw`<p>【思路】先求导化到几何级数，再积分还原。</p><p>【解】$\dfrac{1}{1+x^2}=\sum_{n=0}^{\infty}(-1)^n x^{2n}$，从 $0$ 到 $x$ 逐项积分（$\arctan 0=0$）：$\arctan x=\sum_{n=0}^{\infty}(-1)^n\dfrac{x^{2n+1}}{2n+1}=x-\dfrac{x^3}{3}+\dfrac{x^5}{5}-\cdots$。</p><p>【答案】C</p><p>【易错点】漏交错符号（选项 A）；首项符号弄反（选项 B）；分母误用阶乘（选项 D 与 $\sin$ 混淆）。积分后分母是 $2n+1$，不是阶乘。</p>` },
        { id: "ch9s4q5", type: "numeric", difficulty: 3, tags: ["近似计算"], style: "期末",
          stem: String.raw`<p>用 $\mathrm{e}^{x}$ 的麦克劳林展开式的前三项（到 $x^2$ 项）计算 $\mathrm{e}^{0.5}$ 的近似值。（结果用小数作答）</p>`,
          answer: 1.625,
          hint: String.raw`<p>$\mathrm{e}^{x}\approx 1+x+\frac{x^2}{2}$，代入 $x=0.5$。</p>`,
          solution: String.raw`<p>【思路】按题意取三项代入。</p><p>【解】$\mathrm{e}^{0.5}\approx 1+0.5+\dfrac{0.5^2}{2}=1+0.5+0.125=1.625$。</p><p>【答案】$1.625$</p><p>【易错点】$\frac{x^2}{2!}$ 的分母是 $2$；真值约 $1.6487$，本题只要求三项截断值 $1.625$，别自作主张多取项。</p>` },
        { id: "ch9s4q6", type: "choice", difficulty: 4, tags: ["间接展开", "收敛域"], style: "考研",
          stem: String.raw`<p>将 $f(x)=\dfrac{1}{2-x}$ 展开成 $x$ 的幂级数，正确的是（　）</p>`,
          options: [ String.raw`$\sum_{n=0}^{\infty}\dfrac{x^{n}}{2^{n+1}}$，$|x|<2$`, String.raw`$\sum_{n=0}^{\infty}\dfrac{x^{n}}{2^{n}}$，$|x|<2$`, String.raw`$\sum_{n=0}^{\infty}\dfrac{x^{n}}{2^{n+1}}$，$|x|<1$`, String.raw`$\sum_{n=0}^{\infty}2^{n}x^{n}$，$|x|<\frac12$` ],
          answer: 0,
          hint: String.raw`<p>先提出 $\frac12$ 凑成 $\frac{1}{1-x/2}$，收敛条件跟着 $x/2$ 走。</p>`,
          solution: String.raw`<p>【思路】凑标准形状 $\frac{c}{1-t}$。</p><p>【解】$\dfrac{1}{2-x}=\dfrac12\cdot\dfrac{1}{1-x/2}=\dfrac12\sum_{n=0}^{\infty}\left(\dfrac x2\right)^n=\sum_{n=0}^{\infty}\dfrac{x^n}{2^{n+1}}$，收敛条件 $\left|\dfrac x2\right|<1$ 即 $|x|<2$。</p><p>【答案】A</p><p>【易错点】漏提出的 $\frac12$（选项 B）；收敛域照抄 $|x|<1$（选项 C）；选项 D 是 $\frac{1}{1-2x}$ 的展开。自检：$x=0$ 时首项应为 $f(0)=\frac12$。</p>` },
        { id: "ch9s4q7", type: "choice", difficulty: 4, tags: ["傅里叶级数"], style: "考研",
          stem: String.raw`<p>设 $f(x)=x$（$-\pi\le x<\pi$），并以 $2\pi$ 为周期延拓，其傅里叶级数在 $x=\pi$ 处收敛于（　）</p>`,
          options: [ String.raw`$\pi$`, String.raw`$-\pi$`, String.raw`$0$`, String.raw`$\dfrac\pi2$` ],
          answer: 2,
          hint: String.raw`<p>$x=\pi$ 是延拓后的跳跃间断点，用狄利克雷定理：左右极限的平均。</p>`,
          solution: String.raw`<p>【思路】周期延拓后 $f(\pi^-)=\pi$，而 $\pi$ 右侧接的是下一个周期在 $-\pi$ 处的值：$f(\pi^+)=-\pi$。</p><p>【解】由狄利克雷定理，级数在 $x=\pi$ 收敛于 $\dfrac{f(\pi^-)+f(\pi^+)}{2}=\dfrac{\pi+(-\pi)}{2}=0$。</p><p>【答案】C</p><p>【易错点】直接代 $f(\pi)=\pi$（选项 A）——间断点处级数和不等于函数值；也可从「正弦级数每项 $\sin n\pi=0$」直接验证。</p>` },
        { id: "ch9s4q8", type: "numeric", difficulty: 4, tags: ["傅里叶级数"], style: "期末",
          stem: String.raw`<p>设 $f(x)$ 以 $2\pi$ 为周期，在 $(-\pi,\pi)$ 上 $$f(x)=\begin{cases}-1,&-\pi<x<0,\\ 1,&0\le x<\pi.\end{cases}$$ 求其傅里叶系数 $b_1$。（结果用小数作答，四舍五入保留 3 位小数）</p>`,
          answer: 1.273, tolerance: 0.001,
          hint: String.raw`<p>$f$ 是奇函数，$b_1=\frac{2}{\pi}\int_0^{\pi}\sin x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【思路】奇函数只用算正弦系数，取 $n=1$。</p><p>【解】$b_1=\dfrac1\pi\displaystyle\int_{-\pi}^{\pi}f(x)\sin x\,\mathrm{d}x=\dfrac2\pi\int_0^{\pi}\sin x\,\mathrm{d}x=\dfrac2\pi\left[-\cos x\right]_0^{\pi}=\dfrac2\pi\cdot 2=\dfrac4\pi\approx 1.2732$。</p><p>【答案】$1.273$</p><p>【易错点】忘记利用奇偶性把积分化为 $[0,\pi]$ 上的 $2$ 倍（漏 $2$ 得 $0.637$）；$\int_0^\pi\sin x\,\mathrm{d}x=2$ 不是 $0$（那是整周期 $[-\pi,\pi]$ 上 $\sin x$ 的积分）。</p>` }
      ]
    } ]
});
