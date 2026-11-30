window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: "ch1",
  order: 1,
  title: "函数、极限与连续",
  intro: String.raw`<p>本章是全书的起点：先回顾函数的语言，再建立高等数学最核心的概念——极限，最后用极限刻画连续。导数、积分、级数全部建立在极限之上，学透本章，后面各章才有根基。</p>`,
  sections: [
    {
      id: "ch1s1",
      title: "函数与预备知识",
      minutes: 40,
      concept: String.raw`<p>函数是描述变量依赖关系的语言。高等数学研究「变化的趋势」，本节梳理后续反复用到的函数知识，并补充极坐标。</p>
<div class="def"><strong>定义 1.1（函数）</strong> 设 $D$ 为非空实数集。若对 $D$ 中每个 $x$，按法则 $f$ 有唯一实数 $y$ 与之对应，则称 $f$ 为 $D$ 上的函数，记 $y=f(x)$。$D$ 为定义域，全体函数值构成值域。</div>
<p>函数由<strong>定义域</strong>与<strong>对应法则</strong>两要素决定。求定义域规则：分母不为零；偶次根号内非负；对数真数大于零。例如 $f(x)=\frac{\sqrt{x-1}}{x-2}$ 要求 $x \ge 1$ 且 $x \ne 2$，定义域为 $[1,2)$ 与 $(2,+\infty)$ 的并。</p>
<div class="def"><strong>定义 1.2（复合函数）</strong> 设 $y=f(u)$，$u=g(x)$，且 $g$ 的值域含于 $f$ 的定义域，则 $y=f(g(x))$ 为复合函数，$u$ 为中间变量。</div>
<p>如 $y=\sqrt{1-x^2}$ 由 $y=\sqrt{u}$ 与 $u=1-x^2$ 复合而成。分解要<strong>由外向内逐层剥开</strong>，这是链式法则求导的基本功。</p>
<div class="def"><strong>定义 1.3（反函数）</strong> 若 $f$ 一一对应（单调函数必满足），则由 $y=f(x)$ 可唯一解出 $x=f^{-1}(y)$，称反函数，习惯改写为 $y=f^{-1}(x)$。</div>
<p>图像关于直线 $y=x$ 对称，如 $y=\mathrm{e}^x$ 与 $y=\ln x$。求法：解出 $x$，交换 $x,y$，注明定义域（原函数的值域）。</p>
<h4>基本初等函数</h4>
<p>五类基本初等函数（图像与性质须熟记）：</p>
<table>
<thead><tr><th>类别</th><th>形式</th><th>关键性质</th></tr></thead>
<tbody>
<tr><td>幂函数</td><td>$y=x^{\alpha}$</td><td>都过 $(1,1)$</td></tr>
<tr><td>指数函数</td><td>$y=a^x\ (a>0,a\ne 1)$</td><td>过 $(0,1)$，值域 $(0,+\infty)$</td></tr>
<tr><td>对数函数</td><td>$y=\log_a x$</td><td>过 $(1,0)$，与指数函数互为反函数</td></tr>
<tr><td>三角函数</td><td>$\sin x,\cos x,\tan x$</td><td>$\sin x,\cos x$ 周期 $2\pi$、有界；$\tan x$ 周期 $\pi$</td></tr>
<tr><td>反三角函数</td><td>$\arcsin x,\arctan x$</td><td>$\arcsin x$ 值域 $[-\pi/2,\pi/2]$；$\arctan x$ 值域 $(-\pi/2,\pi/2)$</td></tr>
</tbody>
</table>
<h4>常用三角公式与不等式</h4>
<ul>
<li>平方关系：$\sin^2 x+\cos^2 x=1$；</li>
<li>二倍角：$\sin 2x=2\sin x\cos x$，$\cos 2x=1-2\sin^2 x=2\cos^2 x-1$；</li>
<li>半角变形：$1-\cos x=2\sin^2\frac{x}{2}$（求极限极常用）；</li>
<li>和差角：$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$，$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$。</li>
</ul>
<p>常用不等式：$|a+b| \le |a|+|b|$；$|ab| \le \frac{a^2+b^2}{2}$；$|\sin x| \le |x|$（下节证重要极限用）。</p>
<h4>极坐标简介</h4>
<p>点也可用距离 $r$ 与夹角 $\theta$ 描述，记 $(r,\theta)$，换算关系：</p>
<p>$$x=r\cos\theta,\quad y=r\sin\theta,\quad r^2=x^2+y^2.$$</p>
<p>如 $r=2\cos\theta$ 即 $x^2+y^2=2x$，是圆心 $(1,0)$、半径 $1$ 的圆。极坐标将用于圆域上的二重积分。</p>
<div class="warn"><strong>易错警示</strong> 判断同一函数须核对定义域与法则：$\sqrt{x^2}=|x|$ 与 $x$ 不同；$\ln x^2$ 与 $2\ln x$ 定义域不同。复合函数定义域由内外层共同约束。</div>`,
      examples: [
        {
          title: "例1 求函数的定义域",
          problem: String.raw`<p>求函数 $f(x)=\sqrt{4-x^2}+\ln(x-1)$ 的定义域。</p>`,
          solution: String.raw`<p>【分析】函数由两项相加而成，定义域是使两项同时有意义的 $x$ 的公共部分，即分别求约束再取交集。</p>
<p>【解】根式要求 $4-x^2 \ge 0$，即 $x^2 \le 4$，解得 $-2 \le x \le 2$。</p>
<p>对数要求真数 $x-1>0$，即 $x>1$。</p>
<p>两者取交集：$1 < x \le 2$。故定义域为 $(1,2]$。</p>
<p>【点评】注意端点：$x=2$ 时根式为 $0$，有意义，应取闭端；$x=1$ 时真数为 $0$，无意义，应取开端。端点开闭是定义域题最常见的失分点。</p>`
        },
        {
          title: "例2 由复合关系求函数表达式",
          problem: String.raw`<p>已知 $f(x+1)=x^2+2x$，求 $f(x)$ 与 $f(x-1)$。</p>`,
          solution: String.raw`<p>【分析】已知的是 $f$ 作用在 $x+1$ 上的结果，要把右边整理成关于「$x+1$」的表达式，或换元。</p>
<p>【解】配凑法：$x^2+2x=(x+1)^2-1$，所以 $f(x+1)=(x+1)^2-1$。把 $x+1$ 看作整体，即得 $f(x)=x^2-1$。</p>
<p>（换元法：令 $t=x+1$，则 $x=t-1$，代入得 $f(t)=(t-1)^2+2(t-1)=t^2-1$，结论相同。）</p>
<p>于是 $f(x-1)=(x-1)^2-1=x^2-2x$。</p>
<p>【点评】「配凑」与「换元」是处理抽象函数表达式的两大通法。求出 $f(x)$ 后代入任何表达式都直接替换自变量即可。</p>`
        },
        {
          title: "例3 求反函数",
          problem: String.raw`<p>求函数 $y=1+\ln(x+2)$ 的反函数，并写出其定义域。</p>`,
          solution: String.raw`<p>【分析】原函数定义域为 $x>-2$，值域为全体实数（对数函数的值域是全体实数，向上平移 $1$ 个单位后仍是全体实数），故反函数存在且定义域为全体实数。按「解出 $x$，交换字母」两步走。</p>
<p>【解】由 $y=1+\ln(x+2)$ 得 $\ln(x+2)=y-1$，两边取指数：$x+2=\mathrm{e}^{y-1}$，即 $x=\mathrm{e}^{y-1}-2$。</p>
<p>交换 $x,y$，得反函数 $y=\mathrm{e}^{x-1}-2$，定义域为全体实数。</p>
<p>【点评】验证：原函数过点 $(-1,1)$（因 $\ln 1=0$），反函数应过 $(1,-1)$：代入 $x=1$ 得 $\mathrm{e}^0-2=-1$，吻合。反函数定义域等于原函数值域，这一点必须写明。</p>`
        }
      ],
      exercises: [
        {
          id: "ch1s1q1",
          type: "choice",
          difficulty: 1,
          tags: ["函数概念"],
          style: "概念",
          stem: String.raw`<p>下列各对函数中，表示同一函数的是（　）</p>`,
          options: [
            String.raw`$f(x)=x$ 与 $g(x)=(\sqrt{x})^2$`,
            String.raw`$f(x)=\ln x^2$ 与 $g(x)=2\ln x$`,
            String.raw`$f(x)=x$ 与 $g(x)=\sqrt{x^2}$`,
            String.raw`$f(x)=x$ 与 $g(x)=\sqrt[3]{x^3}$`
          ],
          answer: 3,
          hint: String.raw`<p>同一函数要求定义域与对应法则完全一致，逐项核对这两点。</p>`,
          solution: String.raw`<p>【思路】逐个检查定义域与化简后的对应法则。</p>
<p>【解】A：$g(x)=(\sqrt{x})^2$ 要求 $x \ge 0$，定义域与 $f$ 不同，排除。</p>
<p>B：$f(x)=\ln x^2$ 的定义域为 $x \ne 0$，而 $g(x)=2\ln x$ 要求 $x>0$，定义域不同，排除。</p>
<p>C：$\sqrt{x^2}=|x|$，当 $x<0$ 时与 $f(x)=x$ 不相等，对应法则不同，排除。</p>
<p>D：$\sqrt[3]{x^3}=x$ 对一切实数成立，定义域与法则都相同，是同一函数。</p>
<p>【答案】D</p>
<p>【易错点】偶次根式化简要带绝对值：$\sqrt{x^2}=|x|$；奇次根式则 $\sqrt[3]{x^3}=x$。对数恒等式 $\ln x^2=2\ln x$ 只在 $x>0$ 时成立。</p>`
        },
        {
          id: "ch1s1q2",
          type: "choice",
          difficulty: 2,
          tags: ["定义域"],
          style: "期末",
          stem: String.raw`<p>函数 $f(x)=\dfrac{\sqrt{x-1}}{x-2}$ 的定义域是（　）</p>`,
          options: [
            String.raw`$[1,+\infty)$`,
            String.raw`$(1,+\infty)$`,
            String.raw`$[1,2)$ 与 $(2,+\infty)$ 的并`,
            String.raw`$(1,2)$ 与 $(2,+\infty)$ 的并`
          ],
          answer: 2,
          hint: String.raw`<p>根号内非负、分母不为零，两个条件取交集，注意端点 $x=1$ 是否可取。</p>`,
          solution: String.raw`<p>【思路】列出全部约束再求公共部分。</p>
<p>【解】根式要求 $x-1 \ge 0$，即 $x \ge 1$；分母要求 $x-2 \ne 0$，即 $x \ne 2$。</p>
<p>合并得 $x \ge 1$ 且 $x \ne 2$，即 $[1,2)$ 与 $(2,+\infty)$ 的并。</p>
<p>【答案】C</p>
<p>【易错点】$x=1$ 时分子为 $0$、分母为 $-1$，函数值为 $0$，完全有意义，左端点必须取闭；漏掉 $x \ne 2$ 或误开 $x=1$ 都是典型错误。</p>`
        },
        {
          id: "ch1s1q3",
          type: "numeric",
          difficulty: 2,
          tags: ["函数概念"],
          style: "期末",
          stem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} x+1, & x \ge 0 \\ x^2, & x < 0 \end{cases}$$</p><p>求 $f(f(-2))$ 的值。（结果用数值作答）</p>`,
          answer: 5,
          hint: String.raw`<p>由内向外逐层计算，每层先判断自变量落在哪一段。</p>`,
          solution: String.raw`<p>【思路】分段函数求值：先看自变量范围，选对应表达式。</p>
<p>【解】内层：$-2<0$，用第二段，$f(-2)=(-2)^2=4$。</p>
<p>外层：$4 \ge 0$，用第一段，$f(4)=4+1=5$。</p>
<p>【答案】5</p>
<p>【易错点】外层自变量是内层的输出 $4$，不是原来的 $-2$；分段点 $x=0$ 属于第一段（$x \ge 0$），要看清等号在哪边。</p>`
        },
        {
          id: "ch1s1q4",
          type: "numeric",
          difficulty: 2,
          tags: ["三角公式"],
          style: "期末",
          stem: String.raw`<p>求函数 $y=2\cos\left(3x-\dfrac{\pi}{4}\right)$ 的最小正周期。（结果用小数作答，保留四位小数）</p>`,
          answer: 2.0944,
          tolerance: 0.001,
          hint: String.raw`<p>形如 $A\cos(\omega x+\varphi)$ 的函数，最小正周期为 $2\pi/|\omega|$，与振幅、初相无关。</p>`,
          solution: String.raw`<p>【思路】周期只由 $x$ 的系数 $\omega$ 决定。</p>
<p>【解】这里 $\omega=3$，故最小正周期 $T=\dfrac{2\pi}{3} \approx 2.0944$。</p>
<p>【答案】2.0944（即 $2\pi/3$）</p>
<p>【易错点】振幅 $2$ 与初相 $-\pi/4$ 都不影响周期；$\tan$ 型函数的周期是 $\pi/|\omega|$ 而不是 $2\pi/|\omega|$，不要混淆。</p>`
        },
        {
          id: "ch1s1q5",
          type: "choice",
          difficulty: 3,
          tags: ["三角公式"],
          style: "期末",
          stem: String.raw`<p>$\sin 15^\circ$ 的值等于（　）</p>`,
          options: [
            String.raw`$\dfrac{\sqrt{6}-\sqrt{2}}{4}$`,
            String.raw`$\dfrac{\sqrt{6}+\sqrt{2}}{4}$`,
            String.raw`$\dfrac{\sqrt{6}-\sqrt{2}}{2}$`,
            String.raw`$\dfrac{\sqrt{2}-\sqrt{6}}{4}$`
          ],
          answer: 0,
          hint: String.raw`<p>把 $15^\circ$ 写成 $45^\circ-30^\circ$，用差角公式展开。</p>`,
          solution: String.raw`<p>【思路】非特殊角拆成特殊角的和差。</p>
<p>【解】$\sin 15^\circ=\sin(45^\circ-30^\circ)=\sin 45^\circ\cos 30^\circ-\cos 45^\circ\sin 30^\circ$</p>
<p>$=\dfrac{\sqrt{2}}{2}\cdot\dfrac{\sqrt{3}}{2}-\dfrac{\sqrt{2}}{2}\cdot\dfrac{1}{2}=\dfrac{\sqrt{6}-\sqrt{2}}{4}$。</p>
<p>【答案】A</p>
<p>【易错点】差角公式中间是减号，写成加号就得到 $\sin 75^\circ$ 的值（选项 B）；两个 $\dfrac{\sqrt{2}}{2}$ 相乘分母是 $4$ 不是 $2$（选项 C）。</p>`
        },
        {
          id: "ch1s1q6",
          type: "fill",
          difficulty: 3,
          tags: ["定义域"],
          style: "期末",
          stem: String.raw`<p>函数 $y=x^2-2x+3$ 在区间 $[0,3]$ 上的值域为______。（用区间作答）</p>`,
          answer: ["[2,6]"],
          hint: String.raw`<p>配方找顶点，再比较顶点与两端点处的函数值。</p>`,
          solution: String.raw`<p>【思路】闭区间上二次函数的最值在顶点或端点取得。</p>
<p>【解】配方：$y=(x-1)^2+2$，顶点 $x=1$ 落在 $[0,3]$ 内，最小值 $y(1)=2$。</p>
<p>端点值：$y(0)=3$，$y(3)=9-6+3=6$，最大值为 $6$。</p>
<p>函数连续，值域为 $[2,6]$。</p>
<p>【答案】[2,6]</p>
<p>【易错点】只代端点得 $[3,6]$，漏掉区间内部的顶点最小值 $2$；顶点在区间外时才可只比端点。</p>`
        },
        {
          id: "ch1s1q7",
          type: "choice",
          difficulty: 4,
          tags: ["定义域", "复合函数"],
          style: "考研",
          stem: String.raw`<p>设函数 $f(x)$ 的定义域为 $[0,1]$，常数 $a$ 满足 $0&lt;a<\dfrac{1}{2}$，则函数 $f(x+a)+f(x-a)$ 的定义域为（　）</p>`,
          options: [
            String.raw`$[-a,\ 1+a]$`,
            String.raw`$[0,\ 1]$`,
            String.raw`$[a,\ 1-a]$`,
            String.raw`$[a,\ 1]$`
          ],
          answer: 2,
          hint: String.raw`<p>两个复合项各自给出一个关于 $x$ 的不等式组，定义域是它们的交集。</p>`,
          solution: String.raw`<p>【思路】$f(\text{整体})$ 有意义当且仅当「整体」落在 $f$ 的定义域 $[0,1]$ 内。</p>
<p>【解】由 $f(x+a)$ 有意义：$0 \le x+a \le 1$，即 $-a \le x \le 1-a$。</p>
<p>由 $f(x-a)$ 有意义：$0 \le x-a \le 1$，即 $a \le x \le 1+a$。</p>
<p>取交集：因 $0&lt;a<\dfrac{1}{2}$，有 $a>-a$ 且 $1-a<1+a$，故交集为 $[a,\ 1-a]$（条件保证 $a<1-a$，区间非空）。</p>
<p>【答案】C</p>
<p>【易错点】把两个范围取并集（得选项 A）；或忽略 $a$ 的范围导致区间为空。抽象函数定义域问题一律「整体代入原定义域」。</p>`
        },
        {
          id: "ch1s1q8",
          type: "numeric",
          difficulty: 4,
          tags: ["极坐标"],
          style: "期末",
          stem: String.raw`<p>极坐标曲线 $r=4\sin\theta$ 所围成的图形的面积是多少？（结果用小数作答，保留四位小数）</p>`,
          answer: 12.5664,
          tolerance: 0.001,
          hint: String.raw`<p>两边同乘 $r$，利用 $r^2=x^2+y^2$、$r\sin\theta=y$ 化为直角坐标方程，识别曲线形状。</p>`,
          solution: String.raw`<p>【思路】先识别曲线，再用初等几何求面积。</p>
<p>【解】$r=4\sin\theta$ 两边乘 $r$：$r^2=4r\sin\theta$，即 $x^2+y^2=4y$。</p>
<p>配方：$x^2+(y-2)^2=4$，这是圆心 $(0,2)$、半径 $2$ 的圆。</p>
<p>面积 $S=\pi\cdot 2^2=4\pi \approx 12.5664$。</p>
<p>【答案】12.5664（即 $4\pi$）</p>
<p>【易错点】把半径误认为 $4$（系数是直径）；$r=a\sin\theta$ 与 $r=a\cos\theta$ 都表示半径 $a/2$ 的圆，前者圆心在 $y$ 轴上，后者在 $x$ 轴上。</p>`
        },
        {
          id: "ch1s1q9",
          type: "numeric",
          difficulty: 5,
          tags: ["复合函数"],
          style: "考研",
          stem: String.raw`<p>设 $f(x)=\dfrac{x}{\sqrt{1+x^2}}$，记 $f_1(x)=f(x)$，$f_{n+1}(x)=f(f_n(x))$。求 $f_3(1)$ 的值。（结果用小数作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>先算两次复合找规律，猜想 $f_n(x)=\dfrac{x}{\sqrt{1+n x^2}}$ 并验证。</p>`,
          solution: String.raw`<p>【思路】逐层复合，观察根号内系数的变化规律。</p>
<p>【解】$f_2(x)=f(f(x))=\dfrac{\frac{x}{\sqrt{1+x^2}}}{\sqrt{1+\frac{x^2}{1+x^2}}}=\dfrac{x}{\sqrt{1+2x^2}}$。</p>
<p>同理 $f_3(x)=f(f_2(x))=\dfrac{x}{\sqrt{1+3x^2}}$（每复合一次，根号内 $x^2$ 的系数加 $1$，可用归纳法严格证明）。</p>
<p>代入 $x=1$：$f_3(1)=\dfrac{1}{\sqrt{1+3}}=\dfrac{1}{2}=0.5$。</p>
<p>【答案】0.5</p>
<p>【易错点】复合时把 $f(x)$ 整体代入分母的 $x^2$ 位置，化简需通分 $\sqrt{1+\frac{x^2}{1+x^2}}=\sqrt{\frac{1+2x^2}{1+x^2}}$；硬算三层而不找规律容易算错。</p>`
        }
      ]
    },
    {
      id: "ch1s2",
      title: "数列的极限",
      minutes: 40,
      concept: String.raw`<p>「一尺之棰，日取其半」：长度 $\frac{1}{2},\frac{1}{4},\frac{1}{8},\ldots$ 越来越接近 $0$；$0.9,\ 0.99,\ 0.999,\ldots$ 无限接近 $1$。「无限接近」如何说严格？这就是极限定义要解决的问题。</p>
<div class="tip"><strong>直觉理解</strong> 「接近」即「误差要多小有多小」：无论误差要求 $\varepsilon$ 多苛刻（如 $0.000001$），从某项 $N$ 往后<strong>所有</strong>项与 $a$ 的距离都小于 $\varepsilon$，就说数列收敛于 $a$。</div>
<div class="def"><strong>定义 1.4（数列极限，$\varepsilon$-$N$ 语言）</strong> 设 $\{x_n\}$ 为数列，$a$ 为常数。若对任意给定的 $\varepsilon>0$，都存在正整数 $N$，使得当 $n>N$ 时恒有 $|x_n-a|<\varepsilon$，则称数列 $\{x_n\}$ 收敛于 $a$，记作 $\lim_{n \to \infty}x_n=a$。不收敛的数列称为发散。</div>
<p>逐句剖析：$\varepsilon$ 是<strong>任意</strong>小的正数，刻画接近程度；$N$ 依赖 $\varepsilon$，刻画「从第几项以后」；结论对<strong>一切</strong> $n>N$ 成立。几何上：落在 $(a-\varepsilon,\ a+\varepsilon)$ 之外的项至多有限个。</p>
<p>具体例子：$x_n=\dfrac{1}{n}$。要使 $\left|\dfrac{1}{n}-0\right|<\varepsilon$，只需 $n>\dfrac{1}{\varepsilon}$，取 $N$ 为大于 $\frac{1}{\varepsilon}$ 的正整数即可。$\varepsilon$ 越小 $N$ 越大，但总能找到——这正是「无限接近」的严格含义。</p>
<div class="thm"><strong>定理 1.1（收敛数列的性质）</strong> 设 $\lim_{n \to \infty}x_n=a$，则：
<ul>
<li><strong>唯一性</strong>：极限值 $a$ 唯一；</li>
<li><strong>有界性</strong>：数列 $\{x_n\}$ 必有界（存在 $M>0$ 使一切 $|x_n| \le M$）；</li>
<li><strong>保号性</strong>：若 $a>0$，则存在 $N$，当 $n>N$ 时 $x_n>0$（$a<0$ 类似）；</li>
<li><strong>子列性质</strong>：任一子列也收敛于 $a$。特别地，若奇数项子列与偶数项子列都收敛于同一值 $a$，则原数列收敛于 $a$。</li>
</ul></div>
<p>注意有界性的逆命题不成立：$x_n=(-1)^n$ 有界却在 $-1$ 与 $1$ 之间跳动，发散。它的奇子列趋于 $1$、偶子列趋于 $-1$，极限不同，故原数列发散——这是判断发散的利器。</p>
<div class="thm"><strong>定理 1.2（夹逼准则）</strong> 若从某项起恒有 $y_n \le x_n \le z_n$，且 $\lim_{n \to \infty}y_n=\lim_{n \to \infty}z_n=a$，则 $\lim_{n \to \infty}x_n=a$。</div>
<p>夹逼准则适合处理「$n$ 项和」型数列：把和式放大、缩小成两个容易求极限的式子。例如 $\dfrac{n}{\sqrt{n^2+n}} \le \sum_{k=1}^{n}\dfrac{1}{\sqrt{n^2+k}} \le \dfrac{n}{\sqrt{n^2+1}}$，两端都趋于 $1$，故中间的极限为 $1$。</p>
<div class="thm"><strong>定理 1.3（单调有界准则）</strong> 单调递增且有上界的数列必收敛；单调递减且有下界的数列必收敛。</div>
<p>这是递推数列 $x_{n+1}=f(x_n)$ 的标准武器：先证单调、再证有界，得出极限<strong>存在</strong>后，设极限为 $A$，对递推式两边取极限解出 $A$。</p>
<div class="warn"><strong>易错警示</strong> ① 有界不一定收敛；② 保号性的结论是「从某项以后」，不是所有项（收敛于正数的数列前几项完全可以为负）；③ 对递推式两边取极限之前，<strong>必须先证明极限存在</strong>，否则可能解出荒谬的「极限」。</div>
<div class="method"><strong>解题套路</strong> 求数列极限：
<ol>
<li>通项是分式：分子分母同除 $n$ 的最高次幂，或用有理化；</li>
<li>$n$ 项和：优先考虑夹逼准则；</li>
<li>递推数列：单调有界准则，先证存在再求值；</li>
<li>证明题：按 $\varepsilon$-$N$ 定义，从 $|x_n-a|<\varepsilon$ 反解出 $n$ 的范围，据此取 $N$。</li>
</ol></div>`,
      examples: [
        {
          title: "例1 用 ε-N 定义验证极限",
          problem: String.raw`<p>用数列极限的定义证明：$\lim_{n \to \infty}\dfrac{3n+1}{2n+1}=\dfrac{3}{2}$。</p>`,
          solution: String.raw`<p>【分析】定义证明的固定流程：先化简 $|x_n-a|$，把它放大成只含 $n$ 的简单式子，再反解 $n$，最后写出 $N$ 的取法。</p>
<p>【解】$\left|\dfrac{3n+1}{2n+1}-\dfrac{3}{2}\right|=\left|\dfrac{2(3n+1)-3(2n+1)}{2(2n+1)}\right|=\dfrac{1}{2(2n+1)}<\dfrac{1}{4n}$。</p>
<p>对任意 $\varepsilon>0$，要使 $\dfrac{1}{4n}<\varepsilon$，只需 $n>\dfrac{1}{4\varepsilon}$。</p>
<p>取正整数 $N>\dfrac{1}{4\varepsilon}$，则当 $n>N$ 时，$\left|\dfrac{3n+1}{2n+1}-\dfrac{3}{2}\right|<\dfrac{1}{4n}<\varepsilon$。</p>
<p>由定义，$\lim_{n \to \infty}\dfrac{3n+1}{2n+1}=\dfrac{3}{2}$。</p>
<p>【点评】放大要「适度」：放得太大（如放大成常数）就解不出 $n$。$N$ 不唯一，任何满足要求的正整数都行，定义只要求存在。</p>`
        },
        {
          title: "例2 夹逼准则求 n 项和的极限",
          problem: String.raw`<p>求极限 $\lim_{n \to \infty}\left(\dfrac{1}{\sqrt{n^2+1}}+\dfrac{1}{\sqrt{n^2+2}}+\cdots+\dfrac{1}{\sqrt{n^2+n}}\right)$。</p>`,
          solution: String.raw`<p>【分析】和式共 $n$ 项，每项分母介于 $\sqrt{n^2+1}$ 与 $\sqrt{n^2+n}$ 之间。把每项统一放大或缩小，得到两个「$n$ 倍单项」的边界。</p>
<p>【解】记和式为 $S_n$。因 $\sqrt{n^2+1} \le \sqrt{n^2+k} \le \sqrt{n^2+n}$（$k=1,\ldots,n$），故</p>
<p>$$\dfrac{n}{\sqrt{n^2+n}} \le S_n \le \dfrac{n}{\sqrt{n^2+1}}.$$</p>
<p>左端 $=\dfrac{1}{\sqrt{1+\frac{1}{n}}} \to 1$；右端 $=\dfrac{1}{\sqrt{1+\frac{1}{n^2}}} \to 1$。</p>
<p>由夹逼准则，$\lim_{n \to \infty}S_n=1$。</p>
<p>【点评】「$n$ 项和、每项都差不多大」是夹逼准则的典型信号。放大缩小的原则：分母统一换成最大或最小的那个，使和式变成 $n$ 乘一项。</p>`
        },
        {
          title: "例3 单调有界准则处理递推数列",
          problem: String.raw`<p>设 $x_1=\sqrt{2}$，$x_{n+1}=\sqrt{2+x_n}$。证明数列 $\{x_n\}$ 收敛，并求其极限。</p>`,
          solution: String.raw`<p>【分析】递推数列三步走：证有界、证单调、取极限解方程。猜测极限应满足 $A=\sqrt{2+A}$，即 $A=2$，故尝试证上界 $2$。</p>
<p>【解】（有界）用归纳法证 $0&lt;x_n<2$：$x_1=\sqrt{2}<2$；若 $x_n<2$，则 $x_{n+1}=\sqrt{2+x_n}<\sqrt{4}=2$。故一切项都小于 $2$。</p>
<p>（单调）$x_{n+1}-x_n=\sqrt{2+x_n}-x_n$。因 $0&lt;x_n<2$，有 $x_n^2-x_n-2=(x_n-2)(x_n+1)<0$，即 $2+x_n>x_n^2$，开方得 $\sqrt{2+x_n}>x_n$，故 $x_{n+1}>x_n$，数列单调递增。</p>
<p>（求值）由单调有界准则，极限存在，设为 $A$。对 $x_{n+1}=\sqrt{2+x_n}$ 两边取极限：$A=\sqrt{2+A}$，即 $A^2-A-2=0$，解得 $A=2$ 或 $A=-1$。因 $x_n>0$，极限 $A \ge 0$，舍去 $-1$，故极限为 $2$。</p>
<p>【点评】解方程后必须用数列的符号或范围舍根。若跳过「证收敛」直接取极限，逻辑上不成立——这是阅卷的得分点，也是考研常考的严谨性要求。</p>`
        }
      ],
      exercises: [
        {
          id: "ch1s2q1",
          type: "choice",
          difficulty: 1,
          tags: ["极限定义"],
          style: "概念",
          stem: String.raw`<p>数列 $\{x_n\}$ 收敛于 $a$ 的 $\varepsilon$-$N$ 定义是（　）</p>`,
          options: [
            String.raw`存在 $\varepsilon>0$，对任意正整数 $N$，当 $n>N$ 时 $|x_n-a|<\varepsilon$`,
            String.raw`对任意 $\varepsilon>0$，存在正整数 $N$，当 $n>N$ 时恒有 $|x_n-a|<\varepsilon$`,
            String.raw`对任意正整数 $N$，存在 $\varepsilon>0$，当 $n>N$ 时 $|x_n-a|<\varepsilon$`,
            String.raw`对任意 $\varepsilon>0$，存在正整数 $N$，当 $n>N$ 时恒有 $x_n-a<\varepsilon$`
          ],
          answer: 1,
          hint: String.raw`<p>抓住三个关键词：ε 任意、N 存在、绝对值不等式对所有大 n 成立。</p>`,
          solution: String.raw`<p>【思路】对照定义中量词的顺序与不等式形式。</p>
<p>【解】正确定义：对<strong>任意</strong> $\varepsilon>0$，<strong>存在</strong>正整数 $N$，当 $n>N$ 时<strong>恒有</strong> $|x_n-a|<\varepsilon$，即 B。</p>
<p>A 把「任意 ε」换成「存在 ε」，只能说明数列最终落在某个固定区间内，不能保证任意接近；C 量词顺序颠倒，ε 随 N 变化毫无约束力；D 缺少绝对值，只限制了上方偏离，下方可以任意远。</p>
<p>【答案】B</p>
<p>【易错点】「任意 ε 在前、存在 N 在后」的顺序不可颠倒；绝对值不可省略。</p>`
        },
        {
          id: "ch1s2q2",
          type: "numeric",
          difficulty: 2,
          tags: ["数列极限", "极限运算"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{n \to \infty}\dfrac{n^2+2n}{3n^2+1}$。（结果用小数作答，保留四位小数）</p>`,
          answer: 0.3333,
          tolerance: 0.001,
          hint: String.raw`<p>分子分母同除以 n 的最高次幂。</p>`,
          solution: String.raw`<p>【思路】「∞/∞」型分式：同除最高次幂 $n^2$。</p>
<p>【解】$\dfrac{n^2+2n}{3n^2+1}=\dfrac{1+\frac{2}{n}}{3+\frac{1}{n^2}}$。当 $n \to \infty$ 时 $\dfrac{2}{n} \to 0$，$\dfrac{1}{n^2} \to 0$，故极限为 $\dfrac{1}{3} \approx 0.3333$。</p>
<p>【答案】0.3333（即 $1/3$）</p>
<p>【易错点】只盯最高次项系数之比 $1/3$ 是对的，但若分子次数高于分母，极限为无穷（发散），不能套「系数比」。</p>`
        },
        {
          id: "ch1s2q3",
          type: "choice",
          difficulty: 2,
          tags: ["数列极限", "极限运算"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim_{n \to \infty}\left(\sqrt{n^2+n}-n\right)$ 等于（　）</p>`,
          options: [
            String.raw`$\dfrac{1}{2}$`,
            String.raw`$0$`,
            String.raw`$1$`,
            String.raw`不存在（趋于 $+\infty$）`
          ],
          answer: 0,
          hint: String.raw`<p>「∞−∞」型：乘除共轭式有理化。</p>`,
          solution: String.raw`<p>【思路】根式差有理化：乘 $\dfrac{\sqrt{n^2+n}+n}{\sqrt{n^2+n}+n}$。</p>
<p>【解】$\sqrt{n^2+n}-n=\dfrac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}=\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}$。</p>
<p>当 $n \to \infty$ 时分母趋于 $2$，极限为 $\dfrac{1}{2}$。</p>
<p>【答案】A</p>
<p>【易错点】凭直觉认为 $\sqrt{n^2+n} \approx n$ 所以差趋于 $0$（选项 B）——两个无穷大相减不能分别取极限，必须整体变形。</p>`
        },
        {
          id: "ch1s2q4",
          type: "choice",
          difficulty: 2,
          tags: ["收敛性质"],
          style: "概念",
          stem: String.raw`<p>「数列 $\{x_n\}$ 有界」是「数列 $\{x_n\}$ 收敛」的（　）</p>`,
          options: [
            String.raw`充分非必要条件`,
            String.raw`必要非充分条件`,
            String.raw`充要条件`,
            String.raw`既不充分也不必要条件`
          ],
          answer: 1,
          hint: String.raw`<p>收敛必有界；反过来想一个有界但发散的例子。</p>`,
          solution: String.raw`<p>【思路】分别检验两个方向的蕴含关系。</p>
<p>【解】收敛 $\Rightarrow$ 有界（定理 1.1），故有界是必要的。</p>
<p>反之不成立：$x_n=(-1)^n$ 有界（$|x_n|=1$），但在 $-1,1$ 间振荡，发散。故有界不充分。</p>
<p>【答案】B（必要非充分条件）</p>
<p>【易错点】把「收敛必有界」误记成「有界必收敛」。补充：单调 + 有界才能推出收敛。</p>`
        },
        {
          id: "ch1s2q5",
          type: "numeric",
          difficulty: 3,
          tags: ["夹逼准则"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{n \to \infty}\left(\dfrac{1}{n^2+1}+\dfrac{2}{n^2+2}+\cdots+\dfrac{n}{n^2+n}\right)$。（结果用小数作答）</p>`,
          answer: 0.5,
          hint: String.raw`<p>把每项分母统一放大为 n²+n、缩小为 n²，再用等差数列求和公式。</p>`,
          solution: String.raw`<p>【思路】$n$ 项和用夹逼：分母统一替换成最大、最小者。</p>
<p>【解】记和式为 $S_n$。因 $n^2+1 \le n^2+k \le n^2+n$，故</p>
<p>$$\dfrac{1+2+\cdots+n}{n^2+n} \le S_n \le \dfrac{1+2+\cdots+n}{n^2}.$$</p>
<p>利用 $1+2+\cdots+n=\dfrac{n(n+1)}{2}$：左端 $=\dfrac{n(n+1)}{2(n^2+n)}=\dfrac{1}{2}$；右端 $=\dfrac{n+1}{2n} \to \dfrac{1}{2}$。</p>
<p>由夹逼准则，极限为 $\dfrac{1}{2}=0.5$。</p>
<p>【答案】0.5</p>
<p>【易错点】分子是变化的 $k$，不能像常分子那样直接提 $n$ 倍；放大缩小后必须用求和公式算出边界的确切极限。</p>`
        },
        {
          id: "ch1s2q6",
          type: "choice",
          difficulty: 3,
          tags: ["收敛性质"],
          style: "概念",
          stem: String.raw`<p>设 $a$ 为常数。「数列 $\{x_n\}$ 的奇数项子列与偶数项子列都收敛于 $a$」是「数列 $\{x_n\}$ 收敛于 $a$」的（　）</p>`,
          options: [
            String.raw`充分非必要条件`,
            String.raw`必要非充分条件`,
            String.raw`充要条件`,
            String.raw`既不充分也不必要条件`
          ],
          answer: 2,
          hint: String.raw`<p>奇偶子列合起来恰好覆盖原数列的全部项。</p>`,
          solution: String.raw`<p>【思路】必要性用子列性质，充分性用定义直接拼合。</p>
<p>【解】必要性：收敛数列的任一子列收敛于同一极限，故奇、偶子列都趋于 $a$。</p>
<p>充分性：对任意 $\varepsilon>0$，由奇子列收敛于 $a$，存在 $K_1$，当 $k>K_1$ 时 $|x_{2k-1}-a|<\varepsilon$；同理由偶子列存在 $K_2$。取正整数 $N$ 不小于 $2K_1$ 与 $2K_2$，则当 $n>N$ 时，无论 $n$ 是奇数还是偶数，都有 $|x_n-a|<\varepsilon$，故原数列收敛于 $a$。</p>
<p>【答案】C（充要条件）</p>
<p>【易错点】若两个子列收敛于<strong>不同</strong>的极限，则原数列必发散（如 $(-1)^n$）；「两个子列收敛」本身不够，必须同值。</p>`
        },
        {
          id: "ch1s2q7",
          type: "choice",
          difficulty: 4,
          tags: ["单调有界"],
          style: "考研",
          stem: String.raw`<p>设 $x_1=2$，$x_{n+1}=\dfrac{1}{2}\left(x_n+\dfrac{2}{x_n}\right)$，则 $\lim_{n \to \infty}x_n$ 等于（　）</p>`,
          options: [
            String.raw`$2$`,
            String.raw`$1$`,
            String.raw`不存在`,
            String.raw`$\sqrt{2}$`
          ],
          answer: 3,
          hint: String.raw`<p>先证各项都不小于 √2（均值不等式），再证单调递减，最后对递推式取极限。</p>`,
          solution: String.raw`<p>【思路】这是求 $\sqrt{2}$ 的牛顿迭代格式：证下界 $\sqrt{2}$、证递减、取极限。</p>
<p>【解】（下界）由均值不等式，$x_{n+1}=\dfrac{1}{2}\left(x_n+\dfrac{2}{x_n}\right) \ge \sqrt{x_n\cdot\dfrac{2}{x_n}}=\sqrt{2}$，故 $n \ge 2$ 起各项 $\ge \sqrt{2}$，且 $x_1=2>\sqrt{2}$。</p>
<p>（单调）$x_{n+1}-x_n=\dfrac{1}{2}\left(\dfrac{2}{x_n}-x_n\right)=\dfrac{2-x_n^2}{2x_n} \le 0$（因 $x_n^2 \ge 2$），数列单调递减。</p>
<p>（求值）单调递减有下界，极限存在，设为 $A \ge \sqrt{2}$。取极限：$A=\dfrac{1}{2}\left(A+\dfrac{2}{A}\right)$，化简得 $A^2=2$，故 $A=\sqrt{2}$（负根舍去）。</p>
<p>【答案】D</p>
<p>【易错点】不证收敛就取极限；解出 $A=\pm\sqrt{2}$ 后忘记按 $x_n>0$ 舍负根。</p>`
        },
        {
          id: "ch1s2q8",
          type: "numeric",
          difficulty: 4,
          tags: ["数列极限", "极限运算"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{n \to \infty}\left(\dfrac{1}{2}+\dfrac{3}{4}+\dfrac{5}{8}+\cdots+\dfrac{2n-1}{2^n}\right)$。（结果用数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>高中「错位相减法」求和：设和为 Sₙ，计算 Sₙ − Sₙ/2。</p>`,
          solution: String.raw`<p>【思路】通项是「等差 × 等比」，用错位相减求出 $S_n$ 的封闭表达式，再取极限。</p>
<p>【解】设 $S_n=\sum_{k=1}^{n}\dfrac{2k-1}{2^k}$，则 $\dfrac{1}{2}S_n=\sum_{k=1}^{n}\dfrac{2k-1}{2^{k+1}}$。两式相减，中间项合并为等比数列：</p>
<p>$$\dfrac{1}{2}S_n=\dfrac{1}{2}+\dfrac{2}{4}+\dfrac{2}{8}+\cdots+\dfrac{2}{2^n}-\dfrac{2n-1}{2^{n+1}}=\dfrac{3}{2}-\dfrac{2n+3}{2^{n+1}}.$$</p>
<p>故 $S_n=3-\dfrac{2n+3}{2^n}$。验证 $n=1$：$3-\dfrac{5}{2}=\dfrac{1}{2}$，正确。</p>
<p>因指数增长快于多项式，$\dfrac{2n+3}{2^n} \to 0$，所以极限为 $3$。</p>
<p>【答案】3</p>
<p>【易错点】错位相减时最后一项 $-\dfrac{2n-1}{2^{n+1}}$ 容易漏掉；合并后务必用小值 $n=1,2$ 验证公式。</p>`
        },
        {
          id: "ch1s2q9",
          type: "choice",
          difficulty: 5,
          tags: ["夹逼准则"],
          style: "考研",
          stem: String.raw`<p>设 $P_n=\dfrac{1}{2}\cdot\dfrac{3}{4}\cdot\dfrac{5}{6}\cdots\dfrac{2n-1}{2n}$，则 $\lim_{n \to \infty}P_n$ 等于（　）</p>`,
          options: [
            String.raw`$0$`,
            String.raw`$\dfrac{1}{2}$`,
            String.raw`$1$`,
            String.raw`不存在`
          ],
          answer: 0,
          hint: String.raw`<p>每个因子 (2k−1)/(2k) 都小于 (2k)/(2k+1)，构造配对乘积 PₙQₙ=1/(2n+1)。</p>`,
          solution: String.raw`<p>【思路】连乘积不好直接夹逼，构造「配对」乘积 $Q_n$，利用 $P_n&lt;Q_n$ 且 $P_nQ_n$ 可裂项相消。</p>
<p>【解】因 $(2k-1)(2k+1)=4k^2-1<4k^2$，故 $\dfrac{2k-1}{2k}<\dfrac{2k}{2k+1}$。</p>
<p>令 $Q_n=\dfrac{2}{3}\cdot\dfrac{4}{5}\cdots\dfrac{2n}{2n+1}$，则 $0&lt;P_n&lt;Q_n$，且</p>
<p>$$P_nQ_n=\dfrac{1\cdot 2\cdot 3\cdots(2n)}{2\cdot 3\cdot 4\cdots(2n+1)}=\dfrac{1}{2n+1}.$$</p>
<p>于是 $0&lt;P_n^2&lt;P_nQ_n=\dfrac{1}{2n+1} \to 0$，由夹逼准则 $P_n^2 \to 0$，从而 $P_n \to 0$。</p>
<p>【答案】A</p>
<p>【易错点】每个因子都趋于 $1$，但无穷多个「略小于 1」的因子相乘可以趋于 $0$——「因子趋于 1」不能推出「乘积趋于 1」。直觉上 $P_n$ 约以 $1/\sqrt{\pi n}$ 的速度衰减。</p>`
        }
      ]
    },
    {
      id: "ch1s3",
      title: "函数的极限",
      minutes: 40,
      concept: String.raw`<p>自变量 $x$ 可连续靠近 $x_0$ 或奔向无穷。关键直觉：<strong>极限只看「靠近过程中」的趋势，与该点函数值（甚至有无定义）无关</strong>。如 $f(x)=\frac{x^2-1}{x-1}$ 在 $x=1$ 无定义，但 $x \to 1$ 时 $f(x)=x+1 \to 2$。</p>
<div class="def"><strong>定义 1.5（$x \to x_0$ 时的极限，$\varepsilon$-$\delta$ 语言）</strong> 设 $f(x)$ 在 $x_0$ 某去心邻域内有定义。若对任意 $\varepsilon>0$，存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时恒有 $|f(x)-A|<\varepsilon$，则称 $A$ 为 $x \to x_0$ 时 $f(x)$ 的极限，记 $\lim_{x \to x_0}f(x)=A$。</div>
<p>「$0<$」排除 $x=x_0$ 本身：极限与该点函数值无关。$\delta$ 依赖 $\varepsilon$。</p>
<div class="def"><strong>定义 1.6（$x \to \infty$ 时的极限）</strong> 若对任意 $\varepsilon>0$，存在 $X>0$，当 $|x|>X$ 时恒有 $|f(x)-A|<\varepsilon$，记 $\lim_{x \to \infty}f(x)=A$。换成 $x>X$ 或 $x<-X$ 即单侧情形。</div>
<p>如 $\lim_{x \to \infty}\frac{1}{x}=0$：要 $\left|\frac{1}{x}\right|<\varepsilon$ 只需 $|x|>\frac{1}{\varepsilon}$，取 $X=\frac{1}{\varepsilon}$。</p>
<h4>左右极限</h4>
<p>左侧趋于记 $x \to x_0^-$，得左极限 $f(x_0^-)$；右侧记 $x \to x_0^+$，得右极限 $f(x_0^+)$。</p>
<div class="thm"><strong>定理 1.4（极限存在的充要条件）</strong> $\lim_{x \to x_0}f(x)=A$ 当且仅当左右极限都存在且等于 $A$。</div>
<p>分段点、含 $|x|$、$\mathrm{e}^{1/x}$ 处必查左右极限。如 $\frac{|x|}{x}$ 左极限 $-1$、右极限 $1$，故 $x \to 0$ 极限不存在。</p>
<div class="thm"><strong>定理 1.5（极限四则运算法则）</strong> 设同一过程中 $\lim f(x)=A$，$\lim g(x)=B$，则
<ul>
<li>$\lim[f(x)\pm g(x)]=A\pm B$；</li>
<li>$\lim[f(x)\cdot g(x)]=A\cdot B$（常数因子可提出：$\lim[cf]=cA$）；</li>
<li>$\lim\frac{f(x)}{g(x)}=\frac{A}{B}$（要求 $B \ne 0$）。</li>
</ul></div>
<p><strong>前提是各极限存在</strong>。「$\frac{0}{0}$」「$\infty-\infty$」型须先变形（约零因子、有理化、通分）。如 $\lim_{x \to 1}\frac{x^2-1}{x-1}$ 约去 $(x-1)$ 得 $2$。</p>
<div class="thm"><strong>定理 1.6（复合函数的极限）</strong> 若 $\lim_{x \to x_0}g(x)=u_0$，$\lim_{u \to u_0}f(u)=A$，且 $x_0$ 某去心邻域内 $g(x) \ne u_0$（或 $f$ 在 $u_0$ 连续），则 $\lim_{x \to x_0}f(g(x))=A$。</div>
<p>这保证换元合法。</p>
<div class="thm"><strong>定理 1.7（函数版夹逼准则）</strong> 若 $x_0$ 某去心邻域内 $g(x) \le f(x) \le h(x)$，且 $\lim_{x \to x_0}g(x)=\lim_{x \to x_0}h(x)=A$，则 $\lim_{x \to x_0}f(x)=A$。</div>
<p>典型应用：$|x\sin\frac{1}{x}| \le |x|$，故 $\lim_{x \to 0}x\sin\frac{1}{x}=0$。「无穷小 × 有界量」仍是无穷小。</p>
<div class="warn"><strong>易错警示</strong> ① 极限存在不要求该点有定义或等于函数值；② 「$\infty$」不是数，极限为 $\infty$ 属发散；③ 左右极限不等则极限不存在。</div>
<div class="method"><strong>解题套路</strong> 求函数极限：
<ol>
<li>连续点直接代入；</li>
<li>$\frac{0}{0}$ 型：约零因子或有理化；</li>
<li>$\frac{\infty}{\infty}$ 型：同除最高次幂（抓大头）；</li>
<li>分段点、$|x|$、$\mathrm{e}^{1/x}$：查左右极限；</li>
<li>振荡因子乘无穷小：用夹逼。</li>
</ol></div>`,
      examples: [
        {
          title: "例1 用 ε-δ 定义验证极限",
          problem: String.raw`<p>用函数极限的定义证明：$\lim_{x \to 2}(3x-1)=5$。</p>`,
          solution: String.raw`<p>【分析】与数列定义证明同构：化简 $|f(x)-A|$，找出它与 $|x-x_0|$ 的关系，据此取 $\delta$。</p>
<p>【解】$|(3x-1)-5|=|3x-6|=3|x-2|$。</p>
<p>对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{3}$，则当 $0<|x-2|<\delta$ 时，</p>
<p>$$|(3x-1)-5|=3|x-2|<3\delta=\varepsilon.$$</p>
<p>由定义，$\lim_{x \to 2}(3x-1)=5$。</p>
<p>【点评】线性函数的 $\delta$ 与 $\varepsilon$ 成正比。非线性情形通常先把 $|f(x)-A|$ 放大成 $C|x-x_0|$（必要时先限制 $|x-x_0|<1$ 控制系数），再取 $\delta$。</p>`
        },
        {
          title: "例2 分段函数在分界点的极限",
          problem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} x+1, & x<0 \\ x-1, & x \ge 0 \end{cases}$$</p><p>讨论 $\lim_{x \to 0}f(x)$ 是否存在；若存在求其值。再求 $\lim_{x \to 1}f(x)$。</p>`,
          solution: String.raw`<p>【分析】$x=0$ 是分界点，两侧表达式不同，必须分别求左右极限；$x=1$ 附近只用第二段，直接代入。</p>
<p>【解】左极限：$\lim_{x \to 0^-}f(x)=\lim_{x \to 0^-}(x+1)=1$。</p>
<p>右极限：$\lim_{x \to 0^+}f(x)=\lim_{x \to 0^+}(x-1)=-1$。</p>
<p>左右极限存在但不相等，故 $\lim_{x \to 0}f(x)$ 不存在。</p>
<p>在 $x=1$ 附近（$x>0$）$f(x)=x-1$，故 $\lim_{x \to 1}f(x)=1-1=0$。</p>
<p>【点评】「极限不存在」与「极限为无穷」要区分：这里是左右不一致（跳跃），不是趋于无穷。求分段点极限的得分点就是「左、右分别算，再比较」三步。</p>`
        },
        {
          title: "例3 夹逼准则：无穷小乘有界量",
          problem: String.raw`<p>求极限 $\lim_{x \to 0}x\sin\dfrac{1}{x}$。</p>`,
          solution: String.raw`<p>【分析】$\sin\dfrac{1}{x}$ 在 $x \to 0$ 时无限振荡、极限不存在，不能用四则法则拆开；但它有界，被无穷小 $x$「压制」。</p>
<p>【解】当 $x \ne 0$ 时，$\left|\sin\dfrac{1}{x}\right| \le 1$，故</p>
<p>$$-|x| \le x\sin\dfrac{1}{x} \le |x|.$$</p>
<p>因 $\lim_{x \to 0}(-|x|)=\lim_{x \to 0}|x|=0$，由夹逼准则，$\lim_{x \to 0}x\sin\dfrac{1}{x}=0$。</p>
<p>【点评】记住结论：<strong>无穷小量乘以有界量仍是无穷小量</strong>。对比 $\lim_{x \to 0}\dfrac{\sin x}{x}=1$（下一节）：那里 $\sin$ 的自变量趋于 $0$，这里 $\sin$ 的自变量趋于无穷，两者完全不同。</p>`
        }
      ],
      exercises: [
        {
          id: "ch1s3q1",
          type: "choice",
          difficulty: 1,
          tags: ["极限定义"],
          style: "概念",
          stem: String.raw`<p>关于 $\lim_{x \to x_0}f(x)=A$，下列说法正确的是（　）</p>`,
          options: [
            String.raw`$f(x)$ 必须在 $x_0$ 处有定义，且 $f(x_0)=A$`,
            String.raw`$f(x)$ 在 $x_0$ 处可以没有定义`,
            String.raw`$f(x)$ 必须在 $x_0$ 处连续`,
            String.raw`$f(x)$ 必须在 $x_0$ 的某邻域内单调`
          ],
          answer: 1,
          hint: String.raw`<p>定义中的条件是 0<|x−x₀|<δ，想想它是否包含 x=x₀。</p>`,
          solution: String.raw`<p>【思路】极限定义只约束去心邻域内的函数值。</p>
<p>【解】定义要求 $0<|x-x_0|<\delta$，明确排除 $x=x_0$，故 $f$ 在 $x_0$ 有无定义、定义成什么都不影响极限，B 正确。</p>
<p>A、C 把「连续」的要求强加给极限：反例 $f(x)=\dfrac{x^2-1}{x-1}$ 在 $x=1$ 无定义但极限为 $2$。D 无根据：$\sin\dfrac{1}{x}$ 乘 $x$ 的例子中函数并不单调。</p>
<p>【答案】B</p>
<p>【易错点】混淆「极限存在」与「连续」：连续 = 极限存在 + 有定义 + 两者相等，是更强的条件。</p>`
        },
        {
          id: "ch1s3q2",
          type: "numeric",
          difficulty: 2,
          tags: ["极限运算"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to 1}\dfrac{x^2-1}{x-1}$。（结果用数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>0/0 型：分子因式分解，约去零因子。</p>`,
          solution: String.raw`<p>【思路】直接代入得 $\dfrac{0}{0}$，说明分子分母有公因子 $(x-1)$。</p>
<p>【解】$\dfrac{x^2-1}{x-1}=\dfrac{(x-1)(x+1)}{x-1}=x+1$（$x \ne 1$）。</p>
<p>故 $\lim_{x \to 1}\dfrac{x^2-1}{x-1}=\lim_{x \to 1}(x+1)=2$。</p>
<p>【答案】2</p>
<p>【易错点】约分只在 $x \ne 1$ 时成立，而极限过程恰好不取 $x=1$，所以合法；不能因为原式在 $x=1$ 无定义就说极限不存在。</p>`
        },
        {
          id: "ch1s3q3",
          type: "choice",
          difficulty: 2,
          tags: ["极限运算"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim_{x \to \infty}\dfrac{2x^2-x+1}{3x^2+2}$ 等于（　）</p>`,
          options: [
            String.raw`$0$`,
            String.raw`$\dfrac{2}{3}$`,
            String.raw`$1$`,
            String.raw`不存在`
          ],
          answer: 1,
          hint: String.raw`<p>分子分母同除 x²，或直接用「同次多项式之比 = 最高次项系数之比」。</p>`,
          solution: String.raw`<p>【思路】$\dfrac{\infty}{\infty}$ 型，抓大头。</p>
<p>【解】$\dfrac{2x^2-x+1}{3x^2+2}=\dfrac{2-\frac{1}{x}+\frac{1}{x^2}}{3+\frac{2}{x^2}} \to \dfrac{2}{3}$。</p>
<p>【答案】B</p>
<p>【易错点】分子次数低于分母时极限为 $0$，高于分母时极限为 $\infty$（发散），只有同次才是系数比。</p>`
        },
        {
          id: "ch1s3q4",
          type: "choice",
          difficulty: 2,
          tags: ["左右极限"],
          style: "期末",
          stem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} 2x+1, & x<1 \\ x^2+1, & x \ge 1 \end{cases}$$</p><p>则 $\lim_{x \to 1}f(x)$（　）</p>`,
          options: [
            String.raw`等于 $3$`,
            String.raw`等于 $2$`,
            String.raw`不存在`,
            String.raw`等于 $\dfrac{5}{2}$`
          ],
          answer: 2,
          hint: String.raw`<p>分界点处分别用两段表达式求左右极限，再比较。</p>`,
          solution: String.raw`<p>【思路】左右极限各用各的表达式。</p>
<p>【解】左极限：$\lim_{x \to 1^-}(2x+1)=3$；右极限：$\lim_{x \to 1^+}(x^2+1)=2$。</p>
<p>$3 \ne 2$，左右极限不相等，故极限不存在。</p>
<p>【答案】C</p>
<p>【易错点】只算一侧（得 $3$ 或 $2$）就下结论；或取左右平均 $\dfrac{5}{2}$——极限没有「平均」的说法。</p>`
        },
        {
          id: "ch1s3q5",
          type: "numeric",
          difficulty: 3,
          tags: ["极限运算"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to 3}\dfrac{x^2-9}{x^2-x-6}$。（结果用小数作答）</p>`,
          answer: 1.2,
          hint: String.raw`<p>分子分母都含因子 (x−3)，分解后约去。</p>`,
          solution: String.raw`<p>【思路】$\dfrac{0}{0}$ 型，因式分解约零因子。</p>
<p>【解】$x^2-9=(x-3)(x+3)$；$x^2-x-6=(x-3)(x+2)$。</p>
<p>原式 $=\lim_{x \to 3}\dfrac{x+3}{x+2}=\dfrac{6}{5}=1.2$。</p>
<p>【答案】1.2</p>
<p>【易错点】分母分解符号出错：$x^2-x-6$ 的两根是 $3$ 与 $-2$，应分解为 $(x-3)(x+2)$；可用展开验证。</p>`
        },
        {
          id: "ch1s3q6",
          type: "choice",
          difficulty: 3,
          tags: ["极限运算"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim_{x \to +\infty}\left(\sqrt{x^2+2x}-x\right)$ 等于（　）</p>`,
          options: [
            String.raw`$1$`,
            String.raw`$0$`,
            String.raw`$2$`,
            String.raw`不存在`
          ],
          answer: 0,
          hint: String.raw`<p>乘共轭式有理化，再同除 x。</p>`,
          solution: String.raw`<p>【思路】$\infty-\infty$ 型根式差，有理化。</p>
<p>【解】$\sqrt{x^2+2x}-x=\dfrac{2x}{\sqrt{x^2+2x}+x}=\dfrac{2}{\sqrt{1+\frac{2}{x}}+1}$（$x>0$）。</p>
<p>当 $x \to +\infty$ 时分母趋于 $2$，极限为 $1$。</p>
<p>【答案】A</p>
<p>【易错点】误以为根式与 $x$「差不多大」差就趋于 $0$；一般地 $\sqrt{x^2+ax}-x \to \dfrac{a}{2}$，可作结论记忆并会用有理化推导。</p>`
        },
        {
          id: "ch1s3q7",
          type: "choice",
          difficulty: 4,
          tags: ["极限运算"],
          style: "考研",
          stem: String.raw`<p>已知 $\lim_{x \to 1}\dfrac{x^2+ax+b}{x-1}=3$，则常数 $a,b$ 的值为（　）</p>`,
          options: [
            String.raw`$a=1,\ b=-2$`,
            String.raw`$a=-1,\ b=0$`,
            String.raw`$a=3,\ b=-4$`,
            String.raw`$a=-3,\ b=2$`
          ],
          answer: 0,
          hint: String.raw`<p>分母趋于 0 而极限存在（有限），分子在 x=1 处必须也为 0。</p>`,
          solution: String.raw`<p>【思路】「分母趋于零、极限有限」⇒ 分子必趋于零，由此得第一个方程；再约分求极限得第二个方程。</p>
<p>【解】由 $\lim_{x \to 1}(x-1)=0$ 且极限存在，必有 $\lim_{x \to 1}(x^2+ax+b)=1+a+b=0$。</p>
<p>于是分子含因子 $(x-1)$：设 $x^2+ax+b=(x-1)(x-c)$，展开比较常数项得 $b=c$，故原式 $=\lim_{x \to 1}(x-c)=1-c=3$，得 $c=-2$。</p>
<p>所以 $b=-2$，$a=-(1+c)=1$。验证：$x^2+x-2=(x-1)(x+2)$，极限 $=3$，吻合。</p>
<p>【答案】A</p>
<p>【易错点】忘记「分子必须趋于零」这一隐含条件，直接洛必达或乱代值；求出参数后应回代验证。</p>`
        },
        {
          id: "ch1s3q8",
          type: "numeric",
          difficulty: 4,
          tags: ["极限运算"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to +\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)$。（结果用数值作答）</p>`,
          answer: 1,
          hint: String.raw`<p>两个根式相减：乘除共轭式 (√(x²+x)+√(x²−x))。</p>`,
          solution: String.raw`<p>【思路】$\infty-\infty$ 型，整体有理化。</p>
<p>【解】原式 $=\dfrac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\dfrac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}$。</p>
<p>分子分母同除 $x$（$x>0$）：$=\dfrac{2}{\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}} \to \dfrac{2}{1+1}=1$。</p>
<p>【答案】1</p>
<p>【易错点】两个根式分别「等价于 $x$」再相减得 $0$ 是错误的——无穷大之差不能逐项取极限，必须有理化后整体处理。</p>`
        },
        {
          id: "ch1s3q9",
          type: "choice",
          difficulty: 5,
          tags: ["极限运算"],
          style: "考研",
          stem: String.raw`<p>若 $\lim_{x \to \infty}\left(\dfrac{x^2+1}{x+1}-ax-b\right)=0$，则（　）</p>`,
          options: [
            String.raw`$a=1,\ b=1$`,
            String.raw`$a=0,\ b=0$`,
            String.raw`$a=1,\ b=-1$`,
            String.raw`$a=-1,\ b=-1$`
          ],
          answer: 2,
          hint: String.raw`<p>通分合并成一个分式，或做多项式除法 (x²+1)/(x+1)=x−1+2/(x+1)。</p>`,
          solution: String.raw`<p>【思路】把括号内通分，按 $x$ 的幂次分析极限为 $0$ 的条件。</p>
<p>【解】$\dfrac{x^2+1}{x+1}-ax-b=\dfrac{x^2+1-(ax+b)(x+1)}{x+1}=\dfrac{(1-a)x^2-(a+b)x+(1-b)}{x+1}$。</p>
<p>若 $1-a \ne 0$，分式约以 $(1-a)x$ 的速度趋于无穷，极限不可能为 $0$，故 $a=1$。</p>
<p>此时分式 $=\dfrac{-(1+b)x+(1-b)}{x+1} \to -(1+b)$，要等于 $0$ 须 $b=-1$。</p>
<p>验证：$a=1,b=-1$ 时原式 $=\dfrac{2}{x+1} \to 0$，成立。</p>
<p>【答案】C</p>
<p>【易错点】这实际上是求斜渐近线 $y=ax+b$ 的问题：$a$ 由「消去 $x$ 的一次项」决定，$b$ 由「消去常数项」决定。只做除法 $(x^2+1)/(x+1)=x-1+\dfrac{2}{x+1}$ 可一眼看出 $a=1,b=-1$。</p>`
        }
      ]
    },
    {
      id: "ch1s4",
      title: "两个重要极限与无穷小",
      minutes: 45,
      concept: String.raw`<p>$\frac{\sin x}{x}$ 在 $x \to 0$ 时是 $\frac{0}{0}$ 型，约不掉因子。本节讲两个重要极限与无穷小，是求导与等价替换的源头。</p>
<div class="thm"><strong>定理 1.8（第一个重要极限）</strong> $\lim_{x \to 0}\frac{\sin x}{x}=1$。</div>
<p>推导（几何夹逼）：单位圆中 $0&lt;x<\frac{\pi}{2}$ 面积比较给出 $\sin x&lt;x<\tan x$，即 $\cos x<\frac{\sin x}{x}<1$，夹逼得 $1$；偶函数保证双侧。</p>
<p>应用：$\alpha \to 0$ 时 $\frac{\sin \alpha}{\alpha} \to 1$。如 $\lim_{x \to 0}\frac{\sin 3x}{x}=3$。</p>
<div class="thm"><strong>定理 1.9（第二个重要极限）</strong> $\lim_{x \to \infty}(1+\frac{1}{x})^{x}=\mathrm{e}$（$\mathrm{e}\approx 2.71828$）。等价形式：$\lim_{t \to 0}(1+t)^{1/t}=\mathrm{e}$。</div>
<p>推导：二项式展开证 $(1+\frac{1}{n})^n$ 单调递增有上界，由单调有界准则极限存在，定义为 $\mathrm{e}$。</p>
<p>应用：$1^{\infty}$ 型凑 $(1+\alpha)^{1/\alpha}$（$\alpha \to 0$）。如 $(1+\frac{3}{x})^{2x} \to \mathrm{e}^6$。</p>
<div class="def"><strong>定义 1.7（无穷小与无穷大）</strong> 以 $0$ 为极限的变量称<strong>无穷小量</strong>；绝对值无限增大的变量称<strong>无穷大量</strong>（记 $\lim f=\infty$，属发散）。同一过程中 $f$ 无穷大 $\iff$ $\frac{1}{f}$ 无穷小（$f \ne 0$）。</div>
<p>无穷小是变量不是「很小的数」。$x \to 0$ 时 $x,\sin x,1-\cos x$ 都是无穷小，趋于 $0$ 快慢不同，引出比较。</p>
<div class="def"><strong>定义 1.8（无穷小的比较）</strong> 设 $\alpha,\beta$ 同一过程无穷小，$\alpha \ne 0$。$\lim\frac{\beta}{\alpha}=0$：$\beta$ 比 $\alpha$ <strong>高阶</strong>；$=c\ne 0$：<strong>同阶</strong>；$c=1$：<strong>等价</strong>，记 $\alpha \sim \beta$。</div>
<p>如 $x \to 0$ 时 $x^2$ 比 $x$ 高阶；$1-\cos x \sim \frac{x^2}{2}$（与 $x^2$ 同阶）。</p>
<div class="thm"><strong>定理 1.10（等价无穷小替换）</strong> 设 $\alpha \sim \alpha'$，$\beta \sim \beta'$，且 $\lim\frac{\beta'}{\alpha'}$ 存在，则 $\lim\frac{\beta}{\alpha}=\lim\frac{\beta'}{\alpha'}$。</div>
<p>即<strong>乘除中的无穷小因子</strong>可换等价无穷小。常用表（$x \to 0$）：</p>
<table>
<thead><tr><th>无穷小</th><th>等价</th><th>无穷小</th><th>等价</th></tr></thead>
<tbody>
<tr><td>$\sin x$</td><td>$x$</td><td>$\ln(1+x)$</td><td>$x$</td></tr>
<tr><td>$\tan x$</td><td>$x$</td><td>$\mathrm{e}^x-1$</td><td>$x$</td></tr>
<tr><td>$\arcsin x$</td><td>$x$</td><td>$1-\cos x$</td><td>$\frac{x^2}{2}$</td></tr>
<tr><td>$\arctan x$</td><td>$x$</td><td>$(1+x)^{\alpha}-1$</td><td>$\alpha x$</td></tr>
</tbody>
</table>
<div class="warn"><strong>易错警示</strong> 替换只适用于<strong>乘除因子</strong>！加减中直接换可能丢主部：$\tan x-\sin x$ 都换 $x$ 得 $0$，实际 $\tan x-\sin x=\frac{\sin x(1-\cos x)}{\cos x} \sim \frac{x^3}{2}$。<strong>乘除可换，加减慎换</strong>。</div>
<div class="method"><strong>解题套路</strong>
<ol>
<li>$\frac{0}{0}$ 含三角：用等价表或凑 $\frac{\sin \alpha}{\alpha}$；</li>
<li>$1^{\infty}$ 型：凑 $(1+\alpha)^{1/\alpha} \to \mathrm{e}$；</li>
<li>乘除：用等价替换化简；</li>
<li>加减：先恒等变形再替换。</li>
</ol></div>`,
      examples: [
        {
          title: "例1 第一个重要极限的应用",
          problem: String.raw`<p>求极限 $\lim_{x \to 0}\dfrac{\sin 3x}{\tan 5x}$。</p>`,
          solution: String.raw`<p>【分析】$\dfrac{0}{0}$ 型，分子分母都是三角函数，凑重要极限或等价替换均可。</p>
<p>【解】法一（凑结构）：$\dfrac{\sin 3x}{\tan 5x}=\dfrac{\sin 3x}{3x}\cdot\dfrac{5x}{\tan 5x}\cdot\dfrac{3x}{5x}$。</p>
<p>因 $x \to 0$ 时 $3x \to 0$、$5x \to 0$，前两个因子都趋于 $1$，故极限为 $\dfrac{3}{5}$。</p>
<p>法二（等价替换）：$x \to 0$ 时 $\sin 3x \sim 3x$，$\tan 5x \sim 5x$，两者都是乘除因子，可替换：原式 $=\lim_{x \to 0}\dfrac{3x}{5x}=\dfrac{3}{5}$。</p>
<p>【点评】$\dfrac{\sin ax}{\tan bx} \to \dfrac{a}{b}$ 可作为小结论，但考试建议写出替换或凑结构的依据，体现得分点。</p>`
        },
        {
          title: "例2 第二个重要极限：1 的无穷次方型",
          problem: String.raw`<p>求极限 $\lim_{x \to \infty}\left(1+\dfrac{3}{x}\right)^{2x}$。</p>`,
          solution: String.raw`<p>【分析】底 $1+\dfrac{3}{x} \to 1$，指数 $2x \to \infty$，是 $1^{\infty}$ 型。目标：凑出 $(1+\alpha)^{1/\alpha}$，这里 $\alpha=\dfrac{3}{x}$，其倒数是 $\dfrac{x}{3}$。</p>
<p>【解】$\left(1+\dfrac{3}{x}\right)^{2x}=\left[\left(1+\dfrac{3}{x}\right)^{x/3}\right]^{6}$。</p>
<p>当 $x \to \infty$ 时 $\dfrac{3}{x} \to 0$，由第二个重要极限，方括号内趋于 $\mathrm{e}$，故原极限为 $\mathrm{e}^6$。</p>
<p>【点评】通用套路：$(1+\alpha)^{\text{指数}}=\left[(1+\alpha)^{1/\alpha}\right]^{\alpha\cdot\text{指数}}$，只需再求「$\alpha \times$ 指数」的极限。本题 $\dfrac{3}{x}\cdot 2x=6$，一步到位。</p>`
        },
        {
          title: "例3 加减结构：为什么不能乱换等价无穷小",
          problem: String.raw`<p>求极限 $\lim_{x \to 0}\dfrac{\tan x-\sin x}{x^3}$。</p>`,
          solution: String.raw`<p>【分析】分子是差式。若把 $\tan x$ 与 $\sin x$ 都换成 $x$，分子变成 $0$，会误判极限为 $0$——这正是「加减慎换」的反面教材。应先恒等变形，把差化成乘积。</p>
<p>【解】$\tan x-\sin x=\dfrac{\sin x}{\cos x}-\sin x=\dfrac{\sin x(1-\cos x)}{\cos x}$。</p>
<p>于是原式 $=\lim_{x \to 0}\dfrac{\sin x(1-\cos x)}{x^3\cos x}$。此时分子是乘积结构，可替换：$\sin x \sim x$，$1-\cos x \sim \dfrac{x^2}{2}$，$\cos x \to 1$。</p>
<p>原式 $=\lim_{x \to 0}\dfrac{x\cdot\frac{x^2}{2}}{x^3\cdot 1}=\dfrac{1}{2}$。</p>
<p>【点评】$\tan x-\sin x \sim \dfrac{x^3}{2}$ 是常用结论，值得记住。核心教训：等价无穷小相差一个高阶量，加减时这个高阶量可能恰好是主部，直接替换会把它丢掉。</p>`
        }
      ],
      exercises: [
        {
          id: "ch1s4q1",
          type: "choice",
          difficulty: 1,
          tags: ["无穷小"],
          style: "概念",
          stem: String.raw`<p>「无穷小量」指的是（　）</p>`,
          options: [
            String.raw`绝对值非常小的数`,
            String.raw`数值 $0$`,
            String.raw`以零为极限的变量`,
            String.raw`负无穷大量`
          ],
          answer: 2,
          hint: String.raw`<p>无穷小描述的是变化趋势，不是数的大小。</p>`,
          solution: String.raw`<p>【思路】回到定义 1.7。</p>
<p>【解】无穷小量是在某变化过程中以 $0$ 为极限的<strong>变量</strong>，C 正确。</p>
<p>A 错：$0.000001$ 再小也是固定常数，不趋于 $0$（除非过程无关）；B 错：$0$ 只是唯一可作为无穷小的常数，不能代表概念本身；D 错：负无穷大是绝对值无限增大，恰与无穷小相反。</p>
<p>【答案】C</p>
<p>【易错点】把无穷小理解成「很小的数」。判断无穷小必须指明变化过程：$x^2$ 在 $x \to 0$ 时是无穷小，在 $x \to \infty$ 时是无穷大。</p>`
        },
        {
          id: "ch1s4q2",
          type: "numeric",
          difficulty: 2,
          tags: ["重要极限"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to 0}\dfrac{\sin 5x}{x}$。（结果用数值作答）</p>`,
          answer: 5,
          hint: String.raw`<p>凑 sin u/u 的结构，这里 u=5x。</p>`,
          solution: String.raw`<p>【思路】第一个重要极限的系数形式。</p>
<p>【解】$\dfrac{\sin 5x}{x}=5\cdot\dfrac{\sin 5x}{5x}$。当 $x \to 0$ 时 $5x \to 0$，故 $\dfrac{\sin 5x}{5x} \to 1$，极限为 $5$。</p>
<p>【答案】5</p>
<p>【易错点】漏乘系数 $5$；一般地 $\lim_{x \to 0}\dfrac{\sin ax}{x}=a$。</p>`
        },
        {
          id: "ch1s4q3",
          type: "choice",
          difficulty: 2,
          tags: ["等价无穷小"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim_{x \to 0}\dfrac{1-\cos x}{x^2}$ 等于（　）</p>`,
          options: [
            String.raw`$0$`,
            String.raw`$\dfrac{1}{2}$`,
            String.raw`$1$`,
            String.raw`$2$`
          ],
          answer: 1,
          hint: String.raw`<p>用半角公式 1−cos x=2sin²(x/2)，或等价无穷小 1−cos x∼x²/2。</p>`,
          solution: String.raw`<p>【思路】把 $1-\cos x$ 化成平方结构。</p>
<p>【解】$1-\cos x=2\sin^2\dfrac{x}{2}$，故原式 $=\lim_{x \to 0}\dfrac{2\sin^2\frac{x}{2}}{x^2}=\lim_{x \to 0}\dfrac{1}{2}\left(\dfrac{\sin\frac{x}{2}}{\frac{x}{2}}\right)^2=\dfrac{1}{2}\cdot 1^2=\dfrac{1}{2}$。</p>
<p>【答案】B</p>
<p>【易错点】记错等价关系 $1-\cos x \sim \dfrac{x^2}{2}$（不是 $x^2$）；用半角公式时系数 $2$ 与分母的 $4$ 约成 $\dfrac{1}{2}$，容易算成 $2$。</p>`
        },
        {
          id: "ch1s4q4",
          type: "numeric",
          difficulty: 2,
          tags: ["等价无穷小"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to 0}\dfrac{\ln(1+3x)}{x}$。（结果用数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>x→0 时 ln(1+u)∼u，这里 u=3x。</p>`,
          solution: String.raw`<p>【思路】等价无穷小替换（乘除因子）。</p>
<p>【解】$x \to 0$ 时 $3x \to 0$，故 $\ln(1+3x) \sim 3x$。原式 $=\lim_{x \to 0}\dfrac{3x}{x}=3$。</p>
<p>（也可凑第二个重要极限：$\dfrac{\ln(1+3x)}{x}=3\ln(1+3x)^{1/(3x)} \to 3\ln\mathrm{e}=3$。）</p>
<p>【答案】3</p>
<p>【易错点】把 $\ln(1+3x)$ 换成 $x$ 而漏掉系数 $3$；等价表中的 $x$ 是「方框」，必须整体代入。</p>`
        },
        {
          id: "ch1s4q5",
          type: "choice",
          difficulty: 3,
          tags: ["重要极限"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim_{x \to \infty}\left(1-\dfrac{1}{x}\right)^{2x}$ 等于（　）</p>`,
          options: [
            String.raw`$\mathrm{e}^{-2}$`,
            String.raw`$\mathrm{e}^{2}$`,
            String.raw`$1$`,
            String.raw`$\mathrm{e}^{-1}$`
          ],
          answer: 0,
          hint: String.raw`<p>把底写成 1+(−1/x)，方框是 −1/x，注意符号。</p>`,
          solution: String.raw`<p>【思路】$1^{\infty}$ 型，凑 $(1+\alpha)^{1/\alpha}$，这里 $\alpha=-\dfrac{1}{x} \to 0$。</p>
<p>【解】$\left(1-\dfrac{1}{x}\right)^{2x}=\left[\left(1-\dfrac{1}{x}\right)^{-x}\right]^{-2}$。</p>
<p>方括号内 $\to \mathrm{e}$，故极限为 $\mathrm{e}^{-2}$。</p>
<p>【答案】A</p>
<p>【易错点】忽略负号得 $\mathrm{e}^2$；或忘记指数上的 $2$ 倍得 $\mathrm{e}^{-1}$。通用结论：$\left(1+\dfrac{a}{x}\right)^{bx} \to \mathrm{e}^{ab}$。</p>`
        },
        {
          id: "ch1s4q6",
          type: "numeric",
          difficulty: 3,
          tags: ["等价无穷小"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to 0}\dfrac{\mathrm{e}^{3x}-1}{2x}$。（结果用小数作答）</p>`,
          answer: 1.5,
          hint: String.raw`<p>e^u−1∼u（u→0），这里 u=3x。</p>`,
          solution: String.raw`<p>【思路】乘除结构，直接等价替换。</p>
<p>【解】$x \to 0$ 时 $\mathrm{e}^{3x}-1 \sim 3x$，故原式 $=\lim_{x \to 0}\dfrac{3x}{2x}=\dfrac{3}{2}=1.5$。</p>
<p>【答案】1.5</p>
<p>【易错点】把 $\mathrm{e}^{3x}-1$ 换成 $x$（漏系数 $3$）；注意等价的是「$\mathrm{e}^{\alpha}-1$」整体，不是 $\mathrm{e}^{\alpha}$。</p>`
        },
        {
          id: "ch1s4q7",
          type: "choice",
          difficulty: 4,
          tags: ["等价无穷小"],
          style: "期末",
          stem: String.raw`<p>极限 $\lim_{x \to 0}\dfrac{\cos x-1}{x\tan 2x}$ 等于（　）</p>`,
          options: [
            String.raw`$-\dfrac{1}{4}$`,
            String.raw`$\dfrac{1}{4}$`,
            String.raw`$-\dfrac{1}{2}$`,
            String.raw`$0$`
          ],
          answer: 0,
          hint: String.raw`<p>cos x−1=−(1−cos x)∼−x²/2，tan 2x∼2x，注意负号。</p>`,
          solution: String.raw`<p>【思路】分子分母都是乘除因子，可替换，但要先处理符号。</p>
<p>【解】$\cos x-1=-(1-\cos x) \sim -\dfrac{x^2}{2}$；$\tan 2x \sim 2x$。</p>
<p>原式 $=\lim_{x \to 0}\dfrac{-\frac{x^2}{2}}{x\cdot 2x}=-\dfrac{1}{4}$。</p>
<p>【答案】A</p>
<p>【易错点】把 $\cos x-1$ 直接当成 $1-\cos x$ 丢掉负号（得 B）；$\tan 2x$ 换成 $x$ 漏系数 $2$（得 C）。</p>`
        },
        {
          id: "ch1s4q8",
          type: "numeric",
          difficulty: 4,
          tags: ["等价无穷小"],
          style: "期末",
          stem: String.raw`<p>求极限 $\lim_{x \to 0}\dfrac{\sqrt{1+x^2}-1}{1-\cos x}$。（结果用数值作答）</p>`,
          answer: 1,
          hint: String.raw`<p>(1+u)^(1/2)−1∼u/2，这里 u=x²；分母用 1−cos x∼x²/2。</p>`,
          solution: String.raw`<p>【思路】分子用幂函数等价式，分母用余弦等价式。</p>
<p>【解】$\sqrt{1+x^2}-1=(1+x^2)^{1/2}-1 \sim \dfrac{1}{2}x^2$；$1-\cos x \sim \dfrac{x^2}{2}$。</p>
<p>原式 $=\lim_{x \to 0}\dfrac{\frac{x^2}{2}}{\frac{x^2}{2}}=1$。</p>
<p>（也可有理化验证：$\sqrt{1+x^2}-1=\dfrac{x^2}{\sqrt{1+x^2}+1}$，与 $1-\cos x$ 之比趋于 $\dfrac{1}{2}\div\dfrac{1}{2}=1$。）</p>
<p>【答案】1</p>
<p>【易错点】把 $\sqrt{1+x^2}-1$ 换成 $x^2$（漏 $\dfrac{1}{2}$）得 $2$；整体是 $x^2$ 而不是 $x$，阶数要算对。</p>`
        },
        {
          id: "ch1s4q9",
          type: "numeric",
          difficulty: 5,
          tags: ["重要极限", "数列极限"],
          style: "考研",
          stem: String.raw`<p>求极限 $\lim_{n \to \infty}n\sin\left(2\pi\sqrt{n^2+1}\right)$。（结果用小数作答，保留四位小数）</p>`,
          answer: 3.1416,
          tolerance: 0.001,
          hint: String.raw`<p>正弦以 2π 为周期：先减去 2πn，再对 √(n²+1)−n 有理化。</p>`,
          solution: String.raw`<p>【思路】$\sqrt{n^2+1}$ 不是整数，但减去 $n$ 后是小量；利用周期性把大自变量化成小自变量，再用重要极限。</p>
<p>【解】由 $\sin$ 的周期 $2\pi$：$\sin(2\pi\sqrt{n^2+1})=\sin\left(2\pi(\sqrt{n^2+1}-n)\right)=\sin\dfrac{2\pi}{\sqrt{n^2+1}+n}$。</p>
<p>记 $t_n=\dfrac{2\pi}{\sqrt{n^2+1}+n} \to 0$，则</p>
<p>$$n\sin t_n=n t_n\cdot\dfrac{\sin t_n}{t_n}.$$</p>
<p>其中 $n t_n=\dfrac{2\pi n}{\sqrt{n^2+1}+n} \to \dfrac{2\pi}{2}=\pi$，且 $\dfrac{\sin t_n}{t_n} \to 1$，故极限为 $\pi \approx 3.1416$。</p>
<p>【答案】3.1416（即 $\pi$）</p>
<p>【易错点】看到 $\sin$ 的自变量趋于无穷就断言振荡发散——这里自变量与 $2\pi n$ 的差趋于 $0$，周期性是关键；有理化 $\sqrt{n^2+1}-n=\dfrac{1}{\sqrt{n^2+1}+n}$ 必须熟练。</p>`
        }
      ]
    },
    {
      id: "ch1s5",
      title: "函数的连续性",
      minutes: 40,
      concept: String.raw`<p>直觉上，连续函数的图像「一笔能画完、不断开」：气温随时间连续变化，而电梯的楼层显示随时间跳变。数学上，连续就是「自变量变化一点点，函数值也只变化一点点」，用极限语言可以精确刻画。</p>
<div class="def"><strong>定义 1.9（连续）</strong> 设 $f(x)$ 在 $x_0$ 的某邻域内有定义。下列三种表述等价，满足其一即称 $f$ 在 $x_0$ 处<strong>连续</strong>：
<ul>
<li>$\lim_{x \to x_0}f(x)=f(x_0)$；</li>
<li>$\lim_{\Delta x \to 0}\Delta y=0$，其中 $\Delta y=f(x_0+\Delta x)-f(x_0)$；</li>
<li>对任意 $\varepsilon>0$，存在 $\delta>0$，当 $|x-x_0|<\delta$ 时 $|f(x)-f(x_0)|<\varepsilon$。</li>
</ul></div>
<p>第一种表述最常用，它包含三个缺一不可的条件：<strong>在 $x_0$ 有定义；极限存在；极限值等于函数值</strong>。注意与极限定义的区别：这里 $|x-x_0|<\delta$ 不排除 $x=x_0$，因为要比较的正是该点的函数值。</p>
<p>只满足 $\lim_{x \to x_0^-}f(x)=f(x_0)$ 称<strong>左连续</strong>，右侧类似称<strong>右连续</strong>。$f$ 在闭区间 $[a,b]$ 上连续，指在 $(a,b)$ 内每点连续，且在左端点 $a$ 右连续、右端点 $b$ 左连续。</p>
<div class="def"><strong>定义 1.10（间断点分类）</strong> 函数不连续的点称间断点。设 $x_0$ 是间断点：
<ul>
<li><strong>第一类</strong>：左右极限都存在。若左极限 $=$ 右极限（但不等于 $f(x_0)$ 或 $f$ 在该点无定义），称<strong>可去间断点</strong>，如 $\dfrac{\sin x}{x}$ 在 $x=0$；若左极限 $\ne$ 右极限，称<strong>跳跃间断点</strong>，如符号函数在 $x=0$。</li>
<li><strong>第二类</strong>：左右极限至少有一个不存在。包括<strong>无穷间断点</strong>（如 $\dfrac{1}{x}$ 在 $x=0$）与<strong>振荡间断点</strong>（如 $\sin\dfrac{1}{x}$ 在 $x=0$）。</li>
</ul></div>
<p>「可去」的含义：补充或修改该点的函数值使其等于极限值，函数就连续了。例如给 $\dfrac{\sin x}{x}$ 补充定义 $f(0)=1$。</p>
<h4>闭区间上连续函数的性质</h4>
<div class="thm"><strong>定理 1.11（最值定理）</strong> 若 $f$ 在闭区间 $[a,b]$ 上连续，则 $f$ 在 $[a,b]$ 上必能取到最大值与最小值。</div>
<div class="thm"><strong>定理 1.12（介值定理）</strong> 若 $f$ 在 $[a,b]$ 上连续，且 $f(a) \ne f(b)$，则对介于 $f(a)$ 与 $f(b)$ 之间的任何实数 $\mu$，至少存在一点 $c$（$a&lt;c&lt;b$）使 $f(c)=\mu$。</div>
<div class="thm"><strong>定理 1.13（零点定理）</strong> 若 $f$ 在 $[a,b]$ 上连续，且 $f(a)\cdot f(b)<0$，则至少存在一点 $c$（$a&lt;c&lt;b$）使 $f(c)=0$。</div>
<p>几何直觉：一条不断开的曲线，从 $x$ 轴下方连到上方，必然穿过 $x$ 轴。这是证「方程有根」的标准工具。例如 $f(x)=x^3-3x+1$：$f(0)=1>0$，$f(1)=-1<0$，故方程 $x^3-3x+1=0$ 在 $(0,1)$ 内至少有一根。</p>
<div class="thm"><strong>定理 1.14（初等函数的连续性）</strong> 基本初等函数在其定义域内连续；连续函数的和、差、积、商（分母不为零）与复合仍连续。因此<strong>一切初等函数在其定义区间内都连续</strong>。</div>
<p>实用推论：求初等函数在定义区间内某点的极限，直接代入即可：$\lim_{x \to 1}\dfrac{x^2+1}{x+2}=\dfrac{2}{3}$。</p>
<div class="warn"><strong>易错警示</strong> ① 最值、介值、零点定理的条件「闭区间 + 连续」缺一不可：$\dfrac{1}{x}$ 在开区间 $(0,1)$ 连续却无最大值；② 零点定理只保证根<strong>存在</strong>，不保证唯一，也不给出根的位置；③ $f(a)f(b)>0$ 时区间内仍可能有根（如 $x^2$ 在 $[-1,1]$），不能反推无根。</div>
<div class="method"><strong>解题套路</strong>
<ol>
<li>判断间断点类型：求该点左右极限 → 都存在？→ 相等？→ 对号入座；</li>
<li>分段函数定参数使连续：分界点处令「左极限 = 右极限 = 函数值」列方程；</li>
<li>证方程有根：构造 $f$，验证闭区间连续，找两个异号点，引用零点定理。</li>
</ol></div>`,
      examples: [
        {
          title: "例1 判断间断点类型并修复",
          problem: String.raw`<p>指出函数 $f(x)=\dfrac{x^2-1}{x-1}$ 的间断点及其类型；能否补充定义使它在整个实数轴上连续？</p>`,
          solution: String.raw`<p>【分析】先找无定义点，再求该点极限，按分类标准对号入座。</p>
<p>【解】$f$ 在 $x=1$ 无定义，故 $x=1$ 是间断点。</p>
<p>$\lim_{x \to 1}\dfrac{x^2-1}{x-1}=\lim_{x \to 1}(x+1)=2$，左右极限都存在且相等，故 $x=1$ 是<strong>第一类可去间断点</strong>。</p>
<p>补充定义 $f(1)=2$，则新函数在 $x=1$ 处极限值等于函数值，连续；其余点本来就是初等函数的连续点。于是函数在整个实数轴上连续。</p>
<p>【点评】「可去」二字的含义就是「补一个点就能修好」。若极限为无穷则是第二类无穷间断点，补任何值都修不好。</p>`
        },
        {
          title: "例2 分段函数定参数使其连续",
          problem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} \dfrac{\sin 2x}{x}, & x<0 \\ a+x, & x \ge 0 \end{cases}$$</p><p>在 $x=0$ 处连续，求常数 $a$。</p>`,
          solution: String.raw`<p>【分析】连续要求「左极限 = 右极限 = 函数值」，分别算出三者再列方程。</p>
<p>【解】左极限：$\lim_{x \to 0^-}\dfrac{\sin 2x}{x}=2\lim_{x \to 0^-}\dfrac{\sin 2x}{2x}=2$。</p>
<p>右极限：$\lim_{x \to 0^+}(a+x)=a$；函数值 $f(0)=a+0=a$。</p>
<p>由连续条件 $2=a$，得 $a=2$。</p>
<p>【点评】分段点连续性的三件套：左极限、右极限、函数值。本题右极限与函数值自动相等（右侧表达式在 $0$ 处连续），只需令其等于左极限。若题目改为「极限存在」，则只要求左右极限相等，不涉及函数值。</p>`
        },
        {
          title: "例3 零点定理证明方程有根",
          problem: String.raw`<p>证明：方程 $x^3-3x+1=0$ 在区间 $(0,1)$ 内至少有一个实根。</p>`,
          solution: String.raw`<p>【分析】构造左端函数，验证零点定理的两个条件：闭区间连续、端点异号。</p>
<p>【解】设 $f(x)=x^3-3x+1$。$f$ 是多项式，在 $[0,1]$ 上连续。</p>
<p>计算端点值：$f(0)=1>0$，$f(1)=1-3+1=-1<0$，故 $f(0)\cdot f(1)<0$。</p>
<p>由零点定理，存在 $c$（$0&lt;c<1$）使 $f(c)=0$，即方程在 $(0,1)$ 内至少有一个实根。</p>
<p>【点评】答题必须写明「连续」与「异号」两个条件的验证，再引用定理，三步缺一不可。顺带一提：$f(-2)=-1<0$，$f(-1)=3>0$，$f(2)=3>0$，同法可证另外两根分别在 $(-2,-1)$ 与 $(1,2)$ 内——三次方程恰有三个实根。</p>`
        }
      ],
      exercises: [
        {
          id: "ch1s5q1",
          type: "choice",
          difficulty: 1,
          tags: ["连续性"],
          style: "概念",
          stem: String.raw`<p>「$f(x)$ 在 $x_0$ 处连续」是「$\lim_{x \to x_0}f(x)$ 存在」的（　）</p>`,
          options: [
            String.raw`充分非必要条件`,
            String.raw`必要非充分条件`,
            String.raw`充要条件`,
            String.raw`既不充分也不必要条件`
          ],
          answer: 0,
          hint: String.raw`<p>连续 ⇒ 极限存在；反过来想可去间断点的例子。</p>`,
          solution: String.raw`<p>【思路】连续的定义本身就包含极限存在。</p>
<p>【解】连续要求极限存在且等于函数值，故连续 $\Rightarrow$ 极限存在，充分性成立。</p>
<p>反之不成立：$f(x)=\dfrac{\sin x}{x}$ 在 $x=0$ 无定义（或补充 $f(0)=5$），极限存在（为 $1$）但不连续。故非必要。</p>
<p>【答案】A（充分非必要条件）</p>
<p>【易错点】把连续与极限存在等同。连续比极限存在多两个要求：有定义、极限值等于函数值。</p>`
        },
        {
          id: "ch1s5q2",
          type: "choice",
          difficulty: 2,
          tags: ["连续性", "间断点"],
          style: "期末",
          stem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} x^2+1, & x<1 \\ 3x-1, & x \ge 1 \end{cases}$$</p><p>则 $f(x)$ 在 $x=1$ 处（　）</p>`,
          options: [
            String.raw`是跳跃间断点`,
            String.raw`是可去间断点`,
            String.raw`连续`,
            String.raw`是无穷间断点`
          ],
          answer: 2,
          hint: String.raw`<p>算左极限、右极限、函数值三个量，全部相等才连续。</p>`,
          solution: String.raw`<p>【思路】三件套逐一计算。</p>
<p>【解】左极限：$\lim_{x \to 1^-}(x^2+1)=2$；右极限：$\lim_{x \to 1^+}(3x-1)=2$；函数值 $f(1)=3\cdot 1-1=2$。</p>
<p>三者相等，故 $f$ 在 $x=1$ 处连续。</p>
<p>【答案】C</p>
<p>【易错点】只比较左右极限就下结论（本题恰好函数值也相等）；若 $f(1)$ 被定义成别的值，就变成可去间断点。</p>`
        },
        {
          id: "ch1s5q3",
          type: "choice",
          difficulty: 2,
          tags: ["间断点"],
          style: "期末",
          stem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} \sin\dfrac{1}{x}, & x \ne 0 \\ 0, & x=0 \end{cases}$$</p><p>则 $x=0$ 是 $f(x)$ 的（　）</p>`,
          options: [
            String.raw`可去间断点`,
            String.raw`跳跃间断点`,
            String.raw`无穷间断点`,
            String.raw`振荡间断点`
          ],
          answer: 3,
          hint: String.raw`<p>x→0 时 1/x→∞，sin(1/x) 在 −1 与 1 之间无限次振荡。</p>`,
          solution: String.raw`<p>【思路】判断左右极限是否存在。</p>
<p>【解】当 $x \to 0$ 时 $\dfrac{1}{x} \to \infty$，$\sin\dfrac{1}{x}$ 在 $[-1,1]$ 内无限振荡，左右极限都不存在，故为第二类间断点中的<strong>振荡间断点</strong>。</p>
<p>它不是无穷间断点：函数值始终有界（$|\sin| \le 1$），并不趋于无穷。</p>
<p>【答案】D</p>
<p>【易错点】把「极限不存在」一律当成无穷间断点；振荡与无穷的区别在于函数值是否无界。</p>`
        },
        {
          id: "ch1s5q4",
          type: "fill",
          difficulty: 2,
          tags: ["间断点"],
          style: "期末",
          stem: String.raw`<p>函数 $f(x)=\dfrac{x^2-4}{x-2}$ 的间断点是 $x=$______。（填数值）</p>`,
          answer: ["2", "x=2"],
          hint: String.raw`<p>找使分母为零的点。</p>`,
          solution: String.raw`<p>【思路】初等函数在定义区间内连续，间断点只可能出现在无定义处。</p>
<p>【解】分母 $x-2=0$ 得 $x=2$，函数在该点无定义，故间断点为 $x=2$。</p>
<p>（进一步：$\lim_{x \to 2}\dfrac{x^2-4}{x-2}=\lim_{x \to 2}(x+2)=4$，故它是可去间断点。）</p>
<p>【答案】2</p>
<p>【易错点】约分后得 $x+2$ 就认为没有间断点——约分不改变原函数的定义域，$x=2$ 处原函数仍无定义。</p>`
        },
        {
          id: "ch1s5q5",
          type: "numeric",
          difficulty: 3,
          tags: ["连续性", "重要极限"],
          style: "期末",
          stem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} \dfrac{\sin 3x}{x}, & x \ne 0 \\ a, & x=0 \end{cases}$$</p><p>在 $x=0$ 处连续，求常数 $a$ 的值。（结果用数值作答）</p>`,
          answer: 3,
          hint: String.raw`<p>连续要求 a 等于 x→0 时的极限，用重要极限求之。</p>`,
          solution: String.raw`<p>【思路】$a=f(0)$ 必须等于 $\lim_{x \to 0}f(x)$。</p>
<p>【解】$\lim_{x \to 0}\dfrac{\sin 3x}{x}=3\lim_{x \to 0}\dfrac{\sin 3x}{3x}=3\cdot 1=3$。</p>
<p>故 $a=3$。</p>
<p>【答案】3</p>
<p>【易错点】漏掉系数 $3$ 答 $1$；这类「补充定义使连续」的题，本质就是求极限。</p>`
        },
        {
          id: "ch1s5q6",
          type: "choice",
          difficulty: 3,
          tags: ["零点定理"],
          style: "概念",
          stem: String.raw`<p>设 $f(x)$ 在 $[a,b]$ 上连续。则「$f(a)\cdot f(b)<0$」是「$f(x)$ 在 $(a,b)$ 内至少有一个零点」的（　）</p>`,
          options: [
            String.raw`必要非充分条件`,
            String.raw`充分非必要条件`,
            String.raw`充要条件`,
            String.raw`既不充分也不必要条件`
          ],
          answer: 1,
          hint: String.raw`<p>正向是零点定理；反向想一个端点同号但中间有根的例子。</p>`,
          solution: String.raw`<p>【思路】正向用定理，反向举反例。</p>
<p>【解】充分性：零点定理直接给出，端点异号则区间内必有零点。</p>
<p>必要性不成立：$f(x)=x^2$ 在 $[-1,1]$ 上连续，$f(-1)f(1)=1>0$，但 $x=0$ 是零点。故非必要。</p>
<p>【答案】B（充分非必要条件）</p>
<p>【易错点】误以为端点同号就无根；零点定理是「存在性」的充分判据，不是充要判据。</p>`
        },
        {
          id: "ch1s5q7",
          type: "choice",
          difficulty: 4,
          tags: ["间断点"],
          style: "期末",
          stem: String.raw`<p>函数 $f(x)=\dfrac{x^2-1}{x^2-3x+2}$ 的间断点情况是（　）</p>`,
          options: [
            String.raw`$x=1$ 是跳跃间断点，$x=2$ 是无穷间断点`,
            String.raw`$x=1$ 是可去间断点，$x=2$ 是无穷间断点`,
            String.raw`$x=1$ 是无穷间断点，$x=2$ 是可去间断点`,
            String.raw`$x=1$ 与 $x=2$ 都是可去间断点`
          ],
          answer: 1,
          hint: String.raw`<p>分子分母都分解因式，看哪些零因子能约掉：约得掉的可去，约不掉的无穷。</p>`,
          solution: String.raw`<p>【思路】先分解：分子 $(x-1)(x+1)$，分母 $(x-1)(x-2)$，间断点候选 $x=1,2$。</p>
<p>【解】在 $x=1$：$\lim_{x \to 1}\dfrac{(x-1)(x+1)}{(x-1)(x-2)}=\lim_{x \to 1}\dfrac{x+1}{x-2}=\dfrac{2}{-1}=-2$，极限存在，故 $x=1$ 是<strong>可去间断点</strong>。</p>
<p>在 $x=2$：约分后 $\dfrac{x+1}{x-2}$ 的分子趋于 $3 \ne 0$、分母趋于 $0$，极限为 $\infty$，故 $x=2$ 是<strong>无穷间断点</strong>。</p>
<p>【答案】B</p>
<p>【易错点】不分解因式就断言两个都是无穷间断点；判断口诀：零因子约得掉 → 可去，约不掉 → 无穷。</p>`
        },
        {
          id: "ch1s5q8",
          type: "numeric",
          difficulty: 4,
          tags: ["连续性", "等价无穷小"],
          style: "考研",
          stem: String.raw`<p>设</p><p>$$f(x)=\begin{cases} \dfrac{\sqrt{1+ax}-1}{x}, & x \ne 0 \\ 1, & x=0 \end{cases}$$</p><p>在 $x=0$ 处连续，求常数 $a$ 的值。（结果用数值作答）</p>`,
          answer: 2,
          hint: String.raw`<p>分子有理化或用等价无穷小 (1+□)^{1/2}−1∼□/2，令极限等于 1。</p>`,
          solution: String.raw`<p>【思路】连续条件：$\lim_{x \to 0}\dfrac{\sqrt{1+ax}-1}{x}=f(0)=1$。</p>
<p>【解】有理化：$\dfrac{\sqrt{1+ax}-1}{x}=\dfrac{ax}{x(\sqrt{1+ax}+1)}=\dfrac{a}{\sqrt{1+ax}+1} \to \dfrac{a}{2}$。</p>
<p>（或等价替换：$\sqrt{1+ax}-1 \sim \dfrac{ax}{2}$，比值趋于 $\dfrac{a}{2}$。）</p>
<p>令 $\dfrac{a}{2}=1$，得 $a=2$。</p>
<p>【答案】2</p>
<p>【易错点】等价替换时漏掉 $\dfrac{1}{2}$ 得 $a=1$；有理化后记得约去 $x$ 再取极限。</p>`
        },
        {
          id: "ch1s5q9",
          type: "choice",
          difficulty: 5,
          tags: ["介值定理", "零点定理"],
          style: "考研",
          stem: String.raw`<p>设 $f(x)$ 在 $[0,1]$ 上连续，且 $f(0)=f(1)$。则下列结论正确的是（　）</p>`,
          options: [
            String.raw`必存在 $c$（$0&lt;c<1$）使 $f(c)=0$`,
            String.raw`$f(x)$ 必为常值函数`,
            String.raw`$f(x)$ 在 $[0,1]$ 上必单调`,
            String.raw`必存在 $c$（$0 \le c \le \dfrac{1}{2}$）使 $f(c)=f\left(c+\dfrac{1}{2}\right)$`
          ],
          answer: 3,
          hint: String.raw`<p>构造辅助函数 g(x)=f(x+1/2)−f(x)，考察 g(0) 与 g(1/2) 的关系。</p>`,
          solution: String.raw`<p>【思路】要证「相隔半程的两点函数值相等」，构造差函数并用零点定理。</p>
<p>【解】令 $g(x)=f\left(x+\dfrac{1}{2}\right)-f(x)$，则 $g$ 在 $\left[0,\dfrac{1}{2}\right]$ 上连续，且</p>
<p>$$\begin{aligned} g(0)&=f\left(\dfrac{1}{2}\right)-f(0),\\ g\left(\dfrac{1}{2}\right)&=f(1)-f\left(\dfrac{1}{2}\right)=f(0)-f\left(\dfrac{1}{2}\right)=-g(0).\end{aligned}$$</p>
<p>若 $g(0)=0$，取 $c=0$ 即成立；若 $g(0) \ne 0$，则 $g(0)$ 与 $g\left(\dfrac{1}{2}\right)$ 异号，由零点定理存在 $c$（$0&lt;c<\dfrac{1}{2}$）使 $g(c)=0$，即 $f(c)=f\left(c+\dfrac{1}{2}\right)$。D 正确。</p>
<p>反例排除其余选项：取 $f(x)=1+\sin 2\pi x$，满足 $f(0)=f(1)=1$，但无零点（A 错）、非常值（B 错）、不单调（C 错）。</p>
<p>【答案】D</p>
<p>【易错点】想不到构造辅助函数；「端点值相等」推不出函数为常数或单调。本题是考研经典模型：$g$ 的两端点值互为相反数，必有过零点。</p>`
        }
      ]
    }
  ]
});
