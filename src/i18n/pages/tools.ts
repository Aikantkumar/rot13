import type { Lang } from '../ui';

export interface ToolDeepDive {
  heading: string;
  paragraphs: string[];
  faq?: Array<{ q: string; a: string }>;
}

export const TOOL_DEEP_DIVES: Record<string, Record<Lang, ToolDeepDive>> = {
  rot13: {
    en: {
      heading: 'What Is ROT 13? A Free Online ROT13 Translator for Encoding & Decoding',
      paragraphs: [
        'ROT 13 (rotate by 13 places) replaces each Latin letter with the letter 13 positions after it in the alphabet. Because the English alphabet has 26 letters, applying ROT13 twice returns the original text — making one tool serve as both a rot13 encoder and rot13 decoder.',
        'All rot13 encoding and decoding runs 100% client-side in your browser. Use it for spoilers, puzzles, geocaching, and learning classical substitution ciphers, or switch to ROT5 (digits), ROT18 (letters + digits), and ROT47 (printable ASCII).',
      ],
      faq: [
        { q: 'Why is ROT13 its own inverse?', a: 'Because 13 + 13 = 26, which wraps all the way around the 26-letter Latin alphabet.' },
        { q: 'Does ROT13 change numbers or punctuation?', a: 'Standard ROT13 only rotates A–Z and a–z; digits, spaces, and punctuation stay unchanged.' },
      ],
    },
    es: {
      heading: '¿Qué es ROT 13? Traductor ROT13 Online para Cifrar y Descifrar',
      paragraphs: [
        'ROT 13 (rotar 13 posiciones) sustituye cada letra latina por la letra 13 posiciones más adelante en el alfabeto. Al tener 26 letras, aplicar ROT13 dos veces devuelve el texto original.',
        'Todo el cifrado y descifrado ROT13 se ejecuta 100% en tu navegador, ideal para ocultar spoilers, acertijos y practicar criptografía clásica, junto con ROT5, ROT18 y ROT47.',
      ],
      faq: [
        { q: '¿Por qué ROT13 es su propio inverso?', a: 'Porque 13 + 13 = 26, dando una vuelta completa al alfabeto latino.' },
        { q: '¿ROT13 modifica números o signos?', a: 'El ROT13 estándar solo rota las letras A–Z; números, espacios y puntuación se mantienen igual.' },
      ],
    },
    ja: {
      heading: 'ROT 13 とは？オンライン ROT13 エンコーダー・デコーダー',
      paragraphs: [
        'ROT 13（13文字回転）は各ラテン文字をアルファベット上で13文字後ろの文字に置き換える暗号です。英字は26文字のため、2回適用すると元の文章に戻ります。',
        'すべての変換はブラウザ内で完結するため安全です。ネタバレ隠しや謎解きに加え、ROT5・ROT18・ROT47にも対応しています。',
      ],
      faq: [
        { q: 'なぜ ROT13 は暗号化と復号が同じなのですか？', a: '13 + 13 = 26 となり、26文字のアルファベットを一周して元に戻るためです。' },
        { q: '数字や記号も変換されますか？', a: '標準のROT13は英字 A–Z のみを変換し、数字や記号はそのまま保持されます。' },
      ],
    },
    zh: {
      heading: '什么是 ROT 13？免费在线 ROT13 加密与解密转换器',
      paragraphs: [
        'ROT 13（旋转 13 位）将每个拉丁字母替换为字母表中其后第 13 个字母。由于英文字母表有 26 个字母，连续应用两次 ROT13 即可还原原文。',
        '所有 ROT13 加密与解密均在浏览器本地完成，适用于隐藏剧透、谜题解答与教学演示，同时支持 ROT5、ROT18 与 ROT47。',
      ],
      faq: [
        { q: '为什么 ROT13 加密和解密是同一个操作？', a: '因为 13 + 13 = 26，恰好绕 26 个拉丁字母一周回到原点。' },
        { q: 'ROT13 会改变数字或标点吗？', a: '标准 ROT13 仅旋转 A–Z 字母，数字、空格和标点符号保持不变。' },
      ],
    },
    fr: {
      heading: 'Qu’est-ce que ROT 13 ? Traducteur ROT13 en Ligne',
      paragraphs: [
        'ROT 13 remplace chaque lettre latine par la lettre située 13 places plus loin. L’alphabet comptant 26 lettres, appliquer ROT13 deux fois restitue le texte d’origine.',
        'Tout le traitement s’effectue dans votre navigateur. Idéal pour masquer des spoilers ou résoudre des énigmes, avec prise en charge de ROT5, ROT18 et ROT47.',
      ],
      faq: [
        { q: 'Pourquoi ROT13 est-il réversible par lui-même ?', a: 'Parce que 13 + 13 = 26, soit un tour complet de l’alphabet latin.' },
        { q: 'ROT13 modifie-t-il les chiffres ?', a: 'Non, le ROT13 standard ne transforme que les lettres A–Z.' },
      ],
    },
    de: {
      heading: 'Was ist ROT 13? Kostenloser Online ROT13 Übersetzer',
      paragraphs: [
        'ROT 13 ersetzt jeden lateinischen Buchstaben durch den um 13 Stellen versetzten Buchstaben. Da das Alphabet 26 Buchstaben hat, hebt zweimaliges Anwenden die Rotation auf.',
        'Alle Operationen laufen zu 100% lokal im Browser – ideal für Spoiler, Rätsel und zum Ausprobieren von ROT5, ROT18 und ROT47.',
      ],
      faq: [
        { q: 'Warum ist ROT13 selbstinvers?', a: 'Weil 13 + 13 = 26 ergibt und man damit wieder beim Ausgangsbuchstaben landet.' },
        { q: 'Werden Ziffern oder Satzzeichen verändert?', a: 'Standard-ROT13 rotiert nur A–Z; Ziffern und Satzzeichen bleiben unverändert.' },
      ],
    },
    pt: {
      heading: 'O que é ROT 13? Tradutor ROT13 Online Grátis',
      paragraphs: [
        'ROT 13 substitui cada letra latina pela letra 13 posições à frente no alfabeto. Como o alfabeto tem 26 letras, aplicar ROT13 duas vezes retorna o texto original.',
        'Todo o processo roda 100% no seu navegador, ideal para spoilers, enigmas e ensino, com suporte a ROT5, ROT18 e ROT47.',
      ],
      faq: [
        { q: 'Por que ROT13 é seu próprio inverso?', a: 'Porque 13 + 13 = 26, completando uma volta inteira no alfabeto.' },
        { q: 'ROT13 altera números ou pontuação?', a: 'O ROT13 padrão gira apenas letras A–Z, mantendo números e pontuação intactos.' },
      ],
    },
    ko: {
      heading: 'ROT 13이란? 무료 온라인 ROT13 인코더 & 디코더',
      paragraphs: [
        'ROT 13은 각 라틴 문자를 알파벳 13자리 뒤의 문자로 바꿉니다. 영어 알파벳은 26자이므로 두 번 적용하면 원래 텍스트로 돌아옵니다.',
        '모든 변환은 브라우저에서 로컬로 실행되며 스포일러 가리기, 퍼즐 풀기, ROT5/ROT18/ROT47 실험에 적합합니다.',
      ],
      faq: [
        { q: '왜 ROT13은 암호화와 복호화가 같나요?', a: '13 + 13 = 26으로 알파벳 한 바퀴를 돌아 원래 위치로 돌아오기 때문입니다.' },
        { q: '숫자나 문장 부호도 바뀌나요?', a: '표준 ROT13은 A–Z 영문자만 회전하며 숫자와 기호는 유지됩니다.' },
      ],
    },
    it: {
      heading: 'Cos’è ROT 13? Traduttore ROT13 Online Gratis',
      paragraphs: [
        'ROT 13 sostituisce ogni lettera latina con quella 13 posizioni più avanti nell’alfabeto. Avendo 26 lettere, applicare ROT13 due volte restituisce il testo originale.',
        'Tutto avviene al 100% nel browser, ideale per spoiler, enigmi e didattica, con supporto anche a ROT5, ROT18 e ROT47.',
      ],
      faq: [
        { q: 'Perché ROT13 è l’inverso di sé stesso?', a: 'Perché 13 + 13 = 26, completando il giro dell’alfabeto latino.' },
        { q: 'ROT13 modifica numeri o punteggiatura?', a: 'Il ROT13 standard ruota solo le lettere A–Z; numeri e punteggiatura restano invariati.' },
      ],
    },
  },
  'enigma-machine': {
    en: {
      heading: 'Enigma Machine Simulator (I, M3, M4) — How Rotor Encryption Works',
      paragraphs: [
        'Simulate authentic Wehrmacht Enigma I, Kriegsmarine M3, and 4-rotor M4 cipher machines in your browser. Configure rotors, ring settings, initial positions, reflector, and plugboard pairs.',
        'Because the Enigma reflector routes current back through the rotors along a symmetric path, encrypting and decrypting use the exact same machine settings.',
      ],
    },
    es: {
      heading: 'Simulador Máquina Enigma (I, M3, M4) — Cómo funciona el cifrado de rotores',
      paragraphs: [
        'Simula las máquinas Enigma I, M3 y M4 en tu navegador configurando rotores, anillos, posiciones iniciales, reflector y pares de clavijero.',
        'Gracias al reflector, cifrar y descifrar utilizan exactamente la misma configuración inicial.',
      ],
    },
    ja: {
      heading: 'エニグマ暗号機シミュレーター (I, M3, M4) — ローター暗号の仕組み',
      paragraphs: [
        'ブラウザ上で Enigma I・M3・M4 を忠実に再現。ローター種類、リング設定、開始位置、リフレクター、プラグボードを自由に設定できます。',
        'リフレクターの対称性により、暗号化と復号はまったく同じ初期設定で行えます。',
      ],
    },
    zh: {
      heading: '恩尼格玛密码机模拟器 (I, M3, M4) — 转子加密原理',
      paragraphs: [
        '在浏览器中真实模拟 Enigma I、M3 与四转子 M4 密码机，支持自由配置转子、环设置、初始位置、反射器与接线板配对。',
        '由于反射器形成对称回路，加密与解密使用完全相同的机器初始设置。',
      ],
    },
    fr: {
      heading: 'Simulateur Machine Enigma (I, M3, M4) — Fonctionnement des rotors',
      paragraphs: [
        'Simulez les machines Enigma I, M3 et M4 dans votre navigateur en configurant rotors, bagues, positions initiales, réflecteur et tableau de connexions.',
        'Grâce au réflecteur, chiffrement et déchiffrement utilisent exactement les mêmes réglages.',
      ],
    },
    de: {
      heading: 'Enigma-Maschine Simulator (I, M3, M4) — Funktionsweise der Walzen',
      paragraphs: [
        'Simulieren Sie Enigma I, M3 und M4 direkt im Browser mit konfigurierbaren Walzen, Ringstellungen, Startpositionen, Umkehrwalze und Steckerbrett.',
        'Durch die Umkehrwalze sind Ver- und Entschlüsselung bei identischer Grundstellung symmetrisch.',
      ],
    },
    pt: {
      heading: 'Simulador Máquina Enigma (I, M3, M4) — Como funciona a cifra de rotores',
      paragraphs: [
        'Simule as máquinas Enigma I, M3 e M4 no navegador configurando rotores, anéis, posições iniciais, refletor e painel de conexões.',
        'Graças ao refletor, cifrar e decifrar usam exatamente as mesmas configurações iniciais.',
      ],
    },
    ko: {
      heading: '에니그마 기계 시뮬레이터 (I, M3, M4) — 로터 암호 작동 원리',
      paragraphs: [
        '브라우저에서 Enigma I, M3, M4를 정밀하게 시뮬레이션하세요. 로터, 링 설정, 시작 위치, 반사판, 플러그보드를 자유롭게 구성할 수 있습니다.',
        '반사판의 대칭 구조 덕분에 암호화와 복호화에 동일한 초기 설정을 사용합니다.',
      ],
    },
    it: {
      heading: 'Simulatore Macchina Enigma (I, M3, M4) — Come funziona la cifratura a rotori',
      paragraphs: [
        'Simula le macchine Enigma I, M3 e M4 nel browser configurando rotori, anelli, posizioni iniziali, riflettore e pannello a prese.',
        'Grazie al riflettore, cifratura e decifratura utilizzano esattamente le stesse impostazioni.',
      ],
    },
  },
  'affine-cipher': {
    en: {
      heading: 'Affine Cipher Formula E(x) = (ax + b) mod 26 & Modular Inverse',
      paragraphs: [
        'The Affine cipher maps each letter x ∈ [0, 25] using E(x) = (a·x + b) mod 26. The multiplier a must be coprime with 26 (gcd(a, 26) = 1), giving 12 valid multipliers.',
        'Decryption computes D(y) = a⁻¹·(y − b) mod 26 automatically using the modular multiplicative inverse of a.',
      ],
    },
    es: {
      heading: 'Fórmula del Cifrado Afín E(x) = (ax + b) mod 26 e Inverso Modular',
      paragraphs: [
        'El cifrado Afín transforma cada letra x ∈ [0, 25] con E(x) = (a·x + b) mod 26, donde a debe ser coprimo con 26.',
        'El descifrado aplica automáticamente D(y) = a⁻¹·(y − b) mod 26 usando el inverso modular de a.',
      ],
    },
    ja: {
      heading: 'アフィン暗号の公式 E(x) = (ax + b) mod 26 とモジュラ逆数',
      paragraphs: [
        'アフィン暗号は各文字 x ∈ [0, 25] を E(x) = (a·x + b) mod 26 で変換します。乗数 a は 26 と互いに素である必要があります。',
        '復号では a のモジュラ逆数 a⁻¹ を用いて D(y) = a⁻¹·(y − b) mod 26 を自動計算します。',
      ],
    },
    zh: {
      heading: '仿射密码公式 E(x) = (ax + b) mod 26 与模逆元',
      paragraphs: [
        '仿射密码通过 E(x) = (a·x + b) mod 26 映射每个字母 x ∈ [0, 25]，其中乘数 a 必须与 26 互质。',
        '解密时自动计算 a 的模逆元 a⁻¹ 并应用 D(y) = a⁻¹·(y − b) mod 26。',
      ],
    },
    fr: {
      heading: 'Formule du Chiffre Affine E(x) = (ax + b) mod 26 & Inverse Modulaire',
      paragraphs: [
        'Le chiffre Affine transforme chaque lettre x ∈ [0, 25] via E(x) = (a·x + b) mod 26, où a doit être premier avec 26.',
        'Le déchiffrement calcule automatiquement D(y) = a⁻¹·(y − b) mod 26.',
      ],
    },
    de: {
      heading: 'Affine Chiffre Formel E(x) = (ax + b) mod 26 & Modulares Inverses',
      paragraphs: [
        'Die Affine Chiffre bildet jeden Buchstaben x ∈ [0, 25] über E(x) = (a·x + b) mod 26 ab, wobei a teilerfremd zu 26 sein muss.',
        'Die Entschlüsselung berechnet automatisch D(y) = a⁻¹·(y − b) mod 26.',
      ],
    },
    pt: {
      heading: 'Fórmula da Cifra Afim E(x) = (ax + b) mod 26 e Inverso Modular',
      paragraphs: [
        'A Cifra Afim mapeia cada letra x ∈ [0, 25] usando E(x) = (a·x + b) mod 26, onde a deve ser coprimo de 26.',
        'A decifração calcula automaticamente D(y) = a⁻¹·(y − b) mod 26.',
      ],
    },
    ko: {
      heading: '아핀 암호 공식 E(x) = (ax + b) mod 26 및 모듈러 역원',
      paragraphs: [
        '아핀 암호는 각 문자 x ∈ [0, 25]를 E(x) = (a·x + b) mod 26으로 변환하며, 승수 a는 26과 서로소여야 합니다.',
        '복호화는 a의 모듈러 역원 a⁻¹을 자동으로 계산하여 D(y) = a⁻¹·(y − b) mod 26을 적용합니다.',
      ],
    },
    it: {
      heading: 'Formula del Cifrario Affine E(x) = (ax + b) mod 26 e Inverso Modulare',
      paragraphs: [
        'Il cifrario Affine trasforma ogni lettera x ∈ [0, 25] tramite E(x) = (a·x + b) mod 26, con a coprimo con 26.',
        'La decifratura calcola automaticamente D(y) = a⁻¹·(y − b) mod 26.',
      ],
    },
  },
  'bifid-cipher': {
    en: {
      heading: 'Bifid Cipher & 5×5 Polybius Square Fractionation',
      paragraphs: [
        'Invented by Félix Delastelle around 1901, the Bifid cipher converts each letter into its (row, column) coordinates in a 5×5 Polybius square, groups them by Period, and interleaves rows and columns.',
        'This fractionation diffuses single-letter frequencies across the ciphertext, making it stronger than simple monoalphabetic substitution.',
      ],
    },
    es: {
      heading: 'Cifrado Bífido y Fraccionamiento en Cuadrado de Polibio 5×5',
      paragraphs: [
        'Inventado por Félix Delastelle hacia 1901, el cifrado Bífido convierte cada letra en coordenadas (fila, columna) de un cuadrado de Polibio 5×5 e intercala filas y columnas según el período.',
      ],
    },
    ja: {
      heading: 'ビフィド暗号と 5×5 ポリュビオス方陣の分割処理',
      paragraphs: [
        '1901年頃にフェリックス・ドラステルが考案したビフィド暗号は、各文字を5×5ポリュビオス方陣の座標に変換し、周期ごとに行と列を分割・再結合します。',
      ],
    },
    zh: {
      heading: 'Bifid 双密码与 5×5 波利比奥斯方阵分数化',
      paragraphs: [
        '由费利克斯·德拉斯特尔于 1901 年发明，Bifid 密码将字母转为 5×5 波利比奥斯方阵坐标并按周期分离重组行与列，从而打散单字母频率。',
      ],
    },
    fr: {
      heading: 'Chiffre Bifide & Fractionnement sur Carré de Polybe 5×5',
      paragraphs: [
        'Inventé par Félix Delastelle vers 1901, le chiffre Bifide convertit chaque lettre en coordonnées (ligne, colonne) puis entrelace lignes et colonnes par période.',
      ],
    },
    de: {
      heading: 'Bifid-Chiffre & Fraktionierung im 5×5-Polybios-Quadrat',
      paragraphs: [
        'Um 1901 von Félix Delastelle erfunden: Die Bifid-Chiffre wandelt Buchstaben in 5×5-Polybios-Koordinaten um und kombiniert Zeilen und Spalten je Periode neu.',
      ],
    },
    pt: {
      heading: 'Cifra Bífida e Fracionamento no Quadrado de Políbio 5×5',
      paragraphs: [
        'Inventada por Félix Delastelle por volta de 1901, a Cifra Bífida converte letras em coordenadas 5×5 e intercala linhas e colunas conforme o período.',
      ],
    },
    ko: {
      heading: '비피드 암호와 5×5 폴리비우스 사각형 분획화',
      paragraphs: [
        '1901년경 펠릭스 델라스텔이 발명한 비피드 암호는 각 문자를 5×5 폴리비우스 좌표로 변환한 뒤 주기별로 행과 열을 분리·재결합합니다.',
      ],
    },
    it: {
      heading: 'Cifrario Bifido e Frazionamento su Quadrato di Polibio 5×5',
      paragraphs: [
        'Inventato da Félix Delastelle intorno al 1901, il cifrario Bifido converte le lettere in coordinate 5×5 e intercala righe e colonne per periodo.',
      ],
    },
  },
  'bacon-cipher': {
    en: {
      heading: "Bacon's Biliteral Cipher (5-Bit Steganography)",
      paragraphs: [
        'Devised by Sir Francis Bacon in 1605, Bacon’s cipher encodes each letter into a 5-symbol binary pattern using two distinct symbols (A/B or 0/1).',
        'Choose between the classic 24-letter alphabet (I=J, U=V) and the modern 26-letter alphabet.',
      ],
    },
    es: {
      heading: 'Cifrado Biliteral de Bacon (Esteganografía de 5 bits)',
      paragraphs: [
        'Ideado por Sir Francis Bacon en 1605, codifica cada letra en un patrón binario de 5 símbolos (A/B o 0/1), con variantes de 24 y 26 letras.',
      ],
    },
    ja: {
      heading: 'ベーコンの二文字暗号（5ビット・ステガノグラフィー）',
      paragraphs: [
        '1605年にフランシス・ベーコンが考案した暗号で、2種類の記号（A/B または 0/1）の5文字パターンで各文字を表現します。24文字版と26文字版に対応。',
      ],
    },
    zh: {
      heading: '培根双字母密码（5 位二进制隐写术）',
      paragraphs: [
        '1605 年由弗朗西斯·培根设计，使用两种符号（A/B 或 0/1）的 5 位二进制组合表示每个字母，支持 24 字母与 26 字母两种变体。',
      ],
    },
    fr: {
      heading: 'Chiffre Bilitère de Bacon (Stéganographie 5 bits)',
      paragraphs: [
        'Conçu par Sir Francis Bacon en 1605, il encode chaque lettre sur 5 symboles (A/B ou 0/1) avec variantes à 24 et 26 lettres.',
      ],
    },
    de: {
      heading: 'Bacons Biliteral-Chiffre (5-Bit-Steganographie)',
      paragraphs: [
        '1605 von Sir Francis Bacon entwickelt: Kodiert jeden Buchstaben als 5-Bit-Muster aus zwei Symbolen (A/B oder 0/1), wahlweise mit 24 oder 26 Buchstaben.',
      ],
    },
    pt: {
      heading: 'Cifra Biliteral de Bacon (Esteganografia de 5 bits)',
      paragraphs: [
        'Criada por Sir Francis Bacon em 1605, codifica cada letra em um padrão binário de 5 símbolos (A/B ou 0/1), com variantes de 24 e 26 letras.',
      ],
    },
    ko: {
      heading: '베이컨의 이진 문자 암호 (5비트 스테가노그래피)',
      paragraphs: [
        '1605년 프랜시스 베이컨이 고안한 암호로 두 기호(A/B 또는 0/1)의 5자리 조합으로 각 문자를 표현하며 24자/26자 버전을 지원합니다.',
      ],
    },
    it: {
      heading: 'Cifrario Biliterale di Bacone (Steganografia a 5 bit)',
      paragraphs: [
        'Ideato da Sir Francis Bacon nel 1605, codifica ogni lettera in un pattern binario a 5 simboli (A/B o 0/1), con varianti a 24 e 26 lettere.',
      ],
    },
  },
  rc4: {
    en: {
      heading: 'RC4 Stream Cipher (KSA, PRGA & RC4-dropN)',
      paragraphs: [
        'RC4 initializes a 256-byte state array via the Key-Scheduling Algorithm (KSA) and generates a keystream via the Pseudo-Random Generation Algorithm (PRGA), XORed with plaintext bytes.',
        'Our tool supports Text, Hex, and Base64 keys, configurable RC4-dropN keystream discard, and Hex/Base64 output.',
      ],
    },
    es: {
      heading: 'Cifrado de Flujo RC4 (KSA, PRGA y RC4-dropN)',
      paragraphs: [
        'RC4 inicializa un estado de 256 bytes mediante KSA y genera un flujo de clave mediante PRGA que se combina con XOR.',
        'Soporta claves en Texto, Hex y Base64, descarte RC4-dropN y salida en Hex o Base64.',
      ],
    },
    ja: {
      heading: 'RC4 ストリーム暗号（KSA・PRGA・RC4-dropN）',
      paragraphs: [
        'RC4はKSAで256バイトの状態配列を初期化し、PRGAで生成した鍵ストリームと平文バイトをXOR演算します。',
        'Text/Hex/Base64形式の鍵、RC4-dropN、Hex/Base64出力に対応しています。',
      ],
    },
    zh: {
      heading: 'RC4 流密码（KSA、PRGA 与 RC4-dropN）',
      paragraphs: [
        'RC4 通过密钥调度算法（KSA）初始化 256 字节状态数组，再由伪随机生成算法（PRGA）输出密钥流并与明文字节异或。',
        '支持文本、Hex 与 Base64 密钥、RC4-dropN 丢弃初始字节以及 Hex/Base64 输出。',
      ],
    },
    fr: {
      heading: 'Chiffrement par Flot RC4 (KSA, PRGA & RC4-dropN)',
      paragraphs: [
        'RC4 initialise une permutation de 256 octets via KSA et génère une suite chiffrante via PRGA combinée par XOR.',
        'Prend en charge les clés Texte, Hex et Base64 ainsi que RC4-dropN.',
      ],
    },
    de: {
      heading: 'RC4-Stromchiffre (KSA, PRGA & RC4-dropN)',
      paragraphs: [
        'RC4 initialisiert über den KSA ein 256-Byte-Array und erzeugt per PRGA einen Schlüsselstrom zur XOR-Verknüpfung.',
        'Unterstützt Text-, Hex- und Base64-Schlüssel sowie RC4-dropN.',
      ],
    },
    pt: {
      heading: 'Cifra de Fluxo RC4 (KSA, PRGA e RC4-dropN)',
      paragraphs: [
        'O RC4 inicializa um estado de 256 bytes via KSA e gera um fluxo de chave via PRGA combinado por XOR.',
        'Suporta chaves em Texto, Hex e Base64, descarte RC4-dropN e saída Hex/Base64.',
      ],
    },
    ko: {
      heading: 'RC4 스트림 암호 (KSA, PRGA & RC4-dropN)',
      paragraphs: [
        'RC4는 KSA로 256바이트 상태 배열을 초기화하고 PRGA로 키 스트림을 생성해 평문 바이트와 XOR 연산합니다.',
        '텍스트, Hex, Base64 키 및 RC4-dropN 옵션을 지원합니다.',
      ],
    },
    it: {
      heading: 'Cifrario a Flusso RC4 (KSA, PRGA & RC4-dropN)',
      paragraphs: [
        'RC4 inizializza uno stato di 256 byte tramite KSA e genera un flusso di chiave tramite PRGA combinato con XOR.',
        'Supporta chiavi Testo, Hex e Base64, RC4-dropN e output Hex/Base64.',
      ],
    },
  },
};
