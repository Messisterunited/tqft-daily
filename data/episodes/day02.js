window.TQFT_EPISODES.push({
  id: "day02",
  day: 2,
  date: "2026-12-29",
  level: "Level 2 · Wilson 圈、框架反常与非阿贝尔编织",
  readingTime: "19 min 深度研读 + 3 个交互实验室 + 3D 动画演示",
  shortTitle: "没有粒子的世界里测什么？Wilson 圈、高斯环绕数与任意子编织",
  title: "没有粒子的世界里测什么？Wilson 圈、高斯环绕数、DNA 扭结定理与任意子编织",
  heroImage: "assets/day02_hero.png",
  heroCaption: "三维时空中两条相互编织扣连的 3D 丝带状 Wilson 圈（Hopf 环，Lk = 1），丝带横条标记点分裂正规化的法向框架向量，底部平面呈现 Aharonov-Bohm 干涉波纹。",
  summary: "把你在 CGC/MV 模型里计算距离依赖偶极关联的光锥 Wilson 线放进没有度规的 Chern-Simons TQFT：手算 5 行精确高斯路径积分，亲眼见证 1833 年高斯环绕数如何从传播子中“长出来”；深入拆解紫外点分裂引发的框架反常与 DNA 超螺旋定理（Lk = Wr + Tw），两行公式直证 (2+1)D 分数自旋-统计定理；最终借助 Witten 4 穿刺球面切割法，跨越到非阿贝尔 Jones 多项式与容错拓扑量子逻辑门。",
  bridges: [
    "衔接：CGC/MV 光锥 Wilson 线 vs 拓扑 Wilson 圈",
    "衔接：4D π₁(SO(3))=ℤ₂ vs 3D π₁(SO(2))=ℤ",
    "衔接：DNA 超螺旋 Călugăreanu–White–Fuller 定理",
    "衔接：自旋纠缠两比特门 → 斐波那契非阿贝尔编织门"
  ],
  blocks: [
    {
      type: "section",
      num: "01",
      heading: "认知碰撞：同样是 Wilson 线，为什么 CGC 算面积律，TQFT 算“打结的圈数”？",
      html: `
        <p>在规范场论的学习与科研中，<strong>Wilson 线 / Wilson 圈</strong>其实一直伴随在你左右：</p>
        <ul>
          <li>在规范场几何入门课里，无穷小方格上的 Wilson 圈展开为 $U(\\square) = 1 - ig\\epsilon^2 F_{12}$，它是格点 Yang-Mills 作用量的基石；</li>
          <li>在重离子碰撞的色玻璃凝聚（CGC / MV 模型）与重夸克自旋纠缠演化中，高速夸克穿过背景色场的演化由光锥 Wilson 线 $V(\\mathbf{x}_\\perp) = \\mathcal{P}\\exp(-ig\\int dx^+ A^-(x^+,\\mathbf{x}_\\perp))$ 描述——那里的偶极关联函数 $\\langle\\mathrm{Tr}(V^\\dagger(\\mathbf{x}_\\perp)V(\\mathbf{y}_\\perp))\\rangle$ <strong>高度依赖横向欧氏距离 $|\\mathbf{x}_\\perp-\\mathbf{y}_\\perp|$</strong>（直接定义饱和动量 $Q_s$）；而在禁闭相格点 QCD 中，大闭合 Wilson 圈更是按<strong>面积律</strong> $\\langle W(C)\\rangle \\sim e^{-\\sigma\\cdot\\mathrm{Area}(C)}$ 随面积指数衰减。</li>
        </ul>
        <p>现在切回 Day 01 建立的 Chern-Simons TQFT 世界。如果三维流形是球面 $S^3$（或平直 $\\mathbb{R}^3$），空间本身没有环面的洞（$\\pi_1(S^3)=0$），局域场强 $F=0$，没有传播粒子，也没有局域算符关联函数。此时，<strong>唯一合法、规范不变、并且同样不依赖时空度规 $g_{\\mu\\nu}$ 的非平庸观测量是什么？</strong></p>
        <p>答案正是<strong>闭合 Wilson 圈算符</strong>（代表重带电测试粒子在 $(2+1)$ 维时空中从真空成对产生、演化、最终湮灭的闭合世界线 $C$）：</p>
        $$W_R(C) \\equiv \\mathrm{Tr}_R\\,\\mathcal{P}\\exp\\!\\left(i\\oint_C A_\\mu(x)\\,dx^\\mu\\right).$$
        <p>留心它的数学形式：$\\oint_C A_\\mu dx^\\mu = \\oint_C A$ 是 1-形式沿 1 维曲线的自然拉回积分，<strong>连半个度规 $g_{\\mu\\nu}$ 都不需要</strong>！</p>
      `
    },
    {
      type: "callout",
      variant: "question",
      title: "第一重反问 · 相距 1 飞米还是 1 光年都必须相等的关联函数，究竟还能测什么？",
      html: `<p>在 CGC 或禁闭相 QCD 中，拉大两条 Wilson 线的间距，关联函数立刻按几何尺度迅速衰减；可是在 Chern-Simons TQFT 里，作用量和 Wilson 圈都不含度规！这意味着，把两条不相交闭合曲线 $C_1, C_2 \\subset \\mathbb{R}^3$ 拉开 1 飞米还是 1 光年、面积撑大 1 万倍还是揉成奇形怪状，都<strong>绝对不允许改变 $\\langle W_{q_1}(C_1) W_{q_2}(C_2)\\rangle$ 的数值</strong>！一个与距离、面积、周长全都无关的双圈关联函数，在三维空间里究竟还能依赖什么量？</p>`
    },
    {
      type: "section",
      num: "02",
      heading: "亲手算一遍：5 行精确高斯路径积分，1833 年的高斯环绕数从天而降！",
      html: `
        <p>为了绝不含糊地看清答案，我们在阿贝尔 $U(1)_k$ Chern-Simons 理论里<strong>不跳任何一步</strong>把 $\\langle W_{q_1}(C_1) W_{q_2}(C_2)\\rangle$ 算到底。全过程只用到你烂熟于心的 QED 传播子与高斯配方法，却会颠覆你对传播子的常规印象。</p>
        <h3>第 1 步：一个常被教科书略过的关键事实——CS 项的 Wick 转动不给实衰减！</h3>
        <p>在 $(+,-,-)$ 号差的普通 Maxwell 理论中，路径积分权重为 $\\exp\\!\\left(i\\int dt\\,d^2x\\,(-\\frac{1}{4e^2}F_{\\mu\\nu}F^{\\mu\\nu})\\right)$。做 Wick 转动 $t = -i\\tau$ 时，二阶时间导数贡献 $dt\\,(\\partial_t A_i)^2 = (-i\\,d\\tau)(i\\partial_\\tau A_i)^2 = +i\\,d\\tau\\,(\\partial_\\tau A_i)^2$，乘上指数外的 $i$ 恰好变成实数阻尼 $e^{-S_E}$。</p>
        <p><strong>可 Chern-Simons 项对时间只有一阶导数！</strong> 保持 1-形式不变（$a_0 dt = a_\\tau d\\tau$）作 $t = -i\\tau$：</p>
        $$i S_{\\mathrm{CS}} = \\frac{ik}{4\\pi}\\int dt\\,d^2x\\,\\varepsilon^{\\mu\\nu\\rho}a_\\mu\\partial_\\nu a_\\rho \\xrightarrow{t = -i\\tau} \\frac{ik}{4\\pi}\\int d\\tau\\,d^2x\\,\\varepsilon^{\\mu\\nu\\rho}a_\\mu\\partial_\\nu a_\\rho.$$
        <p>$-i$ 与 $i$ 精确相消！<strong>即使在欧氏三维空间 $\\mathbb{R}^3$ 中，Chern-Simons 权重 $e^{i S_{\\mathrm{CS}}}$ 依然是纯振荡相位</strong>——这从一开始就剧透了它的关联函数绝不是随距离衰减的 $e^{-Mr}$，而只能是纯拓扑复相位！</p>
        <h3>第 2 步：在朗道规范下精确反演 Chern-Simons 传播子</h3>
        <p>插入两条携带整数电荷 $q_1, q_2\\in\\mathbb{Z}$ 的闭合世界线 $C_1, C_2$，等价于在作用量中加入自动守恒（$\\partial_\\mu J^\\mu = 0$）的线流源 $J^\\mu(x) = \\sum_{I=1}^2 q_I \\oint_{C_I} dx_I^\\mu\\,\\delta^{(3)}(x-x_I)$：</p>
        $$\\left\\langle W_{q_1}(C_1)\\,W_{q_2}(C_2) \\right\\rangle = \\frac{1}{Z(\\mathbb{R}^3)}\\int \\mathcal{D}a\\,\\exp\\!\\left(\\frac{i}{2}\\int d^3x\\, a_\\mu D^{\\mu\\rho} a_\\rho + i\\int d^3x\\, J^\\mu a_\\mu\\right), \\quad D^{\\mu\\rho} = \\frac{k}{2\\pi}\\varepsilon^{\\mu\\nu\\rho}\\partial_\\nu.$$
        <p>转到三维欧氏动量空间（$\\partial_\\nu \\to i p_\\nu$），动能算符为 $D^{\\mu\\rho}(p) = i\\frac{k}{2\\pi}\\varepsilon^{\\mu\\nu\\rho}p_\\nu$。在朗道规范 $p_\\mu\\tilde{a}^\\mu(p) = 0$ 下，我们需要横场逆传播子满足 $D^{\\mu\\rho}(p) G_{\\rho\\sigma}(p) = \\delta^\\mu_\\sigma - \\frac{p^\\mu p_\\sigma}{p^2}$。试探 $G_{\\rho\\sigma}(p) = C\\,\\varepsilon_{\\rho\\lambda\\sigma}\\frac{p^\\lambda}{p^2}$，利用欧氏 $\\varepsilon^{\\mu\\nu\\rho}\\varepsilon_{\\rho\\lambda\\sigma} = \\delta^\\mu_\\lambda\\delta^\\nu_\\sigma - \\delta^\\mu_\\sigma\\delta^\\nu_\\lambda$ 缩并：</p>
        $$D^{\\mu\\rho}(p) G_{\\rho\\sigma}(p) = i\\frac{k}{2\\pi} C\\cdot\\left(\\frac{p^\\mu p_\\sigma}{p^2} - \\delta^\\mu_\\sigma\\right) = -i\\frac{k}{2\\pi}C\\left(\\delta^\\mu_\\sigma - \\frac{p^\\mu p_\\sigma}{p^2}\\right) \\implies C = \\frac{2\\pi i}{k}.$$
        <p>做逆傅里叶变换回坐标空间——只要对 3 维库仑格林函数 $\\int\\frac{d^3p}{(2\\pi)^3}\\frac{e^{ip\\cdot(x-y)}}{p^2} = \\frac{1}{4\\pi|x-y|}$ 关于 $x^\\lambda$ 求一次偏导（$\\partial_\\lambda^{(x)}\\frac{1}{4\\pi|x-y|} = -\\frac{(x-y)_\\lambda}{4\\pi|x-y|^3}$），立得精确的实空间 CS 传播子：</p>
        $$G_{\\rho\\sigma}(x-y) = \\frac{2\\pi}{k}\\varepsilon_{\\rho\\lambda\\sigma}\\left(-\\frac{(x-y)^\\lambda}{4\\pi|x-y|^3}\\right) = \\frac{1}{2k}\\varepsilon_{\\rho\\sigma\\lambda}\\frac{(x-y)^\\lambda}{|x-y|^3}.$$
        <h3>第 3 步：配方完成高斯积分——1833 年的高斯环绕数精确现身！</h3>
        <p>因为 $U(1)_k$ 作用量是严格二次型，高斯配方 $\\int\\mathcal{D}a\\,e^{\\frac{i}{2}a D a + i J a} \\propto \\exp\\!\\left(-\\frac{i}{2}\\int d^3x\\,d^3y\\, J^\\rho(x) G_{\\rho\\sigma}(x-y) J^\\sigma(y)\\right)$ 给出<strong>非微扰精确解</strong>：</p>
        $$\\left\\langle W_{q_1}(C_1)\\,W_{q_2}(C_2) \\right\\rangle = \\exp\\!\\left(-\\frac{i}{4k}\\sum_{I,J=1}^2 q_I q_J \\oint_{C_I} dx_I^\\rho\\oint_{C_J} dx_J^\\sigma\\,\\varepsilon_{\\rho\\sigma\\lambda}\\frac{(x_I - x_J)^\\lambda}{|x_I - x_J|^3}\\right).$$
        <p>先提取两条不同曲线的<strong>交叉项（$I\\neq J$）</strong>，$(1,2)$ 与 $(2,1)$ 两项相等合并出因子 $2$，与分母 $4k$ 约成 $2k$，再凑出 $4\\pi$ 归一化：</p>
        $$\\left\\langle W_{q_1}(C_1)\\,W_{q_2}(C_2) \\right\\rangle_{\\text{mutual}} = \\exp\\!\\left(-\\frac{2\\pi i\\, q_1 q_2}{k}\\cdot \\underbrace{\\frac{1}{4\\pi}\\oint_{C_1}\\oint_{C_2}\\frac{(d\\mathbf{x}_1\\times d\\mathbf{x}_2)\\cdot(\\mathbf{x}_1-\\mathbf{x}_2)}{|\\mathbf{x}_1-\\mathbf{x}_2|^3}}_{\\mathrm{Lk}(C_1,C_2)\\ \\in\\ \\mathbb{Z}}\\right) = \\boxed{\\exp\\!\\left(-\\frac{2\\pi i\\, q_1 q_2}{k}\\,\\mathrm{Lk}(C_1,C_2)\\right)!}$$
        <p><strong>惊人的拓扑涌现</strong>：那个看起来充满坐标距离 $|\\mathbf{x}_1-\\mathbf{x}_2|^{-3}$ 的二重积分，竟然就是 1833 年高斯（Gauss）在研究两个载流闭合线圈互感时发现的<strong>高斯环绕数（Gauss Linking Number） $\\mathrm{Lk}(C_1, C_2) \\in \\mathbb{Z}$</strong>！它只数两条闭合曲线在三维空间里互相套住了几圈：只要互不穿越，任凭你拉远到 1 光年，整数 $\\mathrm{Lk}$ 丝毫不变！</p>
        <p><strong>物理翻译（磁通附着 + 任意子编织统计）</strong>：把三维欧氏空间还原回 $(2+1)$ 维时空——粒子 1 绕着粒子 2 完整转过 $360^\\circ$（等于<strong>两次</strong>位置交换）再各自湮灭，两条世界线正好扣成 $\\mathrm{Lk}=1$ 的 Hopf 环！对照 Day 01 的 CS 高斯定律：电荷 $q_2$ 自动把磁通 $\\Phi_2 = \\frac{2\\pi q_2}{k}$ 焊在自己背上，电荷 $q_1$ 绕它走完一整圈，经 <strong>Aharonov–Bohm 效应</strong>拾取的相位正是 $e^{-i q_1\\Phi_2} = e^{-2\\pi i q_1 q_2/k}$！</p>
        <p>对于两颗<strong>全同</strong>电荷 $q_1 = q_2 = q$ 的准粒子，做<strong>单次交换（$180^\\circ$ 半圈编织）</strong>产生的统计相位是绕一整圈相位的一半：</p>
        $$e^{i\\theta_{\\mathrm{stat}}} = \\exp\\!\\left(\\pm \\frac{i\\pi q^2}{k}\\right), \\qquad \\theta_{\\mathrm{stat}} = \\frac{\\pi q^2}{k} \\pmod{2\\pi}.$$
        <p>代入分数量子霍尔 Laughlin $\\nu = 1/m$ 态的基本准粒子（$q=1, k=m$）：$m=1$（整数量子霍尔）给出 $\\theta=\\pi$（<strong>费米子</strong>）；$m=2$（玻色 Laughlin 态）给出 $\\theta=\\pi/2$（<strong>半子 Semion</strong>，$e^{i\\pi/2}=i$）；$m=3$（$\\nu=1/3$ 电子气）给出 $\\theta=\\pi/3$（<strong>阿贝尔任意子</strong>，Arovas–Schrieffer–Wilczek 1984）。</p>
      `
    },
    {
      type: "lab",
      title: "交互物理实验室 2.1 · 3D 任意子编织、高斯环绕数与 Aharonov-Bohm 相位仪",
      tag: "INTERACTIVE BRAIDING LAB",
      intro: "调节能级 k、两颗任意子电荷 (q₁, q₂) 与环绕圈数 Lk，观察左侧平面粒子携带磁通相互编织、中间 3D 时空世界线扣连、右侧复平面单位圆实时旋转出精确统计相位（试试调成 k=4, q₁=2 看看会发生什么！）。",
      mount: function (container) {
        container.innerHTML = `
          <div class="lab-canvas-wrap">
            <canvas class="lab-canvas" width="840" height="310"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <label><span>能级 k (U(1)_k)</span><strong class="v-k">3</strong></label>
              <input class="s-k" type="range" min="1" max="6" step="1" value="3" />
            </div>
            <div class="ctrl-group">
              <label><span>电荷 q₁</span><strong class="v-q1">1</strong></label>
              <input class="s-q1" type="range" min="1" max="4" step="1" value="1" />
            </div>
            <div class="ctrl-group">
              <label><span>电荷 q₂</span><strong class="v-q2">1</strong></label>
              <input class="s-q2" type="range" min="1" max="4" step="1" value="1" />
            </div>
            <div class="ctrl-group">
              <label><span>高斯环绕数 Lk</span><strong class="v-lk">1</strong></label>
              <input class="s-lk" type="range" min="0" max="3" step="1" value="1" />
            </div>
          </div>
          <div class="lab-readout">
            <div class="readout-pill"><div class="readout-label">互编织相位 e^{-2πi q₁q₂ Lk/k}</div><div class="readout-value o-mut">e^{-2πi/3}</div></div>
            <div class="readout-pill"><div class="readout-label">全同 q₁ 单次交换角 θ_stat</div><div class="readout-value o-stat" style="color:var(--accent-2);">π/3 (60°)</div></div>
            <div class="readout-pill"><div class="readout-label">q₁ 粒子统计分类</div><div class="readout-value o-cls" style="color:var(--emerald);">阿贝尔任意子</div></div>
          </div>
        `;
        const canvas = container.querySelector("canvas");
        const ctx = canvas.getContext("2d");
        const sK = container.querySelector(".s-k"), sQ1 = container.querySelector(".s-q1"),
              sQ2 = container.querySelector(".s-q2"), sLk = container.querySelector(".s-lk");
        const vK = container.querySelector(".v-k"), vQ1 = container.querySelector(".v-q1"),
              vQ2 = container.querySelector(".v-q2"), vLk = container.querySelector(".v-lk");
        const oMut = container.querySelector(".o-mut"), oStat = container.querySelector(".o-stat"),
              oCls = container.querySelector(".o-cls");

        let k = 3, q1 = 1, q2 = 1, lk = 1, t = 0, animId = 0;

        function classify(angleMod2Pi) {
          const eps = 1e-4;
          if (angleMod2Pi < eps || Math.abs(angleMod2Pi - 2 * Math.PI) < eps) return "玻色子 (Boson)";
          if (Math.abs(angleMod2Pi - Math.PI) < eps) return "费米子 (Fermion)";
          if (Math.abs(angleMod2Pi - Math.PI / 2) < eps || Math.abs(angleMod2Pi - 1.5 * Math.PI) < eps) return "半子 (Semion)";
          return "分数阿贝尔任意子 (Anyon)";
        }

        function sync() {
          k = +sK.value; q1 = +sQ1.value; q2 = +sQ2.value; lk = +sLk.value;
          vK.textContent = k; vQ1.textContent = q1; vQ2.textContent = q2; vLk.textContent = lk;
          const mutAngle = ((2 * Math.PI * q1 * q2 * lk) / k) % (2 * Math.PI);
          const statAngle = ((Math.PI * q1 * q1) / k) % (2 * Math.PI);
          oMut.textContent = `exp(-i·${(mutAngle / Math.PI).toFixed(2)}π)  [${Math.round((mutAngle * 180) / Math.PI)}°]`;
          oStat.textContent = `${(statAngle / Math.PI).toFixed(2)}π  (${Math.round((statAngle * 180) / Math.PI)}°)`;
          oCls.textContent = classify(statAngle);
        }

        [sK, sQ1, sQ2, sLk].forEach((el) => el.addEventListener("input", sync));

        function draw() {
          t += 0.024;
          const W = canvas.width, H = canvas.height;
          ctx.clearRect(0, 0, W, H);
          ctx.fillStyle = "#070c18";
          ctx.fillRect(0, 0, W, H);

          const c1x = W * 0.17, c1y = H * 0.54;
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 11.5px 'SF Mono', Menlo, monospace";
          ctx.fillText("1. (2+1)D 平面粒子互绕", 18, 24);

          const orbR = 62;
          ctx.strokeStyle = "rgba(56,189,248,0.22)";
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.arc(c1x, c1y, orbR, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);

          for (let r = 14; r <= 44; r += 14) {
            ctx.strokeStyle = `rgba(245,158,11,${0.35 - r * 0.005})`;
            ctx.beginPath(); ctx.arc(c1x, c1y, r + ((t * 14) % 14), 0, Math.PI * 2); ctx.stroke();
          }
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath(); ctx.arc(c1x, c1y, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#fef3c7";
          ctx.font = "700 10px 'SF Mono', Menlo, monospace";
          ctx.fillText(`q₂=${q2}`, c1x - 14, c1y + 24);

          const ang1 = lk === 0 ? 0.5 : t * Math.max(0.7, lk * 0.55);
          const p1x = c1x + orbR * Math.cos(ang1);
          const p1y = c1y + orbR * Math.sin(ang1);
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(p1x, p1y, 8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#e0f2fe";
          ctx.fillText(`q₁=${q1}`, p1x + 11, p1y + 4);

          const c2x = W * 0.50, topY = 46, botY = H - 30;
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 11.5px 'SF Mono', Menlo, monospace";
          ctx.fillText(`2. 3D 时空世界线编织 (Lk = ${lk})`, W * 0.35, 24);

          const steps = 120;
          for (let pass = 0; pass < 2; pass++) {
            for (let i = 0; i < steps; i++) {
              const s0 = i / steps, s1 = (i + 1) / steps;
              const y0 = botY - s0 * (botY - topY);
              const y1 = botY - s1 * (botY - topY);
              const ph0 = s0 * lk * Math.PI * 2 + t * 0.6;
              const ph1 = s1 * lk * Math.PI * 2 + t * 0.6;
              const zA = Math.sin(ph0);
              const isFront = zA >= 0;
              if ((pass === 0 && !isFront) || (pass === 1 && isFront)) {
                const xA0 = c2x + (lk === 0 ? -42 : 46 * Math.cos(ph0));
                const xA1 = c2x + (lk === 0 ? -42 : 46 * Math.cos(ph1));
                ctx.strokeStyle = isFront ? "#38bdf8" : "rgba(56,189,248,0.42)";
                ctx.lineWidth = isFront ? 4.0 : 2.6;
                ctx.beginPath(); ctx.moveTo(xA0, y0); ctx.lineTo(xA1, y1); ctx.stroke();
              }
              if ((pass === 0 && isFront) || (pass === 1 && !isFront)) {
                const xB0 = c2x + (lk === 0 ? 42 : -46 * Math.cos(ph0));
                const xB1 = c2x + (lk === 0 ? 42 : -46 * Math.cos(ph1));
                ctx.strokeStyle = !isFront ? "#f59e0b" : "rgba(245,158,11,0.45)";
                ctx.lineWidth = !isFront ? 4.0 : 2.6;
                ctx.beginPath(); ctx.moveTo(xB0, y0); ctx.lineTo(xB1, y1); ctx.stroke();
              }
            }
          }
          ctx.fillStyle = "#64748b";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.fillText("↑ 欧氏/洛伦兹时间 t", W * 0.35, H - 10);

          const c3x = W * 0.83, c3y = H * 0.54, R3 = 74;
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 11.5px 'SF Mono', Menlo, monospace";
          ctx.fillText("3. 复平面统计相位", W * 0.72, 24);

          ctx.strokeStyle = "rgba(148,163,184,0.28)";
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(c3x, c3y, R3, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(c3x - R3 - 8, c3y); ctx.lineTo(c3x + R3 + 8, c3y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(c3x, c3y - R3 - 8); ctx.lineTo(c3x, c3y + R3 + 8); ctx.stroke();

          const mutAngle = (2 * Math.PI * q1 * q2 * lk) / k;
          const mx = c3x + R3 * Math.cos(-mutAngle), my = c3y - R3 * Math.sin(-mutAngle);
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(c3x, c3y); ctx.lineTo(mx, my); ctx.stroke();
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill();

          const stAngle = (Math.PI * q1 * q1) / k;
          const sx = c3x + (R3 - 18) * Math.cos(stAngle), sy = c3y - (R3 - 18) * Math.sin(stAngle);
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(c3x, c3y); ctx.lineTo(sx, sy); ctx.stroke();
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = "#38bdf8";
          ctx.font = "10.5px 'SF Mono', Menlo, monospace";
          ctx.fillText("青: 互编织相位", W * 0.72, H - 24);
          ctx.fillStyle = "#f59e0b";
          ctx.fillText("金: 全同单次交换角 θ_stat", W * 0.72, H - 10);

          animId = requestAnimationFrame(draw);
        }

        sync();
        draw();
        return () => cancelAnimationFrame(animId);
      }
    },
    {
      type: "callout",
      variant: "trap",
      title: "第二重反问（最微妙的紫外陷阱！）· 为什么对角自相互作用项偷偷破坏了度规无关性？",
      html: `<p>现在请把目光转回高斯积分指数里刚才故意略过的<strong>对角自相互作用项（$I = J$，即单条曲线 $C$ 与自己相乘）</strong>：</p>$$\\left\\langle W_q(C) \\right\\rangle = \\exp\\!\\left(-\\frac{i\\pi q^2}{k}\\cdot \\underbrace{\\frac{1}{4\\pi}\\oint_C\\oint_C \\frac{(d\\mathbf{x}\\times d\\mathbf{y})\\cdot(\\mathbf{x}-\\mathbf{y})}{|\\mathbf{x}-\\mathbf{y}|^3}}_{\\mathrm{Wr}(C)\\ \\text{（绞拧数 Writhe）}}\\right).$$<p>当 $\\mathbf{y}\\to\\mathbf{x}$ 时，由于光滑曲线上分子 $(d\\mathbf{x}\\times d\\mathbf{y})\\cdot(\\mathbf{x}-\\mathbf{y})\\sim\\mathcal{O}(|\\mathbf{x}-\\mathbf{y}|^3)$ 与分母精确抵消，这个积分竟然是 <strong>UV 有限的</strong>！但它给出的绞拧数 $\\mathrm{Wr}(C)$ 是一个<strong>随度规与三维弯曲连续变化的非整数</strong>！灾难来了：一个号称度规无关的 TQFT，算出来的单圈期望值怎么突然偷偷依赖了度规？</p>`
    },
    {
      type: "section",
      num: "03",
      heading: "破解框架反常：DNA 超螺旋定理与两行高斯积分直证 (2+1)D 自旋-统计定理",
      html: `
        <p>这就是量子场论中著名的<strong>框架反常（Framing Anomaly，Polyakov 1988；Witten 1989）</strong>。症结和常规 QFT 里的手征反常如出一辙：在定义复合算符 $\\oint_C a(x)\\oint_C a(y)$ 时，把两个场算符硬叠在同一个点 $x=y$ 上是非法的，必须做<strong>点分裂正规化（Point-Splitting Regularization）</strong>！</p>
        <p>在三维空间里，要给 1 维世界线 $C$ 做拓扑干净的点分裂，唯一办法是在曲线每一点指定一个光滑垂直法向量场 $\\mathbf{n}(s)$，把曲线平移出一条伴随边缘 $C_\\epsilon = C + \\epsilon\\mathbf{n}$——也就是说，<strong>3D TQFT 里的物理世界线绝不是没有粗细的细丝，而是一条有正反面的“丝带（Ribbon / Framed Knot）”</strong>！</p>
        <p>此刻，横跨微分几何、量子场论与分子生物学（闭环 DNA 双螺旋超螺旋！）的 <strong>Călugăreanu–White–Fuller 定理（1959/1969/1971）</strong>把度规依赖彻底抹平：</p>
        $$\\mathrm{Lk}(C, C_\\epsilon) = \\mathrm{Wr}(C) + \\mathrm{Tw}(C, \\mathbf{n}) \\in \\mathbb{Z}!$$
        <ul>
          <li><strong>$\\mathrm{Wr}(C)$（绞拧数 Writhe）</strong>：中心线在三维空间里的弯曲盘绕（依赖度规、连续可变）；</li>
          <li><strong>$\\mathrm{Tw}(C, \\mathbf{n})$（扭转数 Twist）</strong>：法向量 $\\mathbf{n}$ 绕中心线自身旋转的总圈数（同样依赖度规、连续可变）；</li>
          <li><strong>二者之和 $\\mathrm{Lk}(C, C_\\epsilon)$</strong>：丝带两条边缘之间的<strong>整数自环绕数</strong>——两个几何量的度规依赖在相加时精确抵消，重新锁定为严格拓扑整数！</li>
        </ul>
        <p>采用点分裂后的正规化期望值就是 $\\langle W_q(C,\\mathbf{n})\\rangle = \\exp\\!\\left(-\\frac{i\\pi q^2}{k}\\,\\mathrm{Lk}(C,C_\\epsilon)\\right)$。现在请看这一步如何一箭双雕：</p>
        <p>把一条闭合丝带原封不动剪开、绕自身轴线<strong>自转一整圈（$2\\pi$）</strong>再接回，这使 $\\mathrm{Lk}(C,C_\\epsilon)\\to\\mathrm{Lk}(C,C_\\epsilon)+1$。在量子力学中，把自旋为 $s$ 的粒子旋转 $2\\pi$ 会给波函数乘上相位 $e^{2\\pi i s}$！对照丝带转一圈乘上的相位 $e^{-i\\pi q^2/k}$，我们直接读出了准粒子的<strong>分数拓扑自旋</strong>：</p>
        $$e^{-2\\pi i s_q} = e^{-\\frac{i\\pi q^2}{k}} \\implies \\boxed{s_q = \\frac{q^2}{2k} \\pmod{1}!}$$
        <p><strong>跨维度对照（为什么 4D 对撞机里没有任意子，而 3D 平面里百花齐放？）</strong>：</p>
        <ul>
          <li>在你们重离子碰撞所在的 <strong>$(3+1)$ 维时空</strong>中，空间旋转群是 $SO(3)$，其基本群 $\\pi_1(SO(3)) = \\mathbb{Z}_2$ 强制转两圈（$4\\pi$）等价于没转，因此 $e^{4\\pi i s}=1 \\implies s\\in\\frac{1}{2}\\mathbb{Z}$，自然界基本粒子只能是玻色子或费米子；</li>
          <li>在 <strong>$(2+1)$ 维平面</strong>中，空间旋转群是 $SO(2)\\cong S^1$，其基本群 $\\pi_1(SO(2))=\\mathbb{Z}$ 拥有无穷多缠绕类，没有任何拓扑约束强迫 $2s$ 为整数，于是分数自旋 $s_q = \\frac{q^2}{2k}$ 合法诞生！</li>
          <li>更令人拍案叫绝的是：回头看高斯指数 $-\\frac{i}{2}\\int J G J$——交叉项（两条线互绕一圈 = 两次交换）因 $2\\times\\tfrac{1}{2}=1$ 得因子 $-\\frac{2\\pi i q^2}{k}$（故单次交换为半数 $-\\frac{i\\pi q^2}{k}$），而对角自项（单条丝带自转 $2\\pi$）本身带 $\\tfrac{1}{2}$ 恰好也是 $-\\frac{i\\pi q^2}{k}$！因此<strong>单条丝带自转 $2\\pi$ 的相位 $e^{2\\pi i s_q}$ 严格等于两条全同丝带交换一次的统计相位 $e^{i\\theta_{\\mathrm{stat}}}$</strong>（几何上正是著名的“皮带戏法 / Belt Trick”）——两行高斯积分直接证出了 $(2+1)$ 维任意子的<strong>分数自旋-统计定理</strong>（Polyakov 1988 由此在 $k=1$ 揭示了著名的玻色-费米嬗变）！</li>
        </ul>
      `
    },
    {
      type: "media",
      mediaType: "image",
      badge: "3D LOOPING ANIMATION · WEBP",
      title: "3D 动态演示：Hopf 环世界线互绕（Lk=1）与 DNA/TQFT 丝带 Tw ↔ Wr 守恒转换",
      src: "assets/day02_hopf_ribbon.webp",
      caption: "左图：两条带电粒子世界线在三维空间扣连成 Hopf 环（Lk = 1）；右图：同一条闭合丝带在平面纯扭转（Tw = 1, Wr = 0）与空间 8 字超螺旋盘绕（Tw 减小、Wr 增大）之间连续变形，总自环绕数 Lk = Tw + Wr 严格守恒为 1（点击放大）。"
    },
    {
      type: "lab",
      title: "交互物理实验室 2.2 · 丝带自扭转预算（Lk = Tw + Wr）与“三颗任意子融合成电子”验证",
      tag: "SPIN-STATISTICS LAB",
      intro: "拖动超螺旋形变滑块观察扭转数 Tw 与绞拧数 Wr 彼此消长而总自环绕数 Lk 锁定不变；点击“融合 3 颗 q=1 任意子”一键验证 U(1)₃ 中 q=3 复合粒子精确变回费米子电子（e^{2πi s} = -1）！",
      mount: function (container) {
        container.innerHTML = `
          <div class="lab-controls">
            <div class="ctrl-group">
              <label><span>超螺旋形变比例（Tw → Wr）</span><strong class="v-mix">35%</strong></label>
              <input class="s-mix" type="range" min="0" max="100" step="1" value="35" />
            </div>
            <div class="ctrl-group">
              <label><span>粒子电荷 q (U(1)₃)</span><strong class="v-q">1 (e/3 任意子)</strong></label>
              <input class="s-q" type="range" min="1" max="3" step="1" value="1" />
            </div>
            <button class="lab-btn btn-tw">+1 圈 2π 自扭转</button>
            <button class="lab-btn amber btn-fuse">一键融合 3 颗任意子 → 电子 (q=3)</button>
          </div>
          <div class="lab-readout">
            <div class="readout-pill"><div class="readout-label">总自环绕数 Lk = Tw + Wr</div><div class="readout-value o-lk" style="color:var(--emerald);">1 = 0.70 + 0.30</div></div>
            <div class="readout-pill"><div class="readout-label">拓扑自旋 s_q = q²/(2k)</div><div class="readout-value o-spin">1/6 (60°)</div></div>
            <div class="readout-pill"><div class="readout-label">2π 自转相位 = 交换相位</div><div class="readout-value o-ph" style="color:var(--accent-2);">e^{iπ/3} (任意子)</div></div>
          </div>
        `;
        const sMix = container.querySelector(".s-mix"), sQ = container.querySelector(".s-q");
        const vMix = container.querySelector(".v-mix"), vQ = container.querySelector(".v-q");
        const oLk = container.querySelector(".o-lk"), oSpin = container.querySelector(".o-spin"), oPh = container.querySelector(".o-ph");
        let lkInt = 1;

        function render() {
          const mix = +sMix.value / 100;
          const q = +sQ.value;
          vMix.textContent = `${Math.round(mix * 100)}%`;
          vQ.textContent = q === 1 ? "1 (e/3 基本任意子)" : q === 2 ? "2 (2e/3 复合任意子)" : "3 (微观电子 e!)";
          const wr = lkInt * 0.85 * mix;
          const tw = lkInt - wr;
          oLk.textContent = `${lkInt} = ${tw.toFixed(2)} + ${wr.toFixed(2)}`;
          const spinFrac = (q * q) / 6;
          const spinMod = spinFrac % 1;
          oSpin.textContent = q === 3 ? "3/2 ≡ 1/2 (mod 1)" : `${q * q}/6 (${Math.round(spinMod * 360)}°)`;
          const totAngle = ((Math.PI * q * q * lkInt) / 3) % (2 * Math.PI);
          if (q === 3) {
            oPh.textContent = lkInt % 2 === 1 ? "-1  ★ 严格费米子电子！" : "+1 (转 4π 复原)";
            oPh.style.color = "var(--emerald)";
          } else {
            oPh.textContent = `exp(-i·${(totAngle / Math.PI).toFixed(2)}π)  (分数任意子)`;
            oPh.style.color = "var(--accent-2)";
          }
        }
        sMix.addEventListener("input", render);
        sQ.addEventListener("input", render);
        container.querySelector(".btn-tw").addEventListener("click", () => { lkInt = (lkInt % 4) + 1; render(); });
        container.querySelector(".btn-fuse").addEventListener("click", () => { sQ.value = 3; lkInt = 1; render(); });
        render();
      }
    },
    {
      type: "section",
      num: "04",
      heading: "跃迁到非阿贝尔：Witten (1989) 如何不用算费曼图，一刀切出 Jones 多项式与量子计算门？",
      html: `
        <p>现在把规范群从阿贝尔 $U(1)_k$ 换成非阿贝尔 $SU(2)_k$。作用量里多了三次自相互作用项 $-\\frac{2i}{3}A\\wedge A\\wedge A$，路径积分不再是高斯积分！如果把一条打了复杂纽结 $K$ 的闭合 Wilson 圈（取基础表示 $j=\\tfrac{1}{2}$，即 2 维表示 $\\mathbf{2}$）放进三维球面 $S^3$，期望值 $\\langle W_{\\mathbf{2}}(K)\\rangle$ 难道要靠算无穷多圈图才能求出来吗？</p>
        <p>1989 年，Edward Witten 用我们在 Day 01 刚学过的 <strong>Atiyah 切割-缝合公理</strong>，上演了理论物理史上最优雅的“四两拨千斤”：</p>
        <ol>
          <li><strong>局部外科手术切割</strong>：在 $S^3$ 中任选纽结 $K$ 的一个交叉点，用一个极小的二维球面 $S^2$ 把交叉点包住切开。这个球面 $S^2$ 正好被 <strong>4 条</strong>自旋 $j=\\tfrac{1}{2}$ 的 Wilson 线刺穿（两进两出）。</li>
          <li><strong>数出穿刺球面的态空间维数</strong>：按照 Atiyah 公理，切开的球面边界对应有限维希尔伯特空间 $\\mathcal{H}(S^2;\\mathbf{2},\\mathbf{2},\\mathbf{2},\\mathbf{2})$。它的维数是多少？直接用你算夸克偶素自旋耦合时闭眼都会写的角动量直和 $\\mathbf{2}\\otimes\\mathbf{2} = \\mathbf{1}\\oplus\\mathbf{3}$（总自旋单态 $j=0$ 与三重态 $j=1$），只有 <strong>2 个</strong>中间色单态通道能把 4 条线缩并在一起！因此（只要 $k\\ge 2$ 允许 $j=1$ 表示出现）：
          $$\\dim \\mathcal{H}(S^2; \\mathbf{2},\\mathbf{2},\\mathbf{2},\\mathbf{2}) = 2!$$</li>
          <li><strong>线性代数致命一击</strong>：在一个 <strong>2 维向量空间</strong>里，<strong>任意 3 个向量必然线性相关</strong>！把小球面内部那个交叉点分别替换成三种局部拓扑构型——正交叉 $L_+$（上压下）、负交叉 $L_-$（下压上）与拆开重连 $L_0$（不交叉）——它们在 $S^2$ 边界上制备出 3 个态 $|L_+\\rangle, |L_-\\rangle, |L_0\\rangle$。三者必满足线性关系 $\\alpha|L_+\\rangle + \\beta|L_-\\rangle + \\gamma|L_0\\rangle = 0$！把小球面原样缝回 $S^3\\setminus B^3$，立刻得到整个纽结期望值的精确递推公式——纽结理论中大名鼎鼎的 <strong>Jones 绞结关系（Skein Relation）</strong>：
          $$q\\left\\langle W_{\\mathbf{2}}(L_+)\\right\\rangle - q^{-1}\\left\\langle W_{\\mathbf{2}}(L_-)\\right\\rangle = \\left(q^{1/2}-q^{-1/2}\\right)\\left\\langle W_{\\mathbf{2}}(L_0)\\right\\rangle, \\qquad \\boxed{q = \\exp\\!\\left(\\frac{2\\pi i}{k+2}\\right)!}$$</li>
        </ol>
        <p>请特别留意两个深邃的物理细节：</p>
        <ul>
          <li><strong>1-圈量子偏移 $k \\to k + 2$</strong>：分母里多出的 $+2$ 正是 $SU(2)$ 群的对偶 Coxeter 数 $h^\\vee = 2$，来自非阿贝尔规范场 1-圈行列式（$\\eta$ 不变量）的精确量子重整化！</li>
          <li><strong>量子维数与非阿贝尔编织门</strong>：在标准框架下，单个无结圆环给出基础表示任意子的<strong>量子维数</strong>：
          $$\\frac{\\langle W_{\\mathbf{2}}(\\bigcirc)\\rangle}{Z(S^3)} = d_{1/2} = [2]_q = q^{1/2}+q^{-1/2} = 2\\cos\\!\\left(\\frac{\\pi}{k+2}\\right).$$
          在弱耦合经典极限 $k\\to\\infty$ 下，$q\\to 1$，$d_{1/2}\\to 2 = \\mathrm{Tr}_{\\mathbf{2}}(\\mathbf{1})$ 完美还原普通矩阵迹！而在有限 $k\\ge 2$ 时，量子维数 $d_{1/2} > 1$（例如 $k=2$ 为 $\\sqrt{2}$ 的 Ising/Majorana 任意子；$k=3$ 为黄金分割比 $\\phi = \\frac{1+\\sqrt{5}}{2}$ 的 Fibonacci 任意子），意味着 $N$ 颗任意子张成的拓扑简并态空间按 $\\sim d_{1/2}^N$ 指数增长！对比你在重夸克纠缠中操控的脆弱自旋量子比特，在这里<strong>仅仅把粒子在平面上互相绕圈编织</strong>，就是在受能隙保护的态空间上作用不可交换的幺正矩阵（$B_1 B_2 \\neq B_2 B_1$）——局域环境噪声根本改变不了环绕拓扑，这就是<strong>容错拓扑量子计算</strong>的终极物理底座（Nayak et al. 2008）。</li>
        </ul>
      `
    },
    {
      type: "lab",
      title: "交互物理实验室 2.3 · Witten SU(2)_k 量子维数阶梯（阿贝尔 → Ising → Fibonacci → 经典极限）",
      tag: "NON-ABELIAN EXPLORER",
      intro: "滑动 SU(2)_k 能级 k，实时追踪量子维数 d_{1/2} = 2 cos(π/(k+2)) 如何从 k=1 的阿贝尔半子跃升为 Ising/Majorana（k=2）、黄金比例 Fibonacci（k=3），并渐近趋近经典维数 dim(2) = 2。",
      mount: function (container) {
        container.innerHTML = `
          <div class="lab-canvas-wrap">
            <canvas class="lab-canvas" width="840" height="240"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <label><span>SU(2)_k 能级 k</span><strong class="v-sk">3 (Fibonacci 任意子)</strong></label>
              <input class="s-sk" type="range" min="1" max="20" step="1" value="3" />
            </div>
          </div>
          <div class="lab-readout">
            <div class="readout-pill"><div class="readout-label">量子偏移能级 k + h∨</div><div class="readout-value o-kh">3 + 2 = 5</div></div>
            <div class="readout-pill"><div class="readout-label">量子维数 d_{1/2} = 2cos(π/(k+2))</div><div class="readout-value o-dim" style="color:var(--accent-2);">1.6180 (黄金比 φ)</div></div>
            <div class="readout-pill"><div class="readout-label">10 颗任意子态空间维数 ~ d¹⁰</div><div class="readout-value o-hilb" style="color:var(--emerald);">~ 123 维 (可编码量子比特)</div></div>
          </div>
        `;
        const canvas = container.querySelector("canvas");
        const ctx = canvas.getContext("2d");
        const sSk = container.querySelector(".s-sk"), vSk = container.querySelector(".v-sk");
        const oKh = container.querySelector(".o-kh"), oDim = container.querySelector(".o-dim"), oHilb = container.querySelector(".o-hilb");

        function labelFor(k) {
          if (k === 1) return "1 (阿贝尔半子 · d=1)";
          if (k === 2) return "2 (Ising / Majorana · d=√2)";
          if (k === 3) return "3 (Fibonacci 通用量子计算 · d=φ)";
          return `${k} (非阿贝尔 SU(2)_${k})`;
        }

        function draw() {
          const k = +sSk.value;
          const d = 2 * Math.cos(Math.PI / (k + 2));
          vSk.textContent = labelFor(k);
          oKh.textContent = `${k} + 2 = ${k + 2}`;
          oDim.textContent = k === 1 ? "1.0000 (严格阿贝尔)" : k === 2 ? "1.4142 (√2)" : k === 3 ? "1.6180 ((1+√5)/2)" : d.toFixed(4);
          oHilb.textContent = k === 1 ? "1 维（无编织简并）" : `≈ ${Math.round(Math.pow(d, 10))} 维（指数增长）`;

          const W = canvas.width, H = canvas.height;
          ctx.clearRect(0, 0, W, H);
          ctx.fillStyle = "#070c18";
          ctx.fillRect(0, 0, W, H);

          const padL = 62, padR = 32, padT = 30, padB = 38;
          const pw = W - padL - padR, ph = H - padT - padB;
          const mx = (kk) => padL + ((kk - 1) / 19) * pw;
          const my = (val) => padT + ph * (1 - (val - 0.8) / 1.3);

          ctx.strokeStyle = "rgba(148,163,184,0.35)";
          ctx.setLineDash([5, 5]);
          ctx.beginPath(); ctx.moveTo(padL, my(2.0)); ctx.lineTo(W - padR, my(2.0)); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = "#94a3b8";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.fillText("经典极限 d → dim(2) = 2", W - 210, my(2.0) - 6);

          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let kk = 1; kk <= 20; kk += 0.1) {
            const val = 2 * Math.cos(Math.PI / (kk + 2));
            if (kk === 1) ctx.moveTo(mx(kk), my(val)); else ctx.lineTo(mx(kk), my(val));
          }
          ctx.stroke();

          for (let kk = 1; kk <= 20; kk++) {
            const val = 2 * Math.cos(Math.PI / (kk + 2));
            const isSel = kk === k;
            const isLandmark = kk <= 3;
            ctx.fillStyle = isSel ? "#f59e0b" : isLandmark ? "#34d399" : "#38bdf8";
            ctx.beginPath();
            ctx.arc(mx(kk), my(val), isSel ? 7 : isLandmark ? 4.8 : 3.2, 0, Math.PI * 2);
            ctx.fill();
            if (isSel) {
              ctx.strokeStyle = "#fef3c7";
              ctx.lineWidth = 2;
              ctx.stroke();
            }
          }

          ctx.fillStyle = "#cbd5e1";
          ctx.font = "11px 'SF Mono', Menlo, monospace";
          ctx.fillText("k=1(1)", mx(1) - 12, H - 14);
          ctx.fillText("k=2(√2)", mx(2) - 8, my(Math.SQRT2) + 20);
          ctx.fillText("k=3(φ)", mx(3) + 6, my(1.618) + 18);
          ctx.fillText("k=10", mx(10) - 12, H - 14);
          ctx.fillText("k=20", mx(20) - 16, H - 14);
        }

        sSk.addEventListener("input", draw);
        draw();
      }
    }
  ],
  references: [
    {
      authors: "E. Witten",
      year: 1989,
      title: "Quantum field theory and the Jones polynomial",
      venue: "Commun. Math. Phys. 121, 351–399",
      note: "第 4 节完整给出 4 穿刺球面维数论证、Skein 关系、k → k+2 量子平移与框架反常。",
      links: [
        { label: "DOI", url: "https://doi.org/10.1007/BF01217730" },
        { label: "Project Euclid 全文", url: "https://projecteuclid.org/journals/communications-in-mathematical-physics/volume-121/issue-3/Quantum-field-theory-and-the-Jones-polynomial/cmp/1104178138.full" }
      ]
    },
    {
      authors: "A. M. Polyakov",
      year: 1988,
      title: "Fermi-Bose transmutations induced by gauge fields",
      venue: "Mod. Phys. Lett. A 3, 325–328",
      note: "首次通过 U(1) CS 路径积分与丝带自环绕揭示 (2+1)D 玻色-费米嬗变与框架自旋。",
      links: [{ label: "DOI", url: "https://doi.org/10.1142/S0217732388000398" }]
    },
    {
      authors: "J. M. Leinaas & J. Myrheim",
      year: 1977,
      title: "On the theory of identical particles",
      venue: "Nuovo Cimento B 37, 1–23",
      note: "首次从构型空间拓扑预言二维分数统计。",
      links: [{ label: "DOI", url: "https://doi.org/10.1007/BF02727953" }]
    },
    {
      authors: "F. Wilczek",
      year: 1982,
      title: "Quantum Mechanics of Fractional-Spin Particles",
      venue: "Phys. Rev. Lett. 49, 957–959",
      note: "提出磁通-电荷复合体图像并正式命名任意子（Anyon）。",
      links: [{ label: "DOI", url: "https://doi.org/10.1103/PhysRevLett.49.957" }]
    },
    {
      authors: "D. Arovas, J. R. Schrieffer & F. Wilczek",
      year: 1984,
      title: "Fractional Statistics and the Quantum Hall Effect",
      venue: "Phys. Rev. Lett. 53, 722–723",
      note: "用 Berry 相位严格证明 ν=1/m Laughlin 准空穴满足 θ_stat = π/m。",
      links: [{ label: "DOI", url: "https://doi.org/10.1103/PhysRevLett.53.722" }]
    },
    {
      authors: "J. H. White (1969) & F. B. Fuller (1971)",
      year: "1969/1971",
      title: "Self-linking and the Gauss integral / The writhing number of a space curve",
      venue: "Amer. J. Math. 91, 693–728; PNAS 68, 815–819",
      note: "丝带自环绕数定理 Lk = Wr + Tw 的经典微分几何与生物物理原著。",
      links: [
        { label: "White DOI", url: "https://doi.org/10.2307/2373348" },
        { label: "Fuller DOI", url: "https://doi.org/10.1073/pnas.68.4.815" }
      ]
    },
    {
      authors: "C. Nayak, S. H. Simon, A. Stern, M. Freedman & S. Das Sarma",
      year: 2008,
      title: "Non-Abelian anyons and topological quantum computation",
      venue: "Rev. Mod. Phys. 80, 1083–1159",
      note: "非阿贝尔编织统计、Ising/Fibonacci 任意子与 SU(2)_k CS 理论权威综述。",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/0707.1889" },
        { label: "DOI", url: "https://doi.org/10.1103/RevModPhys.80.1083" }
      ]
    }
  ],
  quiz: [
    {
      title: "Wick 转动与 U(1)₄ 中的互编织/自交换相位",
      prompt: `<p><strong>(a)</strong> 在 $(2+1)$ 维号差 $(+,-,-)$ 下做 Wick 转动 $t=-i\\tau$（保持 $a_0 dt = a_\\tau d\\tau$），为什么 Maxwell 项变为实衰减 $e^{-S_E}$，而 Chern-Simons 项 $e^{i S_{\\mathrm{CS}}}$ 保持纯振荡相位？<br/><strong>(b)</strong> 在 $U(1)_4$ 理论中，两条互锁一次（$\\mathrm{Lk}=1$）的圈带电荷 $q_1=1, q_2=2$：求互关联相位 $\\langle W_1 W_2\\rangle_{\\text{mutual}}$，以及全同 $q=1$ 与全同 $q=2$ 粒子单次交换统计角 $\\theta_{\\mathrm{stat}} \\pmod{2\\pi}$（判定 $q=2$ 粒子类型）。</p>`,
      hint: "提示：注意 CS 项对时间是一阶导数；代入 $\\theta_{\\mathrm{stat}} = \\pi q^2 / k \\pmod{2\\pi}$，可用上方实验室 2.1 验证直觉！"
    },
    {
      title: "丝带自扭转与三颗任意子“融合成一颗电子”的精确检验",
      prompt: `<p>在 $U(1)_3$ 理论（$\\nu=1/3$ Laughlin 态）中：</p><p><strong>(a)</strong> 将 $q=1$ 丝带原地自转 $2\\pi$（$\\mathrm{Tw}\\to\\mathrm{Tw}+1$），$\\langle W_1(C,\\mathbf{n})\\rangle$ 乘以的精确复相位与拓扑自旋 $s_1\\pmod{1}$ 是多少？<br/><strong>(b)</strong> 将 $q=3, k=3$ 代入 $s_q = \\frac{q^2}{2k}\\pmod{1}$ 和 $\\theta_{\\mathrm{stat}}=\\frac{\\pi q^2}{k}\\pmod{2\\pi}$，计算 $e^{2\\pi i s_3}$ 与 $e^{i\\theta_{\\mathrm{stat}}(3)}$，验证三颗 $e/3$ 任意子融合后是玻色子还是费米子。</p>`,
      hint: "提示：检查 $q=3, k=3$ 时 $s_3 = 9/6 = 3/2$ 模 $1$ 的值，以及 $e^{3\\pi i}$。"
    },
    {
      title: "非阿贝尔 SU(2)_k 的量子维数与阿贝尔/非阿贝尔分界线",
      prompt: `<p>对于 Witten $SU(2)_k$ 理论中自旋 $j=\\tfrac{1}{2}$ 的量子维数 $d_{1/2} = 2\\cos\\!\\left(\\frac{\\pi}{k+2}\\right)$：</p><p><strong>(a)</strong> 写出 $k=1, 2, 3$ 及 $k\\to\\infty$ 时的精确解析值（保留根号形式）。<br/><strong>(b)</strong> 指出 $k=1,2,3$ 中哪一个退化为阿贝尔任意子（$d=1$），另外两个分别对应哪两种著名非阿贝尔任意子？</p>`,
      hint: "提示：回忆 $\\cos(\\pi/3)=1/2$，$\\cos(\\pi/4)=\\sqrt{2}/2$，$\\cos(\\pi/5)=(1+\\sqrt{5})/4$。"
    }
  ]
});
