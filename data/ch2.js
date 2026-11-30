window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch2",
  order: 2,
  title: "导数与微分",
  intro: String.raw`<p>第 1 章我们用极限刻画了函数的「变化趋势」，本章进一步刻画「变化的快慢」——导数。导数是微分学的核心：几何上它是切线斜率，物理上它是瞬时速度。后续的积分、微分方程、多元函数微积分都建立在导数与微分的概念之上。本章先建立导数概念，再系统训练求导计算，最后引入高阶导数与微分。</p>`,
  sections: [
    {
      id: "ch2s1",
      title: "导数的概念",
      minutes: 40,
      concept: String.raw`<p>生活中我们常关心「变化有多快」。汽车跑完全程的平均速度容易算，但速度表显示的是<strong>某一时刻</strong>的快慢，即瞬时速度，它怎么算？设路程 $s(t)=t^2$（米），考察时刻 $t=1$ 之后一小段时间 $\Delta t$ 内的平均速度：</p><p>$$\frac{s(1+\Delta t)-s(1)}{\Delta t}=\frac{(1+\Delta t)^2-1}{\Delta t}=2+\Delta t.$$</p><p>当 $\Delta t\to 0$ 时，平均速度趋于 $2$，这就是 $t=1$ 时刻的瞬时速度。几何上完全类似：曲线 $y=f(x)$ 上定点 $P$ 与动点 $Q$ 连成的<strong>割线</strong>，其斜率为 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$；当 $Q$ 沿曲线趋于 $P$（即 $\Delta x\to 0$）时，割线斜率若趋于一个定值，该定值就是<strong>切线斜率</strong>。两个问题抽象出同一个数学结构——「增量之比的极限」，即导数。</p><div class="def"><strong>定义 2.1（导数）</strong> 设 $y=f(x)$ 在 $x_0$ 的某邻域内有定义。若极限 $$f'(x_0)=\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$$ 存在，则称 $f$ 在 $x_0$ <strong>可导</strong>，该极限值称为 $f$ 在 $x_0$ 的导数，也记作 $y'|_{x=x_0}$ 或 $\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=x_0}$。常用等价形式：$f'(x_0)=\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$。若 $f$ 在区间内每一点都可导，把各点导数对应起来得到的函数称为<strong>导函数</strong>，记作 $f'(x)$。</div><p>三点说明：① $\Delta x$ 可正可负，极限存在要求从两侧趋近都得到同一个值；② $f'(x_0)$ 是一个<strong>数</strong>，$f'(x)$ 才是函数，二者不要混淆；③ 增量比的极限不存在（含振荡、趋于无穷），就称函数在该点不可导。</p><div class="def"><strong>定义 2.2（左、右导数）</strong> 左导数 $f'_-(x_0)=\lim_{\Delta x\to 0^-}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$；右导数 $f'_+(x_0)=\lim_{\Delta x\to 0^+}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$。它们分别是增量比的左、右极限。</div><div class="thm"><strong>定理 2.1（可导的充要条件）</strong> $f$ 在 $x_0$ 可导 $\iff$ 左导数 $f'_-(x_0)$ 与右导数 $f'_+(x_0)$ 都存在且相等。分段函数在分界点处的可导性，必须用这个判据讨论。</div><div class="thm"><strong>定理 2.2（可导与连续的关系）</strong> 若 $f$ 在 $x_0$ 可导，则 $f$ 在 $x_0$ 连续；反之不真。证明思路：$\Delta y=\dfrac{\Delta y}{\Delta x}\cdot\Delta x\to f'(x_0)\cdot 0=0$。反例：$f(x)=|x|$ 在 $x=0$ 连续，但左导数为 $-1$、右导数为 $1$，故不可导——图像在原点是个「尖角」。</div><p><strong>几何意义与应用</strong>：$f'(x_0)$ 是曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处切线的斜率。于是</p><ul><li>切线方程：$y-f(x_0)=f'(x_0)(x-x_0)$；</li><li>法线方程（当 $f'(x_0)\ne 0$）：$y-f(x_0)=-\dfrac{1}{f'(x_0)}(x-x_0)$；当 $f'(x_0)=0$ 时切线水平，法线是竖直线 $x=x_0$。</li></ul><div class="warn"><strong>易错警示</strong> ① 讨论分段函数分界点的可导性：先检查连续（不连续必不可导），再<strong>用定义</strong>分别计算左、右导数，绝不能对两段表达式分别求导后直接代入分界点；② 连续只是可导的必要条件，「连续但不可导」的函数大量存在（尖角、竖直切线、振荡）；③ $f'(x_0)$ 表示先求导再代值，而 $[f(x_0)]'$ 是常数的导数，恒为 $0$，两者完全不同。</div><div class="method"><strong>解题套路</strong> 用定义求导三步：<ol><li>求增量 $\Delta y=f(x_0+\Delta x)-f(x_0)$；</li><li>作比 $\dfrac{\Delta y}{\Delta x}$ 并化简，关键是约去因子 $\Delta x$；</li><li>令 $\Delta x\to 0$ 取极限。</li></ol> 分界点可导性判断：是否连续？→ 左导数是否等于右导数？→ 下结论。</div><div class="tip"><strong>直觉理解</strong> 导数就是「瞬时变化率」：物理上是瞬时速度，几何上是切线斜率，经济上是边际量。题目中出现「变化率」「瞬时」「切线斜率」等字眼，应立即联想到导数。</div>`,
      examples: [
        {
          title: "例1 用定义求导并写出切线、法线",
          problem: String.raw`<p>用导数定义求 $f(x)=x^2$ 的导函数，并求曲线在点 $(1,1)$ 处的切线方程与法线方程。</p>`,
          solution: String.raw`<p>【分析】按定义三步走：求增量、作比化简、取极限；切线斜率即该点导数值，法线斜率是切线斜率的负倒数。</p><p>【解】任取 $x$，给增量 $\Delta x$，则 $\Delta y=(x+\Delta x)^2-x^2=2x\Delta x+(\Delta x)^2$，于是</p><p>$$\frac{\Delta y}{\Delta x}=2x+\Delta x,$$</p><p>令 $\Delta x\to 0$，得 $f'(x)=2x$。在点 $(1,1)$ 处切线斜率 $k=f'(1)=2$，切线方程 $y-1=2(x-1)$，即 $y=2x-1$；法线斜率 $-\dfrac12$，法线方程 $y-1=-\dfrac12(x-1)$，即 $y=-\dfrac{x}{2}+\dfrac32$。</p><p>【点评】作比后必须约去 $\Delta x$ 才能取极限；「先求导函数、再代值」与「直接用定义算该点导数」结果一致，可互相检验。</p>`
        },
        {
          title: "例2 分段函数在分界点可导，定参数",
          problem: String.raw`<p>设 $$f(x)=\begin{cases}x^2, & x\le 1,\\ ax+b, & x>1,\end{cases}$$ 问 $a,b$ 取何值时 $f$ 在 $x=1$ 处可导？</p>`,
          solution: String.raw`<p>【分析】可导必连续，先由连续性得一个方程；再由左、右导数相等得另一个方程。</p><p>【解】第一步（连续）：$f(1)=1$，右极限 $\lim_{x\to 1^+}(ax+b)=a+b$，故需 $a+b=1$。</p><p>第二步（左导数）：$f'_-(1)=\lim_{\Delta x\to 0^-}\dfrac{(1+\Delta x)^2-1}{\Delta x}=\lim_{\Delta x\to 0^-}(2+\Delta x)=2$。</p><p>第三步（右导数）：利用 $a+b=1$，当 $\Delta x>0$ 时 $f(1+\Delta x)-f(1)=a(1+\Delta x)+b-1=a\Delta x+(a+b-1)=a\Delta x$，故 $f'_+(1)=\lim_{\Delta x\to 0^+}\dfrac{a\Delta x}{\Delta x}=a$。</p><p>第四步：令 $f'_-(1)=f'_+(1)$，得 $a=2$，代回 $a+b=1$ 得 $b=-1$。此时 $f'(1)=2$。</p><p>【点评】「连续 + 左右导数相等」两个条件缺一不可；若只让左右导数相等而忽略连续，右导数的计算本身就不成立（增量中会残留常数项，比值趋于无穷）。</p>`
        },
        {
          title: "例3 振荡型分段函数在分界点的可导性",
          problem: String.raw`<p>设 $$f(x)=\begin{cases}x^2\sin\dfrac1x, & x\ne 0,\\ 0, & x=0,\end{cases}$$ 讨论 $f$ 在 $x=0$ 处的连续性与可导性，若可导求 $f'(0)$。</p>`,
          solution: String.raw`<p>【分析】分界点处必须回到定义；$\sin\dfrac1x$ 振荡但有界，配合无穷小因子可用「有界量乘无穷小仍是无穷小」。</p><p>【解】连续性：$|f(x)|=\left|x^2\sin\dfrac1x\right|\le x^2\to 0=f(0)$，故 $f$ 在 $x=0$ 连续。</p><p>可导性：按定义 $$f'(0)=\lim_{\Delta x\to 0}\frac{f(\Delta x)-f(0)}{\Delta x}=\lim_{\Delta x\to 0}\Delta x\sin\frac{1}{\Delta x}.$$ 因 $\left|\sin\dfrac{1}{\Delta x}\right|\le 1$ 有界而 $\Delta x\to 0$，故极限为 $0$。所以 $f$ 在 $x=0$ 可导，且 $f'(0)=0$。</p><p>【点评】① 不能对 $x\ne 0$ 的表达式求导后代 $x=0$：那样得到 $2x\sin\dfrac1x-\cos\dfrac1x$，在 $x\to 0$ 时振荡无极限，但这并不否定 $f'(0)=0$——导函数可以在一点可导而在该点不连续；② 对照 $g(x)=x\sin\dfrac1x$（$g(0)=0$）：增量比为 $\sin\dfrac{1}{\Delta x}$，振荡无极限，故连续但不可导。因子 $x$ 的幂次决定了可导性。</p>`
        }
      ],
      exercises: [
        {
          id: "ch2s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["导数定义"],
          style: "期末",
          stem: String.raw`<p>设 $f'(x_0)=2$，则 $\lim_{h\to 0}\dfrac{f(x_0+2h)-f(x_0)}{h}=$（　）</p>`,
          options: [
            String.raw`<p>$4$</p>`,
            String.raw`<p>$2$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$8$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>把分母凑成与增量一致的 $2h$，再提出常数因子。</p>`,
          solution: String.raw`<p>【思路】导数定义要求「增量」与「分母」完全一致，这里是 $2h$，需配凑。</p><p>【解】$\dfrac{f(x_0+2h)-f(x_0)}{h}=2\cdot\dfrac{f(x_0+2h)-f(x_0)}{2h}$。当 $h\to 0$ 时 $2h\to 0$，由定义后一因子趋于 $f'(x_0)=2$，故原极限 $=2\times 2=4$。</p><p>【答案】$4$（第 1 项）。</p><p>【易错点】直接写成 $f'(x_0)=2$（漏乘系数 $2$）；或误除以 $2$ 得 $1$。记住：增量是 $kh$ 时，极限值为 $k f'(x_0)$。</p>`
        },
        {
          id: "ch2s1q2",
          type: "numeric",
          difficulty: 2,
          tags: ["导数定义"],
          style: "期末",
          stem: String.raw`<p>用导数定义计算 $f(x)=x^3$ 在 $x=1$ 处的导数 $f'(1)$。（结果用小数或分数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>展开 $(1+\Delta x)^3$，约去 $\Delta x$ 后取极限。</p>`,
          solution: String.raw`<p>【思路】按定义三步：增量、作比、取极限。</p><p>【解】$\Delta y=(1+\Delta x)^3-1=3\Delta x+3(\Delta x)^2+(\Delta x)^3$，故 $\dfrac{\Delta y}{\Delta x}=3+3\Delta x+(\Delta x)^2$，令 $\Delta x\to 0$ 得 $f'(1)=3$。</p><p>【答案】$3$。</p><p>【易错点】展开立方时漏掉中间项；忘记约去 $\Delta x$ 就代入 $0$。</p>`
        },
        {
          id: "ch2s1q3",
          type: "choice",
          difficulty: 3,
          tags: ["可导性", "可导与连续"],
          style: "期末",
          stem: String.raw`<p>设 $$f(x)=\begin{cases}x^2, & x\le 1,\\ 3x-1, & x>1,\end{cases}$$ 则 $f$ 在 $x=1$ 处（　）</p>`,
          options: [
            String.raw`<p>连续且可导</p>`,
            String.raw`<p>不连续，故不可导</p>`,
            String.raw`<p>连续但不可导</p>`,
            String.raw`<p>左、右导数都存在，故可导</p>`
          ],
          answer: 1,
          hint: String.raw`<p>先比较 $f(1)$ 与右极限，再谈导数。</p>`,
          solution: String.raw`<p>【思路】可导必连续，先查连续性；不连续则直接判不可导。</p><p>【解】$f(1)=1$；右极限 $\lim_{x\to 1^+}(3x-1)=2\ne 1$，故 $f$ 在 $x=1$ 不连续，从而不可导。</p><p>【答案】不连续，故不可导（第 2 项）。</p><p>【易错点】不查连续就直接算左右导数：左导数为 $2$、右导数为 $3$，即使「看起来」有单侧导数，函数不连续仍不可导；且右导数按定义 $\dfrac{f(1+\Delta x)-f(1)}{\Delta x}=\dfrac{3\Delta x+1}{\Delta x}$ 实际趋于无穷，并不存在。</p>`
        },
        {
          id: "ch2s1q4",
          type: "numeric",
          difficulty: 3,
          tags: ["切线与法线"],
          style: "期末",
          stem: String.raw`<p>曲线 $y=x^2$ 在点 $(1,1)$ 处的法线斜率为多少？（结果用小数或分数值作答）</p>`,
          answer: -0.5,
          hint: String.raw`<p>先求切线斜率 $f'(1)$，法线斜率是它的负倒数。</p>`,
          solution: String.raw`<p>【思路】法线与切线垂直：$k_{\text{法}}=-1/k_{\text{切}}$（切线斜率非零时）。</p><p>【解】用定义：$f'(1)=\lim_{\Delta x\to 0}\dfrac{(1+\Delta x)^2-1}{\Delta x}=\lim_{\Delta x\to 0}(2+\Delta x)=2$，即切线斜率为 $2$，故法线斜率 $=-\dfrac12=-0.5$。</p><p>【答案】$-0.5$。</p><p>【易错点】把法线斜率写成 $-2$（只取相反数没取倒数）或 $\dfrac12$（没取负号）。</p>`
        },
        {
          id: "ch2s1q5",
          type: "numeric",
          difficulty: 3,
          tags: ["导数定义"],
          style: "期末",
          stem: String.raw`<p>用导数定义计算 $f(x)=\dfrac1x$ 在 $x=2$ 处的导数 $f'(2)$。（结果用小数或分数值作答）</p>`,
          answer: -0.25,
          hint: String.raw`<p>通分后分子会出现因子 $\Delta x$，约去再取极限。</p>`,
          solution: String.raw`<p>【思路】分式增量先通分，再约去 $\Delta x$。</p><p>【解】$\dfrac{f(2+\Delta x)-f(2)}{\Delta x}=\dfrac{\frac{1}{2+\Delta x}-\frac12}{\Delta x}=\dfrac{\frac{2-(2+\Delta x)}{2(2+\Delta x)}}{\Delta x}=\dfrac{-1}{2(2+\Delta x)}$，令 $\Delta x\to 0$ 得 $f'(2)=-\dfrac14=-0.25$。</p><p>【答案】$-0.25$。</p><p>【易错点】通分时符号出错得到正数；或约分后忘记把 $\Delta x=0$ 代入剩余表达式。</p>`
        },
        {
          id: "ch2s1q6",
          type: "choice",
          difficulty: 3,
          tags: ["可导性", "可导与连续"],
          style: "概念",
          stem: String.raw`<p>关于 $f(x)=|x|$ 在 $x=0$ 处的性质，正确的是（　）</p>`,
          options: [
            String.raw`<p>$f'(0)=0$</p>`,
            String.raw`<p>左、右导数都存在且相等</p>`,
            String.raw`<p>在 $x=0$ 连续但不可导</p>`,
            String.raw`<p>在 $x=0$ 不连续</p>`
          ],
          answer: 2,
          hint: String.raw`<p>分左右两侧去掉绝对值，分别算增量比的极限。</p>`,
          solution: String.raw`<p>【思路】$|x|$ 在 $0$ 两侧表达式不同，用左右导数定义。</p><p>【解】$\lim_{x\to 0}|x|=0=f(0)$，故连续。左导数：$\Delta x<0$ 时 $\dfrac{|\Delta x|}{\Delta x}=-1$，故 $f'_-(0)=-1$；右导数：$\Delta x>0$ 时比值为 $1$，故 $f'_+(0)=1$。左右导数存在但不相等，不可导。</p><p>【答案】在 $x=0$ 连续但不可导（第 3 项）。</p><p>【易错点】误以为「图像关于 $y$ 轴对称」就有 $f'(0)=0$；对称性不能代替定义。这是「连续未必可导」的标准反例。</p>`
        },
        {
          id: "ch2s1q7",
          type: "choice",
          difficulty: 4,
          tags: ["可导性", "导数定义"],
          style: "考研",
          stem: String.raw`<p>设 $$f(x)=\begin{cases}x^3, & x\le 1,\\ ax+b, & x>1\end{cases}$$ 在 $x=1$ 处可导，则 $ab=$（　）</p>`,
          options: [
            String.raw`<p>$6$</p>`,
            String.raw`<p>$-2$</p>`,
            String.raw`<p>$3$</p>`,
            String.raw`<p>$-6$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>连续给一个方程，左右导数相等给另一个方程。</p>`,
          solution: String.raw`<p>【思路】可导 $\Rightarrow$ 连续且左右导数相等，列两个方程解 $a,b$。</p><p>【解】连续：$a+b=f(1)=1$。左导数：$f'_-(1)=\lim_{\Delta x\to 0^-}\dfrac{(1+\Delta x)^3-1}{\Delta x}=\lim(3+3\Delta x+(\Delta x)^2)=3$。右导数：由 $a+b=1$，$f(1+\Delta x)-f(1)=a\Delta x$，故 $f'_+(1)=a$。令 $a=3$，得 $b=1-3=-2$。所以 $ab=3\times(-2)=-6$。</p><p>【答案】$-6$（第 4 项）。</p><p>【易错点】只让「两段导数在 $1$ 处相等」而忘记连续条件，会误得 $b$ 任意；或把 $a+b=1$ 算成 $a+b=3$。</p>`
        },
        {
          id: "ch2s1q8",
          type: "numeric",
          difficulty: 4,
          tags: ["可导性", "导数定义"],
          style: "考研",
          stem: String.raw`<p>设 $f(x)=|x^2-1|$，求 $f$ 在 $x=1$ 处的左导数 $f'_-(1)$。（结果用小数或分数值作答）</p>`,
          answer: -2,
          hint: String.raw`<p>在 $x=1$ 左侧附近 $x^2-1<0$，先去绝对值再用定义。</p>`,
          solution: String.raw`<p>【思路】左导数只涉及 $x<1$ 一侧，先确定该侧 $f$ 的表达式。</p><p>【解】当 $x$ 在 $1$ 左侧附近时 $x^2-1<0$，故 $f(x)=1-x^2$，且 $f(1)=0$。于是 $f'_-(1)=\lim_{\Delta x\to 0^-}\dfrac{1-(1+\Delta x)^2-0}{\Delta x}=\lim_{\Delta x\to 0^-}\dfrac{-2\Delta x-(\Delta x)^2}{\Delta x}=\lim_{\Delta x\to 0^-}(-2-\Delta x)=-2$。</p><p>【答案】$-2$。</p><p>【易错点】去绝对值时符号弄反得 $2$；顺便指出右导数为 $2$，左右不等，故 $f$ 在 $x=1$ 不可导——绝对值函数在「零点穿轴」处通常出现尖角。</p>`
        },
        {
          id: "ch2s1q9",
          type: "choice",
          difficulty: 5,
          tags: ["可导性", "导数定义"],
          style: "考研",
          stem: String.raw`<p>设 $\alpha>0$，$$f(x)=\begin{cases}|x|^{\alpha}\sin\dfrac1x, & x\ne 0,\\ 0, & x=0.\end{cases}$$ 则 $f$ 在 $x=0$ 处可导的充要条件是（　）</p>`,
          options: [
            String.raw`<p>$\alpha>0$</p>`,
            String.raw`<p>$\alpha>1$</p>`,
            String.raw`<p>$\alpha\ge 1$</p>`,
            String.raw`<p>$\alpha>2$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>写出增量比 $|\Delta x|^{\alpha-1}\cdot\dfrac{|\Delta x|}{\Delta x}\sin\dfrac{1}{\Delta x}$，按 $\alpha$ 与 $1$ 的大小分类。</p>`,
          solution: String.raw`<p>【思路】用定义写出增量比，核心是幂次 $\alpha-1$ 的正负决定「无穷小压振荡」是否成立。</p><p>【解】$\dfrac{f(\Delta x)-f(0)}{\Delta x}=|\Delta x|^{\alpha-1}\cdot\dfrac{|\Delta x|}{\Delta x}\sin\dfrac{1}{\Delta x}$，其中 $\left|\dfrac{|\Delta x|}{\Delta x}\sin\dfrac{1}{\Delta x}\right|\le 1$ 有界。① $\alpha>1$：$|\Delta x|^{\alpha-1}\to 0$，有界乘无穷小，极限为 $0$，可导且 $f'(0)=0$；② $\alpha=1$：增量比 $=\pm\sin\dfrac{1}{\Delta x}$，振荡无极限，不可导；③ $0<\alpha<1$：$|\Delta x|^{\alpha-1}\to+\infty$ 且振荡，极限不存在，不可导。故充要条件为 $\alpha>1$。</p><p>【答案】$\alpha>1$（第 2 项）。</p><p>【易错点】把「连续」的条件 $\alpha>0$ 当成可导条件；或误以为 $\alpha=1$ 时可用「有界乘无穷小」——此时幂次为 $0$，根本没有无穷小因子。</p>`
        }
      ]
    },
    {
      id: "ch2s2",
      title: "求导法则与基本公式",
      minutes: 45,
      concept: String.raw`<p>用定义逐个求导太慢。本节先给出一张<strong>基本求导公式表</strong>（它们都可以用定义证明，例如 $(\sin x)'=\cos x$ 用到第 1 章的重要极限 $\lim_{t\to 0}\dfrac{\sin t}{t}=1$），再给出四则运算法则与链式法则，从此求导变成「查表 + 组装」的机械操作。</p><div class="thm"><strong>定理 2.3（基本求导公式）</strong> 下表各式在其定义区间内成立（$C,a$ 为常数，$a>0$ 且 $a\ne 1$）：<table><thead><tr><th>函数</th><th>导数</th><th>函数</th><th>导数</th></tr></thead><tbody><tr><td>$C$</td><td>$0$</td><td>$a^x$</td><td>$a^x\ln a$</td></tr><tr><td>$x^a$</td><td>$a x^{a-1}$</td><td>$\mathrm{e}^x$</td><td>$\mathrm{e}^x$</td></tr><tr><td>$\sin x$</td><td>$\cos x$</td><td>$\log_a x$</td><td>$\dfrac{1}{x\ln a}$</td></tr><tr><td>$\cos x$</td><td>$-\sin x$</td><td>$\ln x$</td><td>$\dfrac1x$</td></tr><tr><td>$\tan x$</td><td>$\sec^2 x$</td><td>$\arcsin x$</td><td>$\dfrac{1}{\sqrt{1-x^2}}$</td></tr><tr><td>$\cot x$</td><td>$-\csc^2 x$</td><td>$\arctan x$</td><td>$\dfrac{1}{1+x^2}$</td></tr><tr><td>$\sec x$</td><td>$\sec x\tan x$</td><td>$\text{arccos }x$</td><td>$-\dfrac{1}{\sqrt{1-x^2}}$</td></tr><tr><td>$\csc x$</td><td>$-\csc x\cot x$</td><td>$\text{arccot }x$</td><td>$-\dfrac{1}{1+x^2}$</td></tr></tbody></table> 补充：$(\ln|x|)'=\dfrac1x$（$x\ne 0$），这使 $\dfrac1x$ 的原函数可以写成 $\ln|x|$。</div><div class="thm"><strong>定理 2.4（四则运算法则）</strong> 设 $u=u(x),v=v(x)$ 均可导，则 $u\pm v$、$uv$、$\dfrac uv$（$v\ne 0$）均可导，且 $$\begin{aligned}(u\pm v)'&=u'\pm v',\\ (uv)'&=u'v+uv',\\ \left(\frac uv\right)'&=\frac{u'v-uv'}{v^2}.\end{aligned}$$ 特别地 $(Cu)'=Cu'$（常数可提出），$\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}$。</div><div class="thm"><strong>定理 2.5（链式法则）</strong> 设 $u=g(x)$ 在 $x$ 可导，$y=f(u)$ 在对应点 $u$ 可导，则复合函数 $y=f(g(x))$ 在 $x$ 可导，且 $$\frac{\mathrm{d}y}{\mathrm{d}x}=f'(u)\cdot g'(x)=\frac{\mathrm{d}y}{\mathrm{d}u}\cdot\frac{\mathrm{d}u}{\mathrm{d}x}.$$ 多层复合时逐层相乘：$y=f(u),u=g(v),v=h(x)$ 时 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f'(u)g'(v)h'(x)$。</div><div class="tip"><strong>直觉理解</strong> 链式法则是「变化率的传递」：$x$ 变化带动 $u$ 变化（速率 $g'(x)$），$u$ 变化再带动 $y$ 变化（速率 $f'(u)$），总速率相乘。例如 $y=\sin 2x$：内层 $2x$ 变化快一倍，所以 $(\sin 2x)'=2\cos 2x$，而不是 $\cos 2x$。</div><div class="warn"><strong>易错警示</strong> ① $(a^x)'=a^x\ln a$ 与 $(x^a)'=ax^{a-1}$ 是两类函数，指数函数与幂函数千万别混：$(2^x)'\ne x\cdot 2^{x-1}$；② $(uv)'\ne u'v'$，乘积求导是「前导后不导 + 前不导后导」；③ 商法则分子是 $u'v-uv'$，顺序减反了会差一个负号；④ 链式法则<strong>漏层</strong>是最高频错误：$(\sin 3x^2)'=\cos 3x^2\cdot 6x$，每一层都要乘上内层导数；⑤ $(\cos x)'=-\sin x$ 的负号、$(\text{arccos }x)'$ 与 $(\text{arccot }x)'$ 的负号不要丢。</div><div class="method"><strong>解题套路</strong> 复合函数分解三步：<ol><li>从外向内剥层，写出 $y=f(u),u=g(x)$（必要时再拆一层），直到每层都是基本公式；</li><li>逐层求导：外层导数（内层整体不动）$\times$ 内层导数；</li><li>把中间变量全部回代为 $x$ 的表达式并化简。</li></ol> 混合结构先按四则拆块，每块内部再用链式法则。</div>`,
      examples: [
        {
          title: "例1 乘积法则与代值",
          problem: String.raw`<p>设 $y=x^2\sin x$，求 $y'$ 及 $y'\left(\dfrac{\pi}{2}\right)$。</p>`,
          solution: String.raw`<p>【分析】两个可导函数之积，用乘积法则「前导后不导 + 前不导后导」。</p><p>【解】$y'=(x^2)'\sin x+x^2(\sin x)'=2x\sin x+x^2\cos x$。代入 $x=\dfrac{\pi}{2}$：$\sin\dfrac{\pi}{2}=1$，$\cos\dfrac{\pi}{2}=0$，故 $y'\left(\dfrac{\pi}{2}\right)=2\cdot\dfrac{\pi}{2}\cdot 1+\left(\dfrac{\pi}{2}\right)^2\cdot 0=\pi$。</p><p>【点评】代值前先确认导函数表达式正确；含 $\cos\dfrac{\pi}{2}=0$ 的项直接消失，可简化计算。常见错误是写成 $(x^2)'\cdot(\sin x)'=2x\cos x$。</p>`
        },
        {
          title: "例2 三层复合的链式法则",
          problem: String.raw`<p>设 $y=\sin^2(3x)$，求 $y'$。</p>`,
          solution: String.raw`<p>【分析】$\sin^2(3x)$ 表示 $[\sin(3x)]^2$，共三层：平方 → 正弦 → $3x$。逐层求导再相乘。</p><p>【解】令 $y=u^2$，$u=\sin v$，$v=3x$。则 $$y'=2u\cdot\cos v\cdot 3=2\sin 3x\cos 3x\cdot 3=6\sin 3x\cos 3x.$$ 用二倍角公式 $2\sin\theta\cos\theta=\sin 2\theta$ 化简得 $y'=3\sin 6x$。</p><p>【点评】① 三层都要乘：漏掉最内层 $(3x)'=3$ 是最常见错误；② 熟练后可直接写 $y'=2\sin 3x\cdot(\sin 3x)'=2\sin 3x\cdot\cos 3x\cdot 3$，不必显式设中间变量，但心里必须清楚层数；③ 结果用二倍角化简更简洁，也便于后续求高阶导数。</p>`
        },
        {
          title: "例3 乘积、链式与反三角的综合",
          problem: String.raw`<p>设 $y=x\arcsin x+\sqrt{1-x^2}$（$-1<x<1$），求 $y'$。</p>`,
          solution: String.raw`<p>【分析】第一块是乘积，第二块是复合函数 $\sqrt{u}$，$u=1-x^2$；分别求导后相加，注意观察能否抵消。</p><p>【解】$(x\arcsin x)'=\arcsin x+x\cdot\dfrac{1}{\sqrt{1-x^2}}$；$\left(\sqrt{1-x^2}\right)'=\dfrac{1}{2\sqrt{1-x^2}}\cdot(-2x)=-\dfrac{x}{\sqrt{1-x^2}}$。相加：$$y'=\arcsin x+\frac{x}{\sqrt{1-x^2}}-\frac{x}{\sqrt{1-x^2}}=\arcsin x.$$</p><p>【点评】结果出奇地简洁，说明原函数正是 $\arcsin x$ 的一个原函数（第 3 章积分会用到）。计算时 $\sqrt{1-x^2}$ 的导数必须乘内层 $(1-x^2)'=-2x$，漏掉它会得不到抵消。</p>`
        }
      ],
      exercises: [
        {
          id: "ch2s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["求导公式"],
          style: "概念",
          stem: String.raw`<p>$(3^x)'=$（　）</p>`,
          options: [
            String.raw`<p>$x\cdot 3^{x-1}$</p>`,
            String.raw`<p>$3^x$</p>`,
            String.raw`<p>$3^x\ln 3$</p>`,
            String.raw`<p>$\dfrac{3^x}{\ln 3}$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>分清指数函数 $a^x$ 与幂函数 $x^a$ 的求导公式。</p>`,
          solution: String.raw`<p>【思路】$3^x$ 是指数函数（底数为常数、指数为变量），用 $(a^x)'=a^x\ln a$。</p><p>【解】$(3^x)'=3^x\ln 3$。</p><p>【答案】$3^x\ln 3$（第 3 项）。</p><p>【易错点】误用幂函数公式得 $x\cdot 3^{x-1}$；或漏掉因子 $\ln 3$。只有底数为 $\mathrm{e}$ 时才有 $(\mathrm{e}^x)'=\mathrm{e}^x$。</p>`
        },
        {
          id: "ch2s2q2",
          type: "numeric",
          difficulty: 2,
          tags: ["求导公式"],
          style: "期末",
          stem: String.raw`<p>设 $f(x)=\sqrt{x}$，求 $f'(4)$。（结果用小数或分数值作答）</p>`,
          answer: 0.25,
          hint: String.raw`<p>$\sqrt{x}=x^{1/2}$，用幂函数公式。</p>`,
          solution: String.raw`<p>【思路】把根式写成幂函数再套公式。</p><p>【解】$f(x)=x^{1/2}$，$f'(x)=\dfrac12 x^{-1/2}=\dfrac{1}{2\sqrt{x}}$，故 $f'(4)=\dfrac{1}{2\sqrt4}=\dfrac14=0.25$。</p><p>【答案】$0.25$。</p><p>【易错点】指数减 $1$ 算成 $\dfrac12-1=-\dfrac12$ 后代值出错；或把 $\sqrt4$ 算成 $2$ 后忘记分母还有系数 $2$。</p>`
        },
        {
          id: "ch2s2q3",
          type: "choice",
          difficulty: 3,
          tags: ["四则运算"],
          style: "期末",
          stem: String.raw`<p>设 $y=x^2\mathrm{e}^x$，则 $y'=$（　）</p>`,
          options: [
            String.raw`<p>$2x\mathrm{e}^x$</p>`,
            String.raw`<p>$x^2\mathrm{e}^x$</p>`,
            String.raw`<p>$\mathrm{e}^x(x^2-2x)$</p>`,
            String.raw`<p>$\mathrm{e}^x(x^2+2x)$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>乘积法则：两项之和，不是两项之积。</p>`,
          solution: String.raw`<p>【思路】$(uv)'=u'v+uv'$，注意 $(\mathrm{e}^x)'=\mathrm{e}^x$。</p><p>【解】$y'=2x\mathrm{e}^x+x^2\mathrm{e}^x=\mathrm{e}^x(x^2+2x)$。</p><p>【答案】$\mathrm{e}^x(x^2+2x)$（第 4 项）。</p><p>【易错点】只导其中一个因子（得 $2x\mathrm{e}^x$ 或 $x^2\mathrm{e}^x$）；合并时符号写错。</p>`
        },
        {
          id: "ch2s2q4",
          type: "numeric",
          difficulty: 3,
          tags: ["链式法则"],
          style: "期末",
          stem: String.raw`<p>设 $y=(2x+1)^3$，求 $y'(0)$。（结果用小数或分数值作答）</p>`,
          answer: 6,
          hint: String.raw`<p>外层幂函数求导后，别忘乘内层 $(2x+1)'$。</p>`,
          solution: String.raw`<p>【思路】两层复合：$u^3$ 与 $u=2x+1$。</p><p>【解】$y'=3(2x+1)^2\cdot(2x+1)'=3(2x+1)^2\cdot 2=6(2x+1)^2$，故 $y'(0)=6\times 1=6$。</p><p>【答案】$6$。</p><p>【易错点】漏乘内层导数 $2$ 得 $3$；或先把 $(2x+1)^3$ 展开再求导时展开出错。</p>`
        },
        {
          id: "ch2s2q5",
          type: "choice",
          difficulty: 3,
          tags: ["链式法则", "求导公式"],
          style: "期末",
          stem: String.raw`<p>设 $y=\arctan 2x$，则 $y'(0)=$（　）</p>`,
          options: [
            String.raw`<p>$2$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$\dfrac12$</p>`,
            String.raw`<p>$4$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>$(\arctan u)'=\dfrac{u'}{1+u^2}$。</p>`,
          solution: String.raw`<p>【思路】反三角公式 + 链式法则。</p><p>【解】$y'=\dfrac{1}{1+(2x)^2}\cdot(2x)'=\dfrac{2}{1+4x^2}$，代入 $x=0$ 得 $y'(0)=2$。</p><p>【答案】$2$（第 1 项）。</p><p>【易错点】漏乘内层导数 $2$ 得 $1$；或把公式记成 $\dfrac{1}{\sqrt{1-x^2}}$（那是 $\arcsin$ 的）。</p>`
        },
        {
          id: "ch2s2q6",
          type: "numeric",
          difficulty: 3,
          tags: ["求导公式"],
          style: "期末",
          stem: String.raw`<p>设 $y=\tan x$，求 $y'\left(\dfrac{\pi}{4}\right)$。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>$(\tan x)'=\sec^2 x=\dfrac{1}{\cos^2 x}$。</p>`,
          solution: String.raw`<p>【思路】正切导数公式 + 特殊角代值。</p><p>【解】$y'=\sec^2 x=\dfrac{1}{\cos^2 x}$。$\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$，故 $\cos^2\dfrac{\pi}{4}=\dfrac12$，$y'\left(\dfrac{\pi}{4}\right)=\dfrac{1}{1/2}=2$。</p><p>【答案】$2$。</p><p>【易错点】把 $(\tan x)'$ 记成 $\sec x$ 或 $\cot x$；$\cos^2\dfrac{\pi}{4}$ 算成 $\dfrac{\sqrt2}{2}$ 而忘记平方。</p>`
        },
        {
          id: "ch2s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["链式法则"],
          style: "考研",
          stem: String.raw`<p>设 $y=\ln\left(x+\sqrt{1+x^2}\right)$，则 $y'=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac{1}{x+\sqrt{1+x^2}}$</p>`,
            String.raw`<p>$\dfrac{1}{\sqrt{1+x^2}}$</p>`,
            String.raw`<p>$\dfrac{2}{\sqrt{1+x^2}}$</p>`,
            String.raw`<p>$\dfrac{x}{\sqrt{1+x^2}}$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>先对 $\ln$ 求导，再乘括号内的导数；通分后分子恰好与分母约掉。</p>`,
          solution: String.raw`<p>【思路】两层复合：$\ln u$ 与 $u=x+\sqrt{1+x^2}$，关键是化简。</p><p>【解】$y'=\dfrac{1}{x+\sqrt{1+x^2}}\cdot\left(1+\dfrac{x}{\sqrt{1+x^2}}\right)=\dfrac{1}{x+\sqrt{1+x^2}}\cdot\dfrac{\sqrt{1+x^2}+x}{\sqrt{1+x^2}}=\dfrac{1}{\sqrt{1+x^2}}$。</p><p>【答案】$\dfrac{1}{\sqrt{1+x^2}}$（第 2 项）。</p><p>【易错点】只写 $\dfrac{1}{x+\sqrt{1+x^2}}$（漏乘内层导数）；$\sqrt{1+x^2}$ 求导漏乘 $2x$ 或漏 $\dfrac12$。这个结论值得记住：$\ln(x+\sqrt{1+x^2})$ 的导数是 $\dfrac{1}{\sqrt{1+x^2}}$。</p>`
        },
        {
          id: "ch2s2q8",
          type: "numeric",
          difficulty: 4,
          tags: ["链式法则", "求导公式"],
          style: "考研",
          stem: String.raw`<p>设 $y=\arctan(\mathrm{e}^x)$，求 $y'(0)$。（结果用小数或分数值作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>$y'=\dfrac{(\mathrm{e}^x)'}{1+(\mathrm{e}^x)^2}$，注意分母是 $\mathrm{e}^{2x}$。</p>`,
          solution: String.raw`<p>【思路】$\arctan u$ 与 $u=\mathrm{e}^x$ 两层复合。</p><p>【解】$y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$。代入 $x=0$：$y'(0)=\dfrac{1}{1+1}=\dfrac12=0.5$。</p><p>【答案】$0.5$。</p><p>【易错点】分母写成 $1+\mathrm{e}^x$（忘记平方）；或漏乘 $\mathrm{e}^x$ 得 $\dfrac12$ 的「巧合」掩盖了过程错误——本题必须写对一般表达式。</p>`
        },
        {
          id: "ch2s2q9",
          type: "choice",
          difficulty: 5,
          tags: ["链式法则"],
          style: "考研",
          stem: String.raw`<p>设 $f$ 可导，$y=f(\sin^2 x)+f(\cos^2 x)$，则 $y'\left(\dfrac{\pi}{4}\right)=$（　）</p>`,
          options: [
            String.raw`<p>$1$</p>`,
            String.raw`<p>$f'\left(\dfrac12\right)$</p>`,
            String.raw`<p>$0$</p>`,
            String.raw`<p>$2f'\left(\dfrac12\right)$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>分别链式求导，注意 $(\sin^2x)'=\sin 2x$ 而 $(\cos^2x)'=-\sin 2x$。</p>`,
          solution: String.raw`<p>【思路】抽象函数求导：外层 $f'$ 保留，乘内层导数；利用 $\sin^2x+\cos^2x=1$ 带来的对称性。</p><p>【解】$(\sin^2 x)'=2\sin x\cos x=\sin 2x$，$(\cos^2 x)'=-2\cos x\sin x=-\sin 2x$。故 $y'=f'(\sin^2 x)\sin 2x-f'(\cos^2 x)\sin 2x=\sin 2x\left[f'(\sin^2 x)-f'(\cos^2 x)\right]$。在 $x=\dfrac{\pi}{4}$ 处 $\sin^2 x=\cos^2 x=\dfrac12$，方括号为 $0$，故 $y'\left(\dfrac{\pi}{4}\right)=0$，与 $f$ 的具体形式无关。</p><p>【答案】$0$（第 3 项）。</p><p>【易错点】$(\cos^2 x)'$ 漏负号，得 $2f'\left(\dfrac12\right)$；或误以为必须知道 $f$ 才能求值。本题考的是结构观察：两个内层函数在该点取值相同、导数互为相反数。</p>`
        }
      ]
    },
    {
      id: "ch2s3",
      title: "隐函数、参数方程与对数求导法",
      minutes: 40,
      concept: String.raw`<p>前面处理的都是 $y=f(x)$ 的显式表达。但很多曲线由方程给出，如圆 $x^2+y^2=1$；有些运动用参数描述，如 $x=\cos t,y=\sin t$；还有 $y=x^x$ 这类「底数指数都含 $x$」的幂指函数。本节给出三类对应的求导技术，它们都是链式法则的应用。</p><div class="thm"><strong>定理 2.6（隐函数求导法）</strong> 设方程 $F(x,y)=0$ 在某区间内确定了可导函数 $y=y(x)$。求 $y'$ 的方法：方程两边同时对 $x$ 求导，<strong>把 $y$ 视为 $x$ 的函数</strong>，凡遇到 $y$ 的表达式都要用链式法则补乘 $y'$，例如 $(y^2)'=2y\cdot y'$，$(\sin y)'=\cos y\cdot y'$；然后解出 $y'$。结果中允许同时含 $x,y$。</div><p>例：$x^2+y^2=1$ 两边对 $x$ 求导得 $2x+2yy'=0$，故 $y'=-\dfrac{x}{y}$（$y\ne 0$）。不必先把 $y=\pm\sqrt{1-x^2}$ 解出来——这正是隐函数求导的价值。</p><div class="thm"><strong>定理 2.7（参数方程求导公式）</strong> 设 $x=\varphi(t),y=g(t)$ 均可导且 $\varphi'(t)\ne 0$，则 $$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{g'(t)}{\varphi'(t)}=\frac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}.$$ 二阶导数：$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)/\varphi'(t)$，即「把一阶导数再对 $t$ 求导，然后<strong>再除以一次</strong> $\dfrac{\mathrm{d}x}{\mathrm{d}t}$」。</div><div class="warn"><strong>易错警示</strong> ① 隐函数求导漏乘 $y'$：把 $(y^2)'$ 写成 $2y$ 是最高频错误；② 参数方程二阶导不是 $\dfrac{g''(t)}{\varphi''(t)}$，也不是 $\dfrac{g''(t)}{\varphi'(t)}$，必须按「对 $t$ 求导再除 $\varphi'(t)$」执行；③ 对数求导后忘记乘回 $y$：$\ln y$ 求导得 $\dfrac{y'}{y}$，解出的是 $y'=y\cdot(\ln y)'$；④ 幂指函数 $u^v$ 既不能套幂函数公式也不能套指数函数公式。</div><div class="thm"><strong>定理 2.8（对数求导法）</strong> 对 $y=u(x)^{v(x)}$（$u(x)>0$）或多因子乘除式，两边取对数把乘除、乘方化为加减，再对 $x$ 求导。幂指函数的通用公式：$$y'=u^v\left(v'\ln u+v\cdot\frac{u'}{u}\right).$$ 例如 $y=x^x$：$\ln y=x\ln x$，$\dfrac{y'}{y}=\ln x+1$，故 $y'=x^x(\ln x+1)$。</div><p><strong>相关变化率简介</strong>：若两个变量 $x(t),y(t)$ 由方程联系，各自对时间 $t$ 的变化率也互相联系——把关系式两边对 $t$ 求导即可。例：圆面积 $A=\pi r^2$，则 $\dfrac{\mathrm{d}A}{\mathrm{d}t}=2\pi r\dfrac{\mathrm{d}r}{\mathrm{d}t}$；已知半径增长速度就能求面积增长速度。</p><div class="method"><strong>解题套路</strong> <ol><li>隐函数：两边对 $x$ 求导（遇 $y$ 补 $y'$）→ 移项合并 → 解出 $y'$；求某点导数值时，先确认该点在曲线上，再代入 $x,y$。</li><li>参数方程：分别求 $\dfrac{\mathrm{d}x}{\mathrm{d}t},\dfrac{\mathrm{d}y}{\mathrm{d}t}$ → 相除得一阶导 → 二阶导再对 $t$ 求导后除以 $\dfrac{\mathrm{d}x}{\mathrm{d}t}$；求切线时代入参数值得点与斜率。</li><li>对数求导：取 $\ln$ → 用对数性质拆成加减 → 两边求导（左边 $\dfrac{y'}{y}$）→ 乘回 $y$ 并回代。</li></ol></div><div class="tip"><strong>直觉理解</strong> 三种方法本质都是链式法则：隐函数是「$y$ 藏在方程里」，参数方程是「$x,y$ 都挂在 $t$ 上」，对数求导是「先用 $\ln$ 把结构拉平」。参数方程求导可记为「斜率 = 竖直速度 ÷ 水平速度」。</div>`,
      examples: [
        {
          title: "例1 隐函数求导与切线",
          problem: String.raw`<p>设 $y=y(x)$ 由方程 $x^2+xy+y^2=3$ 确定，求 $y'$ 及曲线在点 $(1,1)$ 处的切线方程。</p>`,
          solution: String.raw`<p>【分析】方程两边对 $x$ 求导，$xy$ 用乘积法则、$y^2$ 用链式法则；点 $(1,1)$ 满足方程，可直接代值。</p><p>【解】两边对 $x$ 求导：$2x+(y+xy')+2yy'=0$，整理得 $(x+2y)y'=-(2x+y)$，故 $y'=-\dfrac{2x+y}{x+2y}$。在 $(1,1)$ 处：$y'=-\dfrac{2+1}{1+2}=-1$。切线方程 $y-1=-(x-1)$，即 $x+y-2=0$。</p><p>【点评】① 验证点在曲线上：$1+1+1=3$，成立；② $(xy)'=y+xy'$，两项都不能少；③ 隐函数的导数表达式含 $y$ 是正常的，代值时 $x,y$ 一起代入。</p>`
        },
        {
          title: "例2 参数方程的一阶、二阶导数",
          problem: String.raw`<p>设 $x=t^2$，$y=t^3$（$t\ne 0$），求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 与 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$，并求 $t=1$ 对应点处的切线方程。</p>`,
          solution: String.raw`<p>【分析】套参数方程公式；二阶导要「对 $t$ 再求导、再除一次 $\dfrac{\mathrm{d}x}{\mathrm{d}t}$」。</p><p>【解】$\dfrac{\mathrm{d}x}{\mathrm{d}t}=2t$，$\dfrac{\mathrm{d}y}{\mathrm{d}t}=3t^2$，故 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{3t^2}{2t}=\dfrac{3t}{2}$。二阶导：$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{3t}{2}\right)}{2t}=\dfrac{3/2}{2t}=\dfrac{3}{4t}$。$t=1$ 时对应点 $(1,1)$，斜率 $\dfrac32$，切线 $y-1=\dfrac32(x-1)$，即 $y=\dfrac32x-\dfrac12$；该点处 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac34$。</p><p>【点评】消参可得 $y^2=x^3$，用隐函数求导验证：$2yy'=3x^2$，$y'=\dfrac{3x^2}{2y}$，代入 $x=t^2,y=t^3$ 得 $\dfrac{3t}{2}$，一致。二阶导若误写成 $\dfrac{(t^3)''}{(t^2)''}=\dfrac{6t}{2}=3t$ 就错了。</p>`
        },
        {
          title: "例3 幂指函数的对数求导法",
          problem: String.raw`<p>设 $y=x^{\sin x}$（$x>0$），求 $y'$。</p>`,
          solution: String.raw`<p>【分析】底数、指数都含 $x$，是幂指函数：取对数化乘方为乘积，再求导。</p><p>【解】两边取对数：$\ln y=\sin x\cdot\ln x$。两边对 $x$ 求导（左边用链式法则）：$\dfrac{y'}{y}=\cos x\cdot\ln x+\sin x\cdot\dfrac1x$。乘回 $y$：$$y'=x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right).$$</p><p>【点评】① 也可写成 $y=\mathrm{e}^{\sin x\ln x}$ 再用链式法则，结果相同；② 最后必须把 $y$ 回代为 $x^{\sin x}$，答案只含 $x$；③ 幂指函数求导公式 $u^v\left(v'\ln u+v\dfrac{u'}{u}\right)$ 可直接套用，本题 $u=x,v=\sin x$。</p>`
        }
      ],
      exercises: [
        {
          id: "ch2s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["隐函数求导"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 由方程 $x^2+y^2=1$ 确定，则 $y'=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac{x}{y}$</p>`,
            String.raw`<p>$-\dfrac{y}{x}$</p>`,
            String.raw`<p>$\dfrac{y}{x}$</p>`,
            String.raw`<p>$-\dfrac{x}{y}$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>两边对 $x$ 求导，$(y^2)'=2yy'$。</p>`,
          solution: String.raw`<p>【思路】隐函数求导标准流程。</p><p>【解】$2x+2yy'=0\Rightarrow y'=-\dfrac{x}{y}$（$y\ne 0$）。</p><p>【答案】$-\dfrac{x}{y}$（第 4 项）。</p><p>【易错点】漏乘 $y'$ 得 $-\dfrac{x}{1}$ 之类；分子分母颠倒。几何检验：圆在第一象限的点切线斜率为负，$-\dfrac{x}{y}<0$ 符合。</p>`
        },
        {
          id: "ch2s3q2",
          type: "numeric",
          difficulty: 2,
          tags: ["对数求导法"],
          style: "期末",
          stem: String.raw`<p>设 $y=x^x$（$x>0$），求 $y'(1)$。（结果用小数或分数值作答）</p>`,
          answer: 1,
          hint: String.raw`<p>取对数得 $\ln y=x\ln x$，求导后乘回 $y$。</p>`,
          solution: String.raw`<p>【思路】幂指函数用对数求导法。</p><p>【解】$\ln y=x\ln x$，$\dfrac{y'}{y}=\ln x+1$，故 $y'=x^x(\ln x+1)$。代入 $x=1$：$y'(1)=1^1(\ln 1+1)=1$。</p><p>【答案】$1$。</p><p>【易错点】误用幂函数公式得 $x\cdot x^{x-1}=x^x$，代 $1$ 虽也得 $1$ 但过程错误（换个点就露馅）；或漏乘 $y$。</p>`
        },
        {
          id: "ch2s3q3",
          type: "choice",
          difficulty: 3,
          tags: ["参数方程求导"],
          style: "期末",
          stem: String.raw`<p>设 $x=\cos t$，$y=\sin t$，则 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=$（　）</p>`,
          options: [
            String.raw`<p>$-\cot t$</p>`,
            String.raw`<p>$\cot t$</p>`,
            String.raw`<p>$-\tan t$</p>`,
            String.raw`<p>$\tan t$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y'_t}{x'_t}$，注意 $(\cos t)'=-\sin t$。</p>`,
          solution: String.raw`<p>【思路】参数方程求导公式，分子是 $y$ 对 $t$ 的导数。</p><p>【解】$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\cos t}{-\sin t}=-\cot t$。</p><p>【答案】$-\cot t$（第 1 项）。</p><p>【易错点】分子分母颠倒得 $-\tan t$；$(\cos t)'$ 丢负号。几何检验：这是单位圆，与隐函数结果 $-\dfrac{x}{y}=-\dfrac{\cos t}{\sin t}$ 一致。</p>`
        },
        {
          id: "ch2s3q4",
          type: "numeric",
          difficulty: 3,
          tags: ["隐函数求导"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 由方程 $xy^2+x^2y=2$ 确定，求曲线在点 $(1,1)$ 处的导数值 $y'$。（结果用小数或分数值作答）</p>`,
          answer: -1,
          hint: String.raw`<p>两边对 $x$ 求导，$xy^2$ 与 $x^2y$ 都用乘积法则，然后代入 $x=1,y=1$。</p>`,
          solution: String.raw`<p>【思路】先求导再代值，避免解出 $y'$ 的一般式后化简出错。</p><p>【解】两边对 $x$ 求导：$y^2+2xyy'+2xy+x^2y'=0$。代入 $(1,1)$：$1+2y'+2+y'=0$，即 $3y'=-3$，$y'=-1$。</p><p>【答案】$-1$。</p><p>【易错点】$(xy^2)'$ 写成 $2xyy'$（漏了 $y^2$ 项）；$(x^2y)'$ 写成 $x^2y'$（漏了 $2xy$ 项）。先验证点在曲线上：$1+1=2$，成立。</p>`
        },
        {
          id: "ch2s3q5",
          type: "numeric",
          difficulty: 3,
          tags: ["参数方程求导"],
          style: "期末",
          stem: String.raw`<p>设 $x=2t^2$，$y=t^3$，求 $t=1$ 处的 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$。（结果用小数或分数值作答）</p>`,
          answer: 0.75,
          hint: String.raw`<p>分别对 $t$ 求导再相除，最后代 $t=1$。</p>`,
          solution: String.raw`<p>【思路】$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y'_t}{x'_t}$。</p><p>【解】$\dfrac{\mathrm{d}x}{\mathrm{d}t}=4t$，$\dfrac{\mathrm{d}y}{\mathrm{d}t}=3t^2$，故 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{3t^2}{4t}=\dfrac{3t}{4}$。$t=1$ 时值为 $\dfrac34=0.75$。</p><p>【答案】$0.75$。</p><p>【易错点】$(2t^2)'$ 算成 $2t$（漏系数 $2$）；分子分母颠倒得 $\dfrac43$。</p>`
        },
        {
          id: "ch2s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["对数求导法", "四则运算"],
          style: "期末",
          stem: String.raw`<p>设 $y=(x-1)(x-2)(x-3)$，则 $y'(1)=$（　）</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$2$</p>`,
            String.raw`<p>$-2$</p>`,
            String.raw`<p>$1$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>乘积法则展开后，含因子 $(x-1)$ 的项在 $x=1$ 处全为 $0$。</p>`,
          solution: String.raw`<p>【思路】三因子乘积求导是三项之和，每项只导一个因子；代 $x=1$ 时只有「导 $(x-1)$」那项幸存。</p><p>【解】$y'=(x-2)(x-3)+(x-1)(x-3)+(x-1)(x-2)$。代入 $x=1$：后两项含 $(x-1)$ 均为 $0$，故 $y'(1)=(1-2)(1-3)=(-1)(-2)=2$。</p><p>【答案】$2$（第 2 项）。</p><p>【易错点】误以为 $y(1)=0$ 就有 $y'(1)=0$（函数值为零与导数为零无关）；符号 $(-1)(-2)$ 算成 $-2$。一般结论：$y=(x-a_1)(x-a_2)(x-a_3)$ 时，$y'(a_1)=(a_1-a_2)(a_1-a_3)$。</p>`
        },
        {
          id: "ch2s3q7",
          type: "choice",
          difficulty: 4,
          tags: ["参数方程求导"],
          style: "考研",
          stem: String.raw`<p>设 $x=2t$，$y=t^3$，则 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=$（　）</p>`,
          options: [
            String.raw`<p>$3t$</p>`,
            String.raw`<p>$\dfrac{3t^2}{2}$</p>`,
            String.raw`<p>$\dfrac{3t}{2}$</p>`,
            String.raw`<p>$6t$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>先求一阶导（含 $t$），再对 $t$ 求导，最后除以 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=2$。</p>`,
          solution: String.raw`<p>【思路】参数方程二阶导公式：$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\frac{\mathrm{d}}{\mathrm{d}t}(y'_x)}{x'_t}$。</p><p>【解】$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{3t^2}{2}$。对 $t$ 求导得 $3t$，再除以 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=2$：$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{3t}{2}$。</p><p>【答案】$\dfrac{3t}{2}$（第 3 项）。</p><p>【易错点】得 $3t$ 就停手（忘记再除一次 $x'_t$）；把 $\dfrac{3t^2}{2}$（一阶导）当二阶导；误用 $\dfrac{y''_{tt}}{x''_{tt}}$（此题 $x''_{tt}=0$ 根本无意义）。</p>`
        },
        {
          id: "ch2s3q8",
          type: "numeric",
          difficulty: 4,
          tags: ["相关变化率"],
          style: "考研",
          stem: String.raw`<p>正方形的边长 $x$ 以 $2\text{ cm/s}$ 的速度增长，求当边长 $x=3\text{ cm}$ 时面积 $A$ 的增长速度 $\dfrac{\mathrm{d}A}{\mathrm{d}t}$（单位 $\text{cm}^2/\text{s}$）。（结果用小数或分数值作答）</p>`,
          answer: 12,
          hint: String.raw`<p>$A=x^2$，两边对时间 $t$ 求导。</p>`,
          solution: String.raw`<p>【思路】相关变化率：把几何关系对 $t$ 求导，代入已知速率。</p><p>【解】$A=x^2$，两边对 $t$ 求导：$\dfrac{\mathrm{d}A}{\mathrm{d}t}=2x\dfrac{\mathrm{d}x}{\mathrm{d}t}$。代入 $x=3$，$\dfrac{\mathrm{d}x}{\mathrm{d}t}=2$：$\dfrac{\mathrm{d}A}{\mathrm{d}t}=2\times 3\times 2=12$。</p><p>【答案】$12$。</p><p>【易错点】漏乘 $\dfrac{\mathrm{d}x}{\mathrm{d}t}$ 得 $6$；把「边长增长速度」与「面积增长速度」直接等同。注意面积速度随 $x$ 增大而增大，不是常数。</p>`
        },
        {
          id: "ch2s3q9",
          type: "choice",
          difficulty: 5,
          tags: ["参数方程求导"],
          style: "考研",
          stem: String.raw`<p>设 $x=\ln(1+t^2)$，$y=t-\arctan t$，则 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac12$</p>`,
            String.raw`<p>$\dfrac{1+t^2}{2t}$</p>`,
            String.raw`<p>$\dfrac{1}{4t}$</p>`,
            String.raw`<p>$\dfrac{1+t^2}{4t}$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>先算 $x'_t=\dfrac{2t}{1+t^2}$，$y'_t=\dfrac{t^2}{1+t^2}$，一阶导化简后再走二阶流程。</p>`,
          solution: String.raw`<p>【思路】两步：先求一阶导并化简，再「对 $t$ 求导 ÷ $x'_t$」。</p><p>【解】$x'_t=\dfrac{2t}{1+t^2}$；$y'_t=1-\dfrac{1}{1+t^2}=\dfrac{t^2}{1+t^2}$。一阶导 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{t^2/(1+t^2)}{2t/(1+t^2)}=\dfrac{t}{2}$。二阶导：$\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac t2\right)=\dfrac12$，再除以 $x'_t$：$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{1/2}{2t/(1+t^2)}=\dfrac{1+t^2}{4t}$。</p><p>【答案】$\dfrac{1+t^2}{4t}$（第 4 项）。</p><p>【易错点】一阶导化简后忘记它仍是 $t$ 的函数；二阶导漏除 $x'_t$ 得 $\dfrac12$；$(\arctan t)'$ 记错。本题一阶导的漂亮化简是命题关键。</p>`
        }
      ]
    },
    {
      id: "ch2s4",
      title: "高阶导数与微分",
      minutes: 40,
      concept: String.raw`<p>导函数 $f'(x)$ 本身还是函数，可以再求导——加速度就是速度（位移的导数）的导数。反复求导得到高阶导数；而「微分」则从另一个角度回答：自变量改变一点点时，函数值大约改变多少？两者是本章的收尾，也是积分学的直接前奏。</p><div class="def"><strong>定义 2.3（高阶导数）</strong> $f'$ 的导数称为 $f$ 的二阶导数，记作 $f''(x)$ 或 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$；一般地，$n-1$ 阶导数的导数称为 $n$ 阶导数，记作 $f^{(n)}(x)$ 或 $\dfrac{\mathrm{d}^ny}{\mathrm{d}x^n}$。二阶及以上统称高阶导数。</div><p>常见函数的 $n$ 阶导数（先算前几阶、归纳规律、必要时用数学归纳法证明）：</p><ul><li>$(\mathrm{e}^x)^{(n)}=\mathrm{e}^x$；$(a^x)^{(n)}=a^x(\ln a)^n$；</li><li>$(\sin x)^{(n)}=\sin\left(x+\dfrac{n\pi}{2}\right)$，$(\cos x)^{(n)}=\cos\left(x+\dfrac{n\pi}{2}\right)$——每求导一次相位加 $\dfrac{\pi}{2}$；</li><li>$\left(\dfrac{1}{1-x}\right)^{(n)}=\dfrac{n!}{(1-x)^{n+1}}$；</li><li>$[\ln(1+x)]^{(n)}=(-1)^{n-1}\dfrac{(n-1)!}{(1+x)^n}$（$n\ge 1$）。</li></ul><div class="thm"><strong>定理 2.9（莱布尼茨公式）</strong> 设 $u,v$ 均 $n$ 阶可导，则 $$(uv)^{(n)}=\sum_{k=0}^{n}C_n^k u^{(k)}v^{(n-k)},$$ 其中 $C_n^k=\dfrac{n!}{k!(n-k)!}$，$u^{(0)}=u$。形式与二项式定理完全类似。当 $u$ 是低次多项式时特别好用：$u$ 的高阶导数很快为 $0$，求和只剩前几项。</div><div class="def"><strong>定义 2.4（微分）</strong> 设 $y=f(x)$ 在 $x_0$ 某邻域有定义。若增量可写成 $\Delta y=A\Delta x+o(\Delta x)$（$\Delta x\to 0$），其中 $A$ 与 $\Delta x$ 无关，则称 $f$ 在 $x_0$ <strong>可微</strong>，$A\Delta x$ 称为微分，记作 $\mathrm{d}y=A\Delta x$。规定 $\mathrm{d}x=\Delta x$。</div><div class="thm"><strong>定理 2.10（可微与可导等价）</strong> 一元函数在一点可微 $\iff$ 在该点可导，且 $A=f'(x_0)$，即 $$\mathrm{d}y=f'(x)\mathrm{d}x.$$ 因此「求微分」就是「求导后乘 $\mathrm{d}x$」。注意 $\Delta y-\mathrm{d}y=o(\Delta x)$：微分是增量的<strong>线性主部</strong>，二者相差比 $\Delta x$ 更高阶的无穷小。</div><p><strong>几何意义与近似计算</strong>：$\mathrm{d}y$ 是切线上对应点的纵坐标增量，$\Delta y$ 是曲线上的真实增量；「以直代曲」得近似公式 $$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x,$$ 其中 $|\Delta x|$ 很小。例：$\sqrt{1.02}\approx 1+\dfrac{1}{2}\times 0.02=1.01$（取 $f(x)=\sqrt x,x_0=1$）。</p><div class="thm"><strong>定理 2.11（一阶微分形式不变性）</strong> 无论 $u$ 是自变量还是中间变量（$u=g(x)$），都有 $\mathrm{d}y=f'(u)\mathrm{d}u$。证明：$u$ 为中间变量时 $\mathrm{d}y=f'(u)g'(x)\mathrm{d}x$，而 $\mathrm{d}u=g'(x)\mathrm{d}x$，代入即得。这使微分运算可以「逐层进行」，也是积分换元的理论基础。</div><div class="warn"><strong>易错警示</strong> ① $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$ 是整体记号，不是 $\mathrm{d}^2y$ 除以 $\mathrm{d}x^2$ 的简单分式；② 微分答案必须带 $\mathrm{d}x$：$\mathrm{d}y=2x\mathrm{d}x$，只写 $2x$ 是导数不是微分；③ 近似公式只在 $|\Delta x|$ 很小时有效，且 $x_0$ 要选「函数值与导数都好算」的点；④ $n$ 阶导数公式中的 $(-1)^{n-1}$、$(n-1)!$ 等细节要用前几阶验证。</div><div class="method"><strong>解题套路</strong> 求 $n$ 阶导数：<ol><li>先算 $y',y'',y'''$，观察系数、符号、幂次的规律；</li><li>写出含 $n$ 的通式，用 $n=1,2,3$ 回代检验；</li><li>乘积结构优先想莱布尼茨公式，多项式因子放 $u$。</li></ol> 近似计算：选 $f$ 与 $x_0$ → 算 $f(x_0),f'(x_0)$ → 套 $f(x_0)+f'(x_0)\Delta x$。</div><div class="tip"><strong>直觉理解</strong> 微分就是「用切线代替曲线」算出的改变量；导数是「比率」，微分是「（线性化的）改变量」，相差一个 $\mathrm{d}x$ 因子。莱布尼茨公式可类比二项式展开来记：把「幂次」换成「求导阶数」。</div>`,
      examples: [
        {
          title: "例1 归纳法求 n 阶导数",
          problem: String.raw`<p>设 $y=\ln(1+x)$，求 $y^{(n)}$（$n\ge 1$）。</p>`,
          solution: String.raw`<p>【分析】先逐阶求导找规律：符号交替、系数是阶乘、幂次递增。</p><p>【解】$y'=\dfrac{1}{1+x}=(1+x)^{-1}$；$y''=-(1+x)^{-2}$；$y'''=2(1+x)^{-3}$；$y^{(4)}=-6(1+x)^{-4}$。观察：第 $n$ 阶的符号为 $(-1)^{n-1}$，系数为 $(n-1)!$，幂次为 $-n$。归纳得 $$y^{(n)}=(-1)^{n-1}\frac{(n-1)!}{(1+x)^n}.$$ 验证：$n=1$ 得 $(1+x)^{-1}$，$n=2$ 得 $-(1+x)^{-2}$，$n=3$ 得 $2(1+x)^{-3}$，均吻合。严格性可用数学归纳法：对通式再求导一次，$(-1)^{n-1}(n-1)!\cdot(-n)(1+x)^{-n-1}=(-1)^n n!(1+x)^{-(n+1)}$，正是 $n+1$ 阶的形式。</p><p>【点评】「算前三阶 → 归纳 → 回代检验」是求 $n$ 阶导数的标准流程；符号因子与阶乘的下标（$n-1$ 还是 $n$）最容易写错，务必用小 $n$ 验证。</p>`
        },
        {
          title: "例2 莱布尼茨公式求高阶导数",
          problem: String.raw`<p>设 $y=x^2\mathrm{e}^x$，求 $y^{(10)}$。</p>`,
          solution: String.raw`<p>【分析】乘积结构，且 $x^2$ 三阶以上导数为 $0$，用莱布尼茨公式只剩三项。取 $u=x^2$，$v=\mathrm{e}^x$。</p><p>【解】$u'=2x$，$u''=2$，$u^{(k)}=0$（$k\ge 3$）；$v^{(k)}=\mathrm{e}^x$ 对一切 $k$。于是 $$y^{(10)}=C_{10}^0 x^2\mathrm{e}^x+C_{10}^1\cdot 2x\cdot\mathrm{e}^x+C_{10}^2\cdot 2\cdot\mathrm{e}^x.$$ 计算组合数：$C_{10}^1=10$，$C_{10}^2=\dfrac{10\times 9}{2}=45$。故 $y^{(10)}=\mathrm{e}^x(x^2+20x+90)$。</p><p>【点评】① 多项式因子放 $u$，求和项数由多项式次数决定（$m$ 次多项式只剩 $m+1$ 项）；② 一般地 $(x^2\mathrm{e}^x)^{(n)}=\mathrm{e}^x[x^2+2nx+n(n-1)]$，代 $n=10$ 得 $90$，可作检验；③ 逐项硬求 $10$ 次导数既慢又易错，公式是应试首选。</p>`
        },
        {
          title: "例3 用微分作近似计算",
          problem: String.raw`<p>利用微分求 $\sqrt[3]{8.12}$ 的近似值。</p>`,
          solution: String.raw`<p>【分析】选 $f(x)=\sqrt[3]{x}$，基点取附近的「好算点」$x_0=8$（$\sqrt[3]{8}=2$），$\Delta x=0.12$。</p><p>【解】$f'(x)=\dfrac13 x^{-2/3}$，$f'(8)=\dfrac{1}{3\cdot 8^{2/3}}=\dfrac{1}{3\times 4}=\dfrac{1}{12}$。由近似公式 $$\sqrt[3]{8.12}\approx f(8)+f'(8)\times 0.12=2+\frac{0.12}{12}=2.01.$$</p><p>【点评】① 检验：$2.01^3=8.120601$，与 $8.12$ 仅差 $0.000601$，近似效果很好；② 基点必须选函数值、导数值都容易精确计算的点（完全立方数、完全平方数、特殊角等）；③ 该近似值略偏大，因为 $f(x)=x^{1/3}$ 是凹函数，切线在曲线上方——第 4 章会用凹凸性解释误差方向。</p>`
        }
      ],
      exercises: [
        {
          id: "ch2s4q1",
          type: "choice",
          difficulty: 1,
          tags: ["高阶导数"],
          style: "期末",
          stem: String.raw`<p>设 $y=\mathrm{e}^{2x}$，则 $y''=$（　）</p>`,
          options: [
            String.raw`<p>$4\mathrm{e}^{2x}$</p>`,
            String.raw`<p>$2\mathrm{e}^{2x}$</p>`,
            String.raw`<p>$\mathrm{e}^{2x}$</p>`,
            String.raw`<p>$8\mathrm{e}^{2x}$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>每求导一次都乘出内层导数 $2$。</p>`,
          solution: String.raw`<p>【思路】逐阶求导，链式法则每次都生效。</p><p>【解】$y'=2\mathrm{e}^{2x}$，$y''=2\cdot 2\mathrm{e}^{2x}=4\mathrm{e}^{2x}$。</p><p>【答案】$4\mathrm{e}^{2x}$（第 1 项）。</p><p>【易错点】二阶导只乘一次 $2$；一般地 $(\mathrm{e}^{kx})^{(n)}=k^n\mathrm{e}^{kx}$。</p>`
        },
        {
          id: "ch2s4q2",
          type: "numeric",
          difficulty: 2,
          tags: ["高阶导数"],
          style: "期末",
          stem: String.raw`<p>设 $y=x^4$，求 $y''(1)$。（结果用小数或分数值作答）</p>`,
          answer: 12,
          hint: String.raw`<p>幂函数逐阶求导：指数递减、系数累乘。</p>`,
          solution: String.raw`<p>【思路】先求二阶导函数再代值。</p><p>【解】$y'=4x^3$，$y''=12x^2$，故 $y''(1)=12$。</p><p>【答案】$12$。</p><p>【易错点】把 $y''(1)$ 算成 $[y'(1)]'=4'=0$ 之类的记号混淆；或系数算成 $4\times 3=12$ 正确但幂次写错。</p>`
        },
        {
          id: "ch2s4q3",
          type: "choice",
          difficulty: 3,
          tags: ["高阶导数"],
          style: "期末",
          stem: String.raw`<p>设 $y=\ln(1+x)$，则 $y'''=$（　）</p>`,
          options: [
            String.raw`<p>$-\dfrac{2}{(1+x)^3}$</p>`,
            String.raw`<p>$\dfrac{2}{(1+x)^3}$</p>`,
            String.raw`<p>$\dfrac{1}{(1+x)^3}$</p>`,
            String.raw`<p>$-\dfrac{1}{(1+x)^2}$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>逐阶求导，注意负号的交替。</p>`,
          solution: String.raw`<p>【思路】$(1+x)^{-k}$ 求导得 $-k(1+x)^{-k-1}$，逐阶跟踪符号与系数。</p><p>【解】$y'=(1+x)^{-1}$，$y''=-(1+x)^{-2}$，$y'''=2(1+x)^{-3}=\dfrac{2}{(1+x)^3}$。</p><p>【答案】$\dfrac{2}{(1+x)^3}$（第 2 项）。</p><p>【易错点】符号：三阶导应为正（$(-1)^{3-1}=+1$）；系数漏乘 $2$。可对照通式 $(-1)^{n-1}(n-1)!/(1+x)^n$。</p>`
        },
        {
          id: "ch2s4q4",
          type: "numeric",
          difficulty: 3,
          tags: ["高阶导数", "四则运算"],
          style: "期末",
          stem: String.raw`<p>设 $y=x\mathrm{e}^x$，求 $y''(0)$。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>乘积法则求两次，或先归纳 $y^{(n)}=\mathrm{e}^x(x+n)$。</p>`,
          solution: String.raw`<p>【思路】逐阶用乘积法则。</p><p>【解】$y'=\mathrm{e}^x+x\mathrm{e}^x=\mathrm{e}^x(1+x)$；$y''=\mathrm{e}^x(1+x)+\mathrm{e}^x=\mathrm{e}^x(2+x)$。代入 $x=0$：$y''(0)=1\times 2=2$。</p><p>【答案】$2$。</p><p>【易错点】第二次求导时只对 $(1+x)$ 求导而漏掉 $\mathrm{e}^x$ 自身的导数项。一般结论 $(x\mathrm{e}^x)^{(n)}=\mathrm{e}^x(x+n)$ 值得记住。</p>`
        },
        {
          id: "ch2s4q5",
          type: "numeric",
          difficulty: 3,
          tags: ["微分"],
          style: "期末",
          stem: String.raw`<p>设 $y=x^3$，求在 $x=1$ 处、对应增量 $\Delta x=0.02$ 的微分 $\mathrm{d}y$。（结果用小数或分数值作答）</p>`,
          answer: 0.06,
          hint: String.raw`<p>$\mathrm{d}y=f'(x)\Delta x$，先求 $f'(1)$。</p>`,
          solution: String.raw`<p>【思路】微分 = 导数 × 自变量增量。</p><p>【解】$f'(x)=3x^2$，$f'(1)=3$，故 $\mathrm{d}y=3\times 0.02=0.06$。</p><p>【答案】$0.06$。</p><p>【易错点】把微分与真实增量混淆：$\Delta y=(1.02)^3-1=0.061208$，与 $\mathrm{d}y=0.06$ 相差高阶小量；或忘记乘 $\Delta x$ 只答 $3$。</p>`
        },
        {
          id: "ch2s4q6",
          type: "choice",
          difficulty: 3,
          tags: ["近似计算"],
          style: "期末",
          stem: String.raw`<p>利用微分近似公式，$\sqrt{1.04}$ 的近似值为（　）</p>`,
          options: [
            String.raw`<p>$1.04$</p>`,
            String.raw`<p>$1.01$</p>`,
            String.raw`<p>$1.02$</p>`,
            String.raw`<p>$1.2$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>取 $f(x)=\sqrt x$，$x_0=1$，$\Delta x=0.04$。</p>`,
          solution: String.raw`<p>【思路】$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。</p><p>【解】$f(1)=1$，$f'(x)=\dfrac{1}{2\sqrt x}$，$f'(1)=\dfrac12$。故 $\sqrt{1.04}\approx 1+\dfrac12\times 0.04=1.02$。</p><p>【答案】$1.02$（第 3 项）。</p><p>【易错点】把 $\Delta x$ 当成 $1.04$；导数 $\dfrac12$ 漏乘。常用结论：$\sqrt{1+x}\approx 1+\dfrac x2$（$|x|$ 很小）。</p>`
        },
        {
          id: "ch2s4q7",
          type: "choice",
          difficulty: 4,
          tags: ["高阶导数"],
          style: "考研",
          stem: String.raw`<p>设 $y=\dfrac{1}{1-x}$，则 $y^{(n)}=$（　）</p>`,
          options: [
            String.raw`<p>$\dfrac{n!}{(1-x)^n}$</p>`,
            String.raw`<p>$\dfrac{(n+1)!}{(1-x)^{n+1}}$</p>`,
            String.raw`<p>$\dfrac{(-1)^n n!}{(1-x)^{n+1}}$</p>`,
            String.raw`<p>$\dfrac{n!}{(1-x)^{n+1}}$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>写成 $(1-x)^{-1}$ 逐阶求导；内层导数 $-1$ 与幂函数求导的负号相消。</p>`,
          solution: String.raw`<p>【思路】算前三阶归纳：$y'=(1-x)^{-2}$，$y''=2(1-x)^{-3}$，$y'''=6(1-x)^{-4}$。</p><p>【解】每求导一次：指数加 $1$（负号意义下幂次升高），系数乘当前幂次的绝对值，且链式法则的 $-1$ 与负幂求导的负号相消，故符号恒正。归纳得 $y^{(n)}=\dfrac{n!}{(1-x)^{n+1}}$。验证 $n=1$：$\dfrac{1}{(1-x)^2}$ 正确；$n=3$：$\dfrac{6}{(1-x)^4}$ 正确。</p><p>【答案】$\dfrac{n!}{(1-x)^{n+1}}$（第 4 项）。</p><p>【易错点】误加 $(-1)^n$（那是 $\dfrac{1}{1+x}$ 的情形）；幂次写成 $n$；系数写成 $(n+1)!$。对比记忆：$\dfrac{1}{1+x}$ 的 $n$ 阶导才有交错符号。</p>`
        },
        {
          id: "ch2s4q8",
          type: "numeric",
          difficulty: 4,
          tags: ["莱布尼茨公式"],
          style: "考研",
          stem: String.raw`<p>设 $y=x\mathrm{e}^x$，求 $y^{(5)}(0)$。（结果用小数或分数值作答）</p>`,
          answer: 5,
          hint: String.raw`<p>莱布尼茨公式中 $u=x$ 只有 $u,u'$ 非零，只剩两项。</p>`,
          solution: String.raw`<p>【思路】取 $u=x$，$v=\mathrm{e}^x$；$u''$ 及以上为 $0$。</p><p>【解】$y^{(5)}=C_5^0 x\mathrm{e}^x+C_5^1\cdot 1\cdot\mathrm{e}^x=\mathrm{e}^x(x+5)$。代入 $x=0$：$y^{(5)}(0)=1\times 5=5$。</p><p>【答案】$5$。</p><p>【易错点】组合数 $C_5^1$ 算错；或逐项求导五次中途出错。一般结论 $(x\mathrm{e}^x)^{(n)}=\mathrm{e}^x(x+n)$，故 $y^{(n)}(0)=n$，可作快速检验。</p>`
        },
        {
          id: "ch2s4q9",
          type: "choice",
          difficulty: 5,
          tags: ["高阶导数"],
          style: "考研",
          stem: String.raw`<p>设 $y=\sin^2 x$，则当 $n\ge 1$ 时 $y^{(n)}=$（　）</p>`,
          options: [
            String.raw`<p>$-2^{n-1}\cos\left(2x+\dfrac{n\pi}{2}\right)$</p>`,
            String.raw`<p>$2^{n-1}\cos\left(2x+\dfrac{n\pi}{2}\right)$</p>`,
            String.raw`<p>$-2^n\cos\left(2x+\dfrac{n\pi}{2}\right)$</p>`,
            String.raw`<p>$2^n\sin\left(2x+\dfrac{n\pi}{2}\right)$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>先降幂：$\sin^2 x=\dfrac{1-\cos 2x}{2}$，再用余弦的 $n$ 阶导公式。</p>`,
          solution: String.raw`<p>【思路】直接对 $\sin^2x$ 归纳很麻烦；降幂后化为 $\cos 2x$ 的高阶导数。</p><p>【解】$y=\dfrac12-\dfrac12\cos 2x$。常数项求导消失；$(\cos 2x)^{(n)}=2^n\cos\left(2x+\dfrac{n\pi}{2}\right)$（每求导一次乘 $2$、相位加 $\dfrac{\pi}{2}$）。故 $y^{(n)}=-\dfrac12\cdot 2^n\cos\left(2x+\dfrac{n\pi}{2}\right)=-2^{n-1}\cos\left(2x+\dfrac{n\pi}{2}\right)$。验证 $n=1$：$-\cos\left(2x+\dfrac{\pi}{2}\right)=\sin 2x$，与 $(\sin^2x)'=2\sin x\cos x=\sin 2x$ 一致；$n=2$：$-2\cos(2x+\pi)=2\cos 2x$，与 $(\sin 2x)'=2\cos 2x$ 一致。</p><p>【答案】$-2^{n-1}\cos\left(2x+\dfrac{n\pi}{2}\right)$（第 1 项）。</p><p>【易错点】系数 $2^{n-1}$ 与 $2^n$ 混淆（来自 $\dfrac12$ 与链式的 $2^n$ 合并）；负号丢失；不降幂硬归纳导致相位规律找错。「降幂 + 链式」是三角函数高阶导的通用套路。</p>`
        }
      ]
    }
  ]
});
