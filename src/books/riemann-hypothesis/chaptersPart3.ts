import { RiemannChapter } from './types';

export const RIEMANN_CHAPTERS_PART_3: RiemannChapter[] = [
  {
    id: 'ch-7',
    number: 7,
    partId: 'part-3',
    title: '轉動黃金鑰匙：手算 $J(20)$ 與黎曼 1859 顯式公式',
    subtitle: '先用具體數字算完 $J(20) = 9.5833\\dots$，親眼看見前 50 對零點如何疊出精準的質數階梯',
    estimatedMinutes: 20,
    prerequisites: ['第 4 章的 $\\mu(n)$ 與對數展開', '第 5 章的完備函數 $\\xi(s)$'],
    leadSummary:
      '黎曼 1859 年的 8 頁論文是如何把「複數零點」變回「質數個數」的？本章直接引用《Prime Obsession》第 19 與 21 章最受好評的具體手算：先算出 $J(20)$ 與 $J(100)$，再用「水平長條壓扁法」看懂微積分版黃金鑰匙，接著用真實小數把 $x=20$ 的顯式公式四項全部加給你看，最後讓你親自操作質數階梯模擬器。',
    sections: [
      {
        id: 'ch7-s1',
        heading: '7.1 先手算 $J(20)$ 與 $J(100)$：黎曼為何先算「質數冪階梯」？',
        englishSubtitle: 'Riemann’s Step Function J(x) by Hand',
        paragraphs: [
          '還記得第四章對歐拉乘積取對數後出現的那組權重嗎？$\\ln\\zeta(s) = \\sum_p (\\frac{1}{p^s} + \\frac{1}{2p^{2s}} + \\frac{1}{3p^{3s}} + \\cdots)$。黎曼乾脆順著這組權重定義了一個比 $\\pi(x)$ 更貼合對數的階梯函數 $J(x)$：每跨過一個質數 $p$ 往上跳 $1$，跨過質數平方 $p^2$ 往上跳 $\\frac{1}{2}$，跨過質數立方 $p^3$ 往上跳 $\\frac{1}{3}$，依此類推：',
        ],
        displayEquation:
          'J(x) := \\pi(x) + \\frac{1}{2}\\pi\\!\\left(x^{1/2}\\right) + \\frac{1}{3}\\pi\\!\\left(x^{1/3}\\right) + \\frac{1}{4}\\pi\\!\\left(x^{1/4}\\right) + \\cdots',
        whyNote: {
          title: '別被「$+\\cdots$」嚇到：對任何有限的 $x$，這其實是只有幾項的有限加法！',
          body: '來算 $x = 20$：小於等於 $20$ 的質數有 $8$ 個（$\\pi(20)=8$）；開平方根 $\\sqrt{20} \\approx 4.47$，小於它的質數有 $2, 3$ 共 $2$ 個（對應 $4, 9$）；開立方根 $20^{1/3} \\approx 2.71$，小於它的質數只有 $2$（對應 $8$）；開四次方根 $20^{1/4} \\approx 2.11$，小於它的質數只有 $2$（對應 $16$）；開五次方根 $20^{1/5} \\approx 1.82 < 2$，以後全為 $0$！所以 $J(20) = 8 + \\frac{1}{2}(2) + \\frac{1}{3}(1) + \\frac{1}{4}(1) = 9\\frac{7}{12} = 9.583333\\dots$。同理可算 $J(100) = 25 + \\frac{1}{2}(4) + \\frac{1}{3}(2) + \\frac{1}{4}(2) + \\frac{1}{5}(1) + \\frac{1}{6}(1) = 28.533333\\dots$。算完 $J(x)$ 後，只要套用 Möbius 反演 $\\pi(x) = \\sum_{n=1}^{\\infty} \\frac{\\mu(n)}{n} J(x^{1/n})$ 就能精確還原出 $\\pi(x)$！',
        },
      },
      {
        id: 'ch7-s2',
        heading: '7.2 轉動黃金鑰匙：把 $J(x)$ 水平長條「壓扁」成 $\\frac{\\ln\\zeta(s)}{s}$',
        englishSubtitle: 'Squishing Horizontal Strips into the Integral Golden Key',
        paragraphs: [
          '現在要把離散的階梯 $J(x)$ 與連續的複變函數 $\\zeta(s)$ 接起來。想像 $J(x)$ 下方的面積是由無數條向右延伸到無窮遠的水平長條疊成的：從每個質數 $p$ 開始一條高度 $1$ 的長條，從每個 $p^2$（如 $9 = 3^2$）開始一條高度 $\\frac{1}{2}$ 的長條，從每個 $p^3$（如 $8 = 2^3$）開始一條高度 $\\frac{1}{3}$ 的長條。',
          '直接算總面積會爆成無窮大，所以黎曼給每個位置 $x$ 乘上衰減權重 $x^{-s-1}$（$s > 1$），把向右無限延伸的長條「壓扁」成有限面積！看看單一條從 $9 = 3^2$ 出發、高度 $\\frac{1}{2}$ 的長條被壓扁後面積是多少：$\\frac{1}{2}\\int_{3^2}^{\\infty} x^{-s-1}\\,dx = \\frac{1}{2s(3^2)^s}$。把所有質數與質數次方的壓扁面積加總起來，右邊居然一字不差地重現了 $\\frac{1}{s}\\ln\\zeta(s)$！',
        ],
        displayEquation:
          '\\frac{\\ln\\zeta(s)}{s} = \\int_{0}^{\\infty} J(x)\\,x^{-s-1}\\,dx \\qquad (\\text{實測 } s=1.2\\text{：兩邊面積精確等於 } 1.434385276\\dots)',
        whyNote: {
          title: '黎曼 1859 年 8 頁論文的五段骨架怎麼一路推進到顯式公式？',
          body: '第一段：把 $\\zeta(s)$ 延拓到全複平面並證出對稱式 $\\xi(s) = \\xi(1-s)$。第二段：仿照多項式可分解為根的乘積，把整函數 $\\xi(s)$ 寫成所有非平凡零點的無窮乘積 $\\xi(s) = \\xi(0)\\prod_\\rho(1 - s/\\rho)$（Hadamard 在 1893 年補完嚴格收斂證明）。第三段：估出高度 $T$ 以下約有 $\\frac{T}{2\\pi}\\ln\\frac{T}{2\\pi e}$ 個零點，順筆寫下「很有可能所有零點都落在 $\\operatorname{Re}(s)=1/2$」。第四與第五段：將上方微積分版黃金鑰匙做反演，並把 $\\ln\\zeta(s)$ 換成零點乘積的對數和，直接推出下面的精確顯式公式！',
        },
      },
      {
        id: 'ch7-s3',
        heading: '7.3 用 $x = 20$ 真實算一遍顯式公式，再親手拉動 50 對零點模擬器',
        englishSubtitle: 'Exact Arithmetic Check at x = 20 & Interactive Wave Simulator',
        paragraphs: [
          '反演黃金鑰匙後，得到黎曼 1859 年論文的核心公式（稱作顯式公式 Explicit Formula）：',
        ],
        theorem: {
          kind: 'theorem',
          label: '定理 7.1（黎曼顯式公式，1859；von Mangoldt 嚴格證明，1895）',
          title: '用所有非平凡零點精確重組質數冪階梯 $J(x)$',
          statement:
            '對所有非跳躍點的實數 $x > 1$（在跳躍點取左右極限平均），$J(x)$ 等於以下四項的精確總和：',
          equation:
            'J(x) = \\operatorname{li}(x) - \\sum_{\\rho} \\operatorname{li}(x^{\\rho}) - \\ln 2 + \\int_{x}^{\\infty} \\frac{dt}{t(t^2-1)\\ln t}',
          why: {
            title: '一個零點 $\\rho = \\frac{1}{2} + 14.1347i$ 放進 $x=20$ 裡，到底怎麼算出實數？',
            body: '先算 $20^{\\rho_1} = 20^{1/2 + 14.1347i}$：模長嚴格等於 $\\sqrt{20} \\approx 4.47213$，相位繞圓約 $6.74$ 圈，結果為 $-0.302303 - 4.46191i$。取複對數積分得 $\\operatorname{li}(20^{\\rho_1}) = -0.105384 + 3.14749i$。再算南半球的共軛零點 $\\bar{\\rho}_1 = \\frac{1}{2} - 14.1347i$，得 $\\operatorname{li}(20^{\\bar{\\rho}_1}) = -0.105384 - 3.14749i$。兩者成對相加，虛部 $+3.14749i$ 與 $-3.14749i$ 精準抵消，留下純實數 $-0.210768$！因為每對共軛零點的振幅由實部 $\\beta$ 控制（$x^{\\beta}$）、振盪頻率由虛部 $\\gamma$ 控制（$\\cos(\\gamma\\ln x)$），所有零點全在 $\\beta = 1/2$ 上就把誤差牢牢壓在 $\\sqrt{x}$ 以內。',
          },
        },
        table: {
          caption: '表 7.1：把 $x = 20$ 代入黎曼顯式公式四個組成項，精確還原 $J(20) = 9\\frac{7}{12} = 9.583333\\dots$（摘自 Prime Obsession Ch. 21）',
          headers: ['顯式公式組成項', '在 $x = 20$ 的精確數值', '角色說明'],
          rows: [
            ['主項 $\\operatorname{li}(20)$', '$+9.905300$', '平滑主趨勢（來自 $s=1$ 極點）'],
            ['次項 $-\\sum_\\rho \\operatorname{li}(20^{\\rho})$', '$+0.370816$', '全體非平凡零點成對加總（第 1 對貢獻 $+0.210768$）'],
            ['常數項 $-\\ln 2$', '$-0.693147$', '固定常數偏移'],
            ['尾項積分 $\\int_{20}^{\\infty} \\frac{dt}{t(t^2-1)\\ln t}$', '$+0.000364$', '來自所有平凡零點，隨 $x$ 變大極速趨近 $0$'],
            ['四項精確加總', '$9.583333\\dots = J(20)$', '一分不差還原 $8 + \\frac{1}{2}(2) + \\frac{1}{3}(1) + \\frac{1}{4}(1)$'],
          ],
        },
        interactiveId: 'prime-staircase',
      },
    ],
    checkpoints: [
      {
        id: 'ch7-cp1',
        difficulty: '概念檢核',
        prompt:
          '仿照本節 $J(20)$ 的手算步驟，請親手算出 $J(10)$ 的精確分數與小數值，並檢查在 $1$ 到 $10$ 之間有哪些整數讓 $J(x)$ 往上跳躍、各自跳了多高？',
        hint:
          '列出 $10$ 以下的質數（$2, 3, 5, 7$）、質數平方（$4, 9$）與質數立方（$8$），檢查 $\\pi(10)$、$\\pi(\\sqrt{10})$ 與 $\\pi(10^{1/3})$。',
        solution:
          '不大於 $10$ 的質數有 $2, 3, 5, 7$（$\\pi(10)=4$，各跳 $+1$）；$\\sqrt{10} \\approx 3.16$ 以下質數有 $2, 3$（對應 $4=2^2$ 與 $9=3^2$，各跳 $+\\frac{1}{2}$）；$10^{1/3} \\approx 2.15$ 以下質數只有 $2$（對應 $8=2^3$，跳 $+\\frac{1}{3}$）；$10^{1/4} \\approx 1.78 < 2$ 後皆為 $0$。合計 $J(10) = 4 + \\frac{1}{2}(2) + \\frac{1}{3}(1) = 5\\frac{1}{3} \\approx 5.3333\\dots$。',
      },
      {
        id: 'ch7-cp2',
        difficulty: '推導練習',
        prompt:
          '若反設存在一對偏離臨界線的零點 $\\rho = 0.75 \\pm 14.13i$，根據模長公式 $|x^{a+bi}| = x^a$，當 $x = 10^8$（一億）時，這對零點產生的震盪波振幅大約會比臨界線零點（$a = 0.5$）放大幾倍？',
        hint:
          '比較 $(10^8)^{0.75}$ 與 $(10^8)^{0.5}$ 的比值。',
        solution:
          '$(10^8)^{0.5} = 10^4 = 10{,}000$，而 $(10^8)^{0.75} = 10^6 = 1{,}000{,}000$，光是 $x = 10^8$ 時振幅就已經放大了 $100$ 倍（且會直接壓倒真實測得只有 $+754$ 的誤差，見第一章表 1.2）。隨著 $x$ 繼續增大，偏離量 $\\delta = 0.25$ 會使誤差以 $x^{0.75}$ 爆發，徹底擊穿 von Koch 的 $O(\\sqrt{x}\\ln x)$ 界限。',
      },
    ],
  },

  {
    id: 'ch-8',
    number: 8,
    partId: 'part-3',
    title: '從有限體與隨機矩陣到 2026 年新證明',
    subtitle: '先從「四小時時鐘」看懂有限體與 Hermitian 矩陣，再拆解韋伊猜想與 2026 年 Alpöge 串聯 Theta 提升的核心思路',
    estimatedMinutes: 20,
    prerequisites: ['第 5 章的 Jacobi $\\vartheta(u)$ 對稱性', '第 7 章的顯式公式', '基礎矩陣與特徵值概念'],
    leadSummary:
      '既然古典複變分析工具在臨界線前卡關了一百多年，數學家後來從哪三個方向尋求突破？本章依《Prime Obsession》第 17–20 章的平易鋪陳，先認識有限體（$\\text{CLOCK}_4$ 反例與韋伊猜想）和量子隨機矩陣（Hermitian 算子與 1972 年 Montgomery–Dyson 奇遇），再完整拆解 2026 年 11 月 Levent Alpöge 如何結合 Stepanov 重數法與自守形式 Theta 提升攻克 RH 與 GRH。',
    sections: [
      {
        id: 'ch8-s1',
        heading: '8.1 什麼是「有限體」？從四小時時鐘反例到曲線上的韋伊猜想',
        englishSubtitle: 'Finite Fields, CLOCK_4 Counterexample & Weil Conjectures',
        paragraphs: [
          '在數學裡，「體（Field）」是指一套加減乘除（除了除以 $0$）永遠封閉、算完結果還在集合裡的數系。整數 $\\mathbb{Z}$ 不能隨便做除法（$12 \\div 7$ 不是整數），所以不是體；有理數 $\\mathbb{Q}$、實數 $\\mathbb{R}$、複數 $\\mathbb{C}$ 則是無限體。',
          '令人意外的是，只含有限個元素的「有限體（Finite Field）」也存在！最小的是二元體 $\\mathbb{F}_2 = \\{0, 1\\}$（規定 $1+1=0$）。但並不是任何數字都能當有限體的大小：拿「四小時時鐘算術」$\\text{CLOCK}_4 = \\{0, 1, 2, 3\\}$（算完取除以 $4$ 的餘數）試算，你會發現沒有任何數乘以 $2$ 會得到 $1$（$2\\times 0=0, 2\\times 1=2, 2\\times 2=0, 2\\times 3=2$），所以不能除以 $2$，$\\text{CLOCK}_4$ 只是「環」而非體！代數定理證明，元素個數為 $q$ 的有限體 $\\mathbb{F}_q$ 存在，若且唯若 $q = p^n$ 是某個質數的次方（如 $\\mathbb{F}_2, \\mathbb{F}_3, \\mathbb{F}_4, \\mathbb{F}_5, \\mathbb{F}_7, \\mathbb{F}_8, \\mathbb{F}_9\\dots$）。',
          '1921 年 Emil Artin 發現，在係數取自有限體 $\\mathbb{F}_q$ 的多項式環 $\\mathbb{F}_q[T]$（與代數曲線 $C/\\mathbb{F}_q$）上，不可約多項式扮演的角色完全對應整數裡的質數，也能寫出長得一模一樣的 Zeta 函數與歐拉乘積：',
        ],
        displayEquation:
          'Z(C / \\mathbb{F}_q, T) := \\exp\\!\\left(\\sum_{m=1}^{\\infty} \\frac{\\#C(\\mathbb{F}_{q^m})}{m} T^m\\right) = \\frac{\\prod_{j=1}^{2g}(1 - \\alpha_j T)}{(1 - T)(1 - qT)}',
        theorem: {
          kind: 'theorem',
          label: '定理 8.1（Hasse 1933；Weil 1948；Deligne 1974）',
          title: '有限體代數曲線上的黎曼猜想',
          statement:
            '對有限體 $\\mathbb{F}_q$ 上虧格為 $g$ 的光滑射影曲線 $C$，其 Zeta 函數分子的倒數根 $\\alpha_j$（即 Frobenius 算子作用於上同調空間的特徵值）全部滿足精確模長限制：',
          equation:
            '|\\alpha_j| = \\sqrt{q} \\quad \\Longleftrightarrow \\quad \\text{令 } T = q^{-s},\\; \\text{所有零點皆滿足 } \\operatorname{Re}(s) = \\frac{1}{2}',
          why: {
            title: '為什麼有限體上早了八十年解開，整數環 $\\mathbb{Z}$ 卻一直卡關？',
            body: '在有限體曲線 $C/\\mathbb{F}_q$ 上，代數幾何直接提供了兩個整數域缺乏的工具：乘積曲面 $C \\times C$ 與 Frobenius 映射（$x \\mapsto x^q$）。André Weil 計算曲面 $C \\times C$ 上對角線與 Frobenius 圖形的交點數（Castelnuovo 正定不等式），直接把 $|\\alpha_j|$ 鎖死在 $\\sqrt{q}$。但在整數環 $\\mathbb{Z}$ 裡，我們既沒有標準的「$\\operatorname{Spec}\\mathbb{Z} \\times \\operatorname{Spec}\\mathbb{Z}$」幾何曲面，也找不到對應的 Frobenius 映射。',
          },
        },
      },
      {
        id: 'ch8-s2',
        heading: '8.2 另一條意外線索：Hermitian 矩陣與 1972 年隨機矩陣下午茶奇遇',
        englishSubtitle: 'Hilbert–Pólya Conjecture & Montgomery–Dyson–Odlyzko Law',
        paragraphs: [
          '在代數幾何之外，20 世紀還出現了一條震驚物理與數學界的線索。先看一個線性代數事實：一個普通的 $4\\times 4$ 實數矩陣，它的特徵值經常冒出複數；相反地，如果一個矩陣滿是複數，但關於主對角線呈現「共軛對稱」（稱為 Hermitian 矩陣，也就是量子力學裡對應可觀測能階的算子），它的所有特徵值卻保證 100% 全是實數！',
          '這引發了著名的 Hilbert–Pólya 猜想：如果把黎曼零點寫成 $\\frac{1}{2} + i\\gamma$，黎曼猜想其實就是說「所有 $\\gamma$ 都是實數」，它們會不會根本就是某個 Hermitian 算子的特徵值？',
          '1972 年，劍橋博士生 Hugh Montgomery 在普林斯頓高等研究院喝下午茶時，把自己推導出的黎曼零點相鄰間距分布公式 $1 - \\left(\\frac{\\sin\\pi u}{\\pi u}\\right)^2$ 拿給物理學家 Freeman Dyson 看。Dyson 一眼認出：這竟然跟物理學家用來模擬重原子核（如鈾核）能階的「高斯么正系綜（GUE）隨機 Hermitian 矩陣」特徵值對相關公式一模一樣！兩者都展現出明顯的「能階排斥效應（Repulsion）」：零點彼此躲開，極近間距與極大空檔都遠少於純隨機點。1987 年 Andrew Odlyzko 動用超級電腦算到第 $10^{12}$ 個零點附近，曲線與 GUE 預測貼合得驚人；1999 年 Katz 與 Sarnak 更在有限體 Zeta 函數上嚴格證明了這條統計規律！',
        ],
      },
      {
        id: 'ch8-s3',
        heading: '8.3 Stepanov 重數法與 2026 年 Alpöge 證明的核心架構',
        englishSubtitle: 'Stepanov Multiplicity & Chaining Theta Lifts (Nov 2026)',
        paragraphs: [
          '回到正面攻克古典黎曼猜想的主戰場。除了 Weil 與 Deligne 高度抽象的上同調路線外，Stepanov（1969）與 Bombieri（1973）曾用一個相對初等的思路重證有限體曲線上的韋伊猜想：在曲線函數體上構造一個非零「輔助多項式」，強迫它在有理點上具備極高的「零點重數（Multiplicity）」，再拿「零點總重數不超過多項式次數」硬生生擠出 $\\sqrt{q}$ 誤差界。',
          '2026 年 11 月 20 日，數學家暨 Anthropic 研究員 Levent Alpöge 宣布在內部大型語言模型協助探索並結合 Lean 4 完整形式化下，證明了古典黎曼猜想（RH）與 Dirichlet $L$-函數的廣義黎曼猜想（GRH）。其公開框架可拆解成三個緊密銜接的關鍵步驟：',
        ],
        derivation: [
          {
            stepNumber: 1,
            title: '把戰略錨定在 Stepanov 的「高重數對消」路線',
            explanation:
              'Alpöge 避開了試圖憑空定義「一元體 $\\mathbb{F}_1$」幾何曲面的困境，改為研究如何在整數與自守形式（Automorphic Forms）的解析空間裡，重建 Stepanov 在有限體上控制「零點重數 vs. 成長階上界」的機制。',
            equation:
              '\\text{有限體：}\\; \\sum_{P \\in C(\\mathbb{F}_q)} \\operatorname{ord}_P(\\Phi) \\le \\deg(\\Phi) \\quad \\rightsquigarrow \\quad \\text{整數域的解析重數控制}',
            why: '這個路線轉換繞開了 $\\operatorname{Spec}\\mathbb{Z}$ 缺乏標準幾何交點論的歷史障礙。',
          },
          {
            stepNumber: 2,
            title: '核心技術突破：串聯約 $\\sqrt{X}$ 層 Theta 提升（Theta Lifts）',
            explanation:
              '研究過程中引入了串聯大約 $\\sqrt{X}$ 步「Theta 提升（Theta Lifts）」的遞迴構造。Theta 提升與第五章的 Jacobi theta 函數 $\\vartheta(u)$ 同源，是在不同對稱群（正交群／辛群）之間傳遞自守表示的積分變換。透過將約 $\\sqrt{X}$ 層提升串聯起來，成功在整數域重建出模擬有限體重數論證所需的控制鏈條。',
            equation:
              '\\theta^{(1)} \\xrightarrow{\\;\\text{Theta Lift}\\;} \\theta^{(2)} \\xrightarrow{\\;\\cdots\\;} \\theta^{(\\approx \\sqrt{X})} \\quad \\Longrightarrow \\quad \\text{將所有零點壓回 } \\operatorname{Re}(\\rho) = \\frac{1}{2}',
            why: '這裡直接呼應第五章的結構：黎曼當年用單一層 Jacobi theta 函數推導出函數方程式的對稱性；2026 年的證明則將高維自守形式裡的 Theta 提升串聯約 $\\sqrt{X}$ 層，藉此在整數域重現高重數限制並把零點壓回臨界線。',
          },
          {
            stepNumber: 3,
            title: '從 1,730 萬行精簡到 30 萬行：通往研究所的進階地圖',
            explanation:
              '原始發表的 Lean 4 程式庫因包含大量機械展開的中間引理，總長達約 1,730 萬行（超過 17.5 萬個檔案）；隨後研究員 Luke Sernau 透過抽象重構，將整個形式化證明精簡至約 30 萬行。點擊下方互動路線圖，檢視從大學部複變分析通往代數幾何與自守形式的完整先備依賴：',
            equation:
              '\\text{原始庫 } (\\sim 1.73\\times 10^7 \\text{ 行}) \\xrightarrow{\\;\\text{精簡重構}\\;} \\text{精煉庫 } (\\sim 3\\times 10^5 \\text{ 行}) \\xrightarrow{\\;\\text{轉譯中}\\;} \\text{人類可讀專著}',
            why: '要真正看懂這類前沿數論構造，大學部打底之後最重要的兩大研究所支柱正是「代數幾何（曲線與上同調）」與「自守形式（模形式、Hecke 算子與 Theta 對應）」。',
          },
        ],
        interactiveId: 'dependency-roadmap',
      },
    ],
    checkpoints: [
      {
        id: 'ch8-cp1',
        difficulty: '概念檢核',
        prompt:
          '請仿照 $\\text{CLOCK}_4$ 的反例，檢查六小時時鐘 $\\text{CLOCK}_6 = \\{0, 1, 2, 3, 4, 5\\}$（乘法取除以 $6$ 的餘數）是不是一個「體（Field）」？並對比五小時時鐘 $\\text{CLOCK}_5$。',
        hint:
          '在 $\\text{CLOCK}_6$ 裡，找找看有沒有非零元素相乘等於 $0$（例如 $2 \\times 3$），以及 $2$ 有沒有乘法反元素。',
        solution:
          '在 $\\text{CLOCK}_6$ 裡，$2 \\times 3 = 6 \\equiv 0$，且把 $2$ 乘以 $0, 1, 2, 3, 4, 5$ 只會得到偶數 $0, 2, 4$，永遠得不到 $1$，無法除以 $2$（也不能除以 $3$ 或 $4$），所以 $\\text{CLOCK}_6$ 不是體。相反地，因為 $5$ 是質數，在 $\\text{CLOCK}_5$ 裡每個非零元素都有反元素（$1\\cdot 1=1,\\; 2\\cdot 3=6\\equiv 1,\\; 4\\cdot 4=16\\equiv 1$），故 $\\text{CLOCK}_5$ 正是有限體 $\\mathbb{F}_5$。',
      },
      {
        id: 'ch8-cp2',
        difficulty: '推導練習',
        prompt:
          '在有限體曲線 $C/\\mathbb{F}_q$ 上，為什麼條件 $|\\alpha_j| = \\sqrt{q}$ 在變數代換 $T = q^{-s}$ 後，恰好等價於「所有零點皆滿足 $\\operatorname{Re}(s) = \\frac{1}{2}$」？',
        hint:
          '解方程式 $1 - \\alpha_j q^{-s} = 0$，兩邊取複數模長並利用 $|q^s| = q^{\\operatorname{Re}(s)}$。',
        solution:
          '令分子因子為零：$1 - \\alpha_j q^{-s} = 0 \\iff \\alpha_j = q^s$。兩邊同取模長，由 $q > 0$ 得 $|\\alpha_j| = |q^s| = q^{\\operatorname{Re}(s)}$。因此 $|\\alpha_j| = \\sqrt{q} = q^{1/2}$ 完全等價於 $q^{\\operatorname{Re}(s)} = q^{1/2}$，即 $\\operatorname{Re}(s) = \\frac{1}{2}$。',
      },
    ],
  },

  {
    id: 'ch-9',
    number: 9,
    partId: 'part-3',
    title: '從手算 15 個零點到 Lean 4 形式化驗證',
    subtitle: '為什麼算完一千億個零點還不算證明？看懂 Lean 4 型別系統與 2026 年獨立核心驗證流程',
    estimatedMinutes: 16,
    prerequisites: ['基礎邏輯（「對所有 $\\forall$」、「若 $P$ 則 $Q$」）', '第 8 章的 2026 證明背景'],
    leadSummary:
      '從 1903 年 Gram 用紙筆算出前 15 個零點，到 2002 年電腦驗完前 1,000 億個零點，數值計算再怎麼厲害，都無法跨越「有限檢查」與「無窮成立」之間的鴻溝。本章先回顧這段攀登臨界線的驗證史，接著用視覺化 Lean 4 程式碼拆解「命題即型別」的底層運作，並說明 2026 年 11 月社群如何以多個獨立編譯核心完成零漏洞認證。',
    sections: [
      {
        id: 'ch9-s1',
        heading: '9.1 攀登臨界線一百年：為什麼驗完一千億個零點依然不等於證明？',
        englishSubtitle: 'A Century of Climbing the Critical Line (1903–2002)',
        paragraphs: [
          '在《Prime Obsession》第 16 章裡，Derbyshire 記錄了人類攀登臨界線的一百年苦戰：1903 年丹麥精算師 Jørgen Gram 用紙筆對數表算出前 $15$ 個零點全在 $\\operatorname{Re}(s)=1/2$ 上；1932 年 Carl Ludwig Siegel 翻查哥廷根檔案室塵封的黎曼遺稿，震驚發現黎曼早在 1859 年就暗中推導出極高效的計算公式（現稱 Riemann–Siegel 公式），還親手算出了前三個零點（第一個得 $14.1386\\dots$）；1937 年 Alan Turing 甚至因懷疑黎曼猜想為假而親手切割黃銅齒輪，試圖打造機械式「Zeta 函數機」抓出反例！',
          '靠著 Riemann–Siegel 公式與現代電腦，驗證範圍從 1956 年的 $25{,}000$ 個零點、1986 年的 $15$ 億個，一路推進到 2002 年超過 $1{,}000$ 億個（並且巧妙利用「計算矩形內總零點數 vs. 臨界線上零點數是否相等」來嚴格驗證區間無反例，無須算出每位小數）。然而數學裡有個冷酷教訓：還記得 Littlewood 在 1914 年證明 $\\operatorname{Li}(x) - \\pi(x)$ 終將翻正，但第一次翻轉竟然晚到 $10^{316}$ 附近才發生！同理，哪怕前 $1{,}000$ 億個零點都乖乖排在臨界線上，只要沒有覆蓋「所有無窮多個零點」的邏輯證明，反例依然可能潛伏在 $10^{1000}$ 的高空。',
        ],
      },
      {
        id: 'ch9-s2',
        heading: '9.2 Lean 4 怎麼把數學證明變成「可編譯檢查的程式」？',
        englishSubtitle: 'Curry–Howard Correspondence & Mathlib Specification',
        paragraphs: [
          '那麼當 2026 年一份涵蓋所有無窮個零點的正式證明終於出現、而且長達數十萬到上千萬行時，人類審稿人根本不可能靠肉眼逐頁核對，這時就輪到 Lean 4 登場。',
          'Lean 4 是一套建立在依賴型別論（Dependent Type Theory）上的互動定理證明器，運作核心是 Curry–Howard 對應：在 Lean 4 裡，每一個數學命題都是一個「型別（`Prop`）」，而一份合法證明就是「一個能通過型別檢查、回傳值剛好屬於該型別的程式物件」。不管外層用人工還是 AI 寫了多複雜的證明策略，最後都必須展開成最底層的基礎推理項，送進只有幾千行程式碼的極小驗證核心（Trusted Kernel）逐條核對。',
          '下方以貼近 Mathlib 標準寫法的 Lean 4 程式碼，逐行展示「黎曼猜想」如何被精確寫成無歧義的型別敘述，以及社群如何稽核公理：',
        ],
        codeBlock: {
          language: 'lean4',
          filename: 'RiemannHypothesisSpec.lean',
          caption: 'Lean 4 / Mathlib 風格的黎曼猜想型別定義、引理證明與公理核查示範',
          code: `import Mathlib.NumberTheory.LSeries.RiemannZeta

/-- Mathlib 標準定義：排除平凡零點 (-2, -4, ...) 與極點 s = 1 後，
    所有滿足 ζ(s) = 0 的複數 s 皆具有實部 1/2。 -/
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ),
    riemannZeta s = 0 →
    (¬ ∃ n : ℕ, s = -2 * (n + 1)) →
    s ≠ 1 →
    s.re = 1 / 2

/-- 範例引理：歐拉乘積直接保證 Re(s) > 1 區域內絕無零點 -/
theorem riemannZeta_ne_zero_of_one_lt_re {s : ℂ} (hs : 1 < s.re) :
    riemannZeta s ≠ 0 := by
  exact riemannZeta_ne_zero_of_one_le_re (le_of_lt hs)

/-- 公理稽核指令：要求編譯器列出整個證明依賴的所有基礎公理 -/
-- #print axioms alpoege_riemann_hypothesis
-- 合法輸出僅允許標準基礎公理：
-- [propext, Classical.choice, Quot.sound]
-- （若出現 sorryAx，代表證明有未補洞，驗證立刻失敗！）`,
          annotations: [
            {
              lineLabel: '第 5–10 行（def RiemannHypothesis : Prop）',
              explanation:
                '把整道猜想定義成一個型別為 `Prop` 的命題：`∀ (s : ℂ)` 表示「對所有複數 $s$」，三個箭頭 `→` 依序列出前提（$\\zeta(s)=0$、$s$ 不是負偶數平凡零點、$s \\neq 1$），最終推導出結論 `s.re = 1 / 2`。',
            },
            {
              lineLabel: '第 13–15 行（theorem ... := by）',
              explanation:
                '冒號右邊是待證命題型別，`:= by` 後方是構造證明的策略。只要核心型別檢查器通過，就代表從前提走到結論之間不存在任何未證跳躍。',
            },
            {
              lineLabel: '第 18–21 行（#print axioms）',
              explanation:
                '這個指令用來執行公理稽核：它會遞迴掃描整個專案依賴樹，確認整套證明只依賴標準數學公理（外延性 `propext`、選擇公理 `Classical.choice`、商型別 `Quot.sound`），且絕對沒有夾帶任何佔位符 `sorryAx` 或自訂假公理。',
            },
          ],
        },
      },
      {
        id: 'ch9-s3',
        heading: '9.3 形式化驗證 vs. 傳統人類同儕審查：2026 年 11 月驗證事件的分工啟示',
        englishSubtitle: 'Formal Verification vs. Traditional Human Peer Review',
        paragraphs: [
          '2026 年 11 月 20 日 Alpöge 釋出 1,730 萬行 Lean 4 專案後，隔天（11 月 21 日）Lean FRO 與 Mathlib 團隊即發布聯合認證報告，完成了三層嚴格稽核：第一，核對主定理敘述與 Mathlib 早已由社群審查定案的 `RiemannHypothesis` 定義完全一致；第二，確認完整編譯零錯誤且 `#print axioms` 只含標準公理；第三，將匯出的基礎證明項交由多個不同語言重寫的獨立第三方驗證核心（如 `con-leche`、`con-ron`）交叉重驗，排除官方單一編譯器存在 Bug 的可能。',
          '這場事件清楚劃出了「形式化驗證」與「傳統同儕審查」的不同任務。在確認「邏輯零漏洞（Correctness）」上，人類審稿人閱讀上百頁複雜解析估計常需耗時數年且容易遺漏邊界條件，而獨立核心在數小時內就能以 100% 的機械確定性確保每一步推理皆無懈可擊。',
          '不過，在提供「概念理解與知識傳承（Understanding）」上，編譯器無法取代人類數學家。即便驗證核心亮起綠燈，人類仍需要將 1,730 萬行精簡到 30 萬行、再進一步拆解成可供大學部與研究生讀懂的概念架構，才能把這套串聯 Theta 提升的新工具拿去解決下一個未解難題。',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch9-cp1',
        difficulty: '概念檢核',
        prompt:
          '在 Lean 4 裡，如果某份檔案成功通過編譯沒有任何紅字錯誤，為什麼我們還必須做「敘述稽核（檢查 `def RiemannHypothesis`）」與「公理稽核（執行 `#print axioms`）」？',
        hint:
          '想想看：如果有人把 `riemannZeta` 錯寫成恆等於 $1$ 的常數函數，或者在某個輔助引理裡偷偷寫了一行 `sorry`，編譯器各會發生什麼事？',
        solution:
          '第一，編譯器只檢查「證明是否符合你寫的定義」，不管你的定義是不是數學界公認的黎曼猜想。若有人把 `riemannZeta` 錯定義成恆等於 $1$，前提 `riemannZeta s = 0` 永不成立，命題就會空洞地輕鬆得證；因此必須核對定義與 Mathlib 既有標準完全一致。第二，在 Lean 4 裡寫 `sorry` 仍可通過編譯（只會發警告並引入佔位公理 `sorryAx`），所以必須用 `#print axioms` 確認整個依賴樹完全乾淨、只使用標準基礎公理。',
      },
      {
        id: 'ch9-cp2',
        difficulty: '進階思考',
        prompt:
          '回顧全書九章的完整路徑：從第一章的「小於 20 有幾個質數」一路讀到 2026 年的 Lean 4 形式化驗證，請用自己的話串起四個關鍵橋樑：歐拉乘積、函數方程式、顯式公式，以及 Theta 提升。',
        hint:
          '依序回答這四樣工具各自把「左邊的物件」轉換成「右邊的什麼資訊」？',
        solution:
          '第一，歐拉乘積把離散的「質數」編碼進解析函數 $\\zeta(s)$；第二，透過 Gamma 函數與 Jacobi theta 函數推出的函數方程式 $\\xi(s) = \\xi(1-s)$，把 $\\zeta(s)$ 延拓到全複平面並標定出對稱軸 $\\operatorname{Re}(s)=1/2$ 與平凡零點；第三，黎曼顯式公式反過來把每個非平凡零點 $\\rho = \\beta + i\\gamma$ 翻譯成振幅 $x^\\beta$、頻率 $\\gamma$ 的質數修正波，使「所有零點在 $\\beta=1/2$」等價於「誤差鎖在 $\\sqrt{x}$ 量級」；第四，2026 年的證明透過在自守形式中串聯約 $\\sqrt{X}$ 層 Theta 提升，把有限體上的高重數論證帶回整數域並交由 Lean 4 核心完成零漏洞驗證。',
      },
    ],
  },
];
