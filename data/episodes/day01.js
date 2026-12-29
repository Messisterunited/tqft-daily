window.TQFT_EPISODES.push({
  id: "day01",
  day: 1,
  date: "2026-12-23",
  level: "Level 1 · Schwarz 型 TQFT 入门",
  readingTime: "18 min 深度研读 + 2 个交互实验室 + 动画演示",
  shortTitle: "当边界流升格为全部作用量：度规无关性与环面平坦联络",
  title: "当你的边界流升格为全部作用量：没有度规、没有粒子的场论，靠什么统治真实物理？",
  heroImage: "assets/day01_hero.jpg",
  heroCaption: "三维环面 T² 上的非平凡和乐环路 γ_x（琥珀金）与 γ_y（电光青）在交点处体现不对易代数，表面缩并归零的小方格象征 F=0，下方漂浮着 k=3 量子化紧致相空间晶格。",
  summary: "从你已经掌握的外微分恒等式 dω₃ = Tr(F∧F) 与路径积分直觉出发，拆解当 Chern-Simons 3-形式独立成为 (2+1)D 全部作用量时发生的三重范式颠覆：度规彻底消失导致 H≡0、大规范变换强迫耦合常数 k∈ℤ 量子化，以及周期环面上的零模和乐如何像最低朗道能级（LLL）一样在 F=0 的世界里“凭空”撑起有限维拓扑基态空间，最终贯穿分数量子霍尔效应、拓扑纠缠熵与重离子碰撞手征磁效应（CME）。",
  bridges: [
    "衔接：QCD Topology · dω₃ = Tr(F∧F)",
    "衔接：LLL 导心不对易性 [x, y] = -iℓ_B²",
    "衔接：CGC 周期盒 [0, L)² 空间零模",
    "衔接：Delayed CME vs 平衡态 FKW 电流"
  ],
  blocks: [
    {
      type: "section",
      num: "01",
      heading: "认知碰撞：把两段你最熟悉的粒子场论直觉撞在一起",
      html: `
        <p>在常规 4 维量子色动力学（QCD）的瞬子物理中，我们很早就通过外微分认识了 <strong>Chern-Simons 3-形式</strong>（此处把规范耦合常数 $g$ 吸收进厄米 1-形式规范势 $A = A_\\mu^a T^a dx^\\mu$，取 $\\mathrm{Tr}(T^a T^b)=\\tfrac{1}{2}\\delta^{ab}$，曲率 2-形式 $F = dA - i A\\wedge A$）：</p>
        $$\\omega_3(A) = \\mathrm{Tr}\\!\\left(A \\wedge dA - \\frac{2i}{3} A \\wedge A \\wedge A\\right), \\qquad d\\omega_3(A) = \\mathrm{Tr}(F \\wedge F).$$
        <p>在 4 维 QCD 里，$\\omega_3(A)$ 只是一个<strong>配角</strong>——它是 4 维拓扑荷密度 $\\mathrm{Tr}(F\\wedge F)$ 借斯托克斯定理退化到三维无穷远边界 $S^3$ 上的表面流 $K^\\mu$。与此同时，传统高能场论给我们刻下了一条几乎不可动摇的铁律：<strong>不带外源 $J$ 的真空路径积分 $Z[0] = \\int\\mathcal{D}\\phi\\,e^{iS[\\phi]}$ 除了充当归一化分母外几乎不含物理信息</strong>；想要提取真实物理，必须插场算符求格林函数，再用 LSZ 归约掐掉在壳粒子极点 $p^2 = m^2$ 算出散射振幅与截面。</p>
        <p>现在，请你做一个 1988–1989 年 Edward Witten 创立现代拓扑量子场论（TQFT）时的激进思想实验：离开 4 维时空，直接来到一个 $(2+1)$ 维紧致无边流形 $M_3$ 上，<strong>把我们赖以生存的 Yang-Mills 动能项彻底扔掉</strong>，让 $\\omega_3(A)$ 自己升格为整个场论的<strong>全部作用量</strong>：</p>
        $$S_{\\mathrm{CS}}[A] = \\frac{k}{4\\pi} \\int_{M_3} \\mathrm{Tr}\\!\\left(A \\wedge dA - \\frac{2i}{3} A \\wedge A \\wedge A\\right).$$
        <p>请停下来逐项审视这个作用量，你会立刻遭遇三记迎头重击：</p>
        <ol>
          <li><strong>时空度规 $g_{\\mu\\nu}$ 去哪儿了？</strong><br/>在常规 Yang-Mills 作用量 $S_{\\mathrm{YM}} = -\\frac{1}{2g^2}\\int_{M_4}\\mathrm{Tr}(F\\wedge\\star F) = -\\frac{1}{4g^2}\\int d^4x\\sqrt{|g|}\\,g^{\\mu\\alpha}g^{\\nu\\beta}\\mathrm{Tr}(F_{\\mu\\nu}F_{\\alpha\\beta})$ 中，因为场强 $F$ 是 2-形式，在 4 维时空积分必须借助<strong>依赖度规 $g_{\\mu\\nu}$ 的 Hodge 星算子 $\\star$</strong>（分量上表现为逆度规 $g^{\\mu\\alpha}$ 与体积元 $\\sqrt{|g|}$）。但在 3 维流形 $M_3$ 上，$\\omega_3(A)$ <strong>天然就是 3-形式</strong>！展开坐标分量时 $dx^\\mu\\wedge dx^\\nu\\wedge dx^\\rho = \\varepsilon^{\\mu\\nu\\rho}\\,d^3x$，其中的 Levi-Civita 符号 $\\varepsilon^{\\mu\\nu\\rho}\\in\\{0,\\pm 1\\}$ 是纯反对称张量密度，不需要也不含任何 $\\sqrt{|g|}$ 或 $g^{\\mu\\nu}$。</li>
          <li><strong>没有度规，能量和哈密顿量等于多少？</strong><br/>在弯曲时空场论与广义相对论中，对称能动张量的严格定义是对度规求泛函导数：$T_{\\mu\\nu} = -\\frac{2}{\\sqrt{|g|}}\\frac{\\delta S}{\\delta g^{\\mu\\nu}}$。既然 $\\frac{\\delta S_{\\mathrm{CS}}}{\\delta g^{\\mu\\nu}} \\equiv 0$，这个理论的经典能动张量恒为零（$T_{\\mu\\nu}\\equiv 0$），从而<strong>哈密顿量 $H \\equiv 0$</strong>！系统没有任何动力学能量色散。</li>
          <li><strong>经典运动方程是什么？有胶子或光子传播吗？</strong><br/>用微分形式的分次 Leibniz 法则 $d(\\alpha\\wedge\\beta)=d\\alpha\\wedge\\beta + (-1)^{\\deg\\alpha}\\alpha\\wedge d\\beta$ 对 $A\\to A+\\delta A$ 作一阶变分（利用闭流形 $\\partial M_3 = \\emptyset$ 舍去全微分项 $d\\mathrm{Tr}(A\\wedge\\delta A)$，以及迹的循环性质）：
          $$\\delta S_{\\mathrm{CS}}[A] = \\frac{k}{4\\pi}\\int_{M_3}\\mathrm{Tr}\\!\\Big(\\delta A\\wedge dA + A\\wedge d(\\delta A) - 2i\\,\\delta A\\wedge A\\wedge A\\Big) = \\frac{k}{2\\pi}\\int_{M_3}\\mathrm{Tr}\\!\\left(\\delta A\\wedge (dA - i A\\wedge A)\\right) = \\frac{k}{2\\pi}\\int_{M_3}\\mathrm{Tr}(\\delta A\\wedge F) = 0.$$
          因此经典运动方程竟然是<strong>处处场强为零（平坦联络，Flat Connection）：$F = 0$</strong>！局域来看，所有解都只是纯规范。这里没有平面波、没有传播的胶子或光子、格林函数没有在壳极点 $1/(p^2-m^2)$，LSZ 归约连一条外腿都找不到！</li>
        </ol>
      `
    },
    {
      type: "callout",
      variant: "question",
      title: "第一重反问 · 难道这是一个“彻底死掉的空理论”？",
      html: `<p>没有度规、$H \\equiv 0$、局域处处 $F = 0$、没有任何局域传播的粒子激发——按照常规粒子场论的标准，这难道不是一个除了整体常数以外一无所有的空壳吗？它凭什么在过去三十多年里同时改写了<strong>凝聚态物理（分数量子霍尔效应与拓扑序）</strong>、<strong>量子信息（拓扑纠缠熵与拓扑量子计算）</strong>和<strong>高能理论（反常流入、纽结多项式与禁闭相分类）</strong>？请先别急着看下文，试着回想：在一个局域处处 $F=0$ 的规范场里，还有哪两类信息是“局域导数”永远看不见的？</p>`
    },
    {
      type: "section",
      num: "02",
      heading: "破局第一刀：为什么经典上连续的耦合常数 k，在量子化后被迫只能取整数？",
      html: `
        <p>像 Chern-Simons 这样<strong>作用量本身显式独立于度规 $g_{\\mu\\nu}$</strong> 的理论，称为 <strong>Schwarz 型 TQFT</strong>（另一大类借助超对称 BRST 算符扭曲得到的 Witten 型/上同调 TQFT，我们会在 Day 04 从瞬子费米子零模出发专门拆解）。</p>
        <p>局域导数看不见的第一类信息，是<strong>大规范变换的全局拓扑缠绕（Global Homotopy）</strong>。它直接砍出了微扰场论想都不敢想的第一道奇迹：<strong>耦合常数 $k$ 必须严格量子化为整数！</strong></p>
        <p>我们取最简单的三维闭流形 $M_3 = S^3$ 与规范群 $G = SU(2)$ 亲手验算。与 Yang-Mills 作用量 $\\int\\mathrm{Tr}(F\\wedge\\star F)$ 在所有规范变换下严格不变不同，Chern-Simons 作用量是由“裸规范势 $A$”直接写成的。对零场 $A=0$ 施加一次有限规范变换 $U: S^3 \\to SU(2)$，得到你熟悉的纯规范势：</p>
        $$A^U = i\\, U dU^{-1} = -i\\, (dU) U^{-1}.$$
        <p>因为纯规范满足曲率为零 $F = dA^U - i A^U\\wedge A^U = 0$，立即得到恒等式 $dA^U = i A^U\\wedge A^U$！把它直接代入 $S_{\\mathrm{CS}}[A^U]$，前两项立刻合并：</p>
        $$S_{\\mathrm{CS}}[A^U] = \\frac{k}{4\\pi}\\int_{S^3}\\mathrm{Tr}\\!\\left(i\\,(A^U)^3 - \\frac{2i}{3}(A^U)^3\\right) = \\frac{ik}{12\\pi}\\int_{S^3}\\mathrm{Tr}\\!\\left((A^U)^3\\right).$$
        <p>再把 $A^U = -i(dU)U^{-1} = -i U (U^{-1}dU) U^{-1}$ 代入，利用 $(-i)^3 = +i$、$i\\cdot(+i)=-1$ 及迹的循环不变性，我们得到：</p>
        $$S_{\\mathrm{CS}}[A^U] - S_{\\mathrm{CS}}[0] = -\\frac{k}{12\\pi}\\int_{S^3}\\mathrm{Tr}\\!\\left((U^{-1}dU)^3\\right).$$
        <p>还记得你在 4 维 QCD 真空分类里证过的那个同伦不变量吗？由于三维球面到群流形 $SU(2)\\cong S^3$ 的映射按 $\\pi_3(SU(2))=\\mathbb{Z}$ 分类，上述积分永远是 $24\\pi^2$ 的整数倍：</p>
        $$n[U] \\equiv \\frac{1}{24\\pi^2}\\int_{S^3}\\mathrm{Tr}\\!\\left((U^{-1}dU)^3\\right) \\in \\mathbb{Z} \\implies S_{\\mathrm{CS}}[A^U] - S_{\\mathrm{CS}}[0] = -\\frac{k}{12\\pi}\\cdot (24\\pi^2\\, n[U]) = -2\\pi k\\, n[U].$$
        <p>（对任意非零背景场 $A$，在闭流形 $M_3$ 上用分部积分同样严格成立 $S_{\\mathrm{CS}}[A^U] = S_{\\mathrm{CS}}[A] - 2\\pi k\\, n[U]$。）</p>
        <p><strong>看清这一步的震撼含义</strong>：</p>
        <ul>
          <li>在可以连续变回恒等矩阵的<strong>小规范变换</strong>（$n[U]=0$）下，$S_{\\mathrm{CS}}$ 确实不变；</li>
          <li>但在绕了非零圈数的<strong>大规范变换（Large Gauge Transformation，$n[U]\\in\\mathbb{Z}\\setminus\\{0\\}$）</strong>下，经典作用量 $S_{\\mathrm{CS}}$ <strong>竟然破坏了规范不变性</strong>！</li>
          <li>为什么理论没有自相矛盾而崩塌？因为在费曼路径积分 $Z(M_3) = \\int\\frac{\\mathcal{D}A}{\\mathrm{Vol}(\\mathcal{G})}\\,e^{i S_{\\mathrm{CS}}[A]}$ 中，真正决定量子振幅的不是 $S_{\\mathrm{CS}}$ 本身，而是<strong>指数相位权重 $e^{i S_{\\mathrm{CS}}[A]}$</strong>！要让路径积分在一切大规范变换下保持单值与规范不变，充要条件是：</li>
        </ul>
        $$e^{i\\Delta S_{\\mathrm{CS}}} = e^{-2\\pi i k\\, n[U]} = 1 \\quad (\\forall\\, n[U]\\in\\mathbb{Z}) \\iff \\boxed{k \\in \\mathbb{Z}.}$$
        <p>这个整数 $k$ 叫做 <strong>Chern-Simons 能级（Level）</strong>。对比 4 维 QCD 里随能标连续跑动的耦合常数 $\\alpha_s(\\mu)$，这里的 $k$ 被大规范拓扑直接锁成离散整数——任何光滑的微扰圈图修正都不可能把一个整数连续推离它自己！这就是物理中拓扑响应（如量子霍尔平台电导精度高达 $10^{-10}$）绝对受保护的场论根源。</p>
      `
    },
    {
      type: "section",
      num: "03",
      heading: "破局第二刀：处处 F=0，希尔伯特空间藏在哪里？（用 LLL 与周期盒零模秒懂）",
      html: `
        <p>现在解决第二个更尖锐的疑问：既然经典运动方程处处要求 $F=0$，没有局域波动，那量子化后整个理论的希尔伯特空间 $\\mathcal{H}$ 难道不是只有唯一一个平庸真空态（$\\dim\\mathcal{H}=1$）吗？</p>
        <p>答案取决于<strong>空间本身的拓扑</strong>——这就是局域导数看不见的第二类全局信息：<strong>不可收缩环路上的和乐（Holonomy）</strong>！</p>
        <ul>
          <li>如果空间是球面 $S^2$（没有洞，第一同伦群 $\\pi_1(S^2)=0$），任何闭合回路 $\\gamma$ 都是某个二维圆盘 $D$ 的边界。根据斯托克斯定理 $\\oint_\\gamma A = \\iint_D F = 0$，所有规范不变的 Wilson 圈都恒等于 $1$。此时平坦联络模空间确实缩成一个点，$\\dim\\mathcal{H}(S^2)=1$。</li>
          <li><strong>但是，把空间换成你在数值模拟里天天打交道的二维周期边界条件盒子 $[0,L_x)\\times[0,L_y)$！</strong> 首尾相接后，它在拓扑上是一个<strong>二维环面 $T^2 = S^1_x \\times S^1_y$（亏格 $g=1$，有一个洞）</strong>。</li>
        </ul>
        <p>为了把量子化过程算得一清二楚，我们取阿贝尔 $U(1)_k$ Chern-Simons 理论（无矩阵迹 $\\tfrac{1}{2}$ 因子时的标准归一化，在 Spin 流形上同样满足 $k\\in\\mathbb{Z}$）：</p>
        $$S_{\\mathrm{CS}}^{U(1)}[a] = \\frac{k}{4\\pi}\\int_{T^2\\times\\mathbb{R}_t} a\\wedge da = \\frac{k}{4\\pi}\\int dt\\,dx\\,dy\\,\\varepsilon^{\\mu\\nu\\rho}a_\\mu\\partial_\\nu a_\\rho.$$
        <p>选择时间规范 $a_0 = 0$。注意 $a_0$ 在作用量里没有时间导数，它是一个拉格朗日乘子，对 $a_0$ 变分直接施加<strong>高斯约束</strong>：$\\frac{k}{2\\pi}(\\partial_x a_y - \\partial_y a_x) = 0 \\implies f_{xy} = 0$。在环面 $T^2$ 上，所有满足 $f_{xy}=0$ 且无法用小规范变换消去的自由度，恰好就是你最熟悉的<strong>空间零模（$\\mathbf{k}_\\perp = \\mathbf{0}$）</strong>：</p>
        $$a_x(t,x,y) = \\frac{\\theta_x(t)}{L_x}, \\qquad a_y(t,x,y) = \\frac{\\theta_y(t)}{L_y}.$$
        <p>请核验两件事：(1) 它们的空间偏导处处为零，严格满足 $f_{xy}\\equiv 0$；(2) 绕环面两个不可收缩周期环路 $\\gamma_x, \\gamma_y$ 积分，得到两个规范不变的全局相位 $\\theta_x(t) = \\oint_{\\gamma_x} a_x\\,dx$ 与 $\\theta_y(t) = \\oint_{\\gamma_y} a_y\\,dy$。因为 $\\gamma_x, \\gamma_y$ 在环面上不围成任何圆盘，斯托克斯定理失效！唯一能改变它们的，是环面上保持单值性 $U(x+L_x,y)=U(x,y)$ 的大规范变换 $U(x,y)=\\exp\\!\\left(2\\pi i\\frac{n_x x}{L_x}+2\\pi i\\frac{n_y y}{L_y}\\right)$（$n_x,n_y\\in\\mathbb{Z}$），它使 $\\theta_x \\sim \\theta_x + 2\\pi n_x$、$\\theta_y \\sim \\theta_y + 2\\pi n_y$——也就是说，<strong>物理相空间是一个紧致的二维环面 $[0,2\\pi)^2$</strong>！</p>
        <p>把零模解代回 $a_0=0$ 下的作用量，对周期盒面积 $[0,L_x)\\times[0,L_y)$ 积分——<strong>看，盒子面积 $L_x L_y$ 与分母精确消掉</strong>（再次印证度规/尺寸无关性！）：</p>
        $$S_{\\mathrm{eff}}[\\theta_x,\\theta_y] = \\frac{k}{4\\pi}\\int dt\\,(\\theta_y\\dot{\\theta}_x - \\theta_x\\dot{\\theta}_y) = \\int dt\\left[\\frac{k}{2\\pi}\\theta_y\\dot{\\theta}_x - \\frac{d}{dt}\\!\\left(\\frac{k}{4\\pi}\\theta_x\\theta_y\\right)\\right].$$
      `
    },
    {
      type: "callout",
      variant: "insight",
      title: "跨领域顿悟时刻 · 为什么这与你的“最低朗道能级（LLL）”在数学上完全同构？",
      html: `<p>盯着有效拉氏量 $L_{\\mathrm{eff}} = \\frac{k}{2\\pi}\\theta_y\\dot{\\theta}_x$，立刻对比你在强磁场问题里最熟悉的二维电子拉氏量 $L = \\frac{1}{2}m(\\dot{x}^2+\\dot{y}^2) - eB y\\dot{x}$！当你投影到<strong>最低朗道能级（LLL，等价于冻结动能取 $m\\to 0$ 或 $eB\\to\\infty$ 极限）</strong>时，二阶动能消失，拉氏量退化为一阶导数项 $L_{\\mathrm{LLL}} = -eB y\\dot{x}$。结果发生两件神奇的事：(1) 哈密顿量 $H = p_x\\dot{x}-L = 0$，所有状态能量完全简并；(2) 原本同为空间坐标的 $x$ 和 $y$ 变成了彼此正则共轭的坐标与动量：$p_x = -eB y \\implies [\\hat{x},\\hat{y}]=-i/(eB)=-i\\ell_B^2$，于是每 $2\\pi\\ell_B^2$ 的面积容纳 1 个量子态！</p><p><strong>环面上的 Chern-Simons 量子化就是相空间里的 LLL！</strong> 读出正则动量 $p_{\\theta_x} = \\frac{\\partial L_{\\mathrm{eff}}}{\\partial\\dot{\\theta}_x} = \\frac{k}{2\\pi}\\theta_y$，立即得到正则对易关系 $[\\hat{\\theta}_x, \\hat{\\theta}_y] = \\frac{2\\pi i}{k}$！</p>`
    },
    {
      type: "section",
      num: "03B",
      heading: "精确数态：两种完全独立的方法给出相同的有限维希尔伯特空间 |k|ᵍ",
      html: `
        <p>我们可以用两种方式独立算出环面上的精确基态简并度：</p>
        <ul>
          <li><strong>方法一（相空间格子化计数）</strong>：$\\theta_x \\in [0,2\\pi)$ 跨度 $2\\pi$，共轭动量 $p_{\\theta_x} = \\frac{k}{2\\pi}\\theta_y$ 跨度 $\\frac{|k|}{2\\pi}\\cdot 2\\pi = |k|$，紧致相空间总面积为 $2\\pi |k|$。按量子力学每 $2\\pi\\hbar = 2\\pi$ 容纳 1 个正交量子态，精确得到 $\\dim\\mathcal{H}(T^2) = \\frac{2\\pi |k|}{2\\pi} = |k|$！</li>
          <li><strong>方法二（严格算符代数表示）</strong>：在环面上，唯有对大规范变换 $\\theta_{x,y}\\to\\theta_{x,y}+2\\pi$ 不变的指数化 Wilson 圈算符 $W_x \\equiv e^{i\\hat{\\theta}_x}$、$W_y \\equiv e^{i\\hat{\\theta}_y}$ 才是合法物理观测量。利用 Baker–Campbell–Hausdorff 公式 $e^A e^B = e^{[A,B]}e^B e^A$（这里 $[i\\hat{\\theta}_x, i\\hat{\\theta}_y] = -\\frac{2\\pi i}{k}$），立刻得到著名的 <strong>Weyl–’t Hooft 时钟-移位代数</strong>：
          $$W_x W_y = e^{-\\frac{2\\pi i}{k}} W_y W_x.$$
          取 $W_y$ 的本征态 $W_y|m\\rangle = e^{2\\pi i m/k}|m\\rangle$，那么 $W_y(W_x|m\\rangle) = e^{\\frac{2\\pi i}{k}} W_x W_y|m\\rangle = e^{2\\pi i(m+1)/k}(W_x|m\\rangle)$——也就是说 $W_x$ 像移位梯子一样把 $|m\\rangle$ 推进到 $|m+1\\rangle$，绕满 $|k|$ 步回到自身！因此这个代数的不可约幺正表示维数<strong>精确等于 $|k|$</strong>（$m=0,1,\\dots,|k|-1$）。</li>
        </ul>
        <p>如果把空间换成有 $g$ 个洞的闭黎曼面 $\\Sigma_g$（亏格为 $g$，拥有 $g$ 对彼此独立的不可收缩环路 $(\\gamma_{x,\\alpha}, \\gamma_{y,\\alpha})_{\\alpha=1}^g$），每一对环路贡献一个独立的 $|k|$ 维希尔伯特因子，张量积立得：</p>
        $$\\boxed{\\dim \\mathcal{H}(\\Sigma_g) = |k|^g.}$$
      `
    },
    {
      type: "lab",
      title: "交互物理实验室 1.1 · 环面 T² 平坦联络和乐与 Weyl–’t Hooft 时钟-移位代数",
      tag: "60FPS INTERACTIVE LAB",
      intro: "调节能级 k 与空间亏格 g；亲自点击按钮对基态 |m⟩ 连续作用移位算符 W_x 与时钟算符 W_y，观察紧致相空间 [0, 2π)² 上的 LLL 式格子化，并验证先作用 W_x 再作用 W_y 与反序作用之间正好相差相位 e^{-2πi/k}。",
      mount: function (container) {
        container.innerHTML = `
          <div class="lab-canvas-wrap">
            <canvas class="lab-canvas" width="840" height="330"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <label><span>Chern-Simons 能级 k</span><strong class="val-k">3</strong></label>
              <input class="in-k" type="range" min="1" max="6" step="1" value="3" />
            </div>
            <div class="ctrl-group">
              <label><span>闭曲面亏格 g (洞的个数)</span><strong class="val-g">1</strong></label>
              <input class="in-g" type="range" min="0" max="3" step="1" value="1" />
            </div>
            <button class="lab-btn btn-wx">作用 W_x (|m⟩ → |m+1⟩)</button>
            <button class="lab-btn amber btn-wy">作用 W_y (× e^{2πim/k})</button>
            <button class="lab-btn btn-reset" style="opacity:0.85;">重置 |0⟩</button>
          </div>
          <div class="lab-readout">
            <div class="readout-pill"><div class="readout-label">当前环面基态 |m⟩</div><div class="readout-value out-state">|m = 0⟩</div></div>
            <div class="readout-pill"><div class="readout-label">累计时钟相位 Arg(ψ)</div><div class="readout-value out-phase" style="color:var(--accent-2);">0° (e^{i·0})</div></div>
            <div class="readout-pill"><div class="readout-label">不对易相位 ω = e^{-2πi/k}</div><div class="readout-value out-omega" style="color:var(--accent-3);">e^{-2πi/3}</div></div>
            <div class="readout-pill"><div class="readout-label">无源配分函数 Z(Σ_g × S¹)</div><div class="readout-value out-z" style="color:var(--emerald);">3¹ = 3</div></div>
          </div>
        `;
        const canvas = container.querySelector("canvas");
        const ctx = canvas.getContext("2d");
        const inK = container.querySelector(".in-k");
        const inG = container.querySelector(".in-g");
        const valK = container.querySelector(".val-k");
        const valG = container.querySelector(".val-g");
        const outState = container.querySelector(".out-state");
        const outPhase = container.querySelector(".out-phase");
        const outOmega = container.querySelector(".out-omega");
        const outZ = container.querySelector(".out-z");

        let k = 3, g = 1, m = 0, phaseRad = 0, flashT = 0, flashType = "";
        let animId = 0, t = 0;

        function updateReadout() {
          valK.textContent = k;
          valG.textContent = g;
          outState.textContent = `|m = ${m}⟩  (共 ${k} 态)`;
          const deg = Math.round(((phaseRad * 180) / Math.PI) % 360);
          outPhase.textContent = `${deg}°  (e^{i·${(phaseRad / Math.PI).toFixed(2)}π})`;
          outOmega.textContent = k === 1 ? "+1 (平庸)" : `e^{-2πi/${k}} (${(-360 / k).toFixed(0)}°)`;
          outZ.textContent = `${k}^${g} = ${Math.pow(k, g)}`;
        }

        inK.addEventListener("input", () => { k = parseInt(inK.value, 10); m = m % k; phaseRad = 0; updateReadout(); });
        inG.addEventListener("input", () => { g = parseInt(inG.value, 10); updateReadout(); });
        container.querySelector(".btn-wx").addEventListener("click", () => { m = (m + 1) % k; flashT = 1.0; flashType = "wx"; updateReadout(); });
        container.querySelector(".btn-wy").addEventListener("click", () => { phaseRad = (phaseRad + (2 * Math.PI * m) / k) % (2 * Math.PI); flashT = 1.0; flashType = "wy"; updateReadout(); });
        container.querySelector(".btn-reset").addEventListener("click", () => { m = 0; phaseRad = 0; updateReadout(); });

        function project3D(x, y, z, cx, cy, scale, rotY, tiltX) {
          const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
          const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
          const y2 = y * Math.cos(tiltX) - z1 * Math.sin(tiltX);
          const z2 = y * Math.sin(tiltX) + z1 * Math.cos(tiltX);
          const p = 3.8 / (3.8 - z2 * 0.45);
          return [cx + x1 * scale * p, cy - y2 * scale * p, z2];
        }

        function draw() {
          t += 0.015;
          if (flashT > 0) flashT = Math.max(0, flashT - 0.035);
          const W = canvas.width, H = canvas.height;
          ctx.clearRect(0, 0, W, H);
          ctx.fillStyle = "#070c18";
          ctx.fillRect(0, 0, W, H);

          ctx.strokeStyle = "rgba(148,163,184,0.16)";
          ctx.beginPath(); ctx.moveTo(W * 0.5, 16); ctx.lineTo(W * 0.5, H - 16); ctx.stroke();

          const cx = W * 0.25, cy = H * 0.52, sc = 76;
          const R = 1.25, r = 0.5;
          const rotY = t * 0.45, tiltX = 0.55;

          ctx.lineWidth = 0.9;
          ctx.strokeStyle = "rgba(56,189,248,0.18)";
          for (let i = 0; i < 18; i++) {
            const u = (i / 18) * Math.PI * 2;
            ctx.beginPath();
            for (let j = 0; j <= 28; j++) {
              const v = (j / 28) * Math.PI * 2;
              const [sx, sy] = project3D((R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u), cx, cy, sc, rotY, tiltX);
              if (j === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
            }
            ctx.stroke();
          }

          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const u = (i / 80) * Math.PI * 2;
            const [sx, sy] = project3D((R + (r + 0.03) * Math.cos(0.3)) * Math.cos(u), (r + 0.03) * Math.sin(0.3), (R + (r + 0.03) * Math.cos(0.3)) * Math.sin(u), cx, cy, sc, rotY, tiltX);
            if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.strokeStyle = flashType === "wx" && flashT > 0 ? "#fef08a" : "#f59e0b";
          ctx.lineWidth = flashType === "wx" && flashT > 0 ? 4.2 : 2.8;
          ctx.stroke();

          ctx.beginPath();
          for (let j = 0; j <= 80; j++) {
            const v = (j / 80) * Math.PI * 2;
            const [sx, sy] = project3D((R + (r + 0.03) * Math.cos(v)) * Math.cos(0.6), (r + 0.03) * Math.sin(v), (R + (r + 0.03) * Math.cos(v)) * Math.sin(0.6), cx, cy, sc, rotY, tiltX);
            if (j === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.strokeStyle = flashType === "wy" && flashT > 0 ? "#e0f2fe" : "#38bdf8";
          ctx.lineWidth = flashType === "wy" && flashT > 0 ? 4.2 : 2.8;
          ctx.stroke();

          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 12px 'SF Mono', Menlo, monospace";
          ctx.fillText("T² 空间：不可收缩和乐 γ_x (金) & γ_y (青)", 18, 26);
          ctx.fillStyle = "#34d399";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.fillText("局域小方格 U(□) = 1 - iε²F₁₂ = 1 (平庸)", 18, H - 16);

          const bx = W * 0.54, by = 48, bw = 210, bh = 210;
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 12px 'SF Mono', Menlo, monospace";
          ctx.fillText(`紧致相空间 (θ_x, θ_y) ∈ [0,2π)² · ${k} 格量子化`, bx, 26);

          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 1.4;
          ctx.strokeRect(bx, by, bw, bh);

          const cellW = bw / k;
          for (let i = 0; i < k; i++) {
            const x0 = bx + i * cellW;
            const active = i === m;
            ctx.fillStyle = active ? "rgba(56,189,248,0.28)" : "rgba(148,163,184,0.05)";
            ctx.fillRect(x0 + 1, by + 1, cellW - 2, bh - 2);
            ctx.strokeStyle = active ? "#38bdf8" : "rgba(148,163,184,0.2)";
            ctx.lineWidth = active ? 2 : 1;
            ctx.strokeRect(x0 + 1, by + 1, cellW - 2, bh - 2);
            ctx.fillStyle = active ? "#e0f2fe" : "#64748b";
            ctx.font = active ? "700 13px 'SF Mono', Menlo, monospace" : "11px 'SF Mono', Menlo, monospace";
            ctx.textAlign = "center";
            ctx.fillText(`|${i}⟩`, x0 + cellW * 0.5, by + bh * 0.52);
          }
          ctx.textAlign = "left";
          ctx.fillStyle = "#f59e0b";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.fillText("θ_x ∈ [0, 2π)", bx + bw * 0.34, by + bh + 20);
          ctx.fillStyle = "#38bdf8";
          ctx.fillText("p_θ = kθ_y/2π", bx - 2, by - 8);

          const dcx = W * 0.895, dcy = by + bh * 0.5, dr = 52;
          ctx.strokeStyle = "rgba(148,163,184,0.3)";
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(dcx, dcy, dr, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < k; i++) {
            const a = -(2 * Math.PI * i) / k;
            ctx.fillStyle = i === m ? "#38bdf8" : "#475569";
            ctx.beginPath(); ctx.arc(dcx + dr * Math.cos(a), dcy + dr * Math.sin(a), i === m ? 4.5 : 3, 0, Math.PI * 2); ctx.fill();
          }
          const ax = dcx + (dr - 8) * Math.cos(-phaseRad);
          const ay = dcy + (dr - 8) * Math.sin(-phaseRad);
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(dcx, dcy); ctx.lineTo(ax, ay); ctx.stroke();
          ctx.fillStyle = "#fcd34d";
          ctx.beginPath(); ctx.arc(ax, ay, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.textAlign = "center";
          ctx.fillText("相位轮盘", dcx, dcy + dr + 22);
          ctx.textAlign = "left";

          animId = requestAnimationFrame(draw);
        }

        updateReadout();
        draw();
        return () => cancelAnimationFrame(animId);
      }
    },
    {
      type: "media",
      mediaType: "image",
      badge: "LOOPING ANIMATION · WEBP",
      title: "动态对比演示：空间度规剧烈拉伸形变下的 Yang-Mills 作用量 vs. Chern-Simons 拓扑不变量",
      src: "assets/day01_metric_and_torus.webp",
      caption: "左图：周期盒 T² 承受连续拉伸 λ(φ) 与剪切形变时，k=3 个量子化基态晶格仅随流形拓扑移动而永不增减；右图：依赖度规的 Yang-Mills 作用量大幅震荡，而 Chern-Simons 无源配分函数 Z(T²×S¹)=3 纹丝不动（点击可放大查看）。"
    },
    {
      type: "section",
      num: "04",
      heading: "为“无源配分函数”彻底翻案，以及用路径积分切割直觉看穿 Atiyah 公理",
      html: `
        <p>现在回头重读你在开篇的判断：<em>“无源路径积分 $Z[0]$ 除了提供归一化常数外物理信息很少。”</em> 在平直时空有传播粒子的普通 QFT 中，这句话没错——那里的希尔伯特空间是无穷维 Fock 空间，基态唯一，无源配分函数混杂着紫外发散的零点能，只能作分母约掉。</p>
        <p><strong>但在 TQFT 中，局势发生了 $180^\\circ$ 逆转！</strong> 把三维时空取为 $M_3 = \\Sigma_g \\times S^1$（空间是亏格 $g$ 的闭曲面 $\\Sigma_g$，欧氏时间周期化为周长 $\\beta$ 的圆周 $S^1$）。欧氏路径积分在数学上恒等于热力学配分函数 $\\mathrm{Tr}(e^{-\\beta H})$；既然 TQFT 的哈密顿量 <strong>$H \\equiv 0$</strong>，不插任何外源的配分函数精确等于：</p>
        $$Z(\\Sigma_g \\times S^1) = \\int \\mathcal{D}a\\,e^{-S_E[a]} = \\mathrm{Tr}_{\\mathcal{H}(\\Sigma_g)}\\!\\left(e^{-\\beta\\cdot 0}\\right) = \\mathrm{Tr}_{\\mathcal{H}(\\Sigma_g)}(\\mathbf{1}) = \\dim \\mathcal{H}(\\Sigma_g) = |k|^g!$$
        <p>无论你把欧氏时间圆周 $\\beta$ 拉长 100 倍（降温），还是把 $\\Sigma_g$ 捏扁拉伸成任何凹凸度规，$Z(\\Sigma_g\\times S^1)$ 都纹丝不动地吐出整数 $|k|^g$！在 TQFT 里，<strong>无源配分函数本身就是头号物理观测量</strong>。</p>
        <p>吃透了这一步，数学大师 Michael Atiyah (1988) 令人望而生畏的<strong>“TQFT 范畴论协边公理（Cobordism Axioms）”</strong>就彻底褪去神秘外衣，还原成三句极其自然的路径积分切割规则（对任意 $d$ 维 TQFT）：</p>
        <ol>
          <li><strong>空间切片 $\\mapsto$ 有限维态空间</strong>：给每个无边 $(d-1)$ 维空间流形 $\\Sigma$ 分配一个有限维复向量空间 $\\mathcal{H}(\\Sigma)$；两个不相连空间的并集 $\\Sigma_1 \\sqcup \\Sigma_2$ 对应张量积 $\\mathcal{H}(\\Sigma_1)\\otimes\\mathcal{H}(\\Sigma_2)$（空集 $\\emptyset \\mapsto \\mathbb{C}$）。</li>
          <li><strong>时空流形（协边）$\\mapsto$ 线性演化算符</strong>：若 $d$ 维流形 $M_d$ 以“初态空间 $\\Sigma_{\\mathrm{in}}$ 与末态空间 $\\Sigma_{\\mathrm{out}}$”为边界（即 $\\partial M_d = \\overline{\\Sigma_{\\mathrm{in}}}\\sqcup\\Sigma_{\\mathrm{out}}$，称 $M_d$ 为连接两者的<strong>协边 Cobordism</strong>），则 $M_d$ 上的路径积分给出线性映射 $Z(M_d): \\mathcal{H}(\\Sigma_{\\mathrm{in}})\\to\\mathcal{H}(\\Sigma_{\\mathrm{out}})$；若 $M_d$ 无边，则它是从 $\\mathbb{C}\\to\\mathbb{C}$ 的纯复数（流形拓扑不变量）。</li>
          <li><strong>沿公共空间粘合 = 插入完备基求和</strong>：把两段时空 $M_1$（$\\Sigma_1\\to\\Sigma_2$）与 $M_2$（$\\Sigma_2\\to\\Sigma_3$）沿着公共空间边界 $\\Sigma_2$ 缝合，路径积分满足矩阵乘法 $Z(M_2\\cup_{\\Sigma_2} M_1) = Z(M_2)\\circ Z(M_1)$——物理上不过是在中间时刻切片 $\\Sigma_2$ 上插入完备基 $\\sum_n |n\\rangle\\langle n| = \\mathbf{1}$！</li>
        </ol>
      `
    },
    {
      type: "section",
      num: "05",
      heading: "真实理论物理的三大硬核落点：凝聚态、量子纠缠与你的重离子 CME",
      html: `
        <p>不要误以为 $U(1)_k$ Chern-Simons 只是数学家的象牙塔玩具。它在当今理论物理三大前线同时扮演核心引擎：</p>
        <ul>
          <li><strong>1. 分数量子霍尔效应（FQHE）与文小刚“拓扑序”</strong>：二维电子气在强磁场中形成 $\\nu=1/m$（$m$ 为奇数）Laughlin 态时，体态存在有限能隙 $\\Delta_{\\mathrm{gap}}>0$。远低于能隙的红外有效理论正是内部涌现规范场 $a_\\mu$ 的 $U(1)_m$ CS 理论（耦合外电磁场 $\\mathcal{L}_{\\mathrm{eff}}=-\\frac{m}{4\\pi}\\varepsilon^{\\mu\\nu\\rho}a_\\mu\\partial_\\nu a_\\rho + \\frac{e}{2\\pi}\\varepsilon^{\\mu\\nu\\rho}A_\\mu\\partial_\\nu a_\\rho$）。高斯积分消去 $a_\\mu$ 立得外场响应 $\\mathcal{L}_{\\mathrm{resp}}[A]=\\frac{e^2}{4\\pi m}\\varepsilon^{\\mu\\nu\\rho}A_\\mu\\partial_\\nu A_\\rho$，对 $A_i$ 变分一行给出精确平台电导 $\\sigma_{xy}=\\frac{1}{m}\\frac{e^2}{h}$！更震撼的是 <strong>Wen & Niu (1990)</strong> 的预言：样品放在亏格 $g$ 曲面上必有无法被局域无序劈裂的 <strong>$m^g$ 重基态简并</strong>——这种没有朗道对称性破缺、没有局域序参量、只靠全局拓扑刻画的物态正是<strong>拓扑序（Topological Order）</strong>。而且耦合准粒子源 $-\\int a_\\mu j^\\mu$ 后，$a_0$ 变分给出 <strong>CS 高斯定律</strong> $f_{xy}=\\frac{2\\pi}{m}j^0$：电荷一出现就自动绑定 $1/m$ 量子磁通（Flux Attachment），这正是 Day 02 任意子编织统计的起点！</li>
          <li><strong>2. 量子信息与长程“拓扑纠缠熵”</strong>：不妨反问自己——既然 $U(1)_k$ TQFT 处处 $f_{xy}=0$、一切局域两点关联为零，在平面上切出周长为 $L_{\\partial A}$ 的圆盘区域 $A$，它的冯·诺依曼纠缠熵 $S_A = -\\mathrm{Tr}(\\rho_A\\ln\\rho_A)$ 难道只有边界短程面积律 $\\alpha L_{\\partial A}$ 吗？<strong>Kitaev & Preskill (2006)</strong> 证明，由于全局高斯约束强制穿过边界 $\\partial A$ 的闭合磁通线必须首尾相连，跨界独立构型数被普适压缩了因子 $\\mathcal{D}$，从而留下恒为负号的普适常数修正：
          $$S_A = \\alpha L_{\\partial A} - \\gamma_{\\mathrm{topo}} + \\mathcal{O}(L_{\\partial A}^{-1}), \\qquad \\gamma_{\\mathrm{topo}} = \\ln\\mathcal{D} = \\frac{1}{2}\\ln|k|.$$
          这个无法被任何有限深度局域幺正电路消除的 $\\gamma_{\\mathrm{topo}}$，正是长程拓扑纠缠的指纹！</li>
          <li><strong>3. 重离子物理与你的 Delayed CME：平衡态 FKW 公式为什么天生受拓扑保护？</strong> 在 4 维电磁理论中引入轴子/手征相角 $\\theta(t,\\mathbf{x})$（利用 $F=\\tfrac{1}{2}F_{\\mu\\nu}dx^\\mu\\wedge dx^\\nu \\implies F\\wedge F = \\tfrac{1}{4}\\varepsilon^{\\mu\\nu\\rho\\sigma}F_{\\mu\\nu}F_{\\rho\\sigma}\\,d^4x$）：
          $$S_\\theta = \\frac{e^2}{32\\pi^2}\\int_{M_4}\\theta(x)\\,\\varepsilon^{\\mu\\nu\\rho\\sigma}F_{\\mu\\nu}F_{\\rho\\sigma}\\,d^4x = \\frac{e^2}{8\\pi^2}\\int_{M_4}\\theta(x)\\,F\\wedge F \\xrightarrow{\\text{分部积分}} -\\frac{e^2}{8\\pi^2}\\int_{M_4} d\\theta\\wedge A\\wedge dA.$$
          当 $\\theta$ 沿空间坐标跳变（如 $z=0$ 畴壁）时，边界直接诱导出 3D Chern-Simons TQFT；而当 $\\theta$ 随时间均匀演化 $\\dot{\\theta}=-2\\mu_5$（即 $d\\theta=-2\\mu_5\\,dt$）时，利用 $dt\\wedge A\\wedge dA = \\mathbf{A}\\cdot(\\boldsymbol{\\nabla}\\times\\mathbf{A})\\,d^4x = \\mathbf{A}\\cdot\\mathbf{B}\\,d^4x$，作用量精确化为三维空间叶状 <strong>Chern-Simons 密度</strong>（Carroll–Field–Jackiw 项）：
          $$S_{\\mathrm{CFJ}} = \\frac{e^2\\mu_5}{4\\pi^2}\\int d^4x\\,\\mathbf{A}\\cdot(\\boldsymbol{\\nabla}\\times\\mathbf{A}) \\implies \\mathbf{J} = \\frac{\\delta S_{\\mathrm{CFJ}}}{\\delta\\mathbf{A}} = \\frac{e^2}{2\\pi^2}\\mu_5\\mathbf{B}!$$
          这正是 <strong>Fukushima–Kharzeev–Warringa (2008)</strong> 平衡态 CME 公式！从 TQFT 的高维视角俯瞰，你就瞬间明白为什么你们必须研究 <strong>Delayed CME</strong>：平衡态 CME 之所以拥有无耗散、与微观散射无关的普适系数，是因为在红外平衡态它来自一个拓扑 CS 响应；但在碰撞初瞬（$\\tau\\lesssim 0.2\\,\\mathrm{fm}/c$）的 Glasma 阶段，夸克海尚未通过非阿贝尔 Schwinger 机制从色通量管中完全建立，紫外费米子自由度远未弛豫到可以用单一拓扑外场 $\\dot{\\theta}=-2\\mu_5$ 概括的红外态！</li>
        </ul>
      `
    },
    {
      type: "lab",
      title: "交互物理实验室 1.2 · 4D θ(x)F∧F 降维对比：平衡态拓扑 CME vs. Glasma 延迟 CME 脉冲",
      tag: "HEAVY-ION BRIDGE",
      intro: "拖动碰撞演化时间 τ（fm/c）与旁观者磁场寿命 τ_B，直观对比“瞬时平衡红外拓扑响应（FKW / 空间 CS 项）”与实时 Dirac-Schwinger 演化得到的“Glasma 延迟 CME 电流脉冲（τ ≈ 0.21 fm/c 达峰）”，观察绿色阴影面积（净电荷分离量 ΔQ_y/S_⊥）为何显著小于乐观平衡模型。",
      mount: function (container) {
        container.innerHTML = `
          <div class="lab-canvas-wrap">
            <canvas class="lab-canvas" width="840" height="270"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <label><span>碰撞演化时刻 τ (fm/c)</span><strong class="val-tau">0.21 fm/c</strong></label>
              <input class="in-tau" type="range" min="0.01" max="0.80" step="0.01" value="0.21" />
            </div>
            <div class="ctrl-group">
              <label><span>磁场寿命 τ_B (fm/c)</span><strong class="val-tb">0.18 fm/c</strong></label>
              <input class="in-tb" type="range" min="0.08" max="0.40" step="0.01" value="0.18" />
            </div>
          </div>
          <div class="lab-readout">
            <div class="readout-pill"><div class="readout-label">旁观者磁场 B_y(τ)/B_0</div><div class="readout-value out-b">0.42</div></div>
            <div class="readout-pill"><div class="readout-label">平衡态 CS/FKW 预期流</div><div class="readout-value out-eq" style="color:var(--rose);">0.42</div></div>
            <div class="readout-pill"><div class="readout-label">Glasma 延迟 CME 实时流</div><div class="readout-value out-del" style="color:var(--emerald);">0.26</div></div>
          </div>
        `;
        const canvas = container.querySelector("canvas");
        const ctx = canvas.getContext("2d");
        const inTau = container.querySelector(".in-tau");
        const inTb = container.querySelector(".in-tb");
        const valTau = container.querySelector(".val-tau");
        const valTb = container.querySelector(".val-tb");
        const outB = container.querySelector(".out-b");
        const outEq = container.querySelector(".out-eq");
        const outDel = container.querySelector(".out-del");

        function bField(t, tb) { return 1 / Math.pow(1 + (t / tb) ** 2, 1.5); }
        function quarkBuild(t) { return 1 - Math.exp(-((t / 0.19) ** 2)); }

        function render() {
          const tau = parseFloat(inTau.value);
          const tb = parseFloat(inTb.value);
          valTau.textContent = `${tau.toFixed(2)} fm/c`;
          valTb.textContent = `${tb.toFixed(2)} fm/c`;

          const bNow = bField(tau, tb);
          const delNow = bNow * quarkBuild(tau);
          outB.textContent = bNow.toFixed(3);
          outEq.textContent = bNow.toFixed(3);
          outDel.textContent = delNow.toFixed(3);

          const W = canvas.width, H = canvas.height;
          ctx.clearRect(0, 0, W, H);
          ctx.fillStyle = "#070c18";
          ctx.fillRect(0, 0, W, H);

          const padL = 64, padR = 30, padT = 34, padB = 40;
          const pw = W - padL - padR, ph = H - padT - padB;
          const mapX = (x) => padL + (x / 0.8) * pw;
          const mapY = (y) => padT + ph * (1 - y);

          ctx.strokeStyle = "rgba(148,163,184,0.14)";
          ctx.lineWidth = 1;
          for (let i = 0; i <= 4; i++) {
            const y = padT + (ph * i) / 4;
            ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
          }

          ctx.beginPath();
          for (let i = 0; i <= 160; i++) {
            const x = (i / 160) * 0.8;
            const y = bField(x, tb);
            if (i === 0) ctx.moveTo(mapX(x), mapY(y)); else ctx.lineTo(mapX(x), mapY(y));
          }
          ctx.strokeStyle = "#fb7185";
          ctx.setLineDash([6, 5]);
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.moveTo(mapX(0), mapY(0));
          for (let i = 0; i <= 160; i++) {
            const x = (i / 160) * 0.8;
            ctx.lineTo(mapX(x), mapY(bField(x, tb) * quarkBuild(x)));
          }
          ctx.lineTo(mapX(0.8), mapY(0));
          ctx.closePath();
          ctx.fillStyle = "rgba(52,211,153,0.15)";
          ctx.fill();

          ctx.beginPath();
          for (let i = 0; i <= 160; i++) {
            const x = (i / 160) * 0.8;
            const y = bField(x, tb) * quarkBuild(x);
            if (i === 0) ctx.moveTo(mapX(x), mapY(y)); else ctx.lineTo(mapX(x), mapY(y));
          }
          ctx.strokeStyle = "#34d399";
          ctx.lineWidth = 2.8;
          ctx.stroke();

          const tx = mapX(tau);
          ctx.strokeStyle = "rgba(245,158,11,0.75)";
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(tx, padT); ctx.lineTo(tx, padT + ph); ctx.stroke();
          ctx.fillStyle = "#fb7185";
          ctx.beginPath(); ctx.arc(tx, mapY(bNow), 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#34d399";
          ctx.beginPath(); ctx.arc(tx, mapY(delNow), 5.5, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = "#e2e8f0";
          ctx.font = "600 12px 'SF Mono', Menlo, monospace";
          ctx.fillText("虚线(红): 平衡态红外 CS/FKW 瞬时流   |   实线(绿): Glasma Schwinger 延迟 CME 脉冲", padL, 20);
          ctx.fillStyle = "#94a3b8";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.fillText("τ = 0", padL - 10, H - 14);
          ctx.fillText("0.2 fm/c", mapX(0.2) - 22, H - 14);
          ctx.fillText("0.4 fm/c", mapX(0.4) - 22, H - 14);
          ctx.fillText("0.8 fm/c", mapX(0.8) - 28, H - 14);
        }

        inTau.addEventListener("input", render);
        inTb.addEventListener("input", render);
        render();
      }
    }
  ],
  references: [
    {
      authors: "M. F. Atiyah",
      year: 1988,
      title: "Topological quantum field theories",
      venue: "Publ. Math. IHÉS 68, 175–186",
      note: "TQFT 协边函子公理化的开山之作（仅 12 页，结构极度清晰）。",
      links: [{ label: "Numdam 公开全文", url: "https://www.numdam.org/item/PMIHES_1988__68__175_0/" }]
    },
    {
      authors: "E. Witten",
      year: 1989,
      title: "Quantum field theory and the Jones polynomial",
      venue: "Commun. Math. Phys. 121, 351–399",
      note: "现代三维非阿贝尔 Chern-Simons 拓扑场论奠基论文。",
      links: [
        { label: "DOI", url: "https://doi.org/10.1007/BF01217730" },
        { label: "Project Euclid 全文", url: "https://projecteuclid.org/journals/communications-in-mathematical-physics/volume-121/issue-3/Quantum-field-theory-and-the-Jones-polynomial/cmp/1104178138.full" }
      ]
    },
    {
      authors: "X.-G. Wen & Q. Niu",
      year: 1990,
      title: "Ground-state degeneracy of the fractional quantum Hall states in the presence of a random potential and on high-genus Riemann surfaces",
      venue: "Phys. Rev. B 41, 9377–9396",
      note: "确立分数量子霍尔态在亏格 g 曲面上的 m^g 重拓扑基态简并度。",
      links: [{ label: "DOI", url: "https://doi.org/10.1103/PhysRevB.41.9377" }]
    },
    {
      authors: "G. V. Dunne",
      year: 1999,
      title: "Aspects of Chern-Simons Theory (Les Houches Lectures)",
      venue: "arXiv:hep-th/9902115",
      note: "物理学家视角极佳讲义，详述 CS 正则量子化、大规范变换与 Maxwell-CS 拓扑质量。",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/hep-th/9902115" }]
    },
    {
      authors: "D. Tong",
      year: 2016,
      title: "Lectures on the Quantum Hall Effect (Chapter 5: Chern-Simons Theories)",
      venue: "arXiv:1606.06687",
      note: "剑桥讲义第 5 章对环面 Wilson 圈代数与 LLL 类比有最通透的推导。",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/1606.06687" }]
    },
    {
      authors: "A. Kitaev & J. Preskill",
      year: 2006,
      title: "Topological Entanglement Entropy",
      venue: "Phys. Rev. Lett. 96, 110404",
      note: "用 TQFT 导出二维拓扑序纠缠熵的普适常数修正 -γ_topo = -ln D。",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/hep-th/0510092" },
        { label: "DOI", url: "https://doi.org/10.1103/PhysRevLett.96.110404" }
      ]
    },
    {
      authors: "K. Fukushima, D. E. Kharzeev & H. J. Warringa",
      year: 2008,
      title: "The Chiral Magnetic Effect",
      venue: "Phys. Rev. D 78, 074033",
      note: "第 III.C 节专门从 (3+1)D 轴子/CS 有效作用量导出平衡态 CME 电流。",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/0808.3382" },
        { label: "DOI", url: "https://doi.org/10.1103/PhysRevD.78.074033" }
      ]
    },
    {
      authors: "D. Birmingham, M. Blau, M. Rakowski & G. Thompson",
      year: 1991,
      title: "Topological field theory",
      venue: "Phys. Rept. 209, 129–340",
      note: "系统区分 Schwarz 型与 Witten 型两类 TQFT 的经典百科全书式综述。",
      links: [{ label: "DOI", url: "https://doi.org/10.1016/0370-1573(91)90117-5" }]
    }
  ],
  quiz: [
    {
      title: "度规无关性与“拓扑质量”辨析（Maxwell–Chern-Simons 理论）",
      prompt: `<p>考虑弯曲 $(2+1)$ 维流形 $(M_3,g_{\\mu\\nu})$（号差 $(+,-,-)$）上的作用量 $S_{\\mathrm{MCS}} = -\\frac{1}{4e^2}\\int d^3x\\sqrt{|g|}\\,f_{\\mu\\nu}f^{\\mu\\nu} + \\frac{k}{4\\pi}\\int d^3x\\,\\varepsilon^{\\mu\\nu\\rho}a_\\mu\\partial_\\nu a_\\rho$（其中 $e^2$ 具有质量量纲）。</p><p><strong>(a)</strong> 计算对称能动张量 $T_{\\mu\\nu} = -\\frac{2}{\\sqrt{|g|}}\\frac{\\delta S_{\\mathrm{MCS}}}{\\delta g^{\\mu\\nu}}$ 时，CS 项的精确贡献是多少？为什么？<br/><strong>(b)</strong> 在平直时空对 $a_\\nu$ 变分，该总理论还是无局域激发的 TQFT 吗？规范玻色子获得的精确静止质量 $M$ 是多少（用 $k, e^2$ 表示）？纯 CS TQFT 对应 $e^2$ 的什么极限？</p>`,
      hint: "提示：对 (b) 定义对偶矢量 $\\tilde{f}^\\mu = \\frac{1}{2}\\varepsilon^{\\mu\\alpha\\beta}f_{\\alpha\\beta}$，利用 Bianchi 恒等式 $\\partial_\\mu\\tilde{f}^\\mu = 0$ 消去一阶导数，可化为 Klein-Gordon 方程 $(\\Box + M^2)\\tilde{f}^\\mu = 0$。"
    },
    {
      title: "U(1)₃ 环面算符代数与双环面流形配分函数",
      prompt: `<p>取能级 $k=3$ 的阿贝尔 $U(1)_3$ 理论（对应 $\\nu=1/3$ Laughlin 态）：</p><p><strong>(a)</strong> 由 $[\\hat{\\theta}_x,\\hat{\\theta}_y]=\\frac{2\\pi i}{3}$ 写出 $W_x W_y = \\omega W_y W_x$ 中复相位 $\\omega$ 的精确值，并检验 $(W_x)^3$ 与 $W_y$ 是否对易。<br/><strong>(b)</strong> 在双环面 $M_3=\\Sigma_2\\times S^1$（亏格 $g=2$）上，$Z(\\Sigma_2\\times S^1)$ 的精确值是多少？把欧氏时间 $\\beta\\to 2\\beta$ 且空间面积放大 $5$ 倍后它变为多少？</p>`,
      hint: "提示：使用 Baker-Campbell-Hausdorff 公式 $e^A e^B = e^{[A,B]} e^B e^A$，并利用 $H \\equiv 0$ 与度规无关性。"
    },
    {
      title: "4D 拓扑绝缘体表面的“半整数能级佯谬”",
      prompt: `<p>在 $S_\\theta = \\frac{e^2}{8\\pi^2}\\int_{M_4}\\theta(z) F\\wedge F$（$\\hbar=c=1$）中，设 $z<0$ 时 $\\theta=0$，$z>0$ 时 $\\theta=\\pi$，无穷远处场衰减为零。</p><p><strong>(a)</strong> 分部积分求出 $z=0$ 表面诱导的 $(2+1)$ 维作用量中 $|k_{\\mathrm{eff}}|$ 的精确数值及表面霍尔电导 $|\\sigma_{xy}|$（以 $e^2/h$ 为单位）。<br/><strong>(b)</strong> 结合能级量子化条件 $k\\in\\mathbb{Z}$，为什么该数值直接证明它不可能作为独立的 $(2+1)$ 维纯规范 TQFT 存在？</p>`,
      hint: "提示：使用 $d\\theta = \\pi\\delta(z)\\,dz$ 与 $F\\wedge F = d(A\\wedge dA)$，注意 $\\hbar=1$ 时 $h = 2\\pi$。"
    }
  ]
});
