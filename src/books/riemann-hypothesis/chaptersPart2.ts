import { RiemannChapter } from './types';

export const RIEMANN_CHAPTERS_PART_2: RiemannChapter[] = [
  {
    id: 'ch-4',
    number: 4,
    partId: 'part-2',
    title: 'Big-O、Möbius 函數 $\\mu(n)$ 與 Dirichlet 級數',
    subtitle: '先看懂大 $O$ 記號與「逐個括號摘取法」，再用具體數值表掌握 $\\mu(n)$、$\\Lambda(n)$ 與 $-\\zeta\'(s)/\\zeta(s)$',
    estimatedMinutes: 17,
    prerequisites: ['第 2 章的歐拉乘積公式', '多項式展開與分配律'],
    leadSummary:
      '進入大學部解析數論之前，最常讓人卡關的其實是三個符號工具：大 $O$ 誤差記號、Möbius 函數 $\\mu(n)$，以及 von Mangoldt 函數 $\\Lambda(n)$。本章沿用《Prime Obsession》第 15 章的直白教法，先用圖形包絡講透 Big-O，再把歐拉乘積倒過來「逐個括號摘取」自然推導出 $\\mu(n)$，最後接上嚴格的 Dirichlet 卷積與對數導數。',
    sections: [
      {
        id: 'ch4-s1',
        heading: '4.1 先搞懂 Big-O 記號：只管「成長類型」，不管前面常數倍數',
        englishSubtitle: 'Big-O Notation as Bounding Envelopes',
        paragraphs: [
          '第一章寫到 $\\pi(x) = \\operatorname{Li}(x) + O(\\sqrt{x}\\ln x)$，裡頭的大寫 $O$ 是什麼意思？這套記號由 Paul Bachmann 在 1894 年提出，意思是「只要輸入 $x$ 夠大，這個誤差的絕對值永遠不會超過括號內函數的某個固定常數倍」。它不計正負號、不計常數倍數，甚至容許前面有限個較小的 $x$ 偶爾超標，只在乎長期成長速率的上限。',
          '用三個具體畫面就能一次記住：一個函數是 $O(1)$，代表它永遠被夾在上下兩條水平線 $\\pm C$ 之間（像 $\\sin x$）；它是 $O(x)$，代表它永遠留在斜直線 $\\pm Cx$ 夾出的楔形區內（$0.0001x^2$ 雖然一開始很小，終究會衝破任何斜直線，所以絕非 $O(x)$）；而黎曼猜想的 $O(\\sqrt{x}\\ln x)$，就是說質數誤差曲線不論上下怎麼震盪，長期永遠被關在 $\\pm C\\sqrt{x}\\ln x$ 這對拋物線型邊界裡面。',
        ],
      },
      {
        id: 'ch4-s2',
        heading: '4.2 把歐拉乘積倒過來：用「逐個括號摘取法」自然推出 Möbius $\\mu(n)$',
        englishSubtitle: 'Inverting the Golden Key & Mertens Function M(k)',
        paragraphs: [
          '不需要死背 Möbius 函數 $\\mu(n)$ 的硬邦邦定義。把第二章的歐拉乘積 $\\zeta(s) = \\prod_p (1 - p^{-s})^{-1}$ 兩邊同時取倒數，負一次方直接消掉，變成一連串乾淨的括號相乘：',
        ],
        displayEquation:
          '\\frac{1}{\\zeta(s)} = \\left(1 - \\frac{1}{2^s}\\right)\\left(1 - \\frac{1}{3^s}\\right)\\left(1 - \\frac{1}{5^s}\\right)\\left(1 - \\frac{1}{7^s}\\right)\\cdots',
        whyNote: {
          title: '照分配律展開括號：每次從每個括號「摘一個數」相乘，會掉出什麼？',
          body: '展開 $(1 - 2^{-s})(1 - 3^{-s})(1 - 5^{-s})\\cdots$ 時，每一項都來自「從每個括號裡二選一（選 $1$ 或選 $-p^{-s}$）再全乘起來」。只選有限個 $-p^{-s}$、其餘全選 $1$ 時：選 $0$ 個質數得 $+1$；選 $1$ 個質數（如 $2, 3, 5$）得 $-p^{-s}$；選 $2$ 個相異質數（如 $6 = 2\\times 3$）負負得正，得 $+6^{-s}$；選 $3$ 個相異質數（如 $30 = 2\\times 3\\times 5$）得 $-30^{-s}$。因為每個質數括號只出現一次，任何含有質數平方因子的數（$4, 8, 9, 12, 16, 18, 20, \\dots$）在展開式裡完全缺席（係數為 $0$）！這個展開係數就是 Möbius 函數 $\\mu(n)$！',
        },
        table: {
          caption: '表 4.1：前 12 個正整數的 $\\mu(n)$、累積和 Mertens 函數 $M(n)$ 與 von Mangoldt $\\Lambda(n)$ 實算對照',
          headers: ['$n$', '質因數分解', '$\\mu(n)$', '累積和 $M(n)=\\sum_{k=1}^n \\mu(k)$', '$\\Lambda(n)$'],
          rows: [
            ['1', '（單位 $1$）', '$+1$', '$1$', '$0$'],
            ['2', '$2$（1 個質數）', '$-1$', '$0$', '$\\ln 2$'],
            ['3', '$3$（1 個質數）', '$-1$', '$-1$', '$\\ln 3$'],
            ['4', '$2^2$（含平方）', '$0$', '$-1$', '$\\ln 2$'],
            ['5', '$5$（1 個質數）', '$-1$', '$-2$', '$\\ln 5$'],
            ['6', '$2\\times 3$（2 個相異）', '$+1$', '$-1$', '$0$'],
            ['7', '$7$（1 個質數）', '$-1$', '$-2$', '$\\ln 7$'],
            ['8', '$2^3$（含平方）', '$0$', '$-2$', '$\\ln 2$'],
            ['9', '$3^2$（含平方）', '$0$', '$-2$', '$\\ln 3$'],
            ['10', '$2\\times 5$（2 個相異）', '$+1$', '$-1$', '$0$'],
            ['11', '$11$（1 個質數）', '$-1$', '$-2$', '$\\ln 11$'],
            ['12', '$2^2\\times 3$（含平方）', '$0$', '$-2$', '$0$'],
          ],
        },
        theorem: {
          kind: 'proposition',
          label: '命題 4.1（Mertens 函數與黎曼猜想的等價形式）',
          title: '$1/\\zeta(s) = \\sum \\mu(n)n^{-s}$ 與正負號隨機抵消',
          statement:
            '上面展開式寫成緊湊形式即為 $\\frac{1}{\\zeta(s)} = \\sum_{n=1}^{\\infty} \\frac{\\mu(n)}{n^s}$。把 $\\mu(n)$ 一路累加得 Mertens 函數 $M(k) = \\sum_{n=1}^{k} \\mu(n)$：在 $k = 10^6$ 到 $10^7$ 之間，實測數值在 $212, -247, 107, 192, -709, 257, -184, 1037$ 間劇烈正負震盪，成長極緩慢。Littlewood 證明了黎曼猜想完全等價於：對任意微小正數 $\\varepsilon > 0$，',
          equation: 'M(k) = \\sum_{n=1}^{k} \\mu(n) = O\\!\\left(k^{1/2 + \\varepsilon}\\right)',
          why: {
            title: '為什麼這條式子像「公平擲硬幣」？',
            body: '忽略含平方因數的數後，如果一個數由偶數個相異質數相乘就記正面（$+1$），奇數個就記反面（$-1$）。若這兩個陣營像公平擲硬幣一樣毫無偏心，丟 $k$ 次後的正反面差額標準差就是 $\\sqrt{k} = k^{1/2}$。一旦 $M(k)$ 成長被鎖在 $O(k^{1/2+\\varepsilon})$，級數 $\\sum \\mu(n)n^{-s}$ 就一路收斂到 $\\operatorname{Re}(s) > 1/2$，強制保證 $1/\\zeta(s)$ 在該區域沒有極點，也就是 $\\zeta(s)$ 絕無零點！',
          },
        },
      },
      {
        id: 'ch4-s3',
        heading: '4.3 Dirichlet 卷積與對數導數 $-\\zeta\'(s)/\\zeta(s) = \\sum \\Lambda(n)n^{-s}$',
        englishSubtitle: 'Dirichlet Convolution & von Mangoldt Function',
        paragraphs: [
          '定義在正整數上的函數 $f(n)$ 配上 $n^{-s}$ 加總，就叫 Dirichlet 級數 $D_f(s) = \\sum_{n=1}^{\\infty} f(n)n^{-s}$。把兩個 Dirichlet 級數相乘並合併相同分母 $n^{-s}$ 時，係數剛好構成 Dirichlet 卷積 $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$。因為 $a^{-s} \\cdot b^{-s} = (ab)^{-s}$，這套級數乘法天然把「因數分解」寫進了代數裡（例如 $\\zeta(s) \\cdot \\frac{1}{\\zeta(s)} = 1$ 直接給出 Möbius 反演核心 $\\sum_{d \\mid n}\\mu(d) = \\varepsilon(n)$）。',
          '現在再看表 4.1 最右欄的 von Mangoldt 函數 $\\Lambda(n)$：只有當 $n$ 是單一質數的次方 $p^k$（例如 $2, 3, 4=2^2, 5, 7, 8=2^3, 9=3^2$）時取 $\\ln p$，其他合數（如 $6, 10, 12$）全部為 $0$。它怎麼出現在解析數論裡？只要對歐拉乘積取對數再微分兩步就出來了：',
        ],
        derivation: [
          {
            stepNumber: 1,
            title: '對歐拉乘積兩邊取自然對數',
            explanation:
              '利用 $\\ln(AB) = \\ln A + \\ln B$ 把無窮乘積拆成無窮加法，再套用牛頓對數級數 $-\\ln(1 - u) = u + \\frac{u^2}{2} + \\frac{u^3}{3} + \\cdots$（令 $u = p^{-s}$）：',
            equation:
              '\\ln \\zeta(s) = \\sum_{p} -\\ln(1 - p^{-s}) = \\sum_{p} \\left(\\frac{1}{p^s} + \\frac{1}{2p^{2s}} + \\frac{1}{3p^{3s}} + \\cdots\\right)',
            why: '仔細看括號裡每一項的係數：$p$ 前面係數是 $1$，$p^2$ 前面是 $1/2$，$p^3$ 前面是 $1/3$。到了第七章，這組分數權重會原封不動長成黎曼的質數冪階梯函數 $J(x)$！',
          },
          {
            stepNumber: 2,
            title: '對變數 $s$ 逐項求導並加上負號',
            explanation:
              '在 $\\operatorname{Re}(s) > 1$ 區間內可合法逐項微分。因為 $\\frac{d}{ds}(p^{-ks}) = -k(\\ln p)p^{-ks}$，分母的 $k$ 與微出來的 $-k$ 完美相消，正好冒出表 4.1 最右欄的 $\\Lambda(n)$：',
            equation:
              '-\\frac{\\zeta\'(s)}{\\zeta(s)} = \\sum_{p} \\sum_{k=1}^{\\infty} \\frac{\\ln p}{p^{ks}} = \\sum_{n=1}^{\\infty} \\frac{\\Lambda(n)}{n^s}',
            why: '這條公式直接打通了「零點」與「質數」之間的轉換：左邊 $-\\zeta\'(s)/\\zeta(s)$ 會把 $\\zeta(s)$ 的每個 $m$ 階零點轉成留數 $-m$ 的一階極點，把極點 $s=1$ 轉成留數 $+1$ 的一階極點；右邊則是純質數權重 $\\Lambda(n)$。後面套用留數定理就能把質數加總直接轉成零點加總。',
          },
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch4-cp1',
        difficulty: '概念檢核',
        prompt:
          '請依據「逐個括號摘取法」與質因數分解，直接算出 $\\mu(14)$、$\\mu(18)$、$\\mu(30)$ 以及 $\\Lambda(16)$、$\\Lambda(18)$ 的精確值。',
        hint:
          '先寫出質因數分解：$14 = 2\\times 7$，$16 = 2^4$，$18 = 2\\times 3^2$，$30 = 2\\times 3\\times 5$。檢查誰含平方因數、誰是單一質數次方。',
        solution:
          '$14 = 2\\times 7$（$2$ 個相異質數）故 $\\mu(14) = +1$；$18 = 2\\times 3^2$（含 $3^2$）故 $\\mu(18) = 0$；$30 = 2\\times 3\\times 5$（$3$ 個相異質數）故 $\\mu(30) = -1$。至於 von Mangoldt 函數：$16 = 2^4$ 是單一質數 $2$ 的次方，故 $\\Lambda(16) = \\ln 2$；$18$ 含兩個相異質數，故 $\\Lambda(18) = 0$。',
      },
      {
        id: 'ch4-cp2',
        difficulty: '推導練習',
        prompt:
          '先用 $n = 12$（因數為 $1, 2, 3, 4, 6, 12$）實際驗算 $\\sum_{d \\mid 12} \\Lambda(d) = \\ln 12$，再對一般正整數 $n = \\prod_{j=1}^r p_j^{a_j}$ 證明 $(\\Lambda * \\mathbf{1})(n) = \\ln n$。',
        hint:
          '對 $n = 12$，對照表 4.1 列出所有因數的 $\\Lambda(d)$ 並相加：$\\Lambda(1)+\\Lambda(2)+\\Lambda(3)+\\Lambda(4)+\\Lambda(6)+\\Lambda(12)$。',
        solution:
          '對 $n = 12$：$0 + \\ln 2 + \\ln 3 + \\ln 2 + 0 + 0 = 2\\ln 2 + \\ln 3 = \\ln(4\\times 3) = \\ln 12$。對一般 $n = \\prod_{j=1}^r p_j^{a_j}$，因數 $d$ 若要使 $\\Lambda(d) \\neq 0$，必形如 $p_j^k$（$1 \\le k \\le a_j$），每個這類因數貢獻 $\\ln p_j$。合計共有 $a_j$ 個 $p_j$ 的冪次因數，故 $\\sum_{d \\mid n} \\Lambda(d) = \\sum_{j=1}^r a_j \\ln p_j = \\ln(\\prod_{j=1}^r p_j^{a_j}) = \\ln n$。',
      },
    ],
  },

  {
    id: 'ch-5',
    number: 5,
    partId: 'part-2',
    title: '階乘延展、Gamma 函數與函數方程式',
    subtitle: '先從「$(1/2)!$ 等於多少？」看懂 Gamma 函數，再把 $\\zeta(s)$ 一次延拓到全複平面並推出對稱軸 $s=1/2$',
    estimatedMinutes: 19,
    prerequisites: ['第 3 章的定義域延展', '基礎微積分（分部積分與變數代換）', '傅立葉變換與 Poisson 求和'],
    leadSummary:
      '第三章的交錯級數 $\\eta(s)$ 只把 $\\zeta(s)$ 延拓到 $\\operatorname{Re}(s) > 0$。想一口氣跨越整個左半平面、弄清楚為什麼負偶數 $-2, -4, -6$ 全是平凡零點、又為什麼 $\\operatorname{Re}(s)=1/2$ 是左右對稱軸，必須請出 Gamma 函數與黎曼 1859 年的函數方程式。',
    sections: [
      {
        id: 'ch5-s1',
        heading: '5.1 先認識 Gamma 函數：把整數階乘 $n!$ 平滑延展到分數與複數',
        englishSubtitle: 'Stretching the Factorial Function: What is (1/2)!?',
        paragraphs: [
          '高中學過的階乘 $n! = 1 \\times 2 \\times \\cdots \\times n$ 只對正整數有意義：$1!=1, 2!=2, 3!=6, 4!=24$。但在《Prime Obsession》第 9 章裡，Derbyshire 用它示範了另一個經典的定義域延展：能不能找一條平滑曲線穿過這些整數點，讓我們合法算出 $(1/2)!$ 或複數的階乘？',
          '歐拉找到的答案就是 Gamma 函數（Gamma Function）$\\Gamma(s)$：對實部大於 $0$ 的複數，定義 $\\Gamma(s) = \\int_0^{\\infty} t^{s-1}e^{-t}\\,dt$。只要做一次分部積分就能立刻驗算 $\\Gamma(s+1) = s\\Gamma(s)$（且 $\\Gamma(1) = 1$），所以對所有正整數都有 $\\Gamma(n+1) = n!$（符號比階乘多移了一格）。代入 $s = 1/2$ 搭配高斯積分，可得 $\\Gamma(1/2) = \\sqrt{\\pi} \\approx 1.77245$，亦即 $(1/2)! = \\Gamma(3/2) = \\frac{1}{2}\\sqrt{\\pi} \\approx 0.886227$！',
          '更棒的是，把遞迴式倒過來寫成 $\\Gamma(s) = \\frac{\\Gamma(s+1)}{s}$，就能一步步把定義域往左拉進負數區（例如 $\\Gamma(-1/2) = \\frac{\\Gamma(1/2)}{-1/2} = -2\\sqrt{\\pi}$）。唯一會撞到分母歸零的點就是 $s = 0, -1, -2, -3, \\dots$，這些點是 $\\Gamma(s)$ 的一階極點；而且透過反射公式 $\\Gamma(s)\\Gamma(1-s) = \\frac{\\pi}{\\sin(\\pi s)}$ 可知，$\\Gamma(s)$ 在全複平面上永不為 $0$。',
        ],
        displayEquation:
          '\\Gamma(s) = \\int_{0}^{\\infty} t^{s-1} e^{-t}\\,dt \\quad (\\operatorname{Re}(s) > 0), \\qquad \\Gamma(n+1) = n!, \\qquad \\Gamma\\!\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}',
      },
      {
        id: 'ch5-s2',
        heading: '5.2 先看對稱現象，再完整走過函數方程式的四步推導',
        englishSubtitle: 'Mirror Symmetry Across Re(s) = 1/2 & Complete Derivation',
        paragraphs: [
          '黎曼在 1859 年證明的函數方程式（歐拉在 1749 年已猜出），把任意一點 $s$ 的 $\\zeta(s)$ 與鏡像點 $1-s$ 的 $\\zeta(1-s)$ 緊密綁在一起：只要知道右邊 $\\zeta(4)$，立刻能算出左邊 $\\zeta(-3)$；知道 $\\zeta(1.2)$，立刻能算出 $\\zeta(-0.2)$；臨界帶內 $\\zeta(0.6)$ 則與 $\\zeta(0.4)$ 互相對應。唯一映射到自己的點滿足 $1-s = s$，正是 $s = 1/2$！',
          '下面四個步驟是大學部複變分析（如 Stein & Shakarchi 第 6 章）最乾淨的完整證明，一步不漏：',
        ],
        derivation: [
          {
            stepNumber: 1,
            title: '在 Gamma 積分裡做變數代換 $t = \\pi n^2 u$，把 $n^{-s}$ 抽出積分外',
            explanation:
              '從 $\\Gamma(s/2) = \\int_0^{\\infty} t^{s/2 - 1} e^{-t}\\,dt$ 出發，令 $t = \\pi n^2 u$（$n \\ge 1$，$dt = \\pi n^2 du$），整理常數因子即得單一項 $n^{-s}$ 的積分表示：',
            equation:
              '\\pi^{-s/2}\\Gamma\\!\\left(\\frac{s}{2}\\right) n^{-s} = \\int_{0}^{\\infty} e^{-\\pi n^2 u}\\, u^{s/2 - 1}\\,du',
            why: '刻意選擇高斯函數 $e^{-\\pi n^2 u}$ 而不是較簡單的 $e^{-nu}$，是因為高斯函數 $e^{-\\pi x^2}$ 在傅立葉變換下保持原樣，這讓第 3 步的對稱變換直接成立。',
          },
          {
            stepNumber: 2,
            title: '對所有正整數 $n \\ge 1$ 加總，引入 Jacobi theta 函數 $\\vartheta(u)$',
            explanation:
              '當 $\\operatorname{Re}(s) > 1$ 時將上式對 $n = 1, 2, 3, \\dots$ 加總並交換積分與求和次序。記 $\\omega(u) := \\sum_{n=1}^{\\infty} e^{-\\pi n^2 u}$，並令雙邊和 $\\vartheta(u) := \\sum_{n=-\\infty}^{\\infty} e^{-\\pi n^2 u} = 1 + 2\\omega(u)$：',
            equation:
              '\\pi^{-s/2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s) = \\int_{0}^{\\infty} \\omega(u)\\, u^{s/2 - 1}\\,du',
            why: '檢查兩端收斂性：當 $u \\to \\infty$ 時，$\\omega(u)$ 像 $e^{-\\pi u}$ 一樣極速歸零，對任何複數 $s$ 都能輕鬆收斂；整個積分唯一會在 $s \\le 1$ 爆掉的麻煩區間，只有靠近 $u \\to 0^+$ 的那一小段！',
          },
          {
            stepNumber: 3,
            title: '用 Poisson 求和公式把 $u \\to 0^+$ 翻轉成 $1/u \\to \\infty$',
            explanation:
              '高斯函數 $f_u(x) = e^{-\\pi u x^2}$ 的傅立葉變換是 $\\widehat{f_u}(\\xi) = u^{-1/2} e^{-\\pi \\xi^2/u}$。套用 Poisson 求和公式 $\\sum_{n \\in \\mathbb{Z}} f_u(n) = \\sum_{k \\in \\mathbb{Z}} \\widehat{f_u}(k)$，立刻得到模變換律（Modular Transformation）：',
            equation:
              '\\vartheta(u) = u^{-1/2}\\,\\vartheta\\!\\left(\\frac{1}{u}\\right) \\implies \\omega\\!\\left(\\frac{1}{u}\\right) = -\\frac{1}{2} + \\frac{1}{2}\\sqrt{u} + \\sqrt{u}\\,\\omega(u)',
            why: '原本 $u \\to 0^+$ 的發散難題，經由 $u \\mapsto 1/u$ 瞬間轉成極快衰減的 $1/u \\to \\infty$！這也是為什麼現代數論把 $\\zeta(s)$ 的對稱性追溯到模形式與自守形式。',
          },
          {
            stepNumber: 4,
            title: '在 $u = 1$ 切開積分並對 $(0, 1]$ 做代換 $v = 1/u$',
            explanation:
              '把 $\\int_0^{\\infty}$ 拆成 $\\int_0^1 + \\int_1^{\\infty}$。在 $\\int_0^1$ 中令 $v = 1/u$（$du = -v^{-2}dv$），代入步驟 3 的 $\\omega(1/v)$ 並直接算出兩個簡單冪函數積分 $\\int_1^{\\infty}(-\\frac{1}{2}v^{-s/2-1} + \\frac{1}{2}v^{(1-s)/2-1})\\,dv = -\\frac{1}{s} - \\frac{1}{1-s} = \\frac{1}{s(s-1)}$：',
            equation:
              '\\pi^{-s/2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s) = \\frac{1}{s(s-1)} + \\int_{1}^{\\infty} \\omega(u)\\!\\left(u^{s/2 - 1} + u^{(1-s)/2 - 1}\\right)du',
            why: '因為積分下界已經從 $0$ 抬高到 $1$，而 $\\omega(u) \\le 2e^{-\\pi u}$ 衰減極快，等號右邊的積分對全複平面每一個 $s \\in \\mathbb{C}$ 都收斂且解析！更驚人的是：把式子裡的 $s$ 全部換成 $1-s$，右邊絲毫沒變！',
          },
        ],
      },
      {
        id: 'ch5-s3',
        heading: '5.3 完備函數 $\\xi(s)$ 如何一舉定位所有平凡零點？',
        englishSubtitle: 'Completed Zeta Function & Why Trivial Zeros Sit at -2, -4, -6...',
        paragraphs: [
          '為了消去右邊 $\\frac{1}{s(s-1)}$ 在 $s=0$ 與 $s=1$ 的兩個極點，黎曼在左右兩邊同乘 $\\frac{1}{2}s(s-1)$，定義出在整個複數平面上處處解析（完全沒有極點）的完備 Zeta 函數 $\\xi(s)$：',
        ],
        theorem: {
          kind: 'theorem',
          label: '定理 5.1（Riemann, 1859）',
          title: '完備 Zeta 函數的全平面整性與函數方程式',
          statement:
            '定義 $\\xi(s) := \\frac{1}{2}s(s-1)\\pi^{-s/2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s)$，則 $\\xi(s)$ 為全複平面上的整函數，滿足完美對稱式：',
          equation: '\\xi(s) = \\xi(1 - s) \\qquad (\\forall s \\in \\mathbb{C})',
          why: {
            title: '怎麼從這條等式直接看出 $s = -2, -4, -6, \\dots$ 必為零點？',
            body: '等號左邊 $\\xi(s)$ 在任何複數點都是有限值。但代入負偶數 $s = -2k$（$k = 1, 2, 3, \\dots$）時，右邊的 $\\Gamma(s/2) = \\Gamma(-k)$ 會衝向無窮大（一階極點），而前面的 $\\frac{1}{2}s(s-1)\\pi^{-s/2}$ 又不為 $0$。為了讓整條乘積保持有限，唯一的可能就是 $\\zeta(-2k) = 0$，而且剛好是一階零點！至於 $s = 0$，因為前面乘了因子 $s$ 已經把 $\\Gamma(s/2)$ 的極點抵消掉了，所以 $\\zeta(0) = -1/2 \\neq 0$。而在其餘所有 $\\operatorname{Re}(s) < 0$ 的點上，$\\operatorname{Re}(1-s) > 1$ 使 $\\zeta(1-s) \\neq 0$，由對稱性知 $\\xi(s) = \\xi(1-s) \\neq 0$，故左半平面絕無其他零點。',
          },
        },
      },
    ],
    checkpoints: [
      {
        id: 'ch5-cp1',
        difficulty: '概念檢核',
        prompt:
          '請利用遞迴式 $\\Gamma(s+1) = s\\Gamma(s)$ 與已知值 $\\Gamma(1/2) = \\sqrt{\\pi}$，直接算出 $\\Gamma(5/2)$ 與 $\\Gamma(-3/2)$ 的精確值。',
        hint:
          '往右算用 $\\Gamma(5/2) = \\frac{3}{2}\\Gamma(3/2) = \\frac{3}{2}\\cdot\\frac{1}{2}\\Gamma(1/2)$；往左算改寫為 $\\Gamma(s) = \\frac{\\Gamma(s+1)}{s}$。',
        solution:
          '$\\Gamma(5/2) = \\frac{3}{2}\\cdot\\frac{1}{2}\\Gamma(1/2) = \\frac{3}{4}\\sqrt{\\pi}$。往左推：$\\Gamma(-1/2) = \\frac{\\Gamma(1/2)}{-1/2} = -2\\sqrt{\\pi}$，再做一次得 $\\Gamma(-3/2) = \\frac{\\Gamma(-1/2)}{-3/2} = \\frac{-2\\sqrt{\\pi}}{-3/2} = \\frac{4}{3}\\sqrt{\\pi}$。',
      },
      {
        id: 'ch5-cp2',
        difficulty: '推導練習',
        prompt:
          '利用函數方程式 $\\xi(s) = \\xi(1-s)$、$\\zeta(2) = \\pi^2/6$ 與 $\\Gamma(-1/2) = -2\\sqrt{\\pi}$，驗證知名的延拓值 $\\zeta(-1) = -\\frac{1}{12}$。',
        hint:
          '將 $s = -1$ 代入 $\\xi(-1) = \\xi(2)$，分別把左右兩邊的 $\\frac{1}{2}s(s-1)\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$ 展開計算。',
        solution:
          '左側 $s=-1$：$\\xi(-1) = \\frac{1}{2}(-1)(-2)\\pi^{1/2}\\Gamma(-1/2)\\zeta(-1) = 1 \\cdot \\sqrt{\\pi} \\cdot (-2\\sqrt{\\pi})\\zeta(-1) = -2\\pi\\zeta(-1)$。右側 $s=2$：$\\xi(2) = \\frac{1}{2}(2)(1)\\pi^{-1}\\Gamma(1)\\zeta(2) = \\frac{1}{\\pi} \\cdot 1 \\cdot \\frac{\\pi^2}{6} = \\frac{\\pi}{6}$。兩邊相等解得 $-2\\pi\\zeta(-1) = \\frac{\\pi}{6} \\implies \\zeta(-1) = -\\frac{1}{12}$。',
      },
    ],
  },

  {
    id: 'ch-6',
    number: 6,
    partId: 'part-2',
    title: '1896 質數定理的複變分析證明骨架',
    subtitle: '為何質數定理不必靠黎曼猜想，只要排除「邊界線 $\\operatorname{Re}(s) = 1$ 上的零點」就大功告成？',
    estimatedMinutes: 18,
    prerequisites: ['第 4 章的 $\\Lambda(n)$ 與 $-\\zeta\'(s)/\\zeta(s)$', '基礎三角恆等式（二倍角公式）', '留數定理概念'],
    leadSummary:
      '1859 年黎曼留下論文後，數學界花了 37 年才在 1896 年由 Hadamard 與 de la Vallée Poussin 各自獨立證出質數定理。他們發現證明 $\\pi(x) \\sim x/\\ln x$ 不需要把所有零點壓回 $\\operatorname{Re}(s)=1/2$，只需要證明最右邊界 $\\operatorname{Re}(s)=1$ 上沒有零點。本章先用具體數字看懂加權計數 $\\psi(x)$，再拆解整套證明骨架與神奇的 3-4-1 不等式。',
    sections: [
      {
        id: 'ch6-s1',
        heading: '6.1 先手算 Chebyshev 函數 $\\psi(x)$：為什麼證 $\\psi(x) \\sim x$ 就等於證質數定理？',
        englishSubtitle: 'Chebyshev’s Weighted Prime Counter psi(x)',
        paragraphs: [
          '直接拿質數計數 $\\pi(x)$ 做複變積分很吃力，因為它每跨過一個質數只加 $1$，跟第四章的對數導數 $-\\zeta\'(s)/\\zeta(s) = \\sum \\Lambda(n)n^{-s}$ 對不上。因此數學家改用 Chebyshev 的加權階梯函數 $\\psi(x) := \\sum_{n \\le x} \\Lambda(n)$：每當 $x$ 跨過一個質數 $p$ 或質數次方 $p^k$，階梯就往上跳 $\\ln p$。',
          '算前幾個數字馬上能感覺出它的驚人規律：',
        ],
        table: {
          caption: '表 6.1：加權質數階梯函數 $\\psi(x) = \\sum_{n \\le x} \\Lambda(n)$ 前段手算值與 $x$ 對照',
          headers: ['$x$', '跨過的質數或質數冪', '本次增量 $\\Lambda(x)$', '累積值 $\\psi(x)$'],
          rows: [
            ['2', '$2$', '$\\ln 2 \\approx 0.693$', '$0.693$'],
            ['3', '$3$', '$\\ln 3 \\approx 1.099$', '$1.792$'],
            ['4', '$2^2$', '$\\ln 2 \\approx 0.693$', '$2.485$'],
            ['5', '$5$', '$\\ln 5 \\approx 1.609$', '$4.094$'],
            ['7', '$7$', '$\\ln 7 \\approx 1.946$', '$6.040$'],
            ['8', '$2^3$', '$\\ln 2 \\approx 0.693$', '$6.733$'],
            ['9', '$3^2$', '$\\ln 3 \\approx 1.099$', '$7.832$'],
            ['11', '$11$', '$\\ln 11 \\approx 2.398$', '$10.230$'],
          ],
        },
        whyNote: {
          title: '你看最後一欄：$\\psi(x)$ 竟然幾乎就貼著 $x$ 這條斜直線走！',
          body: '因為質數在 $x$ 附近的密度是 $1/\\ln x$，乘上權重 $\\ln p$ 後，密度衰減剛好被抵消掉，變成平均每前進 $1$ 格就加上約 $1$！而且高次冪（$p^2, p^3, \\dots$）的總貢獻最多只有 $O(\\sqrt{x})$，所以只要證明 $\\psi(x) \\sim x$，用兩行初等不等式就能立刻推出 $\\pi(x) \\sim x/\\ln x$。',
        },
      },
      {
        id: 'ch6-s2',
        heading: '6.2 為什麼只要「$\\operatorname{Re}(s) = 1$ 上無零點」，$\\psi(x) \\sim x$ 就水到渠成？',
        englishSubtitle: 'From Zero-Free Boundary to the Prime Number Theorem (Newman 1980)',
        paragraphs: [
          '在《Prime Obsession》第 10 章裡，Derbyshire 用了一句非常傳神的話概括 1896 年的歷史突破：如果質數定理是一顆堅果、黎曼猜想是一把大鐵鎚，Hadamard 與 de la Vallée Poussin 發現根本不用揮動大鐵鎚，只要證明一個弱得多的事實「所有非平凡零點的實部都嚴格小於 $1$」（亦即 $\\zeta(1+it) \\neq 0$），就足以敲開質數定理！',
          '這件事在複變分析裡（採用 1980 年 Newman 的極簡證明路線）的運作機制非常清楚：透過分部積分，我們把 $\\psi(x)$ 放進對數導數 $\\Phi(s) = -\\zeta\'(s)/\\zeta(s)$ 的積分裡，再減去 $s=1$ 極點產生的主項 $\\frac{1}{s-1}$：',
        ],
        theorem: {
          kind: 'theorem',
          label: '定理 6.1（Newman 解析定理骨架，1980）',
          title: '邊界線無極點 $\\implies$ 誤差積分收斂 $\\implies$ $\\psi(x) \\sim x$',
          statement:
            '令 $s = z + 1$，定義 $g(z) := \\frac{\\Phi(z+1)}{z+1} - \\frac{1}{z} = \\int_{0}^{\\infty} \\left(\\frac{\\psi(e^u) - e^u}{e^u}\\right) e^{-zu}\\,du$。若能證明 $g(z)$ 在整條虛軸 $z = it$（對應 $s = 1 + it$）上完全沒有極點，Newman 證明了廣義積分 $\\int_0^{\\infty} \\frac{\\psi(e^u)-e^u}{e^u}\\,du$ 必然收斂，再結合 $\\psi(x)$ 單調遞增即強制得出 $\\psi(x)/x \\to 1$。',
          equation:
            '\\zeta(1 + it) \\neq 0 \\;(\\forall t \\neq 0) \\implies g(z) \\text{ 在 } \\operatorname{Re}(z) \\ge 0 \\text{ 處處解析} \\implies \\int_{1}^{\\infty} \\frac{\\psi(x) - x}{x^2}\\,dx < \\infty \\implies \\psi(x) \\sim x',
          why: {
            title: '為什麼檢查 $g(z)$ 在虛軸有沒有極點，剛好等同於檢查 $\\zeta(1+it) \\neq 0$？',
            body: '在 $z = 0$（即 $s = 1$）處，$-\\frac{1}{z}$ 已經把 $\\Phi(s) = -\\zeta\'(s)/\\zeta(s)$ 原本的極點精準抵消了。在虛軸上其他點 $z = it$（$t \\neq 0$），$\\Phi(1+it) = -\\zeta\'(1+it)/\\zeta(1+it)$ 唯一可能爆掉（出現極點）的理由，就是分母 $\\zeta(1+it) = 0$！所以一旦排除 $\\zeta(1+it) = 0$，邊界線立刻一路暢通無阻。',
          },
        },
      },
      {
        id: 'ch6-s3',
        heading: '6.3 三步搞定 $\\zeta(1+it) \\neq 0$：高中生就能驗算的 3-4-1 三角不等式',
        englishSubtitle: 'Hadamard–de la Vallée Poussin 3-4-1 Proof',
        paragraphs: [
          '現在只剩最後一塊：證明對任意實數 $t \\neq 0$ 都有 $\\zeta(1 + it) \\neq 0$。前面動用了複變積分與拉普拉斯變換，但攻克這最後一步的工具，竟然只是一條高中二倍角公式：',
        ],
        derivation: [
          {
            stepNumber: 1,
            title: '驗證非負三角不等式 $3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$',
            explanation:
              '代入二倍角公式 $\\cos 2\\theta = 2\\cos^2\\theta - 1$，立刻化簡為完全平方：',
            equation: '3 + 4\\cos\\theta + \\cos(2\\theta) = 2 + 4\\cos\\theta + 2\\cos^2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0',
            why: '這裡的係數比例 $3 : 4 : 1$ 藏著全部玄機：等一下「待測點的 $4$ 次方」會正面對決「極點的 $3$ 次方」，只要 $4 > 3$ 就能把假設零點壓出矛盾！',
          },
          {
            stepNumber: 2,
            title: '把 $\\ln|\\zeta(\\sigma + it)|$ 展開成餘弦和，得出乘積下界 $\\ge 1$',
            explanation:
              '對任意 $\\sigma > 1$，取第四章對數展開式 $\\ln\\zeta(\\sigma + it) = \\sum_{p,k} \\frac{p^{-k\\sigma}e^{-ikt\\ln p}}{k}$ 的實部，得 $\\ln|\\zeta(\\sigma + it)| = \\sum_{p,k} \\frac{p^{-k\\sigma}}{k}\\cos(kt\\ln p)$。令 $\\theta = kt\\ln p$，把三個點的對數照 $3, 4, 1$ 倍相加：',
            equation:
              '3\\ln|\\zeta(\\sigma)| + 4\\ln|\\zeta(\\sigma+it)| + \\ln|\\zeta(\\sigma+2it)| = \\sum_{p,k} \\frac{p^{-k\\sigma}}{k}\\big(3 + 4\\cos\\theta + \\cos 2\\theta\\big) \\ge 0',
            why: '因為每一項都是非負數，總和大於等於 $0$。兩邊同取指數 $e^{(\\cdot)}$，立刻得到對所有 $\\sigma > 1$ 恆成立的不等式：$|\\zeta(\\sigma)|^3 |\\zeta(\\sigma+it)|^4 |\\zeta(\\sigma+2it)| \\ge 1$。',
          },
          {
            stepNumber: 3,
            title: '反證法：假設 $\\zeta(1+it_0) = 0$，令 $\\sigma \\to 1^+$ 推出 $1 \\le 0$',
            explanation:
              '假設某個 $t_0 \\neq 0$ 讓 $\\zeta(1+it_0) = 0$。當 $\\sigma$ 從右側逼近 $1$ 時，三個因子各自呈現極清楚的量級：$|\\zeta(\\sigma)|$ 逼近一階極點，大小約 $(\\sigma-1)^{-1}$；$|\\zeta(\\sigma+it_0)|$ 逼近至少一階零點，大小至多 $O(\\sigma-1)$；$|\\zeta(\\sigma+2it_0)|$ 在普通點 $1+2it_0 \\neq 1$ 解析有界，大小 $O(1)$。三者照次方相乘：',
            equation:
              '1 \\le |\\zeta(\\sigma)|^3\\,|\\zeta(\\sigma+it_0)|^4\\,|\\zeta(\\sigma+2it_0)| = O\\!\\left((\\sigma-1)^{-3} \\cdot (\\sigma-1)^4 \\cdot 1\\right) = O(\\sigma - 1) \\xrightarrow{\\sigma \\to 1^+} 0',
            why: '左邊永遠 $\\ge 1$，右邊卻因為 $4 - 3 = 1 > 0$ 而趨近於 $0$，導出 $1 \\le 0$ 的矛盾！因此 $\\zeta(1+it_0)$ 絕不可能為 $0$，1896 年質數定理正式證明完畢。',
          },
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch6-cp1',
        difficulty: '概念檢核',
        prompt:
          '接續表 6.1，請算出 $\\psi(12)$、$\\psi(13)$ 與 $\\psi(16)$ 的數值（可使用 $\\ln 2 \\approx 0.693, \\ln 13 \\approx 2.565$），看看 $\\psi(16)$ 與 $16$ 有多接近。',
        hint:
          '檢查 $12, 13, 14, 15, 16$ 中，只有 $13$（質數）與 $16 = 2^4$（質數次方）會讓 $\\Lambda(n) \\neq 0$。',
        solution:
          '由表 6.1 知 $\\psi(11) \\approx 10.230$。$12$ 非質數冪，故 $\\psi(12) \\approx 10.230$；$13$ 為質數，故 $\\psi(13) = \\psi(12) + \\ln 13 \\approx 10.230 + 2.565 = 12.795$；$14, 15$ 非質數冪不變；$16 = 2^4$ 加上 $\\ln 2 \\approx 0.693$，得 $\\psi(16) \\approx 13.488$（與 $16$ 同量級，且隨著 $x$ 變大，$\\psi(x)/x$ 越來越貼近 $1$）。',
      },
      {
        id: 'ch6-cp2',
        difficulty: '進階思考',
        prompt:
          '3-4-1 不等式如此簡潔，為什麼它只能把零點趕出直線 $\\operatorname{Re}(s) = 1$，卻沒辦法照樣把零點一路推進到臨界線 $\\operatorname{Re}(s) = 1/2$？',
        hint:
          '回頭看步驟 3：我們之所以知道 $|\\zeta(\\sigma)|$ 剛好按 $(\\sigma-1)^{-1}$ 成長、能跟零點階數硬碰硬，是靠著哪一個點上有極點？',
        solution:
          '步驟 3 能夠導出矛盾，全靠 $s = 1$ 處存在一個一階極點，使 $|\\zeta(\\sigma)|^3$ 的發散階數恰好小於假設零點 $|\\zeta(\\sigma+it_0)|^4$ 的收斂階數。一旦往臨界帶內部移動（例如想測試 $\\operatorname{Re}(s) = 0.8$），實軸上的 $\\zeta(0.8)$ 只是一個普通有限值，不再跟 $\\sigma - 0.8$ 產生極點與零點的階數抵消，3-4-1 不等式就完全無法推出矛盾。想把所有零點鎖回 $\\operatorname{Re}(s) = 1/2$，必須仰賴遠更深層的結構（見第 8 章）。',
      },
    ],
  },
];
