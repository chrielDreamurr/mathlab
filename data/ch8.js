window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch8",
  order: 8,
  title: "二重积分",
  intro: String.raw`<p>定积分解决的是「一元函数在区间上的累积」，而二重积分把累积推广到平面区域上：曲顶柱体的体积、平面薄片的质量都由它刻画。本章先建立二重积分的概念与性质（特别是对称性），再掌握直角坐标与极坐标两套计算工具。它是期末与考研的必考内容，也是后续曲线曲面积分、三重积分的基础。</p>`,
  sections: [ {
      id: "ch8s1",
      title: "二重积分的概念与性质",
      minutes: 35,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 平顶柱体的体积 = 底面积 × 高。若顶是曲面 $z=f(x,y)$（设 $f\ge 0$），高处处不同，怎么办？沿用定积分的老办法：<strong>分割、近似、求和、取极限</strong>。把底面区域 $D$ 切成许多小块，每块面积记 $\Delta\sigma_i$，块很小时顶上高度近似不变，任取一点 $(\xi_i,\eta_i)$，小块柱体体积约为 $f(\xi_i,\eta_i)\Delta\sigma_i$。加起来再让切块无限细，就得到曲顶柱体的体积。</div>
<div class="def"><strong>定义 8.1（二重积分）</strong> 设 $f(x,y)$ 在有界闭区域 $D$ 上有界。把 $D$ 任意分成 $n$ 个小块 $\Delta\sigma_i$（既表示小块也表示其面积），在每块上任取 $(\xi_i,\eta_i)$，作和式 $\sum_{i=1}^{n} f(\xi_i,\eta_i)\Delta\sigma_i$。记 $\lambda$ 为各小块直径的最大值，若极限 $\lim_{\lambda\to 0}\sum_{i=1}^{n} f(\xi_i,\eta_i)\Delta\sigma_i$ 存在且与分法、取点无关，则称 $f$ 在 $D$ 上<strong>可积</strong>，此极限称为 $f$ 在 $D$ 上的二重积分，记作 $\iint_D f(x,y)\,\mathrm{d}\sigma$。</div>
<p><strong>条件剖析：</strong>「有界闭区域 + 连续」是可积的充分条件（分片连续也可积）；极限过程是 $\lambda\to 0$（块的最大直径趋于零），不是 $n\to\infty$——块数多但个别块不缩小，近似仍可能失真。面积元在直角坐标下 $\mathrm{d}\sigma=\mathrm{d}x\,\mathrm{d}y$。</p>
<p><strong>几何意义：</strong>$f\ge 0$ 时积分是曲顶柱体体积；$f$ 有正有负时是「$xOy$ 面上方体积减下方体积」的代数和。特别地 $\iint_D 1\,\mathrm{d}\sigma = D$ 的面积。例如 $D:\ x^2+y^2\le 1$ 时 $\iint_D 5\,\mathrm{d}\sigma = 5\pi$。</p>
<div class="thm"><strong>定理 8.2（基本性质）</strong> 设下列积分均存在，$D$ 的面积为 $S$：<br>
① <strong>线性</strong>：$\iint_D [\alpha f+\beta g]\,\mathrm{d}\sigma = \alpha\iint_D f\,\mathrm{d}\sigma + \beta\iint_D g\,\mathrm{d}\sigma$；<br>
② <strong>区域可加</strong>：$D=D_1\cup D_2$ 且两块无公共内点，则 $\iint_D = \iint_{D_1}+\iint_{D_2}$；<br>
③ <strong>保号性</strong>：$D$ 上 $f\ge 0$ 则积分 $\ge 0$；若 $f\ge 0$ 连续且积分为 $0$，则 $f\equiv 0$。推论：$\left|\iint_D f\,\mathrm{d}\sigma\right|\le \iint_D |f|\,\mathrm{d}\sigma$；<br>
④ <strong>估值不等式</strong>：$m\le f\le M$ 于 $D$，则 $mS\le \iint_D f\,\mathrm{d}\sigma\le MS$；<br>
⑤ <strong>中值定理</strong>：$f$ 在有界闭区域 $D$ 上连续，则存在 $(\xi,\eta)\in D$ 使 $\iint_D f\,\mathrm{d}\sigma = f(\xi,\eta)\,S$。</div>
<div class="thm"><strong>定理 8.3（对称性，做题第一反应）</strong><br>
① <strong>奇零偶倍</strong>：若 $D$ 关于 $y$ 轴对称，$f$ 关于 $x$ 为奇函数（$f(-x,y)=-f(x,y)$），则积分为 $0$；为偶函数则等于右半区域积分的 $2$ 倍。关于 $x$ 轴对称时看 $f$ 关于 $y$ 的奇偶性，同理。<br>
② <strong>轮换对称</strong>：若 $D$ 关于直线 $y=x$ 对称（交换 $x,y$ 后区域不变，如圆域、$|x|+|y|\le 1$），则 $\iint_D f(x,y)\,\mathrm{d}\sigma=\iint_D f(y,x)\,\mathrm{d}\sigma$。特别地 $\iint_D x^2\,\mathrm{d}\sigma=\iint_D y^2\,\mathrm{d}\sigma=\frac{1}{2}\iint_D (x^2+y^2)\,\mathrm{d}\sigma$。</div>
<div class="warn"><strong>易错警示</strong> ① 用对称性必须<strong>区域对称与被积函数奇偶性同时成立</strong>：$D$ 是上半圆时关于 $y$ 轴对称，但关于 $x$ 轴不对称，不能对 $y$ 的奇函数用「奇零」。② $x^3y$ 关于 $x$ 是奇函数、关于 $y$ 也是奇函数，只要区域关于其中一条轴对称即可判零。③ 轮换对称要求区域本身对换不变，矩形 $0\le x\le 1,\ 0\le y\le 2$ 就不能轮换。④ 估值与中值定理都要求先确认 $f$ 连续、$D$ 有界闭。</div>
<div class="method"><strong>解题套路</strong> <ol><li>看区域：是否关于坐标轴、$y=x$ 对称？画草图。</li><li>拆被积函数：奇函数部分直接判零，偶函数部分化半域乘 $2$。</li><li>剩余部分：常数用面积，$x^2+y^2$ 型联想圆域，能用几何意义（半球、锥体）就直接写体积。</li><li>比较大小题：在同一区域上逐点比较被积函数，再用保号性。</li></ol></div>`,
      examples: [
        { title: "例1 用几何意义求积分",
          problem: String.raw`<p>计算 $\iint_D \sqrt{4-x^2-y^2}\,\mathrm{d}\sigma$，其中 $D:\ x^2+y^2\le 4$。</p>`,
          solution: String.raw`<p>【分析】被积函数 $z=\sqrt{4-x^2-y^2}\ge 0$ 即 $x^2+y^2+z^2=4\ (z\ge 0)$，是半径 $2$ 的上半球面；积分区域恰为它在 $xOy$ 面上的投影圆盘，故积分就是上半球体的体积。</p><p>【解】由几何意义，$\iint_D \sqrt{4-x^2-y^2}\,\mathrm{d}\sigma = \frac{1}{2}\cdot\frac{4}{3}\pi\cdot 2^3 = \frac{16\pi}{3}$。</p><p>【点评】认出「半球、圆锥、平顶」三类曲面可秒杀选择填空。若用极坐标验证：$\int_0^{2\pi}\!\mathrm{d}\theta\int_0^2 \sqrt{4-r^2}\,r\,\mathrm{d}r = 2\pi\cdot\frac{8}{3}=\frac{16\pi}{3}$，一致。注意半径是 $2$ 不是 $4$，球体积公式中是 $R^3$。</p>` },
        { title: "例2 奇零偶倍与轮换对称联用",
          problem: String.raw`<p>计算 $I=\iint_D (x^2+xy+y^2)\,\mathrm{d}\sigma$，其中 $D:\ |x|+|y|\le 1$。</p>`,
          solution: String.raw`<p>【分析】$D$ 是以 $(\pm 1,0),(0,\pm 1)$ 为顶点的正方形（菱形），关于两坐标轴及 $y=x$ 都对称，先用对称性化简再算。</p><p>【解】① $xy$ 关于 $x$ 为奇函数且 $D$ 关于 $y$ 轴对称，故 $\iint_D xy\,\mathrm{d}\sigma=0$。② 由轮换对称 $\iint_D x^2\,\mathrm{d}\sigma=\iint_D y^2\,\mathrm{d}\sigma$，故 $I=2\iint_D x^2\,\mathrm{d}\sigma$。③ $x^2$ 关于 $x,y$ 均为偶函数，用两次「偶倍」化到第一象限部分 $D_1:\ x\ge 0,\ y\ge 0,\ x+y\le 1$：$\iint_D x^2\,\mathrm{d}\sigma = 4\int_0^1\!\mathrm{d}x\int_0^{1-x} x^2\,\mathrm{d}y = 4\int_0^1 x^2(1-x)\,\mathrm{d}x = 4\left(\frac{1}{3}-\frac{1}{4}\right)=\frac{1}{3}$。所以 $I=\frac{2}{3}$。</p><p>【点评】得分点：先判奇零、再轮换合并、最后偶倍缩域，计算量降到原来的四分之一。易错：把 $xy$ 当偶函数，或对非对称区域滥用轮换。</p>` }
      ],
      exercises: [
        { id: "ch8s1q1", type: "choice", difficulty: 1, tags: ["二重积分定义"], style: "概念",
          stem: String.raw`<p>设 $f(x,y)$ 在有界闭区域 $D$ 上连续，则关于二重积分 $\iint_D f(x,y)\,\mathrm{d}\sigma$ 的黎曼和极限，下列说法正确的是（　）</p>`,
          options: [String.raw`<p>极限值依赖于对 $D$ 的分法</p>`, String.raw`<p>极限值依赖于每小块上点 $(\xi_i,\eta_i)$ 的取法</p>`, String.raw`<p>极限存在，且与分法及取点方式都无关</p>`, String.raw`<p>仅当 $f(x,y)\ge 0$ 时极限才存在</p>`],
          answer: 2,
          hint: String.raw`<p>回忆可积的定义：极限「存在且与分法、取点无关」。</p>`,
          solution: String.raw`<p>【思路】连续函数在有界闭区域上必可积。【解】由可积定义，极限存在且与分割方式、取点方式均无关，选 C。$f$ 可取负值，积分只是代数和，D 错。【答案】C【易错点】把「$\lambda\to 0$」误写成「$n\to\infty$」；以为被积函数必须非负。</p>` },
        { id: "ch8s1q2", type: "numeric", difficulty: 1, tags: ["几何意义"], style: "期末",
          stem: String.raw`<p>设 $D:\ 0\le x\le 2,\ 0\le y\le 3$，计算 $\iint_D 4\,\mathrm{d}\sigma$。（结果用数值作答）</p>`,
          answer: 24,
          hint: String.raw`<p>常数的二重积分 = 常数 × 区域面积。</p>`,
          solution: String.raw`<p>【思路】$\iint_D c\,\mathrm{d}\sigma = c\cdot S_D$。【解】$D$ 是 $2\times 3$ 的矩形，面积 $S=6$，故积分 $=4\times 6=24$。【答案】24【易错点】把面积算成周长或漏乘常数。</p>` },
        { id: "ch8s1q3", type: "choice", difficulty: 2, tags: ["几何意义"], style: "期末",
          stem: String.raw`<p>设 $D:\ x^2+y^2\le 9$，则 $\iint_D \sqrt{9-x^2-y^2}\,\mathrm{d}\sigma = $（　）</p>`,
          options: [String.raw`<p>$9\pi$</p>`, String.raw`<p>$18\pi$</p>`, String.raw`<p>$36\pi$</p>`, String.raw`<p>$12\pi$</p>`],
          answer: 1,
          hint: String.raw`<p>被积函数是上半球面，半径是多少？</p>`,
          solution: String.raw`<p>【思路】$z=\sqrt{9-x^2-y^2}$ 是半径 $R=3$ 的上半球面，积分 = 上半球体积。【解】$V=\frac{1}{2}\cdot\frac{4}{3}\pi R^3=\frac{2}{3}\pi\cdot 27=18\pi$，选 B。【答案】B【易错点】误取 $R=9$ 得 $486\pi$ 一类结果；或忘记「半个球」直接套整球体积得 $36\pi$（选项 C 即此错误）。</p>` },
        { id: "ch8s1q4", type: "choice", difficulty: 2, tags: ["对称性"], style: "期末",
          stem: String.raw`<p>设 $D:\ x^2+y^2\le 1$，则 $\iint_D (x^3+y^5+2)\,\mathrm{d}\sigma = $（　）</p>`,
          options: [String.raw`<p>$\pi$</p>`, String.raw`<p>$0$</p>`, String.raw`<p>$4\pi$</p>`, String.raw`<p>$2\pi$</p>`],
          answer: 3,
          hint: String.raw`<p>圆域关于两轴都对称，奇次幂项会怎样？</p>`,
          solution: String.raw`<p>【思路】奇零偶倍。【解】$D$ 关于 $y$ 轴对称，$x^3$ 关于 $x$ 为奇函数，积分为 $0$；$D$ 关于 $x$ 轴对称，$y^5$ 关于 $y$ 为奇函数，积分为 $0$。剩下 $\iint_D 2\,\mathrm{d}\sigma = 2\cdot\pi\cdot 1^2 = 2\pi$，选 D。【答案】D【易错点】看到奇函数就把整个积分判零，漏掉常数项 $2$。</p>` },
        { id: "ch8s1q5", type: "choice", difficulty: 3, tags: ["保号性", "估值不等式"], style: "概念",
          stem: String.raw`<p>设 $D:\ x^2+y^2\le 1$，$I_1=\iint_D (x^2+y^2)\,\mathrm{d}\sigma$，$I_2=\iint_D (x^2+y^2)^2\,\mathrm{d}\sigma$，$I_3=\iint_D \sqrt{x^2+y^2}\,\mathrm{d}\sigma$，则（　）</p>`,
          options: [String.raw`<p>$I_1\le I_2\le I_3$</p>`, String.raw`<p>$I_3\le I_1\le I_2$</p>`, String.raw`<p>$I_2\le I_1\le I_3$</p>`, String.raw`<p>$I_2\le I_3\le I_1$</p>`],
          answer: 2,
          hint: String.raw`<p>令 $t=x^2+y^2\in[0,1]$，比较 $t^2,\ t,\ \sqrt{t}$ 的大小。</p>`,
          solution: String.raw`<p>【思路】同区域比大小，逐点比较被积函数再用保号性。【解】在 $D$ 上 $0\le t=x^2+y^2\le 1$，故 $t^2\le t\le \sqrt{t}$，即 $(x^2+y^2)^2\le x^2+y^2\le \sqrt{x^2+y^2}$。由保号性 $I_2\le I_1\le I_3$，选 C。【答案】C【易错点】把「$0$ 到 $1$ 之间幂次越高值越小」记反；或误以为开方后变小。</p>` },
        { id: "ch8s1q6", type: "numeric", difficulty: 3, tags: ["对称性"], style: "期末",
          stem: String.raw`<p>设 $D:\ -1\le x\le 1,\ 0\le y\le 2$，计算 $\iint_D (x^3 y + 3x^2 y)\,\mathrm{d}\sigma$。（结果用数值作答）</p>`,
          answer: 4,
          hint: String.raw`<p>$D$ 只关于 $y$ 轴对称：先判 $x^3y$，再算偶部。</p>`,
          solution: String.raw`<p>【思路】$D$ 关于 $y$ 轴对称但关于 $x$ 轴不对称，只能对 $x$ 用奇偶性。【解】$x^3y$ 关于 $x$ 为奇函数，积分为 $0$。$3x^2y$ 关于 $x$ 为偶函数，$\iint_D 3x^2y\,\mathrm{d}\sigma = 3\left(\int_{-1}^{1} x^2\,\mathrm{d}x\right)\left(\int_0^2 y\,\mathrm{d}y\right) = 3\cdot\frac{2}{3}\cdot 2 = 4$。【答案】4【易错点】误以为 $D$ 关于 $x$ 轴对称而把 $3x^2y$ 也判零；矩形区域上变量可分离时直接拆成两个定积分之积。</p>` },
        { id: "ch8s1q7", type: "choice", difficulty: 4, tags: ["保号性"], style: "考研",
          stem: String.raw`<p>设 $f(x,y)$ 在有界闭区域 $D$ 上连续，且 $f(x,y)\ge 0$，$\iint_D f(x,y)\,\mathrm{d}\sigma = 0$，则（　）</p>`,
          options: [String.raw`<p>$f$ 可以在有限个点处取正值</p>`, String.raw`<p>$f$ 在 $D$ 上恒等于零</p>`, String.raw`<p>只能断定 $f$ 在 $D$ 的内部恒为零，边界上未必</p>`, String.raw`<p>条件不足，无法断定 $f$ 是否恒为零</p>`],
          answer: 1,
          hint: String.raw`<p>反证：若某点 $f>0$，连续性会带来什么？</p>`,
          solution: String.raw`<p>【思路】连续 + 非负 + 积分为零 $\Rightarrow$ 恒为零，这是保号性的加强形式。【解】若存在 $P_0\in D$ 使 $f(P_0)>0$，由连续性，$P_0$ 的某邻域与 $D$ 的交（面积 $S_0>0$）上 $f>\frac{f(P_0)}{2}$，于是积分 $\ge \frac{f(P_0)}{2}S_0>0$，矛盾。故 $f\equiv 0$（含边界），选 B。【答案】B【易错点】漏掉「连续」条件：仅在个别点取正值的非连续函数确实可以积分为零，选项 A 正是把连续条件丢掉后的情形。</p>` },
        { id: "ch8s1q8", type: "numeric", difficulty: 5, tags: ["轮换对称", "对称性"], style: "考研",
          stem: String.raw`<p>设 $D:\ x^2+y^2\le 1$，$I=\iint_D (x^2+2y^2+3xy)\,\mathrm{d}\sigma$。已知 $I=k\pi$，求 $k$。（结果用小数作答）</p>`,
          answer: 0.75,
          hint: String.raw`<p>奇零去掉 $3xy$；轮换把 $x^2+2y^2$ 换成 $\frac{3}{2}(x^2+y^2)$，再用极坐标（见第 3 节）。</p>`,
          solution: String.raw`<p>【思路】对称性化简 + 圆域上 $\iint_D (x^2+y^2)\,\mathrm{d}\sigma=\frac{\pi}{2}$。【解】$3xy$ 关于 $x$ 为奇函数且 $D$ 关于 $y$ 轴对称，积分为 $0$。由轮换对称 $\iint_D x^2=\iint_D y^2=\frac{1}{2}\iint_D (x^2+y^2)$，故 $I=\frac{3}{2}\iint_D (x^2+y^2)\,\mathrm{d}\sigma$。用极坐标：$\iint_D (x^2+y^2)\,\mathrm{d}\sigma=\int_0^{2\pi}\!\mathrm{d}\theta\int_0^1 r^2\cdot r\,\mathrm{d}r = 2\pi\cdot\frac{1}{4}=\frac{\pi}{2}$。所以 $I=\frac{3}{2}\cdot\frac{\pi}{2}=\frac{3\pi}{4}$，$k=0.75$。【答案】0.75【易错点】轮换时系数配错：$x^2+2y^2$ 应对称化为 $\frac{1+2}{2}(x^2+y^2)$，而不是 $x^2+y^2$；极坐标漏乘 $r$。</p>` }
      ]
    },
    {
      id: "ch8s2",
      title: "直角坐标计算",
      minutes: 40,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 曲顶柱体体积可以「先切片再累加」：固定 $x$，沿 $y$ 方向切一片，片的截面积是 $\int f(x,y)\,\mathrm{d}y$；再把所有片沿 $x$ 加起来。这就是<strong>化二重积分为两次定积分（累次积分）</strong>的思想，与「先算一层楼再算整栋楼」无异。</div>
<div class="def"><strong>定义 8.4（X 型与 Y 型区域）</strong> <strong>X 型</strong>：$D=\{(x,y)\mid a\le x\le b,\ \varphi_1(x)\le y\le \varphi_2(x)\}$，即穿过 $D$ 内部且平行于 $y$ 轴的直线与边界至多交两点；<strong>Y 型</strong>：$D=\{(x,y)\mid c\le y\le d,\ \psi_1(y)\le x\le \psi_2(y)\}$，把 $x,y$ 角色互换。许多区域（圆、三角形）既是 X 型又是 Y 型。</div>
<div class="thm"><strong>定理 8.5（直角坐标化累次积分）</strong> 若 $f(x,y)$ 在 $D$ 上连续，则：$D$ 为 X 型时 $\iint_D f\,\mathrm{d}\sigma=\int_a^b\!\mathrm{d}x\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,\mathrm{d}y$；$D$ 为 Y 型时 $\iint_D f\,\mathrm{d}\sigma=\int_c^d\!\mathrm{d}y\int_{\psi_1(y)}^{\psi_2(y)} f(x,y)\,\mathrm{d}x$。若 $D$ 既非 X 型也非 Y 型，用平行于坐标轴的直线把它分成若干块，逐块积分再相加（区域可加性）。</div>
<p><strong>穿线法定限（核心操作）：</strong>先投影定外层——把 $D$ 压到 $x$ 轴得 $[a,b]$；再穿线定内层——在 $(a,b)$ 内任取 $x$ 作竖直线，<strong>先碰到的边界是下限 $\varphi_1(x)$，后离开的是上限 $\varphi_2(x)$</strong>。口诀：「后积先定限，限内画条线，先交写下限，后交写上限」。内层对 $y$ 积分时把 $x$ 当常数。</p>
<p><strong>积分次序的选择：</strong>一看区域——哪种穿线不用分块就选哪种；二看被积函数——若 $f$ 对某变量的原函数不是初等函数（如 $\mathrm{e}^{x^2}$、$\frac{\sin x}{x}$、$\mathrm{e}^{-y^2}$ 对相应变量），必须让它留在<strong>外层</strong>。例如 $\int_0^1\!\mathrm{d}y\int_y^1 \mathrm{e}^{x^2}\,\mathrm{d}x$ 内层积不出，交换次序后内层对 $y$ 积出因子 $x$，恰好凑微分。</p>
<div class="method"><strong>解题套路（交换积分次序，必考）</strong> <ol><li>由原累次积分的上下限<strong>还原区域 $D$ 的不等式组</strong>（外层给范围，内层给曲线）。</li><li>画出 $D$ 的草图，标出边界曲线与交点。</li><li>按新次序重新穿线：先投影定新外层常数限，再穿线定新内层函数限。</li><li>若一条线穿过的边界函数分段变化，必须<strong>分块</strong>写成几个累次积分之和。</li></ol></div>
<div class="warn"><strong>易错警示</strong> ① 外层积分限必须是<strong>常数</strong>，内层限只能含外层变量；写出 $\int_0^x\!\mathrm{d}x\cdots$ 是原则性错误。② 交换次序绝不是把 $\mathrm{d}x\,\mathrm{d}y$ 与上下限机械对调，必须经过「还原区域—画图—重新定限」。③ 含 $|x-y|$、$\max$、分段函数的积分，先按 $y=x$ 等分界线把 $D$ 分块，在各块上去掉绝对值。④ 上下限大小别颠倒：下限是「先交」，上限是「后交」。</div>`,
      examples: [
        { title: "例1 穿线法定限计算",
          problem: String.raw`<p>计算 $\iint_D xy\,\mathrm{d}\sigma$，其中 $D$ 由抛物线 $y=x^2$ 与直线 $y=x$ 围成。</p>`,
          solution: String.raw`<p>【分析】先求交点：$x^2=x$ 得 $x=0,1$，交点 $(0,0),(1,1)$。在 $0<x<1$ 内 $x^2<x$，故 $D$ 是 X 型：$0\le x\le 1,\ x^2\le y\le x$。</p><p>【解】$\iint_D xy\,\mathrm{d}\sigma=\int_0^1\!\mathrm{d}x\int_{x^2}^{x} xy\,\mathrm{d}y=\int_0^1 x\cdot\frac{y^2}{2}\Big|_{x^2}^{x}\,\mathrm{d}x=\frac{1}{2}\int_0^1 (x^3-x^5)\,\mathrm{d}x=\frac{1}{2}\left(\frac{1}{4}-\frac{1}{6}\right)=\frac{1}{24}$。</p><p>【点评】得分点：交点定外层限、穿线定内层限、内层积分时 $x$ 视为常数。若选 Y 型：$0\le y\le 1,\ y\le x\le \sqrt{y}$，结果相同但出现根号，计算略繁——次序选择要兼顾被积函数。</p>` },
        { title: "例2 交换积分次序求「积不出」的积分",
          problem: String.raw`<p>计算 $I=\int_0^1\!\mathrm{d}y\int_y^1 \mathrm{e}^{x^2}\,\mathrm{d}x$。</p>`,
          solution: String.raw`<p>【分析】$\mathrm{e}^{x^2}$ 对 $x$ 的原函数不是初等函数，内层积不出，必须交换次序，让 $x$ 到外层。</p><p>【解】① 还原区域：$0\le y\le 1,\ y\le x\le 1$，即直线 $y=x$、$x=1$、$y=0$ 围成的三角形。② 改为 X 型穿线：$0\le x\le 1,\ 0\le y\le x$。③ $I=\int_0^1\!\mathrm{d}x\int_0^x \mathrm{e}^{x^2}\,\mathrm{d}y=\int_0^1 x\,\mathrm{e}^{x^2}\,\mathrm{d}x=\frac{1}{2}\mathrm{e}^{x^2}\Big|_0^1=\frac{\mathrm{e}-1}{2}$。</p><p>【点评】「内层积不出 → 换序」是考研与期末的固定考点。换序后内层对 $y$ 积分产生因子 $x$，正好与 $\mathrm{e}^{x^2}$ 凑微分 $\mathrm{d}(x^2)=2x\,\mathrm{d}x$，这不是巧合而是命题规律。易错：不画图直接对调上下限。</p>` }
      ],
      exercises: [
        { id: "ch8s2q1", type: "choice", difficulty: 1, tags: ["累次积分定限"], style: "概念",
          stem: String.raw`<p>把二重积分化为 X 型区域上的累次积分 $\int_a^b\!\mathrm{d}x\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,\mathrm{d}y$ 时，积分限应满足（　）</p>`,
          options: [String.raw`<p>内外层积分限都是常数</p>`, String.raw`<p>内层限是 $x$ 的函数，外层限是常数</p>`, String.raw`<p>内层限是 $y$ 的函数，外层限是常数</p>`, String.raw`<p>内层限是常数，外层限是 $x$ 的函数</p>`],
          answer: 1,
          hint: String.raw`<p>「后积先定限」：后积分的变量范围必须先确定成常数。</p>`,
          solution: String.raw`<p>【思路】X 型区域定义：$a\le x\le b,\ \varphi_1(x)\le y\le \varphi_2(x)$。【解】外层对 $x$ 的限 $a,b$ 是常数，内层对 $y$ 的限是 $x$ 的函数，选 B。【答案】B【易错点】内层限含 $y$ 自身或外层限含变量，都会导致积分无法计算或结果仍是函数。</p>` },
        { id: "ch8s2q2", type: "numeric", difficulty: 2, tags: ["累次积分计算"], style: "期末",
          stem: String.raw`<p>设 $D:\ 0\le x\le 1,\ 0\le y\le 2$，计算 $\iint_D (x+y)\,\mathrm{d}\sigma$。（结果用数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>矩形区域直接化累次积分，内层把 $x$ 当常数。</p>`,
          solution: String.raw`<p>【思路】矩形既是 X 型又是 Y 型。【解】$\int_0^1\!\mathrm{d}x\int_0^2 (x+y)\,\mathrm{d}y=\int_0^1 \left[xy+\frac{y^2}{2}\right]_0^2\mathrm{d}x=\int_0^1 (2x+2)\,\mathrm{d}x=1+2=3$。【答案】3【易错点】内层积分时把 $x$ 也当变量积掉；或漏掉 $x$ 项只算 $\frac{y^2}{2}$。</p>` },
        { id: "ch8s2q3", type: "choice", difficulty: 2, tags: ["累次积分定限"], style: "期末",
          stem: String.raw`<p>设 $D$ 由直线 $y=x$、$x=1$ 及 $y=0$ 围成，则 $\iint_D y\,\mathrm{d}\sigma = $（　）</p>`,
          options: [String.raw`<p>$\frac{1}{3}$</p>`, String.raw`<p>$\frac{1}{2}$</p>`, String.raw`<p>$\frac{1}{6}$</p>`, String.raw`<p>$\frac{1}{12}$</p>`],
          answer: 2,
          hint: String.raw`<p>X 型：$0\le x\le 1,\ 0\le y\le x$。</p>`,
          solution: String.raw`<p>【思路】穿线定限后逐层积分。【解】$\int_0^1\!\mathrm{d}x\int_0^x y\,\mathrm{d}y=\int_0^1 \frac{x^2}{2}\,\mathrm{d}x=\frac{1}{6}$，选 C。【答案】C【易错点】把内层上限写成 $1$（得 $\frac{1}{2}$，选项 B 即此错误）；三角形区域务必用穿线法确认上限是 $y=x$。</p>` },
        { id: "ch8s2q4", type: "numeric", difficulty: 3, tags: ["交换积分次序"], style: "期末",
          stem: String.raw`<p>计算 $I=\int_0^1\!\mathrm{d}y\int_y^1 \frac{\sin x}{x}\,\mathrm{d}x$。（结果用小数作答，保留四位小数）</p>`,
          answer: 0.4597, tolerance: 0.001,
          hint: String.raw`<p>$\frac{\sin x}{x}$ 对 $x$ 积不出，交换次序后会出什么因子？</p>`,
          solution: String.raw`<p>【思路】换序让 $x$ 到外层。【解】区域 $0\le y\le 1,\ y\le x\le 1$ 即 $0\le y\le x\le 1$。换序：$I=\int_0^1\!\mathrm{d}x\int_0^x \frac{\sin x}{x}\,\mathrm{d}y=\int_0^1 \frac{\sin x}{x}\cdot x\,\mathrm{d}x=\int_0^1 \sin x\,\mathrm{d}x=1-\cos 1\approx 1-0.5403=0.4597$。【答案】0.4597【易错点】换序后内层限写成 $0\le y\le 1$；$\cos 1$ 是弧度制，约 $0.5403$ 不是 $\cos 1^\circ$。</p>` },
        { id: "ch8s2q5", type: "choice", difficulty: 3, tags: ["交换积分次序"], style: "期末",
          stem: String.raw`<p>交换积分次序：$I=\int_0^1\!\mathrm{d}x\int_{x^2}^{x} f(x,y)\,\mathrm{d}y = $（　）</p>`,
          options: [String.raw`<p>$\int_0^1\!\mathrm{d}y\int_{y^2}^{y} f(x,y)\,\mathrm{d}x$</p>`, String.raw`<p>$\int_0^1\!\mathrm{d}y\int_{\sqrt{y}}^{y} f(x,y)\,\mathrm{d}x$</p>`, String.raw`<p>$\int_0^1\!\mathrm{d}y\int_{0}^{y} f(x,y)\,\mathrm{d}x$</p>`, String.raw`<p>$\int_0^1\!\mathrm{d}y\int_{y}^{\sqrt{y}} f(x,y)\,\mathrm{d}x$</p>`],
          answer: 3,
          hint: String.raw`<p>还原区域 $x^2\le y\le x,\ 0\le x\le 1$，对 $y$ 固定后解出 $x$ 的范围。</p>`,
          solution: String.raw`<p>【思路】还原—画图—重新穿线。【解】区域由 $y=x^2$ 与 $y=x$ 围成（$0\le x\le 1$）。固定 $y\in[0,1]$：由 $y\le x$ 得 $x\ge y$；由 $y\ge x^2$ 得 $x\le \sqrt{y}$。故 $I=\int_0^1\!\mathrm{d}y\int_y^{\sqrt{y}} f(x,y)\,\mathrm{d}x$，选 D。【答案】D【易错点】选项 B 上下限颠倒（在 $0<y<1$ 时 $\sqrt{y}>y$）；选项 A 是机械对调符号的典型错误。</p>` },
        { id: "ch8s2q6", type: "numeric", difficulty: 3, tags: ["分块积分"], style: "期末",
          stem: String.raw`<p>设 $D:\ 0\le x\le 1,\ 0\le y\le 1$，计算 $\iint_D |x-y|\,\mathrm{d}\sigma$。（结果用小数作答，保留四位小数）</p>`,
          answer: 0.3333, tolerance: 0.001,
          hint: String.raw`<p>用直线 $y=x$ 把正方形分成两块，利用对称性只算一块。</p>`,
          solution: String.raw`<p>【思路】绝对值函数以 $y=x$ 为界分块。【解】$D$ 关于 $y=x$ 对称且 $|x-y|$ 轮换不变，故 $I=2\iint_{D_1}(x-y)\,\mathrm{d}\sigma$，其中 $D_1:\ 0\le y\le x\le 1$。$\iint_{D_1}(x-y)\,\mathrm{d}\sigma=\int_0^1\!\mathrm{d}x\int_0^x (x-y)\,\mathrm{d}y=\int_0^1 \frac{x^2}{2}\,\mathrm{d}x=\frac{1}{6}$。所以 $I=\frac{1}{3}\approx 0.3333$。【答案】0.3333【易错点】不分块直接积 $x-y$ 得 $0$；或分块后忘记乘 $2$ 得 $\frac{1}{6}$。</p>` },
        { id: "ch8s2q7", type: "choice", difficulty: 4, tags: ["累次积分计算", "累次积分定限"], style: "考研",
          stem: String.raw`<p>设 $D$ 由 $y=x^2$ 与 $y=x$ 围成，则 $\iint_D (x+y)\,\mathrm{d}\sigma = $（　）</p>`,
          options: [String.raw`<p>$\frac{3}{20}$</p>`, String.raw`<p>$\frac{1}{24}$</p>`, String.raw`<p>$\frac{3}{10}$</p>`, String.raw`<p>$\frac{1}{20}$</p>`],
          answer: 0,
          hint: String.raw`<p>X 型：$0\le x\le 1,\ x^2\le y\le x$，内层先对 $y$ 积。</p>`,
          solution: String.raw`<p>【思路】交点 $(0,0),(1,1)$，X 型定限。【解】$\int_0^1\!\mathrm{d}x\int_{x^2}^{x}(x+y)\,\mathrm{d}y=\int_0^1\left[xy+\frac{y^2}{2}\right]_{x^2}^{x}\mathrm{d}x=\int_0^1\left(\frac{3}{2}x^2-x^3-\frac{1}{2}x^4\right)\mathrm{d}x=\frac{1}{2}-\frac{1}{4}-\frac{1}{10}=\frac{3}{20}$，选 A。【答案】A【易错点】代入上下限时漏项：$\left[xy+\frac{y^2}{2}\right]_{x^2}^{x}=(x^2+\frac{x^2}{2})-(x^3+\frac{x^4}{2})$；选项 B 的 $\frac{1}{24}$ 是 $\iint_D xy$ 的值，审题要清。</p>` },
        { id: "ch8s2q8", type: "numeric", difficulty: 5, tags: ["交换积分次序"], style: "考研",
          stem: String.raw`<p>计算 $I=\int_0^1\!\mathrm{d}x\int_x^{\sqrt{x}} \frac{\sin y}{y}\,\mathrm{d}y$。（结果用小数作答，保留四位小数）</p>`,
          answer: 0.1585, tolerance: 0.001,
          hint: String.raw`<p>还原区域 $x\le y\le \sqrt{x}$，对固定 $y$ 解出 $y^2\le x\le y$。</p>`,
          solution: String.raw`<p>【思路】$\frac{\sin y}{y}$ 对 $y$ 积不出，换序。【解】区域：$0\le x\le 1,\ x\le y\le \sqrt{x}$。固定 $y\in[0,1]$，由 $x\le y$ 与 $x\ge y^2$ 得 $y^2\le x\le y$。$I=\int_0^1\!\mathrm{d}y\int_{y^2}^{y}\frac{\sin y}{y}\,\mathrm{d}x=\int_0^1 \frac{\sin y}{y}(y-y^2)\,\mathrm{d}y=\int_0^1 (1-y)\sin y\,\mathrm{d}y$。分部积分：$\int_0^1 y\sin y\,\mathrm{d}y=[-y\cos y+\sin y]_0^1=\sin 1-\cos 1$，故 $I=(1-\cos 1)-(\sin 1-\cos 1)=1-\sin 1\approx 1-0.8415=0.1585$。【答案】0.1585【易错点】由 $y\le \sqrt{x}$ 解出的是 $x\ge y^2$（两边平方），方向别弄反；分部积分符号错误会多出 $\cos 1$ 项。</p>` }
      ]
    },
    {
      id: "ch8s3",
      title: "极坐标计算",
      minutes: 40,
      concept: String.raw`<div class="tip"><strong>直觉理解</strong> 直角坐标用「小矩形」切区域，面积元是 $\mathrm{d}x\,\mathrm{d}y$；极坐标用「小扇形」切区域：径向宽度 $\mathrm{d}r$，角向宽度 $\mathrm{d}\theta$，而半径 $r$ 处的弧长是 $r\,\mathrm{d}\theta$，所以小扇形面积 $\approx r\,\mathrm{d}r\,\mathrm{d}\theta$。<strong>多出来的因子 $r$ 是极坐标的灵魂</strong>——离原点越远，同样的 $\mathrm{d}r\,\mathrm{d}\theta$ 对应的实际面积越大。</div>
<div class="def"><strong>定义 8.4（极坐标变换）</strong> 令 $x=r\cos\theta,\ y=r\sin\theta$（$r\ge 0$），则
$$\iint_D f(x,y)\,\mathrm{d}\sigma = \iint_{D'} f(r\cos\theta,\,r\sin\theta)\;r\,\mathrm{d}r\,\mathrm{d}\theta,$$
其中 $D'$ 是 $D$ 在极坐标下的表示。面积元 $\mathrm{d}\sigma = r\,\mathrm{d}r\,\mathrm{d}\theta$。</div>
<div class="thm"><strong>定理 8.5（适用情形）</strong> 遇到下列信号优先考虑极坐标：① 区域是圆、扇形、圆环或其一部分（$x^2+y^2\le a^2$、$x^2+y^2\le 2ax$ 等）；② 被积函数含 $x^2+y^2$、$\sqrt{x^2+y^2}$、$\dfrac{y}{x}$ 等「只依赖 $r$ 或只依赖 $\theta$」的结构。两者占其一即可尝试，占其二几乎必用。</div>
<p><strong>常见边界的极坐标化身：</strong>$x^2+y^2=a^2 \Rightarrow r=a$；$x^2+y^2=2ax \Rightarrow r=2a\cos\theta$（圆心 $(a,0)$ 过原点的圆）；$x^2+y^2=2ay \Rightarrow r=2a\sin\theta$；直线 $y=x \Rightarrow \theta=\dfrac{\pi}{4}$；$y$ 轴正半轴 $\Rightarrow \theta=\dfrac{\pi}{2}$。</p>
<div class="method"><strong>解题套路（定限四步）</strong> <ol><li><strong>画图</strong>：把区域 $D$ 画出来，标出边界曲线。</li><li><strong>定 $\theta$</strong>：从原点出发的射线扫过整个区域，扫过的角度范围就是 $\theta$ 的上下限。</li><li><strong>定 $r$</strong>：固定 $\theta$，射线穿入区域处为 $r$ 下限、穿出处为上限（穿线法）。原点在区域内部时下限通常是 $0$；圆环域下限是内圆半径。</li><li><strong>写累次积分</strong>：$\displaystyle\int_{\alpha}^{\beta}\!\mathrm{d}\theta\int_{r_1(\theta)}^{r_2(\theta)} f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r$，<strong>别漏因子 $r$</strong>。</li></ol></div>
<div class="warn"><strong>易错警示</strong> ① 漏乘 $r$ 是极坐标第一大错，检查积分式里有没有「$r\,\mathrm{d}r$」。② $\theta$ 范围必须与区域实际位置一致：第一象限的圆域是 $[0,\frac{\pi}{2}]$，不是 $[0,2\pi]$。③ 圆 $r=2a\cos\theta$ 本身要求 $\cos\theta\ge 0$，整个圆对应 $\theta\in[-\frac{\pi}{2},\frac{\pi}{2}]$；若只取第一象限部分则是 $[0,\frac{\pi}{2}]$。④ 被积函数里的 $x^2+y^2$ 换成 $r^2$ 后，还要再乘面积元的 $r$，合计往往是 $r^3$。⑤ 极坐标下同样可以先用对称性（奇零偶倍）化简再定限。</div>
<p><strong>与直角坐标的选择：</strong>区域是矩形、被积函数是多项式时直角坐标更直接；圆域配 $x^2+y^2$ 型函数时极坐标是「降维打击」。考试中大题常考「直角坐标积分交换次序后仍积不出 → 转极坐标」的组合拳，例如 $\displaystyle\int_0^1\!\mathrm{d}x\int_0^{\sqrt{1-x^2}} e^{-(x^2+y^2)}\,\mathrm{d}y$。</p>`,
      examples: [
        { title: "例1 圆域上的 x²+y² 型积分",
          problem: String.raw`<p>计算 $\displaystyle\iint_D (x^2+y^2)\,\mathrm{d}\sigma$，其中 $D:\ x^2+y^2\le 4$。</p>`,
          solution: String.raw`<p>【分析】圆域 + 被积函数只含 $x^2+y^2$，两个极坐标信号齐全。</p><p>【解】令 $x=r\cos\theta,\ y=r\sin\theta$，则 $x^2+y^2=r^2$，$D':\ 0\le\theta\le 2\pi,\ 0\le r\le 2$。
$$I=\int_0^{2\pi}\!\mathrm{d}\theta\int_0^2 r^2\cdot r\,\mathrm{d}r = 2\pi\left[\frac{r^4}{4}\right]_0^2 = 2\pi\cdot 4 = 8\pi.$$</p><p>【点评】关键两处：$x^2+y^2=r^2$ 与面积元的 $r$ 相乘得 $r^3$。若漏乘 $r$ 会算成 $2\pi\cdot\frac{8}{3}=\frac{16\pi}{3}$，这是最常见的错误答案。直角坐标下本题要拆根号、算半天，极坐标三行搞定。</p>` },
        { title: "例2 圆环域上的 1/(x²+y²) 积分",
          problem: String.raw`<p>计算 $\displaystyle\iint_D \frac{1}{x^2+y^2}\,\mathrm{d}\sigma$，其中 $D:\ 1\le x^2+y^2\le 4$。</p>`,
          solution: String.raw`<p>【分析】圆环域，被积函数是 $r$ 的函数，极坐标下 $r$ 的上下限都是常数。</p><p>【解】$D':\ 0\le\theta\le 2\pi,\ 1\le r\le 2$，被积函数 $\frac{1}{r^2}$，乘面积元 $r$ 后为 $\frac{1}{r}$：
$$I=\int_0^{2\pi}\!\mathrm{d}\theta\int_1^2 \frac{1}{r^2}\cdot r\,\mathrm{d}r = 2\pi\int_1^2\frac{\mathrm{d}r}{r} = 2\pi\ln 2.$$</p><p>【点评】$\frac{1}{r^2}\cdot r=\frac{1}{r}$ 的约分是本题题眼。漏乘 $r$ 会算成 $2\pi\int_1^2 r^{-2}\mathrm{d}r=\pi$，务必警惕。圆环域定限口诀：$\theta$ 转整圈，$r$ 从内圆到外圆。</p>` }
      ],
      exercises: [
        { id: "ch8s3q1", type: "choice", difficulty: 1, tags: ["极坐标面积元"], style: "概念",
          stem: String.raw`<p>在极坐标变换 $x=r\cos\theta,\ y=r\sin\theta$ 下，二重积分的面积元 $\mathrm{d}\sigma$ 等于（　）</p>`,
          options: [String.raw`$\mathrm{d}r\,\mathrm{d}\theta$`, String.raw`$r\,\mathrm{d}r\,\mathrm{d}\theta$`, String.raw`$r^2\,\mathrm{d}r\,\mathrm{d}\theta$`, String.raw`$\dfrac{1}{2}r^2\,\mathrm{d}r\,\mathrm{d}\theta$`],
          answer: 1,
          hint: String.raw`<p>小扇形面积 = 弧长 × 径向宽度，半径 $r$ 处的弧长是多少？</p>`,
          solution: String.raw`<p>【思路】从小扇形的几何面积出发。【解】径向宽 $\mathrm{d}r$、角向宽 $\mathrm{d}\theta$ 的小块，其弧长为 $r\,\mathrm{d}\theta$，面积 $\approx r\,\mathrm{d}r\,\mathrm{d}\theta$，故 $\mathrm{d}\sigma=r\,\mathrm{d}r\,\mathrm{d}\theta$，选 B。【答案】B【易错点】选 A 是漏了因子 $r$（雅可比行列式 $\left|\frac{\partial(x,y)}{\partial(r,\theta)}\right|=r$）；选 D 混淆了扇形面积公式 $\frac{1}{2}r^2\theta$。</p>` },
        { id: "ch8s3q2", type: "numeric", difficulty: 2, tags: ["极坐标计算"], style: "期末",
          stem: String.raw`<p>用极坐标计算 $\displaystyle\iint_D (x^2+y^2)\,\mathrm{d}\sigma$，其中 $D:\ x^2+y^2\le 1$。（结果用小数作答，保留四位小数）</p>`,
          answer: 1.5708, tolerance: 0.001,
          hint: String.raw`<p>$x^2+y^2=r^2$，再乘面积元的 $r$，被积式是 $r^3$。</p>`,
          solution: String.raw`<p>【思路】单位圆域，$0\le\theta\le 2\pi,\ 0\le r\le 1$。【解】$I=\int_0^{2\pi}\!\mathrm{d}\theta\int_0^1 r^2\cdot r\,\mathrm{d}r = 2\pi\cdot\frac{1}{4} = \frac{\pi}{2}\approx 1.5708$。【答案】1.5708【易错点】漏乘 $r$ 得 $\frac{2\pi}{3}\approx 2.0944$；$\theta$ 只取半圈得 $\frac{\pi}{4}$。</p>` },
        { id: "ch8s3q3", type: "choice", difficulty: 2, tags: ["极坐标计算"], style: "期末",
          stem: String.raw`<p>设 $D:\ x^2+y^2\le 1$，则 $\displaystyle\iint_D \sqrt{x^2+y^2}\,\mathrm{d}\sigma =$（　）</p>`,
          options: [String.raw`$\dfrac{\pi}{3}$`, String.raw`$\pi$`, String.raw`$\dfrac{2\pi}{3}$`, String.raw`$\dfrac{4\pi}{3}$`],
          answer: 2,
          hint: String.raw`<p>$\sqrt{x^2+y^2}=r$，乘面积元 $r$ 后被积式是 $r^2$。</p>`,
          solution: String.raw`<p>【思路】根号恰好是 $r$。【解】$I=\int_0^{2\pi}\!\mathrm{d}\theta\int_0^1 r\cdot r\,\mathrm{d}r = 2\pi\cdot\frac{1}{3} = \frac{2\pi}{3}$，选 C。【答案】C【易错点】漏乘 $r$ 得 $\pi$（选项 B 的来源）；把 $\sqrt{x^2+y^2}$ 误当 $r^2$ 得 $\frac{\pi}{2}$。</p>` },
        { id: "ch8s3q4", type: "choice", difficulty: 3, tags: ["极坐标定限"], style: "期末",
          stem: String.raw`<p>设 $D$ 是圆 $x^2+y^2\le 2x$ 位于第一象限的部分，$f$ 连续，则 $\displaystyle\iint_D f(x,y)\,\mathrm{d}\sigma$ 化为极坐标累次积分是（　）</p>`,
          options: [String.raw`$\displaystyle\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^{2\cos\theta} f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r$`, String.raw`$\displaystyle\int_0^{\pi}\!\mathrm{d}\theta\int_0^{2\cos\theta} f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r$`, String.raw`$\displaystyle\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^{2} f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r$`, String.raw`$\displaystyle\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^{2\cos\theta} f(r\cos\theta,r\sin\theta)\,\mathrm{d}r$`],
          answer: 0,
          hint: String.raw`<p>边界 $x^2+y^2=2x$ 代入 $x=r\cos\theta$ 化出 $r=2\cos\theta$；第一象限定 $\theta$ 范围。</p>`,
          solution: String.raw`<p>【思路】先化边界方程，再按「定 $\theta$ → 定 $r$」两步走。【解】$x^2+y^2=2x \Rightarrow r^2=2r\cos\theta \Rightarrow r=2\cos\theta$。第一象限部分：射线从 $\theta=0$ 扫到 $\theta=\frac{\pi}{2}$；固定 $\theta$，$r$ 从原点 $0$ 穿到边界 $2\cos\theta$。故 $I=\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^{2\cos\theta} f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r$，选 A。【答案】A【易错点】选 B 的 $\theta\in[0,\pi]$ 是整个圆（右半平面）的范围，审题「第一象限」；选 C 把曲边边界当成了常数 $r=2$；选 D 漏乘面积元 $r$。</p>` },
        { id: "ch8s3q5", type: "numeric", difficulty: 3, tags: ["极坐标计算"], style: "期末",
          stem: String.raw`<p>计算 $\displaystyle\iint_D (x^2+y^2)\,\mathrm{d}\sigma$，其中 $D:\ 1\le x^2+y^2\le 4$。（结果用小数作答，保留四位小数）</p>`,
          answer: 23.5619, tolerance: 0.001,
          hint: String.raw`<p>圆环域：$\theta$ 转整圈，$r$ 从 $1$ 到 $2$；被积式 $r^3$。</p>`,
          solution: String.raw`<p>【思路】圆环域定限是常数限。【解】$I=\int_0^{2\pi}\!\mathrm{d}\theta\int_1^2 r^2\cdot r\,\mathrm{d}r = 2\pi\left[\frac{r^4}{4}\right]_1^2 = 2\pi\cdot\frac{16-1}{4} = \frac{15\pi}{2}\approx 23.5619$。【答案】23.5619【易错点】$r$ 下限误取 $0$ 得 $8\pi\approx 25.1327$；漏乘 $r$ 得 $\frac{14\pi}{3}\approx 14.6608$。</p>` },
        { id: "ch8s3q6", type: "choice", difficulty: 3, tags: ["坐标互化", "极坐标计算"], style: "考研",
          stem: String.raw`<p>将 $\displaystyle\int_0^1\!\mathrm{d}x\int_0^{\sqrt{1-x^2}} f(x^2+y^2)\,\mathrm{d}y$ 化为极坐标累次积分，正确的是（　）</p>`,
          options: [String.raw`$\displaystyle\int_0^{\pi}\!\mathrm{d}\theta\int_0^1 f(r^2)\,r\,\mathrm{d}r$`, String.raw`$\displaystyle\int_0^{2\pi}\!\mathrm{d}\theta\int_0^1 f(r^2)\,r\,\mathrm{d}r$`, String.raw`$\displaystyle\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^1 f(r^2)\,\mathrm{d}r$`, String.raw`$\displaystyle\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^1 f(r^2)\,r\,\mathrm{d}r$`],
          answer: 3,
          hint: String.raw`<p>由 $0\le x\le 1,\ 0\le y\le\sqrt{1-x^2}$ 还原区域：它是单位圆的哪一部分？</p>`,
          solution: String.raw`<p>【思路】先还原积分区域再转极坐标。【解】区域为 $0\le x\le 1,\ 0\le y\le\sqrt{1-x^2}$，即单位圆 $x^2+y^2\le 1$ 在第一象限的部分（四分之一圆盘）。故 $0\le\theta\le\frac{\pi}{2},\ 0\le r\le 1$，被积函数 $f(x^2+y^2)=f(r^2)$，乘面积元 $r$：$I=\int_0^{\pi/2}\!\mathrm{d}\theta\int_0^1 f(r^2)\,r\,\mathrm{d}r$，选 D。【答案】D【易错点】选 A/B 把四分之一圆当成了半圆/整圆——$x\ge 0,\ y\ge 0$ 两个条件共同锁定第一象限；选 C 漏乘 $r$。</p>` },
        { id: "ch8s3q7", type: "numeric", difficulty: 4, tags: ["极坐标计算"], style: "考研",
          stem: String.raw`<p>计算 $\displaystyle\iint_D e^{-(x^2+y^2)}\,\mathrm{d}\sigma$，其中 $D:\ x^2+y^2\le 1$。（结果用小数作答，保留四位小数）</p>`,
          answer: 1.9859, tolerance: 0.001,
          hint: String.raw`<p>极坐标下对 $r$ 的积分 $\int_0^1 e^{-r^2}r\,\mathrm{d}r$ 可凑微分 $\mathrm{d}(-r^2)$。</p>`,
          solution: String.raw`<p>【思路】$e^{-(x^2+y^2)}$ 在直角坐标下积不出（原函数非初等），极坐标下因子 $r$ 恰好救场。【解】$I=\int_0^{2\pi}\!\mathrm{d}\theta\int_0^1 e^{-r^2}\,r\,\mathrm{d}r = 2\pi\left[-\frac{1}{2}e^{-r^2}\right]_0^1 = \pi(1-e^{-1})\approx 3.14159265\times 0.63212056\approx 1.9859$。【答案】1.9859【易错点】漏乘 $r$ 则 $\int_0^1 e^{-r^2}\mathrm{d}r$ 无法用初等函数表示——这正是「必须用极坐标」的信号；上限代入符号错误得 $\pi(e^{-1}-1)$ 为负值，面积分非负可自检。</p>` },
        { id: "ch8s3q8", type: "choice", difficulty: 5, tags: ["分块积分", "极坐标计算"], style: "考研",
          stem: String.raw`<p>设 $D:\ x^2+y^2\le 4$，则 $\displaystyle\iint_D \left|x^2+y^2-1\right|\,\mathrm{d}\sigma =$（　）</p>`,
          options: [String.raw`$\dfrac{9\pi}{2}$`, String.raw`$5\pi$`, String.raw`$4\pi$`, String.raw`$3\pi$`],
          answer: 1,
          hint: String.raw`<p>以 $r=1$ 为界分块去绝对值：$r\le 1$ 时取 $1-r^2$，$r\ge 1$ 时取 $r^2-1$。</p>`,
          solution: String.raw`<p>【思路】绝对值 + 圆域：极坐标下按 $r=1$ 分块。【解】$I=\int_0^{2\pi}\!\mathrm{d}\theta\left[\int_0^1 (1-r^2)\,r\,\mathrm{d}r+\int_1^2 (r^2-1)\,r\,\mathrm{d}r\right]$。第一段 $\int_0^1 (r-r^3)\,\mathrm{d}r=\frac{1}{2}-\frac{1}{4}=\frac{1}{4}$；第二段 $\int_1^2 (r^3-r)\,\mathrm{d}r=\left[\frac{r^4}{4}-\frac{r^2}{2}\right]_1^2=(4-2)-\left(\frac{1}{4}-\frac{1}{2}\right)=\frac{9}{4}$。故 $I=2\pi\left(\frac{1}{4}+\frac{9}{4}\right)=5\pi$，选 B。【答案】B【易错点】不分块直接积 $r^2-1$ 会得 $\frac{9\pi}{2}$ 一类错误（选项 A 的来源）；第二段代入下限 $1$ 时符号算错会丢 $\frac{1}{4}$。</p>` }
      ]
    }
  ]
});