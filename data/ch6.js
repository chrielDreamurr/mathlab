window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch6",
  order: 6,
  title: "微分方程",
  intro: String.raw`<p>前面各章解决了「已知函数求导数」与「已知导数求原函数」两大问题。本章研究更一般的方程：方程中含有未知函数及其导数，称为微分方程。它是用数学描述变化规律的基本语言——人口增长、冷却过程、振动与电路都归结为微分方程。本章按「一阶方程 → 可降阶高阶方程 → 二阶常系数线性方程」的顺序，训练判型与求解两大应试核心能力。</p>`,
  sections: [ {
      id: "ch6s1",
      title: "基本概念与可分离变量方程",
      minutes: 40,
      concept: String.raw`<p>不定积分回答的是「已知 $y'=f(x)$，求 $y$」，这其实就是最简单的微分方程。但现实中变化率往往还依赖未知量本身：细菌繁殖速度正比于现有数量（$y'=ky$），热水冷却速度正比于温差。这类「含有未知函数及其导数的方程」就是微分方程，解方程的目标是把未知函数 $y(x)$ 找出来。</p><div class="def"><strong>定义 6.1（微分方程与阶）</strong> 含有未知函数、未知函数的导数（或微分）与自变量的方程称为<strong>常微分方程</strong>。方程中出现的<strong>最高阶导数的阶数</strong>称为方程的<strong>阶</strong>。例如 $y'=2xy$ 是一阶方程；$(y')^3+y''=x$ 是二阶方程（注意 $(y')^3$ 只是导数的三次幂，不改变阶数）。</div><div class="def"><strong>定义 6.2（解、通解、特解、初值问题）</strong> 代入方程后使之成为恒等式的函数称为方程的<strong>解</strong>。若 $n$ 阶方程的解中含有 $n$ 个<strong>相互独立</strong>的任意常数，则称为<strong>通解</strong>；确定了任意常数的解称为<strong>特解</strong>。附带条件 $y(x_0)=y_0$（一阶）或再加 $y'(x_0)=y_1$（二阶）的问题称为<strong>初值问题</strong>，这些条件叫初始条件。几何上，解的图像称为<strong>积分曲线</strong>，通解是一族曲线，初始条件指定其中过定点的一条。</div><p>两点说明：① 「独立」指常数不能合并，如 $C_1x+C_2x$ 实际只有一个常数；② 通解未必包含全部解——分离变量时除以含 $y$ 的式子可能丢掉<strong>常数解</strong>，必须单独检查。</p><div class="thm"><strong>法则 6.1（分离变量法）</strong> 形如 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f(x)g(y)$ 的方程称为可分离变量方程。当 $g(y)\ne 0$ 时改写为 $\dfrac{\mathrm{d}y}{g(y)}=f(x)\,\mathrm{d}x$，两边积分 $\displaystyle\int\frac{\mathrm{d}y}{g(y)}=\int f(x)\,\mathrm{d}x+C$，即得隐式通解。使 $g(y)=0$ 的常数 $y=y_0$ 要代回原方程检验：若满足，它是解；若通解中取某个常数值得不到它，须单独补上。</div><div class="tip"><strong>直觉理解</strong> 分离变量就是「各回各家」：把含 $y$ 的因子全部搬到 $\mathrm{d}y$ 一侧，含 $x$ 的搬到 $\mathrm{d}x$ 一侧，然后两边各自积分。积分结果出现 $\ln|y|=F(x)+C_1$ 时，取指数得 $|y|=\mathrm{e}^{C_1}\mathrm{e}^{F(x)}$，记 $C=\pm\mathrm{e}^{C_1}$（任意非零常数）；若 $y=0$ 也是解，恰好可让 $C=0$ 把它并入，写成 $y=C\mathrm{e}^{F(x)}$（$C$ 任意）。</div><div class="def"><strong>定义 6.3（齐次方程）</strong> 若一阶方程能写成 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\varphi\!\left(\dfrac{y}{x}\right)$，即右端只依赖比值 $y/x$，称为<strong>齐次方程</strong>。作代换 $u=\dfrac{y}{x}$，则 $y=ux$，$\dfrac{\mathrm{d}y}{\mathrm{d}x}=u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}$（乘积求导，切勿漏掉 $x\dfrac{\mathrm{d}u}{\mathrm{d}x}$ 项），方程化为 $x\dfrac{\mathrm{d}u}{\mathrm{d}x}=\varphi(u)-u$，这是可分离变量方程。解出 $u$ 后<strong>必须回代</strong> $u=y/x$。</div><div class="warn"><strong>易错警示</strong> ① 积分后忘写任意常数 $C$，把通解写成特解；② 除以 $g(y)$ 时丢失常数解（如 $y'=y^2$ 丢掉 $y=0$）；③ 齐次代换后忘记回代，答案里留着 $u$；④ 把「导数的幂次」误当成「阶」；⑤ 初始条件应在得到通解后立刻代入定常数，不要拖到最后。</div><div class="method"><strong>解题套路</strong> <ol><li>看阶数与结构，判断是否可分离变量：右端能否拆成 $f(x)g(y)$；</li><li>不能分离时看右端是否只含 $y/x$（齐次），是则令 $u=y/x$；</li><li>分离、积分、整理（对数式及时取指数化简）；</li><li>检查除以的式子为零时是否丢失常数解；</li><li>有初始条件就代入定 $C$，最后把解代回原方程验证。</li></ol></div>`,
      examples: [
        {
          title: "例1 分离变量法解初值问题（含常数解讨论）",
          problem: String.raw`<p>求初值问题 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=2xy,\ y(0)=1$ 的解，并验证。</p>`,
          solution: String.raw`<p>【分析】右端 $2xy$ 是 $f(x)=2x$ 与 $g(y)=y$ 的乘积，可分离变量；除以 $y$ 前先记住 $y=0$ 可能是解。</p><p>【解】当 $y\ne 0$ 时分离变量：$\dfrac{\mathrm{d}y}{y}=2x\,\mathrm{d}x$，积分得 $\ln|y|=x^2+C_1$，取指数 $|y|=\mathrm{e}^{C_1}\mathrm{e}^{x^2}$，即 $y=C\mathrm{e}^{x^2}$（$C\ne 0$）。另一方面 $y\equiv 0$ 代入原方程：左端 $0$，右端 $2x\cdot 0=0$，成立，故 $y=0$ 也是解，恰对应 $C=0$。于是通解为 $y=C\mathrm{e}^{x^2}$（$C$ 为任意常数）。</p><p>代入初始条件 $y(0)=1$：$C\mathrm{e}^0=C=1$，故特解 $y=\mathrm{e}^{x^2}$。</p><p>验证：$y'=2x\mathrm{e}^{x^2}=2xy$，且 $y(0)=1$，全部满足。</p><p>【点评】除以 $y$ 丢掉的常数解 $y=0$ 通过允许 $C=0$ 找回，这是标准写法；本题初始值 $y(0)=1\ne 0$，故解不会碰到 $y=0$。</p>`
        },
        {
          title: "例2 齐次方程的 u=y/x 代换",
          problem: String.raw`<p>求方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{x+y}{x}$（$x>0$）的通解。</p>`,
          solution: String.raw`<p>【分析】右端 $\dfrac{x+y}{x}=1+\dfrac{y}{x}$ 只依赖 $y/x$，是齐次方程，令 $u=y/x$。</p><p>【解】设 $u=\dfrac{y}{x}$，则 $y=ux$，$\dfrac{\mathrm{d}y}{\mathrm{d}x}=u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}$。代入方程：$u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}=1+u$，化简得 $x\dfrac{\mathrm{d}u}{\mathrm{d}x}=1$。分离变量 $\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，积分得 $u=\ln x+C$。回代 $u=y/x$：$\dfrac{y}{x}=\ln x+C$，故通解为 $$y=x\ln x+Cx.$$</p><p>验证：$y'=\ln x+1+C$，而右端 $1+\dfrac{y}{x}=1+\ln x+C$，相等。</p><p>【点评】① 判齐次的关键是把右端整理成只含 $y/x$ 的形式；② 求导 $y=ux$ 必须用乘积法则，漏掉 $u$ 或 $xu'$ 任一项都会出错；③ 最后一定回代，答案只应含 $x,y,C$。</p>`
        }
      ],
      exercises: [
        {
          id: "ch6s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["基本概念"],
          style: "概念",
          stem: String.raw`<p>方程 $x(y')^3+y''=\sin x$ 的阶数是（　）</p>`,
          options: [
            String.raw`<p>一阶</p>`,
            String.raw`<p>二阶</p>`,
            String.raw`<p>三阶</p>`,
            String.raw`<p>四阶</p>`
          ],
          answer: 1,
          hint: String.raw`<p>阶数看最高阶导数，与导数的幂次无关。</p>`,
          solution: String.raw`<p>【思路】阶数由方程中出现的最高阶导数决定。</p><p>【解】方程中出现的导数有 $y'$ 与 $y''$，最高阶为 $y''$，故为二阶方程。$(y')^3$ 只是一阶导数的三次幂，不影响阶数。</p><p>【答案】二阶（第 2 项）。</p><p>【易错点】把 $(y')^3$ 的指数 $3$ 误当成阶数而选三阶。</p>`
        },
        {
          id: "ch6s1q2",
          type: "choice",
          difficulty: 2,
          tags: ["通解概念"],
          style: "期末",
          stem: String.raw`<p>方程 $y'=3x^2$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=6x+C$</p>`,
            String.raw`<p>$y=x^3$</p>`,
            String.raw`<p>$y=x^3+C$</p>`,
            String.raw`<p>$y=3x^3+C$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>两边对 x 积分一次，别丢任意常数。</p>`,
          solution: String.raw`<p>【思路】这是最简单的微分方程，直接积分。</p><p>【解】$y=\int 3x^2\,\mathrm{d}x=x^3+C$。一阶方程通解应含 $1$ 个任意常数。</p><p>【答案】$y=x^3+C$（第 3 项）。</p><p>【易错点】漏写 $C$（那只是特解）；把积分误算成求导得 $6x+C$；系数处理错误得 $3x^3+C$。</p>`
        },
        {
          id: "ch6s1q3",
          type: "choice",
          difficulty: 2,
          tags: ["分离变量法"],
          style: "期末",
          stem: String.raw`<p>方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y}{x}$（$x\ne 0$）的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=\dfrac{C}{x}$</p>`,
            String.raw`<p>$y=x+C$</p>`,
            String.raw`<p>$y=Cx^2$</p>`,
            String.raw`<p>$y=Cx$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>分离为 dy/y = dx/x，积分后取指数。</p>`,
          solution: String.raw`<p>【思路】可分离变量，注意对数常数化简。</p><p>【解】$\dfrac{\mathrm{d}y}{y}=\dfrac{\mathrm{d}x}{x}$，积分得 $\ln|y|=\ln|x|+C_1$，取指数得 $y=Cx$（$C\ne 0$）；又 $y=0$ 是解，对应 $C=0$，故通解 $y=Cx$。</p><p>【答案】$y=Cx$（第 4 项）。</p><p>【易错点】把 $\ln|x|+C_1$ 取指数时误写成 $y=x+C$（常数不能这样「搬」出来）；验证 $y=C/x$ 得 $y'=-C/x^2\ne y/x$，可排除。</p>`
        },
        {
          id: "ch6s1q4",
          type: "numeric",
          difficulty: 2,
          tags: ["初值问题"],
          style: "期末",
          stem: String.raw`<p>初值问题 $y'=2xy,\ y(0)=1$ 的解为 $y=y(x)$，求 $y(1)$。（取 $\mathrm{e}\approx 2.71828$，结果用小数作答）</p>`,
          answer: 2.7183,
          tolerance: 0.001,
          hint: String.raw`<p>先分离变量求通解，再用初始条件定常数。</p>`,
          solution: String.raw`<p>【思路】分离变量得通解 $y=C\mathrm{e}^{x^2}$，代入初始条件。</p><p>【解】$\dfrac{\mathrm{d}y}{y}=2x\,\mathrm{d}x\Rightarrow \ln|y|=x^2+C_1\Rightarrow y=C\mathrm{e}^{x^2}$（含 $y=0$）。由 $y(0)=1$ 得 $C=1$，故 $y=\mathrm{e}^{x^2}$，$y(1)=\mathrm{e}\approx 2.7183$。</p><p>【答案】$2.7183$。</p><p>【易错点】积分 $2x$ 得 $x^2$ 而不是 $2x^2$；忘记用初始条件定 $C$。</p>`
        },
        {
          id: "ch6s1q5",
          type: "choice",
          difficulty: 3,
          tags: ["分离变量法", "初值问题"],
          style: "期末",
          stem: String.raw`<p>初值问题 $y'=y^2,\ y(0)=1$ 的特解是（　）</p>`,
          options: [
            String.raw`<p>$y=\dfrac{1}{1+x}$</p>`,
            String.raw`<p>$y=\dfrac{1}{1-x}$</p>`,
            String.raw`<p>$y=-\dfrac{1}{1-x}$</p>`,
            String.raw`<p>$y=\mathrm{e}^x$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>分离为 dy/y² = dx，积分得 −1/y = x + C。</p>`,
          solution: String.raw`<p>【思路】分离变量积分，注意 $\int y^{-2}\,\mathrm{d}y=-y^{-1}$ 的负号。</p><p>【解】$\dfrac{\mathrm{d}y}{y^2}=\mathrm{d}x\Rightarrow -\dfrac{1}{y}=x+C\Rightarrow y=-\dfrac{1}{x+C}$。由 $y(0)=1$：$-\dfrac1C=1\Rightarrow C=-1$，故 $y=\dfrac{1}{1-x}$。验证：$y'=\dfrac{1}{(1-x)^2}=y^2$，$y(0)=1$，成立。</p><p>【答案】$y=\dfrac{1}{1-x}$（第 2 项）。</p><p>【易错点】积分负号丢失得 $y=\dfrac{1}{1+x}$，但它的导数是 $-\dfrac{1}{(1+x)^2}\ne y^2$；$y=\mathrm{e}^x$ 满足 $y'=y$ 而非 $y'=y^2$。另注意常数解 $y=0$ 不满足初始条件。</p>`
        },
        {
          id: "ch6s1q6",
          type: "choice",
          difficulty: 3,
          tags: ["齐次方程"],
          style: "期末",
          stem: String.raw`<p>方程 $y'=\dfrac{y}{x}+\tan\dfrac{y}{x}$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$\cos\dfrac{y}{x}=Cx$</p>`,
            String.raw`<p>$\sin\dfrac{y}{x}=\dfrac{C}{x}$</p>`,
            String.raw`<p>$\sin\dfrac{y}{x}=Cx$</p>`,
            String.raw`<p>$y=x\tan(Cx)$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>令 u=y/x，化简后得 cot u du = dx/x。</p>`,
          solution: String.raw`<p>【思路】右端只含 $y/x$，齐次方程，令 $u=y/x$。</p><p>【解】$u+xu'=u+\tan u\Rightarrow xu'=\tan u\Rightarrow \cot u\,\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，积分得 $\ln|\sin u|=\ln|x|+C_1$，即 $\sin u=Cx$，回代得 $\sin\dfrac{y}{x}=Cx$。</p><p>【答案】$\sin\dfrac{y}{x}=Cx$（第 3 项）。</p><p>【易错点】$\int\cot u\,\mathrm{d}u=\ln|\sin u|$ 而非 $\ln|\cos u|$；隐式通解不必强行解出 $y$。验证：对 $\sin(y/x)=Cx$ 两边求导得 $\cos\dfrac{y}{x}\cdot\dfrac{xy'-y}{x^2}=C=\dfrac{\sin(y/x)}{x}$，整理即 $y'=\dfrac{y}{x}+\tan\dfrac{y}{x}$。</p>`
        },
        {
          id: "ch6s1q7",
          type: "numeric",
          difficulty: 3,
          tags: ["齐次方程", "初值问题"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 满足 $(x+y)\,\mathrm{d}x+x\,\mathrm{d}y=0$ 且 $y(1)=0$，求 $y(2)$。（结果用小数或分数值作答）</p>`,
          answer: -0.75,
          hint: String.raw`<p>化为 y' = −1 − y/x，令 u = y/x。</p>`,
          solution: String.raw`<p>【思路】写成 $y'=-\dfrac{x+y}{x}=-1-\dfrac{y}{x}$，是齐次方程。</p><p>【解】令 $u=y/x$：$u+xu'=-1-u\Rightarrow xu'=-(1+2u)\Rightarrow \dfrac{\mathrm{d}u}{1+2u}=-\dfrac{\mathrm{d}x}{x}$，积分得 $\dfrac12\ln|1+2u|=-\ln|x|+C_1$，即 $1+2u=\dfrac{C}{x^2}$，也就是 $1+\dfrac{2y}{x}=\dfrac{C}{x^2}$。代入 $x=1,y=0$ 得 $C=1$，解出 $y=\dfrac{1}{2}\left(\dfrac1x-x\right)$。故 $y(2)=\dfrac12\left(\dfrac12-2\right)=-\dfrac34=-0.75$。</p><p>【答案】$-0.75$。</p><p>【易错点】$\int\dfrac{\mathrm{d}u}{1+2u}=\dfrac12\ln|1+2u|$，漏掉系数 $\dfrac12$；验证：$y'=-\dfrac{1}{2x^2}-\dfrac12=-1-\dfrac{y}{x}$，成立。</p>`
        },
        {
          id: "ch6s1q8",
          type: "choice",
          difficulty: 4,
          tags: ["齐次方程", "初值问题"],
          style: "考研",
          stem: String.raw`<p>初值问题 $xyy'=x^2+y^2,\ y(1)=1$（考虑 $y>0$ 的解）的解满足（　）</p>`,
          options: [
            String.raw`<p>$y^2=x^2(\ln|x|+1)$</p>`,
            String.raw`<p>$y^2=2x^2\ln|x|+1$</p>`,
            String.raw`<p>$y=x(2\ln|x|+1)$</p>`,
            String.raw`<p>$y^2=x^2(2\ln|x|+1)$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>右端化为 (x²+y²)/(xy)，令 u=y/x 后得 u du = dx/x。</p>`,
          solution: String.raw`<p>【思路】$y'=\dfrac{x^2+y^2}{xy}=\dfrac{1}{u}+u$（$u=y/x$），齐次方程。</p><p>【解】$u+xu'=u+\dfrac1u\Rightarrow xu'=\dfrac1u\Rightarrow u\,\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，积分得 $\dfrac{u^2}{2}=\ln|x|+C$，即 $y^2=2x^2(\ln|x|+C)$。代入 $y(1)=1$：$1=2C\Rightarrow C=\dfrac12$，故 $y^2=x^2(2\ln|x|+1)$。</p><p>【答案】第 4 项。</p><p>【易错点】忘记把 $u^2/2$ 的系数 $2$ 乘回去；验证：对 $y^2=x^2(2\ln x+1)$ 求导得 $2yy'=2x(2\ln x+1)+2x$，即 $xyy'=x^2(2\ln x+1)+x^2=y^2+x^2$，成立。选项 $y=x(2\ln|x|+1)$ 是「忘开平方结构」的典型错误。</p>`
        },
        {
          id: "ch6s1q9",
          type: "choice",
          difficulty: 5,
          tags: ["变量代换"],
          style: "考研",
          stem: String.raw`<p>方程 $y'=(x+y)^2$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=\cot(x+C)-x$</p>`,
            String.raw`<p>$y=\tan(x+C)-x$</p>`,
            String.raw`<p>$y=\tan(x+C)+x$</p>`,
            String.raw`<p>$y=-\tan(x+C)-x$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>它不可分离也非齐次；令 u = x+y，则 u' = 1+y'。</p>`,
          solution: String.raw`<p>【思路】右端是 $x+y$ 的函数，令 $u=x+y$ 可化为可分离变量方程。</p><p>【解】$u'=1+y'=1+u^2$，分离得 $\dfrac{\mathrm{d}u}{1+u^2}=\mathrm{d}x$，积分 $\arctan u=x+C$，即 $u=\tan(x+C)$，回代 $y=u-x=\tan(x+C)-x$。</p><p>【答案】第 2 项。</p><p>【易错点】漏掉 $u'=1+y'$ 中的 $1$；验证：$y'=\sec^2(x+C)-1=\tan^2(x+C)=(x+y)^2$，成立。形如 $y'=f(ax+by+c)$ 的方程都可用 $u=ax+by+c$ 代换。</p>`
        }
      ]
    },
    {
      id: "ch6s2",
      title: "一阶线性微分方程",
      minutes: 40,
      concept: String.raw`<p>一阶方程中应用最广、考得最多的是「线性」方程：未知函数 $y$ 及其导数 $y'$ 都只以一次幂出现，且不互相相乘。</p><div class="def"><strong>定义 6.4（一阶线性方程）</strong> 形如 $$\frac{\mathrm{d}y}{\mathrm{d}x}+P(x)y=Q(x)$$ 的方程称为一阶线性微分方程，其中 $P(x),Q(x)$ 连续。$Q(x)\equiv 0$ 时称为<strong>齐次的</strong>，否则称为<strong>非齐次的</strong>。注意「线性」是对 $y,y'$ 而言：$y'+xy=x^2$ 是线性的（$x^2$ 只是已知函数），而 $y'+y^2=x$、$yy'=x$ 都不是。</div><p><strong>第一步：解齐次方程</strong> $y'+P(x)y=0$。分离变量 $\dfrac{\mathrm{d}y}{y}=-P(x)\,\mathrm{d}x$，积分得齐次通解 $y=C\mathrm{e}^{-\int P(x)\,\mathrm{d}x}$。</p><p><strong>第二步：常数变易法</strong>。非齐次方程的解未必还是「常数乘 $\mathrm{e}^{-\int P}$」，但不妨把常数换成待定函数：设 $y=C(x)\mathrm{e}^{-\int P(x)\,\mathrm{d}x}$，代入原方程，$C'(x)\mathrm{e}^{-\int P}-C(x)P\mathrm{e}^{-\int P}+P\cdot C(x)\mathrm{e}^{-\int P}=Q$，含 $C(x)$ 的项恰好抵消，只剩 $C'(x)=Q(x)\mathrm{e}^{\int P(x)\,\mathrm{d}x}$，积分得 $C(x)=\int Q(x)\mathrm{e}^{\int P\,\mathrm{d}x}\,\mathrm{d}x+C$。于是：</p><div class="thm"><strong>定理 6.1（一阶线性方程通解公式）</strong> $$y=\mathrm{e}^{-\int P(x)\,\mathrm{d}x}\left(\int Q(x)\,\mathrm{e}^{\int P(x)\,\mathrm{d}x}\,\mathrm{d}x+C\right).$$ 结构上它等于「齐次通解 $C\mathrm{e}^{-\int P}$」加「一个非齐次特解」。公式中的 $\int P\,\mathrm{d}x$ 只取<strong>一个</strong>原函数，不再加常数（加了也会抵消）。</div><div class="tip"><strong>直觉理解（积分因子）</strong> 给方程两边同乘 $\mu(x)=\mathrm{e}^{\int P\,\mathrm{d}x}$，左端恰好凑成乘积的导数：$\mu y'+\mu P y=(\mu y)'$，方程变为 $(\mu y)'=\mu Q$，两边积分再除以 $\mu$ 即得公式。所以公式不必死背：记住「乘积分因子、凑导数、积分」三步即可现场推出。</div><div class="def"><strong>定义 6.5（伯努利方程）</strong> 形如 $y'+P(x)y=Q(x)y^n$（$n\ne 0,1$）的方程称为伯努利方程。它不是线性的，但两边除以 $y^n$ 后令 $z=y^{1-n}$，由 $z'=(1-n)y^{-n}y'$ 可化为线性方程 $$z'+(1-n)P(x)z=(1-n)Q(x).$$ 解出 $z$ 后回代 $y=z^{1/(1-n)}$。当 $n>0$ 时 $y=0$ 也是解，除以 $y^n$ 时丢掉了它，须补上。</div><div class="warn"><strong>易错警示</strong> ① 用公式前必须把 $y'$ 的系数化为 $1$：$xy'+y=\sin x$ 中 $P=1/x$ 而不是 $1$；② 公式最外层 $\mathrm{e}^{-\int P}$ 要乘到括号里<strong>每一项</strong>（包括 $C$）；③ 伯努利代换是 $z=y^{1-n}$，$n=2$ 时是 $z=y^{-1}$ 而非 $z=y^2$，且 $z'$ 带系数 $(1-n)$，符号最易错；④ 有些方程对 $y$ 不线性，但把 $x$ 看作 $y$ 的函数后是线性的（如含 $y^2$ 与 $x$ 的一次项），要会「换主角」。</div><div class="method"><strong>解题套路（一阶方程判型流程，应试关键）</strong> <ol><li>能否写成 $y'=f(x)g(y)$？能 → 分离变量；</li><li>右端是否只含 $y/x$？是 → 齐次，令 $u=y/x$；</li><li>能否整理成 $y'+P(x)y=Q(x)$？能 → 套通解公式（或积分因子）；</li><li>是否形如 $y'+Py=Qy^n$？是 → 伯努利，令 $z=y^{1-n}$；</li><li>对 $y$ 不线性时，尝试把方程整理成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}+P(y)x=Q(y)$；</li><li>以上都不行，考虑整体代换（如 $u=x+y$、$u=xy$）。</li></ol>判型顺序按「先特殊后一般」，判对类型就成功了一半。</div>`,
      examples: [
        {
          title: "例1 通解公式与初值问题",
          problem: String.raw`<p>求方程 $y'+\dfrac{1}{x}y=x^2$（$x>0$）的通解，并求满足 $y(1)=1$ 的特解。</p>`,
          solution: String.raw`<p>【分析】已是标准形，$P(x)=\dfrac1x$，$Q(x)=x^2$，直接套公式。</p><p>【解】$\int P\,\mathrm{d}x=\ln x$，积分因子 $\mathrm{e}^{\ln x}=x$。由通解公式 $$y=\frac1x\left(\int x^2\cdot x\,\mathrm{d}x+C\right)=\frac1x\left(\frac{x^4}{4}+C\right)=\frac{x^3}{4}+\frac{C}{x}.$$ 代入 $y(1)=1$：$\dfrac14+C=1\Rightarrow C=\dfrac34$，特解为 $y=\dfrac{x^3}{4}+\dfrac{3}{4x}$。</p><p>验证：$y'=\dfrac{3x^2}{4}-\dfrac{C}{x^2}$，则 $y'+\dfrac{y}{x}=\dfrac{3x^2}{4}-\dfrac{C}{x^2}+\dfrac{x^2}{4}+\dfrac{C}{x^2}=x^2$，成立。</p><p>【点评】用积分因子看更快：两边乘 $x$ 得 $(xy)'=x^3$，积分即 $xy=\dfrac{x^4}{4}+C$。含 $\dfrac{y}{x}$ 项的方程乘 $x$ 几乎总能凑成 $(xy)'$，这是高频技巧。</p>`
        },
        {
          title: "例2 伯努利方程（n=2）",
          problem: String.raw`<p>求方程 $y'-y=y^2$ 的通解。</p>`,
          solution: String.raw`<p>【分析】这是 $n=2$ 的伯努利方程，除以 $y^2$ 后令 $z=y^{-1}$ 化线性。</p><p>【解】当 $y\ne 0$ 时两边除以 $y^2$：$y^{-2}y'-y^{-1}=1$。令 $z=y^{-1}$，则 $z'=-y^{-2}y'$，代入得 $-z'-z=1$，即 $$z'+z=-1.$$ 这是一阶线性方程，$P=1,Q=-1$：$z=\mathrm{e}^{-x}\left(\int(-1)\mathrm{e}^{x}\,\mathrm{d}x+C\right)=\mathrm{e}^{-x}(-\mathrm{e}^{x}+C)=C\mathrm{e}^{-x}-1$。回代 $z=1/y$ 得 $$y=\frac{1}{C\mathrm{e}^{-x}-1}.$$ 另外 $y\equiv 0$ 代入原方程成立，是被除以 $y^2$ 丢掉的解，须补上。</p><p>验证：记 $z=C\mathrm{e}^{-x}-1$，则 $y=1/z$，$y'=-z'/z^2=C\mathrm{e}^{-x}/z^2$，于是 $y'-y=\dfrac{C\mathrm{e}^{-x}-z}{z^2}=\dfrac{1}{z^2}=y^2$，成立。</p><p>【点评】① $n=2\Rightarrow z=y^{1-2}=y^{-1}$，且 $z'=-y^{-2}y'$ 的负号是最大易错点；② 化出的线性方程右端是 $(1-n)Q=-1$，别漏系数；③ 伯努利方程 $n>0$ 时永远记得检查 $y=0$。</p>`
        }
      ],
      exercises: [
        {
          id: "ch6s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["线性方程概念"],
          style: "概念",
          stem: String.raw`<p>下列方程中是一阶线性微分方程的是（　）</p>`,
          options: [
            String.raw`<p>$y'+xy=x^2$</p>`,
            String.raw`<p>$y'+y^2=x$</p>`,
            String.raw`<p>$y'+\sin y=x$</p>`,
            String.raw`<p>$yy'=x$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>线性指 y 与 y' 都是一次幂且不互相相乘。</p>`,
          solution: String.raw`<p>【思路】对照标准形 $y'+P(x)y=Q(x)$ 逐项检查。</p><p>【解】$y'+xy=x^2$ 中 $P=x,Q=x^2$，符合标准形。其余：$y^2$ 是二次幂；$\sin y$ 不是 $y$ 的一次式；$yy'$ 是未知函数与其导数相乘，均非线性。</p><p>【答案】第 1 项。</p><p>【易错点】误以为右端出现 $x^2$ 就「非线性」——线性只对未知函数 $y$ 及其导数而言，$P,Q$ 可以是 $x$ 的任意函数。</p>`
        },
        {
          id: "ch6s2q2",
          type: "choice",
          difficulty: 2,
          tags: ["齐次线性方程"],
          style: "期末",
          stem: String.raw`<p>方程 $y'+2y=0$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C\mathrm{e}^{2x}$</p>`,
            String.raw`<p>$y=C\mathrm{e}^{-2x}$</p>`,
            String.raw`<p>$y=\mathrm{e}^{-2x}+C$</p>`,
            String.raw`<p>$y=C\mathrm{e}^{-x^2}$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>齐次线性通解为 C·e^{−∫P dx}，注意指数符号。</p>`,
          solution: String.raw`<p>【思路】$P=2$，套齐次通解 $y=C\mathrm{e}^{-\int P\,\mathrm{d}x}$。</p><p>【解】$y=C\mathrm{e}^{-2x}$。验证：$y'=-2C\mathrm{e}^{-2x}$，$y'+2y=0$。</p><p>【答案】第 2 项。</p><p>【易错点】指数符号写反得 $C\mathrm{e}^{2x}$（代入得 $y'+2y=4C\mathrm{e}^{2x}\ne 0$）；把常数加在指数外（$\mathrm{e}^{-2x}+C$ 代入得 $2C\ne 0$）。常数必须乘在指数函数上。</p>`
        },
        {
          id: "ch6s2q3",
          type: "choice",
          difficulty: 2,
          tags: ["通解公式"],
          style: "期末",
          stem: String.raw`<p>方程 $y'+y=1$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=x+C\mathrm{e}^{-x}$</p>`,
            String.raw`<p>$y=1+C\mathrm{e}^{x}$</p>`,
            String.raw`<p>$y=1+C\mathrm{e}^{-x}$</p>`,
            String.raw`<p>$y=C\mathrm{e}^{-x}$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>P=1，Q=1，套公式；也可观察常数特解 y=1。</p>`,
          solution: String.raw`<p>【思路】$P=1,Q=1$，用通解公式。</p><p>【解】$y=\mathrm{e}^{-x}\left(\int 1\cdot\mathrm{e}^{x}\,\mathrm{d}x+C\right)=\mathrm{e}^{-x}(\mathrm{e}^{x}+C)=1+C\mathrm{e}^{-x}$。</p><p>【答案】第 3 项。</p><p>【易错点】把 $\int Q\mathrm{e}^{\int P}\,\mathrm{d}x$ 误算成 $x$（那是 $Q=1$ 但忘了乘积分因子）；指数符号写反。验证：$y'=-C\mathrm{e}^{-x}$，$y'+y=1$，成立。</p>`
        },
        {
          id: "ch6s2q4",
          type: "numeric",
          difficulty: 3,
          tags: ["通解公式", "初值问题"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 满足 $y'+y=\mathrm{e}^{-x},\ y(0)=0$，求 $y(1)$。（取 $\mathrm{e}\approx 2.71828$，结果用小数作答）</p>`,
          answer: 0.3679,
          tolerance: 0.001,
          hint: String.raw`<p>积分因子 e^x，左端凑成 (y·e^x)' = 1。</p>`,
          solution: String.raw`<p>【思路】$P=1,Q=\mathrm{e}^{-x}$，注意 $Q\mathrm{e}^{\int P}=\mathrm{e}^{-x}\mathrm{e}^{x}=1$。</p><p>【解】$y=\mathrm{e}^{-x}\left(\int \mathrm{e}^{-x}\mathrm{e}^{x}\,\mathrm{d}x+C\right)=\mathrm{e}^{-x}(x+C)$。由 $y(0)=0$ 得 $C=0$，故 $y=x\mathrm{e}^{-x}$，$y(1)=\mathrm{e}^{-1}\approx 0.3679$。</p><p>【答案】$0.3679$。</p><p>【易错点】右端 $\mathrm{e}^{-x}$ 与积分因子 $\mathrm{e}^{x}$ 相乘得 $1$，积分是 $x$ 而不是 $\mathrm{e}^{-x}$ 相关式；验证：$y'=\mathrm{e}^{-x}-x\mathrm{e}^{-x}$，$y'+y=\mathrm{e}^{-x}$，成立。</p>`
        },
        {
          id: "ch6s2q5",
          type: "choice",
          difficulty: 3,
          tags: ["积分因子"],
          style: "期末",
          stem: String.raw`<p>方程 $xy'+y=\sin x$（$x\ne 0$）的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=\dfrac{\sin x+C}{x}$</p>`,
            String.raw`<p>$y=\dfrac{C+\cos x}{x}$</p>`,
            String.raw`<p>$y=C-\dfrac{\cos x}{x}$</p>`,
            String.raw`<p>$y=\dfrac{C-\cos x}{x}$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>左端恰好是 (xy)'，不必化标准形。</p>`,
          solution: String.raw`<p>【思路】观察 $xy'+y=(xy)'$，直接积分。</p><p>【解】$(xy)'=\sin x\Rightarrow xy=-\cos x+C\Rightarrow y=\dfrac{C-\cos x}{x}$。</p><p>【答案】第 4 项。</p><p>【易错点】$\int\sin x\,\mathrm{d}x=-\cos x$ 的负号；选项 $C-\dfrac{\cos x}{x}$ 与 $\dfrac{C-\cos x}{x}$ 不同——常数 $C$ 也要除以 $x$。验证：$xy=C-\cos x$ 求导即得原方程。</p>`
        },
        {
          id: "ch6s2q6",
          type: "choice",
          difficulty: 4,
          tags: ["x为y的函数"],
          style: "考研",
          stem: String.raw`<p>方程 $(y^2-6x)\dfrac{\mathrm{d}y}{\mathrm{d}x}+2y=0$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$x=\dfrac{y^2}{2}+Cy^3$</p>`,
            String.raw`<p>$x=\dfrac{y^2}{2}+C$</p>`,
            String.raw`<p>$y=\dfrac{x^2}{2}+Cx^3$</p>`,
            String.raw`<p>$x=Cy^3-\dfrac{y^2}{2}$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>对 y 不线性；倒过来把 x 看作 y 的函数。</p>`,
          solution: String.raw`<p>【思路】方程含 $y^2$，对 $y$ 非线性；取倒数整理成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}+P(y)x=Q(y)$。</p><p>【解】由原式 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{6x-y^2}{2y}=\dfrac{3}{y}x-\dfrac{y}{2}$，即 $\dfrac{\mathrm{d}x}{\mathrm{d}y}-\dfrac{3}{y}x=-\dfrac{y}{2}$。积分因子 $\mathrm{e}^{-\int 3/y\,\mathrm{d}y}=y^{-3}$：$(xy^{-3})'=-\dfrac12 y^{-2}$，积分得 $xy^{-3}=\dfrac{1}{2y}+C$，故 $x=\dfrac{y^2}{2}+Cy^3$（另 $y=0$ 也是解）。</p><p>【答案】第 1 项。</p><p>【易错点】$\int-\dfrac12 y^{-2}\,\mathrm{d}y=\dfrac{1}{2y}$ 的符号；验证：$x=\dfrac{y^2}{2}+Cy^3\Rightarrow \dfrac{\mathrm{d}x}{\mathrm{d}y}=y+3Cy^2=\dfrac{3x}{y}-\dfrac{y}{2}$，成立。</p>`
        },
        {
          id: "ch6s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["伯努利方程"],
          style: "考研",
          stem: String.raw`<p>方程 $xy'+y=xy^2$（$x\ne 0$）的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=x(C-\ln|x|)$</p>`,
            String.raw`<p>$y=\dfrac{1}{x(C+\ln|x|)}$</p>`,
            String.raw`<p>$y=\dfrac{1}{x(C-\ln|x|)}$</p>`,
            String.raw`<p>$y=\dfrac{1}{C-\ln|x|}$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>化为 y'+y/x=y²，令 z=1/y。</p>`,
          solution: String.raw`<p>【思路】标准形 $y'+\dfrac{y}{x}=y^2$，伯努利 $n=2$，令 $z=y^{-1}$。</p><p>【解】除以 $y^2$：$y^{-2}y'+\dfrac{1}{x}y^{-1}=1$，即 $-z'+\dfrac{z}{x}=1$，整理 $z'-\dfrac{z}{x}=-1$。积分因子 $\dfrac1x$：$\left(\dfrac{z}{x}\right)'=-\dfrac1x$，积分得 $\dfrac{z}{x}=-\ln|x|+C$，故 $z=x(C-\ln|x|)$，回代 $y=\dfrac{1}{x(C-\ln|x|)}$（另 $y=0$ 是解）。</p><p>【答案】第 3 项。</p><p>【易错点】$z'$ 的负号导致右端符号错（得 $C+\ln|x|$）；验证：$z=x(C-\ln x)$ 时 $z'=C-\ln x-1$，$z'-\dfrac{z}{x}=-1$，成立。</p>`
        },
        {
          id: "ch6s2q8",
          type: "numeric",
          difficulty: 3,
          tags: ["通解公式", "初值问题"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 满足 $y'+2xy=2x,\ y(0)=0$，求 $y(1)$。（取 $\mathrm{e}\approx 2.71828$，结果用小数作答）</p>`,
          answer: 0.6321,
          tolerance: 0.001,
          hint: String.raw`<p>积分因子 e^{x²}，注意 (e^{x²})' = 2x·e^{x²}。</p>`,
          solution: String.raw`<p>【思路】$P=2x,Q=2x$，积分因子 $\mathrm{e}^{x^2}$。</p><p>【解】$(y\mathrm{e}^{x^2})'=2x\mathrm{e}^{x^2}$，积分得 $y\mathrm{e}^{x^2}=\mathrm{e}^{x^2}+C$，即 $y=1+C\mathrm{e}^{-x^2}$。由 $y(0)=0$：$1+C=0\Rightarrow C=-1$，故 $y=1-\mathrm{e}^{-x^2}$，$y(1)=1-\mathrm{e}^{-1}\approx 1-0.3679=0.6321$。</p><p>【答案】$0.6321$。</p><p>【易错点】$\int 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}^{x^2}$（凑微分），不要再乘系数；验证：$y'=2x\mathrm{e}^{-x^2}$，$y'+2xy=2x\mathrm{e}^{-x^2}+2x-2x\mathrm{e}^{-x^2}=2x$，成立。</p>`
        },
        {
          id: "ch6s2q9",
          type: "choice",
          difficulty: 5,
          tags: ["解的结构"],
          style: "考研",
          stem: String.raw`<p>设 $y_1(x),y_2(x)$ 是方程 $y'+P(x)y=Q(x)$ 的两个不同特解，$C$ 为任意常数，则该方程的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C(y_1+y_2)$</p>`,
            String.raw`<p>$y=y_1+C(y_1-y_2)$</p>`,
            String.raw`<p>$y=C_1y_1+C_2y_2$（$C_1,C_2$ 任意）</p>`,
            String.raw`<p>$y=y_1+Cy_2$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>两特解之差满足齐次方程；通解 = 特解 + C·齐次非零解。</p>`,
          solution: String.raw`<p>【思路】利用线性方程解的叠加性质。</p><p>【解】$y_1,y_2$ 都满足方程，相减得 $(y_1-y_2)'+P(y_1-y_2)=0$，即 $y_1-y_2$ 是对应齐次方程的非零解，齐次通解为 $C(y_1-y_2)$。故非齐次通解为 $y=y_1+C(y_1-y_2)$：代入验证 $(y_1+C(y_1-y_2))'+P(y_1+C(y_1-y_2))=Q+C\cdot 0=Q$，且含一个任意常数。</p><p>【答案】第 2 项。</p><p>【易错点】$C_1y_1+C_2y_2$ 代入得 $(C_1+C_2)Q$，仅当 $C_1+C_2=1$ 才是解；$y_1+Cy_2$ 代入得 $(1+C)Q$，一般不成立。记住：非齐次解的线性组合要「系数和为 1」才是解，「系数和为 0」则是齐次解。</p>`
        }
      ]
    },
    {
      id: "ch6s3",
      title: "可降阶的高阶方程",
      minutes: 35,
      concept: String.raw`<p>二阶及以上的方程一般很难解，但有三种「缺项」结构可以通过代换把阶数降下来，化归为我们已会解的一阶方程或逐次积分。核心思想：<strong>缺什么，就设什么为新未知函数</strong>。</p><div class="thm"><strong>法则 6.2（类型一：$y^{(n)}=f(x)$）</strong> 右端只含 $x$，逐次积分 $n$ 次即可：每积分一次降一阶并产生一个任意常数，最终通解含 $n$ 个常数。例如 $y''=6x$：积分一次 $y'=3x^2+C_1$，再积分 $y=x^3+C_1x+C_2$。</div><div class="thm"><strong>法则 6.3（类型二：$y''=f(x,y')$，不显含 $y$）</strong> 令 $p=y'(x)$，则 $y''=p'(x)$，方程化为一阶方程 $p'=f(x,p)$。解出 $p=\varphi(x,C_1)$ 后，再积分一次 $y=\int\varphi(x,C_1)\,\mathrm{d}x+C_2$。</div><div class="thm"><strong>法则 6.4（类型三：$y''=f(y,y')$，不显含 $x$）</strong> 仍令 $p=y'$，但把 $p$ 看作 <strong>$y$ 的函数</strong>，由链式法则 $$y''=\frac{\mathrm{d}p}{\mathrm{d}x}=\frac{\mathrm{d}p}{\mathrm{d}y}\cdot\frac{\mathrm{d}y}{\mathrm{d}x}=p\frac{\mathrm{d}p}{\mathrm{d}y},$$ 方程化为 $p\dfrac{\mathrm{d}p}{\mathrm{d}y}=f(y,p)$——这是以 $y$ 为自变量的一阶方程。解出 $p=\varphi(y,C_1)$ 后，回到 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\varphi(y,C_1)$ 分离变量再积分一次。</div><div class="tip"><strong>直觉理解</strong> 类型二像「已知加速度随时间变化求位移」：先积分得速度，再积分得位移。类型三像「加速度随位置变化」（如弹簧力只依赖位置）：时间 $x$ 不直接出现，就把速度看成位置的函数，用 $a=v\dfrac{\mathrm{d}v}{\mathrm{d}y}$ 这个物理常用公式。判别口诀：<strong>缺 $y$ 设 $p(x)$，缺 $x$ 设 $p(y)$</strong>。</div><p><strong>初值问题的处理技巧</strong>：降阶过程中一旦出现可用条件就<strong>立即代入定常数</strong>，不要带着两个常数走完全程。例如类型三中解出 $p^2=\cdots+C_1$ 时，用 $y(x_0)=y_0,\ y'(x_0)=p_0$ 立刻定出 $C_1$，还能确定开方取正号还是负号（由 $p_0$ 的符号决定），大幅简化后续计算。</p><div class="warn"><strong>易错警示</strong> ① 类型三写成 $y''=\dfrac{\mathrm{d}p}{\mathrm{d}y}$（漏乘 $p$）是最常见错误，量纲上就不对；② 判错类型：$y''=f(x,y')$ 中若误用 $p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，方程里会同时出现 $x,y$ 无法分离；③ 降阶解出 $p$ 后忘记再积分一次，或第二次积分漏掉 $C_2$；④ 除以 $p$ 时丢失常数解（$p=0$ 即 $y$ 为常数），要检验；⑤ 开平方时不按初始条件定符号。</div><div class="method"><strong>解题套路</strong> <ol><li>看右端缺哪个变量：只含 $x$ → 逐次积分；缺 $y$ → 令 $p=y'$，$y''=p'$；缺 $x$ → 令 $p=y'$，$y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$；</li><li>解所得一阶方程（分离变量、线性、齐次等上一章方法）；</li><li>有初值就尽早代入定常数、定符号；</li><li>再积分一次得 $y$，补上第二个常数（或用第二个初始条件定掉）；</li><li>代回原方程验证。</li></ol></div>`,
      examples: [
        {
          title: "例1 缺 y 型：y''=1+(y')² 的初值问题",
          problem: String.raw`<p>求初值问题 $y''=1+(y')^2,\ y(0)=0,\ y'(0)=0$ 的解。</p>`,
          solution: String.raw`<p>【分析】右端只含 $y'$，不显含 $y$，属类型二，令 $p=y'(x)$。</p><p>【解】令 $p=y'$，则 $p'=1+p^2$。分离变量 $\dfrac{\mathrm{d}p}{1+p^2}=\mathrm{d}x$，积分得 $\arctan p=x+C_1$。<strong>立即代入</strong> $p(0)=y'(0)=0$：$\arctan 0=0+C_1\Rightarrow C_1=0$，故 $p=\tan x$。再积分：$y=\int\tan x\,\mathrm{d}x=-\ln|\cos x|+C_2$，代入 $y(0)=0$：$-\ln 1+C_2=0\Rightarrow C_2=0$。所求解为 $$y=-\ln\cos x\quad(x\text{ 在 }0\text{ 附近}).$$</p><p>验证：$y'=\tan x$，$y''=\sec^2 x=1+\tan^2 x=1+(y')^2$；$y(0)=0,y'(0)=0$，全部成立。</p><p>【点评】两次「解出常数就立刻代入」使计算全程不带任意常数，既快又不易错；$\int\tan x\,\mathrm{d}x=-\ln|\cos x|$ 是必背积分。</p>`
        },
        {
          title: "例2 缺 x 型：y''=2yy' 的初值问题",
          problem: String.raw`<p>求初值问题 $y''=2yy',\ y(0)=1,\ y'(0)=2$ 的解。</p>`,
          solution: String.raw`<p>【分析】右端只含 $y,y'$，不显含 $x$，属类型三，令 $p=y'$ 并视 $p$ 为 $y$ 的函数，$y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。</p><p>【解】方程化为 $p\dfrac{\mathrm{d}p}{\mathrm{d}y}=2yp$。当 $p\ne 0$ 时约去 $p$：$\dfrac{\mathrm{d}p}{\mathrm{d}y}=2y$，积分得 $p=y^2+C_1$。代入「$y=1$ 时 $p=2$」（即初始条件）：$2=1+C_1\Rightarrow C_1=1$，故 $y'=y^2+1$。分离变量 $\dfrac{\mathrm{d}y}{1+y^2}=\mathrm{d}x$，积分得 $\arctan y=x+C_2$，代入 $y(0)=1$：$\dfrac{\pi}{4}=C_2$。于是 $\arctan y=x+\dfrac{\pi}{4}$，即 $$y=\tan\left(x+\frac{\pi}{4}\right).$$</p><p>验证：$y'=\sec^2\left(x+\dfrac{\pi}{4}\right)=1+y^2$，$y''=2\sec^2\left(x+\dfrac{\pi}{4}\right)\tan\left(x+\dfrac{\pi}{4}\right)=2y'y=2yy'$；$y(0)=\tan\dfrac{\pi}{4}=1$，$y'(0)=\sec^2\dfrac{\pi}{4}=2$，全部成立。</p><p>【点评】① 类型三的初始条件要在 $(y,p)$ 平面上代入：$y=1$ 时 $p=2$；② 约去 $p$ 丢掉的 $p=0$（即 $y$ 为常数）不满足 $y'(0)=2$，本题无需补；③ 若写成 $y''=\dfrac{\mathrm{d}p}{\mathrm{d}y}$ 就漏了因子 $p$，全题皆错。</p>`
        }
      ],
      exercises: [
        {
          id: "ch6s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["通解概念"],
          style: "概念",
          stem: String.raw`<p>方程 $y'''=x$ 的通解中应含相互独立的任意常数的个数是（　）</p>`,
          options: [
            String.raw`<p>$1$</p>`,
            String.raw`<p>$2$</p>`,
            String.raw`<p>$3$</p>`,
            String.raw`<p>$4$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>n 阶方程通解含 n 个独立任意常数。</p>`,
          solution: String.raw`<p>【思路】通解中独立任意常数个数等于方程阶数。</p><p>【解】三阶方程逐次积分三次：$y''=\dfrac{x^2}{2}+C_1$，$y'=\dfrac{x^3}{6}+C_1x+C_2$，$y=\dfrac{x^4}{24}+\dfrac{C_1x^2}{2}+C_2x+C_3$，共 $3$ 个独立常数。</p><p>【答案】$3$（第 3 项）。</p><p>【易错点】以为右端简单就只需一个常数；每积分一次必产生一个新常数。</p>`
        },
        {
          id: "ch6s3q2",
          type: "numeric",
          difficulty: 2,
          tags: ["逐次积分"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 满足 $y''=6x,\ y(0)=0,\ y'(0)=1$，求 $y(1)$。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>积分两次，每次积分后立即用初始条件定常数。</p>`,
          solution: String.raw`<p>【思路】类型一，逐次积分。</p><p>【解】$y'=\int 6x\,\mathrm{d}x=3x^2+C_1$，由 $y'(0)=1$ 得 $C_1=1$；$y=\int(3x^2+1)\,\mathrm{d}x=x^3+x+C_2$，由 $y(0)=0$ 得 $C_2=0$。故 $y=x^3+x$，$y(1)=2$。</p><p>【答案】$2$。</p><p>【易错点】第二次积分把 $C_1$ 丢掉（应积成 $C_1x$）；验证：$y''=6x$，成立。</p>`
        },
        {
          id: "ch6s3q3",
          type: "choice",
          difficulty: 2,
          tags: ["逐次积分"],
          style: "期末",
          stem: String.raw`<p>方程 $y''=\mathrm{e}^{2x}$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=\dfrac{\mathrm{e}^{2x}}{4}+C_1x+C_2$</p>`,
            String.raw`<p>$y=\dfrac{\mathrm{e}^{2x}}{2}+C_1x+C_2$</p>`,
            String.raw`<p>$y=\mathrm{e}^{2x}+C_1x+C_2$</p>`,
            String.raw`<p>$y=\dfrac{\mathrm{e}^{2x}}{4}+C_1+C_2$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>积分两次，每积一次 e^{2x} 除以 2。</p>`,
          solution: String.raw`<p>【思路】逐次积分，注意指数函数积分的系数。</p><p>【解】$y'=\dfrac{\mathrm{e}^{2x}}{2}+C_1$，$y=\dfrac{\mathrm{e}^{2x}}{4}+C_1x+C_2$。</p><p>【答案】第 1 项。</p><p>【易错点】只除一次 $2$；两个常数写成 $C_1+C_2$ 可合并为一个，不满足「两个独立常数」；验证：$\left(\dfrac{\mathrm{e}^{2x}}{4}\right)''=\mathrm{e}^{2x}$，成立。</p>`
        },
        {
          id: "ch6s3q4",
          type: "choice",
          difficulty: 3,
          tags: ["缺y型降阶"],
          style: "期末",
          stem: String.raw`<p>方程 $y''=y'$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2x$</p>`,
            String.raw`<p>$y=(C_1x+C_2)\mathrm{e}^{x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{-x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>令 p=y'，得 p'=p，解出 p 后再积分一次。</p>`,
          solution: String.raw`<p>【思路】缺 $y$，令 $p=y'$，则 $p'=p$。</p><p>【解】$p=C_1\mathrm{e}^{x}$，即 $y'=C_1\mathrm{e}^{x}$，再积分得 $y=C_1\mathrm{e}^{x}+C_2$。</p><p>【答案】第 4 项。</p><p>【易错点】解出 $p$ 就停手（漏第二次积分）；把 $C_1\mathrm{e}^x$ 再积分时误用乘积结构得 $(C_1x+C_2)\mathrm{e}^x$（那是重特征根情形，本题不是）。验证：$y'=y''=C_1\mathrm{e}^x$，成立。</p>`
        },
        {
          id: "ch6s3q5",
          type: "numeric",
          difficulty: 3,
          tags: ["缺y型降阶", "初值问题"],
          style: "期末",
          stem: String.raw`<p>设 $y=y(x)$ 满足 $(1+x^2)y''=2xy',\ y(0)=1,\ y'(0)=3$，求 $y(1)$。（结果用小数或分数值作答）</p>`,
          answer: 5,
          hint: String.raw`<p>令 p=y'，分离为 dp/p = 2x/(1+x²) dx。</p>`,
          solution: String.raw`<p>【思路】缺 $y$，令 $p=y'$：$(1+x^2)p'=2xp$。</p><p>【解】$\dfrac{\mathrm{d}p}{p}=\dfrac{2x}{1+x^2}\,\mathrm{d}x$，积分得 $\ln|p|=\ln(1+x^2)+C$，即 $p=C_1(1+x^2)$。由 $y'(0)=3$ 得 $C_1=3$，故 $y'=3+3x^2$，积分 $y=3x+x^3+C_2$，由 $y(0)=1$ 得 $C_2=1$。于是 $y=x^3+3x+1$，$y(1)=5$。</p><p>【答案】$5$。</p><p>【易错点】$\int\dfrac{2x}{1+x^2}\,\mathrm{d}x=\ln(1+x^2)$ 是凑微分基本型；验证：$y''=6x$，$(1+x^2)\cdot 6x=6x+6x^3=2x(3x^2+3)=2xy'$，成立。</p>`
        },
        {
          id: "ch6s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["缺x型降阶"],
          style: "期末",
          stem: String.raw`<p>方程 $yy''+(y')^2=0$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1x+C_2$</p>`,
            String.raw`<p>$y^2=C_1x+C_2$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{C_2x}$</p>`,
            String.raw`<p>$y^2=C_1x^2+C_2$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>缺 x，令 y''=p dp/dy；或观察左端是 (yy')'。</p>`,
          solution: String.raw`<p>【思路】缺 $x$，用 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。</p><p>【解】$yp\dfrac{\mathrm{d}p}{\mathrm{d}y}+p^2=0$，约去 $p$（$p\ne 0$）：$y\dfrac{\mathrm{d}p}{\mathrm{d}y}=-p\Rightarrow \dfrac{\mathrm{d}p}{p}=-\dfrac{\mathrm{d}y}{y}\Rightarrow p=\dfrac{C_1}{y}$。于是 $y\,\mathrm{d}y=C_1\,\mathrm{d}x$，积分得 $\dfrac{y^2}{2}=C_1x+C_2$，整理（常数重命名）$y^2=C_1x+C_2$。快捷法：左端恰为 $(yy')'$，故 $yy'=C$，再积分即得。</p><p>【答案】第 2 项。</p><p>【易错点】漏乘因子 $p$ 写成 $y\dfrac{\mathrm{d}p}{\mathrm{d}y}+p=0$ 之类；验证：$y^2=C_1x+C_2$ 求导得 $2yy'=C_1$，再求导 $2(yy''+(y')^2)=0$，成立。$y$ 为常数的情形含于 $C_1=0$。</p>`
        },
        {
          id: "ch6s3q7",
          type: "numeric",
          difficulty: 4,
          tags: ["缺x型降阶", "初值问题"],
          style: "考研",
          stem: String.raw`<p>设 $y=y(x)$ 满足 $y''=2y^3,\ y(0)=1,\ y'(0)=1$，求 $y\!\left(\dfrac12\right)$。（结果用小数或分数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>令 y''=p dp/dy，积分得 p²=y⁴+C₁，用初值定 C₁ 并定开方符号。</p>`,
          solution: String.raw`<p>【思路】缺 $x$：$p\dfrac{\mathrm{d}p}{\mathrm{d}y}=2y^3$。</p><p>【解】分离 $p\,\mathrm{d}p=2y^3\,\mathrm{d}y$，积分得 $\dfrac{p^2}{2}=\dfrac{y^4}{2}+C$，即 $p^2=y^4+C_1$。代入 $y=1,p=1$：$1=1+C_1\Rightarrow C_1=0$，故 $p=\pm y^2$；由 $y'(0)=1>0$ 取正号：$y'=y^2$。分离 $\dfrac{\mathrm{d}y}{y^2}=\mathrm{d}x$，积分 $-\dfrac1y=x+C_2$，代入 $y(0)=1$ 得 $C_2=-1$，故 $y=\dfrac{1}{1-x}$，$y\!\left(\dfrac12\right)=2$。</p><p>【答案】$2$。</p><p>【易错点】开方不定符号；验证：$y'=\dfrac{1}{(1-x)^2}=y^2$，$y''=\dfrac{2}{(1-x)^3}=2y^3$，成立。</p>`
        },
        {
          id: "ch6s3q8",
          type: "choice",
          difficulty: 4,
          tags: ["缺y型降阶", "一阶线性"],
          style: "考研",
          stem: String.raw`<p>方程 $xy''=y'+x^2$（$x>0$）的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=\dfrac{x^3}{3}+C_1x+C_2$</p>`,
            String.raw`<p>$y=x^3+C_1x^2+C_2$</p>`,
            String.raw`<p>$y=\dfrac{x^3}{3}+C_1x^2+C_2$</p>`,
            String.raw`<p>$y=\dfrac{x^2}{2}+C_1x+C_2$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>令 p=y'，得线性方程 p'−p/x=x，积分因子 1/x。</p>`,
          solution: String.raw`<p>【思路】缺 $y$，令 $p=y'$：$xp'=p+x^2$，即 $p'-\dfrac{p}{x}=x$，一阶线性。</p><p>【解】积分因子 $\mathrm{e}^{-\int\mathrm{d}x/x}=\dfrac1x$：$\left(\dfrac{p}{x}\right)'=1$，积分得 $\dfrac{p}{x}=x+C_1$，即 $p=x^2+C_1x$。再积分：$y=\dfrac{x^3}{3}+\dfrac{C_1x^2}{2}+C_2$，常数重命名得 $y=\dfrac{x^3}{3}+C_1x^2+C_2$。</p><p>【答案】第 3 项。</p><p>【易错点】第二次积分时 $C_1x$ 积成 $C_1x^2/2$ 而非 $C_1x$；验证：$y'=x^2+2C_1x$，$y''=2x+2C_1$，$xy''=2x^2+2C_1x=y'+x^2$，成立。</p>`
        },
        {
          id: "ch6s3q9",
          type: "choice",
          difficulty: 5,
          tags: ["缺y型降阶", "分离变量法"],
          style: "考研",
          stem: String.raw`<p>方程 $y''=y'+(y')^2$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=-\ln|1-C_1\mathrm{e}^{x}|+C_2$</p>`,
            String.raw`<p>$y=\ln|1-C_1\mathrm{e}^{x}|+C_2$</p>`,
            String.raw`<p>$y=-\ln|1+C_1\mathrm{e}^{x}|+C_2$</p>`,
            String.raw`<p>$y=\ln|1-C_1\mathrm{e}^{x}|+C_2x$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>令 p=y'：p'=p(1+p)，拆项 1/p − 1/(1+p) 后积分。</p>`,
          solution: String.raw`<p>【思路】缺 $y$，令 $p=y'$：$p'=p+p^2=p(1+p)$，可分离变量。</p><p>【解】$\dfrac{\mathrm{d}p}{p(1+p)}=\mathrm{d}x$，拆项 $\left(\dfrac1p-\dfrac{1}{1+p}\right)\mathrm{d}p=\mathrm{d}x$，积分得 $\ln\left|\dfrac{p}{1+p}\right|=x+c$，即 $\dfrac{p}{1+p}=C_1\mathrm{e}^{x}$，解出 $p=\dfrac{C_1\mathrm{e}^{x}}{1-C_1\mathrm{e}^{x}}$。再积分（凑微分，分子恰为分母导数的相反数）：$y=-\ln|1-C_1\mathrm{e}^{x}|+C_2$。</p><p>【答案】第 1 项。</p><p>【易错点】拆项符号；验证：记 $w=C_1\mathrm{e}^x$，则 $y'=\dfrac{w}{1-w}$，$y''=\dfrac{w}{(1-w)^2}$，而 $y'+(y')^2=\dfrac{w}{1-w}+\dfrac{w^2}{(1-w)^2}=\dfrac{w}{(1-w)^2}$，成立。约去 $p(1+p)$ 丢掉的 $p=0$（$y=C$）含于 $C_1=0$；$p=-1$ 即 $y=-x+C$ 也是解，需单独补充。</p>`
        }
      ]
    },
    {
      id: "ch6s4",
      title: "二阶常系数线性微分方程",
      minutes: 45,
      concept: String.raw`<p>弹簧振子的位移满足「加速度与位移成正比且反向」，即 $y''+\omega^2 y=0$；RLC 电路的电荷方程也是同一形状。这类「$y,y',y''$ 都只以一次幂出现、系数为常数」的方程有完整的公式化解法，是期末与考研的必考计算题。</p><div class="def"><strong>定义 6.6（二阶常系数线性微分方程）</strong> 形如 $$y''+py'+qy=f(x)$$（$p,q$ 为常数）的方程称为二阶常系数线性微分方程。$f(x)\equiv 0$ 时称为<strong>齐次的</strong>，否则称为<strong>非齐次的</strong>，$f(x)$ 叫自由项。「线性」指 $y,y',y''$ 均为一次且不互相相乘。</div><div class="thm"><strong>定理 6.2（解的结构）</strong> 设 $Y=C_1y_1+C_2y_2$ 是对应齐次方程 $y''+py'+qy=0$ 的通解（$y_1,y_2$ 线性无关，即两者之比不为常数），$y^*$ 是非齐次方程的任意一个特解，则 $$y=Y+y^*$$ 是非齐次方程的通解。理由：代入左端得 $0+f(x)=f(x)$，且含两个独立常数。推论：非齐次方程任意两个解之差是齐次方程的解。</div><div class="thm"><strong>定理 6.3（叠加原理）</strong> 若 $y_1^*$ 是 $y''+py'+qy=f_1(x)$ 的解，$y_2^*$ 是 $y''+py'+qy=f_2(x)$ 的解，则 $y_1^*+y_2^*$ 是 $y''+py'+qy=f_1(x)+f_2(x)$ 的解。自由项是几项之和时，可逐项求特解再相加。</div><p><strong>齐次通解：特征方程法。</strong>指数函数求导后仍是自身的倍数，故试 $y=\mathrm{e}^{rx}$，代入齐次方程得 $(r^2+pr+q)\mathrm{e}^{rx}=0$，只需 $r^2+pr+q=0$。</p><div class="thm"><strong>法则 6.5（特征方程法）</strong> 称 $r^2+pr+q=0$ 为<strong>特征方程</strong>（把 $y''$ 换 $r^2$、$y'$ 换 $r$、$y$ 换 $1$）。按根的情形写齐次通解：$$\begin{cases}\text{相异实根 }r_1\ne r_2: & y=C_1\mathrm{e}^{r_1x}+C_2\mathrm{e}^{r_2x},\\ \text{二重实根 }r: & y=(C_1+C_2x)\mathrm{e}^{rx},\\ \text{共轭复根 }\alpha\pm\beta\mathrm{i}: & y=\mathrm{e}^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x).\end{cases}$$ 重根时第二个解取 $x\mathrm{e}^{rx}$（可用降阶法验证）；复根情形由欧拉公式 $\mathrm{e}^{\mathrm{i}\theta}=\cos\theta+\mathrm{i}\sin\theta$ 取实部、虚部得到。</div><div class="tip"><strong>直觉理解</strong> 特征根决定运动的「性格」：负实根对应指数衰减（过阻尼）；复根 $\alpha\pm\beta\mathrm{i}$ 对应振幅按 $\mathrm{e}^{\alpha x}$ 变化、角频率为 $\beta$ 的振动（$\alpha<0$ 衰减振动，$\alpha=0$ 简谐振动）。例如 $y''+4y=0$ 的特征根为 $\pm 2\mathrm{i}$，通解 $y=C_1\cos 2x+C_2\sin 2x$，正是角频率为 $2$ 的简谐振动。</div><p><strong>非齐次特解：待定系数法。</strong>当自由项是「指数×多项式」或「指数×三角函数」时，特解与自由项同形，只需待定系数。</p><div class="thm"><strong>法则 6.6（待定系数法）</strong> ① 若 $f(x)=\mathrm{e}^{\lambda x}P_m(x)$（$P_m$ 为 $m$ 次多项式），设 $$y^*=x^k\mathrm{e}^{\lambda x}Q_m(x),$$ 其中 $Q_m$ 是同次的一般多项式，$k$ 为 $\lambda$ 作为特征根的重数：不是根取 $0$，单根取 $1$，二重根取 $2$。② 若 $f(x)=\mathrm{e}^{\lambda x}\bigl(P_l(x)\cos\omega x+Q_n(x)\sin\omega x\bigr)$，设 $$y^*=x^k\mathrm{e}^{\lambda x}\bigl(R_m(x)\cos\omega x+S_m(x)\sin\omega x\bigr),$$ 其中 $m=\max(l,n)$，$R_m,S_m$ 是两个独立的 $m$ 次一般多项式；$\lambda\pm\omega\mathrm{i}$ 不是特征根取 $k=0$，是特征根取 $k=1$。纯多项式自由项对应 $\lambda=0$，纯三角自由项也对应 $\lambda=0$。</div><div class="warn"><strong>易错警示</strong> ① 共振（$\lambda$ 或 $\lambda\pm\omega\mathrm{i}$ 是特征根）时忘乘 $x^k$，代入后系数方程矛盾无解；② 乘 $x^k$ 是升幂修正，不是把多项式次数提高；③ 自由项只含 $\cos$ 也必须同时设 $\cos$ 与 $\sin$ 两项（求导会互相转化）；④ 二重根共振要乘 $x^2$，别只乘一个 $x$；⑤ 写出特解后忘加齐次通解，或代入初值条件时漏掉特解及其导数的贡献。</div><p><strong>欧拉方程简介</strong>：形如 $x^2y''+pxy'+qy=f(x)$ 的变系数方程，令 $x=\mathrm{e}^{t}$（即 $t=\ln x$，$x>0$），利用 $xy'=\dfrac{\mathrm{d}y}{\mathrm{d}t}$、$x^2y''=\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}-\dfrac{\mathrm{d}y}{\mathrm{d}t}$，可化为常系数方程 $\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}+(p-1)\dfrac{\mathrm{d}y}{\mathrm{d}t}+qy=f(\mathrm{e}^{t})$，再用本节方法求解，最后回代 $t=\ln x$。</p><div class="method"><strong>解题套路</strong> <ol><li>写特征方程 $r^2+pr+q=0$，求根，按三种情形写出齐次通解 $Y$；</li><li>分析自由项类型，找出 $\lambda$（或 $\lambda\pm\omega\mathrm{i}$），对照特征根定 $k$；</li><li>设出含待定系数的 $y^*$，求导代入原方程，比较系数解出待定常数；</li><li>写 $y=Y+y^*$；有初值条件则代入 $y(x_0),y'(x_0)$ 定出 $C_1,C_2$；</li><li>代回原方程验证。</li></ol></div>`,
      examples: [
        {
          title: "例1 共轭复根情形的初值问题",
          problem: String.raw`<p>求初值问题 $y''-2y'+5y=0,\ y(0)=1,\ y'(0)=3$ 的解，并验证。</p>`,
          solution: String.raw`<p>【分析】二阶常系数齐次方程，先求特征根；判别式 $4-20<0$，属共轭复根情形。</p><p>【解】特征方程 $r^2-2r+5=0$，解得 $r=\dfrac{2\pm\sqrt{4-20}}{2}=1\pm 2\mathrm{i}$，即 $\alpha=1,\beta=2$，通解为 $$y=\mathrm{e}^{x}(C_1\cos 2x+C_2\sin 2x).$$ 代入 $y(0)=1$：$C_1=1$。求导（乘积法则）：$$y'=\mathrm{e}^{x}(C_1\cos 2x+C_2\sin 2x)+\mathrm{e}^{x}(-2C_1\sin 2x+2C_2\cos 2x),$$ 代入 $y'(0)=3$：$C_1+2C_2=3$，得 $C_2=1$。故所求特解为 $y=\mathrm{e}^{x}(\cos 2x+\sin 2x)$。</p><p>验证：$y'=\mathrm{e}^{x}(3\cos 2x-\sin 2x)$，$y''=\mathrm{e}^{x}(\cos 2x-7\sin 2x)$，代入左端 $\mathrm{e}^{x}[(1-6+5)\cos 2x+(-7+2+5)\sin 2x]=0$，且 $y(0)=1,\ y'(0)=3$，全部满足。</p><p>【点评】复根情形每次求导都保留 $\mathrm{e}^{\alpha x}$ 因子并用乘积法则；用 $y'(0)$ 定常数时，$\mathrm{e}^x$ 求导贡献的 $C_1$ 项切勿漏掉。初始条件一律在完整通解上代入，最稳妥。</p>`
        },
        {
          title: "例2 待定系数法求特解（二重根共振，k=2）",
          problem: String.raw`<p>求方程 $y''-2y'+y=\mathrm{e}^{x}$ 的通解。</p>`,
          solution: String.raw`<p>【分析】自由项 $\mathrm{e}^{x}$ 的 $\lambda=1$ 恰为二重特征根，是共振最强的情形，应取 $k=2$。</p><p>【解】特征方程 $r^2-2r+1=(r-1)^2=0$，二重根 $r=1$，齐次通解 $Y=(C_1+C_2x)\mathrm{e}^{x}$。</p><p>因 $\lambda=1$ 是二重特征根，取 $k=2$，设 $y^*=Ax^2\mathrm{e}^{x}$。求导：$$y^{*\prime}=A(x^2+2x)\mathrm{e}^{x},\qquad y^{*\prime\prime}=A(x^2+4x+2)\mathrm{e}^{x}.$$ 代入原方程：$$A\mathrm{e}^{x}\bigl[(x^2+4x+2)-2(x^2+2x)+x^2\bigr]=2A\mathrm{e}^{x}=\mathrm{e}^{x},$$ $x^2$ 项与 $x$ 项系数全部抵消，只剩 $2A=1$，得 $A=\dfrac12$。故通解为 $$y=(C_1+C_2x)\mathrm{e}^{x}+\frac{x^2}{2}\mathrm{e}^{x}.$$</p><p>验证：特解部分代入左端恰得 $2A\mathrm{e}^{x}=\mathrm{e}^{x}$，齐次部分代入为 $0$，成立。</p><p>【点评】对照：若右端改为 $\mathrm{e}^{2x}$，则 $\lambda=2$ 不是特征根，$k=0$，设 $y^*=A\mathrm{e}^{2x}$，代入得 $(4-4+1)A=1$，$A=1$。共振规则只改 $x^k$ 因子、不改多项式次数；$k$ 数的是特征根的重数，二重根必须乘 $x^2$，只乘 $x$ 会仍然矛盾。</p>`
        }
      ],
      exercises: [
        {
          id: "ch6s4q1",
          type: "choice",
          difficulty: 1,
          tags: ["特征方程法"],
          style: "概念",
          stem: String.raw`<p>方程 $y''-3y'+2y=0$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{2x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{-2x}$</p>`,
            String.raw`<p>$y=(C_1+C_2x)\mathrm{e}^{x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{3x}+C_2\mathrm{e}^{2x}$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>特征方程 r²−3r+2=0，因式分解求根。</p>`,
          solution: String.raw`<p>【思路】写特征方程求根，按根的情形套通解公式。</p><p>【解】特征方程 $r^2-3r+2=0$，即 $(r-1)(r-2)=0$，相异实根 $r_1=1,\ r_2=2$，故通解 $y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{2x}$。</p><p>【答案】第 1 项。</p><p>【易错点】把根符号取反得 $-1,-2$；误判为重根；把方程系数 $3,2$ 直接当成根。验证：$\mathrm{e}^{x}$ 代入特征式 $1-3+2=0$，$\mathrm{e}^{2x}$ 代入 $4-6+2=0$，均成立。</p>`
        },
        {
          id: "ch6s4q2",
          type: "choice",
          difficulty: 2,
          tags: ["特征方程法"],
          style: "期末",
          stem: String.raw`<p>方程 $y''+4y=0$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1\cos 4x+C_2\sin 4x$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{2x}+C_2\mathrm{e}^{-2x}$</p>`,
            String.raw`<p>$y=C_1\cos 2x+C_2\sin 2x$</p>`,
            String.raw`<p>$y=\mathrm{e}^{x}(C_1\cos 2x+C_2\sin 2x)$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>r²+4=0 的根是 ±2i，实部 α=0，虚部 β=2。</p>`,
          solution: String.raw`<p>【思路】特征方程无实根，用共轭复根公式。</p><p>【解】特征方程 $r^2+4=0$，$r=\pm 2\mathrm{i}$，即 $\alpha=0,\ \beta=2$，通解 $y=\mathrm{e}^{0\cdot x}(C_1\cos 2x+C_2\sin 2x)=C_1\cos 2x+C_2\sin 2x$。</p><p>【答案】第 3 项。</p><p>【易错点】把频率误写成 $4$（应为根的虚部 $2$）；把 $r^2=-4$ 误解成 $\pm 2$；凭空多出 $\mathrm{e}^{x}$ 因子（实部为 $0$）。验证：$(\cos 2x)''=-4\cos 2x$，加 $4\cos 2x$ 为 $0$；$\sin 2x$ 同理，成立。</p>`
        },
        {
          id: "ch6s4q3",
          type: "choice",
          difficulty: 2,
          tags: ["特征方程法"],
          style: "期末",
          stem: String.raw`<p>方程 $y''-6y'+9y=0$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1\mathrm{e}^{3x}+C_2\mathrm{e}^{-3x}$</p>`,
            String.raw`<p>$y=(C_1+C_2x)\mathrm{e}^{3x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{6x}+C_2\mathrm{e}^{9x}$</p>`,
            String.raw`<p>$y=(C_1+C_2x)\mathrm{e}^{-3x}$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>r²−6r+9=(r−3)²，重根要补一个 x·e^{rx}。</p>`,
          solution: String.raw`<p>【思路】判别式为零，二重实根情形。</p><p>【解】特征方程 $r^2-6r+9=(r-3)^2=0$，二重根 $r=3$，通解 $y=(C_1+C_2x)\mathrm{e}^{3x}$。</p><p>【答案】第 2 项。</p><p>【易错点】重根只写 $C_1\mathrm{e}^{3x}+C_2\mathrm{e}^{3x}$（两常数可合并，只剩一个独立常数，不是通解）；符号取反；把系数 $6,9$ 当根。验证 $x\mathrm{e}^{3x}$：$y'=(1+3x)\mathrm{e}^{3x}$，$y''=(6+9x)\mathrm{e}^{3x}$，代入 $(6+9x)-6(1+3x)+9x=0$，成立。</p>`
        },
        {
          id: "ch6s4q4",
          type: "numeric",
          difficulty: 3,
          tags: ["待定系数法", "共振情形"],
          style: "期末",
          stem: String.raw`<p>方程 $y''-4y=\mathrm{e}^{2x}$ 有形如 $y^*=Ax\mathrm{e}^{2x}$ 的特解，求常数 $A$。（结果用小数或分数值作答）</p>`,
          answer: 0.25,
          hint: String.raw`<p>λ=2 是单特征根，故乘 x；代入后比较 e^{2x} 的系数。</p>`,
          solution: String.raw`<p>【思路】特征根 $r=\pm 2$，$\lambda=2$ 是单根，$k=1$，题设形式正确。</p><p>【解】$y^{*\prime}=A(1+2x)\mathrm{e}^{2x}$，$y^{*\prime\prime}=A(4+4x)\mathrm{e}^{2x}$。代入原方程：$$A(4+4x)\mathrm{e}^{2x}-4Ax\mathrm{e}^{2x}=4A\mathrm{e}^{2x}=\mathrm{e}^{2x},$$ 得 $A=\dfrac14=0.25$。</p><p>【答案】$0.25$。</p><p>【易错点】乘积求导漏项；若不乘 $x$ 直接设 $A\mathrm{e}^{2x}$，代入得 $0=\mathrm{e}^{2x}$，矛盾——这正是共振现象。验证：$4A=1$ 成立。</p>`
        },
        {
          id: "ch6s4q5",
          type: "choice",
          difficulty: 3,
          tags: ["待定系数法", "共振情形"],
          style: "期末",
          stem: String.raw`<p>用待定系数法求方程 $y''+y=\cos x$ 的特解时，应设（　）</p>`,
          options: [
            String.raw`<p>$y^*=A\cos x+B\sin x$</p>`,
            String.raw`<p>$y^*=Ax\cos x$</p>`,
            String.raw`<p>$y^*=x(A\cos x+B\sin x)$</p>`,
            String.raw`<p>$y^*=x^2(A\cos x+B\sin x)$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>特征根 ±i 与自由项对应的 λ±iω=±i 重合，k=1。</p>`,
          solution: String.raw`<p>【思路】先判断是否共振，再定特解形式。</p><p>【解】特征方程 $r^2+1=0$，$r=\pm\mathrm{i}$。自由项 $\cos x$ 对应 $\lambda=0,\ \omega=1$，$\lambda\pm\omega\mathrm{i}=\pm\mathrm{i}$ 恰是特征根（单根），故 $k=1$，且必须同时含 $\cos,\sin$ 两项：$y^*=x(A\cos x+B\sin x)$。实际求解：代入得 $y^{*\prime\prime}+y^*=-2A\sin x+2B\cos x=\cos x$，故 $A=0,\ B=\dfrac12$，特解 $y^*=\dfrac{x}{2}\sin x$。</p><p>【答案】第 3 项。</p><p>【易错点】忘乘 $x$（选项 1 的形式代入左端恒为 $0$，矛盾）；只设 $\cos$ 漏 $\sin$；二阶方程的复根至多是单根，$k$ 不会到 $2$。验证：$\left(\dfrac{x\sin x}{2}\right)''=\dfrac{2\cos x-x\sin x}{2}$，加 $\dfrac{x\sin x}{2}$ 恰为 $\cos x$，成立。</p>`
        },
        {
          id: "ch6s4q6",
          type: "numeric",
          difficulty: 3,
          tags: ["待定系数法"],
          style: "期末",
          stem: String.raw`<p>方程 $y''-3y'+2y=2x$ 有形如 $y^*=ax+b$ 的特解，求 $a+b$ 的值。（结果用小数或分数值作答）</p>`,
          answer: 2.5,
          hint: String.raw`<p>λ=0 不是特征根（根为 1,2），直接设一次多项式代入比较系数。</p>`,
          solution: String.raw`<p>【思路】多项式自由项对应 $\lambda=0$；特征根为 $1,2$，$0$ 不是根，$k=0$。</p><p>【解】$y^{*\prime}=a,\ y^{*\prime\prime}=0$，代入原方程：$$-3a+2(ax+b)=2x,\quad\text{即}\quad 2ax+(2b-3a)=2x.$$ 比较系数：$2a=2\Rightarrow a=1$；$2b-3a=0\Rightarrow b=\dfrac32$。故 $a+b=1+\dfrac32=\dfrac52=2.5$。</p><p>【答案】$2.5$。</p><p>【易错点】常数项方程漏掉 $-3a$；由 $2b=3a$ 误算 $b=3$。验证：$y^*=x+\dfrac32$ 代入左端 $0-3+2x+3=2x$，成立。</p>`
        },
        {
          id: "ch6s4q7",
          type: "choice",
          difficulty: 4,
          tags: ["待定系数法", "共振情形"],
          style: "考研",
          stem: String.raw`<p>方程 $y''-y=\mathrm{e}^{x}$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{-x}+\dfrac{x}{2}\mathrm{e}^{x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{-x}+\dfrac{1}{2}\mathrm{e}^{x}$</p>`,
            String.raw`<p>$y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{-x}+x\mathrm{e}^{x}$</p>`,
            String.raw`<p>$y=(C_1+C_2x)\mathrm{e}^{x}+\dfrac{x}{2}\mathrm{e}^{x}$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>特征根 ±1，λ=1 是单根，特解应设 Axe^x。</p>`,
          solution: String.raw`<p>【思路】先求齐次通解，再用待定系数法求特解，注意共振。</p><p>【解】特征方程 $r^2-1=0$，$r=\pm 1$，齐次通解 $C_1\mathrm{e}^{x}+C_2\mathrm{e}^{-x}$。$\lambda=1$ 是单特征根，$k=1$，设 $y^*=Ax\mathrm{e}^{x}$：$y^{*\prime}=A(1+x)\mathrm{e}^{x}$，$y^{*\prime\prime}=A(2+x)\mathrm{e}^{x}$，代入得 $2A\mathrm{e}^{x}=\mathrm{e}^{x}$，$A=\dfrac12$。故通解 $y=C_1\mathrm{e}^{x}+C_2\mathrm{e}^{-x}+\dfrac{x}{2}\mathrm{e}^{x}$。</p><p>【答案】第 1 项。</p><p>【易错点】忘乘 $x$：$\dfrac12\mathrm{e}^{x}$ 可并入齐次部分，代入左端为 $0$；系数误算 $A=1$；把 $\pm 1$ 误当重根写成 $(C_1+C_2x)\mathrm{e}^{x}$。验证特解：$y^{*\prime\prime}-y^*=\dfrac{2+x-x}{2}\mathrm{e}^{x}=\mathrm{e}^{x}$，成立。</p>`
        },
        {
          id: "ch6s4q8",
          type: "choice",
          difficulty: 5,
          tags: ["叠加原理", "共振情形"],
          style: "考研",
          stem: String.raw`<p>方程 $y''+y=x+\sin x$ 的通解是（　）</p>`,
          options: [
            String.raw`<p>$y=C_1\cos x+C_2\sin x+x+\dfrac{x}{2}\cos x$</p>`,
            String.raw`<p>$y=C_1\cos x+C_2\sin x+1-\dfrac{x}{2}\cos x$</p>`,
            String.raw`<p>$y=C_1\cos x+C_2\sin x+x-\dfrac{x}{2}\sin x$</p>`,
            String.raw`<p>$y=C_1\cos x+C_2\sin x+x-\dfrac{x}{2}\cos x$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>拆成 f₁=x 与 f₂=sin x 分别求特解；sin x 共振需乘 x。</p>`,
          solution: String.raw`<p>【思路】自由项为两项之和，用叠加原理逐项求特解。</p><p>【解】特征根 $r=\pm\mathrm{i}$，齐次通解 $C_1\cos x+C_2\sin x$。① $f_1=x$：$\lambda=0$ 不是特征根，设 $y_1^*=ax+b$，代入得 $ax+b=x$，故 $a=1,\ b=0$，$y_1^*=x$。② $f_2=\sin x$：$\lambda\pm\omega\mathrm{i}=\pm\mathrm{i}$ 是特征根，$k=1$，设 $y_2^*=x(A\cos x+B\sin x)$，代入得 $-2A\sin x+2B\cos x=\sin x$，故 $A=-\dfrac12,\ B=0$，$y_2^*=-\dfrac{x}{2}\cos x$。由叠加原理，通解为 $$y=C_1\cos x+C_2\sin x+x-\frac{x}{2}\cos x.$$</p><p>【答案】第 4 项。</p><p>【易错点】共振项符号：由 $-2A=1$ 得 $A=-\dfrac12$，正负号易错；只设 $\cos$ 漏 $\sin$ 导致无法配平；多项式特解误设成常数。验证：$x$ 代入左端得 $x$；$-\dfrac{x}{2}\cos x$ 的二阶导为 $\dfrac{2\sin x+x\cos x}{2}$，加自身得 $\sin x$，两项合计 $x+\sin x$，成立。</p>`
        }
      ]
    } ]
});
