import type { Lang } from '../ui';

export interface ToolDeepDiveSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    title: string;
    body: string;
  };
}

export interface ToolDeepDive {
  heading: string;
  paragraphs: string[];
  sections?: ToolDeepDiveSection[];
  faq?: Array<{ q: string; a: string }>;
}

export const TOOL_DEEP_DIVES: Record<string, Record<Lang, ToolDeepDive>> = {
  rot13: {
    en: {
      heading: 'What Is ROT 13? A Free Online ROT13 Translator for Encoding & Decoding',
      paragraphs: [
        'ROT 13 (short for "rotate by 13 places") is one of the simplest and most recognizable letter-substitution ciphers ever created. It replaces each Latin letter with the letter located 13 positions after it in the 26-letter alphabet, wrapping around from Z back to A. Because 13 is exactly half of 26, ROT13 is mathematically self-inverse: applying the exact same ROT13 transformation twice returns the original plaintext. That unique property is why a single rot13 translator handles both rot13 online encoder and rot13 online decoder workflows with zero configuration.',
        'Everything on this page executes 100% client-side in your browser using JavaScript. Your text is never transmitted to a remote server, logged in a database, or inspected by analytics scripts. Whether you are concealing a movie spoiler, checking a geocaching puzzle clue, or testing a multi-stage cipher pipeline, our bidirectional workspace updates output instantaneously as you type—and lets you edit either Input or Output directly.',
      ],
      sections: [
        {
          heading: 'ROT 13 Alphabet Mapping Table',
          paragraphs: [
            'The mapping below pairs the first half of the English alphabet (A–M) directly with the second half (N–Z). Reading left-to-right encodes plaintext; reading right-to-left decodes ciphertext. Lowercase letters follow the exact same rule (a–m ↔ n–z), preserving the original casing of every word.',
          ],
          table: {
            headers: ['Plain (A–M)', 'ROT13 (N–Z)', 'Plain (N–Z)', 'ROT13 (A–M)'],
            rows: [
              ['A', 'N', 'N', 'A'],
              ['B', 'O', 'O', 'B'],
              ['C', 'P', 'P', 'C'],
              ['D', 'Q', 'Q', 'D'],
              ['E', 'R', 'R', 'E'],
              ['F', 'S', 'S', 'F'],
              ['G', 'T', 'T', 'G'],
              ['H', 'U', 'U', 'H'],
              ['I', 'V', 'V', 'I'],
              ['J', 'W', 'W', 'J'],
              ['K', 'X', 'X', 'K'],
              ['L', 'Y', 'Y', 'L'],
              ['M', 'Z', 'Z', 'M'],
            ],
          },
        },
        {
          heading: 'How ROT13 Relates to ROT5, ROT18, and ROT47',
          paragraphs: [
            'Standard ROT13 leaves numbers, spaces, and punctuation unchanged. When you need to obfuscate digits or special symbols as well, our ROT13 brick lets you switch between four classic rotation variants directly from the settings panel:',
          ],
          table: {
            headers: ['Variant', 'Character Set', 'Shift', 'Self-Inverse?'],
            rows: [
              ['ROT13', 'Latin letters A–Z, a–z (26 chars)', '13', 'Yes'],
              ['ROT5', 'Digits 0–9 (10 chars)', '5', 'Yes'],
              ['ROT18', 'Letters (ROT13) + Digits (ROT5)', '13 / 5', 'Yes'],
              ['ROT47', 'Printable ASCII 33–126 (94 chars)', '47', 'Yes'],
            ],
          },
        },
        {
          heading: 'History & Internet Culture',
          paragraphs: [
            'ROT13 is a direct descendant of the ancient Caesar cipher, in which Julius Caesar shifted letters by 3 positions to obscure military correspondence. In the early 1980s, ROT13 became a beloved convention across Usenet newsgroups—especially net.jokes, rec.puzzles, and rec.arts.movies. Posters used it not to defeat serious eavesdroppers, but as a courteous speed bump: readers had to deliberately decode a message before seeing a punchline, trivia answer, or plot twist.',
            'Because early newsreaders added a built-in ROT13 command, millions of engineers, students, and hobbyists encountered ROT13 as their very first cipher. Today it still appears in geocaching mystery caches, alternate reality games (ARGs), introductory programming assignments, capture-the-flag (CTF) warm-up puzzles, and classic Easter eggs across software ecosystems.',
          ],
        },
        {
          heading: 'Step-by-Step: Using This ROT13 Encoder & Decoder',
          paragraphs: [
            'Use the interactive pipeline above to convert text immediately or combine ROT13 with additional ciphers and byte encoders:',
          ],
          bullets: [
            'Type or paste text into the Input box—standard English text like "Hello, World!" immediately becomes "Uryyb, Jbeyq!".',
            'Switch the Variant dropdown between ROT13, ROT5, ROT18, and ROT47 depending on whether digits or ASCII symbols should be rotated.',
            'Toggle between Encode and Decode, or simply edit the Output box directly to reverse-propagate back into Input.',
            'Inspect raw bytes by changing the Output format selector to Hex, Base64, Binary, or Decimal.',
            'Click the + connector button (or press Ctrl+K) to chain ROT13 with Affine, Bifid, Bacon, Enigma, or RC4, then click Share to copy a bookmarkable URL.',
          ],
        },
        {
          heading: 'Security Considerations & Limitations',
          paragraphs: [
            'ROT13 provides zero cryptographic security. There is no secret key, only one fixed rotation of 13, and anyone who recognizes ROT13—or pastes it into a decoder—recovers the original message in less than a second. Even if someone were unaware of the algorithm, basic letter-frequency analysis reveals it immediately.',
            'Never use ROT13, ROT5, ROT18, or ROT47 to store passwords, API tokens, personal data, or confidential communications. Reserve them strictly for spoiler hiding, puzzles, classroom demonstrations, and playful text obfuscation.',
          ],
        },
      ],
      faq: [
        {
          q: 'What is ROT13 and how does it work?',
          a: 'ROT13 ("rotate by 13 places") substitutes each Latin letter with the letter 13 positions later in the 26-letter alphabet, wrapping from Z back to A. Because 13 is half of 26, applying ROT13 twice returns the original text, so encoding and decoding use the exact same step.',
        },
        {
          q: 'Is ROT13 secure enough for passwords or sensitive data?',
          a: 'No. ROT13 has no secret key and provides zero cryptographic security. Anyone can decode it instantly. Never use it for passwords, API tokens, or confidential data; use modern encryption instead.',
        },
        {
          q: 'How do I decode ROT13 text?',
          a: 'Paste the ROT13 ciphertext into the tool and run it through the decoder (or the same encoder, since ROT13 is self-inverse). The original plaintext appears immediately, entirely in your browser.',
        },
        {
          q: 'Why is ROT13 its own inverse?',
          a: 'Because shifting by 13 twice equals a full 26-letter rotation, which lands back on the starting letter. That makes one ROT13 pass both encode and decode.',
        },
        {
          q: 'Does ROT13 change numbers, spaces, or punctuation?',
          a: 'Standard ROT13 only rotates A–Z and a–z. Digits, spaces, punctuation, and emoji stay unchanged. Use ROT18 or ROT47 if you need digits or symbols rotated too.',
        },
        {
          q: "What's the difference between ROT13 and the Caesar cipher?",
          a: 'ROT13 is a specific Caesar cipher with a fixed shift of 13. The classic Caesar cipher historically used a shift of 3, and Caesar ciphers can use any shift value.',
        },
        {
          q: 'Where is ROT13 commonly used?',
          a: 'Hiding movie spoilers, forum punchlines, geocaching puzzle clues, ARG hints, CTF warm-ups, and introductory programming lessons — anywhere you want a casual "speed bump" rather than real secrecy.',
        },
        {
          q: 'Does rot-13.com send my text to a server?',
          a: 'Never. All encoding and decoding runs 100% client-side in your browser with JavaScript; nothing is transmitted, logged, or stored.',
        },
        {
          q: 'What are ROT5, ROT18, and ROT47?',
          a: 'Rotation variants supported by the tool: ROT5 rotates digits 0–9, ROT18 combines ROT13 (letters) with ROT5 (digits), and ROT47 rotates all 94 printable ASCII characters. Like ROT13, each is self-inverse.',
        },
        {
          q: 'Can I edit the output directly to reverse the transformation?',
          a: 'Yes. The bidirectional workspace updates both input and output as you type, so editing the output box reverse-propagates back into the input instantly.',
        },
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
        'The Enigma machine is the most famous electro-mechanical cipher device in history. Patented by German engineer Arthur Scherbius in 1918 and widely deployed during World War II, Enigma scrambled plaintext through a chain of rotating wired wheels (rotors), a plugboard (Steckerbrett), and a fixed reflector (Umkehrwalze). Unlike static substitution ciphers where A always becomes the same letter, every keypress stepped the rotors forward and produced a brand-new substitution alphabet.',
        'Our browser-based simulator faithfully reproduces Enigma I (Wehrmacht 3-rotor), Kriegsmarine M3 (3-rotor with naval wheels VI–VIII), and the 4-rotor Kriegsmarine M4 (used on U-boats with thin reflectors B-thin and C-thin). All calculations run locally in JavaScript so your settings and messages never leave your device.',
      ],
      sections: [
        {
          heading: 'Signal Path Through an Enigma Machine',
          paragraphs: [
            'When an operator presses a key, electrical current follows a symmetric round-trip path through every configured component. Because the reflector bounces current back along a different wire of the same rotor stack, the entire machine is an involution—meaning encryption and decryption are identical operations when started from the same key settings.',
          ],
          bullets: [
            'Keyboard → Plugboard (Steckerbrett): swaps up to 10 configured letter pairs before entering the rotors.',
            'Right Rotor → Middle Rotor → Left Rotor (plus 4th Greek wheel Beta/Gamma on M4): each wheel applies a scrambled 26-letter internal wiring shifted by its current position and ring setting.',
            'Reflector (Umkehrwalze): pairs every letter with a different letter and sends the signal back through the rotors in reverse order.',
            'Return path: Left → Middle → Right → Plugboard → Lampboard, lighting up the encrypted (or decrypted) character.',
          ],
        },
        {
          heading: 'Authentic Stepping & Double-Stepping Mechanics',
          paragraphs: [
            'Before each letter is enciphered, the right-hand rotor advances by one position. Each rotor carries one or more turnover notches; when the right rotor crosses its notch, it engages the middle rotor. Because of the mechanical pawl design in real Enigma hardware, when the middle rotor itself rests on its own turnover notch, pressing the next key advances both the middle and left rotors simultaneously—a famous quirk known as double-stepping. Our simulator reproduces this exact behavior so test vectors like "AAAAA" → "BDZGO" (Enigma I, Rotors I-II-III, Reflector B, Rings AAA, Positions AAA) match historical machines letter for letter.',
          ],
        },
        {
          heading: 'Key Settings Explained',
          paragraphs: [
            'To decrypt an Enigma message successfully, the recipient must match every setting used during encryption:',
          ],
          table: {
            headers: ['Setting', 'Role', 'Impact on Output'],
            rows: [
              ['Model (I, M3, M4)', 'Selects rotor & reflector set', 'M4 adds a non-stepping 4th Greek wheel and thin reflector'],
              ['Rotor Order', 'Chooses which wheels sit in each slot', 'Defines the internal wiring permutations'],
              ['Ring Settings (Ringstellung)', 'Offsets wiring relative to alphabet ring', 'Shifts turnover notch alignment and internal wiring'],
              ['Start Positions (Grundstellung)', 'Initial visible letter on each rotor', 'Determines the starting substitution alphabet'],
              ['Plugboard (Steckerbrett)', 'Swaps pairs of letters (e.g. "AB CD")', 'Multiplies the astronomical keyspace dramatically'],
            ],
          },
        },
        {
          heading: 'How Enigma Was Broken at Bletchley Park',
          paragraphs: [
            'Despite having roughly 158 quintillion possible daily configurations, Enigma had fatal mathematical and operational weaknesses. First, Polish cryptanalysts Marian Rejewski, Jerzy Różycki, and Henryk Zygalski exploited repeated message keys in the 1930s. During World War II, Alan Turing, Gordon Welchman, and the team at Bletchley Park built the electro-mechanical Bombe to automate key discovery.',
            'Crucially, Enigma’s reflector guaranteed that a letter could never encrypt to itself. Combined with predictable military phrasing ("cribs" such as weather reports), analysts could eliminate millions of rotor settings rapidly. Today, Enigma remains an extraordinary monument to classical cryptography, mathematics, and early computing.',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the Enigma machine?',
          a: 'The Enigma machine is a famous electro-mechanical cipher device patented by Arthur Scherbius in 1918 and used extensively by Nazi Germany during World War II. It scrambles plaintext through rotors, a plugboard (Steckerbrett), and a reflector, producing a different substitution alphabet on every keypress.',
        },
        {
          q: 'How does an Enigma machine work?',
          a: "Pressing a key sends current through the plugboard, then through a chain of rotors to a reflector and back again, lighting a lampboard letter. Each keypress steps the rotors forward, so the substitution changes constantly—unlike simple ciphers where one letter always maps to the same substitute.",
        },
        {
          q: "Why can't an Enigma letter encrypt to itself?",
          a: "The reflector always wires each input contact to a different output contact, and the return path is symmetric. This mathematical property guaranteed that no letter ever encrypted to itself—a weakness cryptanalysts at Bletchley Park exploited.",
        },
        {
          q: 'What are Enigma rotors and what do ring settings do?',
          a: 'Rotors are wired wheels that apply scrambled letter permutations. Ring settings (Ringstellung) offset the rotor wiring relative to the alphabet ring, shifting where turnover notches land and changing the internal substitution for every letter.',
        },
        {
          q: 'What is the plugboard (Steckerbrett)?',
          a: 'The plugboard swaps pairs of letters before and after the rotor stack—for example "AB" swaps A↔B. Up to 10 pairs can be configured, and no letter may appear in more than one pair. It massively multiplies Enigma\u2019s keyspace.',
        },
        {
          q: 'What is the difference between Enigma I, M3, and M4?',
          a: 'Enigma I is the standard Wehrmacht 3-rotor model. M3 is the Kriegsmarine 3-rotor naval version with wheels VI–VIII. M4 is the 4-rotor U-boat model, adding a non-stepping Greek wheel (Beta or Gamma) and a thin reflector (B-thin or C-thin) for extra security.',
        },
        {
          q: 'Is Enigma still secure today?',
          a: 'No. Enigma was broken during World War II at Bletchley Park and can be brute-forced instantly on modern hardware. Use our simulator strictly for historical study, education, CTF puzzles, and classical cryptography demonstrations—not for real secrets.',
        },
        {
          q: 'Why does "AAAAA" encrypt to "BDZGO"?',
          a: 'With Enigma I, Rotors I–II–III, Reflector B, rings AAA, start positions AAA, and an empty plugboard, the right rotor steps to B, C, D, E, F across five letters. This reproduces the well-known historical test vector "BDZGO" letter for letter.',
        },
        {
          q: 'How do I decrypt an Enigma message?',
          a: 'Decryption is identical to encryption: set the simulator to exactly the same model, rotor order, ring settings, start positions, reflector, and plugboard pairs used during encryption, then type the ciphertext. Because of the reflector\u2019s symmetry, the original plaintext lights up.',
        },
        {
          q: 'Does my Enigma data leave my browser?',
          a: 'Never. Every rotor calculation, plugboard swap, and reflector mapping runs locally in JavaScript inside your browser. Your settings and messages are never transmitted to a server, logged, or stored.',
        },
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
      heading: 'Affine Cipher Formula E(x) = (ax + b) mod 26 & Modular Inverse Guide',
      paragraphs: [
        'The Affine cipher is a classic monoalphabetic substitution cipher rooted in modular arithmetic. Instead of merely shifting each letter forward by a constant amount like the Caesar cipher, the Affine cipher multiplies each letter’s numeric position by a multiplier a, adds a shift b, and wraps the result modulo 26. This simple linear equation introduces students and puzzle enthusiasts to greatest common divisors, coprime integers, and modular multiplicative inverses.',
        'Our free online affine cipher encoder and decoder runs 100% in your browser. Simply select a valid multiplier a, choose a shift b between 0 and 25, and watch your plaintext encrypt or decrypt in real time with bidirectional propagation.',
      ],
      sections: [
        {
          heading: 'Encryption and Decryption Formulas',
          paragraphs: [
            'First, assign each Latin letter a numeric value from 0 to 25 (A = 0, B = 1, ..., Z = 25). Encryption and decryption are then defined by two complementary modular equations:',
          ],
          callout: {
            title: 'Affine Cipher Equations',
            body: 'Encrypt: E(x) = (a · x + b) mod 26  |  Decrypt: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: 'Why Multiplier (a) Must Be Coprime with 26',
          paragraphs: [
            'For decryption to recover a unique original letter, every plaintext letter must map to a distinct ciphertext letter (a bijection). That happens if and only if gcd(a, 26) = 1—meaning a cannot share a factor of 2 or 13 with 26. Therefore, only 12 integers between 1 and 25 are valid multipliers, each paired with its unique modular multiplicative inverse a⁻¹ modulo 26:',
          ],
          table: {
            headers: ['Multiplier (a)', 'Inverse (a⁻¹ mod 26)', 'Check (a · a⁻¹ mod 26)'],
            rows: [
              ['1', '1', '1 mod 26 = 1'],
              ['3', '9', '27 mod 26 = 1'],
              ['5', '21', '105 mod 26 = 1'],
              ['7', '15', '105 mod 26 = 1'],
              ['9', '3', '27 mod 26 = 1'],
              ['11', '19', '209 mod 26 = 1'],
              ['15', '7', '105 mod 26 = 1'],
              ['17', '23', '391 mod 26 = 1'],
              ['19', '11', '209 mod 26 = 1'],
              ['21', '5', '105 mod 26 = 1'],
              ['23', '17', '391 mod 26 = 1'],
              ['25', '25', '625 mod 26 = 1'],
            ],
          },
        },
        {
          heading: 'Special Cases: Caesar & Atbash Ciphers',
          paragraphs: [
            'The Affine cipher cleanly generalizes two older classical ciphers. Setting a = 1 collapses the formula to E(x) = (x + b) mod 26, which is the standard Caesar cipher (and ROT13 when a = 1, b = 13). Setting a = 25 and b = 25 produces E(x) = (−x − 1) mod 26, which reverses the alphabet completely (A ↔ Z, B ↔ Y)—the famous Atbash cipher.',
          ],
        },
        {
          heading: 'Worked Walkthrough: Encrypting "AFFINE"',
          paragraphs: [
            'Using the default preset key a = 5 and b = 8, each letter transforms step by step: A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C). Thus "AFFINE" encrypts to "IHHWVC". To decrypt, multiply by a⁻¹ = 21 and subtract 8 modulo 26.',
          ],
        },
        {
          heading: 'Cryptanalysis & Keyspace Size',
          paragraphs: [
            'Because there are only 12 valid multipliers a and 26 possible shifts b, the Affine cipher has a tiny keyspace of 12 × 26 = 312 keys (311 excluding the trivial identity key a = 1, b = 0). A computer can test every single key in microseconds, and a human cryptanalyst can solve it by identifying the two most frequent letters in the ciphertext and solving a system of two linear congruences. Use the Affine cipher for education, math demonstrations, and puzzles—never for sensitive information.',
          ],
        },
      ],
      faq: [
        { q: 'What is the Affine cipher encryption formula?', a: 'E(x) = (a·x + b) mod 26, where x is the plaintext letter index (A=0 … Z=25), a is the multiplier (must be coprime with 26), and b is the additive shift. Our tool applies this formula automatically.' },
        { q: 'How do I find the modular inverse of a mod 26?', a: 'Find the number a⁻¹ such that (a × a⁻¹) mod 26 = 1. For small values you can search multiples of a until one is 1 more than a multiple of 26 (e.g. 5 × 21 = 105 = 4 × 26 + 1, so 5⁻¹ = 21); for larger values use the extended Euclidean algorithm. Only coprime a values have an inverse.' },
        { q: 'How do I decrypt an Affine cipher without knowing the key?', a: 'Try all 12 valid coprime multipliers × 26 shifts = 312 possible keys (brute force), or use frequency analysis by matching the two most frequent ciphertext letters to common plaintext letters and solving the resulting linear congruences.' },
        { q: 'Does the Affine cipher preserve uppercase, lowercase, and punctuation?', a: 'Yes. Non-alphabetic characters such as spaces, digits, and punctuation are left unchanged, and letter case is preserved.' },
        { q: 'Can the shift b be negative or larger than 25?', a: 'Because everything is modulo 26, any integer b works—negative values and values above 25 wrap around, so b = -1 is equivalent to b = 25. Our tool accepts b from 0 to 25.' },
        { q: 'What happens if a is not coprime with 26?', a: 'Multiple plaintext letters collide into the same ciphertext letter, making unique decryption impossible. Our tool restricts a to the 12 valid coprime values.' },
        { q: 'How many possible keys does the Affine cipher have?', a: 'Exactly 12 × 26 = 312 total keys, including the trivial identity transformation (a = 1, b = 0).' },
        { q: 'How do I recover Caesar or ROT13 using Affine?', a: 'Set multiplier a = 1 and choose your desired shift b (for ROT13, set a = 1 and b = 13).' },
        { q: 'Is the Affine cipher secure?', a: 'No. With only 312 keys and preserved letter frequencies, it can be broken instantly by brute force or frequency analysis.' },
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
      heading: 'Bifid Cipher & 5×5 Polybius Square Fractionation Guide',
      paragraphs: [
        'Invented around 1901 by French amateur cryptographer Félix Delastelle, the Bifid cipher is one of the most ingenious pencil-and-paper ciphers ever designed. It combines two classical cryptographic principles—substitution via a 5×5 Polybius square and transposition via fractionation—to scatter the identity of each plaintext letter across two different ciphertext letters.',
        'Our free online Bifid cipher encoder and decoder runs entirely in your browser, letting you experiment with custom keywords, adjustable period lengths, custom 25-character Polybius alphabets, and non-letter handling (keep in place or ignore) with live bidirectional updates.',
      ],
      sections: [
        {
          heading: 'How Bifid Encryption Works Step by Step',
          paragraphs: [
            'The Bifid cipher transforms a block of letters (whose length equals the chosen Period) in four straightforward steps:',
          ],
          bullets: [
            'Step 1 (Grid Setup): Build a 5×5 Polybius square containing 25 letters (typically merging I and J into one cell). Any optional keyword is placed first without duplicate letters, followed by the remaining unused letters of the alphabet.',
            'Step 2 (Coordinate Lookup): Replace every letter in the block with its (row, column) coordinate from 1 to 5. Write all row coordinates on one line and all column coordinates directly underneath.',
            'Step 3 (Fractionation & Reading Across): Concatenate the entire row line followed by the entire column line into one flat stream of digits, then split that stream into consecutive pairs.',
            'Step 4 (Reverse Lookup): Convert each new (row, column) digit pair back into a letter using the same 5×5 Polybius square.',
          ],
        },
        {
          heading: 'Default 5×5 Polybius Square (I/J Merged)',
          paragraphs: [
            'When no keyword is entered, the standard alphabetical grid below is used. Entering a keyword like "CRYPTO" places C, R, Y, P, T, O at the top-left of the square before filling in the remaining letters.',
          ],
          table: {
            headers: ['Row / Col', '1', '2', '3', '4', '5'],
            rows: [
              ['1', 'A', 'B', 'C', 'D', 'E'],
              ['2', 'F', 'G', 'H', 'I/J', 'K'],
              ['3', 'L', 'M', 'N', 'O', 'P'],
              ['4', 'Q', 'R', 'S', 'T', 'U'],
              ['5', 'V', 'W', 'X', 'Y', 'Z'],
            ],
          },
        },
        {
          heading: 'Choosing the Period Length',
          paragraphs: [
            'The Period determines how many letters are fractionated together before recombining rows and columns. A period of 5 breaks the message into 5-letter groups, making manual work manageable and limiting error propagation if a single letter is mistyped during transmission. Setting Period to 0 processes the entire message as a single block, maximizing diffusion across the whole text. Remember that both sender and receiver must use the exact same Period and keyword to decrypt accurately.',
          ],
        },
        {
          heading: 'Why Fractionation Improves Classical Security',
          paragraphs: [
            'Simple substitution ciphers like Caesar and Affine preserve single-letter frequencies: the most common letter in the ciphertext almost certainly represents E or T. Because Bifid splits each letter into two coordinates and pairs them with coordinates from completely different positions in the block, every ciphertext letter depends on two different plaintext characters. This dramatically flattens single-letter frequency distributions, forcing cryptanalysts to rely on much harder digraph analysis and simulated annealing.',
            'Still, the Bifid cipher should never be used to protect sensitive modern data. Modern computers can break short-period Bifid messages with statistical search algorithms, so treat it as a rich educational cipher and a favorite tool for puzzle designers and escape rooms.',
          ],
        },
      ],
      faq: [
        { q: 'Why does the Polybius square merge I and J?', a: 'A 5×5 grid has 25 cells while the English alphabet has 26 letters. Merging I and J into one cell is the classic convention so every letter fits cleanly into a single square.' },
        { q: 'What does Period mean in Bifid?', a: 'The Period is the block size: how many letters are fractionated together before the coordinates are recombined. A period of 5 mixes letters in blocks of 5; Period 0 treats the whole message as one single block.' },
        { q: 'What does Period = 0 mean?', a: 'Setting Period to 0 applies Bifid fractionation across the entire message as one single block instead of chunking it into smaller groups.' },
        { q: 'Who invented the Bifid cipher?', a: 'French cryptographer Félix Delastelle invented the Bifid cipher around 1901, along with the related Trifid and Four-square ciphers.' },
        { q: 'How does Bifid compare to the Trifid cipher?', a: 'Bifid uses a 2D 5×5 grid (2 coordinates per letter), while Trifid extends the same fractionation idea to a 3D 3×3×3 cube (3 coordinates per letter).' },
        { q: 'Do sender and receiver need the same keyword and period?', a: 'Yes. Decryption requires the exact same 5×5 Polybius square (keyword), the same Period, and the same I/J convention; otherwise decryption produces unreadable text.' },
        { q: 'Is Bifid the same as the Polybius square cipher?', a: 'No. Polybius replaces each letter with its own coordinate pair (ciphertext twice as long). Bifid uses the same square but adds fractionation—row and column lines are concatenated and regrouped into new pairs—so ciphertext length matches plaintext.' },
        { q: 'Can Bifid be broken without the keyword?', a: 'Without the keyword you must search over possible 5×5 squares, which needs a longer message and a much heavier search than a period sweep. With the keyword known, Bifid can still be broken by frequency and digraph analysis plus simulated annealing.' },
        { q: 'Is the Bifid cipher secure enough for modern data?', a: 'No. Bifid is a historical, educational cipher. Modern computers can break short-period Bifid messages with statistical search algorithms; use it for learning and puzzles, not sensitive data.' },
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
      heading: "Bacon's Biliteral Cipher — 5-Bit Binary Steganography Guide",
      paragraphs: [
        "Created by Sir Francis Bacon in 1605, Bacon's cipher (also known as the Baconian or biliteral cipher) is one of the earliest documented binary encodings in Western history. Rather than scrambling letters into other letters directly, Bacon represented every letter of the alphabet as a unique 5-character string built from only two distinct symbols—traditionally A and B, or equivalently 0 and 1.",
        "Our free online Bacon cipher encoder and decoder executes 100% locally in your browser. Switch seamlessly between the classic 24-letter alphabet (where I=J and U=V) and the modern 26-letter alphabet, toggle between A/B and 0/1 symbols, and reverse-propagate any 5-symbol ciphertext back into plaintext instantaneously.",
      ],
      sections: [
        {
          heading: 'How Bacon Achieved Steganography in Print',
          paragraphs: [
            "Bacon's true breakthrough was not the binary alphabet itself, but how he hid it in plain sight. In the 17th century, printers could set an ordinary-looking cover message using two slightly different typefaces—one representing A (for example, upright Roman type) and the other representing B (for example, slightly sloped Italic type). A casual reader saw only an innocent paragraph, while a knowing recipient extracted the 5-bit typeface sequence and decoded a completely different secret message hidden underneath.",
            'This technique is the classic textbook example of steganography: concealing the very existence of a message rather than merely making its contents unreadable. Today, puzzle creators hide Bacon codes using uppercase/lowercase letters, two Unicode whitespace characters, bold/regular formatting, or alternating colors.',
          ],
        },
        {
          heading: '26-Letter Modern vs 24-Letter Classic Variant',
          paragraphs: [
            'In Elizabethan English, the letters I/J and U/V were often interchangeable, yielding a 24-letter alphabet (indices 0–23). Modern puzzles usually prefer the full 26-letter alphabet (indices 0–25) so every letter gets a distinct 5-bit code. Because 2⁵ = 32, both variants fit comfortably inside five binary bits:',
          ],
          table: {
            headers: ['Letter', '26-Letter (A/B)', '26-Letter (0/1)', 'Letter', '26-Letter (A/B)'],
            rows: [
              ['A', 'AAAAA', '00000', 'N', 'ABBAA'],
              ['B', 'AAAAB', '00001', 'O', 'ABBAB'],
              ['C', 'AAABA', '00010', 'P', 'ABBBA'],
              ['D', 'AAABB', '00011', 'Q', 'ABBBB'],
              ['E', 'AABAA', '00100', 'R', 'BAAAA'],
              ['F', 'AABAB', '00101', 'S', 'BAAAB'],
              ['G', 'AABBA', '00110', 'T', 'BAABA'],
              ['H', 'AABBB', '00111', 'U', 'BAABB'],
              ['I', 'ABAAA', '01000', 'V', 'BABAA'],
              ['J', 'ABAAB', '01001', 'W', 'BABAB'],
              ['K', 'ABABA', '01010', 'X', 'BABBA'],
              ['L', 'ABABB', '01011', 'Y', 'BABBB'],
              ['M', 'ABBAA', '01100', 'Z', 'BBAAA'],
            ],
          },
        },
        {
          heading: 'Encoding, Decoding & Security Limitations',
          paragraphs: [
            'When decoding, whitespace between 5-character groups is ignored, so "AAAAA AAAAB" and "AAAAAAAAAB" both decode cleanly to "AB". However, Bacon’s cipher is a fixed encoding without a secret key. Anyone who recognizes the two-symbol pattern (or suspects a binary steganographic encoding) can recover the plaintext immediately using the standard lookup table. Use Bacon’s cipher for geocaching, ARGs, cryptography history lessons, and creative puzzles—never for protecting private or confidential data.',
          ],
        },
      ],
      faq: [
        { q: 'Why does Bacon’s cipher use 5 symbols per letter?', a: 'Five binary bits can represent 2⁵ = 32 distinct values, which is the smallest power of two capable of encoding a 24- or 26-letter alphabet.' },
        { q: 'What is the difference between the 24-letter and 26-letter variants?', a: 'The classic 1605 24-letter variant merges I with J and U with V. The modern 26-letter variant gives every English letter its own unique 5-bit code.' },
        { q: 'Can I use 0 and 1 instead of A and B?', a: 'Yes. Toggle the Symbols control in the brick settings to switch between A/B and 0/1 output seamlessly.' },
        { q: 'Is Bacon’s cipher the same as ASCII binary?', a: 'No. ASCII uses 7 or 8 bits per character with A starting at 65 (01000001). Bacon’s cipher starts at A = 00000 and uses only 5 bits.' },
        { q: 'Does whitespace between 5-symbol groups matter when decoding?', a: 'No. Whitespace between 5-character groups is ignored, so "AAAAA AAAAB" and "AAAAAAAAAB" both decode cleanly to "AB".' },
        { q: 'Is Bacon’s cipher a true secret-key cipher?', a: 'No. It is a fixed encoding without a secret key. Anyone who recognizes the two-symbol pattern can recover the plaintext immediately using the standard lookup table.' },
        { q: 'Who invented Bacon’s cipher?', a: 'Sir Francis Bacon created it in 1605 as an early form of steganography, hiding secret messages inside normal printed text using two different typefaces.' },
        { q: 'Is Bacon’s cipher secure enough for sensitive data?', a: 'No. Use it for geocaching, ARGs, cryptography history lessons, and creative puzzles—never for protecting private or confidential data.' },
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
      heading: 'RC4 Stream Cipher — KSA, PRGA, RC4-dropN & Security Guide',
      paragraphs: [
        'RC4 (Rivest Cipher 4, also known as ARC4 or ARCFOUR) is one of the most widely studied symmetric stream ciphers in the history of modern computing. Designed by Ron Rivest in 1987 for RSA Security, RC4 stood out for its remarkable simplicity and speed: its entire core algorithm can be expressed in roughly a dozen lines of code using only byte swaps, additions modulo 256, and bitwise XOR.',
        'Our browser-based RC4 encoder and decoder lets you experiment safely with RC4 completely client-side. Supply keys in Text, Hex, or Base64 format, configure optional RC4-dropN keystream discarding, and inspect raw ciphertext bytes as Hex, Base64, Binary, or Decimal.',
      ],
      sections: [
        {
          heading: 'How RC4 Works: KSA and PRGA',
          paragraphs: [
            'Unlike block ciphers such as AES that process data in fixed 128-bit blocks, RC4 generates a continuous pseudorandom stream of bytes (the keystream) and XORs each keystream byte with one byte of plaintext. Because XOR is its own inverse, decrypting simply regenerates the exact same keystream from the same key and XORs it with the ciphertext. The algorithm runs in two phases:',
          ],
          bullets: [
            'Phase 1 — Key-Scheduling Algorithm (KSA): Initializes a 256-byte permutation array S = [0, 1, ..., 255]. It then loops 256 times, mixing bytes of the secret key (1–256 bytes long) into the permutation via modular addition and swaps.',
            'Phase 2 — Pseudo-Random Generation Algorithm (PRGA): Maintains two index pointers i and j. For each byte of output, it increments i, adds S[i] to j modulo 256, swaps S[i] and S[j], and outputs S[(S[i] + S[j]) mod 256] as the next keystream byte.',
          ],
        },
        {
          heading: 'What Is RC4-dropN?',
          paragraphs: [
            'Cryptanalysts discovered that the very first bytes produced by the RC4 PRGA exhibit measurable statistical biases—they are not uniformly random and leak information about the secret key. To mitigate the most obvious early biases, engineers introduced RC4-dropN (commonly RC4-drop256, RC4-drop768, or RC4-drop3072), which simply runs the PRGA for N bytes and discards them before XORing the first byte of actual plaintext. You can adjust the Drop N Bytes parameter in our tool to see how dropping initial keystream bytes changes the ciphertext.',
          ],
        },
        {
          heading: 'Historical Test Vectors',
          paragraphs: [
            'Verify standard RC4 outputs directly inside the interactive pipeline above (Output format set to Hex, Drop N = 0):',
          ],
          table: {
            headers: ['Key (Text)', 'Plaintext (Text)', 'Ciphertext (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'Why RC4 Is Deprecated in Modern Cryptography',
          paragraphs: [
            'Although RC4 once secured WEP Wi-Fi networks, early SSL/TLS connections, BitTorrent obfuscation, and legacy PDF documents, decades of cryptanalysis exposed severe structural flaws. Related-key attacks (notably Fluhrer–Mantin–Shamir, which famously broke WEP in minutes), single-byte and double-byte keystream biases, and the lack of built-in authentication led the IETF to prohibit RC4 in TLS (RFC 7465).',
            'Never use RC4 for real-world security. For modern applications requiring authenticated symmetric encryption, use AES-GCM or ChaCha20-Poly1305. Our RC4 tool exists strictly for learning, verifying legacy test vectors, and understanding stream-cipher fundamentals.',
          ],
        },
      ],
      faq: [
        { q: 'Why do RC4 outputs usually appear in Hex or Base64?', a: 'Because XORing plaintext with pseudorandom keystream bytes frequently yields non-printable control characters or invalid UTF-8 sequences. Hex and Base64 display every raw byte safely.' },
        { q: 'What happens if I reuse an RC4 key for two messages?', a: 'Reusing the same key generates the identical keystream. XORing both ciphertexts cancels the keystream and reveals the XOR of the two plaintexts—a catastrophic "two-time pad" failure.' },
        { q: 'Why is RC4 prohibited in modern TLS?', a: 'Multiple statistical biases in the keystream allow attackers to recover repeated secrets (such as HTTP cookies) across many connections. RFC 7465 formally bans RC4 in TLS.' },
        { q: 'Is RC4 symmetric?', a: 'Yes. Encryption and decryption perform the exact same XOR operation with the exact same key and RC4-dropN setting.' },
        { q: 'What key lengths does RC4 support?', a: 'RC4 accepts variable-length keys from 1 to 256 bytes (roughly 8 to 2048 bits); typical real-world keys range from 40 to 128 bits (5–16 bytes). Our tool accepts keys in Text, Hex, or Base64 format.' },
        { q: 'What is RC4-dropN, and which value should I use?', a: 'RC4-dropN discards the first N bytes of keystream before XORing plaintext, mitigating early-byte biases. Common values are 256, 768, or 3072 bytes. No drop value makes RC4 safe for real-world security.' },
        { q: 'Can RC4 be used for file encryption?', a: 'No. RC4 is cryptographically broken and should never be used to protect files or sensitive data. Use AES-GCM or ChaCha20-Poly1305 for modern authenticated symmetric encryption.' },
        { q: 'Where was RC4 historically used?', a: 'RC4 was widely used in WEP/WPA Wi-Fi security, early SSL/TLS, BitTorrent obfuscation, RDP, and legacy PDF encryption before its weaknesses led to deprecation.' },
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
