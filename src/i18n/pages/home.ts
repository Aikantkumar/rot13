import type { Lang } from '../ui';

export interface HomePageContent {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  heroTitle: string;
  heroSubtitle: string;
  gridTitle: string;
  seoBannerTitle: string;
  intro: string;
  whatIsTitle: string;
  whatIsBody: string;
  historyTitle: string;
  historyBody: string;
  clientSideTitle: string;
  clientSideBody: string;
  supportedTitle: string;
  supportedIntro: string;
  cards: Array<{ title: string; bg: string; body: string }>;
  howItWorksTitle: string;
  howItWorksBody: string;
  howToTitle: string;
  howToSteps: string[];
  tableTitle: string;
  tableHeaders: [string, string, string, string];
  tableRows: Array<[string, string, string, string]>;
  useCasesTitle: string;
  useCases: string[];
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  getStartedTitle: string;
  getStartedBody: string;
}

export const HOME_CONTENT: Record<Lang, HomePageContent> = {
  en: {
    metaTitle: 'ROT 13 — Modular Cipher & Encoding Pipeline | rot-13.com',
    metaDescription:
      'Free client-side modular cipher pipeline for ROT13, Enigma Machine, Affine Cipher, Bifid Cipher, Bacon\'s Cipher, and RC4. Real-time bidirectional propagation.',
    metaKeywords:
      'rot, rot 13, rot 13 encode, rot 13 decode, rot13 encoder, rot13 decoder, caesar cipher encode decode, enigma machine encode decode, affine cipher encode decode, bifid cipher encode decode, bacon cipher encode decode, rc4 stream cipher, online cipher tool',
    heroTitle: 'ROT 13 & Modular Cipher Pipeline',
    heroSubtitle:
      'Chain classical and stream ciphers left-to-right with instant bidirectional propagation. Edit either Input or Output.',
    gridTitle: 'Cipher & Encoding Tools',
    seoBannerTitle: 'About ROT 13 — Free Online Cipher Encoding & Decoding',
    intro:
      'ROT 13 (rotate by 13 places) is one of the most widely recognized letter-substitution ciphers on the internet. Our free online rot 13 encode decode tool lets you encode and decode text instantly, entirely in your browser. Whether you need a quick rot13 encoder for hiding movie spoilers, a rot13 decoder for puzzle solutions and geocaching clues, or a modular cipher encoding and decoding pipeline for chaining classical algorithms together, rot-13.com delivers real-time bidirectional results without transmitting your data to any server. Unlike traditional single-box text converters, every node in our workspace updates both forward and backward as you type, allowing you to experiment with multi-stage cipher chains, inspect raw bytes in Hex, Base64, Binary, or Decimal, and share exact configurations via URL hash.',
    whatIsTitle: 'What Is ROT 13 Encoding?',
    whatIsBody:
      'ROT13 replaces each Latin letter with the letter 13 positions after it in the alphabet. Because the English alphabet contains exactly 26 letters, rotating by 13 is its own mathematical inverse: applying rot 13 encode twice returns the original plaintext, which is why the exact same routine handles both rot13 encode and rot13 decode operations. Uppercase letters map to uppercase letters, lowercase letters map to lowercase letters, and digits, spaces, punctuation, and Unicode characters remain untouched. This predictable, reversible behavior makes ROT13 a staple for casual text obfuscation, forum etiquette, and introductory computer science lessons. In addition to classic ROT13, our tool supports the broader rotate family — ROT5 for rotating digits 0–9 by five places, ROT18 for combining ROT13 on letters with ROT5 on digits, and ROT47 for rotating all 94 printable ASCII characters between codes 33 and 126.',
    historyTitle: 'A Brief History of the Rot Cipher',
    historyBody:
      'The rot family traces its lineage directly back to the Caesar cipher, employed by Julius Caesar in the first century BCE to obscure military dispatches by shifting each letter a fixed number of positions along the alphabet. While the Caesar cipher allowed any shift between 1 and 25, ROT13 became culturally prominent in the early 1980s on Usenet newsgroups—most notably net.jokes, rec.puzzles, and rec.arts.movies. Community moderators adopted ROT13 as a polite veil so readers would not accidentally see punchlines, trivia answers, or plot twists before choosing to decode them. Newsreader software soon shipped with a built-in ROT13 button, turning a trivial arithmetic shift into one of the first universal conventions of internet culture. Even decades later, ROT13 remains widely used in geocaching, capture-the-flag (CTF) warm-up challenges, alternate reality games, and software examples demonstrating symmetric, self-inverse transformations.',
    clientSideTitle: 'Client-Side Cipher Encoding & Decoding',
    clientSideBody:
      'Privacy and speed are central to the architecture of rot-13.com. Every cipher encoding, decoding, formatting, and pipeline propagation step executes locally inside your web browser using JavaScript. Your plaintext, secret keys, rotor settings, keywords, and resulting ciphertext never leave your device and are never transmitted over the network to a backend server. There is no account creation, no login wall, no tracking cookie, and no server-side logging of the strings you process. Because computation happens directly in memory, you also experience near-zero latency while typing, toggling directions, or switching between Text, Hex, Base64, Binary, and Decimal views. This client-side design makes the platform suitable for classroom exercises, offline-capable demonstrations, puzzle authoring, and rapid prototyping where uploading text to a third-party service would be unnecessary or undesirable.',
    supportedTitle: 'Supported Ciphers & Encoding Tools',
    supportedIntro:
      'Our modular pipeline goes far beyond ROT13 to include a curated suite of classical substitution ciphers, fractionation grids, historical rotor machines, and byte-oriented stream ciphers—each with dedicated encode and decode functionality, clear parameter controls, and worked examples:',
    cards: [
      {
        title: 'Caesar Cipher',
        bg: 'bg-[#fcc20f]',
        body: 'The ancestor of ROT13. Shift each letter by a fixed number of positions for caesar cipher encode decode operations. ROT13 is simply Caesar with a shift of 13, and our Affine tool generalizes it further.',
      },
      {
        title: 'Enigma Machine',
        bg: 'bg-[#d77a7a]',
        body: 'Browser-based Enigma I, M3, and M4 simulator with authentic double-stepping rotors, ring settings, reflectors, and plugboard pairs for enigma machine encode decode exploration.',
      },
      {
        title: 'Affine Cipher',
        bg: 'bg-[#e6915d]',
        body: 'Monoalphabetic substitution using E(x) = (ax + b) mod 26 for affine cipher encode decode. Includes automatic coprime multiplier validation and modular multiplicative inverse decoding.',
      },
      {
        title: 'Bifid Cipher',
        bg: 'bg-[#b3bd95]',
        body: 'Fractionating Polybius square cipher invented by Félix Delastelle with custom keywords and period grouping for bifid cipher encode decode. Diffuses single-letter frequencies across blocks.',
      },
      {
        title: "Bacon's Cipher",
        bg: 'bg-[#9ab6c8]',
        body: "Francis Bacon's 1605 steganographic cipher hiding messages in 5-bit binary codes (A/B or 0/1) for bacon cipher encode decode. Supports both 24-letter classic and 26-letter modern variants.",
      },
      {
        title: 'RC4 Stream Cipher',
        bg: 'bg-[#8c9ae0]',
        body: 'Byte-oriented symmetric stream cipher supporting Text, Hex, and Base64 keys with optional RC4-dropN keystream discard—a complete rc4 stream cipher laboratory for modern cryptography study.',
      },
    ],
    howItWorksTitle: 'Encoding vs Decoding: How It Works',
    howItWorksBody:
      'Encoding (or encrypting in classical cipher terminology) transforms readable plaintext into an altered representation called ciphertext according to a defined rule and, where required, a key. Decoding (or decrypting) reverses that transformation to recover the original message. For self-inverse algorithms like ROT13 and the Enigma machine with its reflector, the exact same operation performs both directions. For parameterized ciphers like Affine, Bifid, and RC4, you must supply the matching key, keyword, period, or drop count in reverse mode to recover the plaintext accurately. Because rot-13.com uses bidirectional propagation, you are never stuck toggling tabs: edit the Input node to push data left-to-right, or edit the Output node on any invertible pipeline to pull decoded plaintext right-to-left in real time. You can also insert encoding helpers such as Text to Hex, Text to Base64, and Bytes Inspector anywhere in the chain to observe intermediate byte representations step by step.',
    howToTitle: 'How to Use the ROT 13 Encoder & Decoder',
    howToSteps: [
      'Open the rot 13 encode decode tool from the home page or choose a specialized preset from the Tools dropdown in the navigation bar.',
      'Type or paste your plaintext (or ciphertext) directly into the Input node, or click Paste to load text from your clipboard.',
      'Select your desired input and output formats—Text, Hex, Base64, Binary, or Decimal—depending on whether you are working with readable text or raw bytes.',
      'Adjust brick settings such as ROT variant (ROT13, ROT5, ROT18, ROT47), Enigma rotors, Affine multiplier and shift, Bifid keyword and period, or RC4 key.',
      'Toggle the brick direction between encode and decode, or simply edit the Output node directly to reverse-propagate invertible pipelines automatically.',
      'Use the + buttons along the connectors (or press Ctrl+K) to chain multiple ciphers together into a custom pipeline.',
      'Click Share to copy a self-contained URL hash preserving your exact pipeline, or click Reset to return to the preset defaults.',
    ],
    tableTitle: 'Cipher Comparison at a Glance',
    tableHeaders: ['Cipher', 'Type', 'Key Required', 'Best For'],
    tableRows: [
      ['ROT 13', 'Substitution', 'No (fixed shift 13)', 'Spoilers, puzzles, rot 13 encode decode, quick obfuscation'],
      ['Caesar', 'Substitution', 'Shift value (1–25)', 'Caesar cipher encode decode, introductory cryptography'],
      ['Enigma', 'Rotor machine', 'Rotors, rings, reflector, plugboard', 'Enigma machine encode decode, WWII history'],
      ['Affine', 'Monoalphabetic', 'Multiplier a (coprime to 26), shift b', 'Affine cipher encode decode, modular arithmetic'],
      ['Bifid', 'Fractionating grid', 'Keyword, period length', 'Bifid cipher encode decode, frequency diffusion'],
      ['Bacon', 'Steganographic', 'Alphabet variant, symbol pair', 'Bacon cipher encode decode, hidden 5-bit messages'],
      ['RC4', 'Stream cipher', 'Secret key (1–256 bytes)', 'RC4 stream cipher, symmetric keystream study'],
    ],
    useCasesTitle: 'Common Use Cases for Cipher Encoding & Decoding',
    useCases: [
      'Hiding movie endings, book spoilers, trivia answers, and joke punchlines on forums and chat groups with rot 13 encode.',
      'Quickly recovering obscured hints, puzzle clues, or obfuscated snippets using a reliable rot13 decoder.',
      'Teaching and learning classical cryptography through hands-on caesar cipher encode decode and affine cipher exercises.',
      'Solving geocaching mystery caches, capture-the-flag (CTF) challenges, escape-room clues, and alternate reality games (ARGs).',
      'Demonstrating how historical electro-mechanical rotor machines like Enigma defeat simple frequency analysis.',
      'Exploring early steganography by encoding plaintext into 5-bit binary patterns with Bacon cipher encode decode.',
      'Observing keystream generation, XOR symmetry, and byte-level encodings (Hex/Base64) with the RC4 stream cipher tool.',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Is ROT 13 secure encryption?',
        a: 'No. ROT13 provides zero cryptographic security and is purely a reversible obfuscation mechanism. Never use it to protect passwords, personal data, financial records, or confidential messages. For real-world security, rely on audited modern algorithms such as AES-GCM or ChaCha20-Poly1305.',
      },
      {
        q: 'Does this tool send my text to a server?',
        a: 'No. Every cipher encoding, decoding, and pipeline calculation executes 100% locally in your browser via JavaScript. Nothing you type or paste is uploaded, logged, or stored on any server.',
      },
      {
        q: 'Can I decode what I encoded?',
        a: 'Yes. For ROT13 and the Enigma machine, encoding and decoding use the exact same settings. For Affine, Bifid, Bacon, and RC4, switch to the matching decode mode and keep the same key, keyword, period, or variant to recover your original plaintext.',
      },
      {
        q: 'Can I chain multiple ciphers together?',
        a: 'Yes. Click the + button on any connector line (or press Ctrl+K) to insert additional cipher or encoding bricks. Data flows left-to-right on forward runs and right-to-left when editing the Output node of an invertible pipeline.',
      },
    ],
    getStartedTitle: 'Get Started With ROT 13',
    getStartedBody:
      'Select a cipher preset from the catalog ribbon above, enter your text in either the Input or Output node, and watch encoding and decoding propagate instantaneously across your pipeline. Every tool on rot-13.com is completely free, requires no registration, works across desktop and mobile browsers, and runs entirely on your device. Bookmark your favorite custom pipeline with the Share button and start exploring classical and stream ciphers right away.',
  },
  es: {
    metaTitle: 'ROT 13 — Pipeline Modular de Cifrado y Codificación | rot-13.com',
    metaDescription:
      'Herramienta online gratuita y local para cifrar y descifrar ROT13, Máquina Enigma, Cifrado Afín, Bífido, Bacon y RC4 con propagación bidireccional en tiempo real.',
    metaKeywords:
      'rot 13, rot13, codificador rot13, decodificador rot13, cifrar descifrar rot13, cifrado césar, máquina enigma online, cifrado afín, cifrado bífido, cifrado bacon, cifrado rc4',
    heroTitle: 'ROT 13 y Pipeline Modular de Cifrado',
    heroSubtitle:
      'Encadena cifrados clásicos y de flujo de izquierda a derecha con propagación bidireccional instantánea. Edita la Entrada o la Salida.',
    gridTitle: 'Herramientas de Cifrado y Codificación',
    seoBannerTitle: 'Sobre ROT 13 — Codificación y Decodificación Online Gratis',
    intro:
      'ROT 13 (rotar 13 posiciones) es uno de los cifrados por sustitución de letras más conocidos de internet. Nuestra herramienta gratuita rot 13 te permite cifrar y descifrar texto al instante, completamente en tu navegador, sin enviar datos a ningún servidor.',
    whatIsTitle: '¿Qué es la codificación ROT 13?',
    whatIsBody:
      'ROT13 reemplaza cada letra latina por la letra situada 13 posiciones después en el alfabeto. Como el alfabeto inglés tiene 26 letras, rotar 13 es su propio inverso: aplicar ROT13 dos veces devuelve el texto original. También soportamos ROT5 (dígitos), ROT18 (letras y dígitos) y ROT47 (ASCII imprimible).',
    historyTitle: 'Breve historia del cifrado ROT',
    historyBody:
      'La familia ROT se remonta al cifrado César. ROT13 se popularizó en Usenet a principios de los 80 (en net.jokes) para ocultar chistes, respuestas de acertijos y spoilers sin necesidad de clave secreta.',
    clientSideTitle: 'Cifrado y descifrado 100% en tu navegador',
    clientSideBody:
      'Tu privacidad es prioritaria. Cada operación en rot-13.com se ejecuta localmente en JavaScript. Tu texto y tus claves nunca salen de tu dispositivo, sin registro, sin cookies ni rastreadores.',
    supportedTitle: 'Cifrados y herramientas compatibles',
    supportedIntro:
      'Nuestro pipeline modular incluye cifrados clásicos y modernos, cada uno con modo de cifrado y descifrado:',
    cards: [
      {
        title: 'Cifrado César',
        bg: 'bg-[#fcc20f]',
        body: 'El precursor de ROT13. Desplaza cada letra un número fijo de posiciones. ROT13 es simplemente César con desplazamiento 13.',
      },
      {
        title: 'Máquina Enigma',
        bg: 'bg-[#d77a7a]',
        body: 'Simulador Enigma I, M3 y M4 en el navegador con rotores, reflector y clavijero para cifrar y descifrar.',
      },
      {
        title: 'Cifrado Afín',
        bg: 'bg-[#e6915d]',
        body: 'Sustitución monoalfabética E(x) = (ax + b) mod 26 con validación coprima e inverso modular automático.',
      },
      {
        title: 'Cifrado Bífido',
        bg: 'bg-[#b3bd95]',
        body: 'Cifrado fraccionado de cuadrado de Polibio con palabras clave y período configurable.',
      },
      {
        title: 'Cifrado de Bacon',
        bg: 'bg-[#9ab6c8]',
        body: 'Cifrado esteganográfico de 1605 que oculta mensajes en códigos binarios de 5 bits (A/B o 0/1).',
      },
      {
        title: 'Cifrado de Flujo RC4',
        bg: 'bg-[#8c9ae0]',
        body: 'Cifrado de flujo simétrico orientado a bytes con claves en Texto, Hex o Base64 y opción RC4-dropN.',
      },
    ],
    howItWorksTitle: 'Codificar vs Decodificar: Cómo funciona',
    howItWorksBody:
      'Codificar transforma texto legible en texto cifrado; decodificar invierte el proceso. Gracias a la propagación bidireccional, editar la entrada o la salida actualiza la otra en tiempo real.',
    howToTitle: 'Cómo usar el codificador y decodificador ROT 13',
    howToSteps: [
      'Abre la herramienta ROT 13 desde la página principal o el menú.',
      'Escribe o pega tu texto en el cuadro de Entrada.',
      'Elige cifrar para ofuscar el texto o descifrar para restaurarlo.',
      'Observa la Salida actualizarse al instante mediante propagación bidireccional.',
      'Copia el resultado o cambia a César, Enigma o RC4 desde la cuadrícula.',
    ],
    tableTitle: 'Comparativa rápida de cifrados',
    tableHeaders: ['Cifrado', 'Tipo', 'Clave requerida', 'Ideal para'],
    tableRows: [
      ['ROT 13', 'Sustitución', 'No', 'Spoilers, acertijos, cifrar y descifrar ROT13'],
      ['César', 'Sustitución', 'Desplazamiento', 'Aprendizaje y sustitución simple'],
      ['Enigma', 'Máquina de rotores', 'Ajustes de rotores', 'Historia y simulación Enigma'],
      ['Afín', 'Monoalfabético', 'Multiplicador a, giro b', 'Aritmética modular'],
      ['Bífido', 'Fraccionado', 'Palabra clave, período', 'Difusión de frecuencias'],
      ['Bacon', 'Esteganográfico', 'Mapeo de símbolos', 'Mensajes ocultos'],
      ['RC4', 'Cifrado de flujo', 'Clave secreta', 'Estudio de cifrado simétrico'],
    ],
    useCasesTitle: 'Usos comunes de cifrado y descifrado',
    useCases: [
      'Ocultar spoilers, chistes y respuestas de acertijos con ROT 13.',
      'Recuperar texto ofuscado con un decodificador ROT13.',
      'Aprender criptografía clásica practicando con el cifrado César.',
      'Resolver acertijos de geocaching y juegos de realidad alternativa (ARG).',
      'Estudiar mecanismos históricos como la Máquina Enigma y el cifrado Afín.',
      'Ocultar mensajes mediante esteganografía con el cifrado de Bacon.',
      'Comprender cifrados de flujo simétricos con RC4.',
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿ROT 13 es un cifrado seguro?',
        a: 'No. ROT13 no ofrece seguridad criptográfica; es solo ofuscación para spoilers, acertijos y educación.',
      },
      {
        q: '¿Esta herramienta envía mi texto a un servidor?',
        a: 'No. Todo el cifrado y descifrado ocurre localmente en tu navegador. Nada se sube ni se almacena.',
      },
      {
        q: '¿Puedo descifrar lo que cifré?',
        a: 'Sí. En ROT13 cifrar y descifrar son idénticos. En otros cifrados, usa el modo descifrar con los mismos ajustes.',
      },
    ],
    getStartedTitle: 'Empieza con ROT 13',
    getStartedBody:
      'Elige un cifrado, escribe tu texto y observa la transformación al instante. Todas las herramientas de rot-13.com son gratuitas, sin registro y 100% locales.',
  },
  ja: {
    metaTitle: 'ROT 13 — モジュラー暗号・エンコーディングパイプライン | rot-13.com',
    metaDescription:
      'ROT13、エニグマ暗号機、アフィン暗号、ビフィド暗号、ベーコン暗号、RC4に対応した無料クライアントサイド暗号ツール。双方向リアルタイム変換。',
    metaKeywords:
      'rot13, rot 13, rot13 変換, rot13 エンコード, rot13 デコード, シーザー暗号, エニグマ暗号機, アフィン暗号, ビフィド暗号, ベーコン暗号, rc4 暗号',
    heroTitle: 'ROT 13 & モジュラー暗号パイプライン',
    heroSubtitle:
      '古典暗号とストリーム暗号を左から右へ連結し、双方向にリアルタイム変換。入力と出力のどちらからでも編集できます。',
    gridTitle: '暗号・エンコーディングツール一覧',
    seoBannerTitle: 'ROT 13 について — 無料オンライン暗号化・復号ツール',
    intro:
      'ROT 13（13文字シフト）はインターネットで最もよく使われる換字式暗号の一つです。無料のオンライン ROT13 変換ツールにより、ネタバレ隠しやパズル解読をすべてブラウザ内で即座に行えます。',
    whatIsTitle: 'ROT 13 エンコーディングとは？',
    whatIsBody:
      'ROT13は各ラテン文字をアルファベット上で13文字後ろの文字に置き換えます。英字は26文字あるため、13文字の回転はそれ自体が逆変換となり、2回適用すると元の文章に戻ります。ROT5（数字）、ROT18（英数字）、ROT47（印字可能ASCII）にも対応しています。',
    historyTitle: 'ROT 暗号の簡単な歴史',
    historyBody:
      'ROT系統はシーザー暗号に由来します。ROT13は1980年代初頭のUsenet（net.jokesなど）で、鍵を使わずにオチやネタバレを隠す手段として広まりました。',
    clientSideTitle: '100% ブラウザ内での暗号化・復号',
    clientSideBody:
      'プライバシーを重視しています。rot-13.com のすべての処理は JavaScript でローカル実行され、平文や鍵がサーバーへ送信されることはありません。',
    supportedTitle: '対応している暗号・変換ツール',
    supportedIntro:
      'ROT13だけでなく、古典暗号から現代のストリーム暗号まで幅広く対応しています：',
    cards: [
      {
        title: 'シーザー暗号',
        bg: 'bg-[#fcc20f]',
        body: 'ROT13の原型。文字を一定数シフトします。ROT13はシフト数13のシーザー暗号です。',
      },
      {
        title: 'エニグマ暗号機',
        bg: 'bg-[#d77a7a]',
        body: 'ローター・リフレクター・プラグボードを備えた Enigma I / M3 / M4 シミュレーター。',
      },
      {
        title: 'アフィン暗号',
        bg: 'bg-[#e6915d]',
        body: 'E(x) = (ax + b) mod 26 による単一換字式暗号。互いに素の検証とモジュラ逆数復号に対応。',
      },
      {
        title: 'ビフィド暗号',
        bg: 'bg-[#b3bd95]',
        body: 'カスタムキーワードと周期設定が可能な5×5ポリュビオス方陣の分割暗号。',
      },
      {
        title: 'ベーコン暗号',
        bg: 'bg-[#9ab6c8]',
        body: '1605年のステガノグラフィー暗号。A/B または 0/1 の5ビット符号でメッセージを隠します。',
      },
      {
        title: 'RC4 ストリーム暗号',
        bg: 'bg-[#8c9ae0]',
        body: 'Text/Hex/Base64鍵と RC4-dropN に対応したバイト単位の対称ストリーム暗号。',
      },
    ],
    howItWorksTitle: '暗号化と復号の仕組み',
    howItWorksBody:
      '暗号化は平文を暗号文に変換し、復号はその逆を行います。双方向伝播により、入力欄・出力欄のどちらを編集してもリアルタイムに反映されます。',
    howToTitle: 'ROT 13 エンコーダー・デコーダーの使い方',
    howToSteps: [
      'トップページまたはメニューから ROT 13 ツールを開きます。',
      '入力欄にテキストを入力または貼り付けます。',
      '暗号化（encode）または復号（decode）を選択します。',
      '双方向伝播によって出力が即座に更新されます。',
      '結果をコピーするか、エニグマやRC4など他の暗号に切り替えます。',
    ],
    tableTitle: '対応暗号の比較一覧',
    tableHeaders: ['暗号名', '方式', '鍵の要否', '主な用途'],
    tableRows: [
      ['ROT 13', '換字式', '不要', 'ネタバレ隠し、パズル、ROT13変換'],
      ['シーザー', '換字式', 'シフト値', '暗号学習、単純換字'],
      ['エニグマ', 'ローター式', 'ローター設定', '歴史研究、暗号機シミュレーション'],
      ['アフィン', '単一換字式', '乗数 a・シフト b', '合同算術の学習'],
      ['ビフィド', '分割暗号', 'キーワード・周期', '頻度分析対策の学習'],
      ['ベーコン', 'ステガノグラフィー', '記号マッピング', '隠しメッセージ'],
      ['RC4', 'ストリーム暗号', '秘密鍵', '対称ストリーム暗号の学習'],
    ],
    useCasesTitle: '暗号変換の主な活用シーン',
    useCases: [
      'ROT13でネタバレやクイズの答えを隠す。',
      'ROT13デコーダーで難読化されたテキストを元に戻す。',
      'シーザー暗号やアフィン暗号で古典暗号の基礎を学ぶ。',
      'ARG（代替現実ゲーム）やジオキャッシングの謎解きに使う。',
      'エニグマ暗号機の歴史的な仕組みを体験する。',
      'ベーコン暗号で文章の中に別のメッセージを隠す。',
      'RC4ストリーム暗号の動作を確認する。',
    ],
    faqTitle: 'よくある質問',
    faqs: [
      {
        q: 'ROT 13 は安全な暗号ですか？',
        a: 'いいえ。ROT13に暗号学的な安全性はなく、ネタバレやパズル用の難読化手法です。機密データには使用しないでください。',
      },
      {
        q: '入力したテキストはサーバーに送信されますか？',
        a: 'いいえ。すべての変換処理はブラウザ内で完結し、外部へ送信・保存されることはありません。',
      },
      {
        q: '暗号化したテキストを元に戻せますか？',
        a: 'はい。ROT13は暗号化と復号が同じ操作です。他の暗号も同一設定で復号モードを使えば復元できます。',
      },
    ],
    getStartedTitle: 'ROT 13 を今すぐ使ってみる',
    getStartedBody:
      'ツール一覧から暗号を選び、テキストを入力するだけで即座に変換できます。登録不要・完全無料・ブラウザ完結です。',
  },
  zh: {
    metaTitle: 'ROT 13 — 模块化密码与编码管道 | rot-13.com',
    metaDescription:
      '免费在线纯浏览器运行密码工具：支持 ROT13、恩尼格玛密码机、仿射密码、Bifid 双密码、培根密码与 RC4 流密码，支持双向实时转换。',
    metaKeywords:
      'rot13, rot 13, rot13 加密, rot13 解密, rot13 在线转换, 凯撒密码, 恩尼格玛密码机, 仿射密码, 双密码, 培根密码, rc4 流密码',
    heroTitle: 'ROT 13 与模块化密码管道',
    heroSubtitle:
      '从左到右串联古典密码与流密码，支持实时双向传播。编辑输入或输出均可立即同步。',
    gridTitle: '密码与编码工具',
    seoBannerTitle: '关于 ROT 13 — 免费在线密码加密与解密工具',
    intro:
      'ROT 13（旋转 13 位）是互联网上最经典的字母替换密码之一。我们的免费在线 ROT13 工具可在您的浏览器中即时完成加密与解密，无需向任何服务器发送数据。',
    whatIsTitle: '什么是 ROT 13 编码？',
    whatIsBody:
      'ROT13 将每个拉丁字母替换为字母表中其后第 13 个位置的字母。由于英文字母表有 26 个字母，旋转 13 位互为逆运算：连续执行两次 ROT13 即可还原原文。我们还支持 ROT5（数字）、ROT18（字母+数字）以及 ROT47（可打印 ASCII）。',
    historyTitle: 'ROT 密码简史',
    historyBody:
      'ROT 系列源于凯撒密码。ROT13 于 20 世纪 80 年代初在 Usenet 新闻组（如 net.jokes）流行起来，无需密钥即可隐藏笑话结局、谜题答案和剧透。',
    clientSideTitle: '纯浏览器本地加密与解密',
    clientSideBody:
      '隐私是我们的核心设计。rot-13.com 上的所有加密与解密均在您的浏览器本地通过 JavaScript 完成，无需注册、无 Cookie、无后台日志。',
    supportedTitle: '支持的密码与编码工具',
    supportedIntro: '我们的模块化管道不仅支持 ROT13，还涵盖多种古典与现代密码：',
    cards: [
      {
        title: '凯撒密码',
        bg: 'bg-[#fcc20f]',
        body: 'ROT13 的前身，将每个字母按固定偏移量移动。ROT13 即偏移量为 13 的凯撒密码。',
      },
      {
        title: '恩尼格玛密码机',
        bg: 'bg-[#d77a7a]',
        body: '浏览器端 Enigma I、M3 与 M4 模拟器，内置转子、反射器与接线板。',
      },
      {
        title: '仿射密码',
        bg: 'bg-[#e6915d]',
        body: '基于 E(x) = (ax + b) mod 26 的单表替换密码，支持互质校验与自动模逆解密。',
      },
      {
        title: 'Bifid 双密码',
        bg: 'bg-[#b3bd95]',
        body: '基于 5×5 波利比奥斯方阵的分数化密码，支持自定义关键词与周期分组。',
      },
      {
        title: '培根密码',
        bg: 'bg-[#9ab6c8]',
        body: '1605 年的隐写密码，用 5 位二进制符号（A/B 或 0/1）隐藏秘密消息。',
      },
      {
        title: 'RC4 流密码',
        bg: 'bg-[#8c9ae0]',
        body: '面向字节的对称流密码，支持文本/Hex/Base64 密钥与 RC4-dropN。',
      },
    ],
    howItWorksTitle: '加密与解密如何工作',
    howItWorksBody:
      '加密将明文转换为密文，解密则还原明文。借助双向传播机制，无论您修改输入框还是输出框，另一侧都会实时更新。',
    howToTitle: '如何使用 ROT 13 加密与解密器',
    howToSteps: [
      '从首页或导航栏打开 ROT 13 工具。',
      '在输入框中键入或粘贴文本。',
      '选择“加密”或“解密”模式。',
      '通过实时双向传播查看即时输出。',
      '复制结果，或切换为凯撒、Enigma 或 RC4 等其他密码。',
    ],
    tableTitle: '密码对比一览',
    tableHeaders: ['密码', '类型', '是否需要密钥', '适用场景'],
    tableRows: [
      ['ROT 13', '替换密码', '否', '隐藏剧透、谜题、ROT13 转换'],
      ['凯撒', '替换密码', '偏移值', '古典密码入门学习'],
      ['Enigma', '转子密码机', '转子设置', '历史研究与密码机模拟'],
      ['仿射', '单表替换', '乘数 a 与偏移 b', '模运算与数论学习'],
      ['Bifid', '分数化密码', '关键词与周期', '分散字母频率'],
      ['培根', '隐写密码', '符号映射', '隐藏消息'],
      ['RC4', '流密码', '密钥', '对称流密码学习'],
    ],
    useCasesTitle: '常见应用场景',
    useCases: [
      '使用 ROT13 隐藏剧透、笑话结局和谜题答案。',
      '使用 ROT13 解密器还原被混淆的文本。',
      '通过凯撒与仿射密码动手学习古典密码学。',
      '破解 ARG 游戏、地理寻宝（Geocaching）与密文挑战。',
      '研究恩尼格玛密码机等历史加密设备。',
      '利用培根密码隐写术在普通文本中隐藏信息。',
      '借助 RC4 工具理解对称流密码机制。',
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        q: 'ROT 13 是安全的加密方式吗？',
        a: '不是。ROT13 没有任何密码学安全性，仅用于剧透混淆、谜题和教学，切勿用于保护敏感数据。',
      },
      {
        q: '我的文本会发送到服务器吗？',
        a: '不会。所有加密和解密都在您的浏览器本地运行，不会上传或存储任何内容。',
      },
      {
        q: '我可以解密自己加密的内容吗？',
        a: '可以。ROT13 的加密和解密完全相同；其他密码只需使用相同的设置切换到解密模式即可还原。',
      },
    ],
    getStartedTitle: '立即开始使用 ROT 13',
    getStartedBody:
      '从工具网格中选择一种密码，输入文本即可实时查看转换结果。rot-13.com 永久免费、无需注册、100% 本地运行。',
  },
  fr: {
    metaTitle: 'ROT 13 — Pipeline Modulaire de Chiffrement et Encodage | rot-13.com',
    metaDescription:
      'Pipeline modulaire gratuit côté client pour ROT13, Machine Enigma, Chiffre Affine, Bifide, Bacon et RC4 avec propagation bidirectionnelle en temps réel.',
    metaKeywords:
      'rot13, rot 13, encodeur rot13, décodeur rot13, chiffre de césar, machine enigma en ligne, chiffre affine, chiffre bifide, chiffre de bacon, rc4',
    heroTitle: 'ROT 13 & Pipeline Modulaire de Chiffrement',
    heroSubtitle:
      'Enchaînez des chiffres classiques et par flot de gauche à droite avec propagation bidirectionnelle instantanée.',
    gridTitle: 'Outils de Chiffrement & Encodage',
    seoBannerTitle: 'À propos de ROT 13 — Chiffrement & Déchiffrement en Ligne Gratuit',
    intro:
      'ROT 13 (rotation de 13 positions) est l’un des chiffres par substitution les plus célèbres sur internet. Notre outil gratuit rot 13 vous permet d’encoder et décoder instantanément dans votre navigateur, sans envoyer aucune donnée à un serveur.',
    whatIsTitle: 'Qu’est-ce que l’encodage ROT 13 ?',
    whatIsBody:
      'ROT13 remplace chaque lettre latine par la lettre située 13 places plus loin. L’alphabet comptant 26 lettres, une rotation de 13 est sa propre réciproque. Nous prenons aussi en charge ROT5, ROT18 et ROT47.',
    historyTitle: 'Brève histoire du chiffre ROT',
    historyBody:
      'Issu du chiffre de César, ROT13 s’est popularisé sur Usenet au début des années 1980 (notamment net.jokes) pour masquer spoilers et solutions d’énigmes sans clé secrète.',
    clientSideTitle: 'Chiffrement 100% côté client',
    clientSideBody:
      'Chaque opération sur rot-13.com s’exécute localement en JavaScript. Vos textes et clés ne quittent jamais votre appareil : aucune inscription, aucun cookie, aucun suivi.',
    supportedTitle: 'Chiffres et outils pris en charge',
    supportedIntro:
      'Notre pipeline modulaire propose des chiffres classiques et modernes avec encodage et décodage dédiés :',
    cards: [
      {
        title: 'Chiffre de César',
        bg: 'bg-[#fcc20f]',
        body: 'L’ancêtre de ROT13. Décale chaque lettre d’un nombre fixe de positions.',
      },
      {
        title: 'Machine Enigma',
        bg: 'bg-[#d77a7a]',
        body: 'Simulateur Enigma I, M3 et M4 avec rotors, réflecteur et tableau de connexions.',
      },
      {
        title: 'Chiffre Affine',
        bg: 'bg-[#e6915d]',
        body: 'Substitution monoalphabétique E(x) = (ax + b) mod 26 avec inverse modulaire automatique.',
      },
      {
        title: 'Chiffre Bifide',
        bg: 'bg-[#b3bd95]',
        body: 'Chiffre fractionnaire du carré de Polybe 5×5 avec mot-clé et période.',
      },
      {
        title: 'Chiffre de Bacon',
        bg: 'bg-[#9ab6c8]',
        body: 'Chiffre stéganographique de 1605 encodant chaque lettre en 5 bits (A/B ou 0/1).',
      },
      {
        title: 'Chiffrement RC4',
        bg: 'bg-[#8c9ae0]',
        body: 'Chiffrement par flot symétrique avec clés Texte/Hex/Base64 et option RC4-dropN.',
      },
    ],
    howItWorksTitle: 'Encodage vs Décodage : comment ça marche',
    howItWorksBody:
      'L’encodage transforme le texte clair en texte chiffré ; le décodage inverse l’opération. Grâce à la propagation bidirectionnelle, modifier l’entrée ou la sortie met l’autre à jour en direct.',
    howToTitle: 'Comment utiliser l’encodeur et décodeur ROT 13',
    howToSteps: [
      'Ouvrez l’outil ROT 13 depuis l’accueil ou le menu.',
      'Saisissez ou collez votre texte dans la zone Entrée.',
      'Choisissez chiffrer ou déchiffrer.',
      'Observez la Sortie se mettre à jour instantanément.',
      'Copiez le résultat ou passez à Enigma, Affine ou RC4.',
    ],
    tableTitle: 'Comparatif des chiffres',
    tableHeaders: ['Chiffre', 'Type', 'Clé requise', 'Idéal pour'],
    tableRows: [
      ['ROT 13', 'Substitution', 'Non', 'Spoilers, énigmes, encodage ROT13'],
      ['César', 'Substitution', 'Décalage', 'Apprentissage et substitution simple'],
      ['Enigma', 'Machine à rotors', 'Réglages des rotors', 'Histoire et simulation'],
      ['Affine', 'Monoalphabétique', 'Multiplicateur a, décalage b', 'Arithmétique modulaire'],
      ['Bifide', 'Fractionnaire', 'Mot-clé, période', 'Diffusion des fréquences'],
      ['Bacon', 'Stéganographique', 'Table de symboles', 'Messages dissimulés'],
      ['RC4', 'Chiffre par flot', 'Clé secrète', 'Étude du chiffrement symétrique'],
    ],
    useCasesTitle: 'Cas d’usage courants',
    useCases: [
      'Masquer des spoilers et solutions d’énigmes avec ROT 13.',
      'Décoder du texte obfusqué avec un décodeur ROT13.',
      'Apprendre la cryptographie classique avec César et Affine.',
      'Résoudre des énigmes de géocaching et d’ARG.',
      'Explorer le fonctionnement historique de la machine Enigma.',
      'Dissimuler des messages grâce au chiffre de Bacon.',
      'Comprendre les chiffres par flot symétriques avec RC4.',
    ],
    faqTitle: 'Foire aux questions',
    faqs: [
      {
        q: 'ROT 13 est-il un chiffrement sécurisé ?',
        a: 'Non. ROT13 n’offre aucune sécurité cryptographique : il sert uniquement à masquer des spoilers ou pour l’apprentissage.',
      },
      {
        q: 'Cet outil envoie-t-il mon texte à un serveur ?',
        a: 'Non. Tout s’exécute localement dans votre navigateur. Rien n’est envoyé ni stocké.',
      },
      {
        q: 'Puis-je décoder ce que j’ai encodé ?',
        a: 'Oui. Pour ROT13, encodage et décodage sont identiques. Pour les autres, utilisez le mode déchiffrer avec les mêmes réglages.',
      },
    ],
    getStartedTitle: 'Commencer avec ROT 13',
    getStartedBody:
      'Choisissez un chiffre, tapez votre texte et voyez le résultat instantanément. Gratuit, sans inscription et 100% local.',
  },
  de: {
    metaTitle: 'ROT 13 — Modulare Chiffrier- & Kodierungs-Pipeline | rot-13.com',
    metaDescription:
      'Kostenlose clientseitige Chiffrier-Pipeline für ROT13, Enigma-Maschine, Affine Chiffre, Bifid, Bacon und RC4 mit bidirektionaler Echtzeit-Umwandlung.',
    metaKeywords:
      'rot13, rot 13, rot13 encoder, rot13 decoder, rot13 übersetzer, caesar chiffre, enigma maschine, affine chiffre, bifid chiffre, bacon chiffre, rc4',
    heroTitle: 'ROT 13 & Modulare Chiffrier-Pipeline',
    heroSubtitle:
      'Verketten Sie klassische und Stromchiffren von links nach rechts mit sofortiger bidirektionaler Synchronisation.',
    gridTitle: 'Chiffrier- & Kodierungswerkzeuge',
    seoBannerTitle: 'Über ROT 13 — Kostenlos online kodieren & dekodieren',
    intro:
      'ROT 13 („um 13 Stellen rotieren“) ist eine der bekanntesten Buchstaben-Substitutionschiffren im Internet. Mit unserem kostenlosen Online-Tool kodieren und dekodieren Sie Texte sofort im Browser – ohne Datenübertragung an einen Server.',
    whatIsTitle: 'Was ist die ROT-13-Kodierung?',
    whatIsBody:
      'ROT13 ersetzt jeden lateinischen Buchstaben durch den Buchstaben 13 Positionen weiter im Alphabet. Da das Alphabet 26 Buchstaben hat, hebt zweimaliges Anwenden die Verschiebung wieder auf. Unterstützt werden auch ROT5, ROT18 und ROT47.',
    historyTitle: 'Kurze Geschichte der ROT-Chiffre',
    historyBody:
      'Die ROT-Familie geht auf die Caesar-Chiffre zurück. ROT13 wurde Anfang der 1980er-Jahre im Usenet (z. B. net.jokes) beliebt, um Pointen, Rätsellösungen und Spoiler ohne geheimen Schlüssel zu verbergen.',
    clientSideTitle: '100% clientseitige Verarbeitung im Browser',
    clientSideBody:
      'Datenschutz steht im Mittelpunkt: Jede Operation auf rot-13.com läuft lokal per JavaScript. Klartext und Schlüssel verlassen niemals Ihr Gerät.',
    supportedTitle: 'Unterstützte Chiffren & Werkzeuge',
    supportedIntro:
      'Unsere modulare Pipeline bietet klassische und moderne Verfahren mit eigenem Encoder- und Decoder-Modus:',
    cards: [
      {
        title: 'Caesar-Chiffre',
        bg: 'bg-[#fcc20f]',
        body: 'Der Vorläufer von ROT13. Verschiebt jeden Buchstaben um einen festen Wert.',
      },
      {
        title: 'Enigma-Maschine',
        bg: 'bg-[#d77a7a]',
        body: 'Enigma I, M3 und M4 Simulator mit Walzen, Umkehrwalze und Steckerbrett.',
      },
      {
        title: 'Affine Chiffre',
        bg: 'bg-[#e6915d]',
        body: 'Monoalphabetische Substitution E(x) = (ax + b) mod 26 mit automatischer modularer Inversen.',
      },
      {
        title: 'Bifid-Chiffre',
        bg: 'bg-[#b3bd95]',
        body: 'Fraktionierende 5×5-Polybios-Quadrat-Chiffre mit Schlüsselwort und Periode.',
      },
      {
        title: 'Bacon-Chiffre',
        bg: 'bg-[#9ab6c8]',
        body: 'Steganographische Chiffre von 1605 mit 5-Bit-Binärcodes (A/B oder 0/1).',
      },
      {
        title: 'RC4-Stromchiffre',
        bg: 'bg-[#8c9ae0]',
        body: 'Byteorientierte symmetrische Stromchiffre mit Text-/Hex-/Base64-Schlüsseln und RC4-dropN.',
      },
    ],
    howItWorksTitle: 'Kodieren vs. Dekodieren: So funktioniert es',
    howItWorksBody:
      'Kodieren wandelt Klartext in Geheimtext um; Dekodieren stellt ihn wieder her. Dank bidirektionaler Ausbreitung aktualisiert jede Änderung sofort die Gegenseite.',
    howToTitle: 'Anleitung für den ROT 13 Encoder & Decoder',
    howToSteps: [
      'Öffnen Sie das ROT-13-Werkzeug über die Startseite oder Navigation.',
      'Geben Sie Ihren Text in das Eingabefeld ein.',
      'Wählen Sie Kodieren oder Dekodieren.',
      'Sehen Sie das Ergebnis in Echtzeit im Ausgabefeld.',
      'Kopieren Sie das Ergebnis oder wechseln Sie zu Enigma, Affine oder RC4.',
    ],
    tableTitle: 'Chiffren im Vergleich',
    tableHeaders: ['Chiffre', 'Typ', 'Schlüssel nötig', 'Ideal für'],
    tableRows: [
      ['ROT 13', 'Substitution', 'Nein', 'Spoiler, Rätsel, ROT13-Umwandlung'],
      ['Caesar', 'Substitution', 'Verschiebung', 'Lernen & einfache Substitution'],
      ['Enigma', 'Rotor-Maschine', 'Walzenstellung', 'Historische Simulation'],
      ['Affine', 'Monoalphabetisch', 'Multiplikator a, Shift b', 'Modulare Arithmetik'],
      ['Bifid', 'Fraktionierend', 'Schlüsselwort, Periode', 'Häufigkeitsverteilung'],
      ['Bacon', 'Steganographisch', 'Symbolzuordnung', 'Versteckte Botschaften'],
      ['RC4', 'Stromchiffre', 'Geheimschlüssel', 'Lernen symmetrischer Stromchiffren'],
    ],
    useCasesTitle: 'Häufige Anwendungsfälle',
    useCases: [
      'Spoiler, Witze und Rätsellösungen mit ROT13 verbergen.',
      'Verschleierten Text mit dem ROT13-Decoder wiederherstellen.',
      'Klassische Kryptographie mit Caesar und Affine erlernen.',
      'Geocaching-Rätsel und ARGs lösen.',
      'Die historische Enigma-Maschine im Browser testen.',
      'Nachrichten mit der Bacon-Chiffre verstecken.',
      'Symmetrische Stromchiffren mit RC4 verstehen.',
    ],
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Ist ROT 13 eine sichere Verschlüsselung?',
        a: 'Nein. ROT13 bietet keine kryptografische Sicherheit und dient nur zur Verschleierung von Spoilern und Rätseln.',
      },
      {
        q: 'Sendet dieses Tool meine Daten an einen Server?',
        a: 'Nein. Alle Berechnungen laufen lokal in Ihrem Browser ab. Es wird nichts hochgeladen.',
      },
      {
        q: 'Kann ich kodierten Text wieder dekodieren?',
        a: 'Ja. Bei ROT13 sind Kodieren und Dekodieren identisch. Bei anderen Chiffren nutzen Sie den Dekodier-Modus mit denselben Einstellungen.',
      },
    ],
    getStartedTitle: 'Jetzt mit ROT 13 starten',
    getStartedBody:
      'Wählen Sie eine Chiffre, geben Sie Ihren Text ein und erhalten Sie das Ergebnis sofort – kostenlos, ohne Anmeldung und 100% lokal.',
  },
  pt: {
    metaTitle: 'ROT 13 — Pipeline Modular de Cifras e Codificação | rot-13.com',
    metaDescription:
      'Pipeline modular gratuito no navegador para ROT13, Máquina Enigma, Cifra Afim, Bífida, Bacon e RC4 com propagação bidirecional em tempo real.',
    metaKeywords:
      'rot13, rot 13, tradutor rot13, codificador rot13, decodificador rot13, cifra de césar, máquina enigma online, cifra afim, cifra bífida, cifra de bacon, rc4',
    heroTitle: 'ROT 13 e Pipeline Modular de Cifras',
    heroSubtitle:
      'Encadeie cifras clássicas e de fluxo da esquerda para a direita com propagação bidirecional instantânea.',
    gridTitle: 'Ferramentas de Cifra e Codificação',
    seoBannerTitle: 'Sobre ROT 13 — Codificação e Decodificação Online Grátis',
    intro:
      'ROT 13 (rotacionar 13 posições) é uma das cifras de substituição de letras mais conhecidas da internet. Nossa ferramenta gratuita permite codificar e decodificar texto instantaneamente no seu navegador, sem enviar dados para nenhum servidor.',
    whatIsTitle: 'O que é a codificação ROT 13?',
    whatIsBody:
      'ROT13 substitui cada letra latina pela letra 13 posições à frente no alfabeto. Como o alfabeto inglês tem 26 letras, rotacionar 13 é seu próprio inverso. Também suportamos ROT5, ROT18 e ROT47.',
    historyTitle: 'Breve história da cifra ROT',
    historyBody:
      'Originada da Cifra de César, a ROT13 popularizou-se na Usenet no início dos anos 1980 (como net.jokes) para ocultar spoilers e respostas de enigmas sem necessidade de chave secreta.',
    clientSideTitle: 'Processamento 100% no seu navegador',
    clientSideBody:
      'Privacidade é prioridade: todas as operações no rot-13.com rodam localmente em JavaScript. Seu texto e suas chaves nunca saem do dispositivo.',
    supportedTitle: 'Cifras e ferramentas suportadas',
    supportedIntro:
      'Nosso pipeline modular reúne cifras clássicas e modernas, cada uma com modo de codificação e decodificação:',
    cards: [
      {
        title: 'Cifra de César',
        bg: 'bg-[#fcc20f]',
        body: 'A antecessora do ROT13. Desloca cada letra por um número fixo de posições.',
      },
      {
        title: 'Máquina Enigma',
        bg: 'bg-[#d77a7a]',
        body: 'Simulador Enigma I, M3 e M4 com rotores, refletor e painel de conexões.',
      },
      {
        title: 'Cifra Afim',
        bg: 'bg-[#e6915d]',
        body: 'Substituição monoalfabética E(x) = (ax + b) mod 26 com inverso modular automático.',
      },
      {
        title: 'Cifra Bífida',
        bg: 'bg-[#b3bd95]',
        body: 'Cifra fracionada do quadrado de Políbio 5×5 com palavra-chave e período.',
      },
      {
        title: 'Cifra de Bacon',
        bg: 'bg-[#9ab6c8]',
        body: 'Cifra esteganográfica de 1605 que oculta mensagens em códigos binários de 5 bits (A/B ou 0/1).',
      },
      {
        title: 'Cifra de Fluxo RC4',
        bg: 'bg-[#8c9ae0]',
        body: 'Cifra de fluxo simétrica com chaves em Texto, Hex ou Base64 e opção RC4-dropN.',
      },
    ],
    howItWorksTitle: 'Codificação vs Decodificação: Como funciona',
    howItWorksBody:
      'Codificar transforma texto legível em texto cifrado; decodificar reverte o processo. Com a propagação bidirecional, editar a entrada ou a saída atualiza a outra em tempo real.',
    howToTitle: 'Como usar o codificador e decodificador ROT 13',
    howToSteps: [
      'Abra a ferramenta ROT 13 na página inicial ou no menu.',
      'Digite ou cole seu texto na caixa de Entrada.',
      'Escolha codificar ou decodificar.',
      'Veja a Saída atualizar instantaneamente.',
      'Copie o resultado ou experimente Enigma, Afim ou RC4.',
    ],
    tableTitle: 'Comparação rápida de cifras',
    tableHeaders: ['Cifra', 'Tipo', 'Chave necessária', 'Ideal para'],
    tableRows: [
      ['ROT 13', 'Substituição', 'Não', 'Spoilers, enigmas, ROT13 online'],
      ['César', 'Substituição', 'Deslocamento', 'Aprendizado e substituição simples'],
      ['Enigma', 'Máquina de rotores', 'Ajustes dos rotores', 'História e simulação'],
      ['Afim', 'Monoalfabética', 'Multiplicador a, giro b', 'Aritmética modular'],
      ['Bífida', 'Fracionada', 'Palavra-chave, período', 'Difusão de frequência'],
      ['Bacon', 'Esteganográfica', 'Mapeamento de símbolos', 'Mensagens ocultas'],
      ['RC4', 'Cifra de fluxo', 'Chave secreta', 'Estudo de cifra simétrica'],
    ],
    useCasesTitle: 'Casos de uso comuns',
    useCases: [
      'Ocultar spoilers e soluções de quebra-cabeças com ROT 13.',
      'Recuperar textos ofuscados com um decodificador ROT13.',
      'Aprender criptografia clássica com César e Afim.',
      'Resolver desafios de geocaching e ARGs.',
      'Estudar mecanismos históricos como a Máquina Enigma.',
      'Esconder mensagens usando a esteganografia da Cifra de Bacon.',
      'Entender cifras de fluxo simétricas com RC4.',
    ],
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'ROT 13 é uma criptografia segura?',
        a: 'Não. ROT13 não oferece segurança criptográfica e serve apenas para ofuscação de spoilers, enigmas e ensino.',
      },
      {
        q: 'Esta ferramenta envia meu texto para algum servidor?',
        a: 'Não. Tudo é processado localmente no seu navegador. Nada é enviado ou armazenado.',
      },
      {
        q: 'Posso decodificar o que codifiquei?',
        a: 'Sim. No ROT13, codificar e decodificar são idênticos. Nas demais cifras, use o modo decodificar com as mesmas configurações.',
      },
    ],
    getStartedTitle: 'Comece com ROT 13',
    getStartedBody:
      'Escolha uma cifra, digite seu texto e veja a transformação instantânea. Gratuito, sem cadastro e 100% no navegador.',
  },
  ko: {
    metaTitle: 'ROT 13 — 모듈형 암호 및 인코딩 파이프라인 | rot-13.com',
    metaDescription:
      'ROT13, 에니그마 기계, 아핀 암호, 비피드 암호, 베이컨 암호, RC4를 지원하는 무료 클라이언트 측 암호 파이프라인. 실시간 양방향 변환.',
    metaKeywords:
      'rot13, rot 13, rot13 변환기, rot13 인코더, rot13 디코더, 카이사르 암호, 에니그마 기계, 아핀 암호, 비피드 암호, 베이컨 암호, rc4',
    heroTitle: 'ROT 13 & 모듈형 암호 파이프라인',
    heroSubtitle:
      '고전 암호와 스트림 암호를 왼쪽에서 오른쪽으로 연결하고 실시간 양방향 전파를 경험하세요.',
    gridTitle: '암호 및 인코딩 도구',
    seoBannerTitle: 'ROT 13 소개 — 무료 온라인 암호 인코딩 및 디코딩',
    intro:
      'ROT 13(13자리 회전)은 인터넷에서 가장 널리 알려진 문자 치환 암호입니다. 무료 온라인 ROT 13 도구를 사용하면 서버 전송 없이 브라우저에서 즉시 암호화 및 복호화할 수 있습니다.',
    whatIsTitle: 'ROT 13 인코딩이란?',
    whatIsBody:
      'ROT13은 각 라틴 문자를 알파벳 순서상 13자리 뒤의 문자로 바꿉니다. 영어 알파벳은 26자이므로 13자리 회전은 자기 자신이 역연산입니다. ROT5, ROT18, ROT47도 함께 지원합니다.',
    historyTitle: 'ROT 암호의 간략한 역사',
    historyBody:
      '카이사르 암호에서 유래한 ROT13은 1980년대 초 유즈넷(net.jokes 등)에서 비밀 키 없이 스포일러와 퍼즐 정답을 가리기 위해 대중화되었습니다.',
    clientSideTitle: '100% 브라우저 로컬 처리',
    clientSideBody:
      'rot-13.com의 모든 암호 연산은 브라우저 내 JavaScript로 로컬 실행됩니다. 평문과 키가 서버로 전송되거나 저장되지 않습니다.',
    supportedTitle: '지원되는 암호 및 도구',
    supportedIntro: '고전 암호부터 현대 스트림 암호까지 전용 인코더/디코더를 제공합니다:',
    cards: [
      {
        title: '카이사르 암호',
        bg: 'bg-[#fcc20f]',
        body: 'ROT13의 조상. 각 문자를 고정된 칸만큼 이동합니다. ROT13은 이동 값이 13인 카이사르 암호입니다.',
      },
      {
        title: '에니그마 기계',
        bg: 'bg-[#d77a7a]',
        body: '로터, 반사판, 플러그보드를 갖춘 Enigma I, M3, M4 온라인 시뮬레이터.',
      },
      {
        title: '아핀 암호',
        bg: 'bg-[#e6915d]',
        body: 'E(x) = (ax + b) mod 26 단일 치환 암호. 서로소 검증 및 자동 모듈러 역원 복호화 지원.',
      },
      {
        title: '비피드 암호',
        bg: 'bg-[#b3bd95]',
        body: '사용자 지정 키워드와 주기를 지원하는 5×5 폴리비우스 사각형 분획 암호.',
      },
      {
        title: '베이컨 암호',
        bg: 'bg-[#9ab6c8]',
        body: '1605년 스테가노그래피 암호로 5비트 이진 코드(A/B 또는 0/1)에 메시지를 숨깁니다.',
      },
      {
        title: 'RC4 스트림 암호',
        bg: 'bg-[#8c9ae0]',
        body: 'Text/Hex/Base64 키와 RC4-dropN을 지원하는 바이트 단위 대칭 스트림 암호.',
      },
    ],
    howItWorksTitle: '인코딩 vs 디코딩: 작동 방식',
    howItWorksBody:
      '인코딩은 평문을 암호문으로 바꾸고 디코딩은 원래 메시지를 복원합니다. 양방향 전파 덕분에 입력 또는 출력 중 어느 쪽을 수정해도 반대쪽이 실시간 업데이트됩니다.',
    howToTitle: 'ROT 13 인코더 & 디코더 사용법',
    howToSteps: [
      '홈 화면이나 메뉴에서 ROT 13 도구를 엽니다.',
      '입력 상자에 텍스트를 입력하거나 붙여넣습니다.',
      '암호화(encode) 또는 복호화(decode)를 선택합니다.',
      '양방향 전파로 즉시 업데이트되는 출력을 확인합니다.',
      '결과를 복사하거나 에니그마, 아핀, RC4 등으로 전환합니다.',
    ],
    tableTitle: '암호 한눈에 비교하기',
    tableHeaders: ['암호', '유형', '키 필요 여부', '적합한 용도'],
    tableRows: [
      ['ROT 13', '치환 암호', '아니오', '스포일러, 퍼즐, ROT13 변환'],
      ['카이사르', '치환 암호', '이동 값', '기초 암호 학습'],
      ['에니그마', '로터 기계', '로터 설정', '역사 학습 및 시뮬레이션'],
      ['아핀', '단일 치환', '승수 a, 이동 b', '모듈러 연산 학습'],
      ['비피드', '분획 암호', '키워드, 주기', '빈도 분산 학습'],
      ['베이컨', '스테가노그래피', '기호 매핑', '숨겨진 메시지'],
      ['RC4', '스트림 암호', '비밀 키', '대칭 스트림 암호 학습'],
    ],
    useCasesTitle: '주요 활용 사례',
    useCases: [
      'ROT13으로 스포일러와 퍼즐 정답 가리기.',
      'ROT13 디코더로 난독화된 텍스트 복원하기.',
      '카이사르 및 아핀 암호로 고전 암호학 실습하기.',
      'ARG 및 지오캐싱 퍼즐 풀기.',
      '에니그마 기계의 역사적 작동 원리 체험하기.',
      '베이컨 암호 스테가노그래피로 메시지 숨기기.',
      'RC4 도구로 대칭 스트림 암호 이해하기.',
    ],
    faqTitle: '자주 묻는 질문',
    faqs: [
      {
        q: 'ROT 13은 안전한 암호화인가요?',
        a: '아니요. ROT13은 암호학적 보안성이 전혀 없으며 스포일러 가리기나 교육용으로만 사용해야 합니다.',
      },
      {
        q: '입력한 텍스트가 서버로 전송되나요?',
        a: '아니요. 모든 연산은 브라우저에서 로컬로 실행되며 어떠한 데이터도 업로드되거나 저장되지 않습니다.',
      },
      {
        q: '인코딩한 내용을 다시 디코딩할 수 있나요?',
        a: '네. ROT13은 인코딩과 디코딩이 동일하며, 다른 암호도 동일한 설정으로 디코딩 모드를 사용하면 복원됩니다.',
      },
    ],
    getStartedTitle: '지금 ROT 13 시작하기',
    getStartedBody:
      '원하는 암호를 선택하고 텍스트를 입력하면 즉시 변환됩니다. 가입 없이 무료로 100% 브라우저에서 실행됩니다.',
  },
  it: {
    metaTitle: 'ROT 13 — Pipeline Modulare di Cifratura e Codifica | rot-13.com',
    metaDescription:
      'Pipeline modulare gratuita lato client per ROT13, Macchina Enigma, Cifrario Affine, Bifido, Bacone e RC4 con propagazione bidirezionale in tempo reale.',
    metaKeywords:
      'rot13, rot 13, traduttore rot13, codificatore rot13, decodificatore rot13, cifrario di cesare, macchina enigma online, cifrario affine, cifrario bifido, cifrario di bacone, rc4',
    heroTitle: 'ROT 13 & Pipeline Modulare di Cifratura',
    heroSubtitle:
      'Concatena cifrari classici e a flusso da sinistra a destra con propagazione bidirezionale istantanea.',
    gridTitle: 'Strumenti di Cifratura e Codifica',
    seoBannerTitle: 'Informazioni su ROT 13 — Codifica e Decodifica Online Gratis',
    intro:
      'ROT 13 (ruota di 13 posizioni) è uno dei cifrari a sostituzione più celebri di internet. Il nostro strumento gratuito consente di codificare e decodificare testo all’istante nel browser, senza inviare dati a nessun server.',
    whatIsTitle: 'Cos’è la codifica ROT 13?',
    whatIsBody:
      'ROT13 sostituisce ogni lettera latina con la lettera situata 13 posizioni più avanti. Poiché l’alfabeto inglese ha 26 lettere, applicare ROT13 due volte restituisce il testo originale. Supportiamo anche ROT5, ROT18 e ROT47.',
    historyTitle: 'Breve storia del cifrario ROT',
    historyBody:
      'Derivato dal cifrario di Cesare, ROT13 si diffuse su Usenet nei primi anni ’80 (su net.jokes) per nascondere spoiler e soluzioni di enigmi senza chiave segreta.',
    clientSideTitle: 'Elaborazione 100% lato client',
    clientSideBody:
      'La privacy è al centro del progetto: ogni operazione su rot-13.com avviene localmente in JavaScript. Testi e chiavi non lasciano mai il tuo dispositivo.',
    supportedTitle: 'Cifrari e strumenti supportati',
    supportedIntro:
      'La nostra pipeline modulare include cifrari classici e moderni con modalità dedicate di codifica e decodifica:',
    cards: [
      {
        title: 'Cifrario di Cesare',
        bg: 'bg-[#fcc20f]',
        body: 'L’antenato di ROT13. Sposta ogni lettera di un numero fisso di posizioni.',
      },
      {
        title: 'Macchina Enigma',
        bg: 'bg-[#d77a7a]',
        body: 'Simulatore Enigma I, M3 e M4 con rotori, riflettore e pannello a prese.',
      },
      {
        title: 'Cifrario Affine',
        bg: 'bg-[#e6915d]',
        body: 'Sostituzione monoalfabetica E(x) = (ax + b) mod 26 con inverso modulare automatico.',
      },
      {
        title: 'Cifrario Bifido',
        bg: 'bg-[#b3bd95]',
        body: 'Cifrario a frazionamento basato sul quadrato di Polibio 5×5 con parola chiave e periodo.',
      },
      {
        title: 'Cifrario di Bacone',
        bg: 'bg-[#9ab6c8]',
        body: 'Cifrario steganografico del 1605 che codifica le lettere in 5 bit (A/B o 0/1).',
      },
      {
        title: 'Cifrario a Flusso RC4',
        bg: 'bg-[#8c9ae0]',
        body: 'Cifrario a flusso simmetrico con chiavi Testo/Hex/Base64 e opzione RC4-dropN.',
      },
    ],
    howItWorksTitle: 'Codifica vs Decodifica: come funziona',
    howItWorksBody:
      'La codifica trasforma il testo in chiaro in testo cifrato; la decodifica inverte il processo. Con la propagazione bidirezionale puoi modificare Input o Output in tempo reale.',
    howToTitle: 'Come usare il codificatore e decodificatore ROT 13',
    howToSteps: [
      'Apri lo strumento ROT 13 dalla home o dal menu.',
      'Digita o incolla il testo nella casella Input.',
      'Scegli codifica o decodifica.',
      'Osserva l’Output aggiornarsi istantaneamente.',
      'Copia il risultato o passa a Enigma, Affine o RC4.',
    ],
    tableTitle: 'Confronto rapido dei cifrari',
    tableHeaders: ['Cifrario', 'Tipo', 'Chiave richiesta', 'Ideale per'],
    tableRows: [
      ['ROT 13', 'Sostituzione', 'No', 'Spoiler, enigmi, ROT13 online'],
      ['Cesare', 'Sostituzione', 'Scorrimento', 'Apprendimento e sostituzione semplice'],
      ['Enigma', 'Macchina a rotori', 'Impostazioni rotori', 'Storia e simulazione'],
      ['Affine', 'Monoalfabetico', 'Moltiplicatore a, shift b', 'Aritmetica modulare'],
      ['Bifido', 'A frazionamento', 'Parola chiave, periodo', 'Diffusione delle frequenze'],
      ['Bacone', 'Steganografico', 'Mappa simboli', 'Messaggi nascosti'],
      ['RC4', 'Cifrario a flusso', 'Chiave segreta', 'Studio della cifratura simmetrica'],
    ],
    useCasesTitle: 'Casi d’uso comuni',
    useCases: [
      'Nascondere spoiler e soluzioni di enigmi con ROT 13.',
      'Decodificare testo offuscato con un decodificatore ROT13.',
      'Imparare la crittografia classica con Cesare e Affine.',
      'Risolvere enigmi di geocaching e ARG.',
      'Studiare il funzionamento storico della Macchina Enigma.',
      'Nascondere messaggi con la steganografia del cifrario di Bacone.',
      'Comprendere i cifrari a flusso simmetrici con RC4.',
    ],
    faqTitle: 'Domande frequenti',
    faqs: [
      {
        q: 'ROT 13 è una cifratura sicura?',
        a: 'No. ROT13 non offre alcuna sicurezza crittografica ed è adatto solo a spoiler, enigmi e didattica.',
      },
      {
        q: 'Questo strumento invia il mio testo a un server?',
        a: 'No. Tutto viene eseguito localmente nel browser. Nessun dato viene caricato o salvato.',
      },
      {
        q: 'Posso decodificare ciò che ho codificato?',
        a: 'Sì. Per ROT13 codifica e decodifica coincidono; per gli altri cifrari usa la modalità decodifica con le stesse impostazioni.',
      },
    ],
    getStartedTitle: 'Inizia subito con ROT 13',
    getStartedBody:
      'Scegli un cifrario, inserisci il testo e guarda il risultato all’istante. Gratuito, senza registrazione e 100% locale.',
  },
};
