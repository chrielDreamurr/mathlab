// 第 7 章 多元函数微分学（SPEC v1）
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch7",
  order: 7,
  title: "多元函数微分学",
  intro: String.raw`<p>一元微积分研究只有一个自变量的函数，但温度、海拔、利润往往同时依赖多个因素。本章把极限、导数与微分推广到多元函数：先弄清「偏导数存在」与「可微」的本质区别，再掌握链式法则、隐函数求导、方向导数与梯度，最后用极值理论解决无条件极值、闭区域最值与拉格朗日条件极值问题。它是多元积分学与最优化问题的基础，也是期末与考研的高频考点。</p>`,
  sections: [
    {
      id: "ch7s1",
      title: "多元函数、偏导数与全微分",
      minutes: 45,
      concept: String.raw`<p>温度 $T(x,y)$、海拔 $z=f(x,y)$ 都依赖两个坐标。本节把极限、导数、微分推广到二元。关键差异：平面上趋近一点的路径有无穷多条，「偏导存在」远弱于一元的「可导」。</p>
<h4>一、二元函数与二重极限</h4>
<div class="def"><strong>定义 7.1（二元函数）</strong> 设 $D$ 是平面点集，法则 $f$ 对每点 $(x,y)\in D$ 指定唯一实数 $z$，记 $z=f(x,y)$，图形是空间曲面。如 $z=\sqrt{1-x^2-y^2}$ 定义域为单位圆盘，图形是上半球面。$D$ 的点分内点（某邻域全在 $D$ 内）与边界点（任何邻域含 $D$ 内外的点）。</div>
<div class="def"><strong>定义 7.2（二重极限与连续）</strong> 若 $(x,y)$ 以<strong>任意方式</strong>趋近 $(x_0,y_0)$ 时 $f$ 都趋于常数 $A$，记 $\lim_{(x,y)\to(x_0,y_0)}f=A$；极限等于函数值则连续。</div>
<p>「任意方式」要求所有路径极限一致，<strong>路径法</strong>证不存在：两条路径极限不同即可。如 $xy/(x^2+y^2)$ 沿 $y=kx$ 趋于 $k/(1+k^2)$，随 $k$ 变化，故不存在。累次极限是先 $y$ 后 $x$ 两次一元极限：二重极限与累次极限都存在时必相等，反之不真——上例累次极限均为 $0$，二重极限却不存在。</p>
<h4>二、偏导数</h4>
<div class="def"><strong>定义 7.3（偏导数）</strong> 固定 $y$ 对 $x$ 的一元导数：$f_x(x_0,y_0)=\lim_{\Delta x\to0}[f(x_0+\Delta x,y_0)-f(x_0,y_0)]/\Delta x$，对 $y$ 类似。口诀：<strong>对谁求导谁是变量，其余当常数</strong>。如 $z=x^2y+\sin y$ 有 $z_x=2xy$，$z_y=x^2+\cos y$。几何意义：曲面与平面 $y=y_0$ 交线的切线斜率。<strong>分段函数在分界点必须用定义求偏导。</strong></div>
<div class="warn"><strong>易错警示</strong> 一元「可导必连续」，二元<strong>偏导存在推不出连续</strong>：$xy/(x^2+y^2)$ 原点补 $0$，偏导均为 $0$ 却沿 $y=x$ 趋于 $1/2$，不连续。沿所有直线极限相同也不够：$x^2y/(x^4+y^2)$ 沿任何直线趋于 $0$，沿抛物线 $y=x^2$ 却趋于 $1/2$。</div>
<h4>三、全微分与可微性</h4>
<div class="def"><strong>定义 7.4（可微与全微分）</strong> 若全增量 $\Delta z=A\Delta x+B\Delta y+o(\rho)$，$\rho=\sqrt{\Delta x^2+\Delta y^2}$，$A,B$ 与增量无关，则称可微，全微分 $\mathrm{d}z=A\,\mathrm{d}x+B\,\mathrm{d}y$。</div>
<div class="thm"><strong>定理 7.1（必要条件）</strong> 可微必连续且偏导存在，且 $A=f_x,B=f_y$，即 $\mathrm{d}z=f_x\,\mathrm{d}x+f_y\,\mathrm{d}y$。</div>
<div class="thm"><strong>定理 7.2（充分条件）</strong> 偏导数在该点某邻域内存在且在该点连续，则可微。</div>
<p>关系链：<strong>偏导连续 ⇒ 可微 ⇒ 连续且偏导存在</strong>，均不可逆。反例：$xy/\sqrt{x^2+y^2}$ 原点补 $0$，连续、偏导均 $0$，但 $\Delta z/\rho$ 沿 $\Delta y=\Delta x$ 趋于 $1/2$，不可微。</p>
<div class="tip"><strong>直觉理解</strong> 可微 = 曲面在该点能用切平面「以直代曲」，误差在所有方向都是 $o(\rho)$；偏导存在只有两个坐标方向的切线，拼不成切平面。</div>
<div class="method"><strong>解题套路</strong> 讨论分界点性质四步：<ol><li>连续：夹逼估计 $|f-f(0,0)|$，常用 $|xy|\le(x^2+y^2)/2$；</li><li>偏导：用定义 $f_x(0,0)=\lim_{h\to0}[f(h,0)-f(0,0)]/h$；</li><li>可微：验 $[\Delta z-f_x\Delta x-f_y\Delta y]/\rho$ 是否趋于 $0$，取特殊路径可证否；</li><li>偏导连续：求偏导函数再看分界点极限。</li></ol></div>`,
      examples: [
        {
          title: "例1 路径法证二重极限不存在，并对比累次极限",
          problem: String.raw`<p>讨论 $f(x,y)=\dfrac{xy}{x^2+y^2}$ 在 $(0,0)$ 处的二重极限与两个累次极限。</p>`,
          solution: String.raw`<p>【分析】证不存在只需两条路径给出不同值；累次极限按「先内后外」逐次计算。</p><p>【解】沿直线 $y=kx$ 趋近原点：</p><p>$$f(x,kx)=\frac{kx^2}{x^2+k^2x^2}=\frac{k}{1+k^2}.$$</p><p>$k=0$ 时极限为 $0$，$k=1$ 时极限为 $\dfrac12$，两者不同，故二重极限<strong>不存在</strong>。</p><p>再看累次极限：固定 $x\ne0$ 时 $\lim\limits_{y\to0}\dfrac{xy}{x^2+y^2}=0$，故 $\lim\limits_{x\to0}\lim\limits_{y\to0}f=0$；同理 $\lim\limits_{y\to0}\lim\limits_{x\to0}f=0$。两个累次极限都存在且相等，但二重极限仍不存在。</p><p>【点评】「累次极限存在且相等」只是二重极限存在的必要线索而非充分条件；路径法只能证「不存在」，不能证「存在」（证存在要用夹逼或定义）。</p>`
        },
        {
          title: "例2 分段函数在原点的连续、偏导与可微性",
          problem: String.raw`<p>设 $f(x,y)=\begin{cases}\dfrac{xy}{\sqrt{x^2+y^2}},&(x,y)\ne(0,0),\\[4pt]0,&(x,y)=(0,0).\end{cases}$ 讨论 $f$ 在原点的连续性、偏导数存在性与可微性。</p>`,
          solution: String.raw`<p>【分析】分界点处一切按定义来：连续用夹逼，偏导用定义，可微检验余项是否为 $o(\rho)$。</p><p>【解】(1) 连续：由 $|xy|\le\dfrac{x^2+y^2}{2}$ 得</p><p>$$|f(x,y)|=\frac{|xy|}{\sqrt{x^2+y^2}}\le\frac{\sqrt{x^2+y^2}}{2}\to0=f(0,0),$$</p><p>故 $f$ 在原点连续。</p><p>(2) 偏导：$f(h,0)=0$，故 $f_x(0,0)=\lim\limits_{h\to0}\dfrac{0-0}{h}=0$；同理 $f_y(0,0)=0$。</p><p>(3) 可微：若可微，应有 $\Delta z-0\cdot\Delta x-0\cdot\Delta y=o(\rho)$。考察</p><p>$$\frac{f(\Delta x,\Delta y)}{\rho}=\frac{\Delta x\,\Delta y}{\Delta x^2+\Delta y^2}.$$</p><p>取路径 $\Delta y=\Delta x$，该式恒为 $\dfrac12$，不趋于 $0$，故 $f$ 在原点<strong>不可微</strong>。</p><p>【点评】这是「连续 + 偏导存在 $\not\Rightarrow$ 可微」的标准反例，三步检验法是期末与考研的固定考法，务必熟练。</p>`
        },
        {
          title: "例3 全微分的计算",
          problem: String.raw`<p>求 $z=\arctan\dfrac{y}{x}$（$x\ne0$）的全微分，并写出在点 $(1,1)$ 处的全微分。</p>`,
          solution: String.raw`<p>【分析】初等函数在定义域内偏导数连续，故可微，直接用 $\mathrm{d}z=z_x\,\mathrm{d}x+z_y\,\mathrm{d}y$。</p><p>【解】把 $y$ 当常数：</p><p>$$z_x=\frac{1}{1+(y/x)^2}\cdot\left(-\frac{y}{x^2}\right)=-\frac{y}{x^2+y^2};$$</p><p>把 $x$ 当常数：</p><p>$$z_y=\frac{1}{1+(y/x)^2}\cdot\frac{1}{x}=\frac{x}{x^2+y^2}.$$</p><p>所以</p><p>$$\mathrm{d}z=\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}.$$</p><p>在 $(1,1)$ 处：$\mathrm{d}z=\dfrac{\mathrm{d}y-\mathrm{d}x}{2}$。</p><p>【点评】求全微分就是「分别求两个偏导再拼装」；也可用一阶微分形式不变性先对 $\dfrac{y}{x}$ 求微分再整理，结果一致。</p>`
        }
      ],
      exercises: [
        {
          id: "ch7s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["可微性", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>关于二元函数 $f(x,y)$ 在点 $P_0$ 处的性质，下列说法正确的是：</p>`,
          options: [
            String.raw`<p>若 $f$ 在 $P_0$ 的两个偏导数都存在，则 $f$ 在 $P_0$ 连续</p>`,
            String.raw`<p>若 $f$ 在 $P_0$ 连续，则 $f$ 在 $P_0$ 可微</p>`,
            String.raw`<p>若 $f$ 在 $P_0$ 可微，则 $f$ 在 $P_0$ 连续</p>`,
            String.raw`<p>若两个累次极限都存在且相等，则二重极限必存在</p>`
          ],
          answer: 2,
          hint: String.raw`<p>回忆关系链：偏导连续 $\Rightarrow$ 可微 $\Rightarrow$ 连续且偏导存在，每个箭头都不可逆。</p>`,
          solution: String.raw`<p>【思路】逐项对照可微的必要条件与经典反例。</p><p>【解】可微的必要条件就是连续且偏导存在，故 C 正确。A 错：$\dfrac{xy}{x^2+y^2}$ 原点补 $0$，偏导存在却不连续；B 错：$|x|+|y|$ 在原点连续但偏导都不存在，更不可微；D 错：$\dfrac{xy}{x^2+y^2}$ 两个累次极限都是 $0$，二重极限却不存在。</p><p>【答案】C</p><p>【易错点】把一元「可导必连续」直接迁移为「偏导存在必连续」。</p>`
        },
        {
          id: "ch7s1q2",
          type: "choice",
          difficulty: 2,
          tags: ["二重极限"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim\limits_{(x,y)\to(0,0)}\dfrac{x^2-y^2}{x^2+y^2}$ 的值为：</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$1$</p>`,
            String.raw`<p>$-1$</p>`,
            String.raw`<p>不存在</p>`
          ],
          answer: 3,
          hint: String.raw`<p>分别沿 $x$ 轴与 $y$ 轴趋近原点，看看得到什么。</p>`,
          solution: String.raw`<p>【思路】路径法：两条路径极限不同即不存在。</p><p>【解】沿 $y=0$：$\dfrac{x^2}{x^2}=1\to1$；沿 $x=0$：$\dfrac{-y^2}{y^2}=-1\to-1$。$1\ne-1$，故二重极限不存在。</p><p>【答案】D</p><p>【易错点】只算一条路径就下结论；误以为分子分母同阶就能约出确定值。</p>`
        },
        {
          id: "ch7s1q3",
          type: "numeric",
          difficulty: 3,
          tags: ["偏导数"],
          style: "期末",
          stem: String.raw`<p>设 $z=\ln\left(x+\sqrt{x^2+y^2}\right)$，求 $\dfrac{\partial z}{\partial x}$ 在点 $(3,4)$ 处的值。（结果用小数/分数值作答）</p>`,
          answer: 0.2,
          hint: String.raw`<p>先按复合函数求导法则求 $z_x$，化简后再代点。</p>`,
          solution: String.raw`<p>【思路】把 $y$ 当常数，逐层求导并化简。</p><p>【解】记 $r=\sqrt{x^2+y^2}$，则</p><p>$$z_x=\frac{1+\dfrac{x}{r}}{x+r}=\frac{r+x}{r(x+r)}=\frac{1}{\sqrt{x^2+y^2}}.$$</p><p>代入 $(3,4)$：$z_x=\dfrac{1}{\sqrt{9+16}}=\dfrac15=0.2$。</p><p>【答案】$0.2$</p><p>【易错点】忘记对根号内部再求导；不化简直接代点导致计算繁琐出错。</p>`
        },
        {
          id: "ch7s1q4",
          type: "numeric",
          difficulty: 3,
          tags: ["偏导数"],
          style: "期末",
          stem: String.raw`<p>设 $z=\ln(x^2+y^2)$，求混合偏导数 $\dfrac{\partial^2 z}{\partial x\,\partial y}$ 在点 $(1,1)$ 处的值。（结果用小数/分数值作答）</p>`,
          answer: -1,
          hint: String.raw`<p>先对 $x$ 求偏导，再把所得结果对 $y$ 求偏导。</p>`,
          solution: String.raw`<p>【思路】混合偏导按次序逐次求：先 $x$ 后 $y$。</p><p>【解】$z_x=\dfrac{2x}{x^2+y^2}$。再对 $y$ 求导（$x$ 当常数，用商的求导法则或幂函数法则）：</p><p>$$z_{xy}=2x\cdot\left(-\frac{2y}{(x^2+y^2)^2}\right)=-\frac{4xy}{(x^2+y^2)^2}.$$</p><p>代入 $(1,1)$：$z_{xy}=-\dfrac{4}{4}=-1$。</p><p>【答案】$-1$</p><p>【易错点】对 $y$ 求导时漏掉分母的平方；符号出错。</p>`
        },
        {
          id: "ch7s1q5",
          type: "choice",
          difficulty: 3,
          tags: ["偏导数", "可微性"],
          style: "考研",
          stem: String.raw`<p>设 $f(x,y)=\begin{cases}\dfrac{x^2y}{x^4+y^2},&(x,y)\ne(0,0),\\[4pt]0,&(x,y)=(0,0),\end{cases}$ 则 $f$ 在原点处：</p>`,
          options: [
            String.raw`<p>连续且两个偏导数存在</p>`,
            String.raw`<p>两个偏导数存在但不连续</p>`,
            String.raw`<p>连续但偏导数不存在</p>`,
            String.raw`<p>不连续且偏导数不存在</p>`
          ],
          answer: 1,
          hint: String.raw`<p>偏导用定义算；判断连续时除了直线，试试抛物线路径 $y=x^2$。</p>`,
          solution: String.raw`<p>【思路】分界点偏导用定义；连续性找一条「坏路径」。</p><p>【解】$f(h,0)=0$，$f(0,k)=0$，故 $f_x(0,0)=f_y(0,0)=0$，偏导存在。沿抛物线 $y=x^2$ 趋近：$f(x,x^2)=\dfrac{x^4}{x^4+x^4}=\dfrac12\not\to0=f(0,0)$，故不连续。</p><p>【答案】B</p><p>【易错点】沿任何直线 $y=kx$ 极限都是 $0$，就误断连续——路径法必须考虑曲线路径。</p>`
        },
        {
          id: "ch7s1q6",
          type: "choice",
          difficulty: 3,
          tags: ["可微性", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>函数 $f(x,y)=|x|+|y|$ 在原点 $(0,0)$ 处：</p>`,
          options: [
            String.raw`<p>连续，但两个偏导数都不存在</p>`,
            String.raw`<p>可微</p>`,
            String.raw`<p>两个偏导数存在但不连续</p>`,
            String.raw`<p>不连续</p>`
          ],
          answer: 0,
          hint: String.raw`<p>用定义考察 $\lim\limits_{h\to0}\dfrac{|h|}{h}$ 是否存在。</p>`,
          solution: String.raw`<p>【思路】绝对值函数在零点连续但不可导，二元情形逐坐标分析。</p><p>【解】$|f(x,y)|\le|x|+|y|\to0$，故连续。$f_x(0,0)=\lim\limits_{h\to0}\dfrac{|h|}{h}$：右极限 $1$、左极限 $-1$，不存在；同理 $f_y(0,0)$ 不存在。偏导不存在自然不可微。</p><p>【答案】A</p><p>【易错点】认为「连续就一定偏导存在」；一元 $|x|$ 在 $0$ 不可导的结论要能迁移。</p>`
        },
        {
          id: "ch7s1q7",
          type: "choice",
          difficulty: 4,
          tags: ["可微性"],
          style: "考研",
          stem: String.raw`<p>设 $f(x,y)=\begin{cases}(x^2+y^2)\sin\dfrac{1}{x^2+y^2},&(x,y)\ne(0,0),\\[4pt]0,&(x,y)=(0,0),\end{cases}$ 则 $f$ 在原点处：</p>`,
          options: [
            String.raw`<p>两个偏导数都不存在</p>`,
            String.raw`<p>偏导数存在但不可微</p>`,
            String.raw`<p>可微，但偏导函数在该点不连续</p>`,
            String.raw`<p>偏导函数在该点连续</p>`
          ],
          answer: 2,
          hint: String.raw`<p>用定义求原点偏导；可微性直接估计 $\dfrac{f(\Delta x,\Delta y)}{\rho}$；再看非原点偏导函数含什么项。</p>`,
          solution: String.raw`<p>【思路】三步：定义求偏导、定义验可微、求偏导函数看连续性。</p><p>【解】$f_x(0,0)=\lim\limits_{h\to0}\dfrac{h^2\sin(1/h^2)}{h}=\lim\limits_{h\to0}h\sin\dfrac{1}{h^2}=0$（有界量乘无穷小），同理 $f_y(0,0)=0$。又</p><p>$$\left|\frac{f(\Delta x,\Delta y)-0}{\rho}\right|=\left|\rho\sin\frac{1}{\rho^2}\right|\le\rho\to0,$$</p><p>故可微。但当 $(x,y)\ne(0,0)$ 时 $f_x=2x\sin\dfrac{1}{x^2+y^2}-\dfrac{2x}{x^2+y^2}\cos\dfrac{1}{x^2+y^2}$，第二项在原点附近无界振荡，故 $f_x$ 在原点不连续。</p><p>【答案】C</p><p>【易错点】把「可微」与「偏导连续」等同——偏导连续只是可微的充分条件。</p>`
        },
        {
          id: "ch7s1q8",
          type: "numeric",
          difficulty: 4,
          tags: ["二重极限"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim\limits_{(x,y)\to(0,0)}\dfrac{1-\cos(x^2+y^2)}{(x^2+y^2)^2}$。（结果用小数/分数值作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>令 $t=x^2+y^2$，化为一元极限后用等价无穷小。</p>`,
          solution: String.raw`<p>【思路】分子分母都只依赖 $x^2+y^2$，整体换元。</p><p>【解】令 $t=x^2+y^2$，当 $(x,y)\to(0,0)$ 时 $t\to0^+$，且该换元覆盖所有趋近方式。由 $1-\cos t\sim\dfrac{t^2}{2}$：</p><p>$$\lim_{t\to0^+}\frac{1-\cos t}{t^2}=\frac12=0.5.$$</p><p>【答案】$0.5$</p><p>【易错点】等价无穷小记成 $1-\cos t\sim t^2$ 漏掉 $\dfrac12$；换元后忘记说明 $t\to0^+$ 与路径无关。</p>`
        },
        {
          id: "ch7s1q9",
          type: "choice",
          difficulty: 5,
          tags: ["偏导数"],
          style: "考研",
          stem: String.raw`<p>设 $f(x,y)=\begin{cases}\dfrac{xy(x^2-y^2)}{x^2+y^2},&(x,y)\ne(0,0),\\[4pt]0,&(x,y)=(0,0),\end{cases}$ 则 $f_{xy}(0,0)$ 与 $f_{yx}(0,0)$ 分别为：</p>`,
          options: [
            String.raw`<p>$-1$ 与 $1$</p>`,
            String.raw`<p>$1$ 与 $-1$</p>`,
            String.raw`<p>$1$ 与 $1$</p>`,
            String.raw`<p>$-1$ 与 $-1$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>先求 $f_x(0,y)$（对一般的 $y$ 用定义），再对 $y$ 求导得 $f_{xy}(0,0)$。</p>`,
          solution: String.raw`<p>【思路】混合偏导在分界点必须逐层用定义，不能先求一般公式再代点。</p><p>【解】对 $y\ne0$：$f_x(0,y)=\lim\limits_{h\to0}\dfrac{f(h,y)-f(0,y)}{h}=\lim\limits_{h\to0}\dfrac{y(h^2-y^2)}{h^2+y^2}=-y$；又 $f_x(0,0)=0$，故对一切 $y$ 有 $f_x(0,y)=-y$。于是</p><p>$$f_{xy}(0,0)=\lim_{k\to0}\frac{f_x(0,k)-f_x(0,0)}{k}=\lim_{k\to0}\frac{-k}{k}=-1.$$</p><p>同理 $f_y(x,0)=\lim\limits_{k\to0}\dfrac{f(x,k)}{k}=x$（$x=0$ 时也为 $0$），故 $f_{yx}(0,0)=1$。</p><p>【答案】A</p><p>【易错点】误用「混合偏导必相等」——该结论要求两个混合偏导在该点连续，本题恰恰不满足，这是经典的 Schwarz 反例。</p>`
        }
      ]
    },
    {
      id: "ch7s2",
      title: "复合函数与隐函数求导",
      minutes: 45,
      concept: String.raw`<p>变量常嵌套：$z$ 依赖 $u,v$，$u,v$ 又依赖 $x,y$。链式法则把依赖关系翻译成求导公式；隐函数求导处理「方程确定函数」；方向导数与梯度回答「哪个方向变化最快」。</p>
<h4>一、链式法则与树形图</h4>
<div class="thm"><strong>定理 7.3（链式法则）</strong> 设 $u=\varphi(x,y),v=\psi(x,y)$ 偏导数存在，$z=f(u,v)$ 可微，则 $z_x=f_u u_x+f_v v_x$，$z_y=f_u u_y+f_v v_y$。</div>
<p><strong>树形图法</strong>：依赖树：$z$ 分叉到 $u,v$，再各自连到 $x,y$。求 $z_x$：每条 $z$ 到 $x$ 路径导数相乘（串联），不同路径相加（分叉）。如 $z=u^2v,u=x+y,v=xy$：$z_x=2uv+u^2y$。对位置 $1,2$ 的偏导记 $f'_1,f'_2$。</p>
<div class="warn"><strong>易错警示</strong> 若 $z=f(u,x,y),u=\varphi(x,y)$，则 $z_x=f_u u_x+f_x$：左为总偏导，右 $f_x$ 是对第二位置的偏导，勿混淆。</div>
<p><strong>抽象二阶偏导</strong>：$f'_1,f'_2$ 仍是 $(u,v)$ 的函数，再求导仍用链式法则，记 $f''_{11},f''_{12}$；二阶偏导连续则 $f''_{12}=f''_{21}$。如 $z=f(x^2-y^2,xy)$ 有 $z_x=2xf'_1+yf'_2$，对 $y$ 求导每项展开，$yf'_2$ 用乘积法则，勿漏 $f'_2$。</p>
<h4>二、一阶全微分形式不变性</h4>
<div class="thm"><strong>定理 7.4（形式不变性）</strong> $z=f(u,v)$ 可微时，无论 $u,v$ 是自变量还是中间变量，都有 $\mathrm{d}z=f_u\,\mathrm{d}u+f_v\,\mathrm{d}v$。</div>
<p>可先微分后代换：$\mathrm{d}(\mathrm{e}^{xy})=\mathrm{e}^{xy}(y\,\mathrm{d}x+x\,\mathrm{d}y)$。</p>
<h4>三、隐函数求导</h4>
<div class="thm"><strong>定理 7.5（隐函数公式）</strong> 设 $F$ 有连续偏导数。$F(x,y)=0$ 且 $F_y\ne0$ 时确定 $y=y(x)$，$\mathrm{d}y/\mathrm{d}x=-F_x/F_y$；$F(x,y,z)=0$ 且 $F_z\ne0$ 时确定 $z=z(x,y)$，$z_x=-F_x/F_z$，$z_y=-F_y/F_z$。</div>
<p>来源：两边对 $x$ 求导得 $F_x+F_z z_x=0$，移项即得。方程组：$F(x,y,u,v)=0,G(x,y,u,v)=0$ 当 $J=F_uG_v-F_vG_u\ne0$ 时确定 $u(x,y),v(x,y)$；两式对 $x$ 求导得关于 $u_x,v_x$ 的线性方程组，解之。</p>
<h4>四、方向导数与梯度</h4>
<div class="def"><strong>定义 7.5（方向导数）</strong> 单位向量 $\mathbf{e}_l=(\cos\alpha,\cos\beta)$，极限 $\lim_{t\to0^+}[f(P_0+t\mathbf{e}_l)-f(P_0)]/t$ 若存在，称为沿 $l$ 的方向导数 $\partial f/\partial l$。偏导即沿坐标轴的方向导数。</div>
<p>可微时 $\partial f/\partial l=f_x\cos\alpha+f_y\cos\beta$；仅偏导存在不够。</p>
<div class="def"><strong>定义 7.6（梯度）</strong> $\mathrm{grad}\,f=\nabla f=(f_x,f_y)$，于是 $\partial f/\partial l=\nabla f\cdot\mathbf{e}_l=|\nabla f|\cos\theta$，$\theta$ 为梯度与方向的夹角。</div>
<div class="tip"><strong>直觉理解</strong> 把 $f$ 想成山坡：梯度指向最速上升方向，该方向方向导数最大，为 $|\nabla f|$；反向下降最快；沿等高线切线方向导数为 $0$，故梯度垂直等高线。</div>`,
      examples: [
        {
          title: "例1 抽象复合函数的一阶与二阶偏导",
          problem: String.raw`<p>设 $z=f(x^2-y^2,\,xy)$，$f$ 具有二阶连续偏导数，求 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial^2 z}{\partial x\,\partial y}$。</p>`,
          solution: String.raw`<p>【分析】画树形图：$z\to(u,v)\to(x,y)$，其中 $u=x^2-y^2$，$v=xy$。求二阶导时 $f'_1,f'_2$ 仍是 $(u,v)$ 的函数。</p><p>【解】$u_x=2x$，$v_x=y$，$u_y=-2y$，$v_y=x$。一阶：</p><p>$$z_x=2xf'_1+yf'_2.$$</p><p>再对 $y$ 求导，注意 $f'_1,f'_2$ 都要再用链式法则，$yf'_2$ 用乘积法则：</p><p>$$\begin{aligned}z_{xy}&=2x\left[f''_{11}(-2y)+f''_{12}\cdot x\right]+f'_2+y\left[f''_{21}(-2y)+f''_{22}\cdot x\right]\\&=-4xyf''_{11}+2x^2f''_{12}+f'_2-2y^2f''_{21}+xyf''_{22}.\end{aligned}$$</p><p>由二阶偏导连续，$f''_{12}=f''_{21}$，合并得</p><p>$$z_{xy}=-4xyf''_{11}+2(x^2-y^2)f''_{12}+xyf''_{22}+f'_2.$$</p><p>【点评】抽象二阶偏导三大易错点：漏掉 $f'_2$ 这一项、忘记 $f'_i$ 还要再链式、下标写错。每一步对照树形图检查。</p>`
        },
        {
          title: "例2 隐函数的偏导数",
          problem: String.raw`<p>设方程 $\mathrm{e}^z=xyz$ 确定隐函数 $z=z(x,y)$，求 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial z}{\partial y}$。</p>`,
          solution: String.raw`<p>【分析】令 $F(x,y,z)=\mathrm{e}^z-xyz$，套公式 $z_x=-F_x/F_z$。</p><p>【解】$F_x=-yz$，$F_y=-xz$，$F_z=\mathrm{e}^z-xy$。在 $F_z\ne0$ 处：</p><p>$$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}=\frac{yz}{\mathrm{e}^z-xy},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}=\frac{xz}{\mathrm{e}^z-xy}.$$</p><p>利用原方程 $\mathrm{e}^z=xyz$ 还可化简：$\mathrm{e}^z-xy=xy(z-1)$，故 $z_x=\dfrac{z}{x(z-1)}$（$x\ne0,z\ne1$）。</p><p>【点评】也可两边直接对 $x$ 求导：$\mathrm{e}^z z_x=yz+xy\,z_x$，解出 $z_x$，与公式法一致。负号与「把 $z$ 当 $x,y$ 的函数」是两个关键得分点。</p>`
        },
        {
          title: "例3 方向导数、梯度与最速上升方向",
          problem: String.raw`<p>设 $f(x,y)=x^2-xy+y^2$。求：(1) $f$ 在点 $(1,1)$ 沿从 $(1,1)$ 指向 $(2,3)$ 的方向的方向导数；(2) $f$ 在 $(1,1)$ 处方向导数的最大值及取得最大值的方向。</p>`,
          solution: String.raw`<p>【分析】先求梯度，再与单位方向向量作点积；最大值即梯度的模。</p><p>【解】$f_x=2x-y$，$f_y=-x+2y$，故 $\nabla f(1,1)=(1,1)$。</p><p>(1) 方向向量 $(2,3)-(1,1)=(1,2)$，单位化得 $\mathbf{e}_l=\left(\dfrac{1}{\sqrt5},\dfrac{2}{\sqrt5}\right)$。$f$ 是多项式，处处可微：</p><p>$$\frac{\partial f}{\partial l}\bigg|_{(1,1)}=1\cdot\frac{1}{\sqrt5}+1\cdot\frac{2}{\sqrt5}=\frac{3}{\sqrt5}=\frac{3\sqrt5}{5}.$$</p><p>(2) 方向导数 $=|\nabla f|\cos\theta\le|\nabla f|=\sqrt2$，当方向与梯度同向时取等。故最大值为 $\sqrt2$，最速上升方向为 $(1,1)$（与 $x$ 轴成 $45^\circ$）。</p><p>【点评】方向必须<strong>单位化</strong>；「最大值 = 梯度的模、方向 = 梯度方向」是固定结论，可直接用于小题。</p>`
        }
      ],
      exercises: [
        {
          id: "ch7s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["全微分", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>设 $z=f(u,v)$ 可微，$u=\varphi(x,y)$，$v=\psi(x,y)$ 可微。关于全微分，下列说法正确的是：</p>`,
          options: [
            String.raw`<p>仅当 $u,v$ 是自变量时才有 $\mathrm{d}z=f_u\,\mathrm{d}u+f_v\,\mathrm{d}v$</p>`,
            String.raw`<p>无论 $u,v$ 是自变量还是中间变量，都有 $\mathrm{d}z=f_u\,\mathrm{d}u+f_v\,\mathrm{d}v$</p>`,
            String.raw`<p>当 $u,v$ 是中间变量时 $\mathrm{d}z=z_x\,\mathrm{d}x+z_y\,\mathrm{d}y$ 不再成立</p>`,
            String.raw`<p>$\mathrm{d}z=f_u\,\mathrm{d}x+f_v\,\mathrm{d}y$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>这就是一阶全微分形式不变性的内容。</p>`,
          solution: String.raw`<p>【思路】形式不变性：全微分公式对自变量与中间变量一律成立。</p><p>【解】B 正是形式不变性。A 把公式局限为自变量情形，错；C 错，$\mathrm{d}z=z_x\,\mathrm{d}x+z_y\,\mathrm{d}y$ 作为复合后函数的全微分同样成立；D 把 $\mathrm{d}u,\mathrm{d}v$ 错写成 $\mathrm{d}x,\mathrm{d}y$。</p><p>【答案】B</p><p>【易错点】认为中间变量情形要「换公式」；实际上两种写法同时成立、互相等价。</p>`
        },
        {
          id: "ch7s2q2",
          type: "numeric",
          difficulty: 2,
          tags: ["链式法则"],
          style: "期末",
          stem: String.raw`<p>设 $z=\mathrm{e}^{x-2y}$，其中 $x=\sin t$，$y=t^3$，求 $\dfrac{\mathrm{d}z}{\mathrm{d}t}$ 在 $t=0$ 处的值。（结果用小数/分数值作答）</p>`,
          answer: 1,
          hint: String.raw`<p>一元链式法则：$\dfrac{\mathrm{d}z}{\mathrm{d}t}=z_x\,x'(t)+z_y\,y'(t)$。</p>`,
          solution: String.raw`<p>【思路】$z$ 经 $x,y$ 依赖于唯一的 $t$，是全导数。</p><p>【解】$z_x=\mathrm{e}^{x-2y}$，$z_y=-2\mathrm{e}^{x-2y}$，$x'(t)=\cos t$，$y'(t)=3t^2$。</p><p>$$\frac{\mathrm{d}z}{\mathrm{d}t}=\mathrm{e}^{x-2y}(\cos t-6t^2).$$</p><p>$t=0$ 时 $x=0,y=0$，故值为 $\mathrm{e}^0(1-0)=1$。</p><p>【答案】$1$</p><p>【易错点】漏掉 $z_y$ 中的系数 $-2$；忘记先代 $t=0$ 求出 $x,y$ 的值。</p>`
        },
        {
          id: "ch7s2q3",
          type: "numeric",
          difficulty: 3,
          tags: ["隐函数求导"],
          style: "期末",
          stem: String.raw`<p>设方程 $y=1+x\mathrm{e}^y$ 确定隐函数 $y=y(x)$，求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 在 $x=0$ 处的值。（结果用小数作答，至少保留 4 位小数）</p>`,
          answer: 2.718281828459045,
          tolerance: 0.001,
          hint: String.raw`<p>先由方程求出 $x=0$ 时的 $y$ 值，再两边对 $x$ 求导。</p>`,
          solution: String.raw`<p>【思路】隐函数求导：两边对 $x$ 求导，把 $y$ 当 $x$ 的函数。</p><p>【解】$x=0$ 代入方程得 $y=1$。两边对 $x$ 求导：$y'=\mathrm{e}^y+x\mathrm{e}^y\,y'$，解出</p><p>$$y'=\frac{\mathrm{e}^y}{1-x\mathrm{e}^y}.$$</p><p>代入 $x=0,y=1$：$y'=\mathrm{e}\approx2.7183$。</p><p>【答案】$\mathrm{e}\approx2.7183$</p><p>【易错点】对 $x\mathrm{e}^y$ 求导漏掉乘积法则或漏掉 $y'$；忘记先确定该点的 $y$ 值。</p>`
        },
        {
          id: "ch7s2q4",
          type: "choice",
          difficulty: 3,
          tags: ["链式法则"],
          style: "期末",
          stem: String.raw`<p>设 $z=f(xy,\,x^2-y^2)$，$f$ 可微，则 $x\dfrac{\partial z}{\partial x}-y\dfrac{\partial z}{\partial y}$ 等于：</p>`,
          options: [
            String.raw`<p>$2(x^2-y^2)f'_1$</p>`,
            String.raw`<p>$2xy\,f'_1$</p>`,
            String.raw`<p>$0$</p>`,
            String.raw`<p>$2(x^2+y^2)f'_2$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>先用树形图写出 $z_x,z_y$，再作线性组合，观察哪些项抵消。</p>`,
          solution: String.raw`<p>【思路】$u=xy$，$v=x^2-y^2$，按链式法则展开后合并。</p><p>【解】$z_x=yf'_1+2xf'_2$，$z_y=xf'_1-2yf'_2$。于是</p><p>$$xz_x-yz_y=xyf'_1+2x^2f'_2-xyf'_1+2y^2f'_2=2(x^2+y^2)f'_2.$$</p><p>【答案】D</p><p>【易错点】$z_y$ 中 $v_y=-2y$ 的负号写错，导致 $f'_2$ 项不抵消或系数出错。</p>`
        },
        {
          id: "ch7s2q5",
          type: "numeric",
          difficulty: 3,
          tags: ["方向导数"],
          style: "期末",
          stem: String.raw`<p>设 $f(x,y)=x^2+xy$，求 $f$ 在点 $(1,1)$ 沿从 $(1,1)$ 指向 $(5,4)$ 的方向的方向导数。（结果用小数/分数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>方向向量先单位化，再与梯度作点积。</p>`,
          solution: String.raw`<p>【思路】可微函数的方向导数 $=\nabla f\cdot\mathbf{e}_l$。</p><p>【解】$f_x=2x+y$，$f_y=x$，故 $\nabla f(1,1)=(3,1)$。方向向量 $(5,4)-(1,1)=(4,3)$，模为 $5$，单位向量 $\left(\dfrac45,\dfrac35\right)$。</p><p>$$\frac{\partial f}{\partial l}=3\cdot\frac45+1\cdot\frac35=\frac{15}{5}=3.$$</p><p>【答案】$3$</p><p>【易错点】方向向量不单位化直接点积得 $15$；梯度分量算错。</p>`
        },
        {
          id: "ch7s2q6",
          type: "choice",
          difficulty: 3,
          tags: ["梯度", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>设 $f(x,y)$ 在点 $P_0$ 可微且 $\nabla f(P_0)\ne\mathbf{0}$，则下列说法正确的是：</p>`,
          options: [
            String.raw`<p>沿梯度方向的方向导数等于 $|\nabla f(P_0)|$</p>`,
            String.raw`<p>梯度方向是过 $P_0$ 的等高线的切线方向</p>`,
            String.raw`<p>沿任何方向的方向导数都为正</p>`,
            String.raw`<p>沿梯度方向的方向导数为 $0$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>方向导数 $=|\nabla f|\cos\theta$，想想 $\theta=0,\pi,\dfrac{\pi}{2}$ 各对应什么。</p>`,
          solution: String.raw`<p>【思路】用公式 $\dfrac{\partial f}{\partial l}=|\nabla f|\cos\theta$ 逐项判断。</p><p>【解】$\theta=0$（沿梯度）时方向导数 $=|\nabla f|$，A 正确、D 错。梯度垂直于等高线而非相切，B 错。$\theta=\pi$ 时方向导数为负，C 错。</p><p>【答案】A</p><p>【易错点】混淆「梯度垂直等高线」与「沿等高线方向导数为零」这两件等价的事。</p>`
        },
        {
          id: "ch7s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["链式法则"],
          style: "考研",
          stem: String.raw`<p>设 $z=f(x,\,xy)$，$f$ 具有二阶连续偏导数，则 $\dfrac{\partial^2 z}{\partial x\,\partial y}$ 等于：</p>`,
          options: [
            String.raw`<p>$xf''_{12}+xyf''_{22}$</p>`,
            String.raw`<p>$xf''_{11}+f'_2+xyf''_{22}$</p>`,
            String.raw`<p>$xf''_{12}+f'_2+xyf''_{22}$</p>`,
            String.raw`<p>$f''_{12}+f'_2+xyf''_{22}$</p>`
          ],
          answer: 2,
          hint: String.raw`<p>先求 $z_x=f'_1+yf'_2$；再对 $y$ 求导时，$yf'_2$ 要用乘积法则。</p>`,
          solution: String.raw`<p>【思路】$u=x$，$v=xy$：$u_y=0$，$v_y=x$。二阶求导时 $f'_1,f'_2$ 仍按链式法则展开。</p><p>【解】$z_x=f'_1+yf'_2$。对 $y$ 求导：</p><p>$$\frac{\partial}{\partial y}f'_1=f''_{11}\cdot0+f''_{12}\cdot x=xf''_{12},$$</p><p>$$\frac{\partial}{\partial y}(yf'_2)=f'_2+y(f''_{21}\cdot0+f''_{22}\cdot x)=f'_2+xyf''_{22}.$$</p><p>相加得 $z_{xy}=xf''_{12}+f'_2+xyf''_{22}$。</p><p>【答案】C</p><p>【易错点】漏掉乘积法则产生的 $f'_2$（选项 A）；把 $f'_1$ 对 $y$ 的导数错写成含 $f''_{11}$ 的项（$u_y=0$）。</p>`
        },
        {
          id: "ch7s2q8",
          type: "numeric",
          difficulty: 4,
          tags: ["隐函数求导"],
          style: "期末",
          stem: String.raw`<p>设方程 $x^2+2y^2+3z^2=6$ 确定隐函数 $z=z(x,y)$，求 $\dfrac{\partial z}{\partial x}+\dfrac{\partial z}{\partial y}$ 在点 $(1,1,1)$ 处的值。（结果用小数/分数值作答）</p>`,
          answer: -1,
          hint: String.raw`<p>令 $F=x^2+2y^2+3z^2-6$，用 $z_x=-F_x/F_z$，$z_y=-F_y/F_z$。</p>`,
          solution: String.raw`<p>【思路】先验证点在曲面上，再套隐函数求导公式。</p><p>【解】$1+2+3=6$，点 $(1,1,1)$ 满足方程。$F_x=2x$，$F_y=4y$，$F_z=6z$，故</p><p>$$z_x=-\frac{2x}{6z}=-\frac{x}{3z},\qquad z_y=-\frac{4y}{6z}=-\frac{2y}{3z}.$$</p><p>在 $(1,1,1)$：$z_x=-\dfrac13$，$z_y=-\dfrac23$，和为 $-1$。</p><p>【答案】$-1$</p><p>【易错点】公式漏负号；$F_y$ 算成 $2y$ 漏掉系数 $2$。</p>`
        },
        {
          id: "ch7s2q9",
          type: "choice",
          difficulty: 5,
          tags: ["隐函数求导", "链式法则"],
          style: "考研",
          stem: String.raw`<p>设 $F(u,v)$ 具有连续偏导数，方程 $F(cx-az,\,cy-bz)=0$ 确定隐函数 $z=z(x,y)$，且 $aF'_1+bF'_2\ne0$（$a,b,c$ 为常数），则 $a\dfrac{\partial z}{\partial x}+b\dfrac{\partial z}{\partial y}$ 等于：</p>`,
          options: [
            String.raw`<p>$0$</p>`,
            String.raw`<p>$c$</p>`,
            String.raw`<p>$a+b$</p>`,
            String.raw`<p>$1$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>方程两边分别对 $x,y$ 求导，解出 $z_x,z_y$ 再作组合。</p>`,
          solution: String.raw`<p>【思路】$u=cx-az$，$v=cy-bz$，注意 $z$ 是 $x,y$ 的函数。</p><p>【解】对 $x$ 求导：$F'_1(c-az_x)+F'_2(-bz_x)=0$，解得 $z_x=\dfrac{cF'_1}{aF'_1+bF'_2}$。对 $y$ 求导：$F'_1(-az_y)+F'_2(c-bz_y)=0$，解得 $z_y=\dfrac{cF'_2}{aF'_1+bF'_2}$。于是</p><p>$$az_x+bz_y=\frac{c(aF'_1+bF'_2)}{aF'_1+bF'_2}=c.$$</p><p>【答案】B</p><p>【易错点】对 $cx-az$ 求导时漏掉 $-az_x$；分母 $aF'_1+bF'_2$ 的系数配错。本题是考研经典的抽象隐函数恒等式。</p>`
        }
      ]
    },
    {
      id: "ch7s3",
      title: "多元函数的极值与条件极值",
      minutes: 40,
      concept: String.raw`<p>选址要让成本最低，用料要让容积最大——这类「最优」问题就是多元函数的极值问题。本节先解决无约束的极值（驻点 + 判别法），再解决有约束的极值（拉格朗日乘数法），最后处理有界闭区域上的最值。它们是一元极值理论的直接推广，但多了「鞍点」与「边界」两个新角色。</p>
<h4>一、无条件极值</h4>
<div class="def"><strong>定义 7.7（极值）</strong> 若在 $P_0$ 的某邻域内恒有 $f(x,y)\le f(P_0)$，称 $f(P_0)$ 为极大值，$P_0$ 为极大值点；反向不等号对应极小值。极值是<strong>局部</strong>概念。</div>
<div class="thm"><strong>定理 7.6（必要条件）</strong> 若 $f$ 在 $P_0$ 处偏导数存在且取得极值，则 $f_x(P_0)=0$，$f_y(P_0)=0$。满足此式的点称为<strong>驻点</strong>。</div>
<p>两个提醒：驻点未必是极值点，如 $z=xy$ 在原点是驻点，但沿 $y=x$ 为正、沿 $y=-x$ 为负，是<strong>鞍点</strong>；极值也可能在偏导不存在的点取得，如 $z=\sqrt{x^2+y^2}$ 在原点取极小值而偏导不存在。</p>
<div class="thm"><strong>定理 7.7（充分条件）</strong> 设 $P_0$ 是驻点，$f$ 在 $P_0$ 某邻域内有二阶连续偏导数，记 $A=f_{xx}(P_0)$，$B=f_{xy}(P_0)$，$C=f_{yy}(P_0)$，$\Delta=AC-B^2$，则：</div>
<table><thead><tr><th>判别式</th><th>结论</th></tr></thead><tbody><tr><td>$\Delta>0$ 且 $A<0$</td><td>极大值</td></tr><tr><td>$\Delta>0$ 且 $A>0$</td><td>极小值</td></tr><tr><td>$\Delta<0$</td><td>不是极值（鞍点）</td></tr><tr><td>$\Delta=0$</td><td>判别法失效，需另行讨论</td></tr></tbody></table>
<p>例如 $f=x^3+y^3-3xy$：驻点 $(0,0)$ 处 $\Delta=-9<0$ 非极值；$(1,1)$ 处 $A=C=6,B=-3,\Delta=27>0,A>0$，取极小值 $-1$。$\Delta=0$ 时两种可能都有：$z=x^4+y^4$ 原点极小，$z=x^4-y^4$ 原点非极值。</p>
<h4>二、有界闭区域上的最值</h4>
<div class="thm"><strong>定理 7.8（最值存在性）</strong> 有界闭区域上的连续函数必取得最大值与最小值。</div>
<p>最值候选只有三类：<strong>区域内部的驻点</strong>、内部偏导不存在的点、<strong>边界上的最值点</strong>。边界处理：把边界方程代入化为一元函数求最值，或用拉格朗日乘数法。最后比较所有候选点的函数值。</p>
<div class="warn"><strong>易错警示</strong> 求闭区域最值只算内部驻点是高频丢分点——最值常在边界取得；反之，求「极值」时不要把边界点算进去（极值是内点概念）。</div>
<h4>三、拉格朗日乘数法（条件极值）</h4>
<p>求 $f(x,y)$ 在约束 $\varphi(x,y)=0$ 下的极值：构造 $L(x,y,\lambda)=f(x,y)+\lambda\varphi(x,y)$，解方程组 $L_x=0$，$L_y=0$，$L_\lambda=0$（即 $\varphi=0$）。几何意义：极值点处 $f$ 的等高线与约束曲线相切，两梯度平行，$\nabla f=-\lambda\nabla\varphi$。</p>
<div class="method"><strong>解题套路（应试模板）</strong><ol><li>明确目标函数 $f$ 与约束，并把约束整理成 $\varphi=0$；</li><li>写 $L=f+\lambda\varphi$，列出三个方程；</li><li>由前两式消去 $\lambda$，得到 $x,y$ 的关系，再联立约束解出候选点；</li><li>代入 $f$ 比较大小；实际应用题（体积、成本）常可由问题本身断定最大/最小，无需二阶判别。</li></ol></div>
<p>典型应用：几何题（定表面积求最大体积、曲面上离原点最近/最远点）；经济题（定产量求最小成本、定预算求最大产量）。多个约束就引入多个乘数：$L=f+\lambda_1\varphi_1+\lambda_2\varphi_2$。</p>
<div class="tip"><strong>直觉理解</strong> 沿约束曲线走，若 $f$ 还在增大，说明没到最优；最优点处「沿约束走不动」，即 $f$ 的梯度与约束曲线垂直——这正是两梯度平行的含义。</div>`,
      examples: [
        {
          title: "例1 求无条件极值（完整判别流程）",
          problem: String.raw`<p>求函数 $f(x,y)=x^3-y^3+3x^2+3y^2-9x$ 的极值。</p>`,
          solution: String.raw`<p>【分析】三步：解驻点方程组 → 求 $A,B,C$ → 用 $AC-B^2$ 逐点判别。</p><p>【解】$f_x=3x^2+6x-9=3(x+3)(x-1)$，$f_y=-3y^2+6y=-3y(y-2)$。令其为零得 $x=1$ 或 $-3$，$y=0$ 或 $2$，共四个驻点：$(1,0),(1,2),(-3,0),(-3,2)$。</p><p>$A=f_{xx}=6x+6$，$B=f_{xy}=0$，$C=f_{yy}=-6y+6$。</p><p>$(1,0)$：$A=12,C=6,\Delta=72>0,A>0$，极小值 $f(1,0)=1+3-9=-5$；</p><p>$(1,2)$：$A=12,C=-6,\Delta=-72<0$，非极值；</p><p>$(-3,0)$：$A=-12,C=6,\Delta=-72<0$，非极值；</p><p>$(-3,2)$：$A=-12,C=-6,\Delta=72>0,A<0$，极大值 $f(-3,2)=-27-8+27+12+27=31$。</p><p>【点评】驻点要解「全」：两个方程各自的根要两两组合；每个驻点都要判别，不能只算一个。</p>`
        },
        {
          title: "例2 有界闭区域上的最大值与最小值",
          problem: String.raw`<p>求 $z=x^2y(4-x-y)$ 在由直线 $x+y=6$、$x$ 轴、$y$ 轴围成的闭三角形区域 $D$ 上的最大值与最小值。</p>`,
          solution: String.raw`<p>【分析】内部驻点 + 三条边界分别求最值，最后比较。</p><p>【解】展开 $z=4x^2y-x^3y-x^2y^2$。</p><p>(1) 内部：$z_x=xy(8-3x-2y)$，$z_y=x^2(4-x-2y)$。内部 $x>0,y>0$，解 $8-3x-2y=0$ 与 $4-x-2y=0$：相减得 $x=2$，代回得 $y=1$。点 $(2,1)$ 在 $D$ 内（$2+1<6$），$z(2,1)=4\cdot1\cdot1=4$。</p><p>(2) 边界 $x=0$ 或 $y=0$：$z=0$。</p><p>(3) 边界 $x+y=6$：$4-x-y=-2$，$z=-2x^2(6-x)=2x^3-12x^2$，$x\in[0,6]$。令 $g'(x)=6x^2-24x=6x(x-4)=0$ 得 $x=4$，$g(4)=-64$；端点 $g(0)=g(6)=0$。</p><p>比较：最大值 $4$（在 $(2,1)$），最小值 $-64$（在 $(4,2)$）。</p><p>【点评】斜边界用「代入消元化一元」最稳妥；边界上的驻点与端点都要算。漏掉斜边界就会错把最小值当成 $0$。</p>`
        },
        {
          title: "例3 拉格朗日乘数法：椭圆上离原点最近与最远的点",
          problem: String.raw`<p>求椭圆 $x^2+4y^2=4$ 上离原点最近与最远的点。</p>`,
          solution: String.raw`<p>【分析】距离含根号不便求导，改求距离平方 $f=x^2+y^2$ 的条件极值，约束 $\varphi=x^2+4y^2-4=0$。</p><p>【解】构造 $L=x^2+y^2+\lambda(x^2+4y^2-4)$：</p><p>$$L_x=2x(1+\lambda)=0,\quad L_y=2y(1+4\lambda)=0,\quad x^2+4y^2=4.$$</p><p>若 $x\ne0$，则 $\lambda=-1$，代入第二式得 $-6y=0$，$y=0$，约束给出 $x=\pm2$，$f=4$；若 $y\ne0$，则 $\lambda=-\dfrac14$，第一式给出 $x=0$，约束给出 $y=\pm1$，$f=1$。（$x=y=0$ 不满足约束。）</p><p>比较得：最远点 $(\pm2,0)$，距离 $2$；最近点 $(0,\pm1)$，距离 $1$。</p><p>【点评】分类讨论「$x=0$ 还是 $\lambda$ 取特定值」是解拉格朗日方程组的标准动作；目标函数可换成单调等价的简化形式（距离 → 距离平方）。</p>`
        }
      ],
      exercises: [
        {
          id: "ch7s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["无条件极值", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>设 $f(x,y)$ 在点 $(x_0,y_0)$ 处偏导数存在且取得极值，则必有：</p>`,
          options: [
            String.raw`<p>$AC-B^2>0$（其中 $A=f_{xx},B=f_{xy},C=f_{yy}$）</p>`,
            String.raw`<p>$f_{xx}(x_0,y_0)>0$</p>`,
            String.raw`<p>$f(x_0,y_0)=0$</p>`,
            String.raw`<p>$f_x(x_0,y_0)=0$ 且 $f_y(x_0,y_0)=0$</p>`
          ],
          answer: 3,
          hint: String.raw`<p>这是极值的必要条件：可导的极值点一定是驻点。</p>`,
          solution: String.raw`<p>【思路】极值必要条件只保证一阶偏导为零。</p><p>【解】D 是定理 7.6 的内容。A 是充分判别法的一部分，不是必要条件（$x^4+y^4$ 原点极小但 $\Delta=0$）；B 错，极大值处 $f_{xx}<0$；C 错，极值大小与 $0$ 无关。</p><p>【答案】D</p><p>【易错点】把充分条件当必要条件；忘记「偏导存在」这一前提。</p>`
        },
        {
          id: "ch7s3q2",
          type: "choice",
          difficulty: 2,
          tags: ["无条件极值"],
          style: "期末",
          stem: String.raw`<p>函数 $f(x,y)=x^2+xy+y^2-3x$ 的驻点是：</p>`,
          options: [
            String.raw`<p>$(1,1)$</p>`,
            String.raw`<p>$(2,-1)$</p>`,
            String.raw`<p>$(-2,1)$</p>`,
            String.raw`<p>$(3,0)$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>解方程组 $f_x=0$，$f_y=0$。</p>`,
          solution: String.raw`<p>【思路】驻点即两个一阶偏导同时为零的点。</p><p>【解】$f_x=2x+y-3=0$，$f_y=x+2y=0$。由第二式 $x=-2y$，代入第一式：$-4y+y=3$，得 $y=-1$，$x=2$。驻点 $(2,-1)$。</p><p>【答案】B</p><p>【易错点】解二元一次方程组时代错符号；只令一个偏导为零。</p>`
        },
        {
          id: "ch7s3q3",
          type: "numeric",
          difficulty: 3,
          tags: ["无条件极值"],
          style: "期末",
          stem: String.raw`<p>求函数 $f(x,y)=x^3+y^3-3xy$ 的极小值。（结果用小数/分数值作答）</p>`,
          answer: -1,
          hint: String.raw`<p>先求全部驻点，再用 $AC-B^2$ 判别，只对极小值点求函数值。</p>`,
          solution: String.raw`<p>【思路】驻点方程 $y=x^2$ 与 $x=y^2$ 联立。</p><p>【解】$f_x=3x^2-3y=0$，$f_y=3y^2-3x=0$，得 $y=x^2$，$x=x^4$，故 $x=0$ 或 $1$，驻点 $(0,0),(1,1)$。$A=6x$，$B=-3$，$C=6y$。</p><p>$(0,0)$：$\Delta=0-9=-9<0$，非极值；$(1,1)$：$\Delta=36-9=27>0$，$A=6>0$，极小值 $f(1,1)=1+1-3=-1$。</p><p>【答案】$-1$</p><p>【易错点】漏掉驻点 $(0,0)$ 的判别；把鞍点处的函数值 $0$ 当作极值。</p>`
        },
        {
          id: "ch7s3q4",
          type: "choice",
          difficulty: 3,
          tags: ["无条件极值", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>点 $(0,0)$ 是函数 $z=xy$ 的：</p>`,
          options: [
            String.raw`<p>极小值点</p>`,
            String.raw`<p>极大值点</p>`,
            String.raw`<p>驻点但不是极值点</p>`,
            String.raw`<p>偏导数不存在的点</p>`
          ],
          answer: 2,
          hint: String.raw`<p>算 $A,B,C$ 与 $AC-B^2$，或沿 $y=x$ 与 $y=-x$ 观察函数值符号。</p>`,
          solution: String.raw`<p>【思路】驻点判别或直接看邻域内符号。</p><p>【解】$z_x=y$，$z_y=x$，原点为驻点。$A=0,B=1,C=0$，$\Delta=-1<0$，非极值。直观上沿 $y=x$ 有 $z=x^2>0$，沿 $y=-x$ 有 $z=-x^2<0$，原点任意邻域内函数值有正有负，是鞍点。</p><p>【答案】C</p><p>【易错点】认为驻点必是极值点——这是多元与一元最大的差别之一。</p>`
        },
        {
          id: "ch7s3q5",
          type: "numeric",
          difficulty: 3,
          tags: ["条件极值"],
          style: "期末",
          stem: String.raw`<p>求 $f(x,y)=x^2+y^2$ 在约束 $x+y=1$ 下的最小值。（结果用小数/分数值作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>拉格朗日乘数法，或把 $y=1-x$ 代入化为一元二次函数。</p>`,
          solution: String.raw`<p>【思路】两种方法都应掌握，互相验证。</p><p>【解】法一（代入）：$f=x^2+(1-x)^2=2x^2-2x+1$，在 $x=\dfrac12$ 取最小值 $\dfrac12$。法二（拉格朗日）：$L=x^2+y^2+\lambda(x+y-1)$，$L_x=2x+\lambda=0$，$L_y=2y+\lambda=0$，得 $x=y$，联立约束得 $x=y=\dfrac12$，$f=\dfrac12$。</p><p>【答案】$0.5$</p><p>【易错点】把约束下的最小值与无条件极值混淆（无条件时原点最小值为 $0$，但原点不满足约束）。</p>`
        },
        {
          id: "ch7s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["无条件极值", "概念辨析"],
          style: "概念",
          stem: String.raw`<p>设 $(x_0,y_0)$ 是 $f$ 的驻点，且在该点 $AC-B^2=0$，则：</p>`,
          options: [
            String.raw`<p>可能是极值点也可能不是，需另行讨论</p>`,
            String.raw`<p>一定是极值点</p>`,
            String.raw`<p>一定不是极值点</p>`,
            String.raw`<p>一定是极小值点</p>`
          ],
          answer: 0,
          hint: String.raw`<p>想想 $z=x^4+y^4$ 与 $z=x^4-y^4$ 在原点的表现。</p>`,
          solution: String.raw`<p>【思路】$\Delta=0$ 是判别法的「盲区」。</p><p>【解】$z=x^4+y^4$：原点驻点，$A=B=C=0$，$\Delta=0$，但 $z\ge0$ 原点极小；$z=x^4-y^4$：同样 $\Delta=0$，沿 $x$ 轴为正、沿 $y$ 轴为负，非极值。故两种可能都有。</p><p>【答案】A</p><p>【易错点】把 $\Delta=0$ 误判为「非极值」；正确做法是回到定义分析邻域内符号。</p>`
        },
        {
          id: "ch7s3q7",
          type: "numeric",
          difficulty: 4,
          tags: ["闭区域最值"],
          style: "考研",
          stem: String.raw`<p>求 $f(x,y)=x^2+y^2-xy-x-y$ 在闭区域 $D=\{(x,y)\mid x\ge0,\ y\ge0,\ x+y\le1\}$ 上的最小值。（结果用小数/分数值作答）</p>`,
          answer: -0.75,
          hint: String.raw`<p>先看内部有无驻点，再逐条边界（$x=0$、$y=0$、$x+y=1$）化一元求最值。</p>`,
          solution: String.raw`<p>【思路】内部驻点 + 三条边界，比较全部候选值。</p><p>【解】$f_x=2x-y-1$，$f_y=2y-x-1$，联立解得唯一驻点 $(1,1)$，但 $1+1=2>1$，不在 $D$ 内，故内部无候选。</p><p>边界 $x=0$：$f=y^2-y$，$y\in[0,1]$，最小值 $-\dfrac14$（$y=\dfrac12$）；边界 $y=0$ 对称，最小值 $-\dfrac14$。</p><p>边界 $x+y=1$：代 $y=1-x$，$f=3x^2-3x$，$x\in[0,1]$，在 $x=\dfrac12$ 取最小值 $-\dfrac34$；端点值均为 $0$。</p><p>比较得最小值 $-\dfrac34=-0.75$，在 $\left(\dfrac12,\dfrac12\right)$ 取得。</p><p>【答案】$-0.75$</p><p>【易错点】驻点不在区域内仍代入计算；斜边界忘记代入消元；漏比端点。</p>`
        },
        {
          id: "ch7s3q8",
          type: "choice",
          difficulty: 4,
          tags: ["拉格朗日乘数法"],
          style: "期末",
          stem: String.raw`<p>用铁皮做一个<strong>无盖</strong>长方体水箱，要求表面积（底面 + 四个侧面）为 $12$，则水箱容积的最大值为：</p>`,
          options: [
            String.raw`<p>$8$</p>`,
            String.raw`<p>$4$</p>`,
            String.raw`<p>$2$</p>`,
            String.raw`<p>$6$</p>`
          ],
          answer: 1,
          hint: String.raw`<p>设底面边长 $x$、高 $h$，约束 $x^2+4xh=12$，把容积化成一元函数求最值。</p>`,
          solution: String.raw`<p>【思路】由对称性底面取正方形（也可用拉格朗日法严格证明），设底边 $x$、高 $h$。</p><p>【解】约束 $x^2+4xh=12$，得 $h=\dfrac{12-x^2}{4x}$。容积</p><p>$$V=x^2h=\frac{x(12-x^2)}{4}=3x-\frac{x^3}{4},\quad 0<x<2\sqrt3.$$</p><p>$V'=3-\dfrac{3x^2}{4}=0$ 得 $x=2$，此时 $h=\dfrac{12-4}{8}=1$，$V=4$。$V''=-\dfrac{3x}{2}<0$，确为最大值。</p><p>【答案】B</p><p>【易错点】「无盖」漏算或多算一个面（有盖时约束为 $2x^2+4xh=12$，答案不同）；求出 $x$ 后忘记回代求 $h$。</p>`
        },
        {
          id: "ch7s3q9",
          type: "choice",
          difficulty: 5,
          tags: ["闭区域最值"],
          style: "考研",
          stem: String.raw`<p>函数 $f(x,y)=x^2+2y^2-x^2y^2$ 在闭区域 $D=\{(x,y)\mid x^2+y^2\le4,\ y\ge0\}$ 上的最大值与最小值分别为：</p>`,
          options: [
            String.raw`<p>$8$ 与 $0$</p>`,
            String.raw`<p>$4$ 与 $0$</p>`,
            String.raw`<p>$8$ 与 $-1$</p>`,
            String.raw`<p>$4$ 与 $-1$</p>`
          ],
          answer: 0,
          hint: String.raw`<p>内部驻点、直径边 $y=0$、半圆弧 $x^2+y^2=4$ 三部分逐一讨论；圆弧上代入 $x^2=4-y^2$ 化一元。</p>`,
          solution: String.raw`<p>【思路】闭区域最值三板块：内部驻点、直线边界、曲线边界。</p><p>【解】(1) 内部：$f_x=2x(1-y^2)=0$，$f_y=2y(2-x^2)=0$。解得 $(0,0)$（$f=0$）与 $(\pm\sqrt2,1)$（在 $D$ 内，$f=2+2-2=2$）。</p><p>(2) 直径边 $y=0$，$x\in[-2,2]$：$f=x^2\in[0,4]$。</p><p>(3) 半圆弧 $x^2+y^2=4$，$y\in[0,2]$：代入 $x^2=4-y^2$，$f=y^4-3y^2+4$。令 $t=y^2\in[0,4]$，$g(t)=t^2-3t+4$ 在 $t=\dfrac32$ 取最小值 $\dfrac74$，端点 $g(0)=4$，$g(4)=8$。</p><p>汇总所有候选：最大 $8$（在 $(0,2)$），最小 $0$（在 $(0,0)$）。</p><p>【答案】A</p><p>【易错点】漏掉半圆弧边界（会误选最大 $4$）；圆弧上换元后忘记 $t$ 的范围是 $[0,4]$；内部驻点漏解 $(\pm\sqrt2,1)$。</p>`
        }
      ]
    }
  ]
});