window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch4",
  order: 4,
  title: "不定积分",
  intro: String.raw`<p>学完导数与微分后，我们自然要问反过来怎么办：已知一个函数的导数，如何求出这个函数本身？这就是不定积分要回答的问题。本章建立原函数与不定积分的概念，给出基本积分表，并系统训练三大积分方法——换元积分法、分部积分法，以及有理函数与三角有理式的积分。它是后续定积分、微分方程乃至多元积分学的运算基础，也是期末考试与考研计算题的重头戏。</p>`,
  sections: [
    {
      id: "ch4s1",
      title: "原函数与基本积分公式",
      minutes: 35,
      concept: String.raw`<p>上一章我们学会了「已知函数求导数」：给定路程函数 $s(t)$，求导就得到速度 $v(t)$。但实际问题常常反过来——已知速度求路程，已知曲线每一点处的切线斜率求曲线方程。这种「已知导函数，反求原来函数」的运算，就是不定积分。它是微分的逆运算，也是定积分与微分方程的基础。</p>
<div class="def"><strong>定义 4.1（原函数）</strong> 设 $f(x)$ 在区间 $I$ 上有定义。若存在函数 $F(x)$，使得对任意 $x\in I$ 都有 $F'(x)=f(x)$，即 $\mathrm{d}F(x)=f(x)\,\mathrm{d}x$，则称 $F(x)$ 是 $f(x)$ 在区间 $I$ 上的一个原函数。</div>
<p>例如 $(x^3)'=3x^2$，所以 $x^3$ 是 $3x^2$ 的一个原函数；又 $(x^3+5)'=3x^2$，$(x^3-\sqrt{2})'=3x^2$，可见原函数不止一个，它们彼此只差一个常数。这是普遍规律：</p>
<div class="thm"><strong>定理 4.1（原函数存在定理）</strong> 若 $f(x)$ 在区间 $I$ 上连续，则 $f(x)$ 在 $I$ 上必存在原函数。</div>
<p>简记「连续函数必有原函数」。初等函数在其定义区间内都连续，因此都有原函数。注意连续只是充分条件；本课程遇到的函数几乎都连续，可以放心使用。</p>
<div class="thm"><strong>定理 4.2（原函数的结构定理）</strong> 设 $F(x)$ 是 $f(x)$ 在区间 $I$ 上的一个原函数，则 $f(x)$ 的全体原函数恰为 $F(x)+C$，其中 $C$ 为任意常数。</div>
<p>为什么「只差常数」？设 $G(x)$ 也是原函数，则 $[G(x)-F(x)]'=f(x)-f(x)=0$。由拉格朗日中值定理的推论，导数在区间上恒为零的函数必为常数，故 $G(x)=F(x)+C$。注意「区间」二字不可少：在两个不相连的区间上，两边的常数可以不同。</p>
<div class="def"><strong>定义 4.2（不定积分）</strong> $f(x)$ 在区间 $I$ 上的全体原函数称为 $f(x)$ 的不定积分，记作 $\int f(x)\,\mathrm{d}x=F(x)+C$。其中 $\int$ 称为积分号，$f(x)$ 称为被积函数，$f(x)\,\mathrm{d}x$ 称为被积表达式，$x$ 称为积分变量，$C$ 称为积分常数。</div>
<div class="tip"><strong>直觉理解（积分曲线族）</strong> $y=F(x)+C$ 的图形是一族曲线：$C$ 每取一个值，曲线就沿 $y$ 轴平移一次。它们在同一横坐标 $x$ 处的切线斜率都等于 $f(x)$，即彼此「平行」。若再要求曲线经过某定点，就能唯一确定 $C$，从而确定一条积分曲线。例如斜率恒为 $2x$ 的曲线族是 $y=x^2+C$，其中过点 $(1,3)$ 的那条是 $y=x^2+2$。</div>
<p>由定义立即得到积分与微分的互逆关系：$\dfrac{\mathrm{d}}{\mathrm{d}x}\int f(x)\,\mathrm{d}x=f(x)$，$\int F'(x)\,\mathrm{d}x=F(x)+C$。口诀：先积后导，完全还原；先导后积，差一常数。</p>
<h4>基本积分表</h4>
<p>把导数公式倒过来写，就得到积分公式（以下 $C$ 均为任意常数）：</p>
<p>$$\begin{aligned}&\int k\,\mathrm{d}x=kx+C,\qquad \int x^{\alpha}\,\mathrm{d}x=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\ne-1),\\&\int \frac{\mathrm{d}x}{x}=\ln|x|+C,\qquad \int \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}^x+C,\qquad \int a^x\,\mathrm{d}x=\frac{a^x}{\ln a}+C,\\&\int \sin x\,\mathrm{d}x=-\cos x+C,\qquad \int \cos x\,\mathrm{d}x=\sin x+C,\\&\int \sec^2 x\,\mathrm{d}x=\tan x+C,\qquad \int \csc^2 x\,\mathrm{d}x=-\cot x+C,\\&\int \sec x\tan x\,\mathrm{d}x=\sec x+C,\qquad \int \csc x\cot x\,\mathrm{d}x=-\csc x+C,\\&\int \frac{\mathrm{d}x}{1+x^2}=\arctan x+C,\qquad \int \frac{\mathrm{d}x}{\sqrt{1-x^2}}=\arcsin x+C.\end{aligned}$$</p>
<p>再补充几个常用公式（$a>0$；其中 $\tan x,\cot x,\sec x,\csc x$ 的积分可用下一节的凑微分法推出，先记住结论）：</p>
<p>$$\begin{aligned}&\int \tan x\,\mathrm{d}x=-\ln|\cos x|+C,\qquad \int \cot x\,\mathrm{d}x=\ln|\sin x|+C,\\&\int \sec x\,\mathrm{d}x=\ln|\sec x+\tan x|+C,\qquad \int \csc x\,\mathrm{d}x=\ln|\csc x-\cot x|+C,\\&\int \frac{\mathrm{d}x}{a^2+x^2}=\frac{1}{a}\arctan\frac{x}{a}+C,\qquad \int \frac{\mathrm{d}x}{\sqrt{a^2-x^2}}=\arcsin\frac{x}{a}+C,\\&\int \frac{\mathrm{d}x}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C.\end{aligned}$$</p>
<div class="warn"><strong>易错警示</strong> ① 结果漏写任意常数 $C$ 是最常见的丢分点；② $\int \dfrac{\mathrm{d}x}{x}=\ln|x|+C$，绝对值不能丢（$x<0$ 时 $\ln x$ 无意义）；③ 幂公式要求 $\alpha\ne-1$，$\alpha=-1$ 时改用对数公式；④ 积分没有乘除法则：$\int f(x)g(x)\,\mathrm{d}x\ne\int f(x)\,\mathrm{d}x\cdot\int g(x)\,\mathrm{d}x$，遇到乘积先想变形或后两节的方法。</div>
<div class="thm"><strong>定理 4.3（线性性质）</strong> 设 $f(x),g(x)$ 在区间 $I$ 上都有原函数，$\alpha,\beta$ 为不全为零的常数，则 $\int[\alpha f(x)+\beta g(x)]\,\mathrm{d}x=\alpha\int f(x)\,\mathrm{d}x+\beta\int g(x)\,\mathrm{d}x$。</div>
<div class="method"><strong>解题套路（直接积分法）</strong><ol><li>先恒等变形：拆项、约分、三角恒等式（如 $\sin^2 x=\dfrac{1-\cos 2x}{2}$，$\tan^2 x=\sec^2 x-1$），把被积函数化为基本表中函数的线性组合；</li><li>用线性性质逐项积分；</li><li>所有积分常数合并成一个 $C$；</li><li>求导验算：结果的导数必须恰好等于被积函数。</li></ol></div>`,
      examples: [
        {
          title: "例1 线性性质逐项积分",
          problem: String.raw`<p>求不定积分 $\displaystyle\int\left(3x^2-\frac{4}{x}+2\mathrm{e}^x\right)\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】被积函数已是幂函数、$\dfrac{1}{x}$、指数函数三项之和，直接用线性性质拆开后逐项套基本公式。</p><p>【解】$$\begin{aligned}\int\left(3x^2-\frac{4}{x}+2\mathrm{e}^x\right)\mathrm{d}x&=3\int x^2\,\mathrm{d}x-4\int\frac{\mathrm{d}x}{x}+2\int\mathrm{e}^x\,\mathrm{d}x\\&=3\cdot\frac{x^3}{3}-4\ln|x|+2\mathrm{e}^x+C\\&=x^3-4\ln|x|+2\mathrm{e}^x+C.\end{aligned}$$</p><p>【点评】验算：$(x^3-4\ln|x|+2\mathrm{e}^x)'=3x^2-\dfrac{4}{x}+2\mathrm{e}^x$，与被积函数一致。三个积分只写一个 $C$；$\ln|x|$ 的绝对值不可省略。</p>`
        },
        {
          title: "例2 三角恒等变形：tan²x 的积分",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \tan^2 x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】基本表中没有 $\tan^2 x$，但有 $\sec^2 x$。利用恒等式 $1+\tan^2 x=\sec^2 x$ 把它改写成 $\sec^2 x-1$。</p><p>【解】$$\int \tan^2 x\,\mathrm{d}x=\int(\sec^2 x-1)\,\mathrm{d}x=\tan x-x+C.$$</p><p>【点评】验算：$(\tan x-x)'=\sec^2 x-1=\tan^2 x$。类似地，$\cot^2 x=\csc^2 x-1$，$\sin^2 x=\dfrac{1-\cos 2x}{2}$，$\cos^2 x=\dfrac{1+\cos 2x}{2}$，都是直接积分法的常用变形。「先变形、再套表」是本节的核心思路。</p>`
        },
        {
          title: "例3 拆项：有理式的简单分解",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \frac{\mathrm{d}x}{x^2(1+x^2)}$。</p>`,
          solution: String.raw`<p>【分析】分母是两个因式的乘积，不能直接套表。注意到分子 $1=(1+x^2)-x^2$，可以把分式拆成两项之差。</p><p>【解】$$\frac{1}{x^2(1+x^2)}=\frac{(1+x^2)-x^2}{x^2(1+x^2)}=\frac{1}{x^2}-\frac{1}{1+x^2},$$于是$$\int \frac{\mathrm{d}x}{x^2(1+x^2)}=\int x^{-2}\,\mathrm{d}x-\int\frac{\mathrm{d}x}{1+x^2}=-\frac{1}{x}-\arctan x+C.$$</p><p>【点评】验算：$\left(-\dfrac{1}{x}-\arctan x\right)'=\dfrac{1}{x^2}-\dfrac{1}{1+x^2}=\dfrac{1}{x^2(1+x^2)}$。这种「分子凑出分母因式」的拆项是有理函数积分的雏形，第四节的部分分式分解是它的系统化版本。</p>`
        }
      ],
      exercises: [
        {
          id: "ch4s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["原函数与不定积分"],
          style: "概念",
          stem: String.raw`<p>设 $F(x)$ 是 $f(x)$ 在区间 $I$ 上的一个原函数，则下列各式正确的是（　）。</p>`,
          options: [
            String.raw`$\displaystyle\int f(x)\,\mathrm{d}x=F(x)$`,
            String.raw`$\displaystyle\int f(x)\,\mathrm{d}x=F(x)+C$`,
            String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int f(x)\,\mathrm{d}x=f(x)+C$`,
            String.raw`$\displaystyle\int F'(x)\,\mathrm{d}x=F(x)$`
          ],
          answer: 1,
          hint: String.raw`<p>不定积分是全体原函数，先积后导完全还原，先导后积差一常数。</p>`,
          solution: String.raw`<p>【思路】按定义：不定积分是全体原函数 $F(x)+C$；微分与积分互逆有两种方向。</p><p>【解】由定义 4.2，$\int f(x)\,\mathrm{d}x=F(x)+C$，故 B 正确、A 漏了 $C$。又 $\dfrac{\mathrm{d}}{\mathrm{d}x}\int f(x)\,\mathrm{d}x=f(x)$，不应带 $C$，C 错；$\int F'(x)\,\mathrm{d}x=F(x)+C$，D 漏了 $C$。</p><p>【答案】B</p><p>【易错点】混淆两种互逆关系：先积分再求导不加 $C$，先求导再积分必须加 $C$。</p>`
        },
        {
          id: "ch4s1q2",
          type: "choice",
          difficulty: 2,
          tags: ["基本积分公式", "直接积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int(2x-3\cos x)\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$x^2+3\sin x+C$`,
            String.raw`$2+3\sin x+C$`,
            String.raw`$x^2-3\sin x+C$`,
            String.raw`$x^2-3\cos x+C$`
          ],
          answer: 2,
          hint: String.raw`<p>逐项套公式，注意 $\int\cos x\,\mathrm{d}x=\sin x+C$ 的符号。</p>`,
          solution: String.raw`<p>【思路】线性性质拆成两项，分别用幂公式与余弦积分公式。</p><p>【解】$\int(2x-3\cos x)\,\mathrm{d}x=2\cdot\dfrac{x^2}{2}-3\sin x+C=x^2-3\sin x+C$。验算：$(x^2-3\sin x)'=2x-3\cos x$，正确。</p><p>【答案】C</p><p>【易错点】A 把 $-3\sin x$ 的符号弄反；B 是「求导」的结果，方向做反；D 误以为 $\cos x$ 积分后仍是 $\cos x$。</p>`
        },
        {
          id: "ch4s1q3",
          type: "numeric",
          difficulty: 3,
          tags: ["积分曲线", "原函数与不定积分"],
          style: "期末",
          stem: String.raw`<p>一条曲线经过点 $(1,3)$，且其上任一点 $(x,y)$ 处的切线斜率都等于 $2x$。求该曲线在 $x=2$ 处的纵坐标 $y$。结果用数值作答。</p>`,
          answer: 6,
          hint: String.raw`<p>斜率即导数：先由 $y'=2x$ 积分得曲线族，再代入定点确定 $C$。</p>`,
          solution: String.raw`<p>【思路】切线斜率是导数，故 $y'=2x$；积分得曲线族，用定点定常数。</p><p>【解】由 $y'=2x$ 得 $y=\int 2x\,\mathrm{d}x=x^2+C$。代入点 $(1,3)$：$3=1+C$，故 $C=2$，曲线为 $y=x^2+2$。于是 $x=2$ 时 $y=4+2=6$。</p><p>【答案】6</p><p>【易错点】忘记用定点确定 $C$，直接把 $y=x^2$ 代入得 4；或把「斜率为 $2x$」误当成 $y=2x$。</p>`
        },
        {
          id: "ch4s1q4",
          type: "choice",
          difficulty: 3,
          tags: ["基本积分公式"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{4+x^2}=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{1}{4}\arctan\dfrac{x}{2}+C$`,
            String.raw`$\arctan\dfrac{x}{2}+C$`,
            String.raw`$\dfrac{1}{2}\arctan 2x+C$`,
            String.raw`$\dfrac{1}{2}\arctan\dfrac{x}{2}+C$`
          ],
          answer: 3,
          hint: String.raw`<p>对照公式 $\int\dfrac{\mathrm{d}x}{a^2+x^2}=\dfrac{1}{a}\arctan\dfrac{x}{a}+C$，这里 $a=2$。</p>`,
          solution: String.raw`<p>【思路】$4+x^2=2^2+x^2$，用含参数 $a$ 的反正切公式，$a=2$。</p><p>【解】$\int\dfrac{\mathrm{d}x}{4+x^2}=\dfrac{1}{2}\arctan\dfrac{x}{2}+C$。验算：$\left(\dfrac{1}{2}\arctan\dfrac{x}{2}\right)'=\dfrac{1}{2}\cdot\dfrac{1}{1+x^2/4}\cdot\dfrac{1}{2}=\dfrac{1}{4+x^2}$，正确。</p><p>【答案】D</p><p>【易错点】系数 $\dfrac{1}{a}$ 与自变量 $\dfrac{x}{a}$ 都要除以 $a=2$：B 漏了前面的 $\dfrac{1}{2}$，A 把系数错写成 $\dfrac{1}{a^2}$，C 把 $\dfrac{x}{2}$ 错写成 $2x$。</p>`
        },
        {
          id: "ch4s1q5",
          type: "choice",
          difficulty: 3,
          tags: ["基本积分公式"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{\sqrt{9-x^2}}=$（　）。</p>`,
          options: [
            String.raw`$\arcsin\dfrac{x}{3}+C$`,
            String.raw`$\dfrac{1}{3}\arcsin\dfrac{x}{3}+C$`,
            String.raw`$\arctan\dfrac{x}{3}+C$`,
            String.raw`$3\arcsin\dfrac{x}{3}+C$`
          ],
          answer: 0,
          hint: String.raw`<p>这是 $\int\dfrac{\mathrm{d}x}{\sqrt{a^2-x^2}}=\arcsin\dfrac{x}{a}+C$ 型，注意它前面没有 $\dfrac{1}{a}$。</p>`,
          solution: String.raw`<p>【思路】$9-x^2=3^2-x^2$，套反正弦公式，$a=3$。</p><p>【解】$\int\dfrac{\mathrm{d}x}{\sqrt{9-x^2}}=\arcsin\dfrac{x}{3}+C$。验算：$\left(\arcsin\dfrac{x}{3}\right)'=\dfrac{1}{\sqrt{1-x^2/9}}\cdot\dfrac{1}{3}=\dfrac{1}{\sqrt{9-x^2}}$，正确。</p><p>【答案】A</p><p>【易错点】与 $\dfrac{1}{a^2+x^2}$ 型混淆：后者有系数 $\dfrac{1}{a}$，而 $\dfrac{1}{\sqrt{a^2-x^2}}$ 型没有（求导时内层的 $\dfrac{1}{a}$ 恰好与根号化简抵消），B、D 都是乱加系数；C 记错了公式类型。</p>`
        },
        {
          id: "ch4s1q6",
          type: "choice",
          difficulty: 3,
          tags: ["直接积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \sin^2 x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{x}{2}+\dfrac{1}{4}\sin 2x+C$`,
            String.raw`$\dfrac{1}{3}\sin^3 x+C$`,
            String.raw`$\dfrac{x}{2}-\dfrac{1}{4}\sin 2x+C$`,
            String.raw`$-\dfrac{1}{3}\cos^3 x+C$`
          ],
          answer: 2,
          hint: String.raw`<p>先用降幂公式 $\sin^2 x=\dfrac{1-\cos 2x}{2}$，再逐项积分。</p>`,
          solution: String.raw`<p>【思路】偶次幂三角函数用降幂公式化为一次式。</p><p>【解】$\int\sin^2 x\,\mathrm{d}x=\int\dfrac{1-\cos 2x}{2}\,\mathrm{d}x=\dfrac{x}{2}-\dfrac{1}{2}\cdot\dfrac{\sin 2x}{2}+C=\dfrac{x}{2}-\dfrac{1}{4}\sin 2x+C$。验算：$\left(\dfrac{x}{2}-\dfrac{1}{4}\sin 2x\right)'=\dfrac{1}{2}-\dfrac{1}{2}\cos 2x=\sin^2 x$，正确。</p><p>【答案】C</p><p>【易错点】B 是误用「幂函数积分法则」把 $\sin x$ 当成 $x$；D 的导数是 $\cos^2 x\sin x$；A 的符号错误。注意 $\int\cos 2x\,\mathrm{d}x=\dfrac{1}{2}\sin 2x+C$，内层系数 2 要除出来。</p>`
        },
        {
          id: "ch4s1q7",
          type: "choice",
          difficulty: 4,
          tags: ["直接积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{\sin^2 x\cos^2 x}=$（　）。</p>`,
          options: [
            String.raw`$\tan x+\cot x+C$`,
            String.raw`$\tan x-\cot x+C$`,
            String.raw`$-\tan x-\cot x+C$`,
            String.raw`$\ln|\tan x|+C$`
          ],
          answer: 1,
          hint: String.raw`<p>把分子 $1$ 写成 $\sin^2 x+\cos^2 x$，拆成两项。</p>`,
          solution: String.raw`<p>【思路】分母是乘积，用 $1=\sin^2 x+\cos^2 x$ 拆项。</p><p>【解】$\dfrac{1}{\sin^2 x\cos^2 x}=\dfrac{\sin^2 x+\cos^2 x}{\sin^2 x\cos^2 x}=\dfrac{1}{\cos^2 x}+\dfrac{1}{\sin^2 x}=\sec^2 x+\csc^2 x$，故原式 $=\tan x-\cot x+C$。验算：$(\tan x-\cot x)'=\sec^2 x+\csc^2 x=\dfrac{1}{\sin^2 x\cos^2 x}$，正确。</p><p>【答案】B</p><p>【易错点】$\int\csc^2 x\,\mathrm{d}x=-\cot x+C$ 带负号，A、C 都在符号上出错；D 的导数是 $\dfrac{1}{\sin x\cos x}$，与本题差一个因子。</p>`
        },
        {
          id: "ch4s1q8",
          type: "choice",
          difficulty: 4,
          tags: ["直接积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\cos 2x}{\cos x-\sin x}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\sin x+\cos x+C$`,
            String.raw`$\cos x-\sin x+C$`,
            String.raw`$-\sin x-\cos x+C$`,
            String.raw`$\sin x-\cos x+C$`
          ],
          answer: 3,
          hint: String.raw`<p>用二倍角公式 $\cos 2x=\cos^2 x-\sin^2 x$，再因式分解约分。</p>`,
          solution: String.raw`<p>【思路】分子用平方差分解，与分母约去公因式。</p><p>【解】$\dfrac{\cos 2x}{\cos x-\sin x}=\dfrac{\cos^2 x-\sin^2 x}{\cos x-\sin x}=\dfrac{(\cos x-\sin x)(\cos x+\sin x)}{\cos x-\sin x}=\cos x+\sin x$，故原式 $=\sin x-\cos x+C$。验算：$(\sin x-\cos x)'=\cos x+\sin x$，正确。</p><p>【答案】D</p><p>【易错点】约分后是 $\cos x+\sin x$，积分得 $\sin x-\cos x$：A 把积分结果与化简结果混淆，B、C 符号出错。遇到三角分式，先想恒等变形约分。</p>`
        },
        {
          id: "ch4s1q9",
          type: "choice",
          difficulty: 5,
          tags: ["直接积分法"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \frac{x\mathrm{e}^x}{(1+x)^2}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{\mathrm{e}^x}{(1+x)^2}+C$`,
            String.raw`$\mathrm{e}^x\ln(1+x)+C$`,
            String.raw`$\dfrac{\mathrm{e}^x}{1+x}+C$`,
            String.raw`$\dfrac{(x-1)\mathrm{e}^x}{1+x}+C$`
          ],
          answer: 2,
          hint: String.raw`<p>把分子中的 $x$ 写成 $(1+x)-1$ 拆项，观察两项之和恰是某个商的导数。</p>`,
          solution: String.raw`<p>【思路】拆项后识别「商的求导」结构：$\left(\dfrac{\mathrm{e}^x}{1+x}\right)'=\dfrac{\mathrm{e}^x}{1+x}-\dfrac{\mathrm{e}^x}{(1+x)^2}$。</p><p>【解】$\dfrac{x\mathrm{e}^x}{(1+x)^2}=\dfrac{[(1+x)-1]\mathrm{e}^x}{(1+x)^2}=\dfrac{\mathrm{e}^x}{1+x}-\dfrac{\mathrm{e}^x}{(1+x)^2}$。而 $\left(\dfrac{\mathrm{e}^x}{1+x}\right)'=\dfrac{\mathrm{e}^x(1+x)-\mathrm{e}^x}{(1+x)^2}=\dfrac{x\mathrm{e}^x}{(1+x)^2}$，故原式 $=\dfrac{\mathrm{e}^x}{1+x}+C$。</p><p>【答案】C</p><p>【易错点】本题不能逐项套表，关键是拆项后「凑出导数结构」。考研中这类「观察原函数」的题，统一用求导验证选项最稳妥：对 C 求导即得被积函数。</p>`
        }
      ]
    },
    {
      id: "ch4s2",
      title: "换元积分法",
      minutes: 45,
      concept: String.raw`<p>直接积分法只能处理「恰好长得像基本公式」的被积函数。遇到 $\int \mathrm{e}^{x^2}\cdot 2x\,\mathrm{d}x$ 这样的复合结构怎么办？回忆链式法则 $[F(\varphi(x))]'=F'(\varphi(x))\varphi'(x)$：把它倒过来，就得到处理复合函数积分的武器——换元积分法。它分两类：第一类「凑微分」，把 $\varphi'(x)\,\mathrm{d}x$ 凑成 $\mathrm{d}\varphi(x)$；第二类「变量代换」，主动令 $x=\psi(t)$ 化简被积函数（尤其是根式）。</p>
<div class="thm"><strong>定理 4.4（第一类换元法，凑微分法）</strong> 设 $\int f(u)\,\mathrm{d}u=F(u)+C$，且 $u=\varphi(x)$ 可导，则 $\int f(\varphi(x))\varphi'(x)\,\mathrm{d}x=\int f(u)\,\mathrm{d}u\Big|_{u=\varphi(x)}=F(\varphi(x))+C$。</div>
<p>操作核心：把被积表达式拆成「复合部分 $f(\varphi(x))$」与「微分部分 $\varphi'(x)\,\mathrm{d}x=\mathrm{d}\varphi(x)$」，对中间变量 $u=\varphi(x)$ 套基本公式，最后把 $u$ 换回 $\varphi(x)$。熟练后可以不写出 $u$，直接「凑」。</p>
<h4>常见凑微分清单</h4>
<ul>
<li>$\mathrm{d}x=\dfrac{1}{a}\,\mathrm{d}(ax+b)$：处理 $f(ax+b)$ 型，如 $\int(3x+1)^5\,\mathrm{d}x$；</li>
<li>$x\,\mathrm{d}x=\dfrac{1}{2}\,\mathrm{d}(x^2)$：处理 $f(x^2)\,x$ 型，如 $\int x\mathrm{e}^{x^2}\,\mathrm{d}x$；</li>
<li>$\dfrac{\mathrm{d}x}{x}=\mathrm{d}(\ln x)$：处理 $\dfrac{f(\ln x)}{x}$ 型；</li>
<li>$\mathrm{e}^x\,\mathrm{d}x=\mathrm{d}(\mathrm{e}^x)$：处理 $f(\mathrm{e}^x)\,\mathrm{e}^x$ 型；</li>
<li>$\cos x\,\mathrm{d}x=\mathrm{d}(\sin x)$，$\sin x\,\mathrm{d}x=-\mathrm{d}(\cos x)$：处理 $f(\sin x)\cos x$、$f(\cos x)\sin x$ 型；</li>
<li>$\sec^2 x\,\mathrm{d}x=\mathrm{d}(\tan x)$；$\dfrac{\mathrm{d}x}{\sqrt{x}}=2\,\mathrm{d}(\sqrt{x})$；</li>
<li>$\dfrac{\mathrm{d}x}{1+x^2}=\mathrm{d}(\arctan x)$，$\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}=\mathrm{d}(\arcsin x)$。</li>
</ul>
<div class="thm"><strong>定理 4.5（第二类换元法）</strong> 设 $x=\psi(t)$ 单调、可导且 $\psi'(t)\ne 0$。若 $\int f(\psi(t))\psi'(t)\,\mathrm{d}t=G(t)+C$，则 $\int f(x)\,\mathrm{d}x=G(\psi^{-1}(x))+C$，其中 $t=\psi^{-1}(x)$ 是 $x=\psi(t)$ 的反函数。</div>
<p>条件剖析：单调保证反函数存在，$\psi'(t)\ne 0$ 保证换元可逆、不丢解。与第一类相反，这里是「主动引入新变量 $t$」，目的是消去根号等复杂结构。</p>
<h4>三种三角代换（$a>0$）</h4>
<ul>
<li>含 $\sqrt{a^2-x^2}$：令 $x=a\sin t$，$t\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$，则根式 $=a\cos t$；</li>
<li>含 $\sqrt{a^2+x^2}$：令 $x=a\tan t$，$t\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$，则根式 $=a\sec t$；</li>
<li>含 $\sqrt{x^2-a^2}$：令 $x=a\sec t$，$t\in\left(0,\dfrac{\pi}{2}\right)$（对应 $x>a$），则根式 $=a\tan t$。</li>
</ul>
<p>限定 $t$ 的范围是为了让 $\cos t,\sec t,\tan t$ 取正值，从而 $\sqrt{a^2\cos^2 t}=a\cos t$ 不带绝对值。此外还有：<strong>根式代换</strong>，如含 $\sqrt{ax+b}$ 时令 $t=\sqrt{ax+b}$，把无理式有理化；<strong>倒代换</strong> $x=\dfrac{1}{t}$，适合分母次数较高的情形。</p>
<div class="warn"><strong>易错警示（回代注意事项）</strong> ① 换元必须同时换 $\mathrm{d}x$：$x=\psi(t)$ 时 $\mathrm{d}x=\psi'(t)\,\mathrm{d}t$，漏掉导数因子是头号错误；② 最终答案必须回代为原变量 $x$ 的函数，不能留着 $t$；③ 三角代换回代时画辅助直角三角形：由 $\sin t=\dfrac{x}{a}$ 得对边 $x$、斜边 $a$、邻边 $\sqrt{a^2-x^2}$，其余三角函数照读；④ 注意定义域与符号，必要时加绝对值；⑤ 别忘 $+C$。</div>
<div class="method"><strong>解题套路</strong><ol><li>先看能否凑微分：被积函数中是否藏着「某函数的导数」因子；</li><li>凑不出再考虑第二类：有根式想三角代换或根式代换，分母次数高想倒代换；</li><li>对新变量积分（可能还要再用一次凑微分或基本公式）；</li><li>回代成 $x$，加 $C$，求导验算。</li></ol></div>`,
      examples: [
        {
          title: "例1 凑微分：x·e^(x²) 型",
          problem: String.raw`<p>求不定积分 $\displaystyle\int x\mathrm{e}^{x^2}\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】指数上是 $x^2$，而 $(x^2)'=2x$，被积函数中恰好有因子 $x$，差一个常数倍——典型的凑微分结构。</p><p>【解】因为 $x\,\mathrm{d}x=\dfrac{1}{2}\,\mathrm{d}(x^2)$，所以$$\int x\mathrm{e}^{x^2}\,\mathrm{d}x=\frac{1}{2}\int \mathrm{e}^{x^2}\,\mathrm{d}(x^2)=\frac{1}{2}\mathrm{e}^{x^2}+C.$$（即令 $u=x^2$，$\dfrac{1}{2}\int\mathrm{e}^u\,\mathrm{d}u=\dfrac{1}{2}\mathrm{e}^u+C$，再回代。）</p><p>【点评】验算：$\left(\dfrac{1}{2}\mathrm{e}^{x^2}\right)'=\dfrac{1}{2}\mathrm{e}^{x^2}\cdot 2x=x\mathrm{e}^{x^2}$。注意 $\int\mathrm{e}^{x^2}\,\mathrm{d}x$（没有因子 $x$）是积不出初等函数的，「导数因子」的存在至关重要。</p>`
        },
        {
          title: "例2 凑微分推导 ∫tan x dx",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \tan x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】$\tan x=\dfrac{\sin x}{\cos x}$，分子 $\sin x$ 恰是分母 $\cos x$ 的导数（差一个负号），属于 $\dfrac{f'(x)}{f(x)}$ 型。</p><p>【解】$$\int \tan x\,\mathrm{d}x=\int\frac{\sin x}{\cos x}\,\mathrm{d}x=-\int\frac{\mathrm{d}(\cos x)}{\cos x}=-\ln|\cos x|+C.$$</p><p>【点评】验算：$(-\ln|\cos x|)'=-\dfrac{-\sin x}{\cos x}=\tan x$。同法可得 $\int\cot x\,\mathrm{d}x=\ln|\sin x|+C$。一般结论：$\int\dfrac{f'(x)}{f(x)}\,\mathrm{d}x=\ln|f(x)|+C$，这是凑微分最常用的模式之一，对数里的绝对值不能丢。</p>`
        },
        {
          title: "例3 三角代换：√(4−x²) 型",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \sqrt{4-x^2}\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】含 $\sqrt{a^2-x^2}$（$a=2$），用第二类换元：令 $x=2\sin t$ 消去根号。</p><p>【解】令 $x=2\sin t$，$t\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$，则 $\mathrm{d}x=2\cos t\,\mathrm{d}t$，$\sqrt{4-x^2}=\sqrt{4\cos^2 t}=2\cos t$（此范围内 $\cos t>0$）。于是$$\begin{aligned}\int\sqrt{4-x^2}\,\mathrm{d}x&=\int 2\cos t\cdot 2\cos t\,\mathrm{d}t=4\int\cos^2 t\,\mathrm{d}t\\&=4\int\frac{1+\cos 2t}{2}\,\mathrm{d}t=2t+\sin 2t+C.\end{aligned}$$回代：$t=\arcsin\dfrac{x}{2}$；画直角三角形，对边 $x$、斜边 $2$、邻边 $\sqrt{4-x^2}$，得 $\sin 2t=2\sin t\cos t=2\cdot\dfrac{x}{2}\cdot\dfrac{\sqrt{4-x^2}}{2}=\dfrac{x\sqrt{4-x^2}}{2}$。故$$\int\sqrt{4-x^2}\,\mathrm{d}x=2\arcsin\frac{x}{2}+\frac{x\sqrt{4-x^2}}{2}+C.$$</p><p>【点评】验算：$\left(2\arcsin\dfrac{x}{2}\right)'=\dfrac{2}{\sqrt{4-x^2}}$，$\left(\dfrac{x\sqrt{4-x^2}}{2}\right)'=\dfrac{2-x^2}{\sqrt{4-x^2}}$，相加得 $\dfrac{4-x^2}{\sqrt{4-x^2}}=\sqrt{4-x^2}$。三个得分点：换元同时换 $\mathrm{d}x$；限定 $t$ 的范围保证开方不带绝对值；用辅助三角形回代。</p>`
        }
      ],
      exercises: [
        {
          id: "ch4s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["凑微分"],
          style: "概念",
          stem: String.raw`<p>下列凑微分等式正确的是（　）。</p>`,
          options: [
            String.raw`$\cos x\,\mathrm{d}x=\mathrm{d}(\cos x)$`,
            String.raw`$x\,\mathrm{d}x=\mathrm{d}(x^2)$`,
            String.raw`$\dfrac{\mathrm{d}x}{x}=\mathrm{d}(\ln|x|)$`,
            String.raw`$\mathrm{e}^x\,\mathrm{d}x=\mathrm{d}(2\mathrm{e}^x)$`
          ],
          answer: 2,
          hint: String.raw`<p>把右边求微分，看是否恰好等于左边，注意系数。</p>`,
          solution: String.raw`<p>【思路】凑微分等式 $\text{左}=\mathrm{d}(\text{某函数})$ 成立，当且仅当某函数的导数恰为左边的系数部分。</p><p>【解】逐项验证：$\mathrm{d}(\cos x)=-\sin x\,\mathrm{d}x$，A 错；$\mathrm{d}(x^2)=2x\,\mathrm{d}x$，B 差系数 2；$\mathrm{d}(\ln|x|)=\dfrac{1}{x}\,\mathrm{d}x$，C 正确；$\mathrm{d}(2\mathrm{e}^x)=2\mathrm{e}^x\,\mathrm{d}x$，D 差系数 2。</p><p>【答案】C</p><p>【易错点】凑微分必须「导数恰好相等」，差一个常数倍就要在积分号外补上相应系数。</p>`
        },
        {
          id: "ch4s2q2",
          type: "choice",
          difficulty: 2,
          tags: ["第一类换元"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int(2x+1)^5\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{1}{6}(2x+1)^6+C$`,
            String.raw`$\dfrac{1}{12}(2x+1)^6+C$`,
            String.raw`$10(2x+1)^4+C$`,
            String.raw`$\dfrac{1}{6}(2x+1)^5+C$`
          ],
          answer: 1,
          hint: String.raw`<p>$\mathrm{d}x=\dfrac{1}{2}\,\mathrm{d}(2x+1)$，内层导数 2 要除出来。</p>`,
          solution: String.raw`<p>【思路】$f(ax+b)$ 型：凑 $\mathrm{d}(2x+1)=2\,\mathrm{d}x$。</p><p>【解】$\int(2x+1)^5\,\mathrm{d}x=\dfrac{1}{2}\int(2x+1)^5\,\mathrm{d}(2x+1)=\dfrac{1}{2}\cdot\dfrac{(2x+1)^6}{6}+C=\dfrac{1}{12}(2x+1)^6+C$。验算：$\left(\dfrac{(2x+1)^6}{12}\right)'=\dfrac{6(2x+1)^5\cdot 2}{12}=(2x+1)^5$，正确。</p><p>【答案】B</p><p>【易错点】A 漏除内层导数 2；C 是求导结果，方向做反；D 幂次没有加 1。</p>`
        },
        {
          id: "ch4s2q3",
          type: "choice",
          difficulty: 3,
          tags: ["凑微分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\arctan(\mathrm{e}^x)+C$`,
            String.raw`$\ln(1+\mathrm{e}^{2x})+C$`,
            String.raw`$\dfrac{1}{2}\ln(1+\mathrm{e}^{2x})+C$`,
            String.raw`$\arctan x+C$`
          ],
          answer: 0,
          hint: String.raw`<p>$\mathrm{e}^{2x}=(\mathrm{e}^x)^2$，且 $\mathrm{e}^x\,\mathrm{d}x=\mathrm{d}(\mathrm{e}^x)$，凑成 $\dfrac{\mathrm{d}u}{1+u^2}$。</p>`,
          solution: String.raw`<p>【思路】把 $\mathrm{e}^x$ 看成中间变量 $u$，被积式化为 $\dfrac{1}{1+u^2}$ 型。</p><p>【解】$\int\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}\,\mathrm{d}x=\int\dfrac{\mathrm{d}(\mathrm{e}^x)}{1+(\mathrm{e}^x)^2}=\arctan(\mathrm{e}^x)+C$。验算：$[\arctan(\mathrm{e}^x)]'=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$，正确。</p><p>【答案】A</p><p>【易错点】B、C 误用 $\ln$ 型公式——那要求分子是分母的导数 $2\mathrm{e}^{2x}$，本题分子是 $\mathrm{e}^x$，结构是 $\dfrac{1}{1+u^2}$ 而非 $\dfrac{u'}{u}$。</p>`
        },
        {
          id: "ch4s2q4",
          type: "choice",
          difficulty: 3,
          tags: ["凑微分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{x\ln x}=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{1}{2}(\ln x)^2+C$`,
            String.raw`$\ln|x\ln x|+C$`,
            String.raw`$-\dfrac{1}{\ln x}+C$`,
            String.raw`$\ln|\ln x|+C$`
          ],
          answer: 3,
          hint: String.raw`<p>$\dfrac{\mathrm{d}x}{x}=\mathrm{d}(\ln x)$，把 $\ln x$ 看成整体。</p>`,
          solution: String.raw`<p>【思路】$\dfrac{f(\ln x)}{x}$ 型：凑 $\mathrm{d}(\ln x)$。</p><p>【解】$\int\dfrac{\mathrm{d}x}{x\ln x}=\int\dfrac{\mathrm{d}(\ln x)}{\ln x}=\ln|\ln x|+C$。验算：$(\ln|\ln x|)'=\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x}$，正确。</p><p>【答案】D</p><p>【易错点】A 的导数是 $\dfrac{\ln x}{x}$（分子分母位置颠倒）；C 的导数是 $\dfrac{1}{x(\ln x)^2}$，幂次不对。外层对数里的绝对值要保留。</p>`
        },
        {
          id: "ch4s2q5",
          type: "numeric",
          difficulty: 3,
          tags: ["凑微分", "原函数与不定积分"],
          style: "期末",
          stem: String.raw`<p>已知 $F(x)=\dfrac{1}{3}(x^2+1)^{3/2}$ 是 $f(x)$ 的一个原函数。求 $f(1)$。结果用小数作答（保留四位小数）。</p>`,
          answer: 1.4142,
          tolerance: 0.001,
          hint: String.raw`<p>原函数求导即得 $f(x)$：用链式法则，再代入 $x=1$。</p>`,
          solution: String.raw`<p>【思路】$f(x)=F'(x)$，求导后代值。这也等价于先算 $\int x\sqrt{x^2+1}\,\mathrm{d}x$ 再验证。</p><p>【解】$f(x)=F'(x)=\dfrac{1}{3}\cdot\dfrac{3}{2}(x^2+1)^{1/2}\cdot 2x=x\sqrt{x^2+1}$。故 $f(1)=1\cdot\sqrt{2}=\sqrt{2}\approx 1.4142$。</p><p>【答案】1.4142（即 $\sqrt{2}$）</p><p>【易错点】链式法则漏乘内层导数 $2x$，或把 $\dfrac{3}{2}$ 与 $\dfrac{1}{3}$ 的系数算错。本题背景：$\int x\sqrt{x^2+1}\,\mathrm{d}x=\dfrac{1}{3}(x^2+1)^{3/2}+C$（凑 $\mathrm{d}(x^2+1)=2x\,\mathrm{d}x$）。</p>`
        },
        {
          id: "ch4s2q6",
          type: "choice",
          difficulty: 3,
          tags: ["凑微分", "第二类换元"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{\sqrt{x}\,(1+x)}=$（　）。</p>`,
          options: [
            String.raw`$\arctan\sqrt{x}+C$`,
            String.raw`$2\ln(1+\sqrt{x})+C$`,
            String.raw`$2\arctan\sqrt{x}+C$`,
            String.raw`$\ln(1+x)+C$`
          ],
          answer: 2,
          hint: String.raw`<p>$\dfrac{\mathrm{d}x}{\sqrt{x}}=2\,\mathrm{d}(\sqrt{x})$，且 $1+x=1+(\sqrt{x})^2$。</p>`,
          solution: String.raw`<p>【思路】把 $\sqrt{x}$ 看成中间变量，凑成 $\dfrac{1}{1+u^2}$ 型。</p><p>【解】$\int\dfrac{\mathrm{d}x}{\sqrt{x}(1+x)}=2\int\dfrac{\mathrm{d}(\sqrt{x})}{1+(\sqrt{x})^2}=2\arctan\sqrt{x}+C$。验算：$(2\arctan\sqrt{x})'=2\cdot\dfrac{1}{1+x}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}(1+x)}$，正确。</p><p>【答案】C</p><p>【易错点】A 漏了凑微分产生的系数 2；B 误用 $\ln$ 型（分子不是分母的导数）；D 完全忽略了 $\sqrt{x}$。</p>`
        },
        {
          id: "ch4s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["三角代换", "第二类换元"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{x^2\sqrt{x^2+1}}=$（　）。</p>`,
          options: [
            String.raw`$-\dfrac{\sqrt{x^2+1}}{x}+C$`,
            String.raw`$\dfrac{\sqrt{x^2+1}}{x}+C$`,
            String.raw`$\ln(x+\sqrt{x^2+1})+C$`,
            String.raw`$-\dfrac{x}{\sqrt{x^2+1}}+C$`
          ],
          answer: 0,
          hint: String.raw`<p>令 $x=\tan t$，根式化为 $\sec t$，整理后凑 $\mathrm{d}(\sin t)$。</p>`,
          solution: String.raw`<p>【思路】含 $\sqrt{x^2+1}$，令 $x=\tan t$，$t\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$。</p><p>【解】$\mathrm{d}x=\sec^2 t\,\mathrm{d}t$，$\sqrt{x^2+1}=\sec t$，故原式 $=\int\dfrac{\sec^2 t}{\tan^2 t\sec t}\,\mathrm{d}t=\int\dfrac{\sec t}{\tan^2 t}\,\mathrm{d}t=\int\dfrac{\cos t}{\sin^2 t}\,\mathrm{d}t=-\dfrac{1}{\sin t}+C$。回代：$\sin t=\dfrac{x}{\sqrt{x^2+1}}$，故原式 $=-\dfrac{\sqrt{x^2+1}}{x}+C$。验算：$\left(-\dfrac{\sqrt{x^2+1}}{x}\right)'=-\dfrac{\frac{x^2}{\sqrt{x^2+1}}-\sqrt{x^2+1}}{x^2}=\dfrac{1}{x^2\sqrt{x^2+1}}$，正确。</p><p>【答案】A</p><p>【易错点】C 是 $\int\dfrac{\mathrm{d}x}{\sqrt{x^2+1}}$ 的结果，分母少了 $x^2$ 就完全不同；B 符号错；D 的导数是 $-\dfrac{1}{(x^2+1)^{3/2}}$。</p>`
        },
        {
          id: "ch4s2q8",
          type: "choice",
          difficulty: 4,
          tags: ["凑微分", "第一类换元"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{1+\mathrm{e}^x}=$（　）。</p>`,
          options: [
            String.raw`$\ln(1+\mathrm{e}^x)+C$`,
            String.raw`$x+\ln(1+\mathrm{e}^x)+C$`,
            String.raw`$\arctan(\mathrm{e}^x)+C$`,
            String.raw`$x-\ln(1+\mathrm{e}^x)+C$`
          ],
          answer: 3,
          hint: String.raw`<p>分子加减 $\mathrm{e}^x$：$\dfrac{1}{1+\mathrm{e}^x}=1-\dfrac{\mathrm{e}^x}{1+\mathrm{e}^x}$。</p>`,
          solution: String.raw`<p>【思路】分子不是分母的导数，先「加一项减一项」拆成可积的两部分。</p><p>【解】$\dfrac{1}{1+\mathrm{e}^x}=\dfrac{1+\mathrm{e}^x-\mathrm{e}^x}{1+\mathrm{e}^x}=1-\dfrac{\mathrm{e}^x}{1+\mathrm{e}^x}$，故原式 $=\int\mathrm{d}x-\int\dfrac{\mathrm{d}(1+\mathrm{e}^x)}{1+\mathrm{e}^x}=x-\ln(1+\mathrm{e}^x)+C$（$1+\mathrm{e}^x>0$，可不加绝对值）。验算：$[x-\ln(1+\mathrm{e}^x)]'=1-\dfrac{\mathrm{e}^x}{1+\mathrm{e}^x}=\dfrac{1}{1+\mathrm{e}^x}$，正确。</p><p>【答案】D</p><p>【易错点】A 直接套 $\ln$ 型，但分子 $1$ 不是分母的导数 $\mathrm{e}^x$；B 符号错。也可令 $u=\mathrm{e}^x$ 化为 $\int\dfrac{\mathrm{d}u}{u(1+u)}$ 拆项，结果一致。</p>`
        },
        {
          id: "ch4s2q9",
          type: "choice",
          difficulty: 5,
          tags: ["凑微分", "第二类换元"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \frac{\ln x}{x\sqrt{1+\ln x}}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{2}{3}(1+\ln x)^{3/2}+C$`,
            String.raw`$\dfrac{2}{3}(1+\ln x)^{3/2}-2(1+\ln x)^{1/2}+C$`,
            String.raw`$2(1+\ln x)^{1/2}+C$`,
            String.raw`$\dfrac{2}{3}(\ln x)^{3/2}-2(\ln x)^{1/2}+C$`
          ],
          answer: 1,
          hint: String.raw`<p>先凑 $\mathrm{d}(\ln x)=\dfrac{\mathrm{d}x}{x}$，再令 $u=1+\ln x$，把分子 $\ln x$ 写成 $u-1$。</p>`,
          solution: String.raw`<p>【思路】两层换元：先 $v=\ln x$，再 $u=1+v$，把被积式化为幂函数之差。</p><p>【解】令 $u=1+\ln x$，则 $\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，$\ln x=u-1$，于是原式 $=\int\dfrac{u-1}{\sqrt{u}}\,\mathrm{d}u=\int(u^{1/2}-u^{-1/2})\,\mathrm{d}u=\dfrac{2}{3}u^{3/2}-2u^{1/2}+C$。回代得 $\dfrac{2}{3}(1+\ln x)^{3/2}-2(1+\ln x)^{1/2}+C$。验算：求导得 $\dfrac{\sqrt{u}}{x}-\dfrac{1}{x\sqrt{u}}=\dfrac{u-1}{x\sqrt{u}}=\dfrac{\ln x}{x\sqrt{1+\ln x}}$，正确。</p><p>【答案】B</p><p>【易错点】A 把分子 $\ln x$ 误当成 $1+\ln x$，漏掉 $-1$ 项；C 只积了其中一部分；D 换元时没有把 $\ln x$ 换成 $u-1$。定义域要求 $x>\mathrm{e}^{-1}$。</p>`
        }
      ]
    },
    {
      id: "ch4s3",
      title: "分部积分法",
      minutes: 40,
      concept: String.raw`<p>换元法对应链式法则的逆用，那么乘积求导法则 $(uv)'=u'v+uv'$ 倒过来，就得到处理「两类不同函数相乘」的积分方法——分部积分法。典型对象：$x\mathrm{e}^x$、$x\cos x$、$x\ln x$、$\arctan x$、$\mathrm{e}^x\sin x$。它的思想是「转移求导对象」：把难积的 $\int u\,\mathrm{d}v$ 换成更容易计算的 $\int v\,\mathrm{d}u$。</p>
<p>推导：由 $(uv)'=u'v+uv'$ 得 $uv'=(uv)'-u'v$，两边积分：$\int uv'\,\mathrm{d}x=uv-\int u'v\,\mathrm{d}x$，写成微分形式即 $\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$。</p>
<div class="thm"><strong>定理 4.6（分部积分法）</strong> 设 $u=u(x)$，$v=v(x)$ 在区间 $I$ 上都有连续导数，则 $\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$。</div>
<p>使用步骤：把被积表达式拆成 $u$ 与 $\mathrm{d}v$ 两部分，由 $\mathrm{d}v$ 积分求出 $v$（这一步不加 $C$），再套公式。成败关键在于<strong>如何选 $u$</strong>。</p>
<div class="tip"><strong>直觉理解（选 u 原则：反对幂指三）</strong> 按「反三角、对数、幂函数、指数、三角」的顺序，排在前面的优先选作 $u$（指数与三角可互换，故也说「反对幂三指」）。道理：$u$ 要求导，应选求导后变简单的（$\ln x\to\dfrac{1}{x}$，$\arctan x\to\dfrac{1}{1+x^2}$，$x^n$ 降幂）；$\mathrm{d}v$ 要积分，应选积分后不变复杂的（$\mathrm{e}^x,\sin x,\cos x$ 积分后还是同类）。</div>
<h4>三种典型类型</h4>
<ul>
<li><strong>多项式 × 指数/三角</strong>：如 $\int x\mathrm{e}^x\,\mathrm{d}x$、$\int x\cos x\,\mathrm{d}x$，选多项式为 $u$，每分部一次降一次幂，$n$ 次多项式分部 $n$ 次；</li>
<li><strong>多项式 × 对数/反三角</strong>：如 $\int x\ln x\,\mathrm{d}x$、$\int x\arctan x\,\mathrm{d}x$，选 $\ln x$ 或 $\arctan x$ 为 $u$，求导后化为有理式；单独的 $\int\ln x\,\mathrm{d}x$、$\int\arctan x\,\mathrm{d}x$ 也用它（视另一因子为 1）；</li>
<li><strong>指数 × 三角（循环型）</strong>：如 $\int\mathrm{e}^x\sin x\,\mathrm{d}x$，分部两次后原积分重新出现，把它当未知数解方程，最后别忘 $+C$。</li>
</ul>
<h4>表格法（DI 法）简介</h4>
<p>对「多项式 × 指数/三角」型，可列表加速：D 列对多项式反复求导直到 0，I 列对另一因子反复积分，符号按 $+,-,+,-,\cdots$ 交替，斜线相乘再求和。例如 $\int x^2\mathrm{e}^x\,\mathrm{d}x$：</p>
<table><thead><tr><th>符号</th><th>D（求导）</th><th>I（积分）</th></tr></thead><tbody><tr><td>$+$</td><td>$x^2$</td><td>$\mathrm{e}^x$</td></tr><tr><td>$-$</td><td>$2x$</td><td>$\mathrm{e}^x$</td></tr><tr><td>$+$</td><td>$2$</td><td>$\mathrm{e}^x$</td></tr><tr><td></td><td>$0$</td><td></td></tr></tbody></table>
<p>结果 $=x^2\mathrm{e}^x-2x\mathrm{e}^x+2\mathrm{e}^x+C=(x^2-2x+2)\mathrm{e}^x+C$。表格法只是分部积分的速记，原理完全相同。</p>
<h4>递推公式</h4>
<p>含正整数 $n$ 的积分族常可建立递推关系。例如 $I_n=\int(\ln x)^n\,\mathrm{d}x$，分部一次得 $I_n=x(\ln x)^n-nI_{n-1}$（$n\ge 1$），配合 $I_0=x+C$ 即可逐次求出任意 $n$。$\int\sec^n x\,\mathrm{d}x$、$\int\dfrac{\mathrm{d}x}{(x^2+a^2)^n}$ 也有类似递推式。</p>
<div class="warn"><strong>易错警示</strong> ① 公式是 $uv-\int v\,\mathrm{d}u$，减号与「$v$ 乘 $\mathrm{d}u$」都不能错；② 由 $\mathrm{d}v$ 求 $v$ 时符号要准（如 $\mathrm{d}v=\sin x\,\mathrm{d}x$ 时 $v=-\cos x$）；③ 循环型解出积分后必须补 $+C$；④ $u$ 选反了会越积越繁，例如 $\int x\mathrm{e}^x\,\mathrm{d}x$ 若选 $u=\mathrm{e}^x$，幂次反而升高。</div>
<div class="method"><strong>解题套路</strong><ol><li>识别「两类函数相乘」结构，按反对幂指三选 $u$，其余为 $\mathrm{d}v$；</li><li>积分求 $v$，套公式 $\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$；</li><li>新积分若仍属同型，继续分部（多项式型直到降为 0）；</li><li>循环型移项解方程，除以系数，补 $C$；</li><li>求导验算。</li></ol></div>`,
      examples: [
        {
          title: "例1 多项式×三角：∫x cos x dx",
          problem: String.raw`<p>求不定积分 $\displaystyle\int x\cos x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】幂函数 × 三角函数，按「反对幂指三」选 $u=x$（求导降幂），$\mathrm{d}v=\cos x\,\mathrm{d}x$（积分不变复杂）。</p><p>【解】取 $u=x$，$\mathrm{d}v=\cos x\,\mathrm{d}x$，则 $\mathrm{d}u=\mathrm{d}x$，$v=\sin x$。$$\int x\cos x\,\mathrm{d}x=x\sin x-\int\sin x\,\mathrm{d}x=x\sin x+\cos x+C.$$</p><p>【点评】验算：$(x\sin x+\cos x)'=\sin x+x\cos x-\sin x=x\cos x$。若反过来选 $u=\cos x$，新积分会出现 $x^2\sin x$，幂次升高、越积越繁——选 $u$ 的方向决定成败。</p>`
        },
        {
          title: "例2 对数型：∫ln x dx",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \ln x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】被积函数只有一个 $\ln x$，可看作 $\ln x\cdot 1$。对数函数求导变简单（$\ln x\to\dfrac{1}{x}$），故选 $u=\ln x$，$\mathrm{d}v=\mathrm{d}x$。</p><p>【解】取 $u=\ln x$，$\mathrm{d}v=\mathrm{d}x$，则 $\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，$v=x$。$$\int\ln x\,\mathrm{d}x=x\ln x-\int x\cdot\frac{1}{x}\,\mathrm{d}x=x\ln x-\int\mathrm{d}x=x\ln x-x+C.$$</p><p>【点评】验算：$(x\ln x-x)'=\ln x+1-1=\ln x$。这是必须记住的经典结果。同法：$\int\arctan x\,\mathrm{d}x=x\arctan x-\dfrac{1}{2}\ln(1+x^2)+C$。「单独的对数/反三角」一律分部，把 1 积成 $x$。</p>`
        },
        {
          title: "例3 循环型：∫e^x sin x dx",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \mathrm{e}^x\sin x\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】指数 × 三角，两者求导积分都不变简单，选谁为 $u$ 均可，但两次分部必须保持同一选择方向，才能「循环」出原积分。</p><p>【解】记 $I=\int\mathrm{e}^x\sin x\,\mathrm{d}x$。第一次取 $u=\sin x$，$\mathrm{d}v=\mathrm{e}^x\,\mathrm{d}x$：$$I=\mathrm{e}^x\sin x-\int\mathrm{e}^x\cos x\,\mathrm{d}x.$$对右端积分再分部，仍取三角函数为 $u$（$u=\cos x$，$\mathrm{d}v=\mathrm{e}^x\,\mathrm{d}x$）：$$\int\mathrm{e}^x\cos x\,\mathrm{d}x=\mathrm{e}^x\cos x+\int\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^x\cos x+I.$$代回得 $I=\mathrm{e}^x\sin x-\mathrm{e}^x\cos x-I$，即 $2I=\mathrm{e}^x(\sin x-\cos x)$，故$$I=\frac{\mathrm{e}^x}{2}(\sin x-\cos x)+C.$$</p><p>【点评】验算：$\left[\dfrac{\mathrm{e}^x}{2}(\sin x-\cos x)\right]'=\dfrac{\mathrm{e}^x}{2}(\sin x-\cos x+\cos x+\sin x)=\mathrm{e}^x\sin x$。两个得分点：两次分部方向一致；移项解出 $I$ 后补上 $+C$（解方程时常数不能丢）。</p>`
        }
      ],
      exercises: [
        {
          id: "ch4s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["分部积分法"],
          style: "概念",
          stem: String.raw`<p>设 $u,v$ 都有连续导数，分部积分公式是（　）。</p>`,
          options: [
            String.raw`$\displaystyle\int u\,\mathrm{d}v=uv+\int v\,\mathrm{d}u$`,
            String.raw`$\displaystyle\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$`,
            String.raw`$\displaystyle\int u\,\mathrm{d}v=\int v\,\mathrm{d}u-uv$`,
            String.raw`$\displaystyle\int u\,\mathrm{d}v=uv-\int u\,\mathrm{d}v$`
          ],
          answer: 1,
          hint: String.raw`<p>从乘积求导法则 $(uv)'=u'v+uv'$ 移项积分推导。</p>`,
          solution: String.raw`<p>【思路】分部积分是乘积求导法则的逆用。</p><p>【解】由 $(uv)'=u'v+uv'$ 得 $uv'=(uv)'-u'v$，两边对 $x$ 积分：$\int uv'\,\mathrm{d}x=uv-\int u'v\,\mathrm{d}x$，即 $\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$。</p><p>【答案】B</p><p>【易错点】符号是减号（A 错）；被转移求导对象的是 $u$，新积分里是 $v\,\mathrm{d}u$ 而不是 $u\,\mathrm{d}v$（D 错）。</p>`
        },
        {
          id: "ch4s3q2",
          type: "choice",
          difficulty: 2,
          tags: ["分部积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int x\mathrm{e}^x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$(x+1)\mathrm{e}^x+C$`,
            String.raw`$x\mathrm{e}^x+C$`,
            String.raw`$(x-1)\mathrm{e}^x+C$`,
            String.raw`$\dfrac{x^2}{2}\mathrm{e}^x+C$`
          ],
          answer: 2,
          hint: String.raw`<p>选 $u=x$，$\mathrm{d}v=\mathrm{e}^x\,\mathrm{d}x$，分部一次。</p>`,
          solution: String.raw`<p>【思路】幂 × 指数，选 $u=x$。</p><p>【解】$u=x$，$\mathrm{d}v=\mathrm{e}^x\,\mathrm{d}x$，则 $\mathrm{d}u=\mathrm{d}x$，$v=\mathrm{e}^x$。原式 $=x\mathrm{e}^x-\int\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\mathrm{e}^x+C=(x-1)\mathrm{e}^x+C$。验算：$[(x-1)\mathrm{e}^x]'=\mathrm{e}^x+(x-1)\mathrm{e}^x=x\mathrm{e}^x$，正确。</p><p>【答案】C</p><p>【易错点】A 把减号写成加号；B 漏掉 $-\int\mathrm{e}^x\,\mathrm{d}x$ 一项；D 误把 $\mathrm{e}^x$ 当常数提出。</p>`
        },
        {
          id: "ch4s3q3",
          type: "choice",
          difficulty: 3,
          tags: ["分部积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int x\sin x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$x\cos x+\sin x+C$`,
            String.raw`$-x\cos x+\sin x+C$`,
            String.raw`$-x\cos x-\sin x+C$`,
            String.raw`$x\cos x-\sin x+C$`
          ],
          answer: 1,
          hint: String.raw`<p>$u=x$，$\mathrm{d}v=\sin x\,\mathrm{d}x$，注意 $v=-\cos x$。</p>`,
          solution: String.raw`<p>【思路】幂 × 三角，选 $u=x$；关键是 $\int\sin x\,\mathrm{d}x=-\cos x$。</p><p>【解】$u=x$，$\mathrm{d}v=\sin x\,\mathrm{d}x$，则 $\mathrm{d}u=\mathrm{d}x$，$v=-\cos x$。原式 $=-x\cos x-\int(-\cos x)\,\mathrm{d}x=-x\cos x+\sin x+C$。验算：$(-x\cos x+\sin x)'=-\cos x+x\sin x+\cos x=x\sin x$，正确。</p><p>【答案】B</p><p>【易错点】$v=-\cos x$ 的负号与公式中的减号叠加成加号，两处符号是本题全部陷阱：A、C、D 各错一处。</p>`
        },
        {
          id: "ch4s3q4",
          type: "choice",
          difficulty: 3,
          tags: ["分部积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \arctan x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$x\arctan x+\dfrac{1}{2}\ln(1+x^2)+C$`,
            String.raw`$x\arctan x-\ln(1+x^2)+C$`,
            String.raw`$x\arctan x+C$`,
            String.raw`$x\arctan x-\dfrac{1}{2}\ln(1+x^2)+C$`
          ],
          answer: 3,
          hint: String.raw`<p>把被积式看成 $\arctan x\cdot 1$：$u=\arctan x$，$\mathrm{d}v=\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【思路】单独的反三角函数，分部积分，$\mathrm{d}v=\mathrm{d}x$。</p><p>【解】$u=\arctan x$，$v=x$，原式 $=x\arctan x-\int\dfrac{x}{1+x^2}\,\mathrm{d}x=x\arctan x-\dfrac{1}{2}\int\dfrac{\mathrm{d}(1+x^2)}{1+x^2}=x\arctan x-\dfrac{1}{2}\ln(1+x^2)+C$。验算：求导得 $\arctan x+\dfrac{x}{1+x^2}-\dfrac{x}{1+x^2}=\arctan x$，正确。</p><p>【答案】D</p><p>【易错点】剩余积分 $\int\dfrac{x}{1+x^2}\,\mathrm{d}x$ 凑微分产生系数 $\dfrac{1}{2}$（B 漏掉）；符号是减号（A 错）；C 漏掉整个剩余积分。</p>`
        },
        {
          id: "ch4s3q5",
          type: "numeric",
          difficulty: 3,
          tags: ["分部积分法", "原函数与不定积分"],
          style: "期末",
          stem: String.raw`<p>已知 $F(x)=\dfrac{\mathrm{e}^x}{2}(\sin x-\cos x)$ 是 $f(x)$ 的一个原函数。求 $f\left(\dfrac{\pi}{2}\right)$。结果用小数作答（保留四位小数）。</p>`,
          answer: 4.8105,
          tolerance: 0.001,
          hint: String.raw`<p>先求导得 $f(x)=F'(x)$（乘积法则），再代入 $x=\dfrac{\pi}{2}$。</p>`,
          solution: String.raw`<p>【思路】$f(x)=F'(x)$。本题的 $F$ 正是循环型积分 $\int\mathrm{e}^x\sin x\,\mathrm{d}x$ 的结果，求导可验证。</p><p>【解】$f(x)=F'(x)=\dfrac{\mathrm{e}^x}{2}(\sin x-\cos x)+\dfrac{\mathrm{e}^x}{2}(\cos x+\sin x)=\mathrm{e}^x\sin x$。故 $f\left(\dfrac{\pi}{2}\right)=\mathrm{e}^{\pi/2}\sin\dfrac{\pi}{2}=\mathrm{e}^{\pi/2}\approx 4.8105$。</p><p>【答案】4.8105（即 $\mathrm{e}^{\pi/2}$）</p><p>【易错点】求导时漏掉对 $(\sin x-\cos x)$ 的求导项，或把 $(\cos x)'$ 的符号弄错；代入时 $\sin\dfrac{\pi}{2}=1$、$\cos\dfrac{\pi}{2}=0$ 要准确。</p>`
        },
        {
          id: "ch4s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["分部积分法", "表格法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int x^2\mathrm{e}^x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$(x^2-2x+2)\mathrm{e}^x+C$`,
            String.raw`$(x^2+2x+2)\mathrm{e}^x+C$`,
            String.raw`$(x^2-2x-2)\mathrm{e}^x+C$`,
            String.raw`$(x^2-x+1)\mathrm{e}^x+C$`
          ],
          answer: 0,
          hint: String.raw`<p>分部两次（或 DI 表格法）：符号 $+,-,+$，系数依次为 $1,2,2$。</p>`,
          solution: String.raw`<p>【思路】二次多项式 × 指数，分部两次降幂到 0。</p><p>【解】第一次 $u=x^2$：原式 $=x^2\mathrm{e}^x-2\int x\mathrm{e}^x\,\mathrm{d}x$；第二次用 $\int x\mathrm{e}^x\,\mathrm{d}x=(x-1)\mathrm{e}^x+C$，得原式 $=x^2\mathrm{e}^x-2(x-1)\mathrm{e}^x+C=(x^2-2x+2)\mathrm{e}^x+C$。验算：$[(x^2-2x+2)\mathrm{e}^x]'=(2x-2)\mathrm{e}^x+(x^2-2x+2)\mathrm{e}^x=x^2\mathrm{e}^x$，正确。</p><p>【答案】A</p><p>【易错点】第二次分部产生的 $-2\times(-1)=+2$ 容易算成 $-2$（C）；B 把两处符号都弄反。DI 表格法可避免符号混乱。</p>`
        },
        {
          id: "ch4s3q7",
          type: "choice",
          difficulty: 4,
          tags: ["分部积分法"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int x\arctan x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{x^2}{2}\arctan x-\dfrac{x}{2}+C$`,
            String.raw`$\dfrac{x^2+1}{2}\arctan x-\dfrac{x}{2}+C$`,
            String.raw`$\dfrac{x^2-1}{2}\arctan x-\dfrac{x}{2}+C$`,
            String.raw`$\dfrac{x^2+1}{2}\arctan x+\dfrac{x}{2}+C$`
          ],
          answer: 1,
          hint: String.raw`<p>$u=\arctan x$，$\mathrm{d}v=x\,\mathrm{d}x$；剩余积分拆项 $\dfrac{x^2}{1+x^2}=1-\dfrac{1}{1+x^2}$。</p>`,
          solution: String.raw`<p>【思路】幂 × 反三角，选 $u=\arctan x$（求导化为有理式）。</p><p>【解】$u=\arctan x$，$\mathrm{d}v=x\,\mathrm{d}x$，则 $v=\dfrac{x^2}{2}$。原式 $=\dfrac{x^2}{2}\arctan x-\dfrac{1}{2}\int\dfrac{x^2}{1+x^2}\,\mathrm{d}x$。拆项 $\dfrac{x^2}{1+x^2}=1-\dfrac{1}{1+x^2}$，故 $\int\dfrac{x^2}{1+x^2}\,\mathrm{d}x=x-\arctan x+C$。代回：原式 $=\dfrac{x^2}{2}\arctan x-\dfrac{x}{2}+\dfrac{1}{2}\arctan x+C=\dfrac{x^2+1}{2}\arctan x-\dfrac{x}{2}+C$。验算：求导得 $x\arctan x+\dfrac{x^2+1}{2}\cdot\dfrac{1}{1+x^2}-\dfrac{1}{2}=x\arctan x$，正确。</p><p>【答案】B</p><p>【易错点】A 漏掉拆项产生的 $+\dfrac{1}{2}\arctan x$；C 把它错写成减号；D 的 $-\dfrac{x}{2}$ 符号错。拆项后两个 $\arctan x$ 项要合并。</p>`
        },
        {
          id: "ch4s3q8",
          type: "choice",
          difficulty: 4,
          tags: ["循环型积分"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \mathrm{e}^{2x}\cos x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{\mathrm{e}^{2x}}{5}(2\cos x-\sin x)+C$`,
            String.raw`$\dfrac{\mathrm{e}^{2x}}{5}(\cos x+2\sin x)+C$`,
            String.raw`$\dfrac{\mathrm{e}^{2x}}{5}(2\cos x+\sin x)+C$`,
            String.raw`$\dfrac{\mathrm{e}^{2x}}{4}(2\cos x+\sin x)+C$`
          ],
          answer: 2,
          hint: String.raw`<p>分部两次（保持同一方向），解出原积分；分母应为 $2^2+1^2=5$。</p>`,
          solution: String.raw`<p>【思路】指数 × 三角循环型，两次分部后移项解方程。</p><p>【解】记 $I=\int\mathrm{e}^{2x}\cos x\,\mathrm{d}x$。取 $u=\cos x$，$\mathrm{d}v=\mathrm{e}^{2x}\,\mathrm{d}x$（$v=\dfrac{1}{2}\mathrm{e}^{2x}$）：$I=\dfrac{1}{2}\mathrm{e}^{2x}\cos x+\dfrac{1}{2}\int\mathrm{e}^{2x}\sin x\,\mathrm{d}x$。再对后者分部（$u=\sin x$）：$\int\mathrm{e}^{2x}\sin x\,\mathrm{d}x=\dfrac{1}{2}\mathrm{e}^{2x}\sin x-\dfrac{1}{2}I$。代回：$I=\dfrac{1}{2}\mathrm{e}^{2x}\cos x+\dfrac{1}{4}\mathrm{e}^{2x}\sin x-\dfrac{1}{4}I$，即 $\dfrac{5}{4}I=\dfrac{\mathrm{e}^{2x}}{4}(2\cos x+\sin x)$，故 $I=\dfrac{\mathrm{e}^{2x}}{5}(2\cos x+\sin x)+C$。验算：求导得 $\dfrac{\mathrm{e}^{2x}}{5}[2(2\cos x+\sin x)+(-2\sin x+\cos x)]=\mathrm{e}^{2x}\cos x$，正确。</p><p>【答案】C</p><p>【易错点】分母是 $a^2+b^2=5$（D 错写成 4）；$\sin x$ 项符号为正（A 错）；B 把 $\cos,\sin$ 的系数配错。一般结论：$\int\mathrm{e}^{ax}\cos bx\,\mathrm{d}x=\dfrac{\mathrm{e}^{ax}}{a^2+b^2}(a\cos bx+b\sin bx)+C$。</p>`
        },
        {
          id: "ch4s3q9",
          type: "choice",
          difficulty: 5,
          tags: ["循环型积分", "分部积分法"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \sec^3 x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{1}{2}\sec x\tan x+C$`,
            String.raw`$\dfrac{1}{2}(\sec x\tan x-\ln|\sec x+\tan x|)+C$`,
            String.raw`$\sec x\tan x+\ln|\sec x+\tan x|+C$`,
            String.raw`$\dfrac{1}{2}(\sec x\tan x+\ln|\sec x+\tan x|)+C$`
          ],
          answer: 3,
          hint: String.raw`<p>拆成 $\sec x\cdot\sec^2 x$，取 $u=\sec x$，$\mathrm{d}v=\sec^2 x\,\mathrm{d}x$，再用 $\tan^2 x=\sec^2 x-1$ 制造循环。</p>`,
          solution: String.raw`<p>【思路】$\sec^3 x$ 是经典循环型：分部一次后用恒等式把 $\tan^2 x$ 换回 $\sec^2 x-1$。</p><p>【解】记 $I=\int\sec^3 x\,\mathrm{d}x$。取 $u=\sec x$，$\mathrm{d}v=\sec^2 x\,\mathrm{d}x$，则 $\mathrm{d}u=\sec x\tan x\,\mathrm{d}x$，$v=\tan x$。$I=\sec x\tan x-\int\sec x\tan^2 x\,\mathrm{d}x=\sec x\tan x-\int\sec x(\sec^2 x-1)\,\mathrm{d}x=\sec x\tan x-I+\int\sec x\,\mathrm{d}x$。由 $\int\sec x\,\mathrm{d}x=\ln|\sec x+\tan x|+C$，得 $2I=\sec x\tan x+\ln|\sec x+\tan x|+C$，故 $I=\dfrac{1}{2}(\sec x\tan x+\ln|\sec x+\tan x|)+C$。验算：$\left[\dfrac{1}{2}\sec x\tan x\right]'=\dfrac{1}{2}(\sec x\tan^2 x+\sec^3 x)$，$\left[\dfrac{1}{2}\ln|\sec x+\tan x|\right]'=\dfrac{1}{2}\sec x$，相加 $=\dfrac{1}{2}\sec x(\tan^2 x+\sec^2 x+1)=\dfrac{1}{2}\sec x\cdot 2\sec^2 x=\sec^3 x$，正确。</p><p>【答案】D</p><p>【易错点】移项后是 $2I$，必须除以 2（C 漏除）；$\ln$ 项符号为正（B 错）；A 漏掉 $\int\sec x\,\mathrm{d}x$ 一项。此结果建议熟记，考研常直接考。</p>`
        }
      ]
    },
    {
      id: "ch4s4",
      title: "有理函数与三角有理式积分",
      minutes: 45,
      concept: String.raw`<p>本节回答一个系统性的问题：哪些函数类「一定能积出来」？答案是有理函数（多项式之比）与三角有理式（$\sin x,\cos x$ 的有理式）。它们的积分都有固定算法，保证能化为初等函数，是期末综合计算题的常见素材。</p>
<div class="def"><strong>定义 4.3（有理函数、真分式与假分式）</strong> 形如 $\dfrac{P(x)}{Q(x)}$（$P,Q$ 为多项式，$Q\not\equiv 0$）的函数称为有理函数。分子次数低于分母次数时称为真分式，否则称为假分式。</div>
<p>假分式先做多项式除法：$\dfrac{P(x)}{Q(x)}=\text{多项式}+\dfrac{R(x)}{Q(x)}$，其中余式 $R$ 的次数低于 $Q$。例如 $\dfrac{x^2}{x+1}=x-1+\dfrac{1}{x+1}$。多项式部分直接积分，真分式部分用部分分式分解。</p>
<div class="thm"><strong>定理 4.7（部分分式分解）</strong> 设 $\dfrac{P(x)}{Q(x)}$ 为真分式，把 $Q(x)$ 在实数范围内分解为一次因式与二次质因式的乘积，则可唯一分解为下列简单分式之和：① 单根因式 $(x-a)$ 对应 $\dfrac{A}{x-a}$；② $k$ 重根因式 $(x-a)^k$ 对应 $\dfrac{A_1}{x-a}+\dfrac{A_2}{(x-a)^2}+\cdots+\dfrac{A_k}{(x-a)^k}$（各次幂一项都不能少）；③ 二次质因式 $(x^2+px+q)$（$p^2-4q<0$）对应 $\dfrac{Bx+C}{x^2+px+q}$，其 $m$ 次幂则对应 $m$ 个分子为一次式的分式。</div>
<p>系数用<strong>待定系数法</strong>确定：两边同乘 $Q(x)$ 去分母，再比较同次幂系数，或代入特殊值（优先代分母的根，可一次定出一个系数）。例如 $\dfrac{1}{x(x-1)}=\dfrac{A}{x}+\dfrac{B}{x-1}$，去分母得 $1=A(x-1)+Bx$；代 $x=0$ 得 $A=-1$，代 $x=1$ 得 $B=1$。</p>
<h4>四类简单分式的积分</h4>
<ul>
<li>$\int\dfrac{A}{x-a}\,\mathrm{d}x=A\ln|x-a|+C$；</li>
<li>$\int\dfrac{A}{(x-a)^k}\,\mathrm{d}x=\dfrac{A}{1-k}(x-a)^{1-k}+C$（$k\ge 2$）；</li>
<li>$\int\dfrac{Bx+C}{x^2+px+q}\,\mathrm{d}x$：把分子凑出分母的导数 $2x+p$，拆成对数项与配方后的 $\arctan$ 项（完整示范见本节第 8 题）；</li>
<li>二次质因式的高次幂需递推或三角代换，考研基础阶段很少直接考。</li>
</ul>
<h4>三角有理式与万能代换</h4>
<p>形如 $R(\sin x,\cos x)$（对 $\sin x,\cos x$ 做四则运算）的函数称为三角有理式。<strong>万能代换</strong> $t=\tan\dfrac{x}{2}$ 把它一律化为有理函数：$$\sin x=\frac{2t}{1+t^2},\qquad \cos x=\frac{1-t^2}{1+t^2},\qquad \mathrm{d}x=\frac{2}{1+t^2}\,\mathrm{d}t.$$它计算量大，应先用奇偶性判断能否走捷径：</p>
<ul>
<li>若 $R(-\sin x,\cos x)=-R(\sin x,\cos x)$（对 $\sin x$ 为奇）：令 $u=\cos x$；</li>
<li>若 $R(\sin x,-\cos x)=-R(\sin x,\cos x)$（对 $\cos x$ 为奇）：令 $u=\sin x$；</li>
<li>若 $R(-\sin x,-\cos x)=R(\sin x,\cos x)$（同时变号不变）：令 $u=\tan x$。</li>
</ul>
<p>例如 $\int\sin^3 x\,\mathrm{d}x$ 对 $\sin x$ 为奇，拆一个 $\sin x$ 凑 $-\mathrm{d}(\cos x)$ 即可。</p>
<h4>简单无理函数</h4>
<p>含 $\sqrt[n]{ax+b}$ 或 $\sqrt[n]{\dfrac{ax+b}{cx+d}}$ 的有理式：令 $t=\sqrt[n]{ax+b}$（或整个根式）即可有理化；含 $\sqrt{a^2\pm x^2}$、$\sqrt{x^2-a^2}$ 时用第二节的三角代换。多个不同次根式并存时，取根指数的最小公倍数，如 $\sqrt{x}$ 与 $\sqrt[3]{x}$ 并存令 $t=\sqrt[6]{x}$。</p>
<div class="warn"><strong>易错警示</strong> ① 假分式忘记先做除法，直接设部分分式会无解；② 重根因式漏设低次幂项（$(x-1)^2$ 要设两项）；③ 二次质因式的分子必须设为一次式 $Bx+C$，不能只设常数；④ 万能代换后别忘 $\mathrm{d}x=\dfrac{2}{1+t^2}\,\mathrm{d}t$，且最后回代 $t=\tan\dfrac{x}{2}$。</div>
<div class="method"><strong>解题套路</strong><ol><li>有理函数：判真假 → 假则除法 → 分母因式分解 → 按规则设部分分式 → 待定系数 → 逐项积分；</li><li>三角有理式：先判奇偶性选简单代换，都不满足再万能代换；</li><li>无理函数：根式代换有理化，或三角代换；</li><li>回代、加 $C$、求导验算。</li></ol></div>`,
      examples: [
        {
          title: "例1 单根分解：∫dx/(x²−5x+6)",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \frac{\mathrm{d}x}{x^2-5x+6}$。</p>`,
          solution: String.raw`<p>【分析】真分式，分母可分解为两个不同一次因式：$x^2-5x+6=(x-2)(x-3)$，设两个单根分式。</p><p>【解】设 $\dfrac{1}{(x-2)(x-3)}=\dfrac{A}{x-2}+\dfrac{B}{x-3}$。去分母：$1=A(x-3)+B(x-2)$。代 $x=2$：$1=-A$，得 $A=-1$；代 $x=3$：$1=B$，得 $B=1$。于是$$\int\frac{\mathrm{d}x}{x^2-5x+6}=\int\left(\frac{1}{x-3}-\frac{1}{x-2}\right)\mathrm{d}x=\ln|x-3|-\ln|x-2|+C=\ln\left|\frac{x-3}{x-2}\right|+C.$$</p><p>【点评】验算：$\left(\ln\left|\dfrac{x-3}{x-2}\right|\right)'=\dfrac{1}{x-3}-\dfrac{1}{x-2}=\dfrac{1}{(x-2)(x-3)}$。得分点：代分母的根求系数最快；两个对数可合并，但绝对值要保留。</p>`
        },
        {
          title: "例2 重根分解：∫(x²+1)/[x(x−1)²] dx",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \frac{x^2+1}{x(x-1)^2}\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】真分式，分母含单根 $x$ 与二重根 $(x-1)^2$。重根必须设全各次幂项：$\dfrac{A}{x}+\dfrac{B}{x-1}+\dfrac{C}{(x-1)^2}$。</p><p>【解】去分母：$x^2+1=A(x-1)^2+Bx(x-1)+Cx$。代 $x=0$：$1=A$；代 $x=1$：$2=C$；比较 $x^2$ 系数：$1=A+B$，得 $B=0$。于是$$\int\frac{x^2+1}{x(x-1)^2}\,\mathrm{d}x=\int\left[\frac{1}{x}+\frac{2}{(x-1)^2}\right]\mathrm{d}x=\ln|x|-\frac{2}{x-1}+C.$$</p><p>【点评】验算：$\left(\ln|x|-\dfrac{2}{x-1}\right)'=\dfrac{1}{x}+\dfrac{2}{(x-1)^2}=\dfrac{(x-1)^2+2x}{x(x-1)^2}=\dfrac{x^2+1}{x(x-1)^2}$。注意 $\int\dfrac{2}{(x-1)^2}\,\mathrm{d}x=-\dfrac{2}{x-1}$（幂公式，指数 $-2$ 加 1 后为 $-1$，再除以 $-1$），不要误写成对数。若漏设 $\dfrac{B}{x-1}$ 项，本题恰好 $B=0$ 侥幸不错，但一般情形必错。</p>`
        },
        {
          title: "例3 万能代换：∫dx/(1+sin x+cos x)",
          problem: String.raw`<p>求不定积分 $\displaystyle\int \frac{\mathrm{d}x}{1+\sin x+\cos x}$。</p>`,
          solution: String.raw`<p>【分析】三角有理式。先判奇偶性：把 $\sin x$ 变号，$R$ 改变，不满足第一种；$\cos x$ 变号也不满足；同时变号也不满足。三种捷径都不行，用万能代换 $t=\tan\dfrac{x}{2}$。</p><p>【解】代入 $\sin x=\dfrac{2t}{1+t^2}$，$\cos x=\dfrac{1-t^2}{1+t^2}$，$\mathrm{d}x=\dfrac{2}{1+t^2}\,\mathrm{d}t$：$$1+\sin x+\cos x=1+\frac{2t}{1+t^2}+\frac{1-t^2}{1+t^2}=\frac{2+2t}{1+t^2},$$故$$\int\frac{\mathrm{d}x}{1+\sin x+\cos x}=\int\frac{1+t^2}{2(1+t)}\cdot\frac{2}{1+t^2}\,\mathrm{d}t=\int\frac{\mathrm{d}t}{1+t}=\ln|1+t|+C=\ln\left|1+\tan\frac{x}{2}\right|+C.$$</p><p>【点评】验算：$\left(\ln\left|1+\tan\dfrac{x}{2}\right|\right)'=\dfrac{1}{1+\tan\frac{x}{2}}\cdot\dfrac{1}{2}\sec^2\dfrac{x}{2}=\dfrac{1}{1+\sin x+\cos x}$（用 $t$ 表示即 $\dfrac{1+t^2}{2(1+t)}$）。得分点：三个代换公式一起用，$\mathrm{d}x$ 的因子不能漏；先判奇偶性再决定方法，是省时关键。</p>`
        }
      ],
      exercises: [
        {
          id: "ch4s4q1",
          type: "choice",
          difficulty: 1,
          tags: ["部分分式"],
          style: "概念",
          stem: String.raw`<p>真分式 $\dfrac{1}{x(x-1)^2}$ 的部分分式分解应设为（　）。</p>`,
          options: [
            String.raw`$\dfrac{A}{x}+\dfrac{B}{x-1}$`,
            String.raw`$\dfrac{A}{x}+\dfrac{B}{(x-1)^2}$`,
            String.raw`$\dfrac{A}{x}+\dfrac{B}{x-1}+\dfrac{C}{(x-1)^2}$`,
            String.raw`$\dfrac{A}{x}+\dfrac{Bx+C}{(x-1)^2}$`
          ],
          answer: 2,
          hint: String.raw`<p>$k$ 重根因式要设 $k$ 项，从一次幂到 $k$ 次幂各一项。</p>`,
          solution: String.raw`<p>【思路】按定理 4.7：单根 $x$ 对应 $\dfrac{A}{x}$；二重根 $(x-1)^2$ 对应 $\dfrac{B}{x-1}+\dfrac{C}{(x-1)^2}$ 两项。</p><p>【解】正确设法为 $\dfrac{A}{x}+\dfrac{B}{x-1}+\dfrac{C}{(x-1)^2}$。A 漏了二次幂项；B 漏了一次幂项；D 把一次因式的幂误当成二次质因式处理（$(x-1)^2$ 不是质因式，分子应为常数而非一次式）。</p><p>【答案】C</p><p>【易错点】重根「各次幂一项都不能少」；只有不可约二次因式才配一次式分子。</p>`
        },
        {
          id: "ch4s4q2",
          type: "choice",
          difficulty: 2,
          tags: ["有理函数积分", "部分分式"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{x^2-1}=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{1}{2}\ln\left|\dfrac{x+1}{x-1}\right|+C$`,
            String.raw`$\ln\left|\dfrac{x-1}{x+1}\right|+C$`,
            String.raw`$\dfrac{1}{2}\ln\left|\dfrac{x-1}{x+1}\right|+C$`,
            String.raw`$\arctan x+C$`
          ],
          answer: 2,
          hint: String.raw`<p>用公式 $\int\dfrac{\mathrm{d}x}{x^2-a^2}=\dfrac{1}{2a}\ln\left|\dfrac{x-a}{x+a}\right|+C$，或自行拆项。</p>`,
          solution: String.raw`<p>【思路】$x^2-1=(x-1)(x+1)$，拆项或套 $x^2-a^2$ 公式（$a=1$）。</p><p>【解】$\dfrac{1}{x^2-1}=\dfrac{1}{2}\left(\dfrac{1}{x-1}-\dfrac{1}{x+1}\right)$，故原式 $=\dfrac{1}{2}\ln|x-1|-\dfrac{1}{2}\ln|x+1|+C=\dfrac{1}{2}\ln\left|\dfrac{x-1}{x+1}\right|+C$。验算：求导得 $\dfrac{1}{2}\left(\dfrac{1}{x-1}-\dfrac{1}{x+1}\right)=\dfrac{1}{x^2-1}$，正确。</p><p>【答案】C</p><p>【易错点】A 把分子分母颠倒（差一个负号）；B 漏系数 $\dfrac{1}{2}$；D 混淆了 $x^2-1$ 与 $x^2+1$。</p>`
        },
        {
          id: "ch4s4q3",
          type: "choice",
          difficulty: 3,
          tags: ["有理函数积分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{x^2+2x+5}=$（　）。</p>`,
          options: [
            String.raw`$\arctan\dfrac{x+1}{2}+C$`,
            String.raw`$\dfrac{1}{2}\ln(x^2+2x+5)+C$`,
            String.raw`$\dfrac{1}{2}\arctan(x+1)+C$`,
            String.raw`$\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$`
          ],
          answer: 3,
          hint: String.raw`<p>分母判别式小于 0，不能分解因式：配方 $x^2+2x+5=(x+1)^2+4$。</p>`,
          solution: String.raw`<p>【思路】二次质因式且分子为常数，配方后用 $\dfrac{1}{a^2+u^2}$ 公式。</p><p>【解】$x^2+2x+5=(x+1)^2+2^2$，故原式 $=\int\dfrac{\mathrm{d}(x+1)}{(x+1)^2+2^2}=\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$。验算：$\left(\dfrac{1}{2}\arctan\dfrac{x+1}{2}\right)'=\dfrac{1}{2}\cdot\dfrac{1}{1+(x+1)^2/4}\cdot\dfrac{1}{2}=\dfrac{1}{x^2+2x+5}$，正确。</p><p>【答案】D</p><p>【易错点】A 漏系数 $\dfrac{1}{2}$；B 误用 $\ln$ 型（分子不是分母导数 $2x+2$）；C 忘了把 4 开方成 $a=2$。</p>`
        },
        {
          id: "ch4s4q4",
          type: "choice",
          difficulty: 3,
          tags: ["部分分式", "有理函数积分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{3x+1}{x^2+x}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\ln|x|+2\ln|x+1|+C$`,
            String.raw`$2\ln|x|+\ln|x+1|+C$`,
            String.raw`$\ln|x|-2\ln|x+1|+C$`,
            String.raw`$3\ln|x|+\ln|x+1|+C$`
          ],
          answer: 0,
          hint: String.raw`<p>$x^2+x=x(x+1)$，设 $\dfrac{A}{x}+\dfrac{B}{x+1}$，代根求系数。</p>`,
          solution: String.raw`<p>【思路】分母分解为两个单根，待定系数。</p><p>【解】设 $\dfrac{3x+1}{x(x+1)}=\dfrac{A}{x}+\dfrac{B}{x+1}$，去分母：$3x+1=A(x+1)+Bx$。代 $x=0$：$A=1$；代 $x=-1$：$-2=-B$，$B=2$。故原式 $=\int\left(\dfrac{1}{x}+\dfrac{2}{x+1}\right)\mathrm{d}x=\ln|x|+2\ln|x+1|+C$。验算：求导得 $\dfrac{1}{x}+\dfrac{2}{x+1}=\dfrac{x+1+2x}{x(x+1)}=\dfrac{3x+1}{x^2+x}$，正确。</p><p>【答案】A</p><p>【易错点】B 把两个系数对调；C 符号错；D 误把分子 $3x+1$ 的系数直接当部分分式系数。代根法是求系数最快且不易错的方法。</p>`
        },
        {
          id: "ch4s4q5",
          type: "choice",
          difficulty: 3,
          tags: ["有理函数积分"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{x^2}{x+1}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{x^2}{2}+\ln|x+1|+C$`,
            String.raw`$\dfrac{x^2}{2}-x+\ln|x+1|+C$`,
            String.raw`$\dfrac{x^2}{2}-x-\ln|x+1|+C$`,
            String.raw`$x-1+\ln|x+1|+C$`
          ],
          answer: 1,
          hint: String.raw`<p>这是假分式：先做多项式除法 $\dfrac{x^2}{x+1}=x-1+\dfrac{1}{x+1}$。</p>`,
          solution: String.raw`<p>【思路】分子次数不低于分母，必须先除法化出多项式部分。</p><p>【解】$\dfrac{x^2}{x+1}=\dfrac{x^2-1+1}{x+1}=x-1+\dfrac{1}{x+1}$，故原式 $=\int\left(x-1+\dfrac{1}{x+1}\right)\mathrm{d}x=\dfrac{x^2}{2}-x+\ln|x+1|+C$。验算：求导得 $x-1+\dfrac{1}{x+1}=\dfrac{(x-1)(x+1)+1}{x+1}=\dfrac{x^2}{x+1}$，正确。</p><p>【答案】B</p><p>【易错点】A 漏掉除法产生的 $-x$ 项；C 对数符号错；D 把「商 $x-1$」直接当积分结果，忘了还要再积分一次。</p>`
        },
        {
          id: "ch4s4q6",
          type: "choice",
          difficulty: 3,
          tags: ["三角有理式"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \cos^3 x\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\sin x+\dfrac{1}{3}\sin^3 x+C$`,
            String.raw`$\dfrac{1}{3}\sin^3 x+C$`,
            String.raw`$\sin x-\dfrac{1}{3}\sin^3 x+C$`,
            String.raw`$-\sin x+\dfrac{1}{3}\sin^3 x+C$`
          ],
          answer: 2,
          hint: String.raw`<p>对 $\cos x$ 为奇函数：拆一个 $\cos x$ 凑 $\mathrm{d}(\sin x)$，其余用 $\cos^2 x=1-\sin^2 x$。</p>`,
          solution: String.raw`<p>【思路】奇次幂三角函数走奇偶性捷径，不必万能代换。</p><p>【解】$\int\cos^3 x\,\mathrm{d}x=\int\cos^2 x\cdot\cos x\,\mathrm{d}x=\int(1-\sin^2 x)\,\mathrm{d}(\sin x)=\sin x-\dfrac{1}{3}\sin^3 x+C$。验算：求导得 $\cos x-\sin^2 x\cos x=\cos x(1-\sin^2 x)=\cos^3 x$，正确。</p><p>【答案】C</p><p>【易错点】A 符号错；B 漏掉 $\cos^2 x$ 中的 1 那一项；D 把凑微分的符号弄反（$\cos x\,\mathrm{d}x=\mathrm{d}(\sin x)$ 不带负号，$\sin x\,\mathrm{d}x=-\mathrm{d}(\cos x)$ 才带）。</p>`
        },
        {
          id: "ch4s4q7",
          type: "choice",
          difficulty: 4,
          tags: ["万能代换", "三角有理式"],
          style: "期末",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{2+\cos x}=$（　）。</p>`,
          options: [
            String.raw`$\dfrac{1}{\sqrt{3}}\arctan\dfrac{\tan(x/2)}{\sqrt{3}}+C$`,
            String.raw`$\dfrac{2}{\sqrt{3}}\arctan\dfrac{\tan(x/2)}{\sqrt{3}}+C$`,
            String.raw`$\dfrac{2}{\sqrt{3}}\arctan\dfrac{\tan x}{\sqrt{3}}+C$`,
            String.raw`$\dfrac{1}{\sqrt{3}}\arctan\left(\sqrt{3}\tan\dfrac{x}{2}\right)+C$`
          ],
          answer: 1,
          hint: String.raw`<p>奇偶性捷径都不满足，用 $t=\tan\dfrac{x}{2}$：分母化为 $\dfrac{3+t^2}{1+t^2}$。</p>`,
          solution: String.raw`<p>【思路】$R(\sin x,\cos x)=\dfrac{1}{2+\cos x}$ 三种奇偶性都不满足，用万能代换。</p><p>【解】令 $t=\tan\dfrac{x}{2}$，则 $2+\cos x=2+\dfrac{1-t^2}{1+t^2}=\dfrac{3+t^2}{1+t^2}$，$\mathrm{d}x=\dfrac{2}{1+t^2}\,\mathrm{d}t$，故原式 $=\int\dfrac{2}{3+t^2}\,\mathrm{d}t=\dfrac{2}{\sqrt{3}}\arctan\dfrac{t}{\sqrt{3}}+C=\dfrac{2}{\sqrt{3}}\arctan\dfrac{\tan(x/2)}{\sqrt{3}}+C$。验算：对 $t$ 求导再乘 $\dfrac{\mathrm{d}t}{\mathrm{d}x}=\dfrac{1+t^2}{2}$，得 $\dfrac{2}{\sqrt{3}}\cdot\dfrac{1}{1+t^2/3}\cdot\dfrac{1}{\sqrt{3}}\cdot\dfrac{1+t^2}{2}=\dfrac{1+t^2}{3+t^2}=\dfrac{1}{2+\cos x}$，正确。</p><p>【答案】B</p><p>【易错点】A 漏掉 $\mathrm{d}x$ 带来的因子 2；C 把 $\tan\dfrac{x}{2}$ 错写成 $\tan x$；D 的 $\sqrt{3}$ 位置错（应为 $\arctan\dfrac{t}{\sqrt{3}}$）。</p>`
        },
        {
          id: "ch4s4q8",
          type: "choice",
          difficulty: 4,
          tags: ["有理函数积分"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \frac{2x+1}{x^2+2x+5}\,\mathrm{d}x=$（　）。</p>`,
          options: [
            String.raw`$\ln(x^2+2x+5)+\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$`,
            String.raw`$\dfrac{1}{2}\ln(x^2+2x+5)-\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$`,
            String.raw`$\ln(x^2+2x+5)-\arctan\dfrac{x+1}{2}+C$`,
            String.raw`$\ln(x^2+2x+5)-\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$`
          ],
          answer: 3,
          hint: String.raw`<p>分子凑分母的导数：$2x+1=(2x+2)-1$，拆成 $\ln$ 型与配方后的 $\arctan$ 型。</p>`,
          solution: String.raw`<p>【思路】分母是二次质因式，分子是一次式：拆成「分母导数」与「常数」两部分。</p><p>【解】$2x+1=(2x+2)-1$，故原式 $=\int\dfrac{2x+2}{x^2+2x+5}\,\mathrm{d}x-\int\dfrac{\mathrm{d}x}{(x+1)^2+4}=\ln(x^2+2x+5)-\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$（$x^2+2x+5=(x+1)^2+4>0$，对数可不加绝对值）。验算：求导得 $\dfrac{2x+2}{x^2+2x+5}-\dfrac{1}{x^2+2x+5}=\dfrac{2x+1}{x^2+2x+5}$，正确。</p><p>【答案】D</p><p>【易错点】A 常数项符号错；B 把 $\ln$ 系数误写成 $\dfrac{1}{2}$（分子恰为分母导数时系数是 1）；C 的 $\arctan$ 项漏系数 $\dfrac{1}{2}$。</p>`
        },
        {
          id: "ch4s4q9",
          type: "choice",
          difficulty: 5,
          tags: ["无理函数积分"],
          style: "考研",
          stem: String.raw`<p>$\displaystyle\int \frac{\mathrm{d}x}{\sqrt{x}+\sqrt[3]{x}}=$（　）。</p>`,
          options: [
            String.raw`$2\sqrt{x}+3\sqrt[3]{x}+6\sqrt[6]{x}-6\ln(\sqrt[6]{x}+1)+C$`,
            String.raw`$2\sqrt{x}-3\sqrt[3]{x}+6\sqrt[6]{x}-6\ln(\sqrt[6]{x}+1)+C$`,
            String.raw`$\sqrt{x}-\sqrt[3]{x}+\sqrt[6]{x}-\ln(\sqrt[6]{x}+1)+C$`,
            String.raw`$2\sqrt{x}-3\sqrt[3]{x}+6\sqrt[6]{x}-\ln(\sqrt[6]{x}+1)+C$`
          ],
          answer: 1,
          hint: String.raw`<p>根指数 2 与 3 的最小公倍数是 6：令 $t=\sqrt[6]{x}$，则 $x=t^6$，$\mathrm{d}x=6t^5\,\mathrm{d}t$。</p>`,
          solution: String.raw`<p>【思路】两个不同次根式并存，令 $t=\sqrt[6]{x}$ 一次有理化。</p><p>【解】令 $t=\sqrt[6]{x}$（$x>0$，$t>0$），则 $\sqrt{x}=t^3$，$\sqrt[3]{x}=t^2$，$\mathrm{d}x=6t^5\,\mathrm{d}t$。原式 $=\int\dfrac{6t^5}{t^3+t^2}\,\mathrm{d}t=6\int\dfrac{t^3}{t+1}\,\mathrm{d}t$。做除法：$\dfrac{t^3}{t+1}=t^2-t+1-\dfrac{1}{t+1}$，故原式 $=6\left(\dfrac{t^3}{3}-\dfrac{t^2}{2}+t-\ln(t+1)\right)+C=2t^3-3t^2+6t-6\ln(t+1)+C$。回代 $t=\sqrt[6]{x}$：$$2\sqrt{x}-3\sqrt[3]{x}+6\sqrt[6]{x}-6\ln(\sqrt[6]{x}+1)+C.$$验算：求导得 $\dfrac{1}{\sqrt{x}}-\dfrac{1}{x^{2/3}}+\dfrac{1}{x^{5/6}}-\dfrac{1}{x^{5/6}(\sqrt[6]{x}+1)}$，通分（记 $t=\sqrt[6]{x}$）为 $\dfrac{1}{t^3}-\dfrac{1}{t^4}+\dfrac{1}{t^4(t+1)}=\dfrac{t(t+1)-(t+1)+1}{t^4(t+1)}=\dfrac{t^2}{t^4(t+1)}=\dfrac{1}{t^3+t^2}=\dfrac{1}{\sqrt{x}+\sqrt[3]{x}}$，正确。</p><p>【答案】B</p><p>【易错点】C 漏掉 $\mathrm{d}x=6t^5\,\mathrm{d}t$ 中的系数 6 的分配；D 的 $\ln$ 项漏乘 6；A 的 $3\sqrt[3]{x}$ 符号错（来自 $-3t^2$）。$t>0$ 故 $\ln(t+1)$ 不必加绝对值。</p>`
        }
      ]
    }
  ]
});
