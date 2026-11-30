window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch3",
  order: 3,
  title: "微分中值定理与导数应用",
  intro: String.raw`<p>第 2 章学会了求导，本章回答「导数能告诉我们什么」。微分中值定理把函数在区间上的整体变化与某点的导数联系起来，是微分学的理论核心；由此出发，洛必达法则与泰勒公式成为求极限的两大利器，而单调性、极值、凹凸性、渐近线则让我们能完整地刻画并画出函数的图像。本章是期末考试与考研的绝对重点，也是后续积分学的理论基础。</p>`,
  sections: [ {
      id: "ch3s1",
      title: "微分中值定理",
      minutes: 40,
      concept: String.raw`<p>开车从甲地到乙地，全程平均速度是 $80$ km/h。途中速度时快时慢，但直觉告诉我们：<strong>一定有那么一瞬间，速度表恰好指着 $80$</strong>——否则全程都快于（或慢于）$80$，平均速度就不可能是 $80$。若出发后又回到原地，则一定有一瞬间速度为 $0$（掉头的时刻）。把路程看作时间的函数，这两个事实就是拉格朗日中值定理与罗尔定理。它们把「区间上的整体变化」与「某一点的导数」联系起来，是微分学的理论核心。</p><div class="thm"><strong>引理 3.1（费马引理）</strong> 设 $f(x)$ 在 $x_0$ 的某邻域内有定义，在 $x_0$ 处<strong>可导</strong>，且 $x_0$ 是极值点（极大或极小），则 $f'(x_0)=0$。证明思路：若 $x_0$ 是极大值点，则左侧增量比 $\ge 0$、右侧增量比 $\le 0$，导数作为双侧共同的极限只能为 $0$。它说明：<strong>可导的极值点必是驻点</strong>（导数为零的点）。</div><div class="thm"><strong>定理 3.1（罗尔定理）</strong> 若 $f(x)$ 满足：① 在<strong>闭区间</strong> $[a,b]$ 上连续；② 在<strong>开区间</strong> $(a,b)$ 内可导；③ $f(a)=f(b)$，则至少存在一点 $\xi\in(a,b)$，使 $f'(\xi)=0$。几何意义：两端等高的光滑曲线上，至少有一条<strong>水平切线</strong>。</div><div class="thm"><strong>定理 3.2（拉格朗日中值定理）</strong> 若 $f(x)$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，则至少存在一点 $\xi\in(a,b)$，使 $$f(b)-f(a)=f'(\xi)(b-a),\quad\text{即}\quad \frac{f(b)-f(a)}{b-a}=f'(\xi).$$ 几何意义：曲线上至少有一点的切线<strong>平行于两端点连线（割线）</strong>。罗尔定理是它 $f(a)=f(b)$ 时的特例；它的证明正是构造辅助函数 $F(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$ 后用罗尔定理。</div><div class="thm"><strong>定理 3.3（柯西中值定理）</strong> 若 $f(x),g(x)$ 都在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $g'(x)\ne 0$（$\forall x\in(a,b)$），则至少存在一点 $\xi\in(a,b)$，使 $$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}.$$ 条件 $g'\ne 0$ 保证 $g(b)\ne g(a)$（否则与罗尔定理矛盾），分母有意义。取 $g(x)=x$ 即回到拉格朗日定理。三个定理的关系：柯西 $\Rightarrow$ 拉格朗日 $\Rightarrow$ 罗尔，层层特殊化。</div><div class="warn"><strong>易错警示</strong> ① 条件必须写全：「闭区间连续、开区间可导」，端点处不要求可导；② $\xi$ 只保证<strong>存在</strong>，不保证唯一，也不保证能求出具体值；③ 费马引理反过来不成立：驻点未必是极值点（$f(x)=x^3$ 在 $x=0$）；极值点也未必是驻点（$f(x)=|x|$ 在 $x=0$ 不可导）；④ 用拉格朗日定理证不等式时，必须对 $f'(\xi)$ 在区间上<strong>放缩估计</strong>，不能把 $\xi$ 当成已知数。</div><div class="method"><strong>解题套路：存在性证明（构造辅助函数）</strong> 要证「存在 $\xi$ 使某含 $f'(\xi),f(\xi)$ 的式子为零」：① 把结论改写成 $F'(\xi)=0$ 的形式，反推原函数 $F$；② 验证 $F$ 满足罗尔定理三条件（常需 $F(a)=F(b)$）；③ 用罗尔定理收尾。常用凑法：结论含 $f'+f$，取 $F=\mathrm{e}^{x}f$；含 $f'-f$，取 $F=\mathrm{e}^{-x}f$；含 $xf'+f$，取 $F=xf$；含 $xf'-f$，取 $F=\dfrac{f}{x}$；含 $f'-2xf$，取 $F=\mathrm{e}^{-x^2}f$。一般地，$f'+p(x)f=0$ 对应 $F=\mathrm{e}^{\int p(x)\mathrm{d}x}f$（积分因子法）。若结论只含 $f'(\xi)$ 与常数，直接对 $f$ 用拉格朗日定理。</div>`,
      examples: [
        {
          title: "例1 验证罗尔定理并求出中值点",
          problem: String.raw`<p>验证 $f(x)=x^2-2x-3$ 在区间 $[-1,3]$ 上满足罗尔定理的条件，并求出定理中的 $\xi$。</p>`,
          solution: String.raw`<p>【分析】逐条核对三条件，再解方程 $f'(\xi)=0$，最后检查 $\xi$ 是否落在开区间内。</p><p>【解】① $f$ 是多项式，在 $[-1,3]$ 上连续；② 在 $(-1,3)$ 内可导，$f'(x)=2x-2$；③ $f(-1)=1+2-3=0$，$f(3)=9-6-3=0$，端点值相等。三条件齐备。令 $f'(\xi)=2\xi-2=0$，得 $\xi=1\in(-1,3)$，即为所求。</p><p>【点评】几何上抛物线在顶点 $(1,-4)$ 处切线水平，与两端点 $(-1,0),(3,0)$ 的连线（$x$ 轴）平行。答题时三条件要逐条写明，$\xi$ 必须验证属于<strong>开区间</strong>。</p>`
        },
        {
          title: "例2 构造辅助函数证明存在性",
          problem: String.raw`<p>设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=f(1)=0$。证明：存在 $\xi\in(0,1)$，使 $f'(\xi)+f(\xi)=0$。</p>`,
          solution: String.raw`<p>【分析】结论含 $f'+f$，按套路取积分因子 $\mathrm{e}^{x}$：$(\mathrm{e}^{x}f)'=\mathrm{e}^{x}(f'+f)$，恰好把结论变成某函数的导数为零。</p><p>【解】构造 $F(x)=\mathrm{e}^{x}f(x)$。则 $F$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且 $F(0)=\mathrm{e}^{0}f(0)=0$，$F(1)=\mathrm{e}\cdot f(1)=0$，即 $F(0)=F(1)$。由罗尔定理，存在 $\xi\in(0,1)$ 使 $F'(\xi)=0$。而 $F'(x)=\mathrm{e}^{x}[f'(x)+f(x)]$，且 $\mathrm{e}^{\xi}\ne 0$，故 $f'(\xi)+f(\xi)=0$。证毕。</p><p>【点评】本题的得分点是「构造 $F$ + 验证罗尔三条件 + 由 $\mathrm{e}^{\xi}\ne 0$ 脱去因子」。若把结论改为 $f'(\xi)=2\xi f(\xi)$，同法取 $F(x)=\mathrm{e}^{-x^2}f(x)$ 即可。</p>`
        }
      ],
      exercises: [
        {
          id: "ch3s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["罗尔定理"],
          style: "概念",
          stem: String.raw`<p>下列哪一项<strong>不是</strong>罗尔定理的条件？（　）</p>`,
          options: [
            String.raw`<p>$f$ 在 $[a,b]$ 上连续</p>`,
            String.raw`<p>$f$ 在 $(a,b)$ 内可导</p>`,
            String.raw`<p>$f(a)=f(b)$</p>`,
            String.raw`<p>$f'(x)$ 在 $(a,b)$ 内恒不为零</p>`
          ],
          answer: 3,
          hint: String.raw`<p>罗尔定理的结论恰恰是「存在导数为零的点」。</p>`,
          solution: String.raw`<p>【思路】背准三条件：闭区间连续、开区间可导、端点值相等。</p><p>【解】前三项正是罗尔定理的三个条件；第四项与结论 $f'(\xi)=0$ 直接矛盾，当然不是条件。</p><p>【答案】第 4 项。</p><p>【易错点】把「开区间可导」误记成「闭区间可导」；端点处只要求连续，不要求可导。</p>`
        },
        {
          id: "ch3s1q2",
          type: "numeric",
          difficulty: 2,
          tags: ["拉格朗日中值定理"],
          style: "期末",
          stem: String.raw`<p>对 $f(x)=x^2$ 在区间 $[1,3]$ 上应用拉格朗日中值定理，求中值点 $\xi$。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>解方程 $f'(\xi)=\dfrac{f(3)-f(1)}{3-1}$。</p>`,
          solution: String.raw`<p>【思路】先算割线斜率，再令导数等于它。</p><p>【解】$\dfrac{f(3)-f(1)}{3-1}=\dfrac{9-1}{2}=4$。$f'(x)=2x$，令 $2\xi=4$ 得 $\xi=2\in(1,3)$。</p><p>【答案】$2$。</p><p>【易错点】割线斜率算成 $\dfrac{9-1}{3}= \dfrac83$（分母漏减左端点）；二次函数的中值点恰为区间中点，可作检验。</p>`
        },
        {
          id: "ch3s1q3",
          type: "choice",
          difficulty: 2,
          tags: ["费马引理", "驻点与极值点"],
          style: "概念",
          stem: String.raw`<p>下列命题正确的是（　）</p>`,
          options: [
            String.raw`<p>若 $f'(x_0)=0$，则 $x_0$ 必是极值点</p>`,
            String.raw`<p>若 $f$ 在 $x_0$ 可导且取得极值，则 $f'(x_0)=0$</p>`,
            String.raw`<p>极值点一定是驻点</p>`,
            String.raw`<p>若 $f'(x_0)\ne 0$，则 $x_0$ 仍可能是极值点</p>`
          ],
          answer: 1,
          hint: String.raw`<p>费马引理有「可导」前提；想想 $x^3$ 与 $|x|$ 两个反例。</p>`,
          solution: String.raw`<p>【思路】费马引理：可导 + 极值 $\Rightarrow$ 导数为零；反向与去掉可导前提都不成立。</p><p>【解】第 2 项正是费马引理。反例：$f=x^3$ 有 $f'(0)=0$ 但 $0$ 不是极值点，否定第 1 项；$f=|x|$ 在 $0$ 取极小值但不可导、不是驻点，否定第 3 项；第 4 项与费马引理矛盾（可导时极值点导数必为零）。</p><p>【答案】第 2 项。</p><p>【易错点】「驻点」「极值点」「可导」三者的包含关系：可导的极值点 $\subset$ 驻点，但驻点未必极值，极值点未必可导。</p>`
        },
        {
          id: "ch3s1q4",
          type: "choice",
          difficulty: 3,
          tags: ["柯西中值定理"],
          style: "期末",
          stem: String.raw`<p>对 $f(x)=x^2$，$g(x)=x^3$ 在区间 $[1,2]$ 上应用柯西中值定理，中值点 $\xi=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac{3}{2}$</p>`,
            String.raw`<p>$\dfrac{4}{3}$</p>`,
            String.raw`<p>$\dfrac{14}{9}$</p>`,
            String.raw`<p>$\dfrac{2}{3}$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>列方程 $\dfrac{f(2)-f(1)}{g(2)-g(1)}=\dfrac{f'(\xi)}{g'(\xi)}$ 再解出 $\xi$。</p>`,
          solution: String.raw`<p>【思路】柯西公式两边都算出来，解关于 $\xi$ 的方程，并验证 $\xi\in(1,2)$。</p><p>【解】左端 $=\dfrac{4-1}{8-1}=\dfrac{3}{7}$；右端 $=\dfrac{2\xi}{3\xi^2}=\dfrac{2}{3\xi}$。令 $\dfrac{2}{3\xi}=\dfrac{3}{7}$，得 $\xi=\dfrac{14}{9}\approx 1.56\in(1,2)$。</p><p>【答案】$\dfrac{14}{9}$（第 3 项）。</p><p>【易错点】只对 $f$ 用拉格朗日得 $2\xi=3$、$\xi=\dfrac32$（第 1 项是真实易错结果）；或把比值倒置解出 $\dfrac23$（不在区间内，应警觉）。</p>`
        },
        {
          id: "ch3s1q5",
          type: "numeric",
          difficulty: 3,
          tags: ["拉格朗日中值定理"],
          style: "期末",
          stem: String.raw`<p>对 $f(x)=\ln x$ 在区间 $[1,\mathrm{e}]$ 上应用拉格朗日中值定理，求中值点 $\xi$。（结果四舍五入保留 4 位小数）</p>`,
          answer: 1.7183,
          tolerance: 0.0001,
          hint: String.raw`<p>$f'(\xi)=\dfrac{1}{\xi}$，令它等于 $\dfrac{\ln\mathrm{e}-\ln 1}{\mathrm{e}-1}$。</p>`,
          solution: String.raw`<p>【思路】割线斜率为 $\dfrac{1-0}{\mathrm{e}-1}=\dfrac{1}{\mathrm{e}-1}$。</p><p>【解】令 $\dfrac{1}{\xi}=\dfrac{1}{\mathrm{e}-1}$，得 $\xi=\mathrm{e}-1\approx 1.71828$，属于 $(1,\mathrm{e})$。保留 4 位小数为 $1.7183$。</p><p>【答案】$1.7183$。</p><p>【易错点】把 $\xi$ 写成 $\dfrac{1}{\mathrm{e}-1}$（倒数弄反）；$\mathrm{e}\approx 2.71828$，故 $\mathrm{e}-1\approx 1.71828$。</p>`
        },
        {
          id: "ch3s1q6",
          type: "choice",
          difficulty: 3,
          tags: ["辅助函数构造"],
          style: "考研",
          stem: String.raw`<p>设 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，$f(0)=f(1)=0$。要证存在 $\xi\in(0,1)$ 使 $f'(\xi)=2\xi f(\xi)$，应构造辅助函数（　）</p>`,
          options: [
            String.raw`<p>$F(x)=\mathrm{e}^{x^2}f(x)$</p>`,
            String.raw`<p>$F(x)=\mathrm{e}^{-x^2}f(x)$</p>`,
            String.raw`<p>$F(x)=\dfrac{f(x)}{x^2}$</p>`,
            String.raw`<p>$F(x)=x^2 f(x)$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>把结论移项成 $f'-2xf=0$，想哪个函数求导后会出现这个组合。</p>`,
          solution: String.raw`<p>【思路】$(\mathrm{e}^{-x^2}f)'=\mathrm{e}^{-x^2}(f'-2xf)$，指数因子的导数恰好贡献 $-2x$。</p><p>【解】取 $F=\mathrm{e}^{-x^2}f$，则 $F(0)=f(0)=0$，$F(1)=\mathrm{e}^{-1}f(1)=0$，罗尔定理给出 $F'(\xi)=0$，即 $f'(\xi)=2\xi f(\xi)$。第 1 项求导得 $f'+2xf$，符号相反；第 4 项求导得 $2xf+x^2f'$，结构不符；第 3 项在 $x=0$ 无定义。</p><p>【答案】第 2 项。</p><p>【易错点】积分因子符号弄反：结论是 $f'-2xf=0$，因子应为 $\mathrm{e}^{-x^2}$ 而非 $\mathrm{e}^{x^2}$。</p>`
        },
        {
          id: "ch3s1q7",
          type: "choice",
          difficulty: 4,
          tags: ["拉格朗日中值定理", "存在性证明"],
          style: "考研",
          stem: String.raw`<p>设 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，$f(0)=0$，$f(1)=1$。下列结论<strong>一定成立</strong>的是（　）</p>`,
          options: [
            String.raw`<p>存在 $\xi\in(0,1)$，使 $f(\xi)=\xi$</p>`,
            String.raw`<p>存在 $\xi\in(0,1)$，使 $f'(\xi)=0$</p>`,
            String.raw`<p>$f$ 在 $[0,1]$ 上单调增加</p>`,
            String.raw`<p>存在 $\xi\in(0,1)$，使 $f'(\xi)=1$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>端点增量除以区间长度，正是拉格朗日定理的右端；其余选项各找一个反例。</p>`,
          solution: String.raw`<p>【思路】$\dfrac{f(1)-f(0)}{1-0}=1$，拉格朗日定理直接给出 $f'(\xi)=1$。</p><p>【解】第 4 项成立。反例 $f(x)=x^2$：$x^2=x$ 在 $(0,1)$ 内无解，否定第 1 项；$f(x)=x$ 的导数恒为 $1$，否定第 2 项；$f$ 完全可以中途下降再回升（如先减后增的光滑曲线），端点条件不保证单调，否定第 3 项。</p><p>【答案】第 4 项。</p><p>【易错点】把「$f(0)=0,f(1)=1$」误当成单调或 $f(x)\ge x$ 的理由；存在性结论优先想三大中值定理。</p>`
        },
        {
          id: "ch3s1q8",
          type: "choice",
          difficulty: 4,
          tags: ["辅助函数构造", "罗尔定理"],
          style: "考研",
          stem: String.raw`<p>设 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，$f(0)=0$，$f(1)=1$。下列结论<strong>一定成立</strong>的是（　）</p>`,
          options: [
            String.raw`<p>对一切 $x\in(0,1)$，$f'(x)>0$</p>`,
            String.raw`<p>存在 $\xi\in(0,1)$，使 $f'(\xi)=0$</p>`,
            String.raw`<p>存在 $\xi\in(0,1)$，使 $f'(\xi)=2\xi$</p>`,
            String.raw`<p>对一切 $x\in(0,1)$，$f(x)\ge x$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>结论 $f'(\xi)=2\xi$ 即 $(f(x)-x^2)'\big|_{x=\xi}=0$，检查 $f(x)-x^2$ 的端点值。</p>`,
          solution: String.raw`<p>【思路】构造 $F(x)=f(x)-x^2$，则 $F(0)=0-0=0$，$F(1)=1-1=0$。</p><p>【解】$F$ 满足罗尔三条件，故存在 $\xi\in(0,1)$ 使 $F'(\xi)=f'(\xi)-2\xi=0$，第 3 项成立。取 $f(x)=x$：导数恒为 $1$，否定第 1、2 项；取 $f(x)=x^2$：在 $(0,1)$ 内 $x^2<x$，否定第 4 项。</p><p>【答案】第 3 项。</p><p>【易错点】看到 $2\xi$ 只想到对 $f$ 用拉格朗日；「导数等于某函数」的结论应移项凑成 $F'(\xi)=0$，再验证 $F$ 端点等值。</p>`
        }
      ]
    },
    {
      id: "ch3s2",
      title: "洛必达法则",
      minutes: 35,
      concept: String.raw`<p>两个无穷小之比 $\dfrac{f(x)}{g(x)}$ 的极限，取决于它们「趋于零的快慢」之比。而导数恰好刻画变化快慢，于是自然猜想：能否用<strong>导数之比</strong>代替<strong>函数之比</strong>求极限？柯西中值定理把这个猜想变成定理——这就是洛必达法则，处理 $\dfrac00$ 与 $\dfrac{\infty}{\infty}$ 型未定式的标准工具。</p><div class="thm"><strong>定理 3.4（洛必达法则）</strong> 设 $x\to a$（或 $x\to\infty$）时，① $f(x)\to 0$ 且 $g(x)\to 0$（或 $|f|,|g|\to+\infty$）；② 在 $a$ 的某<strong>去心邻域</strong>内（或 $|x|$ 充分大时）$f,g$ 可导且 $g'(x)\ne 0$；③ $\lim\dfrac{f'(x)}{g'(x)}$ 存在（或为 $\infty$）。则 $$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}.$$ 三个条件缺一不可，每次使用前都要重新核对「是否仍为未定式」。</div><div class="warn"><strong>易错警示</strong> ① 法则只给<strong>充分条件</strong>：若 $\lim\dfrac{f'}{g'}$ 不存在（且非 $\infty$），<strong>不能</strong>断言原极限不存在，只能说法则失效，需换方法。典型反例：$\lim_{x\to\infty}\dfrac{x+\sin x}{x}=1$，但导数之比 $1+\cos x$ 振荡无极限；② 不是未定式（如 $\dfrac{1}{0}$ 型、$\dfrac{0}{1}$ 型）乱用法则必错；③ 求导后能约分、能用等价无穷小或重要极限化简的，先化简再继续，避免越导越繁；④ 差式 $f-g$ 中<strong>不能</strong>逐项用等价无穷小替换（$\lim_{x\to 0}\dfrac{x-\sin x}{x^3}$ 把 $\sin x$ 换成 $x$ 会错得 $0$）。</div><p><strong>其他未定式的转化</strong>（核心：都化成 $\dfrac00$ 或 $\dfrac{\infty}{\infty}$）：</p><ul><li>$0\cdot\infty$：$f\cdot g=\dfrac{f}{1/g}$（把谁下放看求导后谁简单，常把对数、反三角留在分子）；</li><li>$\infty-\infty$：通分、有理化或提取公因式，化为商；</li><li>$1^{\infty}$、$0^{0}$、$\infty^{0}$（幂指型）：$u^{v}=\mathrm{e}^{v\ln u}$，先求指数部分 $v\ln u$ 的极限（$0\cdot\infty$ 型），设得 $A$，则原极限为 $\mathrm{e}^{A}$。特别地 $1^{\infty}$ 型也可凑第二重要极限 $\lim(1+\alpha)^{1/\alpha}=\mathrm{e}$。</li></ul><div class="method"><strong>解题套路</strong> <ol><li>代入判断类型：不是未定式直接代入；是 $0\cdot\infty,\infty-\infty$ 或幂指型先转化；</li><li>核对三条件后用法则，分子分母<strong>分别</strong>求导（不是商的求导法则！）；</li><li>每步化简：约分、等价无穷小、非零因子先代入极限值；</li><li>仍是未定式就重复使用；法则失效或越导越繁时，改用等价无穷小、泰勒公式（下一节）或代数变形。</li></ol></div>`,
      examples: [
        {
          title: "例1 连续三次使用洛必达法则",
          problem: String.raw`<p>求 $\lim_{x\to 0}\dfrac{\mathrm{e}^{x}-\mathrm{e}^{-x}-2x}{x-\sin x}$。</p>`,
          solution: String.raw`<p>【分析】$x\to 0$ 时分子分母都趋于 $0$，是 $\dfrac00$ 型；求导后若仍是 $\dfrac00$ 可继续用，但每次都要重新确认。</p><p>【解】第一次：$$\lim_{x\to 0}\frac{\mathrm{e}^{x}-\mathrm{e}^{-x}-2x}{x-\sin x}=\lim_{x\to 0}\frac{\mathrm{e}^{x}+\mathrm{e}^{-x}-2}{1-\cos x}\quad(\tfrac00).$$ 第二次：$$=\lim_{x\to 0}\frac{\mathrm{e}^{x}-\mathrm{e}^{-x}}{\sin x}\quad(\tfrac00).$$ 第三次：$$=\lim_{x\to 0}\frac{\mathrm{e}^{x}+\mathrm{e}^{-x}}{\cos x}=\frac{1+1}{1}=2.$$ 最后一步已不是未定式，直接代入。</p><p>【点评】① 第二次之后也可用等价无穷小 $\sin x\sim x$、$\mathrm{e}^{x}-\mathrm{e}^{-x}=2x+o(x)$ 收尾；② 用泰勒公式一步到位：分子 $=\dfrac{x^3}{3}+o(x^3)$，分母 $=\dfrac{x^3}{6}+o(x^3)$，比值趋于 $2$，可作检验；③ 每步标注 $(\tfrac00)$ 是得分习惯，防止对非未定式误用法则。</p>`
        },
        {
          title: "例2 幂指型 1 的无穷次方",
          problem: String.raw`<p>求 $\lim_{x\to 0}(\cos x)^{1/x^{2}}$。</p>`,
          solution: String.raw`<p>【分析】底数 $\to 1$、指数 $\to\infty$，是 $1^{\infty}$ 型。取对数化为 $\dfrac00$ 型，算出指数的极限后再取指数还原。</p><p>【解】设 $y=(\cos x)^{1/x^2}$，则 $\ln y=\dfrac{\ln\cos x}{x^2}$（$\dfrac00$ 型）。由洛必达法则：$$\lim_{x\to 0}\frac{\ln\cos x}{x^2}=\lim_{x\to 0}\frac{-\tan x}{2x}=-\frac12\lim_{x\to 0}\frac{\tan x}{x}=-\frac12.$$ 故原极限 $=\mathrm{e}^{-1/2}$。</p><p>【点评】① 幂指型三步曲「取对数 → 求极限 → 取指数」，最后<strong>必须还原</strong>，只答 $-\dfrac12$ 是高频丢分点；② $\ln\cos x=\ln(1+(\cos x-1))\sim\cos x-1\sim-\dfrac{x^2}{2}$，用等价无穷小更快；③ $1^{\infty}$ 是未定式：底数趋于 $1$ 的「速度」与指数趋于无穷的「速度」相互竞争，结果可以是任何正数。</p>`
        }
      ],
      exercises: [
        {
          id: "ch3s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["洛必达法则条件"],
          style: "概念",
          stem: String.raw`<p>关于洛必达法则，下列说法正确的是（　）</p>`,
          options: [
            String.raw`<p>任何 $\dfrac00$ 型极限都能用洛必达法则求出值</p>`,
            String.raw`<p>只要分子分母都趋于零，即使不可导也能用法则</p>`,
            String.raw`<p>若 $\lim\dfrac{f'(x)}{g'(x)}$ 不存在（且非 $\infty$），则原极限也不存在</p>`,
            String.raw`<p>若 $\lim\dfrac{f'(x)}{g'(x)}$ 不存在（且非 $\infty$），不能断定原极限不存在</p>`
          ],
          answer: 3,
          hint: String.raw`<p>法则是充分条件；想想 $\dfrac{x+\sin x}{x}$ 在 $x\to\infty$ 时的表现。</p>`,
          solution: String.raw`<p>【思路】三条件中「导数之比的极限存在（或为无穷）」是前提，前提不满足时法则失效，但原极限可能存在。</p><p>【解】反例 $\lim_{x\to\infty}\dfrac{x+\sin x}{x}=1$ 存在，而导数之比 $1+\cos x$ 无极限，故第 3 项错、第 4 项对。第 1 项忽略失效情形；第 2 项忽略可导条件。</p><p>【答案】第 4 项。</p><p>【易错点】把「法则失效」当成「极限不存在」；这是选择题最爱考的概念陷阱。</p>`
        },
        {
          id: "ch3s2q2",
          type: "numeric",
          difficulty: 2,
          tags: ["洛必达法则"],
          style: "期末",
          stem: String.raw`<p>用洛必达法则求 $\lim_{x\to 0}\dfrac{1-\cos x}{x^2}$。（结果用小数或分数值作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>$\dfrac00$ 型，分子分母分别求导一次。</p>`,
          solution: String.raw`<p>【思路】$(1-\cos x)'=\sin x$，$(x^2)'=2x$。</p><p>【解】原式 $=\lim_{x\to 0}\dfrac{\sin x}{2x}=\dfrac12\lim_{x\to 0}\dfrac{\sin x}{x}=\dfrac12=0.5$。</p><p>【答案】$0.5$。</p><p>【易错点】$(1-\cos x)'$ 丢负号得 $-\sin x$；最后忘记重要极限 $\dfrac{\sin x}{x}\to 1$ 而答 $0$。本题结论 $1-\cos x\sim\dfrac{x^2}{2}$ 应记住。</p>`
        },
        {
          id: "ch3s2q3",
          type: "choice",
          difficulty: 2,
          tags: ["洛必达法则", "无穷大比较"],
          style: "期末",
          stem: String.raw`<p>$\lim_{x\to+\infty}\dfrac{\ln x}{x}=$（　）</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$+\infty$</p>`,
            String.raw`<p>不存在</p>`
          ],
          answer: 0,
          hint: String.raw`<p>$\dfrac{\infty}{\infty}$ 型，求导一次后观察。</p>`,
          solution: String.raw`<p>【思路】$\ln x$ 与 $x$ 都趋于 $+\infty$，用法则。</p><p>【解】原式 $=\lim_{x\to+\infty}\dfrac{1/x}{1}=\lim_{x\to+\infty}\dfrac1x=0$。</p><p>【答案】$0$（第 1 项）。</p><p>【易错点】凭「都趋于无穷」猜 $1$。记住增长速度的阶梯：$\ln x\ll x^{\alpha}\ll \mathrm{e}^{x}$（$x\to+\infty$，$\alpha>0$），慢的除以快的趋于 $0$。</p>`
        },
        {
          id: "ch3s2q4",
          type: "choice",
          difficulty: 3,
          tags: ["洛必达法则"],
          style: "期末",
          stem: String.raw`<p>$\lim_{x\to 0}\dfrac{x-\sin x}{x^3}=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac13$</p>`,
            String.raw`<p>$\dfrac16$</p>`,
            String.raw`<p>$0$</p>`,
            String.raw`<p>$\dfrac12$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>连续两次法则；差式中不能把 $\sin x$ 直接换成 $x$。</p>`,
          solution: String.raw`<p>【思路】$\dfrac00$ 型，逐次求导。</p><p>【解】原式 $=\lim_{x\to 0}\dfrac{1-\cos x}{3x^2}=\lim_{x\to 0}\dfrac{\sin x}{6x}=\dfrac16$。第二步也可用 $1-\cos x\sim\dfrac{x^2}{2}$ 直接得 $\dfrac{1}{6}$。</p><p>【答案】$\dfrac16$（第 2 项）。</p><p>【易错点】把 $\sin x$ 换成等价无穷小 $x$ 得 $0$（第 3 项是真实易错结果）——加减关系中逐项替换等价无穷小会丢失高阶信息；$(x-\sin x)'$ 符号写错得 $\dfrac{1+\cos x}{3x^2}\to\infty$。</p>`
        },
        {
          id: "ch3s2q5",
          type: "choice",
          difficulty: 3,
          tags: ["未定式转化"],
          style: "期末",
          stem: String.raw`<p>$\lim_{x\to 0^{+}}x\ln x=$（　）</p>`,
          options: [
            String.raw`<p>$-\infty$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$0$</p>`,
            String.raw`<p>$-1$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>$0\cdot\infty$ 型：写成 $\dfrac{\ln x}{1/x}$ 再用法则。</p>`,
          solution: String.raw`<p>【思路】把 $x$ 下放到分母成 $\dfrac1x$，化为 $\dfrac{\infty}{\infty}$ 型。</p><p>【解】$x\ln x=\dfrac{\ln x}{1/x}$，由法则：$\lim_{x\to 0^+}\dfrac{1/x}{-1/x^2}=\lim_{x\to 0^+}(-x)=0$。</p><p>【答案】$0$（第 3 项）。</p><p>【易错点】认为「$0$ 乘无穷大」是 $0$ 或 $\infty$ 而不动笔；下放对象选错（写成 $\dfrac{x}{1/\ln x}$）会越导越繁。结论「$x^{\alpha}\ln x\to 0$（$x\to 0^+$，$\alpha>0$）」值得记住。</p>`
        },
        {
          id: "ch3s2q6",
          type: "choice",
          difficulty: 3,
          tags: ["未定式转化"],
          style: "期末",
          stem: String.raw`<p>$\lim_{x\to 0}\left(\dfrac{1}{x}-\dfrac{1}{\mathrm{e}^{x}-1}\right)=$（　）</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$\dfrac12$</p>`,
            String.raw`<p>$-\dfrac12$</p>`,
            String.raw`<p>$1$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>$\infty-\infty$ 型先通分，再用两次法则。</p>`,
          solution: String.raw`<p>【思路】通分得 $\dfrac{\mathrm{e}^{x}-1-x}{x(\mathrm{e}^{x}-1)}$，$\dfrac00$ 型。</p><p>【解】第一次法则：$\dfrac{\mathrm{e}^{x}-1}{(\mathrm{e}^{x}-1)+x\mathrm{e}^{x}}$（仍 $\tfrac00$）；第二次：$\dfrac{\mathrm{e}^{x}}{2\mathrm{e}^{x}+x\mathrm{e}^{x}}=\dfrac{1}{2+x}\to\dfrac12$。</p><p>【答案】$\dfrac12$（第 2 项）。</p><p>【易错点】通分时分子写成 $x-(\mathrm{e}^{x}-1)$，符号相反得 $-\dfrac12$（第 3 项是真实易错结果）；分母求导漏掉乘积法则中的项。</p>`
        },
        {
          id: "ch3s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["幂指型极限"],
          style: "考研",
          stem: String.raw`<p>$\lim_{x\to 0}\left(\dfrac{\sin x}{x}\right)^{1/x^{2}}=$（　）</p>`,
          options: [
            String.raw`<p>$\mathrm{e}^{-1/2}$</p>`,
            String.raw`<p>$\mathrm{e}^{-1/3}$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$\mathrm{e}^{-1/6}$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>取对数得 $\dfrac{\ln(\sin x/x)}{x^2}$，用法则后把 $\sin x$ 与 $x$ 的三阶差导出来。</p>`,
          solution: String.raw`<p>【思路】$1^{\infty}$ 型。设极限为 $L$，$\ln L=\lim_{x\to 0}\dfrac{\ln\sin x-\ln x}{x^2}$。</p><p>【解】法则一次：$\dfrac{\cot x-1/x}{2x}=\dfrac{x\cos x-\sin x}{2x^2\sin x}$。因 $\sin x\sim x$，分母等价于 $2x^3$；对 $\dfrac{x\cos x-\sin x}{x^3}$ 用法则：$\dfrac{-x\sin x}{3x^2}=-\dfrac{\sin x}{3x}\to-\dfrac13$。故 $\ln L=\dfrac{-1/3}{2}=-\dfrac16$，$L=\mathrm{e}^{-1/6}$。</p><p>【答案】$\mathrm{e}^{-1/6}$（第 4 项）。</p><p>【易错点】认为底数 $\to 1$ 就答 $1$（第 3 项）；用泰勒 $\sin x=x-\dfrac{x^3}{6}+o(x^3)$ 可秒杀：$\ln\dfrac{\sin x}{x}\sim-\dfrac{x^2}{6}$。</p>`
        },
        {
          id: "ch3s2q8",
          type: "numeric",
          difficulty: 4,
          tags: ["洛必达失效"],
          style: "考研",
          stem: String.raw`<p>求 $\lim_{x\to\infty}\dfrac{x+\sin x}{x}$。（先判断洛必达法则是否适用；结果用小数或分数值作答）</p>`,
          answer: 1,
          hint: String.raw`<p>拆成 $1+\dfrac{\sin x}{x}$，用「有界量乘无穷小」。</p>`,
          solution: String.raw`<p>【思路】虽为 $\dfrac{\infty}{\infty}$ 型，但导数之比 $\dfrac{1+\cos x}{1}$ 振荡无极限，法则失效，须直接变形。</p><p>【解】$\dfrac{x+\sin x}{x}=1+\dfrac{\sin x}{x}$。$|\sin x|\le 1$ 有界，$\dfrac1x\to 0$，故 $\dfrac{\sin x}{x}\to 0$，原极限 $=1$。</p><p>【答案】$1$。</p><p>【易错点】用法则后见 $1+\cos x$ 无极限就答「不存在」——法则失效不等于极限不存在；本题是「失效情形」的标准反例，务必记住。</p>`
        }
      ]
    },
    {
      id: "ch3s3",
      title: "泰勒公式",
      minutes: 45,
      concept: String.raw`<p>微分用直线近似曲线：$f(x)\approx f(x_0)+f'(x_0)(x-x_0)$，误差是 $o(x-x_0)$。但直线只能匹配「高度」与「斜率」，弯得厉害的函数近似得很差。自然的想法：用<strong>多项式</strong>去匹配函数在 $x_0$ 处的各阶导数——高度、斜率、弯曲程度、弯曲的变化率……匹配到 $n$ 阶，就得到 $n$ 次泰勒多项式，误差是比 $(x-x_0)^n$ 更高阶的无穷小。泰勒公式是「以直代曲」的升级版，也是求极限的终极武器。</p><div class="thm"><strong>定理 3.5（泰勒定理，拉格朗日余项）</strong> 设 $f(x)$ 在含 $x_0$ 的某开区间内具有直到 $n+1$ 阶的导数，则对该区间内任意 $x$，$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n(x),\quad R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1},$$ 其中 $\xi$ 介于 $x_0$ 与 $x$ 之间。$x_0=0$ 时称为<strong>麦克劳林公式</strong>。拉格朗日余项是「精确的误差表达式」，可用于误差估计与不等式证明（$n=0$ 时就是拉格朗日中值定理）。</div><div class="thm"><strong>定理 3.6（皮亚诺余项）</strong> 若 $f(x)$ 在 $x_0$ 处有直到 $n$ 阶的导数，则在 $x_0$ 附近 $$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\big((x-x_0)^n\big)\quad(x\to x_0).$$ 皮亚诺余项只说「误差是更高阶无穷小」，不给具体值，专用于<strong>求极限</strong>；条件也更弱（只需在 $x_0$ 一点有 $n$ 阶导数）。</div><p><strong>常用麦克劳林展开</strong>（皮亚诺余项，务必背熟，注意符号与分母）：</p><table><thead><tr><th>函数</th><th>展开式</th></tr></thead><tbody><tr><td>$\mathrm{e}^{x}$</td><td>$1+x+\dfrac{x^2}{2!}+\cdots+\dfrac{x^n}{n!}+o(x^n)$</td></tr><tr><td>$\sin x$</td><td>$x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\cdots$（奇次幂，正负交替）</td></tr><tr><td>$\cos x$</td><td>$1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\cdots$（偶次幂，正负交替）</td></tr><tr><td>$\ln(1+x)$</td><td>$x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\cdots+(-1)^{n-1}\dfrac{x^n}{n}+o(x^n)$（分母是 $n$，不是 $n!$）</td></tr><tr><td>$(1+x)^{\alpha}$</td><td>$1+\alpha x+\dfrac{\alpha(\alpha-1)}{2!}x^2+\cdots$</td></tr><tr><td>$\dfrac{1}{1-x}$</td><td>$1+x+x^2+\cdots+x^n+o(x^n)$</td></tr></tbody></table><div class="warn"><strong>易错警示</strong> ① $\sin x$ 的三阶项是 $-\dfrac{x^3}{6}$，$\cos x$ 的四阶项是 $+\dfrac{x^4}{24}$，符号与阶乘最常写错；② $\ln(1+x)$ 的系数分母是 $n$ 而非 $n!$；③ 展开阶数不够：分子相减后低阶项抵消时，必须展到<strong>第一个不抵消的阶</strong>，否则得到错误的 $0$；④ 复合代入要整体代：$\mathrm{e}^{-x^2/2}$ 是把 $-\dfrac{x^2}{2}$ 代入 $\mathrm{e}^{u}$ 的展开，平方项产生 $x^4$ 阶贡献，不能漏。</div><div class="method"><strong>解题套路：泰勒求极限与阶数选择</strong> <ol><li>看分母（或比较基准）的阶数 $m$，分子各项统一展到 $x^m$；</li><li>若分子是差式且低阶项抵消，继续提高阶数直到出现非零项；「展到抵消后第一项」是总原则；</li><li>合并同次幂系数，除以分母取极限；$o(x^m)$ 除以 $x^m$ 趋于 $0$；</li><li>证明不等式或估计误差时改用<strong>拉格朗日余项</strong>，对 $f^{(n+1)}(\xi)$ 放缩。</li></ol></div>`,
      examples: [
        {
          title: "例1 泰勒公式求极限（抵消到四阶）",
          problem: String.raw`<p>求 $\lim_{x\to 0}\dfrac{\cos x-\mathrm{e}^{-x^{2}/2}}{x^{4}}$。</p>`,
          solution: String.raw`<p>【分析】分母是 $x^4$，分子两项都展到 $x^4$。注意二阶项会抵消，这正是「阶数必须足够」的典型题；用洛必达要导四次，泰勒一步到位。</p><p>【解】$$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4).$$ 把 $u=-\dfrac{x^2}{2}$ 代入 $\mathrm{e}^{u}=1+u+\dfrac{u^2}{2}+o(u^2)$：$$\mathrm{e}^{-x^2/2}=1-\frac{x^2}{2}+\frac{1}{2}\cdot\frac{x^4}{4}+o(x^4)=1-\frac{x^2}{2}+\frac{x^4}{8}+o(x^4).$$ 相减：$\cos x-\mathrm{e}^{-x^2/2}=\left(\dfrac{1}{24}-\dfrac{1}{8}\right)x^4+o(x^4)=-\dfrac{x^4}{12}+o(x^4)$。故原极限 $=-\dfrac{1}{12}$。</p><p>【点评】① 若只展到 $x^2$，分子得 $o(x^2)$，除以 $x^4$ 无法判断——阶数不够是本题最大陷阱；② $\dfrac{1}{24}-\dfrac{1}{8}=\dfrac{1-3}{24}=-\dfrac{1}{12}$，通分细心；③ 本题为考研经典题型，记住「$\cos x$ 与 $\mathrm{e}^{-x^2/2}$ 前三项相同，差在四阶」。</p>`
        },
        {
          title: "例2 拉格朗日余项证明不等式",
          problem: String.raw`<p>证明：当 $x>0$ 时，$\ln(1+x)>x-\dfrac{x^2}{2}$。</p>`,
          solution: String.raw`<p>【分析】要证「函数大于其二次泰勒多项式」，只需证拉格朗日余项为正。写出带拉格朗日余项的二阶麦克劳林公式。</p><p>【解】设 $f(t)=\ln(1+t)$，则 $f'(t)=\dfrac{1}{1+t}$，$f''(t)=-\dfrac{1}{(1+t)^2}$，$f'''(t)=\dfrac{2}{(1+t)^3}$。在 $t=0$ 处展开到二阶：$$\ln(1+x)=x-\frac{x^2}{2}+\frac{f'''(\xi)}{3!}x^3=x-\frac{x^2}{2}+\frac{x^3}{3(1+\xi)^3},\quad 0<\xi<x.$$ 当 $x>0$ 时，$1+\xi>1>0$，故余项 $\dfrac{x^3}{3(1+\xi)^3}>0$，即 $\ln(1+x)>x-\dfrac{x^2}{2}$。证毕。</p><p>【点评】① 拉格朗日余项的优势在于<strong>符号可判</strong>：$f'''$ 在 $(0,x)$ 上恒正，余项必正；② 同法可证 $x>0$ 时 $\mathrm{e}^{x}>1+x+\dfrac{x^2}{2}$（三阶余项 $\dfrac{\mathrm{e}^{\xi}x^3}{6}>0$）；③ 这类题也可用单调性（第 4 节方法），但泰勒余项法一步到位，是考研证明题的常用套路。</p>`
        }
      ],
      exercises: [
        {
          id: "ch3s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["麦克劳林展开"],
          style: "概念",
          stem: String.raw`<p>$\sin x$ 的麦克劳林展开式中 $x^3$ 的系数是（　）</p>`,
          options: [
            String.raw`<p>$\dfrac16$</p>`,
            String.raw`<p>$-\dfrac16$</p>`,
            String.raw`<p>$-\dfrac13$</p>`,
            String.raw`<p>$\dfrac13$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>$\sin x=x-\dfrac{x^3}{3!}+\cdots$，注意 $3!=6$。</p>`,
          solution: String.raw`<p>【思路】背表：$\sin x$ 奇次幂、正负交替，三阶项为 $-\dfrac{x^3}{3!}$。</p><p>【解】系数为 $-\dfrac{1}{3!}=-\dfrac16$。</p><p>【答案】$-\dfrac16$（第 2 项）。</p><p>【易错点】漏负号得 $\dfrac16$；把 $3!$ 算成 $3$ 得 $-\dfrac13$。也可用 $\dfrac{f'''(0)}{3!}$ 验证：$(\sin x)'''=-\cos x$，在 $0$ 处为 $-1$。</p>`
        },
        {
          id: "ch3s3q2",
          type: "numeric",
          difficulty: 2,
          tags: ["泰勒求极限"],
          style: "期末",
          stem: String.raw`<p>用泰勒公式求 $\lim_{x\to 0}\dfrac{\mathrm{e}^{x}-1-x}{x^2}$。（结果用小数或分数值作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>$\mathrm{e}^{x}=1+x+\dfrac{x^2}{2}+o(x^2)$，代入相减。</p>`,
          solution: String.raw`<p>【思路】分母二阶，分子展到二阶。</p><p>【解】$\mathrm{e}^{x}-1-x=\dfrac{x^2}{2}+o(x^2)$，除以 $x^2$ 得 $\dfrac12+\dfrac{o(x^2)}{x^2}\to\dfrac12=0.5$。</p><p>【答案】$0.5$。</p><p>【易错点】只展到一阶得 $o(x)$，无法除以 $x^2$ 判断；本题与洛必达两次结果一致，可互验。</p>`
        },
        {
          id: "ch3s3q3",
          type: "choice",
          difficulty: 2,
          tags: ["麦克劳林展开"],
          style: "期末",
          stem: String.raw`<p>$\ln(1+x)$ 展开到二阶（皮亚诺余项）为（　）</p>`,
          options: [
            String.raw`<p>$x+\dfrac{x^2}{2}+o(x^2)$</p>`,
            String.raw`<p>$x-x^2+o(x^2)$</p>`,
            String.raw`<p>$x-\dfrac{x^2}{2}+o(x^2)$</p>`,
            String.raw`<p>$-x-\dfrac{x^2}{2}+o(x^2)$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>$\ln(1+x)$ 正负交替，系数分母是 $n$ 不是 $n!$。</p>`,
          solution: String.raw`<p>【思路】$\ln(1+x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\cdots$。</p><p>【解】二阶截断即 $x-\dfrac{x^2}{2}+o(x^2)$。验证：$f'(0)=1$，$f''(0)=-1$，故二阶系数 $\dfrac{-1}{2!}=-\dfrac12$。</p><p>【答案】第 3 项。</p><p>【易错点】符号记反（第 1 项）；把分母 $2$ 误写成 $2!$ 之外的值或漏掉 $\dfrac12$（第 2 项）。</p>`
        },
        {
          id: "ch3s3q4",
          type: "choice",
          difficulty: 3,
          tags: ["泰勒求极限"],
          style: "期末",
          stem: String.raw`<p>$\lim_{x\to 0}\dfrac{\tan x-\sin x}{x^3}=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac16$</p>`,
            String.raw`<p>$\dfrac13$</p>`,
            String.raw`<p>$0$</p>`,
            String.raw`<p>$\dfrac12$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>提公因式：$\tan x-\sin x=\sin x\cdot\dfrac{1-\cos x}{\cos x}$，再用等价无穷小。</p>`,
          solution: String.raw`<p>【思路】差式先变形再替换，避免逐项替换丢阶。</p><p>【解】$\tan x-\sin x=\dfrac{\sin x}{\cos x}(1-\cos x)$。当 $x\to 0$：$\sin x\sim x$，$1-\cos x\sim\dfrac{x^2}{2}$，$\cos x\to 1$，故分子等价于 $\dfrac{x^3}{2}$，极限为 $\dfrac12$。泰勒验证：$\tan x=x+\dfrac{x^3}{3}+o(x^3)$，减 $\sin x=x-\dfrac{x^3}{6}+o(x^3)$ 得 $\dfrac{x^3}{2}$。</p><p>【答案】$\dfrac12$（第 4 项）。</p><p>【易错点】把 $\tan x,\sin x$ 都换成 $x$ 得 $0$（第 3 项是真实易错结果）；只算 $\tan x$ 的三阶项 $\dfrac13$ 而漏掉 $-\sin x$ 贡献的 $\dfrac16$。</p>`
        },
        {
          id: "ch3s3q5",
          type: "numeric",
          difficulty: 3,
          tags: ["泰勒求极限"],
          style: "期末",
          stem: String.raw`<p>用泰勒公式求 $\lim_{x\to 0}\dfrac{\ln(1+x)-x}{x^2}$。（结果用小数或分数值作答）</p>`,
          answer: -0.5,
          hint: String.raw`<p>$\ln(1+x)=x-\dfrac{x^2}{2}+o(x^2)$。</p>`,
          solution: String.raw`<p>【思路】分子一阶项抵消，二阶项 $-\dfrac{x^2}{2}$ 是主角。</p><p>【解】$\ln(1+x)-x=-\dfrac{x^2}{2}+o(x^2)$，除以 $x^2$ 趋于 $-\dfrac12=-0.5$。</p><p>【答案】$-0.5$。</p><p>【易错点】漏负号答 $0.5$；把 $\ln(1+x)$ 二阶系数误记为 $-\dfrac1{2!}$ 之外的值。注意答案是负数，符合 $x>0$ 时 $\ln(1+x)<x$ 的直觉。</p>`
        },
        {
          id: "ch3s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["泰勒求极限", "阶数选择"],
          style: "期末",
          stem: String.raw`<p>$\lim_{x\to 0}\dfrac{\cos x-1+\dfrac{x^2}{2}}{x^4}=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac{1}{24}$</p>`,
            String.raw`<p>$\dfrac{1}{12}$</p>`,
            String.raw`<p>$\dfrac12$</p>`,
            String.raw`<p>$0$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>分母四阶，$\cos x$ 必须展到 $x^4$：$1-\dfrac{x^2}{2}+\dfrac{x^4}{24}+o(x^4)$。</p>`,
          solution: String.raw`<p>【思路】分子中 $-1+\dfrac{x^2}{2}$ 恰好抵消 $\cos x$ 的前两项，剩四阶项。</p><p>【解】$\cos x-1+\dfrac{x^2}{2}=\dfrac{x^4}{24}+o(x^4)$，除以 $x^4$ 趋于 $\dfrac{1}{24}$。</p><p>【答案】$\dfrac{1}{24}$（第 1 项）。</p><p>【易错点】只展到二阶得 $o(x^2)$，误判为 $0$（第 4 项是真实易错结果）；$\cos x$ 四阶项系数是 $\dfrac{1}{4!}=\dfrac{1}{24}$，不是 $\dfrac{1}{12}$。</p>`
        },
        {
          id: "ch3s3q7",
          type: "choice",
          difficulty: 4,
          tags: ["泰勒求极限", "幂指函数"],
          style: "考研",
          stem: String.raw`<p>$\lim_{x\to 0}\dfrac{(1+x)^{1/x}-\mathrm{e}}{x}=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac{\mathrm{e}}{2}$</p>`,
            String.raw`<p>$-\mathrm{e}$</p>`,
            String.raw`<p>$-\dfrac{\mathrm{e}}{2}$</p>`,
            String.raw`<p>$0$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>写成 $\mathrm{e}^{\ln(1+x)/x}$，把指数展到一阶：$\dfrac{\ln(1+x)}{x}=1-\dfrac{x}{2}+o(x)$。</p>`,
          solution: String.raw`<p>【思路】$(1+x)^{1/x}\to\mathrm{e}$，分子是「趋于 $\mathrm{e}$ 的速度」问题，需展到一阶。</p><p>【解】$\dfrac{\ln(1+x)}{x}=1-\dfrac{x}{2}+o(x)$，故 $(1+x)^{1/x}=\mathrm{e}\cdot\mathrm{e}^{-x/2+o(x)}=\mathrm{e}\left(1-\dfrac{x}{2}+o(x)\right)$。减去 $\mathrm{e}$ 再除以 $x$：$\dfrac{-\mathrm{e}x/2+o(x)}{x}\to-\dfrac{\mathrm{e}}{2}$。</p><p>【答案】$-\dfrac{\mathrm{e}}{2}$（第 3 项）。</p><p>【易错点】认为 $(1+x)^{1/x}\approx\mathrm{e}$ 就答 $0$（第 4 项）；漏掉外层 $\mathrm{e}$ 因子答 $-\dfrac12$；符号弄反答 $\dfrac{\mathrm{e}}{2}$。</p>`
        },
        {
          id: "ch3s3q8",
          type: "choice",
          difficulty: 4,
          tags: ["泰勒求极限", "变量代换"],
          style: "考研",
          stem: String.raw`<p>$\lim_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac1x\right)\right]=$（　）</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$\dfrac12$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$+\infty$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>令 $t=\dfrac1x\to 0$，原式化为 $\dfrac{t-\ln(1+t)}{t^2}$。</p>`,
          solution: String.raw`<p>【思路】$\infty-\infty$ 型，先代换把无穷远点搬到原点，再用泰勒。</p><p>【解】令 $t=\dfrac1x$，则 $x-x^2\ln\left(1+\dfrac1x\right)=\dfrac1t-\dfrac{\ln(1+t)}{t^2}=\dfrac{t-\ln(1+t)}{t^2}$。由 $\ln(1+t)=t-\dfrac{t^2}{2}+o(t^2)$，分子 $=\dfrac{t^2}{2}+o(t^2)$，极限为 $\dfrac12$。</p><p>【答案】$\dfrac12$（第 2 项）。</p><p>【易错点】把 $\ln\left(1+\dfrac1x\right)$ 换成等价无穷小 $\dfrac1x$ 得 $0$（第 1 项是真实易错结果）——差式中替换丢掉了二阶项；代换后分母通分出错。</p>`
        }
      ]
    },
    {
      id: "ch3s4",
      title: "单调性、极值与最值",
      minutes: 40,
      concept: String.raw`<p>导数是切线斜率：斜率为正，曲线「上坡」；斜率为负，曲线「下坡」。于是<strong>导数的符号决定函数的单调性</strong>，而「峰」与「谷」出现在升降转换之处。这把第 2 章的求导计算变成了分析函数性态的工具，也是不等式证明与应用最值问题的基础。</p><div class="thm"><strong>定理 3.7（单调性判别法）</strong> 设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导。若在 $(a,b)$ 内 $f'(x)>0$，则 $f$ 在 $[a,b]$ 上严格单调增加；若 $f'(x)<0$，则严格单调减少。（个别点处 $f'=0$ 不影响结论，如 $x^3$ 在 $\mathbb{R}$ 上仍严格递增。）证明依据正是拉格朗日中值定理：$f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)$。</div><div class="def"><strong>定义 3.1（驻点与极值点）</strong> 使 $f'(x)=0$ 的点称为<strong>驻点</strong>。若存在 $x_0$ 的某邻域，其中恒有 $f(x)\le f(x_0)$（或 $\ge$），则 $x_0$ 为<strong>极大（小）值点</strong>。极值是<strong>局部</strong>概念：某处的极大值完全可以小于另一处的极小值。</div><div class="thm"><strong>定理 3.8（极值的第一充分条件）</strong> 设 $f$ 在 $x_0$ 连续，在 $x_0$ 的某去心邻域内可导。当 $x$ 从左到右经过 $x_0$ 时：① $f'$ 由正变负 $\Rightarrow$ $x_0$ 是极大值点；② 由负变正 $\Rightarrow$ 极小值点；③ 不变号 $\Rightarrow$ 不是极值点。此法对<strong>不可导点</strong>同样适用（如 $|x|$ 在 $0$ 处由负变正，取极小值）。</div><div class="thm"><strong>定理 3.9（极值的第二充分条件）</strong> 设 $f'(x_0)=0$ 且 $f''(x_0)$ 存在：$f''(x_0)>0\Rightarrow$ 极小值点；$f''(x_0)<0\Rightarrow$ 极大值点；$f''(x_0)=0$ 时<strong>无法判定</strong>（$x^3$ 与 $x^4$ 在 $0$ 处都有 $f'=f''=0$，前者非极值、后者极小），须退回第一充分条件。</div><div class="warn"><strong>易错警示</strong> ① 驻点未必是极值点（$x^3$ 在 $0$）；极值点未必是驻点（$|x|$ 在 $0$ 不可导）；可疑点 = 驻点 + 不可导点，都要检查；② 求<strong>闭区间</strong>最值时漏掉端点：最值可能在端点取得，必须把「驻点、不可导点、端点」的函数值全部比较；③ 极值与最值不同：极大值未必是最大值；④ 应用题中若区间内部只有唯一驻点且由实际意义知最值存在，则该驻点就是最值点，无需再证。</div><div class="method"><strong>解题套路</strong> <ol><li>单调区间与极值：求 $f'$，解 $f'=0$ 并找不可导点，用这些点划分定义域，列表标各段 $f'$ 符号，升降转换处读极值；</li><li>闭区间最值：比较所有可疑点与端点的函数值，最大者为最大值、最小者为最小值；</li><li>应用题：设变量 → 建目标函数并写出定义域 → 求导找唯一驻点 → 由实际意义下结论；</li><li>不等式证明三法：① <strong>单调性法</strong>：构造 $F(x)$，证 $F$ 单调且端点值 $F(a)=0$；② <strong>最值法</strong>：证 $F$ 的最小值 $\ge 0$；③ <strong>中值定理/泰勒余项法</strong>：对 $f'(\xi)$ 或余项放缩（见第 1、3 节）。</li></ol></div>`,
      examples: [
        {
          title: "例1 求单调区间与极值",
          problem: String.raw`<p>求 $f(x)=x^3-3x^2-9x+5$ 的单调区间与极值。</p>`,
          solution: String.raw`<p>【分析】三次多项式处处可导，只需解 $f'=0$，再列表判号。</p><p>【解】$f'(x)=3x^2-6x-9=3(x-3)(x+1)$，驻点 $x=-1,3$。列表：</p><table><thead><tr><th>区间</th><th>$(-\infty,-1)$</th><th>$(-1,3)$</th><th>$(3,+\infty)$</th></tr></thead><tbody><tr><td>$f'$ 符号</td><td>$+$</td><td>$-$</td><td>$+$</td></tr><tr><td>$f$</td><td>增</td><td>减</td><td>增</td></tr></tbody></table><p>故单调增区间 $(-\infty,-1)$ 与 $(3,+\infty)$，单调减区间 $(-1,3)$。$x=-1$ 处由增变减，极大值 $f(-1)=-1-3+9+5=10$；$x=3$ 处由减变增，极小值 $f(3)=27-27-27+5=-22$。</p><p>【点评】① 因式分解 $f'$ 是判号的关键；② 极大值 $10$ 与极小值 $-22$ 都是局部概念；③ 若再问 $[-2,4]$ 上的最值，需补算端点 $f(-2)=-8-12+18+5=3$，$f(4)=64-48-36+5=-15$，比较得最大值 $10$、最小值 $-22$。</p>`
        },
        {
          title: "例2 应用题：用料最省的易拉罐",
          problem: String.raw`<p>制造一个容积为 $V$ 的<strong>无盖</strong>圆柱形容器，问底半径 $r$ 与高 $h$ 之比为多少时，所用材料（表面积）最省？</p>`,
          solution: String.raw`<p>【分析】目标函数是表面积，约束是体积固定；用约束消去 $h$，化成一元函数求最小值。</p><p>【解】表面积 $S=\pi r^2+2\pi rh$（一个底 + 侧面），体积 $V=\pi r^2 h$，故 $h=\dfrac{V}{\pi r^2}$，代入得 $$S(r)=\pi r^2+\frac{2V}{r},\quad r>0.$$ 求导：$S'(r)=2\pi r-\dfrac{2V}{r^2}$。令 $S'=0$ 得 $r^3=\dfrac{V}{\pi}$，即唯一驻点 $r_0=\sqrt[3]{\dfrac{V}{\pi}}$。又 $S''(r)=2\pi+\dfrac{4V}{r^3}>0$，故 $r_0$ 是极小值点；由实际意义（最省用料必然存在）且驻点唯一，它就是最小值点。此时 $$h=\frac{V}{\pi r_0^2}=\frac{\pi r_0^3}{\pi r_0^2}=r_0,$$ 即 $h:r=1:1$ 时用料最省。</p><p>【点评】① 应用题四步「设变量、建函数、求驻点、下结论」缺一不可，定义域 $r>0$ 要写明；② 「唯一驻点 + 实际最值存在」可免二阶判别，但写 $S''>0$ 更稳妥；③ 结论漂亮：无盖罐高等于底半径（有盖罐则是高等于直径，可自证）。</p>`
        }
      ],
      exercises: [
        {
          id: "ch3s4q1",
          type: "choice",
          difficulty: 1,
          tags: ["驻点与极值点"],
          style: "概念",
          stem: String.raw`<p>$x=0$ 是函数 $f(x)=x^3$ 的（　）</p>`,
          options: [
            String.raw`<p>驻点，且是极小值点</p>`,
            String.raw`<p>驻点，且是极大值点</p>`,
            String.raw`<p>驻点，但不是极值点</p>`,
            String.raw`<p>不是驻点</p>`
          ],
          answer: 2,
          hint: String.raw`<p>$f'(0)=0$，但 $f'=3x^2$ 在 $0$ 两侧同号。</p>`,
          solution: String.raw`<p>【思路】驻点看 $f'=0$；极值看升降是否转换。</p><p>【解】$f'(x)=3x^2$，$f'(0)=0$，是驻点；但 $x<0$ 与 $x>0$ 时都有 $f'>0$，函数一直递增，$0$ 不是极值点。</p><p>【答案】第 3 项。</p><p>【易错点】把「驻点」直接当「极值点」；$x^3$ 是驻点非极值的标准反例，必须记住。</p>`
        },
        {
          id: "ch3s4q2",
          type: "numeric",
          difficulty: 2,
          tags: ["极值计算"],
          style: "期末",
          stem: String.raw`<p>求 $f(x)=x^3-3x+1$ 的极小值。（结果用小数或分数值作答）</p>`,
          answer: -1,
          hint: String.raw`<p>解 $f'=3x^2-3=0$，用 $f''=6x$ 的符号挑出极小值点。</p>`,
          solution: String.raw`<p>【思路】驻点 $x=\pm 1$；$f''(x)=6x$，$f''(1)=6>0$ 为极小值点，$f''(-1)=-6<0$ 为极大值点。</p><p>【解】极小值 $f(1)=1-3+1=-1$。（极大值 $f(-1)=-1+3+1=3$，注意区分。）</p><p>【答案】$-1$。</p><p>【易错点】把极大值 $3$ 当答案；或把「极小值点 $x=1$」当「极小值」——题目问的是函数值。</p>`
        },
        {
          id: "ch3s4q3",
          type: "choice",
          difficulty: 2,
          tags: ["极值判别法"],
          style: "概念",
          stem: String.raw`<p>下列命题正确的是（　）</p>`,
          options: [
            String.raw`<p>驻点一定是极值点</p>`,
            String.raw`<p>极值点一定是驻点</p>`,
            String.raw`<p>若 $f'(x_0)=0$ 且 $f''(x_0)>0$，则 $x_0$ 是极小值点</p>`,
            String.raw`<p>若 $f''(x_0)=0$，则 $x_0$ 一定不是极值点</p>`
          ],
          answer: 2,
          hint: String.raw`<p>第二充分条件的内容；反例想 $x^3$、$|x|$、$x^4$。</p>`,
          solution: String.raw`<p>【思路】逐条对照定理与反例。</p><p>【解】第 3 项是第二充分条件原文。$x^3$ 在 $0$ 是驻点非极值，否定第 1 项；$|x|$ 在 $0$ 取极小值但不可导、非驻点，否定第 2 项；$x^4$ 在 $0$ 有 $f''(0)=0$ 却取极小值，否定第 4 项。</p><p>【答案】第 3 项。</p><p>【易错点】$f''(x_0)=0$ 时第二充分条件失效，但失效不代表「不是极值」，须用第一充分条件再判。</p>`
        },
        {
          id: "ch3s4q4",
          type: "numeric",
          difficulty: 3,
          tags: ["闭区间最值"],
          style: "期末",
          stem: String.raw`<p>求 $f(x)=x^3-3x$ 在闭区间 $[0,2]$ 上的最大值。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>比较区间内驻点与两个端点的函数值。</p>`,
          solution: String.raw`<p>【思路】$f'=3x^2-3=0$ 得 $x=\pm 1$，落在 $[0,2]$ 内的只有 $x=1$。</p><p>【解】$f(0)=0$，$f(1)=1-3=-2$，$f(2)=8-6=2$。比较得最大值 $2$（在端点 $x=2$ 取得），最小值 $-2$。</p><p>【答案】$2$。</p><p>【易错点】只算驻点漏端点，误答 $0$ 或 $-2$；把区间外的 $x=-1$（极大值点）也算进来。闭区间最值必须「驻点 + 不可导点 + 端点」全比较。</p>`
        },
        {
          id: "ch3s4q5",
          type: "choice",
          difficulty: 3,
          tags: ["单调性判别"],
          style: "期末",
          stem: String.raw`<p>函数 $f(x)=\dfrac{\ln x}{x}$ 的单调增加区间是（　）</p>`,
          options: [
            String.raw`<p>$(0,\mathrm{e})$</p>`,
            String.raw`<p>$(\mathrm{e},+\infty)$</p>`,
            String.raw`<p>$(0,1)$</p>`,
            String.raw`<p>$(1,+\infty)$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>商的求导法则：$f'(x)=\dfrac{1-\ln x}{x^2}$，分母恒正，只看分子。</p>`,
          solution: String.raw`<p>【思路】定义域 $x>0$；$f'>0\iff 1-\ln x>0\iff \ln x<1\iff x<\mathrm{e}$。</p><p>【解】$f'(x)=\dfrac{(1/x)\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$。故增区间 $(0,\mathrm{e})$，减区间 $(\mathrm{e},+\infty)$，$x=\mathrm{e}$ 处取最大值 $\dfrac1{\mathrm{e}}$。</p><p>【答案】$(0,\mathrm{e})$（第 1 项）。</p><p>【易错点】$\ln x<1$ 解成 $x<1$（忘记 $1=\ln\mathrm{e}$）；求导时分子写成 $\ln x-1$ 导致增减颠倒。</p>`
        },
        {
          id: "ch3s4q6",
          type: "choice",
          difficulty: 3,
          tags: ["不等式证明"],
          style: "期末",
          stem: String.raw`<p>当 $x>0$ 时，下列不等式恒成立的是（　）</p>`,
          options: [
            String.raw`<p>$\ln(1+x)>x$</p>`,
            String.raw`<p>$\sin x>x$</p>`,
            String.raw`<p>$\mathrm{e}^{x}>1+x$</p>`,
            String.raw`<p>$\cos x>1$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>构造 $F(x)=\mathrm{e}^{x}-1-x$，看 $F(0)$ 与 $F'$ 的符号。</p>`,
          solution: String.raw`<p>【思路】单调性法证不等式：移项构造 $F$，证其单调且起点为零。</p><p>【解】设 $F(x)=\mathrm{e}^{x}-1-x$，$F(0)=0$，$F'(x)=\mathrm{e}^{x}-1>0$（$x>0$），故 $F$ 严格递增，$F(x)>F(0)=0$，即 $\mathrm{e}^{x}>1+x$。其余：$x>0$ 时 $\ln(1+x)<x$、$\sin x<x$（同法可证），$\cos x\le 1$ 恒成立。</p><p>【答案】第 3 项。</p><p>【易错点】$\ln(1+x)$ 与 $x$、$\sin x$ 与 $x$ 的大小方向记反；记住 $x>0$ 时 $\sin x<x<\tan x$（$(0,\pi/2)$ 内）与 $\ln(1+x)<x<\mathrm{e}^{x}-1$。</p>`
        },
        {
          id: "ch3s4q7",
          type: "choice",
          difficulty: 4,
          tags: ["方程根的个数"],
          style: "考研",
          stem: String.raw`<p>方程 $x^3-3x+1=0$ 的实根个数为（　）</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$2$</p>`,
            String.raw`<p>$3$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>求极值：极大值与极小值异号，则三个单调段各穿过 $x$ 轴一次。</p>`,
          solution: String.raw`<p>【思路】设 $f(x)=x^3-3x+1$，用极值的符号判断图像与 $x$ 轴的交点数。</p><p>【解】$f'=3(x^2-1)$，极大值 $f(-1)=3>0$，极小值 $f(1)=-1<0$。又 $x\to-\infty$ 时 $f\to-\infty$，$x\to+\infty$ 时 $f\to+\infty$。三个单调区间 $(-\infty,-1),(-1,1),(1,+\infty)$ 上函数值分别从 $-\infty$ 升到 $3$、从 $3$ 降到 $-1$、从 $-1$ 升到 $+\infty$，各恰有一个零点，共 $3$ 个实根。</p><p>【答案】$3$（第 4 项）。</p><p>【易错点】只算一个极值就下结论；三次方程「极大值与极小值异号 $\iff$ 三个不同实根」是标准结论。</p>`
        },
        {
          id: "ch3s4q8",
          type: "choice",
          difficulty: 4,
          tags: ["最值", "幂指函数"],
          style: "考研",
          stem: String.raw`<p>函数 $f(x)=x^{1/x}$（$x>0$）的最大值为（　）</p>`,
          options: [
            String.raw`<p>$\mathrm{e}$</p>`,
            String.raw`<p>$\mathrm{e}^{1/\mathrm{e}}$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$\mathrm{e}^{2}$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>取对数：$\ln f=\dfrac{\ln x}{x}$，最大值点与 $\dfrac{\ln x}{x}$ 相同。</p>`,
          solution: String.raw`<p>【思路】$\ln$ 单调递增，$f$ 与 $\ln f$ 在同一点取最大值。</p><p>【解】设 $g(x)=\ln f(x)=\dfrac{\ln x}{x}$，$g'(x)=\dfrac{1-\ln x}{x^2}$，在 $(0,\mathrm{e})$ 为正、$(\mathrm{e},+\infty)$ 为负，故 $g$ 在 $x=\mathrm{e}$ 取最大值 $g(\mathrm{e})=\dfrac1{\mathrm{e}}$。从而 $f$ 的最大值为 $\mathrm{e}^{1/\mathrm{e}}$。</p><p>【答案】$\mathrm{e}^{1/\mathrm{e}}$（第 2 项）。</p><p>【易错点】求出 $g$ 的最大值 $\dfrac1{\mathrm{e}}$ 就作答（忘记指数还原）；或误答最大值点 $\mathrm{e}$。本题与「$\sqrt[2]{2}$ 与 $\sqrt[3]{3}$ 谁大」同类，是考研高频模型。</p>`
        }
      ]
    },
    {
      id: "ch3s5",
      title: "凹凸性、渐近线与函数作图",
      minutes: 40,
      concept: String.raw`<p>单调性回答「升还是降」，但同样是上升，可以是「越来越快地升」（加速）或「越来越慢地升」（减速）——弯曲方向不同。二阶导数刻画一阶导数的变化，正好描述这种<strong>弯曲方向</strong>：$f''>0$ 时斜率递增，曲线像能盛水的碗，开口向上；$f''<0$ 时像倒扣的碗。再配上渐近线（曲线无限延伸时贴近的直线），就能不描大量点而画出函数的整体形态。</p><div class="def"><strong>定义 3.1（凹凸性，沿用同济教材约定）</strong> 若区间内任意两点弦的中点总在曲线<strong>上方</strong>，即 $f\left(\dfrac{x_1+x_2}{2}\right)<\dfrac{f(x_1)+f(x_2)}{2}$，称曲线在该区间是<strong>凹的</strong>（开口向上）；反之称为<strong>凸的</strong>（开口向下）。</div><div class="thm"><strong>定理 3.10（凹凸性判别法）</strong> 设 $f$ 在 $[a,b]$ 连续、在 $(a,b)$ 内二阶可导：$f''(x)>0\Rightarrow$ 曲线凹（开口向上）；$f''(x)<0\Rightarrow$ 曲线凸（开口向下）。注意：$f''$ 的符号与<strong>单调性无关</strong>，$f'>0$ 且 $f''>0$ 是「加速上升」。</div><div class="def"><strong>定义 3.2（拐点）</strong> 曲线凹凸性发生改变的<strong>点</strong>称为拐点。可疑点：$f''(x)=0$ 的点与 $f''$ 不存在的点；必须检验该点两侧 $f''$ <strong>异号</strong>才能确认。拐点要写成坐标 $(x_0,f(x_0))$，只写 $x_0$ 不完整。反例：$y=x^4$ 在 $x=0$ 处 $f''=0$，但两侧 $f''\ge 0$ 不变号，<strong>不是</strong>拐点。</div><div class="def"><strong>定义 3.3（三类渐近线）</strong> ① <strong>水平</strong>：若 $\lim_{x\to+\infty}f(x)=b$ 或 $\lim_{x\to-\infty}f(x)=b$，则 $y=b$ 是水平渐近线（两个方向要分别查，如 $\arctan x$ 有 $y=\pm\dfrac{\pi}{2}$ 两条）；② <strong>铅直</strong>：若 $x\to x_0^{+}$ 或 $x_0^{-}$ 时 $f(x)\to\infty$，则 $x=x_0$ 是铅直渐近线（常在分母零点、$\ln$ 的定义域边界处找）；③ <strong>斜</strong>：若 $a=\lim_{x\to\infty}\dfrac{f(x)}{x}$ 存在且 $a\ne 0$，$b=\lim_{x\to\infty}[f(x)-ax]$ 存在，则 $y=ax+b$ 是斜渐近线。同一方向有水平渐近线就没有斜渐近线；$a$ 存在但 $b$ 不存在（如 $f=x+\ln x$）时<strong>没有</strong>斜渐近线。</div><div class="warn"><strong>易错警示</strong> ① 「凹、凸」的中文约定各书不一，本章按同济版：$f''>0$ 为凹（开口向上），答题先写明约定；② 拐点是曲线上的点，不是 $x$ 的值，也不是「$f''=0$」就自动成立；③ 求渐近线漏方向：$x\to+\infty$ 与 $x\to-\infty$ 结果可能不同；④ 斜渐近线的 $b$ 必须单独求极限，不能「看图猜」。</div><div class="method"><strong>解题套路：函数作图五步</strong> <ol><li>定定义域，看对称性、周期性；</li><li>求 $f',f''$，解出驻点、$f''=0$ 的点与不可导点；</li><li>列表：各段 $f',f''$ 符号 $\Rightarrow$ 升降、凹凸、极值、拐点；</li><li>求三类渐近线；</li><li>补特殊点（截距等），先画渐近线再按性态连线。</li></ol> 附：<strong>曲率</strong>描述弯曲的「程度」，$K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$，曲率半径 $R=\dfrac1K$。直线 $K=0$；半径为 $R$ 的圆处处 $K=\dfrac1R$。</div>`,
      examples: [
        {
          title: "例1 求凹凸区间与拐点",
          problem: String.raw`<p>求曲线 $y=x^4-4x^3$ 的凹凸区间与拐点。</p>`,
          solution: String.raw`<p>【分析】求二阶导，解 $y''=0$，列表检验两侧符号是否改变。</p><p>【解】$y'=4x^3-12x^2$，$y''=12x^2-24x=12x(x-2)$。令 $y''=0$ 得 $x=0,2$。当 $x<0$：$y''>0$（凹）；$0<x<2$：$y''<0$（凸）；$x>2$：$y''>0$（凹）。两处 $y''$ 都变号，故都是拐点横坐标。$y(0)=0$，$y(2)=16-32=-16$。</p><p>结论：凹区间 $(-\infty,0)$ 与 $(2,+\infty)$，凸区间 $(0,2)$；拐点 $(0,0)$ 与 $(2,-16)$。</p><p>【点评】① 拐点必须写成<strong>坐标</strong>；② 与 $y=x^4$ 对照：后者 $y''=12x^2$ 在 $0$ 两侧不变号，无拐点——「$f''=0$」只是可疑条件；③ 拐点处不要求 $y'=0$，本题 $x=2$ 处 $y'=32-48=-16\ne 0$。</p>`
        },
        {
          title: "例2 求曲线的全部渐近线",
          problem: String.raw`<p>求曲线 $y=\dfrac{x^2+x}{x-1}$ 的渐近线。</p>`,
          solution: String.raw`<p>【分析】有理函数：分母零点找铅直；$x\to\infty$ 时分子比分母高一次，应有斜渐近线，按 $a,b$ 两个极限计算。</p><p>【解】① 铅直：$x\to 1$ 时分子 $\to 2\ne 0$、分母 $\to 0$，故 $y\to\infty$，$x=1$ 是铅直渐近线。② 水平：$x\to\infty$ 时 $y\to\infty$，无水平渐近线。③ 斜：$$a=\lim_{x\to\infty}\frac{y}{x}=\lim_{x\to\infty}\frac{x^2+x}{x^2-x}=1,$$ $$b=\lim_{x\to\infty}(y-x)=\lim_{x\to\infty}\frac{x^2+x-x(x-1)}{x-1}=\lim_{x\to\infty}\frac{2x}{x-1}=2.$$ 故斜渐近线 $y=x+2$。</p><p>【点评】① 多项式除法可验证：$\dfrac{x^2+x}{x-1}=x+2+\dfrac{2}{x-1}$，余式趋于 $0$，一眼看出斜渐近线 $y=x+2$；② $x\to+\infty$ 与 $x\to-\infty$ 的 $a,b$ 相同，只需写一条；③ 铅直渐近线要求「分子不趋于零」，若分子分母同时趋于零（如 $\dfrac{x-1}{x-1}$ 型）要先约分再判断。</p>`
        }
      ],
      exercises: [
        {
          id: "ch3s5q1",
          type: "choice",
          difficulty: 1,
          tags: ["凹凸性判别"],
          style: "概念",
          stem: String.raw`<p>设在区间 $I$ 内 $f''(x)>0$，则曲线 $y=f(x)$ 在 $I$ 内（　）</p>`,
          options: [
            String.raw`<p>凹的（开口向上）</p>`,
            String.raw`<p>凸的（开口向下）</p>`,
            String.raw`<p>单调增加</p>`,
            String.raw`<p>单调减少</p>`
          ],
          answer: 0,
          hint: String.raw`<p>$f''$ 管弯曲方向，$f'$ 才管升降。</p>`,
          solution: String.raw`<p>【思路】定理 3.10：$f''>0\Rightarrow$ 凹（开口向上）。</p><p>【解】$f''>0$ 说明斜率 $f'$ 递增，曲线开口向上，如 $y=x^2$。单调性由 $f'$ 决定，与 $f''$ 无关：$y=x^2$ 在 $x<0$ 递减但仍是凹的。</p><p>【答案】第 1 项。</p><p>【易错点】把 $f''>0$ 当成递增；凹凸的中文约定以本章（同济版）为准：凹 = 开口向上。</p>`
        },
        {
          id: "ch3s5q2",
          type: "choice",
          difficulty: 2,
          tags: ["拐点"],
          style: "期末",
          stem: String.raw`<p>曲线 $y=x^3$ 的拐点是（　）</p>`,
          options: [
            String.raw`<p>$x=0$</p>`,
            String.raw`<p>$(0,1)$</p>`,
            String.raw`<p>$(0,0)$</p>`,
            String.raw`<p>无拐点</p>`
          ],
          answer: 2,
          hint: String.raw`<p>$y''=6x$ 在 $0$ 两侧变号；拐点要写成坐标。</p>`,
          solution: String.raw`<p>【思路】$y''=6x$：$x<0$ 时负（凸），$x>0$ 时正（凹），变号，是拐点。</p><p>【解】$y(0)=0$，拐点为 $(0,0)$。</p><p>【答案】$(0,0)$（第 3 项）。</p><p>【易错点】只写 $x=0$（第 1 项是真实易错写法）——拐点是曲线上的<strong>点</strong>；$(0,1)$ 不在曲线上。</p>`
        },
        {
          id: "ch3s5q3",
          type: "choice",
          difficulty: 2,
          tags: ["拐点"],
          style: "概念",
          stem: String.raw`<p>关于曲线 $y=x^4$ 在 $x=0$ 处，下列说法正确的是（　）</p>`,
          options: [
            String.raw`<p>$(0,0)$ 是拐点，因为 $y''(0)=0$</p>`,
            String.raw`<p>不是拐点，因为 $y''$ 在 $0$ 两侧同号</p>`,
            String.raw`<p>不是拐点，因为 $y''(0)$ 不存在</p>`,
            String.raw`<p>是拐点，因为曲线在 $0$ 处最平坦</p>`
          ],
          answer: 1,
          hint: String.raw`<p>$y''=12x^2\ge 0$，两侧都是凹的。</p>`,
          solution: String.raw`<p>【思路】拐点要求凹凸性<strong>改变</strong>，即 $y''$ 变号。</p><p>【解】$y''=12x^2$，$y''(0)=0$ 存在，但 $x\ne 0$ 时恒正，曲线在 $0$ 两侧都凹，凹凸性未变，故 $(0,0)$ 不是拐点（它是极小值点）。</p><p>【答案】第 2 项。</p><p>【易错点】把「$f''=0$」当拐点的充分条件；$x^4$ 是标准反例，与 $x^3$（是拐点）对照记忆。</p>`
        },
        {
          id: "ch3s5q4",
          type: "numeric",
          difficulty: 3,
          tags: ["拐点"],
          style: "期末",
          stem: String.raw`<p>求曲线 $y=x^3-6x^2+9x+1$ 的拐点的横坐标。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>解 $y''=6x-12=0$，并确认两侧变号。</p>`,
          solution: String.raw`<p>【思路】$y'=3x^2-12x+9$，$y''=6x-12$。</p><p>【解】令 $y''=0$ 得 $x=2$；$x<2$ 时 $y''<0$，$x>2$ 时 $y''>0$，变号，确为拐点。横坐标为 $2$（纵坐标 $y(2)=8-24+18+1=3$，完整拐点 $(2,3)$）。</p><p>【答案】$2$。</p><p>【易错点】把驻点（$y'=0$ 的 $x=1,3$）当拐点；二阶导求错为 $6x-6$。</p>`
        },
        {
          id: "ch3s5q5",
          type: "choice",
          difficulty: 3,
          tags: ["水平渐近线"],
          style: "期末",
          stem: String.raw`<p>曲线 $y=\arctan x$ 的水平渐近线是（　）</p>`,
          options: [
            String.raw`<p>仅 $y=\dfrac{\pi}{2}$</p>`,
            String.raw`<p>仅 $y=-\dfrac{\pi}{2}$</p>`,
            String.raw`<p>$y=\dfrac{\pi}{2}$ 与 $y=-\dfrac{\pi}{2}$</p>`,
            String.raw`<p>无水平渐近线</p>`
          ],
          answer: 2,
          hint: String.raw`<p>$x\to+\infty$ 与 $x\to-\infty$ 要分别求极限。</p>`,
          solution: String.raw`<p>【思路】$\lim_{x\to+\infty}\arctan x=\dfrac{\pi}{2}$，$\lim_{x\to-\infty}\arctan x=-\dfrac{\pi}{2}$。</p><p>【解】两个方向各得一条水平渐近线：$y=\dfrac{\pi}{2}$ 与 $y=-\dfrac{\pi}{2}$。</p><p>【答案】第 3 项。</p><p>【易错点】只查 $+\infty$ 漏掉另一条；$\arctan x$ 有界但无铅直渐近线，定义域为全体实数。</p>`
        },
        {
          id: "ch3s5q6",
          type: "choice",
          difficulty: 3,
          tags: ["斜渐近线"],
          style: "期末",
          stem: String.raw`<p>曲线 $y=\dfrac{2x^2+1}{x+1}$ 的斜渐近线是（　）</p>`,
          options: [
            String.raw`<p>$y=2x-2$</p>`,
            String.raw`<p>$y=2x+2$</p>`,
            String.raw`<p>$y=2x$</p>`,
            String.raw`<p>$y=x-2$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>$a=\lim\dfrac{y}{x}$，$b=\lim(y-ax)$；或多项式除法。</p>`,
          solution: String.raw`<p>【思路】分子比分母高一次，按公式求 $a,b$。</p><p>【解】$a=\lim_{x\to\infty}\dfrac{2x^2+1}{x^2+x}=2$；$b=\lim_{x\to\infty}\left(\dfrac{2x^2+1}{x+1}-2x\right)=\lim_{x\to\infty}\dfrac{1-2x}{x+1}=-2$。故斜渐近线 $y=2x-2$。除法验证：$\dfrac{2x^2+1}{x+1}=2x-2+\dfrac{3}{x+1}$。</p><p>【答案】$y=2x-2$（第 1 项）。</p><p>【易错点】$b$ 的符号算反得 $2x+2$（第 2 项是真实易错结果）；只求 $a$ 就答 $y=2x$（漏 $b$）。</p>`
        },
        {
          id: "ch3s5q7",
          type: "numeric",
          difficulty: 4,
          tags: ["曲率"],
          style: "考研",
          stem: String.raw`<p>求抛物线 $y=x^2$ 在原点 $(0,0)$ 处的曲率 $K$。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>$K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$，先算原点处的 $y',y''$。</p>`,
          solution: String.raw`<p>【思路】$y'=2x$，$y''=2$；在原点 $y'(0)=0$，$y''(0)=2$。</p><p>【解】$K=\dfrac{|2|}{(1+0^2)^{3/2}}=2$。曲率半径 $R=\dfrac1K=\dfrac12$，即原点处最贴近曲线的圆（曲率圆）半径为 $0.5$。</p><p>【答案】$2$。</p><p>【易错点】分母漏掉 $3/2$ 次幂或误写成 $(1+y'')^{3/2}$；在顶点处 $y'=0$ 使分母为 $1$，曲率恰等于 $|y''|$，可作检验。</p>`
        },
        {
          id: "ch3s5q8",
          type: "choice",
          difficulty: 4,
          tags: ["渐近线综合"],
          style: "考研",
          stem: String.raw`<p>曲线 $y=x+\ln x$（$x>0$）的渐近线情况是（　）</p>`,
          options: [
            String.raw`<p>有斜渐近线 $y=x$</p>`,
            String.raw`<p>有水平渐近线 $y=0$</p>`,
            String.raw`<p>只有铅直渐近线 $x=0$</p>`,
            String.raw`<p>有斜渐近线 $y=x$ 与铅直渐近线 $x=0$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>斜渐近线要求 $a,b$ 两个极限都存在；这里 $b=\lim\ln x$ 如何？</p>`,
          solution: String.raw`<p>【思路】逐类检验：$x\to 0^+$ 看铅直；$x\to+\infty$ 看水平与斜。</p><p>【解】$x\to 0^+$ 时 $\ln x\to-\infty$，故 $y\to-\infty$，$x=0$ 是铅直渐近线。$x\to+\infty$ 时 $y\to+\infty$，无水平渐近线；$a=\lim\dfrac{x+\ln x}{x}=1$，但 $b=\lim(y-x)=\lim\ln x=+\infty$ 不存在，故<strong>无</strong>斜渐近线。只有铅直渐近线 $x=0$。</p><p>【答案】第 3 项。</p><p>【易错点】见 $\dfrac{y}{x}\to 1$ 就断言 $y=x$ 是斜渐近线（第 1、4 项是真实易错结果）——$b$ 必须存在；曲线与直线「斜率相同」不等于「距离趋于零」。</p>`
        }
      ]
    }
  ]
});