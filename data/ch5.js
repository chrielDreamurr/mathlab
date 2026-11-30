window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch5",
  order: 5,
  title: "定积分及其应用",
  intro: String.raw`<p>上一章我们学会了求原函数，本章回答一个更古老的问题：如何精确计算曲边图形的面积？从「分割、近似、求和、取极限」出发建立定积分的概念，再用微积分基本定理把它与原函数打通，得到强大的牛顿-莱布尼茨公式。随后训练定积分的换元与分部技巧、处理无穷区间与无界函数的反常积分，最后用微元法把定积分应用到面积、体积、弧长与物理问题。定积分是一元积分学的核心，也是期末考试与考研的必考重镇。</p>`,
  sections: [ {
      id: "ch5s1",
      title: "定积分的概念与性质",
      minutes: 35,
      concept: String.raw`<p>中学里我们会算矩形、三角形、圆的面积，但曲线围成的图形呢？例如抛物线 $y=x^2$、直线 $x=1$ 与 $x$ 轴围成的「曲边梯形」，面积是多少？古希腊人的想法朴素而深刻：<strong>用一堆小矩形去逼近它</strong>。把 $[0,1]$ 分成 $n$ 等份，每份宽 $\dfrac{1}{n}$，以右端点的高度 $\left(\dfrac{i}{n}\right)^2$ 作小矩形，面积之和为 $\dfrac{1}{n^3}\sum_{i=1}^{n}i^2=\dfrac{(n+1)(2n+1)}{6n^2}$。取 $n=4$ 得 $0.46875$，$n=10$ 得 $0.385$，$n$ 越大越接近真值 $\dfrac13$。让 $n\to\infty$，近似就变成精确——这就是定积分的思想：<strong>分割、近似、求和、取极限</strong>。</p>
<div class="def"><strong>定义 5.1（定积分）</strong> 设 $f(x)$ 在 $[a,b]$ 上有界。任取分点 $a=x_0<x_1<\cdots<x_n=b$，记 $\Delta x_i=x_i-x_{i-1}$，$\lambda=\max_i \Delta x_i$；在每个小区间上任取 $\xi_i\in[x_{i-1},x_i]$，作和式 $\sum_{i=1}^{n}f(\xi_i)\Delta x_i$（黎曼和）。若 $\lambda\to0$ 时该和式的极限存在，且与分法及 $\xi_i$ 的取法无关，则称 $f(x)$ 在 $[a,b]$ 上<strong>可积</strong>，极限值称为定积分，记作 $\int_a^b f(x)\,\mathrm{d}x$。</div>
<p>三点剖析：① 极限过程是 $\lambda\to0$（最大小区间长度趋于零），不是简单的 $n\to\infty$；② 可积要求极限<strong>与分法、取点都无关</strong>，这保证了定义的合理性；③ 定积分是一个<strong>数</strong>，只取决于被积函数与积分区间，与积分变量用什么字母无关：$\int_a^b f(x)\,\mathrm{d}x=\int_a^b f(t)\,\mathrm{d}t$。另补充规定：$\int_a^a f(x)\,\mathrm{d}x=0$，$\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$。</p>
<div class="thm"><strong>定理 5.1（可积的充分条件）</strong> ① 若 $f(x)$ 在 $[a,b]$ 上连续，则 $f$ 在 $[a,b]$ 上可积；② 若 $f$ 在 $[a,b]$ 上有界且只有有限个间断点，则 $f$ 可积。此外，可积必有界（无界函数必不可积）。</div>
<div class="tip"><strong>直觉理解（几何意义）</strong> 当 $f(x)\ge0$ 时，$\int_a^b f(x)\,\mathrm{d}x$ 就是曲边梯形的面积；当 $f(x)\le0$ 时，积分值为负，等于面积的相反数。一般地，定积分是 $x$ 轴上、下各部分面积的<strong>代数和</strong>（上正下负）。例如 $\int_{-1}^{1}x^3\,\mathrm{d}x=0$，但曲线与 $x$ 轴围成的几何面积是 $\dfrac12$，两者不是一回事。</div>
<div class="thm"><strong>定理 5.2（基本性质）</strong> 设下列积分均存在，则：① 线性：$\int_a^b[\alpha f(x)+\beta g(x)]\,\mathrm{d}x=\alpha\int_a^b f(x)\,\mathrm{d}x+\beta\int_a^b g(x)\,\mathrm{d}x$；② 区间可加：对任意 $c$，$\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x$（$c$ 不必在 $a,b$ 之间）。</div>
<div class="thm"><strong>定理 5.3（保号、比较与估值）</strong> 设 $a<b$。① 若 $f(x)\ge0$，则 $\int_a^b f(x)\,\mathrm{d}x\ge0$；② 若 $f(x)\le g(x)$，则 $\int_a^b f\,\mathrm{d}x\le\int_a^b g\,\mathrm{d}x$；③ 设 $M,m$ 分别为 $f$ 在 $[a,b]$ 上的最大值与最小值，则 $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$。</div>
<div class="thm"><strong>定理 5.4（积分中值定理）</strong> 若 $f(x)$ 在 $[a,b]$ 上连续，则存在 $\xi\in[a,b]$，使 $\int_a^b f(x)\,\mathrm{d}x=f(\xi)(b-a)$。$f(\xi)$ 称为 $f$ 在 $[a,b]$ 上的平均值。</div>
<p>几何上，中值定理说：曲边梯形的面积等于某个「等高矩形」的面积，$\xi$ 就是那个恰当的高度位置。它常用来把积分号「脱掉」，转化为某点的函数值。</p>
<div class="warn"><strong>易错警示</strong> ① 比较与估值性质都要求<strong>下限小于上限</strong>（$a<b$），反向积分不等号要翻转；② 积分值为 $0$ 不代表函数恒为 $0$，也不代表几何面积为 $0$（正负抵消）；③ 估值要用区间上的<strong>最大、最小值</strong>，随手取端点值可能不是最值；④ 积分中值定理要求连续，且 $\xi$ 的存在性不能随意指定位置。</div>
<div class="method"><strong>解题套路</strong><ol><li>比较两个积分大小：在同一区间上逐点比较被积函数（常借助 $\mathrm{e}^x\ge1+x$、$\ln x\le x-1$、$0\le t\le1$ 时 $t^2\le t$ 等不等式）；</li><li>估值：求被积函数在区间上的最值（求导找驻点），套 $m(b-a)\le I\le M(b-a)$；</li><li>「和式极限」题：把 $\lim\limits_{n\to\infty}\dfrac1n\sum_{i=1}^{n}f\left(\dfrac{i}{n}\right)$ 认作 $\int_0^1 f(x)\,\mathrm{d}x$，先识别 $f$ 再积分。</li></ol></div>`,
      examples: [
        {
          title: "例1 用定积分定义计算曲边梯形面积",
          problem: String.raw`<p>用定积分的定义（黎曼和取极限）计算 $\displaystyle\int_0^1 x^2\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】$f(x)=x^2$ 在 $[0,1]$ 上连续，故可积，极限与分法、取点无关。于是可以选最方便的方案：$n$ 等分、取右端点。</p><p>【解】把 $[0,1]$ 分成 $n$ 等份，$\Delta x_i=\dfrac1n$，取 $\xi_i=\dfrac{i}{n}$，作黎曼和：</p><p>$$\sum_{i=1}^{n}f(\xi_i)\Delta x_i=\sum_{i=1}^{n}\left(\frac{i}{n}\right)^2\cdot\frac1n=\frac{1}{n^3}\sum_{i=1}^{n}i^2=\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}=\frac{(n+1)(2n+1)}{6n^2}.$$</p><p>令 $n\to\infty$（此时 $\lambda=\dfrac1n\to0$）：</p><p>$$\int_0^1 x^2\,\mathrm{d}x=\lim_{n\to\infty}\frac{(n+1)(2n+1)}{6n^2}=\frac{2}{6}=\frac13.$$</p><p>【点评】用定义计算的关键是「可积保证可以挑特殊分法」。常用求和公式 $\sum_{i=1}^{n}i^2=\dfrac{n(n+1)(2n+1)}{6}$ 必须熟记。下一节学了牛顿-莱布尼茨公式后，这类题可以一步完成，但定义法是理解定积分的根基，也是考研概念题的常客。</p>`
        },
        {
          title: "例2 比较积分大小并估值",
          problem: String.raw`<p>(1) 不计算积分，比较 $\displaystyle\int_0^1 \mathrm{e}^x\,\mathrm{d}x$ 与 $\displaystyle\int_0^1 (1+x)\,\mathrm{d}x$ 的大小；(2) 估计 $\displaystyle\int_0^1 \mathrm{e}^x\,\mathrm{d}x$ 的取值范围。</p>`,
          solution: String.raw`<p>【分析】比较大小用逐点比较；估值用最大值、最小值。两问都围绕同一个不等式 $\mathrm{e}^x\ge1+x$。</p><p>【解】(1) 令 $g(x)=\mathrm{e}^x-(1+x)$，则 $g'(x)=\mathrm{e}^x-1\ge0$（$x\in[0,1]$），故 $g$ 单调不减，$g(x)\ge g(0)=0$，且仅在 $x=0$ 取等。所以在 $[0,1]$ 上 $\mathrm{e}^x\ge1+x$ 且不恒等，由比较性质：</p><p>$$\int_0^1 \mathrm{e}^x\,\mathrm{d}x>\int_0^1(1+x)\,\mathrm{d}x=\left[x+\frac{x^2}{2}\right]_0^1=\frac32.$$</p><p>(2) $\mathrm{e}^x$ 在 $[0,1]$ 上单调增，最小值 $m=\mathrm{e}^0=1$，最大值 $M=\mathrm{e}$。由估值定理：</p><p>$$1\cdot(1-0)\le\int_0^1 \mathrm{e}^x\,\mathrm{d}x\le \mathrm{e}\cdot(1-0),\qquad \text{即}\quad 1\le I\le \mathrm{e}.$$</p><p>结合 (1) 可进一步收紧为 $\dfrac32<I<\mathrm{e}$（右端因 $\mathrm{e}^x<\mathrm{e}$ 在 $[0,1)$ 上成立而取严格不等号）。</p><p>【点评】「先逐点比较、再积分」是保号性质的标准用法；估值的关键是找准区间上的最值。真值 $I=\mathrm{e}-1\approx1.718$ 确实落在 $(1.5,\ \mathrm{e})$ 内，可作验算。</p>`
        }
      ],
      exercises: [
        {
          id: "ch5s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["定积分概念"],
          style: "概念",
          stem: String.raw`<p>定积分 $\displaystyle\int_a^b f(x)\,\mathrm{d}x$ 的值（　）。</p>`,
          options: [
            String.raw`与被积函数、积分区间及积分变量的字母都有关`,
            String.raw`只与被积函数和积分区间有关，与积分变量的字母无关`,
            String.raw`只与积分区间 $[a,b]$ 有关`,
            String.raw`只与被积函数的表达式有关，与积分区间无关`
          ],
          answer: 1,
          hint: String.raw`<p>定积分是一个数，积分变量只是「哑变量」，换字母不改变和式的极限。</p>`,
          solution: String.raw`<p>【思路】回到定义：黎曼和的极限只涉及 $f$ 与 $[a,b]$。</p><p>【解】$\int_a^b f(x)\,\mathrm{d}x=\int_a^b f(t)\,\mathrm{d}t=\int_a^b f(u)\,\mathrm{d}u$，积分变量字母可任意更换，值不变；但换被积函数或换区间，值一般会变。故选 B。</p><p>【答案】B</p><p>【易错点】把定积分与不定积分混淆：不定积分是一族函数，定积分是一个数。</p>`
        },
        {
          id: "ch5s1q2",
          type: "numeric",
          answer: 3.1416,
          tolerance: 0.001,
          difficulty: 2,
          tags: ["几何意义"],
          style: "期末",
          stem: String.raw`<p>利用定积分的几何意义计算 $\displaystyle\int_0^2 \sqrt{4-x^2}\,\mathrm{d}x$。结果用小数作答（取 $\pi\approx3.14159265$，四舍五入保留 4 位小数）。</p>`,
          hint: String.raw`<p>$y=\sqrt{4-x^2}$ 的图形是圆的一部分，认出它是哪个圆的几分之几。</p>`,
          solution: String.raw`<p>【思路】被积函数非负，积分值等于曲边梯形面积，而这条曲线是圆弧。</p><p>【解】$y=\sqrt{4-x^2}$ 即 $x^2+y^2=4\ (y\ge0)$，是以原点为心、半径 $2$ 的上半圆。在 $[0,2]$ 上恰为第一象限的四分之一圆，故</p><p>$$\int_0^2\sqrt{4-x^2}\,\mathrm{d}x=\frac14\pi\cdot2^2=\pi\approx3.1416.$$</p><p>【答案】$3.1416$</p><p>【易错点】把区间 $[0,2]$ 上的图形当成半圆（那是 $[-2,2]$），多算一倍。</p>`
        },
        {
          id: "ch5s1q3",
          type: "choice",
          difficulty: 2,
          tags: ["定积分概念"],
          style: "概念",
          stem: String.raw`<p>在定积分定义中，黎曼和 $\sum_{i=1}^{n}f(\xi_i)\Delta x_i$ 取极限的过程 $\lambda\to0$ 指的是（　）。</p>`,
          options: [
            String.raw`小区间的个数 $n\to\infty$`,
            String.raw`把区间 $n$ 等分且 $n\to\infty$`,
            String.raw`最大小区间长度 $\lambda=\max_i\Delta x_i\to0$`,
            String.raw`所有小区间长度之和趋于 $0$`
          ],
          answer: 2,
          hint: String.raw`<p>$\lambda$ 的定义是「最大的那个 $\Delta x_i$」；想想为什么只让 $n\to\infty$ 还不够。</p>`,
          solution: String.raw`<p>【思路】抠定义中 $\lambda$ 的含义。</p><p>【解】定义要求 $\lambda=\max_i\Delta x_i\to0$，即分划无限加细，选 C。A 不对：$n\to\infty$ 时若始终保留一个长度固定的大区间，$\lambda$ 并不趋于 $0$；B 是充分情形但不是定义的要求（定义允许任意分法）；D 不对：长度之和恒为 $b-a$，不可能趋于 $0$。</p><p>【答案】C</p><p>【易错点】把「$n\to\infty$」与「$\lambda\to0$」等同。等分时两者等价，一般分划时前者推不出后者。</p>`
        },
        {
          id: "ch5s1q4",
          type: "numeric",
          answer: 7,
          difficulty: 2,
          tags: ["定积分性质"],
          style: "期末",
          stem: String.raw`<p>已知 $\displaystyle\int_0^1 f(x)\,\mathrm{d}x=2$，求 $\displaystyle\int_0^1 [3f(x)+2x]\,\mathrm{d}x$。结果用数值作答。</p>`,
          hint: String.raw`<p>用线性性质拆开，幂函数部分直接积分。</p>`,
          solution: String.raw`<p>【思路】线性性质：常数倍可提出，和式可拆开。</p><p>【解】$$\int_0^1[3f(x)+2x]\,\mathrm{d}x=3\int_0^1 f(x)\,\mathrm{d}x+2\int_0^1 x\,\mathrm{d}x=3\times2+2\times\frac12=7.$$</p><p>【答案】$7$</p><p>【易错点】$\int_0^1 x\,\mathrm{d}x=\dfrac12$ 而不是 $1$；常数因子 $3$ 只作用于 $f$ 项。</p>`
        },
        {
          id: "ch5s1q5",
          type: "choice",
          difficulty: 3,
          tags: ["定积分性质"],
          style: "期末",
          stem: String.raw`<p>记 $I_1=\displaystyle\int_1^2 \ln x\,\mathrm{d}x$，$I_2=\displaystyle\int_1^2 (\ln x)^2\,\mathrm{d}x$，则（　）。</p>`,
          options: [
            String.raw`$I_1<I_2$`,
            String.raw`$I_1>I_2$`,
            String.raw`$I_1=I_2$`,
            String.raw`大小关系无法确定`
          ],
          answer: 1,
          hint: String.raw`<p>先估计 $\ln x$ 在 $[1,2]$ 上的取值范围，再比较 $t$ 与 $t^2$。</p>`,
          solution: String.raw`<p>【思路】同一区间上比较被积函数：关键是 $\ln x$ 是否小于 $1$。</p><p>【解】在 $[1,2]$ 上 $0\le\ln x\le\ln2<1$。当 $0\le t<1$ 时 $t\ge t^2$，故 $\ln x\ge(\ln x)^2$，且在 $(1,2]$ 上严格大于。由比较性质得 $I_1>I_2$，选 B。</p><p>【答案】B</p><p>【易错点】忽略 $\ln2<1$ 这一事实，误以为平方后变大。若区间换成 $[1,\mathrm{e}^2]$，结论就反过来了。</p>`
        },
        {
          id: "ch5s1q6",
          type: "choice",
          difficulty: 3,
          tags: ["估值定理"],
          style: "期末",
          stem: String.raw`<p>利用估值定理估计 $I=\displaystyle\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x$，正确的范围是（　）。</p>`,
          options: [
            String.raw`$0\le I\le \dfrac{1}{\mathrm{e}}$`,
            String.raw`$1\le I\le \mathrm{e}$`,
            String.raw`$\dfrac{1}{\mathrm{e}}\le I\le 1$`,
            String.raw`$\dfrac{1}{\mathrm{e}}\le I\le \dfrac12$`
          ],
          answer: 2,
          hint: String.raw`<p>求 $\mathrm{e}^{-x^2}$ 在 $[0,1]$ 上的最大值与最小值，注意它是减函数。</p>`,
          solution: String.raw`<p>【思路】估值定理：$m(b-a)\le I\le M(b-a)$，这里 $b-a=1$。</p><p>【解】$x\in[0,1]$ 时 $x^2$ 从 $0$ 增到 $1$，故 $\mathrm{e}^{-x^2}$ 单调减，最大值 $M=\mathrm{e}^0=1$（$x=0$），最小值 $m=\mathrm{e}^{-1}$（$x=1$）。于是 $\dfrac{1}{\mathrm{e}}\le I\le1$，选 C。</p><p>【答案】C</p><p>【易错点】把 $\mathrm{e}^{-x^2}$ 当成增函数，最值取反；或误用 $\mathrm{e}^{x^2}$ 的界 $[1,\mathrm{e}]$。</p>`
        },
        {
          id: "ch5s1q7",
          type: "choice",
          difficulty: 4,
          tags: ["积分中值定理"],
          style: "考研",
          stem: String.raw`<p>设 $f(x)$ 在 $[0,2]$ 上连续，且 $\displaystyle\int_0^2 f(x)\,\mathrm{d}x=6$，则必存在 $\xi\in[0,2]$，使 $f(\xi)=$（　）。</p>`,
          options: [
            String.raw`$6$`,
            String.raw`$0$`,
            String.raw`$12$`,
            String.raw`$3$`
          ],
          answer: 3,
          hint: String.raw`<p>积分中值定理把积分写成「某点函数值 × 区间长度」。</p>`,
          solution: String.raw`<p>【思路】积分中值定理：$\int_a^b f\,\mathrm{d}x=f(\xi)(b-a)$。</p><p>【解】由定理，存在 $\xi\in[0,2]$ 使 $6=f(\xi)\cdot(2-0)$，故 $f(\xi)=3$，选 D。几何上：面积 $6$ 等于底为 $2$ 的矩形面积，其高必为 $3$，而连续函数必在区间内某点取到这个平均高度。</p><p>【答案】D</p><p>【易错点】忘记除以区间长度 $b-a$，直接选 $6$。</p>`
        },
        {
          id: "ch5s1q8",
          type: "numeric",
          answer: 0.6366,
          tolerance: 0.001,
          difficulty: 4,
          tags: ["黎曼和求极限"],
          style: "考研",
          stem: String.raw`<p>求极限 $\displaystyle\lim_{n\to\infty}\frac1n\left[\sin\frac{\pi}{n}+\sin\frac{2\pi}{n}+\cdots+\sin\frac{n\pi}{n}\right]$。结果用小数作答（四舍五入保留 4 位小数）。</p>`,
          hint: String.raw`<p>把和式写成 $\dfrac1n\sum_{i=1}^{n}f\left(\dfrac{i}{n}\right)$ 的形式，认出 $f$ 后用定积分计算。</p>`,
          solution: String.raw`<p>【思路】和式极限 → 定积分定义：$\dfrac1n$ 是 $\Delta x$，$\dfrac{i}{n}$ 是 $[0,1]$ 上的右端点。</p><p>【解】原式 $=\lim\limits_{n\to\infty}\dfrac1n\sum_{i=1}^{n}\sin\left(\pi\cdot\dfrac{i}{n}\right)=\displaystyle\int_0^1 \sin(\pi x)\,\mathrm{d}x$。</p><p>$$\int_0^1\sin(\pi x)\,\mathrm{d}x=\left[-\frac{\cos(\pi x)}{\pi}\right]_0^1=\frac{-\cos\pi+\cos0}{\pi}=\frac{2}{\pi}\approx0.6366.$$</p><p>【答案】$0.6366$</p><p>【易错点】① 认不出 $f(x)=\sin(\pi x)$，把 $\pi$ 丢进 $\Delta x$；② 积分 $\sin(\pi x)$ 时漏掉系数 $\dfrac1\pi$（凑微分 $\mathrm{d}(\pi x)=\pi\,\mathrm{d}x$）。</p>`
        }
      ]
    },
    {
      id: "ch5s2",
      title: "微积分基本定理",
      minutes: 40,
      concept: String.raw`<p>定积分的定义是「和式的极限」，真按定义算，例 1 那样折腾一番才得到 $\dfrac13$，显然不是长久之计。上一章的原函数能不能帮上忙？先看一个物理直觉：设 $v(t)$ 是速度，从时刻 $a$ 到时刻 $x$ 累积的路程是 $\Phi(x)=\int_a^x v(t)\,\mathrm{d}t$。路程对时间的变化率是什么？正是当前速度：$\Phi'(x)=v(x)$。也就是说，<strong>「累积量」的导数等于「被累积的函数」</strong>——积分与求导竟然互逆！把这个直觉严格化，就得到微积分基本定理，它把「面积问题」与「切线问题」这两条历史上独立发展的线索焊接在一起。</p>
<div class="def"><strong>定义 5.2（变上限积分）</strong> 设 $f(x)$ 在 $[a,b]$ 上可积，则对每个 $x\in[a,b]$，$\Phi(x)=\int_a^x f(t)\,\mathrm{d}t$ 都有定义，称为变上限积分（积分上限的函数）。注意积分变量用 $t$，上限用 $x$，两者角色不同，不可混写。</div>
<div class="thm"><strong>定理 5.5（变上限积分求导 / 原函数存在定理）</strong> 若 $f(x)$ 在 $[a,b]$ 上<strong>连续</strong>，则 $\Phi(x)=\int_a^x f(t)\,\mathrm{d}t$ 在 $[a,b]$ 上可导，且 $\Phi'(x)=f(x)$。即：连续函数必有原函数，变上限积分就是它的一个原函数。</div>
<p>证明思路：$\Phi(x+\Delta x)-\Phi(x)=\int_x^{x+\Delta x}f(t)\,\mathrm{d}t$，由积分中值定理等于 $f(\xi)\Delta x$（$\xi$ 介于 $x$ 与 $x+\Delta x$ 之间），除以 $\Delta x$ 取极限，由连续性 $f(\xi)\to f(x)$。这里「连续」用在了最后一步，条件不可省。</p>
<div class="thm"><strong>定理 5.6（一般变限积分求导公式）</strong> 设 $f$ 连续，$a(x),b(x)$ 可导且取值落在 $f$ 的连续区间内，则 $$\frac{\mathrm{d}}{\mathrm{d}x}\int_{a(x)}^{b(x)}f(t)\,\mathrm{d}t=f(b(x))\,b'(x)-f(a(x))\,a'(x).$$</div>
<div class="tip"><strong>直觉理解（口诀）</strong> 「上限代入乘上限导数，减去下限代入乘下限导数」。下限项带负号，来自 $\int_{a(x)}^{b(x)}=\int_{c}^{b(x)}-\int_{c}^{a(x)}$ 的拆分。特例：$\dfrac{\mathrm{d}}{\mathrm{d}x}\int_a^{b(x)}f(t)\,\mathrm{d}t=f(b(x))b'(x)$；$\dfrac{\mathrm{d}}{\mathrm{d}x}\int_{a(x)}^{b}f(t)\,\mathrm{d}t=-f(a(x))a'(x)$。</div>
<div class="thm"><strong>定理 5.7（牛顿-莱布尼茨公式）</strong> 若 $f(x)$ 在 $[a,b]$ 上连续，$F(x)$ 是 $f(x)$ 的任一原函数，则 $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$，常记作 $[F(x)]_a^b$。</div>
<p>证明思路：$\Phi(x)=\int_a^x f(t)\,\mathrm{d}t$ 与 $F(x)$ 都是原函数，故 $\Phi(x)=F(x)+C$。令 $x=a$ 得 $C=-F(a)$，再令 $x=b$ 即得。从此定积分计算变成「求原函数、代上下限」两步，上一章的全部积分技术都派上了用场。</p>
<p>用具体数字验证定理：取 $f(t)=2t$，则 $\Phi(x)=\int_0^x 2t\,\mathrm{d}t=x^2$，果然 $\Phi'(x)=2x=f(x)$，且 $\Phi(0)=0$。可见变上限积分是「在下限处取值为零」的那个<strong>特定</strong>原函数；而不定积分是全体原函数 $x^2+C$，两者相差一个任意常数，这正是「先积后导完全还原，先导后积差一常数」的体现。</p>
<div class="warn"><strong>易错警示</strong> ① 被积表达式里若混有上限变量 $x$（如 $\int_0^x x f(t)\,\mathrm{d}t$），必须先把 $x$ 提到积分号外再求导，否则公式用错；② 求导别忘链式法则乘 $b'(x)$、$a'(x)$，下限项别忘负号；③ 牛顿-莱布尼茨要求 $f$ 在<strong>整个闭区间</strong>上连续：$\int_{-1}^{1}\dfrac{\mathrm{d}x}{x^2}$ 不能写成 $[-1/x]_{-1}^1=-2$（被积函数在 $x=0$ 无界，这是反常积分，见第 4 节）；④ 变上限积分是函数，定积分是数，$\int_a^x f(t)\,\mathrm{d}t$ 与 $\int_a^b f(x)\,\mathrm{d}x$ 不要混为一谈。</div>
<div class="method"><strong>解题套路</strong><ol><li>变限求导：先检查被积函数是否含 $x$，含则提出或换元清除；再套「上代入乘上导，减下代入乘下导」；</li><li>变限积分求极限：多为 $\dfrac00$ 型，用洛必达法则，分子求导正是变限求导；随后配合等价无穷小（$\mathrm{e}^u-1\sim u$，$\ln(1+u)\sim u$，$\sin u\sim u$）化简；</li><li>定积分计算：求原函数（用上一章方法）→ 代上限减下限，注意符号与绝对值。</li></ol></div>`,
      examples: [
        {
          title: "例1 上下限都是函数的变限积分求导",
          problem: String.raw`<p>设 $F(x)=\displaystyle\int_{x^2}^{x^3}\mathrm{e}^{-t}\,\mathrm{d}t$，求 $F'(x)$。</p>`,
          solution: String.raw`<p>【分析】上、下限都是 $x$ 的函数，直接套一般变限求导公式：上限代入乘上限导数，减去下限代入乘下限导数。</p><p>【解】这里 $f(t)=\mathrm{e}^{-t}$，$b(x)=x^3$，$a(x)=x^2$，$b'(x)=3x^2$，$a'(x)=2x$。</p><p>$$F'(x)=\mathrm{e}^{-x^3}\cdot3x^2-\mathrm{e}^{-x^2}\cdot2x=3x^2\mathrm{e}^{-x^3}-2x\mathrm{e}^{-x^2}.$$</p><p>验算：本题原函数可求出，$F(x)=[-\mathrm{e}^{-t}]_{x^2}^{x^3}=\mathrm{e}^{-x^2}-\mathrm{e}^{-x^3}$，直接求导得 $-2x\mathrm{e}^{-x^2}+3x^2\mathrm{e}^{-x^3}$，一致。</p><p>【点评】两个易错点都在本题里：下限项的<strong>负号</strong>，以及两处<strong>链式法则</strong>（乘 $3x^2$ 与 $2x$）。若漏乘导数，会错写成 $\mathrm{e}^{-x^3}-\mathrm{e}^{-x^2}$。能直接积分时用两种方法互验，是检查的好习惯。</p>`
        },
        {
          title: "例2 变限积分求极限（洛必达 + 等价无穷小）",
          problem: String.raw`<p>求极限 $\displaystyle\lim_{x\to0}\frac{\int_0^x(\mathrm{e}^{t^2}-1)\,\mathrm{d}t}{x^3}$。</p>`,
          solution: String.raw`<p>【分析】$x\to0$ 时分子 $\to0$、分母 $\to0$，是 $\dfrac00$ 型。分子是变上限积分，求导后被积函数「原样吐出」，正好配合等价无穷小。</p><p>【解】由洛必达法则：</p><p>$$\lim_{x\to0}\frac{\int_0^x(\mathrm{e}^{t^2}-1)\,\mathrm{d}t}{x^3}=\lim_{x\to0}\frac{\mathrm{e}^{x^2}-1}{3x^2}.$$</p><p>再用等价无穷小 $\mathrm{e}^{u}-1\sim u\ (u\to0)$，取 $u=x^2$：</p><p>$$\lim_{x\to0}\frac{\mathrm{e}^{x^2}-1}{3x^2}=\lim_{x\to0}\frac{x^2}{3x^2}=\frac13.$$</p><p>【点评】这类题的固定流程：确认 $\dfrac00$ → 洛必达（分子用变限求导）→ 等价无穷小收尾。也可不用洛必达：$\mathrm{e}^{t^2}-1\sim t^2$，分子 $\approx\int_0^x t^2\,\mathrm{d}t=\dfrac{x^3}{3}$，直接看出极限 $\dfrac13$。注意分子求导结果是 $\mathrm{e}^{x^2}-1$，不是 $\mathrm{e}^{x^2}$。</p>`
        }
      ],
      exercises: [
        {
          id: "ch5s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["变限积分求导"],
          style: "期末",
          stem: String.raw`<p>$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^x \sin(t^2)\,\mathrm{d}t=$（　）。</p>`,
          options: [
            String.raw`$2x\sin(x^2)$`,
            String.raw`$\sin^2 x$`,
            String.raw`$\sin(x^2)$`,
            String.raw`$\cos(x^2)$`
          ],
          answer: 2,
          hint: String.raw`<p>上限就是 $x$ 本身，导数为 $1$，把被积函数中的 $t$ 换成 $x$ 即可。</p>`,
          solution: String.raw`<p>【思路】定理 5.5：$\dfrac{\mathrm{d}}{\mathrm{d}x}\int_0^x f(t)\,\mathrm{d}t=f(x)$。</p><p>【解】这里 $f(t)=\sin(t^2)$，故导数为 $\sin(x^2)$，选 C。A 是误把上限当成 $x^2$ 多乘了链式因子；B 把 $\sin(t^2)$ 误读成 $(\sin t)^2$；D 误对被积函数再求导。</p><p>【答案】C</p><p>【易错点】变限求导是「代入」，不是对被积函数求导，也不是先积分再求导绕一圈。</p>`
        },
        {
          id: "ch5s2q2",
          type: "choice",
          difficulty: 2,
          tags: ["变限积分求导"],
          style: "期末",
          stem: String.raw`<p>设 $F(x)=\displaystyle\int_0^{x^2}\mathrm{e}^{t}\,\mathrm{d}t$，则 $F'(1)=$（　）。</p>`,
          options: [
            String.raw`$\mathrm{e}$`,
            String.raw`$2\mathrm{e}$`,
            String.raw`$\mathrm{e}^2$`,
            String.raw`$2\mathrm{e}^2$`
          ],
          answer: 1,
          hint: String.raw`<p>上限是 $x^2$，求导要乘 $(x^2)'=2x$，再代 $x=1$。</p>`,
          solution: String.raw`<p>【思路】复合上限的变限求导：$F'(x)=\mathrm{e}^{x^2}\cdot2x$。</p><p>【解】$F'(x)=\mathrm{e}^{x^2}\cdot(x^2)'=2x\mathrm{e}^{x^2}$，代入 $x=1$ 得 $F'(1)=2\mathrm{e}$，选 B。验算：$F(x)=\mathrm{e}^{x^2}-1$，直接求导同样得 $2x\mathrm{e}^{x^2}$。</p><p>【答案】B</p><p>【易错点】漏乘链式因子 $2x$ 得 A；把 $x=1$ 代进上限后得 $\mathrm{e}^1$ 再误平方得 C。</p>`
        },
        {
          id: "ch5s2q3",
          type: "choice",
          difficulty: 2,
          tags: ["牛顿-莱布尼茨"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int_0^1 (3x^2+2x)\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac53$`,
            String.raw`$3$`,
            String.raw`$1$`,
            String.raw`$2$`
          ],
          answer: 3,
          hint: String.raw`<p>先求原函数 $x^3+x^2$，再代上限减下限。</p>`,
          solution: String.raw`<p>【思路】牛顿-莱布尼茨公式：找原函数，代入上下限。</p><p>【解】$(x^3+x^2)'=3x^2+2x$，故</p><p>$$\int_0^1(3x^2+2x)\,\mathrm{d}x=[x^3+x^2]_0^1=(1+1)-0=2,$$</p><p>选 D。</p><p>【答案】D</p><p>【易错点】原函数求错（如把 $2x$ 积成 $x^2/2$）；定积分不加常数 $C$，加了也会在相减时抵消，但书写上不应出现。</p>`
        },
        {
          id: "ch5s2q4",
          type: "choice",
          difficulty: 3,
          tags: ["变限积分求导"],
          style: "期末",
          stem: String.raw`<p>设 $F(x)=\displaystyle\int_{x^2}^{2x}\mathrm{e}^{-t}\,\mathrm{d}t$，则 $F'(x)=$（　）。</p>`,
          options: [
            String.raw`$\mathrm{e}^{-2x}-\mathrm{e}^{-x^2}$`,
            String.raw`$2\mathrm{e}^{-2x}+2x\mathrm{e}^{-x^2}$`,
            String.raw`$2\mathrm{e}^{-2x}-2x\mathrm{e}^{-x^2}$`,
            String.raw`$2x\mathrm{e}^{-x^2}-2\mathrm{e}^{-2x}$`
          ],
          answer: 2,
          hint: String.raw`<p>口诀：上代入乘上导，减去下代入乘下导。$(2x)'=2$，$(x^2)'=2x$。</p>`,
          solution: String.raw`<p>【思路】套一般公式 $f(b)b'-f(a)a'$。</p><p>【解】上限 $2x$ 代入得 $\mathrm{e}^{-2x}$，乘 $(2x)'=2$；下限 $x^2$ 代入得 $\mathrm{e}^{-x^2}$，乘 $(x^2)'=2x$，前面带负号：</p><p>$$F'(x)=2\mathrm{e}^{-2x}-2x\mathrm{e}^{-x^2},$$</p><p>选 C。A 漏了两处链式因子；B 下限项符号错；D 上下限颠倒。</p><p>【答案】C</p><p>【易错点】下限项的负号与链式因子是最常见的两个丢分点。</p>`
        },
        {
          id: "ch5s2q5",
          type: "numeric",
          answer: 6.6667,
          tolerance: 0.001,
          difficulty: 3,
          tags: ["牛顿-莱布尼茨"],
          style: "期末",
          stem: String.raw`<p>计算 $\displaystyle\int_1^4\left(\sqrt{x}+\frac{1}{\sqrt{x}}\right)\mathrm{d}x$。结果用小数作答（四舍五入保留 4 位小数）。</p>`,
          hint: String.raw`<p>写成幂函数 $x^{1/2}+x^{-1/2}$，分别用幂公式求原函数。</p>`,
          solution: String.raw`<p>【思路】幂公式 $\int x^{\alpha}\,\mathrm{d}x=\dfrac{x^{\alpha+1}}{\alpha+1}$。</p><p>【解】原函数为 $\dfrac{2}{3}x^{3/2}+2x^{1/2}$，于是</p><p>$$\int_1^4\left(x^{1/2}+x^{-1/2}\right)\mathrm{d}x=\left[\frac23 x^{3/2}+2\sqrt{x}\right]_1^4=\left(\frac{16}{3}+4\right)-\left(\frac23+2\right)=\frac{14}{3}+2=\frac{20}{3}\approx6.6667.$$</p><p>【答案】$6.6667$</p><p>【易错点】$x^{-1/2}$ 的原函数是 $2\sqrt{x}$ 而不是 $\ln$ 型（指数不是 $-1$）；$4^{3/2}=8$ 不要算成 $6$。</p>`
        },
        {
          id: "ch5s2q6",
          type: "choice",
          difficulty: 3,
          tags: ["变限积分求极限"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\lim_{x\to0}\frac{\int_0^x \ln(1+t)\,\mathrm{d}t}{x^2}=$（　）。</p>`,
          options: [
            String.raw`$0$`,
            String.raw`$\dfrac12$`,
            String.raw`$1$`,
            String.raw`$2$`
          ],
          answer: 1,
          hint: String.raw`<p>$\dfrac00$ 型，洛必达后分子变为 $\ln(1+x)$，再用等价无穷小。</p>`,
          solution: String.raw`<p>【思路】变限积分求极限的标准流程：洛必达 + 等价无穷小。</p><p>【解】$$\lim_{x\to0}\frac{\int_0^x\ln(1+t)\,\mathrm{d}t}{x^2}\overset{\text{洛必达}}{=}\lim_{x\to0}\frac{\ln(1+x)}{2x}=\lim_{x\to0}\frac{x}{2x}=\frac12,$$</p><p>其中用了 $\ln(1+x)\sim x$。选 B。</p><p>【答案】B</p><p>【易错点】分母 $x^2$ 求导是 $2x$，漏掉系数 $2$ 会错选 C；分子求导是 $\ln(1+x)$，不要对被积函数再求导。</p>`
        },
        {
          id: "ch5s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["变限积分求导"],
          style: "考研",
          stem: String.raw`<p>设 $f(x)$ 连续，$F(x)=\displaystyle\int_0^x (x-t)f(t)\,\mathrm{d}t$，则 $F''(x)=$（　）。</p>`,
          options: [
            String.raw`$f(x)$`,
            String.raw`$xf(x)$`,
            String.raw`$\displaystyle\int_0^x f(t)\,\mathrm{d}t$`,
            String.raw`$2f(x)+xf'(x)$`
          ],
          answer: 0,
          hint: String.raw`<p>被积表达式含 $x$，先把 $(x-t)$ 拆开、将 $x$ 提出积分号，再逐项求导。</p>`,
          solution: String.raw`<p>【思路】含参变量 $x$ 的变限积分：先拆项提因子，化为标准变限积分。</p><p>【解】$F(x)=x\displaystyle\int_0^x f(t)\,\mathrm{d}t-\int_0^x tf(t)\,\mathrm{d}t$。求导（第一项用乘积法则）：</p><p>$$F'(x)=\int_0^x f(t)\,\mathrm{d}t+xf(x)-xf(x)=\int_0^x f(t)\,\mathrm{d}t,$$</p><p>再求导得 $F''(x)=f(x)$，选 A。</p><p>【答案】A</p><p>【易错点】① 不拆项直接「代入」得 $(x-x)f(x)=0$，荒谬；② D 是对含 $x$ 的被积函数硬套公式且假设了 $f$ 可导（题设只给连续）。</p>`
        },
        {
          id: "ch5s2q8",
          type: "numeric",
          answer: 0.5,
          difficulty: 4,
          tags: ["变限积分求导", "定积分计算"],
          style: "考研",
          stem: String.raw`<p>设 $f(x)$ 在 $[0,1]$ 上连续，且 $\displaystyle\int_0^1 f(x)\,\mathrm{d}x=1$，求 $\displaystyle\int_0^1 f(x)\left[\int_x^1 f(t)\,\mathrm{d}t\right]\mathrm{d}x$。结果用小数作答。</p>`,
          hint: String.raw`<p>令 $F(x)=\int_x^1 f(t)\,\mathrm{d}t$，则 $F'(x)=-f(x)$，把积分凑成 $F'F$ 的形式。</p>`,
          solution: String.raw`<p>【思路】内层积分是变下限积分，它的导数恰好与外层 $f(x)$ 挂钩——凑微分。</p><p>【解】令 $F(x)=\displaystyle\int_x^1 f(t)\,\mathrm{d}t$，则 $F'(x)=-f(x)$，且 $F(0)=\displaystyle\int_0^1 f=1$，$F(1)=0$。于是</p><p>$$\int_0^1 f(x)F(x)\,\mathrm{d}x=-\int_0^1 F'(x)F(x)\,\mathrm{d}x=-\left[\frac{F^2(x)}{2}\right]_0^1=\frac{F^2(0)-F^2(1)}{2}=\frac12.$$</p><p>【答案】$0.5$</p><p>【易错点】变下限求导漏负号；看不出「$f(x)\,\mathrm{d}x=-\mathrm{d}F$」的凑微分结构。本题与 $f$ 的具体形式无关，只依赖总积分值。</p>`
        }
      ]
    },
    {
      id: "ch5s3",
      title: "定积分的换元与分部",
      minutes: 40,
      concept: String.raw`<p>有了牛顿-莱布尼茨公式，定积分计算原则上归结为求原函数。但定积分有自己的「地利」：上下限是具体的数，换元后<strong>不必再换回原变量</strong>，直接代新限即可；对称区间上奇偶性还能让积分直接「归零」或「减半」。本节把上一章的换元、分部两大技术移植到定积分，并补充几个定积分独有的高效结论。</p>
<div class="thm"><strong>定理 5.8（定积分换元法）</strong> 设 $f(x)$ 在 $[a,b]$ 上连续，$x=\varphi(t)$ 满足：① $\varphi(\alpha)=a$，$\varphi(\beta)=b$；② $\varphi(t)$ 在 $[\alpha,\beta]$（或 $[\beta,\alpha]$）上有连续导数，且值域不超出 $f$ 的连续范围。则 $$\int_a^b f(x)\,\mathrm{d}x=\int_{\alpha}^{\beta}f(\varphi(t))\,\varphi'(t)\,\mathrm{d}t.$$</div>
<div class="warn"><strong>易错警示（换元必换限）</strong> ① 换元的同时<strong>必须把上下限换成新变量的对应值</strong>，这是定积分换元与不定积分换元的最大区别；换了限就<strong>不必回代</strong>原变量。② 凑微分 $\mathrm{d}(g(x))$ 本质上也是换元 $u=g(x)$，同样要换限。③ 新限的顺序由 $\varphi(\alpha)=a,\varphi(\beta)=b$ 决定，可能 $\alpha>\beta$，不要擅自交换。④ 换元函数要在区间上性质良好：例如 $x=\dfrac1t$ 不能用在含 $0$ 的区间上。</div>
<div class="thm"><strong>定理 5.9（偶倍奇零）</strong> 设 $f(x)$ 在 $[-a,a]$ 上连续。若 $f$ 为奇函数，则 $\int_{-a}^{a}f(x)\,\mathrm{d}x=0$；若 $f$ 为偶函数，则 $\int_{-a}^{a}f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x$。</div>
<div class="tip"><strong>直觉理解</strong> 奇函数图形关于原点对称，$x$ 轴上下两块面积恰好抵消；偶函数关于 $y$ 轴对称，左右两块相等。使用前提缺一不可：<strong>区间对称</strong> + <strong>整个被积函数</strong>具有奇偶性。例如 $x^3\cos x$ 是奇函数（奇×偶），$x^2\sin x$ 也是奇函数（偶×奇）；而 $\int_{-1}^{1}(x^3+1)\,\mathrm{d}x=2\ne0$，因为 $x^3+1$ 非奇非偶。另一常用结论——周期性：若 $f$ 以 $T$ 为周期且连续，则对任意 $a$，$\int_a^{a+T}f(x)\,\mathrm{d}x=\int_0^T f(x)\,\mathrm{d}x$，即「一个周期上的积分与起点无关」。</div>
<div class="thm"><strong>定理 5.10（定积分分部积分法）</strong> 设 $u(x),v(x)$ 在 $[a,b]$ 上有连续导数，则 $$\int_a^b u\,\mathrm{d}v=[uv]_a^b-\int_a^b v\,\mathrm{d}u.$$</div>
<p>与不定积分完全同构，只是边界项 $[uv]_a^b$ 要<strong>当场代数求值</strong>。选 $u$ 的口诀仍是「反幂指三」：反三角、幂函数、指数、三角，排在前面的优先作 $u$（求导后变简单），剩下的凑进 $\mathrm{d}v$。例如 $\int x\mathrm{e}^{2x}\,\mathrm{d}x$ 取 $u=x$；$\int x\ln x\,\mathrm{d}x$ 取 $u=\ln x$。</p>
<div class="thm"><strong>定理 5.11（华里士公式 / 点火公式）</strong> 对正整数 $n$，$$\int_0^{\pi/2}\sin^n x\,\mathrm{d}x=\int_0^{\pi/2}\cos^n x\,\mathrm{d}x=\begin{cases}\dfrac{(n-1)!!}{n!!}\cdot\dfrac{\pi}{2},&n\text{ 为偶数},\\[2mm]\dfrac{(n-1)!!}{n!!},&n\text{ 为奇数}.\end{cases}$$ 其中 $n!!$ 表示双阶乘（隔一个乘一个），如 $5!!=5\times3\times1$，$6!!=6\times4\times2$。</div>
<p>记忆：从 $\dfrac{n-1}{n}$ 开始「隔一乘一」往下走，偶数次幂最后乘 $\dfrac{\pi}{2}$，奇数次幂最后乘 $1$。例如 $\int_0^{\pi/2}\sin^4x\,\mathrm{d}x=\dfrac34\cdot\dfrac12\cdot\dfrac{\pi}{2}=\dfrac{3\pi}{16}$，$\int_0^{\pi/2}\sin^5x\,\mathrm{d}x=\dfrac45\cdot\dfrac23=\dfrac{8}{15}$。注意公式只适用于区间 $[0,\pi/2]$；$[0,\pi]$ 上可用对称性化归。</p>
<div class="thm"><strong>定理 5.12（消去因子 $x$ 的公式）</strong> 设 $f$ 连续，则 $$\int_0^{\pi}x\,f(\sin x)\,\mathrm{d}x=\frac{\pi}{2}\int_0^{\pi}f(\sin x)\,\mathrm{d}x.$$</div>
<p>证明只需换元 $x=\pi-t$：$\sin(\pi-t)=\sin t$，得 $I=\int_0^{\pi}(\pi-t)f(\sin t)\,\mathrm{d}t=\pi\int_0^{\pi}f(\sin x)\,\mathrm{d}x-I$，移项即得。它的作用是<strong>把碍事的因子 $x$ 换成常数 $\dfrac{\pi}{2}$</strong>，是考研高频技巧。</p>
<div class="method"><strong>解题套路</strong><ol><li>先看区间：对称区间先拆奇偶部分，能归零归零、能减半减半；</li><li>含根式 $\sqrt{a^2-x^2}$、$\sqrt{x}$ 等想换元（三角代换、根式代换），<strong>换元同时换限</strong>；</li><li>乘积型（幂×指、幂×三、幂×对数、反三角）用分部，边界项当场算数；</li><li>$[0,\pi/2]$ 上的 $\sin^n,\cos^n$ 直接点火；$[0,\pi]$ 上带因子 $x$ 且其余部分只含 $\sin x$，用定理 5.12。</li></ol></div>`,
      examples: [
        {
          title: "例1 根式代换：换元必换限",
          problem: String.raw`<p>计算 $\displaystyle\int_0^4 \frac{\mathrm{d}x}{1+\sqrt{x}}$。</p>`,
          solution: String.raw`<p>【分析】碍事的是 $\sqrt{x}$，令 $t=\sqrt{x}$ 把它整体换掉。注意 $x$ 从 $0$ 到 $4$ 时 $t$ 从 $0$ 到 $2$，限要跟着换。</p><p>【解】令 $t=\sqrt{x}$，则 $x=t^2$，$\mathrm{d}x=2t\,\mathrm{d}t$；$x=0\Rightarrow t=0$，$x=4\Rightarrow t=2$。</p><p>$$\int_0^4\frac{\mathrm{d}x}{1+\sqrt{x}}=\int_0^2\frac{2t}{1+t}\,\mathrm{d}t=2\int_0^2\left(1-\frac{1}{1+t}\right)\mathrm{d}t=2\big[t-\ln(1+t)\big]_0^2=4-2\ln3.$$</p><p>【点评】三个得分点：① $\mathrm{d}x=2t\,\mathrm{d}t$ 别漏因子；② 上下限换成 $0,2$；③ 假分式 $\dfrac{2t}{1+t}$ 先拆成 $2-\dfrac{2}{1+t}$ 再积分。换了限之后<strong>不需要</strong>把 $t$ 换回 $\sqrt{x}$。数值上 $4-2\ln3\approx1.803$，为正且小于区间长 $4$（被积函数不超过 $1$），合理。</p>`
        },
        {
          title: "例2 公式 + 换元组合：含因子 x 的三角积分",
          problem: String.raw`<p>计算 $\displaystyle\int_0^{\pi}\frac{x\sin x}{1+\cos^2 x}\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】因子 $x$ 与 $\sin x,\cos^2x$ 混在一起，直接分部会越积越繁。注意到除 $x$ 外其余部分是 $f(\sin x)$ 型（$\cos^2x=1-\sin^2x$），用定理 5.12 先把 $x$ 换成常数 $\dfrac{\pi}{2}$。</p><p>【解】$$I=\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac{\pi}{2}\int_0^{\pi}\frac{\sin x}{1+\cos^2x}\,\mathrm{d}x.$$</p><p>对右端积分令 $u=\cos x$，$\mathrm{d}u=-\sin x\,\mathrm{d}x$；$x=0\Rightarrow u=1$，$x=\pi\Rightarrow u=-1$：</p><p>$$\int_0^{\pi}\frac{\sin x}{1+\cos^2x}\,\mathrm{d}x=\int_{1}^{-1}\frac{-\mathrm{d}u}{1+u^2}=\int_{-1}^{1}\frac{\mathrm{d}u}{1+u^2}=[\arctan u]_{-1}^{1}=\frac{\pi}{4}-\left(-\frac{\pi}{4}\right)=\frac{\pi}{2}.$$</p><p>故 $I=\dfrac{\pi}{2}\cdot\dfrac{\pi}{2}=\dfrac{\pi^2}{4}$。</p><p>【点评】本题是「公式降难度 + 换元算到底」的经典组合。换元后限从 $1$ 到 $-1$（顺序反了），利用负号翻转上下限是标准动作，切勿擅自对调而丢符号。$\arctan(\pm1)=\pm\dfrac{\pi}{4}$ 要熟。</p>`
        }
      ],
      exercises: [
        {
          id: "ch5s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["偶倍奇零"],
          style: "概念",
          stem: String.raw`<p>下列积分中，能直接由「奇函数在对称区间上积分为零」得出值为 $0$ 的是（　）。</p>`,
          options: [
            String.raw`$\displaystyle\int_{-1}^{1}(x^3+1)\,\mathrm{d}x$`,
            String.raw`$\displaystyle\int_{-1}^{2}x^3\,\mathrm{d}x$`,
            String.raw`$\displaystyle\int_{-1}^{1}x^2\sin x\,\mathrm{d}x$`,
            String.raw`$\displaystyle\int_{0}^{1}x^3\,\mathrm{d}x$`
          ],
          answer: 2,
          hint: String.raw`<p>两个条件都要查：区间是否关于原点对称？整个被积函数是否为奇函数？</p>`,
          solution: String.raw`<p>【思路】偶倍奇零的前提：对称区间 + 被积函数为奇函数。</p><p>【解】A：$x^3+1$ 非奇非偶，积分值为 $2$；B：区间 $[-1,2]$ 不对称；C：$x^2$ 偶、$\sin x$ 奇，乘积为奇，区间对称，积分为 $0$；D：区间不对称且值为 $\dfrac14$。选 C。</p><p>【答案】C</p><p>【易错点】见到 $x^3$ 就喊「奇零」，不管旁边还加了什么、区间是否对称。</p>`
        },
        {
          id: "ch5s3q2",
          type: "choice",
          difficulty: 2,
          tags: ["偶倍奇零"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int_{-1}^{1}(x^2+x^3)\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$0$`,
            String.raw`$\dfrac23$`,
            String.raw`$\dfrac43$`,
            String.raw`$\dfrac13$`
          ],
          answer: 1,
          hint: String.raw`<p>拆成偶部 $x^2$ 与奇部 $x^3$，分别用偶倍、奇零。</p>`,
          solution: String.raw`<p>【思路】对称区间上先按奇偶性拆项。</p><p>【解】$x^3$ 为奇函数，$\int_{-1}^{1}x^3\,\mathrm{d}x=0$；$x^2$ 为偶函数，$\int_{-1}^{1}x^2\,\mathrm{d}x=2\int_0^1 x^2\,\mathrm{d}x=2\times\dfrac13=\dfrac23$。合计 $\dfrac23$，选 B。</p><p>【答案】B</p><p>【易错点】把整个 $x^2+x^3$ 当奇函数得 $0$（A），或偶倍时忘乘 $2$ 得 $\dfrac13$（D）。</p>`
        },
        {
          id: "ch5s3q3",
          type: "numeric",
          answer: 1,
          difficulty: 2,
          tags: ["分部积分"],
          style: "期末",
          stem: String.raw`<p>计算 $\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$。结果用数值作答。</p>`,
          hint: String.raw`<p>分部积分：$u=\ln x$，$\mathrm{d}v=\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【思路】对数函数单独出现时，把 $\mathrm{d}x$ 看作 $\mathrm{d}v$ 做分部。</p><p>【解】取 $u=\ln x$，$v=x$：</p><p>$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=[x\ln x]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}x\cdot\frac1x\,\mathrm{d}x=(\mathrm{e}\cdot1-0)-(\mathrm{e}-1)=1.$$</p><p>【答案】$1$</p><p>【易错点】边界项 $[x\ln x]_1^{\mathrm{e}}=\mathrm{e}$ 中 $\ln1=0$；剩余积分 $\int_1^{\mathrm{e}}1\,\mathrm{d}x=\mathrm{e}-1$ 不是 $\mathrm{e}$。</p>`
        },
        {
          id: "ch5s3q4",
          type: "choice",
          difficulty: 3,
          tags: ["换元积分"],
          style: "期末",
          stem: String.raw`<p>用换元法计算 $\displaystyle\int_0^1\sqrt{1-x^2}\,\mathrm{d}x$，正确的结果是（　）。</p>`,
          options: [
            String.raw`$\dfrac{\pi}{2}$`,
            String.raw`$\dfrac12$`,
            String.raw`$\dfrac{\pi}{8}$`,
            String.raw`$\dfrac{\pi}{4}$`
          ],
          answer: 3,
          hint: String.raw`<p>令 $x=\sin t$，限变为 $0$ 到 $\pi/2$，被积式化为 $\cos^2 t$。</p>`,
          solution: String.raw`<p>【思路】$\sqrt{1-x^2}$ 提示三角代换 $x=\sin t$。</p><p>【解】令 $x=\sin t$，$\mathrm{d}x=\cos t\,\mathrm{d}t$；$x=0\Rightarrow t=0$，$x=1\Rightarrow t=\dfrac{\pi}{2}$。在 $[0,\pi/2]$ 上 $\sqrt{1-\sin^2t}=\cos t\ge0$，故</p><p>$$\int_0^1\sqrt{1-x^2}\,\mathrm{d}x=\int_0^{\pi/2}\cos^2t\,\mathrm{d}t=\frac12\cdot\frac{\pi}{2}=\frac{\pi}{4},$$</p><p>最后一步用了点火公式（$n=2$：$\dfrac12\cdot\dfrac{\pi}{2}$）。选 D。几何验证：这是单位圆在第一象限的面积 $\dfrac{\pi}{4}$。</p><p>【答案】D</p><p>【易错点】① 换元不换限；② $\cos^2t$ 的积分漏掉 $\dfrac12$ 得 $\dfrac{\pi}{2}$（A）。</p>`
        },
        {
          id: "ch5s3q5",
          type: "numeric",
          answer: 0.5333,
          tolerance: 0.001,
          difficulty: 3,
          tags: ["华里士公式"],
          style: "期末",
          stem: String.raw`<p>利用华里士公式计算 $\displaystyle\int_0^{\pi/2}\sin^5 x\,\mathrm{d}x$。结果用小数作答（四舍五入保留 4 位小数）。</p>`,
          hint: String.raw`<p>$n=5$ 为奇数：从 $\dfrac45$ 开始隔一乘一，最后不乘 $\pi/2$。</p>`,
          solution: String.raw`<p>【思路】点火公式：奇数次幂 $\dfrac{(n-1)!!}{n!!}$。</p><p>【解】$$\int_0^{\pi/2}\sin^5x\,\mathrm{d}x=\frac45\cdot\frac23\cdot1=\frac{8}{15}\approx0.5333.$$</p><p>【答案】$0.5333$</p><p>【易错点】奇数次幂末尾误乘 $\dfrac{\pi}{2}$；或把 $\dfrac45\cdot\dfrac23$ 算成 $\dfrac{6}{15}$。$\dfrac{8}{15}=0.53333\cdots$。</p>`
        },
        {
          id: "ch5s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["分部积分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int_0^1 x\mathrm{e}^{2x}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{\mathrm{e}^2+1}{4}$`,
            String.raw`$\dfrac{\mathrm{e}^2-1}{4}$`,
            String.raw`$\dfrac{\mathrm{e}^2}{2}$`,
            String.raw`$\dfrac{\mathrm{e}^2+1}{2}$`
          ],
          answer: 0,
          hint: String.raw`<p>$u=x$，$\mathrm{d}v=\mathrm{e}^{2x}\mathrm{d}x$，则 $v=\dfrac12\mathrm{e}^{2x}$，注意凑微分的系数。</p>`,
          solution: String.raw`<p>【思路】幂×指，分部：幂函数作 $u$。</p><p>【解】$$\int_0^1 x\mathrm{e}^{2x}\,\mathrm{d}x=\left[\frac{x\mathrm{e}^{2x}}{2}\right]_0^1-\frac12\int_0^1\mathrm{e}^{2x}\,\mathrm{d}x=\frac{\mathrm{e}^2}{2}-\frac12\cdot\frac{\mathrm{e}^2-1}{2}=\frac{\mathrm{e}^2+1}{4}.$$</p><p>选 A。数值约 $2.097$。</p><p>【答案】A</p><p>【易错点】$\int\mathrm{e}^{2x}\,\mathrm{d}x=\dfrac12\mathrm{e}^{2x}$，两处系数 $\dfrac12$ 漏一处就错；边界项在 $0$ 处为 $0$。</p>`
        },
        {
          id: "ch5s3q7",
          type: "choice",
          difficulty: 4,
          tags: ["定积分恒等式", "华里士公式"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int_0^{\pi}x\sin^3 x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac43$`,
            String.raw`$\dfrac{\pi}{3}$`,
            String.raw`$\dfrac{2\pi}{3}$`,
            String.raw`$\dfrac{4\pi}{3}$`
          ],
          answer: 2,
          hint: String.raw`<p>先用 $\int_0^{\pi}xf(\sin x)\,\mathrm{d}x=\dfrac{\pi}{2}\int_0^{\pi}f(\sin x)\,\mathrm{d}x$ 消去 $x$，再用对称性化到 $[0,\pi/2]$ 点火。</p>`,
          solution: String.raw`<p>【思路】因子 $x$ 用定理 5.12 换成常数；$\sin^3x$ 关于 $x=\dfrac{\pi}{2}$ 对称。</p><p>【解】$$I=\frac{\pi}{2}\int_0^{\pi}\sin^3x\,\mathrm{d}x=\frac{\pi}{2}\cdot2\int_0^{\pi/2}\sin^3x\,\mathrm{d}x=\pi\cdot\frac23=\frac{2\pi}{3}.$$</p><p>其中 $\int_0^{\pi/2}\sin^3x\,\mathrm{d}x=\dfrac23$（点火，$n=3$）。选 C。</p><p>【答案】C</p><p>【易错点】① 忘乘 $\dfrac{\pi}{2}$ 得 $\dfrac43$（A）；② $\int_0^{\pi}\sin^3x\,\mathrm{d}x=\dfrac43$，是 $[0,\pi/2]$ 上值的 $2$ 倍，对称化时系数弄错得 D。</p>`
        },
        {
          id: "ch5s3q8",
          type: "choice",
          difficulty: 4,
          tags: ["分部积分", "换元积分"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int_0^1\arcsin x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{\pi}{2}$`,
            String.raw`$\dfrac{\pi}{2}-1$`,
            String.raw`$1-\dfrac{\pi}{2}$`,
            String.raw`$\dfrac{\pi}{4}$`
          ],
          answer: 1,
          hint: String.raw`<p>分部：$u=\arcsin x$，$\mathrm{d}v=\mathrm{d}x$；剩余积分用凑微分 $\mathrm{d}(1-x^2)$。</p>`,
          solution: String.raw`<p>【思路】反三角函数积分的标准动作：分部把它求导成有理式。</p><p>【解】$$\int_0^1\arcsin x\,\mathrm{d}x=[x\arcsin x]_0^1-\int_0^1\frac{x}{\sqrt{1-x^2}}\,\mathrm{d}x=\frac{\pi}{2}-\int_0^1\frac{x}{\sqrt{1-x^2}}\,\mathrm{d}x.$$</p><p>对后一项：$\displaystyle\int_0^1\frac{x}{\sqrt{1-x^2}}\,\mathrm{d}x=\left[-\sqrt{1-x^2}\right]_0^1=0-(-1)=1$。</p><p>故原式 $=\dfrac{\pi}{2}-1\approx0.571$，选 B。</p><p>【答案】B</p><p>【易错点】① $[-\sqrt{1-x^2}]_0^1$ 的符号：下限代入得 $-1$，相减后是 $+1$，弄反得 C；② 只算边界项漏掉剩余积分得 A。本题也可令 $x=\sin t$ 化为 $\int_0^{\pi/2}t\cos t\,\mathrm{d}t$ 分部，结果一致。</p>`
        }
      ]
    },
    {
      id: "ch5s4",
      title: "反常积分",
      minutes: 35,
      concept: String.raw`<p>定积分要求区间有限、函数有界。但物理与概率中常出现「无穷长区域」或「无限高的尖峰」：曲线 $y=\dfrac{1}{x^2}$ 从 $x=1$ 向右无限延伸，它与 $x$ 轴之间的面积是有限的吗？算一下：$\int_1^b\dfrac{\mathrm{d}x}{x^2}=1-\dfrac1b\to1$，面积竟恰好是 $1$！而换成 $y=\dfrac1x$，$\int_1^b\dfrac{\mathrm{d}x}{x}=\ln b\to+\infty$，面积无穷。两条长得差不多的曲线，一个面积有限一个无限——差别在哪？这正是反常积分要研究的问题：<strong>把「无限」纳入积分，用极限判断收敛还是发散</strong>。</p>
<div class="def"><strong>定义 5.3（无穷限反常积分）</strong> 设 $f$ 在 $[a,+\infty)$ 上连续，定义 $\int_a^{+\infty}f(x)\,\mathrm{d}x=\lim\limits_{b\to+\infty}\int_a^b f(x)\,\mathrm{d}x$。极限存在称<strong>收敛</strong>，否则称<strong>发散</strong>。类似定义 $\int_{-\infty}^b$。而 $\int_{-\infty}^{+\infty}f\,\mathrm{d}x$ 必须拆成 $\int_{-\infty}^{c}+\int_c^{+\infty}$，<strong>两段都收敛</strong>才算收敛。</div>
<div class="def"><strong>定义 5.4（瑕积分 / 无界函数反常积分）</strong> 若 $f$ 在 $x=b$ 附近无界（称 $b$ 为<strong>瑕点</strong>），定义 $\int_a^b f(x)\,\mathrm{d}x=\lim\limits_{\varepsilon\to0^+}\int_a^{b-\varepsilon}f(x)\,\mathrm{d}x$；瑕点在下限 $a$ 时类似取 $\int_{a+\varepsilon}^b$。若瑕点 $c$ 在区间<strong>内部</strong>，必须拆成 $\int_a^c+\int_c^b$，两段都收敛才收敛。</div>
<div class="thm"><strong>定理 5.13（$p$-积分敛散性，必背）</strong> ① 无穷限：$\int_1^{+\infty}\dfrac{\mathrm{d}x}{x^p}$ 当 $p>1$ 时收敛（值为 $\dfrac{1}{p-1}$），$p\le1$ 时发散；② 瑕积分（瑕点 $0$）：$\int_0^1\dfrac{\mathrm{d}x}{x^p}$ 当 $p<1$ 时收敛（值为 $\dfrac{1}{1-p}$），$p\ge1$ 时发散。</div>
<div class="tip"><strong>直觉理解（记忆口诀）</strong> 无穷远处要「衰减得够快」：$p>1$ 才收敛；瑕点附近要「爆炸得够慢」：$p<1$ 才收敛。方向正好相反，可记「无穷大 $1$ 收敛，瑕点小于 $1$ 收敛」。推论：$\int_0^{+\infty}\dfrac{\mathrm{d}x}{x^p}$ 对任何 $p$ 都发散——因为在 $0$ 端与 $\infty$ 端的要求（$p<1$ 与 $p>1$）不可能同时满足，必须拆开各查各的。</div>
<div class="thm"><strong>定理 5.14（比较判别法）</strong> 设 $0\le f(x)\le g(x)$。① 若 $\int g$ 收敛，则 $\int f$ 收敛；② 若 $\int f$ 发散，则 $\int g$ 发散。极限形式：若 $\lim\dfrac{f(x)}{g(x)}=l\in(0,+\infty)$（在无穷远处或瑕点处取极限），则两者同敛散。常拿 $\dfrac{1}{x^p}$ 或 $\mathrm{e}^{-x}$ 作比较对象。</div>
<p>举例：判断 $\int_1^{+\infty}\dfrac{\mathrm{d}x}{x^2+x}$。因 $0\le\dfrac{1}{x^2+x}\le\dfrac{1}{x^2}$，而 $\int_1^{+\infty}\dfrac{\mathrm{d}x}{x^2}$ 收敛，由比较判别法知原积分收敛。选比较对象的要领是「抓大头」：$x\to+\infty$ 时分母只留增长最快的 $x^2$，即 $\dfrac{1}{x^2+x}\sim\dfrac{1}{x^2}$，故极限形式同样适用；在瑕点附近则抓「爆炸最快」的因子。</p>
<div class="def"><strong>定义 5.5（$\Gamma$ 函数简介）</strong> $\Gamma(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x\ (s>0)$。它收敛，且满足递推 $\Gamma(s+1)=s\,\Gamma(s)$，从而 $\Gamma(n+1)=n!$；特别地 $\Gamma\left(\dfrac12\right)=\sqrt{\pi}$。它是阶乘向实数的推广，概率论中处处可见。</div>
<div class="warn"><strong>易错警示</strong> ① 见到瑕点绝不能直接套牛顿-莱布尼茨：$\int_{-1}^{1}\dfrac{\mathrm{d}x}{x^2}$ 若写成 $\left[-\dfrac1x\right]_{-1}^1=-2$ 就大错特错——被积函数恒正，积分怎能是负数？真相是 $x=0$ 为瑕点，积分发散。② $\int_{-\infty}^{+\infty}x\,\mathrm{d}x$ 发散，不能因「奇函数对称」就说等于 $0$：两段各自发散，「正负抵消」不合法。③ 瑕点可能藏在区间内部或端点（$\ln x$ 在 $0$ 处、$\dfrac{1}{(x-1)^2}$ 在 $x=1$ 处），先找瑕点再动笔。④ $p$-积分两个结论的 $p$ 方向相反，别记混。</div>
<div class="method"><strong>解题套路</strong><ol><li>先审查：积分限是否无穷？被积函数在区间内（含端点）是否有无界点？有则按反常积分处理；</li><li>多个「反常点」必须逐一拆开，每段独立取极限，全收敛才收敛；</li><li>判敛散优先套 $p$-积分结论或比较判别法（抓主要部分：$x\to\infty$ 看衰减阶，$x\to$ 瑕点看爆炸阶）；</li><li>求值则先算有限区间定积分（换元、分部照常），再取极限；含 $x^n\mathrm{e}^{-x}$ 的无穷积分想 $\Gamma$ 函数。</li></ol></div>`,
      examples: [
        {
          title: "例1 无穷限反常积分求值（分部 + 极限）",
          problem: String.raw`<p>计算 $\displaystyle\int_0^{+\infty}x\mathrm{e}^{-x}\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】上限无穷，先算 $\int_0^b$，再令 $b\to+\infty$。有限区间上是幂×指，用分部。</p><p>【解】对有限上限 $b$：</p><p>$$\int_0^b x\mathrm{e}^{-x}\,\mathrm{d}x=[-x\mathrm{e}^{-x}]_0^b+\int_0^b\mathrm{e}^{-x}\,\mathrm{d}x=-b\mathrm{e}^{-b}+1-\mathrm{e}^{-b}=1-(b+1)\mathrm{e}^{-b}.$$</p><p>令 $b\to+\infty$，由指数衰减快于多项式增长（洛必达可证 $\lim\limits_{b\to+\infty}\dfrac{b+1}{\mathrm{e}^b}=0$）：</p><p>$$\int_0^{+\infty}x\mathrm{e}^{-x}\,\mathrm{d}x=\lim_{b\to+\infty}\left[1-(b+1)\mathrm{e}^{-b}\right]=1.$$</p><p>【点评】用 $\Gamma$ 函数秒验：本积分即 $\Gamma(2)=1!=1$。一般地 $\int_0^{+\infty}x^n\mathrm{e}^{-x}\,\mathrm{d}x=n!$。书写时必须保留极限过程，直接写「$[-x\mathrm{e}^{-x}-\mathrm{e}^{-x}]_0^{+\infty}$」而不说明极限会被扣过程分。</p>`
        },
        {
          title: "例2 瑕点在区间内部：先拆再判",
          problem: String.raw`<p>讨论 $\displaystyle\int_0^2\frac{\mathrm{d}x}{(x-1)^2}$ 的敛散性；若收敛则求值。</p>`,
          solution: String.raw`<p>【分析】被积函数在 $x=1$ 处无界，瑕点在区间<strong>内部</strong>，必须拆成 $\int_0^1+\int_1^2$ 分别考察。直接套牛顿-莱布尼茨是典型陷阱。</p><p>【解】考察左段：$x=1$ 是瑕点，</p><p>$$\int_0^{1-\varepsilon}\frac{\mathrm{d}x}{(x-1)^2}=\left[-\frac{1}{x-1}\right]_0^{1-\varepsilon}=\frac{1}{\varepsilon}-1\xrightarrow{\varepsilon\to0^+}+\infty,$$</p><p>左段发散，故原积分<strong>发散</strong>（无需再算右段）。</p><p>【对比错误做法】若无视瑕点直接写 $\left[-\dfrac{1}{x-1}\right]_0^2=-1-1=-2$，得到负值——但被积函数恒正，面积不可能为负，矛盾正说明公式用错了：牛顿-莱布尼茨要求被积函数在闭区间上连续，这里 $x=1$ 处无界，条件不满足。</p><p>【点评】「恒正函数的积分算出负数」是发现瑕点漏查的警报器。本题也可用 $p$-结论秒杀：瑕点处被积函数是 $\dfrac{1}{(x-1)^2}$，$p=2\ge1$，发散。</p>`
        }
      ],
      exercises: [
        {
          id: "ch5s4q1",
          type: "choice",
          difficulty: 1,
          tags: ["无穷限反常积分"],
          style: "期末",
          stem: String.raw`<p>反常积分 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}$（　）。</p>`,
          options: [
            String.raw`收敛，值为 $1$`,
            String.raw`收敛，值为 $0$`,
            String.raw`发散`,
            String.raw`收敛，值为 $2$`
          ],
          answer: 0,
          hint: String.raw`<p>先算 $\int_1^b$，再令 $b\to+\infty$；或直接用 $p$-积分结论。</p>`,
          solution: String.raw`<p>【思路】$p=2>1$，收敛；值用极限算。</p><p>【解】$\int_1^b x^{-2}\,\mathrm{d}x=\left[-\dfrac1x\right]_1^b=1-\dfrac1b\to1$，故收敛且值为 $1$，选 A。B 是把「被积函数趋于 $0$」误当积分值；$p=2>1$ 故不发散。</p><p>【答案】A</p><p>【易错点】被积函数趋于 $0$ 不代表积分值为 $0$，也不保证收敛（对比 $\dfrac1x$）。</p>`
        },
        {
          id: "ch5s4q2",
          type: "choice",
          difficulty: 2,
          tags: ["p-积分"],
          style: "期末",
          stem: String.raw`<p>下列反常积分中收敛的是（　）。</p>`,
          options: [
            String.raw`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{\sqrt{x}}$`,
            String.raw`$\displaystyle\int_0^1\frac{\mathrm{d}x}{x^2}$`,
            String.raw`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^{3/2}}$`,
            String.raw`$\displaystyle\int_0^1\frac{\mathrm{d}x}{x}$`
          ],
          answer: 2,
          hint: String.raw`<p>无穷限看 $p>1$，瑕点看 $p<1$，逐个对号。</p>`,
          solution: String.raw`<p>【思路】套 $p$-积分结论。</p><p>【解】A：无穷限 $p=\dfrac12\le1$，发散；B：瑕点 $0$，$p=2\ge1$，发散；C：无穷限 $p=\dfrac32>1$，收敛（值为 $2$）；D：瑕点 $0$，$p=1\ge1$，发散。选 C。</p><p>【答案】C</p><p>【易错点】把两个 $p$ 结论的方向记混：无穷限要 $p$ 大，瑕点要 $p$ 小；$p=1$ 两端都发散。</p>`
        },
        {
          id: "ch5s4q3",
          type: "numeric",
          answer: 2,
          difficulty: 2,
          tags: ["瑕积分"],
          style: "期末",
          stem: String.raw`<p>计算瑕积分 $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{x}}$（瑕点为 $x=0$）。结果用数值作答。</p>`,
          hint: String.raw`<p>先算 $\int_{\varepsilon}^1$，再令 $\varepsilon\to0^+$；$p=\dfrac12<1$ 应能收敛。</p>`,
          solution: String.raw`<p>【思路】瑕点在 $0$，按定义取极限。</p><p>【解】$$\int_{\varepsilon}^1 x^{-1/2}\,\mathrm{d}x=[2\sqrt{x}]_{\varepsilon}^1=2-2\sqrt{\varepsilon}\xrightarrow{\varepsilon\to0^+}2.$$</p><p>故积分收敛，值为 $2$。与 $p$-公式一致：$\dfrac{1}{1-p}=\dfrac{1}{1/2}=2$。</p><p>【答案】$2$</p><p>【易错点】虽然 $x=0$ 处函数无界，但「爆炸得慢」（$p<1$），面积仍有限；不要一见无界就判发散。</p>`
        },
        {
          id: "ch5s4q4",
          type: "choice",
          difficulty: 3,
          tags: ["无穷限反常积分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int_0^{+\infty}\mathrm{e}^{-2x}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$1$`,
            String.raw`$2$`,
            String.raw`发散`,
            String.raw`$\dfrac12$`
          ],
          answer: 3,
          hint: String.raw`<p>原函数是 $-\dfrac12\mathrm{e}^{-2x}$，注意凑微分系数。</p>`,
          solution: String.raw`<p>【思路】先算有限上限再取极限。</p><p>【解】$$\int_0^b\mathrm{e}^{-2x}\,\mathrm{d}x=\left[-\frac12\mathrm{e}^{-2x}\right]_0^b=\frac12-\frac12\mathrm{e}^{-2b}\to\frac12.$$</p><p>选 D。</p><p>【答案】D</p><p>【易错点】漏掉系数 $\dfrac12$ 得 A；把指数上的 $2$ 当乘数得 B。一般地 $\int_0^{+\infty}\mathrm{e}^{-kx}\,\mathrm{d}x=\dfrac1k\ (k>0)$。</p>`
        },
        {
          id: "ch5s4q5",
          type: "choice",
          difficulty: 3,
          tags: ["无穷限反常积分"],
          style: "概念",
          stem: String.raw`<p>反常积分 $\displaystyle\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\,\mathrm{d}x$（　）。</p>`,
          options: [
            String.raw`收敛，值为 $0$`,
            String.raw`收敛，值为 $\pi$`,
            String.raw`发散`,
            String.raw`收敛，值为 $2$`
          ],
          answer: 2,
          hint: String.raw`<p>双侧无穷必须拆成两段分别判断；「奇函数对称抵消」在这里合法吗？</p>`,
          solution: String.raw`<p>【思路】$\int_{-\infty}^{+\infty}$ 收敛要求 $\int_{-\infty}^0$ 与 $\int_0^{+\infty}$ 都收敛。</p><p>【解】$\int_0^b\dfrac{x}{1+x^2}\,\mathrm{d}x=\dfrac12\ln(1+b^2)\to+\infty$，右段发散，故原积分发散，选 C。虽然被积函数是奇函数，但「对称取极限 $\int_{-R}^R=0$」只是柯西主值，不是反常积分收敛的定义。</p><p>【答案】C</p><p>【易错点】用「奇函数在对称区间积分为零」直接选 A——该性质只对有限对称区间（或两端都收敛时）成立。</p>`
        },
        {
          id: "ch5s4q6",
          type: "numeric",
          answer: 2,
          difficulty: 3,
          tags: ["Gamma函数"],
          style: "期末",
          stem: String.raw`<p>利用 $\Gamma$ 函数计算 $\displaystyle\int_0^{+\infty}x^2\mathrm{e}^{-x}\,\mathrm{d}x$。结果用数值作答。</p>`,
          hint: String.raw`<p>对照 $\Gamma(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x$，认出 $s$，再用 $\Gamma(n+1)=n!$。</p>`,
          solution: String.raw`<p>【思路】$x^2=x^{3-1}$，故积分即 $\Gamma(3)$。</p><p>【解】$\Gamma(3)=2\,\Gamma(2)=2\times1\times\Gamma(1)=2!=2$（其中 $\Gamma(1)=\int_0^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x=1$）。不用 $\Gamma$ 也可两次分部：$\int_0^{+\infty}x^2\mathrm{e}^{-x}\,\mathrm{d}x=2\int_0^{+\infty}x\mathrm{e}^{-x}\,\mathrm{d}x=2$。</p><p>【答案】$2$</p><p>【易错点】把 $\Gamma(3)$ 当成 $3!=6$：公式是 $\Gamma(n+1)=n!$，$\Gamma(3)=2!$。</p>`
        },
        {
          id: "ch5s4q7",
          type: "choice",
          difficulty: 4,
          tags: ["比较判别法", "p-积分"],
          style: "考研",
          stem: String.raw`<p>下列反常积分中发散的是（　）。</p>`,
          options: [
            String.raw`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^{1.01}}$`,
            String.raw`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x\ln x}$`,
            String.raw`$\displaystyle\int_1^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x$`,
            String.raw`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{1+x^2}$`
          ],
          answer: 1,
          hint: String.raw`<p>B 令 $u=\ln x$ 换元，看它变成什么 $p$-积分。</p>`,
          solution: String.raw`<p>【思路】逐个判：A、C、D 都是标准收敛型；B 需要换元识别。</p><p>【解】A：$p=1.01>1$ 收敛（哪怕只比 $1$ 大一点点）；C：值为 $\mathrm{e}^{-1}$ 收敛；D：$\dfrac{1}{1+x^2}\sim\dfrac{1}{x^2}$，收敛（值为 $\dfrac{\pi}{4}$）。B：令 $u=\ln x$，$\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，$x=1\Rightarrow u=0$，$x\to+\infty\Rightarrow u\to+\infty$，</p><p>$$\int_1^{+\infty}\frac{\mathrm{d}x}{x\ln x}=\int_0^{+\infty}\frac{\mathrm{d}u}{u},$$</p><p>在 $u=0$ 端是 $p=1$ 的瑕积分，发散。故选 B。</p><p>【答案】B</p><p>【易错点】以为 $\dfrac{1}{x\ln x}$ 比 $\dfrac1x$ 小就收敛——它衰减得仍不够快；$p=1$ 是收敛的临界线，$\ln$ 因子救不回来。</p>`
        },
        {
          id: "ch5s4q8",
          type: "numeric",
          answer: -1,
          difficulty: 4,
          tags: ["瑕积分", "分部积分"],
          style: "考研",
          stem: String.raw`<p>计算瑕积分 $\displaystyle\int_0^1\ln x\,\mathrm{d}x$（瑕点为 $x=0$）。结果用数值作答。</p>`,
          hint: String.raw`<p>先分部求出原函数 $x\ln x-x$，再处理 $\lim\limits_{x\to0^+}x\ln x$（洛必达）。</p>`,
          solution: String.raw`<p>【思路】$\ln x$ 在 $0$ 处趋于 $-\infty$，是瑕积分；先算 $\int_{\varepsilon}^1$。</p><p>【解】分部得 $\int\ln x\,\mathrm{d}x=x\ln x-x$，故</p><p>$$\int_{\varepsilon}^1\ln x\,\mathrm{d}x=[x\ln x-x]_{\varepsilon}^1=-1-(\varepsilon\ln\varepsilon-\varepsilon).$$</p><p>关键极限：$\lim\limits_{\varepsilon\to0^+}\varepsilon\ln\varepsilon=\lim\limits_{\varepsilon\to0^+}\dfrac{\ln\varepsilon}{1/\varepsilon}\overset{\text{洛必达}}{=}\lim\limits_{\varepsilon\to0^+}\dfrac{1/\varepsilon}{-1/\varepsilon^2}=\lim\limits_{\varepsilon\to0^+}(-\varepsilon)=0$。</p><p>故原积分收敛，值为 $-1$。</p><p>【答案】$-1$</p><p>【易错点】① 认为 $\ln x$ 无界就发散——它「爆炸」得比任何 $\dfrac{1}{x^p}\ (p>0)$ 都慢；② $\varepsilon\ln\varepsilon\to0$ 是常用结论，须会用洛必达验证；③ 积分值为负合理（$\ln x<0$）。</p>`
        }
      ]
    },
    {
      id: "ch5s5",
      title: "定积分的应用",
      minutes: 40,
      concept: String.raw`<p>定积分的本领远不止算面积。凡是「整体量 = 无数微小部分之和」的问题——面积、体积、弧长、变力做功、水压力——都能用同一套思路解决：<strong>微元法</strong>。想象把一根不均匀的细棒切成无数小段，每小段近似均匀，质量微元 $\mathrm{d}m=\rho(x)\,\mathrm{d}x$，积分起来就是总质量。微元法是定积分应用的「万能钥匙」，核心只有两步：<strong>写出微元、定限积分</strong>。</p>
<div class="tip"><strong>直觉理解（微元法的合法性）</strong> 所求量 $U$ 须满足：① 对区间具有可加性（整体等于各段之和）；② 在小区间 $[x,x+\mathrm{d}x]$ 上，部分量 $\Delta U$ 能用 $f(x)\,\mathrm{d}x$ 近似，且误差是比 $\mathrm{d}x$ 高阶的无穷小（「以直代曲、以匀代变」的误差可忽略）。于是 $\mathrm{d}U=f(x)\,\mathrm{d}x$，$U=\int_a^b f(x)\,\mathrm{d}x$。写微元时抓住「局部近似成什么简单图形」：窄条→矩形，薄片→圆柱，小段→切线段。</div>
<h4>一、平面图形的面积</h4>
<p>① 直角坐标：上下两条曲线 $y=f(x)\ge g(x)$ 之间，$A=\int_a^b[f(x)-g(x)]\,\mathrm{d}x$（上减下）；左右型则对 $y$ 积分（右减左）。② 参数方程 $x=x(t),y=y(t)$：$A=\int y\,\mathrm{d}x=\int_{t_1}^{t_2}y(t)x'(t)\,\mathrm{d}t$，注意参数方向与符号。③ 极坐标 $r=\rho(\theta)$：曲边扇形面积微元是「小扇形」$\mathrm{d}A=\dfrac12\rho^2(\theta)\,\mathrm{d}\theta$，故 $A=\dfrac12\int_{\alpha}^{\beta}\rho^2(\theta)\,\mathrm{d}\theta$。</p>
<h4>二、旋转体体积</h4>
<p>曲边梯形 $0\le y\le f(x)$（$a\le x\le b$）：① 绕 $x$ 轴——<strong>圆盘法</strong>：垂直于轴的截面是半径 $f(x)$ 的圆盘，$\mathrm{d}V=\pi f^2(x)\,\mathrm{d}x$，$V=\pi\int_a^b f^2(x)\,\mathrm{d}x$；② 绕 $y$ 轴——<strong>柱壳法</strong>：竖直窄条绕 $y$ 轴转出半径 $x$、高 $f(x)$、厚 $\mathrm{d}x$ 的薄壳，$\mathrm{d}V=2\pi x f(x)\,\mathrm{d}x$，$V=2\pi\int_a^b xf(x)\,\mathrm{d}x$。一般地，已知平行截面面积 $A(x)$ 的立体，$V=\int_a^b A(x)\,\mathrm{d}x$。</p>
<p>截面法的典型考题：底面是半径 $R$ 的圆，垂直于某直径的截面都是正方形，求体积。取该直径为 $x$ 轴，$x$ 处的弦长为 $2\sqrt{R^2-x^2}$，即正方形边长，故 $A(x)=4(R^2-x^2)$，</p><p>$$V=\int_{-R}^{R}4(R^2-x^2)\,\mathrm{d}x=4\left[R^2x-\frac{x^3}{3}\right]_{-R}^{R}=\frac{16}{3}R^3.$$</p><p>这类「非旋转体」体积无法套圆盘公式，只能回到截面法，是期末与考研的常见变式。</p>
<h4>三、平面曲线的弧长</h4>
<p>弧微分 $\mathrm{d}s=\sqrt{(\mathrm{d}x)^2+(\mathrm{d}y)^2}$（勾股定理）。直角坐标 $y=f(x)$：$s=\int_a^b\sqrt{1+[f'(x)]^2}\,\mathrm{d}x$；参数方程：$s=\int_{t_1}^{t_2}\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t$；极坐标：$s=\int_{\alpha}^{\beta}\sqrt{\rho^2(\theta)+[\rho'(\theta)]^2}\,\mathrm{d}\theta$。</p>
<h4>四、物理应用选讲</h4>
<p>① 变力做功：力 $F(x)$ 沿直线从 $a$ 推到 $b$，$W=\int_a^b F(x)\,\mathrm{d}x$。弹簧服从胡克定律 $F=kx$（$x$ 为相对自然长度的伸长量）。② 水压力：水深 $h$ 处压强 $p=\rho gh$（$\rho$ 为水的密度），竖直闸门上宽为 $w(h)$ 的水平窄条受力 $\mathrm{d}F=\rho gh\,w(h)\,\mathrm{d}h$，积分得总压力。③ 抽水做功：把一层水提升的高度乘其重力再积分。</p>
<div class="warn"><strong>易错警示</strong> ① 面积必须「上减下」（或右减左），两曲线相交时要<strong>分段</strong>，谁在上会换人；② 圆盘法半径要<strong>平方</strong>，绕哪个轴就垂直于哪个轴切片；柱壳法别漏 $2\pi$；③ 极坐标面积有系数 $\dfrac12$，且是 $\rho^2$ 不是 $\rho$；④ 弧长根号内是 $1+y'^2$，不是 $1+y'$，更不是 $(1+y')^2$；⑤ 弹簧的 $x$ 从<strong>自然长度</strong>算起，「从伸长 $0.05$ 拉到 $0.15$」的积分限是 $0.05$ 到 $0.15$，不是 $0$ 到 $0.1$。</div>
<div class="method"><strong>解题套路（微元法四步）</strong><ol><li>画图、选积分变量（$x$、$y$、$t$ 或 $\theta$），求出交点/范围定上下限；</li><li>在典型小区间上写微元：面积想窄条、体积想圆盘或柱壳、弧长想勾股、做功想力×位移；</li><li>检查微元量纲与符号（面积、体积非负）；</li><li>积分计算，善用对称性与前一节的技巧。</li></ol></div>`,
      examples: [
        {
          title: "例1 两曲线围成的面积（先求交点）",
          problem: String.raw`<p>求抛物线 $y=x^2$ 与直线 $y=x$ 所围图形的面积。</p>`,
          solution: String.raw`<p>【分析】先联立求交点定积分限，再判断区间内谁在上。</p><p>【解】联立 $x^2=x$ 得 $x=0,1$，交点 $(0,0),(1,1)$。在 $(0,1)$ 内取 $x=\dfrac12$：直线值 $\dfrac12$ 大于抛物线值 $\dfrac14$，故直线在上。</p><p>$$A=\int_0^1(x-x^2)\,\mathrm{d}x=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac12-\frac13=\frac16.$$</p><p>【点评】得分点：① 交点定限；② 上减下（写反得负数就是警报）；③ 面积必为正。若题目换成 $y=x^2$ 与 $y=2x$，交点变为 $0,2$，方法完全相同。也可对 $y$ 积分：$A=\int_0^1(\sqrt{y}-y)\,\mathrm{d}y=\dfrac23-\dfrac12=\dfrac16$，两法互验。</p>`
        },
        {
          title: "例2 同一区域绕两轴旋转：圆盘法与柱壳法",
          problem: String.raw`<p>设区域 $D$ 由 $y=x^2$、$x$ 轴与直线 $x=1$ 围成。求 $D$ 绕 $x$ 轴旋转所得体积 $V_x$，以及绕 $y$ 轴旋转所得体积 $V_y$。</p>`,
          solution: String.raw`<p>【分析】绕 $x$ 轴用圆盘法（垂直 $x$ 轴切片）；绕 $y$ 轴用柱壳法（竖直窄条转壳）最省事。</p><p>【解】绕 $x$ 轴：截面圆盘半径 $y=x^2$，</p><p>$$V_x=\pi\int_0^1(x^2)^2\,\mathrm{d}x=\pi\int_0^1 x^4\,\mathrm{d}x=\frac{\pi}{5}.$$</p><p>绕 $y$ 轴（柱壳法）：壳半径 $x$、高 $x^2$、厚 $\mathrm{d}x$，</p><p>$$V_y=2\pi\int_0^1 x\cdot x^2\,\mathrm{d}x=2\pi\int_0^1 x^3\,\mathrm{d}x=2\pi\cdot\frac14=\frac{\pi}{2}.$$</p><p>验算 $V_y$（对 $y$ 用圆盘法）：高度 $y$ 处截面是外半径 $1$、内半径 $\sqrt{y}$ 的圆环，$V_y=\pi\int_0^1(1^2-y)\,\mathrm{d}y=\pi\left(1-\dfrac12\right)=\dfrac{\pi}{2}$，一致。</p><p>【点评】「绕谁垂直谁切片」是圆盘法的口诀；柱壳法 $2\pi\times\text{半径}\times\text{高}\times\text{厚}$ 对绕 $y$ 轴的「函数下方面积」特别高效。两种方法算同一体积互相验证，是考场上最可靠的检查手段。</p>`
        }
      ],
      exercises: [
        {
          id: "ch5s5q1",
          type: "choice",
          difficulty: 1,
          tags: ["平面图形面积"],
          style: "期末",
          stem: String.raw`<p>曲线 $y=\sin x$（$0\le x\le\pi$）与 $x$ 轴所围图形的面积为（　）。</p>`,
          options: [
            String.raw`$0$`,
            String.raw`$1$`,
            String.raw`$2$`,
            String.raw`$\pi$`
          ],
          answer: 2,
          hint: String.raw`<p>区间上 $\sin x\ge0$，面积就是 $\int_0^{\pi}\sin x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【思路】非负曲线的下方面积直接积分。</p><p>【解】$$A=\int_0^{\pi}\sin x\,\mathrm{d}x=[-\cos x]_0^{\pi}=1+1=2,$$</p><p>选 C。A 是把 $[-\cos x]_0^{\pi}$ 符号算错或误用「对称抵消」；注意 $[0,\pi]$ 上 $\sin x$ 恒非负，没有抵消。</p><p>【答案】C</p><p>【易错点】$\cos\pi=-1$，$-\cos\pi=1$，负负得正别算错。</p>`
        },
        {
          id: "ch5s5q2",
          type: "numeric",
          answer: 1.3333,
          tolerance: 0.001,
          difficulty: 2,
          tags: ["平面图形面积"],
          style: "期末",
          stem: String.raw`<p>求抛物线 $y=x^2$ 与直线 $y=2x$ 所围图形的面积。结果用小数作答（四舍五入保留 4 位小数）。</p>`,
          hint: String.raw`<p>联立求交点 $x=0,2$，区间内直线在上。</p>`,
          solution: String.raw`<p>【思路】交点定限，上减下。</p><p>【解】$x^2=2x\Rightarrow x=0,2$。在 $(0,2)$ 内 $2x>x^2$，故</p><p>$$A=\int_0^2(2x-x^2)\,\mathrm{d}x=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac83=\frac43\approx1.3333.$$</p><p>【答案】$1.3333$</p><p>【易错点】交点算成 $0,1$（那是 $y=x$ 的情形）；$\dfrac43=1.33333\cdots$。</p>`
        },
        {
          id: "ch5s5q3",
          type: "choice",
          difficulty: 2,
          tags: ["旋转体体积"],
          style: "期末",
          stem: String.raw`<p>由 $y=\sqrt{x}$（$0\le x\le1$）与 $x$ 轴围成的区域绕 $x$ 轴旋转一周，所得旋转体体积为（　）。</p>`,
          options: [
            String.raw`$\dfrac{\pi}{4}$`,
            String.raw`$\dfrac{\pi}{2}$`,
            String.raw`$\pi$`,
            String.raw`$2\pi$`
          ],
          answer: 1,
          hint: String.raw`<p>圆盘法：$V=\pi\int_0^1(\sqrt{x})^2\,\mathrm{d}x$，半径平方后根号恰好消失。</p>`,
          solution: String.raw`<p>【思路】绕 $x$ 轴，圆盘法。</p><p>【解】$$V=\pi\int_0^1(\sqrt{x})^2\,\mathrm{d}x=\pi\int_0^1 x\,\mathrm{d}x=\pi\cdot\frac12=\frac{\pi}{2},$$</p><p>选 B。</p><p>【答案】B</p><p>【易错点】半径忘平方，算成 $\pi\int_0^1\sqrt{x}\,\mathrm{d}x=\dfrac{2\pi}{3}$；或积分 $\int_0^1 x\,\mathrm{d}x$ 算错。</p>`
        },
        {
          id: "ch5s5q4",
          type: "choice",
          difficulty: 3,
          tags: ["旋转体体积", "分部积分"],
          style: "期末",
          stem: String.raw`<p>曲线 $y=\sin x$（$0\le x\le\pi$）与 $x$ 轴围成的区域绕 $y$ 轴旋转一周，所得体积为（　）。</p>`,
          options: [
            String.raw`$2\pi^2$`,
            String.raw`$\pi^2$`,
            String.raw`$2\pi$`,
            String.raw`$4\pi$`
          ],
          answer: 0,
          hint: String.raw`<p>绕 $y$ 轴用柱壳法：$V=2\pi\int_0^{\pi}x\sin x\,\mathrm{d}x$，其中积分用分部。</p>`,
          solution: String.raw`<p>【思路】柱壳法 + 分部积分。</p><p>【解】$V=2\pi\displaystyle\int_0^{\pi}x\sin x\,\mathrm{d}x$。分部（$u=x$，$\mathrm{d}v=\sin x\,\mathrm{d}x$）：</p><p>$$\int_0^{\pi}x\sin x\,\mathrm{d}x=[-x\cos x]_0^{\pi}+\int_0^{\pi}\cos x\,\mathrm{d}x=\pi+0=\pi.$$</p><p>故 $V=2\pi\cdot\pi=2\pi^2$，选 A。</p><p>【答案】A</p><p>【易错点】① 柱壳法漏 $2\pi$ 得 $\pi^2$（B）；② 边界项 $[-x\cos x]_0^{\pi}=\pi$（$\cos\pi=-1$），符号错会全盘皆错；③ 本题绕 $y$ 轴不宜用圆盘法（需拆成两段反函数）。</p>`
        },
        {
          id: "ch5s5q5",
          type: "numeric",
          answer: 1.2190,
          tolerance: 0.001,
          difficulty: 3,
          tags: ["弧长"],
          style: "期末",
          stem: String.raw`<p>求曲线 $y=\dfrac23 x^{3/2}$ 上从 $x=0$ 到 $x=1$ 一段的弧长。结果用小数作答（四舍五入保留 4 位小数）。</p>`,
          hint: String.raw`<p>$y'=\sqrt{x}$，弧长积分 $\int_0^1\sqrt{1+x}\,\mathrm{d}x$ 恰好可凑微分。</p>`,
          solution: String.raw`<p>【思路】弧长公式 $s=\int_a^b\sqrt{1+y'^2}\,\mathrm{d}x$。</p><p>【解】$y'=\dfrac23\cdot\dfrac32 x^{1/2}=\sqrt{x}$，故</p><p>$$s=\int_0^1\sqrt{1+x}\,\mathrm{d}x=\left[\frac23(1+x)^{3/2}\right]_0^1=\frac23(2\sqrt{2}-1)\approx\frac23\times1.8284\approx1.2190.$$</p><p>【答案】$1.2190$</p><p>【易错点】① 根号内写成 $1+y'$；② $2^{3/2}=2\sqrt2\approx2.8284$；③ 下限代入得 $\dfrac23$，别漏减。弧长应大于弦长 $\sqrt{1+(2/3)^2}\approx1.202$，结果合理。</p>`
        },
        {
          id: "ch5s5q6",
          type: "choice",
          difficulty: 3,
          tags: ["极坐标面积"],
          style: "期末",
          stem: String.raw`<p>心形线 $\rho=1+\cos\theta$（$0\le\theta\le2\pi$）所围图形的面积为（　）。</p>`,
          options: [
            String.raw`$\pi$`,
            String.raw`$\dfrac{3\pi}{4}$`,
            String.raw`$2\pi$`,
            String.raw`$\dfrac{3\pi}{2}$`
          ],
          answer: 3,
          hint: String.raw`<p>极坐标面积 $A=\dfrac12\int_0^{2\pi}(1+\cos\theta)^2\,\mathrm{d}\theta$，展开后用 $\cos^2$ 的降幂公式。</p>`,
          solution: String.raw`<p>【思路】套极坐标面积公式，注意系数 $\dfrac12$ 与平方。</p><p>【解】$$A=\frac12\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)\,\mathrm{d}\theta.$$</p><p>三项分别积分：$\int_0^{2\pi}1\,\mathrm{d}\theta=2\pi$；$\int_0^{2\pi}\cos\theta\,\mathrm{d}\theta=0$；$\int_0^{2\pi}\cos^2\theta\,\mathrm{d}\theta=\pi$（降幂后 $\dfrac{1+\cos2\theta}{2}$）。故</p><p>$$A=\frac12(2\pi+0+\pi)=\frac{3\pi}{2},$$</p><p>选 D。</p><p>【答案】D</p><p>【易错点】漏系数 $\dfrac12$ 得 $3\pi$；把 $\rho^2$ 写成 $\rho$；$\cos^2$ 在一个周期上的积分是 $\pi$ 不是 $0$。</p>`
        },
        {
          id: "ch5s5q7",
          type: "numeric",
          answer: 2,
          difficulty: 4,
          tags: ["变力做功"],
          style: "期末",
          stem: String.raw`<p>弹簧在自然长度基础上拉长 $0.05$ 米需 $10$ 牛的力（服从胡克定律 $F=kx$）。求把弹簧从已拉长 $0.05$ 米继续拉到拉长 $0.15$ 米的过程中外力所做的功（单位：焦耳）。结果用数值作答。</p>`,
          hint: String.raw`<p>先由已知条件定出 $k$，再积分 $W=\int_{0.05}^{0.15}kx\,\mathrm{d}x$，注意积分限是「伸长量」。</p>`,
          solution: String.raw`<p>【思路】胡克定律定 $k$；变力做功用积分，$x$ 从自然长度算起。</p><p>【解】$k=\dfrac{F}{x}=\dfrac{10}{0.05}=200$ 牛/米。于是</p><p>$$W=\int_{0.05}^{0.15}200x\,\mathrm{d}x=100x^2\Big|_{0.05}^{0.15}=100(0.0225-0.0025)=2\ \text{焦}.$$</p><p>【答案】$2$</p><p>【易错点】① 积分限写成 $0$ 到 $0.1$（那是从自然长度拉起的功 $1$ 焦，起点不同）；② 用「末态力 $30$ 牛 × 位移 $0.1$ 米 $=3$ 焦」——力是变的，不能直接乘；③ 单位统一用米、牛。</p>`
        },
        {
          id: "ch5s5q8",
          type: "choice",
          difficulty: 4,
          tags: ["旋转体体积"],
          style: "考研",
          stem: String.raw`<p>由 $y=x$ 与 $y=x^2$ 围成的区域绕 $y$ 轴旋转一周，所得旋转体体积为（　）。</p>`,
          options: [
            String.raw`$\dfrac{\pi}{6}$`,
            String.raw`$\dfrac{2\pi}{15}$`,
            String.raw`$\dfrac{\pi}{3}$`,
            String.raw`$\dfrac{\pi}{12}$`
          ],
          answer: 0,
          hint: String.raw`<p>柱壳法：壳高是「上曲线减下曲线」$x-x^2$，$V=2\pi\int_0^1 x(x-x^2)\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【思路】两曲线之间的区域绕 $y$ 轴，柱壳法最直接：半径 $x$，高 $x-x^2$。</p><p>【解】交点 $x=0,1$，区间内 $x\ge x^2$。</p><p>$$V=2\pi\int_0^1 x(x-x^2)\,\mathrm{d}x=2\pi\int_0^1(x^2-x^3)\,\mathrm{d}x=2\pi\left(\frac13-\frac14\right)=2\pi\cdot\frac{1}{12}=\frac{\pi}{6}.$$</p><p>选 A。干扰项 B 的 $\dfrac{2\pi}{15}$ 恰是绕 $x$ 轴的体积 $\pi\int_0^1(x^2-x^4)\,\mathrm{d}x$——轴看错就掉进去。</p><p>【答案】A</p><p>【易错点】① 壳高忘作差（只用 $x$ 或只用 $x^2$）；② 绕 $y$ 轴误用绕 $x$ 轴公式；③ 也可对 $y$ 用圆环法：$V=\pi\int_0^1[(\sqrt{y})^2-y^2]\,\mathrm{d}y=\pi\left(\dfrac12-\dfrac13\right)=\dfrac{\pi}{6}$，互验。</p>`
        }
      ]
    }
  ]
});
