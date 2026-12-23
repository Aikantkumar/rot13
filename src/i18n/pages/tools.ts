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
        'ROT 13 (abreviatura de "rotar 13 posiciones") es uno de los cifrados de sustitución de letras más simples y reconocibles jamás creados. Reemplaza cada letra latina por la letra ubicada 13 posiciones después en el alfabeto de 26 letras, pasando de la Z a la A. Como 13 es exactamente la mitad de 26, ROT13 es matemáticamente autoinverso: aplicar la misma transformación ROT13 dos veces devuelve el texto original plano. Esa propiedad única es la razón por la que un solo traductor rot13 maneja tanto el codificador ROT13 online como el decodificador ROT13 online sin configuración.',
        'Todo en esta página se ejecuta 100% del lado del cliente en tu navegador usando JavaScript. Tu texto nunca se transmite a un servidor remoto, se registra en una base de datos ni es inspeccionado por scripts de análisis. Ya sea que estés ocultando un spoiler de una película, verificando una pista de acertijo de geocaching o probando un canal de cifrado de varias etapas, nuestro espacio de trabajo bidireccional actualiza la salida instantáneamente mientras escribes y te permite editar tanto la Entrada como la Salida directamente.',
      ],
      sections: [
        {
          heading: 'Tabla de Mapeo del Alfabeto ROT 13',
          paragraphs: [
            'El mapeo a continuación empareja la primera mitad del alfabeto inglés (A–M) directamente con la segunda mitad (N–Z). Leyendo de izquierda a derecha se codifica el texto plano; leyendo de derecha a izquierda se decodifica el texto cifrado. Las letras minúsculas siguen la misma regla (a–m ↔ n–z), preservando el uso original de mayúsculas de cada palabra.',
          ],
          table: {
            headers: ['Texto plano (A–M)', 'ROT13 (N–Z)', 'Texto plano (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'Cómo se Relaciona ROT13 con ROT5, ROT18 y ROT47',
          paragraphs: [
            'ROT13 estándar deja números, espacios y puntuación sin cambios. Cuando necesitas ofuscar dígitos o símbolos especiales también, nuestro bloque ROT13 te permite cambiar entre cuatro variantes clásicas de rotación directamente desde el panel de configuración:',
          ],
          table: {
            headers: ['Variante', 'Conjunto de Caracteres', 'Desplazamiento', '¿Autoinverso?'],
            rows: [
              ['ROT13', 'Letras latinas A–Z, a–z (26 caracteres)', '13', 'Sí'],
              ['ROT5', 'Dígitos 0–9 (10 caracteres)', '5', 'Sí'],
              ['ROT18', 'Letras (ROT13) + Dígitos (ROT5)', '13 / 5', 'Sí'],
              ['ROT47', 'ASCII imprimible 33–126 (94 caracteres)', '47', 'Sí'],
            ],
          },
        },
        {
          heading: 'Historia y Cultura de Internet',
          paragraphs: [
            'ROT13 es descendiente directo del antiguo cifrado César, en el que Julio César desplazaba letras por 3 posiciones para ocultar la correspondencia militar. A principios de los años 80, ROT13 se convirtió en una convención querida en los grupos de noticias de Usenet—especialmente net.jokes, rec.puzzles y rec.arts.movies. Los usuarios lo usaban no para derrotar a escuchas serios, sino como un freno cortés: los lectores tenían que descifrar deliberadamente un mensaje antes de ver un final de chiste, respuesta de trivia o giro argumental.',
            'Como los lectores de noticias antiguos agregaron un comando ROT13 integrado, millones de ingenieros, estudiantes y aficionados encontraron ROT13 como su primer cifrado. Hoy todavía aparece en cachés misteriosos de geocaching, juegos de realidad alternada (ARG), tareas introductorias de programación, rompecabezas de calentamiento CTF y clásicos Huevos de Pascua en ecosistemas de software.',
          ],
        },
        {
          heading: 'Paso a Paso: Usando este Codificador y Decodificador ROT13',
          paragraphs: [
            'Usa el canal interactivo de arriba para convertir texto de inmediato o combina ROT13 con cifrados y codificadores de bytes adicionales:',
          ],
          bullets: [
            'Escribe o pega texto en el cuadro de Entrada—texto en inglés estándar como "¡Hola, Mundo!" se convierte inmediatamente en "Ubyy, Qbhz!".',
            'Cambia el menú desplegable de Variante entre ROT13, ROT5, ROT18 y ROT47 según si se deben rotar dígitos o símbolos ASCII.',
            'Cambia entre Codificar y Decodificar, o simplemente edita el cuadro de Salida directamente para retropropagar hacia la Entrada.',
            'Inspecciona bytes crudos cambiando el selector de formato de Salida a Hex, Base64, Binario o Decimal.',
            'Haz clic en el botón conector + (o presiona Ctrl+K) para encadenar ROT13 con Afín, Bifid, Bacon, Enigma o RC4, luego haz clic en Compartir para copiar una URL marcable.',
          ],
        },
        {
          heading: 'Consideraciones de Seguridad y Limitaciones',
          paragraphs: [
            'ROT13 no proporciona seguridad criptográfica. No hay clave secreta, solo una rotación fija de 13, y cualquiera que reconozca ROT13—o lo pegue en un decodificador—recupera el mensaje original en menos de un segundo. Incluso si alguien no conociera el algoritmo, el análisis básico de frecuencia de letras lo revela inmediatamente.',
            'Nunca uses ROT13, ROT5, ROT18 o ROT47 para almacenar contraseñas, tokens de API, datos personales o comunicaciones confidenciales. Resérvalos estrictamente para ocultar spoilers, acertijos, demostraciones en el aula y ofuscación de texto lúdica.',
          ],
        },
      ],
      faq: [
        { q: '¿Qué es ROT13 y cómo funciona?', a: 'ROT13 ("rotar 13 posiciones") sustituye cada letra latina por la letra ubicada 13 posiciones más adelante en el alfabeto de 26 letras, pasando de la Z a la A. Como 13 es la mitad de 26, aplicar ROT13 dos veces devuelve el texto original, por lo que codificar y decodificar usan exactamente el mismo paso.' },
        { q: '¿Es ROT13 lo suficientemente seguro para contraseñas o datos sensibles?', a: 'No. ROT13 no tiene clave secreta y no proporciona seguridad criptográfica. Cualquiera puede decodificarlo al instante. Nunca lo uses para contraseñas, tokens de API o datos confidenciales; usa cifrado moderno en su lugar.' },
        { q: '¿Cómo descifro texto ROT13?', a: 'Pega el texto cifrado ROT13 en la herramienta y pásalo por el decodificador (o el mismo codificador, ya que ROT13 es autoinverso). El texto plano original aparece de inmediato, completamente en tu navegador.' },
        { q: '¿Por qué ROT13 es su propio inverso?', a: 'Porque desplazar por 13 dos veces equivale a una rotación completa de 26 letras, que regresa a la letra inicial. Eso hace que una sola pasada de ROT13 sea tanto codificar como decodificar.' },
        { q: '¿ROT13 modifica números, espacios o puntuación?', a: 'ROT13 estándar solo rota A–Z y a–z. Dígitos, espacios, puntuación y emojis se mantienen sin cambios. Usa ROT18 o ROT47 si necesitas rotar dígitos o símbolos también.' },
        { q: '¿Cuál es la diferencia entre ROT13 y el cifrado César?', a: 'ROT13 es un cifrado César específico con un desplazamiento fijo de 13. El cifrado César clásico usaba históricamente un desplazamiento de 3, y los cifrados César pueden usar cualquier valor de desplazamiento.' },
        { q: '¿Dónde se usa comúnmente ROT13?', a: 'Ocultar spoilers de películas, finales de chistes en foros, pistas de acertijos de geocaching, pistas ARG, calentamientos CTF y lecciones introductorias de programación — en cualquier lugar donde quieras un "freno" casual en lugar de secreto real.' },
        { q: '¿rot-13.com envía mi texto a un servidor?', a: 'Nunca. Todo el codificado y decodificado se ejecuta 100% del lado del cliente en tu navegador con JavaScript; nada se transmite, registra ni almacena.' },
        { q: '¿Qué son ROT5, ROT18 y ROT47?', a: 'Variantes de rotación soportadas por la herramienta: ROT5 rota dígitos 0–9, ROT18 combina ROT13 (letras) con ROT5 (dígitos), y ROT47 rota los 94 caracteres imprimibles ASCII. Como ROT13, cada uno es autoinverso.' },
        { q: '¿Puedo editar la salida directamente para revertir la transformación?', a: 'Sí. El espacio de trabajo bidireccional actualiza tanto la entrada como la salida mientras escribes, por lo que editar el cuadro de salida retropropaga hacia la entrada instantáneamente.' },
      ],
    },
    ja: {
      heading: 'ROT 13 とは？オンライン ROT13 エンコーダー・デコーダー',
      paragraphs: [
        'ROT 13（13文字回転）は、これまでに作られた最もシンプルでよく知られた文字換字式暗号の一つです。ラテン文字を、アルファベット上で13文字後ろの文字に置き換え、ZからAへ巻き戻します。13は26のちょうど半分であるため、ROT13は数学的に自己逆変換であり、同じROT13変換を2回適用すると元の平文に戻ります。このユニークな特性により、1つのROT13変換ツールでROT13オンラインエンコーダとROT13オンラインデコーダの両方のワークフローを設定なしで処理できます。',
        'このページのすべてはJavaScriptを使用してブラウザ内で100%クライアントサイドで実行されます。お客様のテキストはリモートサーバーに送信されたり、データベースに記録されたり、分析スクリプトによって検査されたりすることは決してありません。映画のネタバレを隠す場合、ジオキャッシングのパズルの手がかりを確認する場合、または多段階暗号パイプラインをテストする場合、双方向ワークスペースが入力中に即座に出力を更新し、入力または出力のいずれかを直接編集できます。',
      ],
      sections: [
        {
          heading: 'ROT 13 アルファベット対応表',
          paragraphs: [
            '以下の対応表は、アルファベットの前半（A–M）を後半（N–Z）に直接ペアリングしています。左から右に読むと平文を暗号化し、右から左に読むと暗号文を復号化します。小文字も同じルール（a–m ↔ n–z）に従い、すべての単語の大文字・小文字を保持します。',
          ],
          table: {
            headers: ['平文 (A–M)', 'ROT13 (N–Z)', '平文 (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'ROT13とROT5、ROT18、ROT47の関係',
          paragraphs: [
            '標準のROT13は数字、スペース、句読点を変更しません。数字や特殊な記号も難読化したい場合、ツールのROT13ブロックで設定パネルから4つの古典的な回転バリアントを直接切り替えることができます：',
          ],
          table: {
            headers: ['バリアント', '文字セット', 'シフト', '自己逆変換？'],
            rows: [
              ['ROT13', 'ラテン文字 A–Z, a–z (26文字)', '13', 'はい'],
              ['ROT5', '数字 0–9 (10文字)', '5', 'はい'],
              ['ROT18', '文字 (ROT13) + 数字 (ROT5)', '13 / 5', 'はい'],
              ['ROT47', '印刷可能ASCII 33–126 (94文字)', '47', 'はい'],
            ],
          },
        },
        {
          heading: '歴史とインターネット文化',
          paragraphs: [
            'ROT13は、ジュリアス・シーザーが軍事通信を隠すために文字を3文字シフトさせた古代のシーザー暗号の直接の子孫です。1980年代初頭、ROT13はUsenetニュースグループ（特にnet.jokes、rec.puzzles、rec.arts.movies）で愛される慣習となりました。投稿者は深刻な盗聴を防ぐためではなく、読者がパンチライン、トリビアの答え、プロットのひねりを見る前に意図的にメッセージを解読する必要があるという、礼儀正しい速度制御として使用しました。',
            '初期のニュースリーダーに組み込みのROT13コマンドが追加されたため、何百万ものエンジニア、学生、ホビーリストがROT13を最初の暗号として体験しました。今日でも、ジオキャッシングのミステリーキャッシュ、代替現実ゲーム（ARG）、プログラミング入門課題、キャプチャ・ザ・フラッグ（CTF）のウォームアップパズル、ソフトウェアエコシステム全体のクラシックなイースターエッグで見かけます。',
          ],
        },
        {
          heading: 'ROT13エンコーダー・デコーダーの使い方ステップバイステップ',
          paragraphs: [
            '上記のインタラクティブパイプラインを使用して、テキストをすぐに変換したり、ROT13と他の暗号やバイトエンコーダを組み合わせたりできます：',
          ],
          bullets: [
            '「Hello, World!」のような標準的な英語テキストを入力ボックスに入力または貼り付けると、すぐに「Uryyb, Jbeyq!」になります。',
            'バリアントドロップダウンをROT13、ROT5、ROT18、ROT47の間で切り替え、数字やASCII記号を回転させるかどうかを選択します。',
            'エンコードとデコードを切り替えるか、出力ボックスを直接編集して入力に逆伝播させます。',
            '出力形式セレクタをHex、Base64、バイナリ、または10進数に変更して生バイトを検査します。',
            '+コネクタボタンをクリックするか（またはCtrl+Kを押して）、ROT13をAffine、Bifid、Bacon、Enigma、RC4にチェーンし、シェアをクリックしてブックマーク可能なURLをコピーします。',
          ],
        },
        {
          heading: 'セキュリティに関する考慮事項と制限事項',
          paragraphs: [
            'ROT13はゼロの暗号学的セキュリティを提供します。秘密鍵はなく、固定された13の回転しかなく、ROT13を認識している人、またはデコーダーに貼り付ける人は誰でも1秒未満で元のメッセージを復元できます。たとえ誰かがアルゴリズムを知らなくても、基本的な文字頻度分析ですぐに明らかになります。',
            'ROT13、ROT5、ROT18、ROT47をパスワード、APIトークン、個人データ、機密通信の保存に決して使用しないでください。ネタバレ隠し、パズル、教室でのデモ、遊び心のあるテキスト難読化に厳密に留めてください。',
          ],
        },
      ],
      faq: [
        { q: 'ROT13とは何ですか？どのように動作しますか？', a: 'ROT13（「13文字回転」）は、アルファベット上の13文字後ろの文字に各ラテン文字を置き換え、ZからAへ巻き戻します。13は26の半分なので、ROT13を2回適用すると元のテキストに戻り、エンコードとデコードはまったく同じ手順を使用します。' },
        { q: 'ROT13はパスワードや機密データに十分安全ですか？', a: 'いいえ。ROT13には秘密鍵がなく、暗号学的なセキュリティはゼロです。誰でも即座にデコードできます。パスワード、APIトークン、機密データには決して使用せず、代わりに最新の暗号化を使用してください。' },
        { q: 'ROT13テキストを復号するにはどうすればよいですか？', a: 'ツールにROT13暗号文を貼り付け、デコーダー（ROT13は自己逆変換なので同じエンコーダでも可）で処理します。元の平文がブラウザ内で即座に表示されます。' },
        { q: 'なぜROT13は自己逆変換なのですか？', a: '13を2回シフトすると、26文字のアルファベットを一周して開始文字に戻るためです。これにより、1回のROT13パスがエンコードとデコードの両方になります。' },
        { q: 'ROT13は数字、スペース、句読点を変更しますか？', a: '標準のROT13はA–Zとa–zのみを回転させます。数字、スペース、句読点、絵文字は変更されません。数字や記号も回転させる必要がある場合はROT18またはROT47を使用してください。' },
        { q: 'ROT13とシーザー暗号の違いは何ですか？', a: 'ROT13は固定シフト13の特定のシーザー暗号です。古典的なシーザー暗号は歴史的にシフト3を使用しており、シーザー暗号は任意のシフト値を使用できます。' },
        { q: 'ROT13は一般的にどこで使用されていますか？', a: '映画のネタバレ隠し、フォーラムのパンチライン、ジオキャッシングのパズルの手がかり、ARGのヒント、CTFのウォームアップ、プログラミング入門レッスン — 実際の秘密よりもカジュアルな「速度制限」が欲しい場所ならどこでも。' },
        { q: 'rot-13.comは私のテキストをサーバーに送信しますか？', a: '決してありません。すべてのエンコードとデコードはJavaScriptを使用してブラウザ内で100%クライアントサイドで実行され、何も送信、記録、保存されません。' },
        { q: 'ROT5、ROT18、ROT47とは何ですか？', a: 'ツールがサポートする回転バリアント：ROT5は数字0–9を回転させ、ROT18はROT13（文字）とROT5（数字）を組み合わせ、ROT47は94の印刷可能ASCII文字すべてを回転させます。ROT13と同様、各バリアントは自己逆変換です。' },
        { q: '出力を直接編集して変換を元に戻せますか？', a: 'はい。双方向ワークスペースは入力中に入力と出力の両方を更新するため、出力ボックスを編集すると即座に入力に逆伝播します。' },
      ],
    },
    zh: {
      heading: '什么是 ROT 13？免费在线 ROT13 加密与解密转换器',
      paragraphs: [
        'ROT 13（“旋转 13 位”的缩写）是有史以来最简单、最易识别的字母替换密码之一。它将每个拉丁字母替换为26个字母表中位于其后第 13 个字母，从 Z 绕回 A。由于 13 正好是 26 的一半，ROT13 在数学上是自逆的：应用完全相同的 ROT13 转换两次即可返回原始明文。这一独特特性正是单个 ROT13 转换器能够零配置地同时处理 ROT13 在线编码器和 ROT13 在线解码器工作流的原因。',
        '本页上的所有内容均使用 JavaScript 在浏览器中 100% 客户端执行。您的文本永远不会传输到远程服务器、记录在数据库中，或被分析脚本检查。无论您是在隐藏电影剧透、检查地理定位寻宝谜题线索，还是测试多阶段密码管道，我们的双向工作区都会在您输入时即时更新输出——并允许您直接编辑输入或输出。',
      ],
      sections: [
        {
          heading: 'ROT 13 字母映射表',
          paragraphs: [
            '下表将英文字母表的前半部分（A–M）直接与后半部分（N–Z）配对。从左到右读取可对明文进行编码；从右到左读取可对密文进行解码。小写字母遵循完全相同的规则（a–m ↔ n–z），并保留每个单词的原始大小写。',
          ],
          table: {
            headers: ['明文 (A–M)', 'ROT13 (N–Z)', '明文 (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'ROT13 与 ROT5、ROT18 和 ROT47 的关系',
          paragraphs: [
            '标准 ROT13 保留数字、空格和标点符号不变。当您也需要混淆数字或特殊符号时，我们的 ROT13 模块让您可以直接从设置面板中在四种经典的旋转变体之间切换：',
          ],
          table: {
            headers: ['变体', '字符集', '移位', '是否自逆？'],
            rows: [
              ['ROT13', '拉丁字母 A–Z, a–z (26个字符)', '13', '是'],
              ['ROT5', '数字 0–9 (10个字符)', '5', '是'],
              ['ROT18', '字母 (ROT13) + 数字 (ROT5)', '13 / 5', '是'],
              ['ROT47', '可打印 ASCII 33–126 (94个字符)', '47', '是'],
            ],
          },
        },
        {
          heading: '历史与互联网文化',
          paragraphs: [
            'ROT13 是古代凯撒密码的直接后裔，朱利叶斯·凯撒曾将字母移位 3 位来模糊军事通信。20 世纪 80 年代初，ROT13 在 Usenet 新闻组（尤其是 net.jokes、rec.puzzles 和 rec.arts.movies）中成为一种广受欢迎的约定。发帖人使用它并非为了击败严重的窃听者，而是作为一种礼貌的障碍：读者必须有意解码信息，才能看到结局、趣闻答案或情节反转。',
            '由于早期新闻阅读器内置了 ROT13 命令，数百万工程师、学生和爱好者将 ROT13 作为他们遇到的第一个密码。今天，它仍然出现在地理定位寻宝神秘缓存、替代现实游戏（ARG）、入门级编程作业、夺旗赛（CTF）热身谜题以及软件生态系统中的经典彩蛋中。',
          ],
        },
        {
          heading: '使用 ROT13 编码器和解码器的逐步指南',
          paragraphs: [
            '使用上方的交互式管道立即转换文本，或将 ROT13 与其他密码和字节编码器结合：',
          ],
          bullets: [
            '将标准英文文本（如 "Hello, World!"）输入或粘贴到输入框中，它会立即变为 "Uryyb, Jbeyq!"。',
            '根据是否需要旋转数字或 ASCII 符号，在变体下拉菜单中切换 ROT13、ROT5、ROT18 和 ROT47。',
            '在编码和解码之间切换，或直接编辑输出框以将其反向传播回输入。',
            '将输出格式选择器更改为 Hex、Base64、二进制或十进制来检查原始字节。',
            '点击 + 连接器按钮（或按 Ctrl+K）将 ROT13 与 Affine、Bifid、Bacon、Enigma 或 RC4 链接，然后点击 Share 复制可书签的 URL。',
          ],
        },
        {
          heading: '安全注意事项与限制',
          paragraphs: [
            'ROT13 不提供任何加密安全性。没有密钥，只有固定的 13 位旋转，任何识别出 ROT13 或将其粘贴到解码器中的人都会在不到一秒内恢复原始消息。即使某人不了解算法，基本的字母频率分析也能立即揭示它。',
            '切勿使用 ROT13、ROT5、ROT18 或 ROT47 来存储密码、API 令牌、个人数据或机密通信。请将其严格保留用于剧透隐藏、谜题、课堂演示和娱乐性文本混淆。',
          ],
        },
      ],
      faq: [
        { q: '什么是 ROT13，它是如何工作的？', a: 'ROT13（“旋转 13 位”）将每个拉丁字母替换为字母表中位于其后第 13 位的字母，从 Z 绕回 A。因为 13 是 26 的一半，连续应用两次 ROT13 即可返回原文，因此编码和解码使用完全相同的步骤。' },
        { q: 'ROT13 足够安全以用于密码或敏感数据吗？', a: '不安全。ROT13 没有密钥，不提供任何加密安全性。任何人都可以立即解码。切勿将其用于密码、API 令牌或机密数据；请改用现代加密。' },
        { q: '如何解码 ROT13 文本？', a: '将 ROT13 密文粘贴到工具中，然后运行解码器（或相同的编码器，因为 ROT13 是自逆的）。原始明文会立即出现，完全在您的浏览器中运行。' },
        { q: '为什么 ROT13 是自逆的？', a: '因为移位 13 两次等于 26 个字母的完整旋转，会回到起始字母。这使得一次 ROT13 传递既是编码也是解码。' },
        { q: 'ROT13 会更改数字、空格或标点吗？', a: '标准 ROT13 仅旋转 A–Z 和 a–z。数字、空格、标点符号和表情符号保持不变。如果您也需要旋转数字或符号，请使用 ROT18 或 ROT47。' },
        { q: 'ROT13 与凯撒密码有什么区别？', a: 'ROT13 是一种固定移位为 13 的特定凯撒密码。经典的凯撒密码历史上使用移位为 3，而凯撒密码可以使用任何移位值。' },
        { q: 'ROT13 常用于哪里？', a: '隐藏电影剧透、论坛笑点、地理定位寻宝谜题线索、ARG 提示、CTF 热身和编程入门课程——任何您只想要一个随意的“速度限制”而非真正保密的地方。' },
        { q: 'rot-13.com 会将我的文本发送到服务器吗？', a: '绝不会。所有编码和解码均使用 JavaScript 在浏览器中 100% 客户端运行；任何内容都不会被传输、记录或存储。' },
        { q: 'ROT5、ROT18 和 ROT47 是什么？', a: '工具支持的旋转变体：ROT5 旋转数字 0–9，ROT18 结合 ROT13（字母）和 ROT5（数字），ROT47 旋转所有 94 个可打印的 ASCII 字符。与 ROT13 类似，每个变体都是自逆的。' },
        { q: '我可以直接编辑输出来反转转换吗？', a: '可以。双向工作区在您输入时同时更新输入和输出，因此编辑输出框会立即反向传播回输入。' },
      ],
    },
    fr: {
      heading: 'Qu’est-ce que ROT 13 ? Traducteur ROT13 en Ligne',
      paragraphs: [
        'ROT 13 (abrégé de "rotate by 13 places") est l’un des chiffres de substitution de lettres les plus simples et les plus reconnaissables jamais créés. Il remplace chaque lettre latine par la lettre située 13 places plus loin dans l’alphabet de 26 lettres, en revenant de Z à A. Comme 13 est exactement la moitié de 26, ROT13 est mathématiquement auto-réciproque : appliquer la même transformation ROT13 deux fois restitue le texte en clair d’origine. Cette propriété unique explique pourquoi un seul traducteur ROT13 gère à la fois l’encodateur ROT13 en ligne et le décodeur ROT13 en ligne sans aucune configuration.',
        'Tout le traitement de cette page s’effectue à 100 % dans votre navigateur via JavaScript. Votre texte n’est jamais transmis à un serveur distant, consigné dans une base de données ou inspecté par des scripts d’analyse. Que vous masquiez un spoiler de film, vérifiiez une indice de géocaching ou testiez un pipeline de chiffrement à plusieurs étages, notre espace de travail bidirectionnel met à jour la sortie instantanément à mesure que vous tapez — et vous permet d’éditer directement l’entrée ou la sortie.',
      ],
      sections: [
        {
          heading: 'Table de Correspondance de l’Alphabet ROT 13',
          paragraphs: [
            'La correspondance ci-dessous associe la première moitié de l’alphabet anglais (A–M) directement à la seconde moitié (N–Z). En lisant de gauche à droite, on code le texte en clair ; en lisant de droite à gauche, on décode le texte chiffré. Les minuscules suivent exactement la même règle (a–m ↔ n–z), en préservant la casse originale de chaque mot.',
          ],
          table: {
            headers: ['Clair (A–M)', 'ROT13 (N–Z)', 'Clair (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'Comment ROT13 se Rapporte à ROT5, ROT18 et ROT47',
          paragraphs: [
            'ROT13 standard laisse les chiffres, les espaces et la ponctuation inchangés. Lorsque vous devez également brouiller des chiffres ou des symboles spéciaux, notre bloc ROT13 vous permet de basculer entre quatre variantes de rotation classiques directement depuis le panneau de réglages :',
          ],
          table: {
            headers: ['Variante', 'Ensemble de Caractères', 'Décalage', 'Auto-réciproque ?'],
            rows: [
              ['ROT13', 'Lettres latines A–Z, a–z (26 caractères)', '13', 'Oui'],
              ['ROT5', 'Chiffres 0–9 (10 caractères)', '5', 'Oui'],
              ['ROT18', 'Lettres (ROT13) + Chiffres (ROT5)', '13 / 5', 'Oui'],
              ['ROT47', 'ASCII imprimable 33–126 (94 caractères)', '47', 'Oui'],
            ],
          },
        },
        {
          heading: 'Histoire et Culture Internet',
          paragraphs: [
            'ROT13 est un descendant direct de l’ancien chiffre de César, dans lequel Jules César décalait les lettres de 3 positions pour dissimuler sa correspondance militaire. Au début des années 1980, ROT13 est devenu une convention appréciée sur les newsgroups Usenet — notamment net.jokes, rec.puzzles et rec.arts.movies. Les contributeurs ne l’utilisaient pas pour vaincre des écouteurs sérieux, mais comme un frein courtois : les lecteurs devaient délibérément décoder un message avant de voir une chute, une réponse de devinette ou un rebondissement.',
            'Comme les premiers lecteurs de newsgroups intégraient une commande ROT13, des millions d’ingénieurs, d’étudiants et d’amateurs ont rencontré ROT13 comme leur tout premier chiffre. Aujourd’hui, il apparaît encore dans les caches mystères de géocaching, les jeux de réalité alternée (ARG), les devoirs de programmation d’introduction, les énigmes d’échauffement capture-the-flag (CTF) et les classiques œufs de Pâques dans les écosystèmes logiciels.',
          ],
        },
        {
          heading: 'Utilisation Pas à Pas de l’Encodeur et Décodeur ROT13',
          paragraphs: [
            'Utilisez le pipeline interactif ci-dessus pour convertir du texte immédiatement ou combiner ROT13 avec d’autres chiffres et codeurs d’octets :',
          ],
          bullets: [
            'Tapez ou collez du texte dans la case Entrée — le texte anglais standard comme "Hello, World !" devient immédiatement "Uryyb, Jbeyq !".',
            'Basculez le menu déroulant Variante entre ROT13, ROT5, ROT18 et ROT47 selon que des chiffres ou des symboles ASCII doivent être rotés.',
            'Basculez entre Encoder et Décoder, ou éditez simplement la case Sortie directement pour rétropropager dans l’entrée.',
            'Inspectez les octets bruts en changeant le sélecteur de format de sortie vers Hex, Base64, Binaire ou Décimal.',
            'Cliquez sur le bouton connecteur + (ou appuyez sur Ctrl+K) pour chaîner ROT13 avec Affine, Bifid, Bacon, Enigma ou RC4, puis cliquez sur Partager pour copier une URL enregistrable.',
          ],
        },
        {
          heading: 'Considérations de Sécurité et Limitations',
          paragraphs: [
            'ROT13 n’offre aucune sécurité cryptographique. Il n’y a pas de clé secrète, seulement une rotation fixe de 13, et quiconque reconnaît ROT13 — ou le colle dans un décodeur — récupère le message original en moins d’une seconde. Même si quelqu’un ignore l’algorithme, une analyse élémentaire de fréquences de lettres le révèle immédiatement.',
            'N’utilisez jamais ROT13, ROT5, ROT18 ou ROT47 pour stocker des mots de passe, des jetons API, des données personnelles ou des communications confidentielles. Réservez-les strictement à la masquage de spoilers, aux énigmes, aux démonstrations en classe et à l’obfuscation ludique de texte.',
          ],
        },
      ],
      faq: [
        { q: 'Qu’est-ce que ROT13 et comment fonctionne-t-il ?', a: 'ROT13 ("rotation de 13 places") remplace chaque lettre latine par la lettre située 13 places plus loin dans l’alphabet de 26 lettres, en revenant de Z à A. Comme 13 est la moitié de 26, appliquer ROT13 deux fois restitue le texte original, donc l’encodage et le décodage utilisent exactement la même étape.' },
        { q: 'ROT13 est-il assez sûr pour les mots de passe ou les données sensibles ?', a: 'Non. ROT13 n’a pas de clé secrète et n’offre aucune sécurité cryptographique. N’importe qui peut le décoder instantanément. N’utilisez jamais ROT13 pour des mots de passe, des jetons API ou des données confidentielles ; utilisez plutôt un chiffrement moderne.' },
        { q: 'Comment déchiffrer un texte ROT13 ?', a: 'Collez le texte chiffré ROT13 dans l’outil et passez-le par le décodeur (ou le même encodeur, puisque ROT13 est auto-réciproque). Le texte clair original apparaît immédiatement, entièrement dans votre navigateur.' },
        { q: 'Pourquoi ROT13 est-il réversible par lui-même ?', a: 'Parce que décaler de 13 deux fois équivaut à une rotation complète de 26 lettres, qui revient à la lettre de départ. Cela fait d’un seul passage ROT13 à la fois un encodage et un décodage.' },
        { q: 'ROT13 modifie-t-il les chiffres, les espaces ou la ponctuation ?', a: 'ROT13 standard ne fait tourner que les lettres A–Z et a–z. Les chiffres, espaces, ponctuation et émojis restent inchangés. Utilisez ROT18 ou ROT47 si vous avez besoin de faire tourner les chiffres ou les symboles aussi.' },
        { q: 'Quelle est la différence entre ROT13 et le chiffre de César ?', a: 'ROT13 est un chiffre de César spécifique avec un décalage fixe de 13. Le chiffre de César classique utilisait historiquement un décalage de 3, et les chiffres de César peuvent utiliser n’importe quelle valeur de décalage.' },
        { q: 'Où ROT13 est-il couramment utilisé ?', a: 'Masquer des spoilers de films, des chutes de blagues sur les forums, des indices d’énigmes de géocaching, des indices ARG, des échauffements CTF et des leçons de programmation d’introduction — partout où vous voulez un "frein" occasionnel plutôt qu’un véritable secret.' },
        { q: 'rot-13.com envoie-t-il mon texte à un serveur ?', a: 'Jamais. Tout l’encodage et le décodage s’effectuent à 100 % dans votre navigateur avec JavaScript ; rien n’est transmis, consigné ou stocké.' },
        { q: 'Que sont ROT5, ROT18 et ROT47 ?', a: 'Variantes de rotation prises en charge par l’outil : ROT5 fait tourner les chiffres 0–9, ROT18 combine ROT13 (lettres) avec ROT5 (chiffres), et ROT47 fait tourner les 94 caractères ASCII imprimables. Comme ROT13, chacun est auto-réciproque.' },
        { q: 'Puis-je éditer la sortie directement pour inverser la transformation ?', a: 'Oui. L’espace de travail bidirectionnel met à jour l’entrée et la sortie à mesure que vous tapez, donc éditer la case de sortie répercute immédiatement dans l’entrée.' },
      ],
    },
    de: {
      heading: 'Was ist ROT 13? Kostenloser Online ROT13 Übersetzer',
      paragraphs: [
        'ROT 13 (kurz für „um 13 Stellen rotieren“) ist einer der einfachsten und bekanntesten Buchstabensubstitutionschiffer, die je erstellt wurden. Er ersetzt jeden lateinischen Buchstaben durch den 13 Positionen weiter im 26-buchstabigen Alphabet liegenden Buchstaben, wobei von Z wieder auf A umgebrochen wird. Da 13 genau die Hälfte von 26 ist, ist ROT13 mathematisch selbstinvers: Die zweimalige Anwendung derselben ROT13-Transformation liefert den Originaltext. Diese einzigartige Eigenschaft ist der Grund, warum ein einzelner ROT13-Übersetzer sowohl den ROT13-Online-Encoder als auch den ROT13-Online-Decoder ohne Konfiguration handhabt.',
        'Alles auf dieser Seite wird zu 100 % clientseitig in Ihrem Browser mit JavaScript ausgeführt. Ihr Text wird niemals an einen Remote-Server übertragen, in einer Datenbank protokolliert oder von Analyse-Skripten geprüft. Ob Sie einen Film-Spoiler verschleiern, einen Geocaching-Rätselhinweis überprüfen oder eine mehrstufige Chiffre-Pipeline testen – unser bidirektiver Arbeitsbereich aktualisiert die Ausgabe sofort während Sie tippen und lässt Sie sowohl Eingabe als auch Ausgabe direkt bearbeiten.',
      ],
      sections: [
        {
          heading: 'ROT 13 Alphabet-Mapping-Tabelle',
          paragraphs: [
            'Die folgende Tabelle paart die erste Hälfte des englischen Alphabets (A–M) direkt mit der zweiten Hälfte (N–Z). Von links nach rechts gelesen kodiert sie Klartext; von rechts nach links gelesen dekodiert sie Geheimtext. Kleinbuchstaben folgen genau derselben Regel (a–m ↔ n–z), wobei die ursprüngliche Groß-/Kleinschreibung jedes Wortes beibehalten wird.',
          ],
          table: {
            headers: ['Klartext (A–M)', 'ROT13 (N–Z)', 'Klartext (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'Wie ROT13 zu ROT5, ROT18 und ROT47 passt',
          paragraphs: [
            'Standard-ROT13 lässt Zahlen, Leerzeichen und Satzzeichen unverändert. Wenn Sie auch Ziffern oder Sonderzeichen verschleiern müssen, ermöglicht unser ROT13-Baustein den direkten Wechsel zwischen vier klassischen Rotationsvarianten über das Einstellungsfeld:',
          ],
          table: {
            headers: ['Variante', 'Zeichensatz', 'Verschiebung', 'Selbstinvers?'],
            rows: [
              ['ROT13', 'Lateinische Buchstaben A–Z, a–z (26 Zeichen)', '13', 'Ja'],
              ['ROT5', 'Ziffern 0–9 (10 Zeichen)', '5', 'Ja'],
              ['ROT18', 'Buchstaben (ROT13) + Ziffern (ROT5)', '13 / 5', 'Ja'],
              ['ROT47', 'Druckbare ASCII 33–126 (94 Zeichen)', '47', 'Ja'],
            ],
          },
        },
        {
          heading: 'Geschichte & Internetkultur',
          paragraphs: [
            'ROT13 ist ein direkter Nachfahre des antiken Caesar-Verfahrens, bei dem Julius Caesar Buchstaben um 3 Positionen verschob, um militärische Korrespondenz zu verschleiern. Anfang der 1980er Jahre wurde ROT13 in Usenet-Newsgroups – insbesondere net.jokes, rec.puzzles und rec.arts.movies – zu einer beliebten Konvention. Nutzer setzten es nicht ein, um ernsthafte Abhörer zu stoppen, sondern als höfliches Geschwindigkeitshindernis: Leser mussten eine Nachricht bewusst dekodieren, bevor sie eine Pointe, Trivia-Antwort oder Handlungswendung sahen.',
            'Da frühe Newsreader einen eingebauten ROT13-Befehl hatten, begegneten Millionen von Ingenieuren, Studenten und Hobbyisten ROT13 als ihrem allerersten Chiffre. Heute taucht es immer noch in Geocaching-Mystery-Caches, Alternate-Reality-Games (ARG), Einführungskursen in die Programmierung, Capture-the-Flag-(CTF)-Aufwärmrätseln und klassischen Software-Easter-Eggs auf.',
          ],
        },
        {
          heading: 'Schritt-für-Schritt: Nutzung des ROT13-Encoders und -Decoders',
          paragraphs: [
            'Nutzen Sie die interaktive Pipeline oben, um Text sofort umzuwandeln oder ROT13 mit weiteren Chiffren und Byte-Encodern zu kombinieren:',
          ],
          bullets: [
            'Geben Sie Text in das Eingabefeld ein oder fügen Sie ihn ein – Standard-Englisch wie „Hello, World!“ wird sofort zu „Uryyb, Jbeyq!“.',
            'Wechseln Sie im Variante-Dropdown zwischen ROT13, ROT5, ROT18 und ROT47, je nachdem, ob Ziffern oder ASCII-Symbole rotiert werden sollen.',
            'Schalten Sie zwischen Kodieren und Dekodieren um oder bearbeiten Sie einfach das Ausgabefeld direkt, um rückwärts in die Eingabe zu propagieren.',
            'Untersuchen Sie Roh-Bytes, indem Sie das Ausgabeformat auf Hex, Base64, Binär oder Dezimal umstellen.',
            'Klicken Sie auf den +-Verbindungsbutton (oder drücken Sie Strg+K), um ROT13 mit Affine, Bifid, Bacon, Enigma oder RC4 zu verketten, und klicken Sie dann auf Teilen, um eine lesbare URL zu kopieren.',
          ],
        },
        {
          heading: 'Sicherheitsaspekte & Einschränkungen',
          paragraphs: [
            'ROT13 bietet keinerlei kryptografische Sicherheit. Es gibt keinen geheimen Schlüssel, nur eine feste Rotation von 13, und jeder, der ROT13 erkennt – oder es in einen Dekodierer einfügt – stellt den Originaltext in weniger als einer Sekunde wieder her. Selbst wenn jemand den Algorithmus nicht kennt, offenbart eine einfache Buchstabenhäufigkeitsanalyse ihn sofort.',
            'Verwenden Sie ROT13, ROT5, ROT18 oder ROT47 niemals zum Speichern von Passwörtern, API-Token, personenbezogenen Daten oder vertraulichen Kommunikationen. Behalten Sie sie ausschließlich für das Verbergen von Spoilern, Rätseln, Klassenzimmerdemonstrationen und spielerische Textverschleierung vor.',
          ],
        },
      ],
      faq: [
        { q: 'Was ist ROT13 und wie funktioniert es?', a: 'ROT13 („um 13 Stellen rotieren“) ersetzt jeden lateinischen Buchstaben durch den Buchstaben, der 13 Positionen später im 26-buchstabigen Alphabet steht, wobei von Z wieder auf A umgebrochen wird. Da 13 die Hälfte von 26 ist, führt die Anwendung von ROT13 zweimal zum Originaltext zurück, sodass Kodieren und Dekodieren denselben Schritt verwenden.' },
        { q: 'Ist ROT13 sicher genug für Passwörter oder sensible Daten?', a: 'Nein. ROT13 hat keinen geheimen Schlüssel und bietet keine kryptografische Sicherheit. Jeder kann es sofort dekodieren. Verwenden Sie es niemals für Passwörter, API-Token oder vertrauliche Daten; verwenden Sie stattdessen moderne Verschlüsselung.' },
        { q: 'Wie dekodiere ich ROT13-Text?', a: 'Fügen Sie den ROT13-Geheimtext in das Tool ein und führen Sie den Dekodierer aus (oder denselben Encoder, da ROT13 selbstinvers ist). Der ursprüngliche Klartext erscheint sofort, komplett in Ihrem Browser.' },
        { q: 'Warum ist ROT13 selbstinvers?', a: 'Weil eine Verschiebung um 13 zweimal einer vollständigen 26-Buchstaben-Rotation entspricht, die wieder am Ausgangsbuchstaben landet. Dadurch ist ein einzelner ROT13-Durchlauf sowohl Kodieren als auch Dekodieren.' },
        { q: 'Ändert ROT13 Zahlen, Leerzeichen oder Satzzeichen?', a: 'Standard-ROT13 rotiert nur A–Z und a–z. Ziffern, Leerzeichen, Satzzeichen und Emojis bleiben unverändert. Verwenden Sie ROT18 oder ROT47, wenn Sie auch Ziffern oder Symbole rotieren müssen.' },
        { q: 'Was ist der Unterschied zwischen ROT13 und dem Caesar-Chiffre?', a: 'ROT13 ist ein spezifischer Caesar-Chiffre mit einer festen Verschiebung von 13. Der klassische Caesar-Chiffre verwendete historisch eine Verschiebung von 3, und Caesar-Chiffre können jeden beliebigen Verschiebungswert verwenden.' },
        { q: 'Wo wird ROT13 häufig verwendet?', a: 'Verbergen von Film-Spoilern, Forum-Punchlines, Geocaching-Rätselhinweisen, ARG-Tipps, CTF-Warmups und Einführungsprogrammierlektionen – überall dort, wo Sie ein bequemes „Geschwindigkeitshindernis“ statt echter Geheimhaltung wünschen.' },
        { q: 'Sendet rot-13.com meinen Text an einen Server?', a: 'Nie. Die gesamte Kodierung und Dekodierung erfolgt zu 100 % clientseitig in Ihrem Browser mit JavaScript; nichts wird übertragen, protokolliert oder gespeichert.' },
        { q: 'Was sind ROT5, ROT18 und ROT47?', a: 'Rotationsvarianten, die vom Tool unterstützt werden: ROT5 rotiert Ziffern 0–9, ROT18 kombiniert ROT13 (Buchstaben) mit ROT5 (Ziffern), und ROT47 rotiert alle 94 druckbaren ASCII-Zeichen. Wie ROT13 ist jede selbstinvers.' },
        { q: 'Kann ich die Ausgabe direkt bearbeiten, um die Transformation umzukehren?', a: 'Ja. Der bidirektive Arbeitsbereich aktualisiert Eingabe und Ausgabe während Sie tippen, sodass das Bearbeiten des Ausgabefelds sofort zurück in die Eingabe propagiert.' },
      ],
    },
    pt: {
      heading: 'O que é ROT 13? Tradutor ROT13 Online Grátis',
      paragraphs: [
        'ROT 13 (abreviação de "rotacionar 13 posições") é um dos cifrados de substituição de letras mais simples e reconhecíveis já criados. Ele substitui cada letra latina pela letra localizada 13 posições à frente no alfabeto de 26 letras, dando a volta de Z de volta para A. Como 13 é exatamente a metade de 26, o ROT13 é matematicamente autoinverso: aplicar a mesma transformação ROT13 duas vezes retorna o texto claro original. Essa propriedade única é a razão pela qual um único tradutor rot13 lida tanto com o codificador ROT13 online quanto com o decodificador ROT13 online sem nenhuma configuração.',
        'Tudo nesta página é executado 100% no lado do cliente em seu navegador usando JavaScript. Seu texto nunca é transmitido para um servidor remoto, registrado em um banco de dados ou inspecionado por scripts de análise. Esteja você ocultando um spoiler de filme, verificando uma pista de quebra-cabeça de geocaching ou testando um pipeline de criptografia de vários estágios, nosso espaço de trabalho bidirecional atualiza a saída instantaneamente enquanto você digita — e permite editar tanto a Entrada quanto a Saída diretamente.',
      ],
      sections: [
        {
          heading: 'Tabela de Mapeamento do Alfabeto ROT 13',
          paragraphs: [
            'O mapeamento abaixo emparelha a primeira metade do alfabeto inglês (A–M) diretamente com a segunda metade (N–Z). Lendo da esquerda para a direita, codifica o texto claro; lendo da direita para a esquerda, decodifica o texto cifrado. Letras minúsculas seguem a mesma regra exata (a–m ↔ n–z), preservando o uso original de maiúsculas de cada palavra.',
          ],
          table: {
            headers: ['Texto Claro (A–M)', 'ROT13 (N–Z)', 'Texto Claro (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'Como o ROT13 se Relaciona com ROT5, ROT18 e ROT47',
          paragraphs: [
            'O ROT13 padrão deixa números, espaços e pontuação inalterados. Quando você precisar ofuscar dígitos ou símbolos especiais também, nosso bloco ROT13 permite alternar entre quatro variantes clássicas de rotação diretamente no painel de configurações:',
          ],
          table: {
            headers: ['Variante', 'Conjunto de Caracteres', 'Deslocamento', 'É Autoinverso?'],
            rows: [
              ['ROT13', 'Letras latinas A–Z, a–z (26 caracteres)', '13', 'Sim'],
              ['ROT5', 'Dígitos 0–9 (10 caracteres)', '5', 'Sim'],
              ['ROT18', 'Letras (ROT13) + Dígitos (ROT5)', '13 / 5', 'Sim'],
              ['ROT47', 'ASCII imprimível 33–126 (94 caracteres)', '47', 'Sim'],
            ],
          },
        },
        {
          heading: 'História e Cultura da Internet',
          paragraphs: [
            'O ROT13 é um descendente direto do antigo ciframento de César, no qual Júlio César deslocava letras por 3 posições para obscurecer correspondência militar. No início dos anos 1980, o ROT13 se tornou uma convenção amada nos grupos de notícias da Usenet — especialmente net.jokes, rec.puzzles e rec.arts.movies. Os usuários o usavam não para derrotar ouvintes sérios, mas como um freio cortês: os leitores tinham que decodificar deliberadamente uma mensagem antes de ver uma piada, uma resposta de curiosidade ou uma reviravolta na trama.',
            'Como os primeiros leitores de notícias adicionaram um comando ROT13 integrado, milhões de engenheiros, estudantes e entusiastas encontraram o ROT13 como seu primeiro ciframento. Hoje, ele ainda aparece em caches misteriosos de geocaching, jogos de realidade alternativa (ARG), tarefas introdutórias de programação, quebra-cabeças de aquecimento de captura-a-bandeira (CTF) e clássicos ovos de Páscoa em ecossistemas de software.',
          ],
        },
        {
          heading: 'Passo a Passo: Usando este Codificador e Decodificador ROT13',
          paragraphs: [
            'Use o canal interativo acima para converter texto imediatamente ou combine o ROT13 com cifrões e codificadores de bytes adicionais:',
          ],
          bullets: [
            'Digite ou cole texto na caixa de Entrada — texto em inglês padrão como "Hello, World!" se torna imediatamente "Uryyb, Jbeyq!".',
            'Alterne o menu suspenso de Variante entre ROT13, ROT5, ROT18 e ROT47 dependendo se dígitos ou símbolos ASCII devem ser rotacionados.',
            'Alterne entre Codificar e Decodificar, ou simplesmente edite a caixa de Saída diretamente para retropropagar de volta para a Entrada.',
            'Inspecione bytes brutos alterando o seletor de formato de Saída para Hex, Base64, Binário ou Decimal.',
            'Clique no botão conector + (ou pressione Ctrl+K) para encadear ROT13 com Afim, Bifid, Bacon, Enigma ou RC4, então clique em Compartilhar para copiar uma URL marcável.',
          ],
        },
        {
          heading: 'Considerações de Segurança e Limitações',
          paragraphs: [
            'O ROT13 não oferece nenhuma segurança criptográfica. Não há chave secreta, apenas uma rotação fixa de 13, e qualquer pessoa que reconheça o ROT13 — ou cole em um decodificador — recupera a mensagem original em menos de um segundo. Mesmo que alguém não conheça o algoritmo, a análise básica de frequência de letras o revela imediatamente.',
            'Nunca use ROT13, ROT5, ROT18 ou ROT47 para armazenar senhas, tokens de API, dados pessoais ou comunicações confidenciais. Reserve-os estritamente para ocultar spoilers, quebra-cabeças, demonstrações em sala de aula e ofuscação lúdica de texto.',
          ],
        },
      ],
      faq: [
        { q: 'O que é ROT13 e como funciona?', a: 'ROT13 ("rotacionar 13 posições") substitui cada letra latina pela letra 13 posições mais adiante no alfabeto de 26 letras, dando a volta de Z para A. Como 13 é a metade de 26, aplicar ROT13 duas vezes retorna o texto original, portanto codificar e decodificar usam exatamente o mesmo passo.' },
        { q: 'O ROT13 é seguro o suficiente para senhas ou dados sensíveis?', a: 'Não. O ROT13 não tem chave secreta e não oferece nenhuma segurança criptográfica. Qualquer pessoa pode decodificá-lo instantaneamente. Nunca o use para senhas, tokens de API ou dados confidenciais; use criptografia moderna em vez disso.' },
        { q: 'Como decodificar texto ROT13?', a: 'Cole o texto cifrado ROT13 na ferramenta e execute-o pelo decodificador (ou pelo mesmo codificador, já que o ROT13 é autoinverso). O texto claro original aparece imediatamente, inteiramente no seu navegador.' },
        { q: 'Por que o ROT13 é seu próprio inverso?', a: 'Porque deslocar por 13 duas vezes equivale a uma rotação completa de 26 letras, que volta para a letra inicial. Isso faz com que uma única passagem de ROT13 seja tanto codificar quanto decodificar.' },
        { q: 'O ROT13 altera números, espaços ou pontuação?', a: 'O ROT13 padrão apenas rotaciona A–Z e a–z. Dígitos, espaços, pontuação e emojis permanecem inalterados. Use ROT18 ou ROT47 se precisar rotacionar dígitos ou símbolos também.' },
        { q: 'Qual é a diferença entre ROT13 e o Ciframento de César?', a: 'ROT13 é um Ciframento de César específico com um deslocamento fixo de 13. O Ciframento de César clássico usava historicamente um deslocamento de 3, e Ciframentos de César podem usar qualquer valor de deslocamento.' },
        { q: 'Onde o ROT13 é comumente usado?', a: 'Ocultar spoilers de filmes, finais de piadas em fóruns, pistas de quebra-cabeças de geocaching, dicas de ARG, aquecimentos CTF e lições introdutórias de programação — em qualquer lugar onde você queira um "freio" casual em vez de segredo real.' },
        { q: 'O rot-13.com envia meu texto para um servidor?', a: 'Nunca. Toda a codificação e decodificação é executada 100% no lado do cliente em seu navegador com JavaScript; nada é transmitido, registrado ou armazenado.' },
        { q: 'O que são ROT5, ROT18 e ROT47?', a: 'Variantes de rotação suportadas pela ferramenta: ROT5 rotaciona dígitos 0–9, ROT18 combina ROT13 (letras) com ROT5 (dígitos), e ROT47 rotaciona todos os 94 caracteres ASCII imprimíveis. Como o ROT13, cada um é autoinverso.' },
        { q: 'Posso editar a saída diretamente para reverter a transformação?', a: 'Sim. O espaço de trabalho bidirecional atualiza tanto a entrada quanto a saída enquanto você digita, portanto, editar a caixa de saída retropropaga de volta para a entrada instantaneamente.' },
      ],
    },
    ko: {
      heading: 'ROT 13이란? 무료 온라인 ROT13 인코더 & 디코더',
      paragraphs: [
        'ROT 13(“13자리 회전”의 줄임말)은 지금까지 만들어진 가장 간단하고 잘 알려진 문자 치환 암호 중 하나입니다. 라틴 문자를 26자 알파벳에서 13자리 뒤에 있는 문자로 대체하고, Z에서 A로 회전합니다. 13은 26의 정확히 절반이므로 ROT13은 수학적으로 자기 자신이 역 변환이며, 동일한 ROT13 변환을 두 번 적용하면 원래의 평문이 됩니다. 이 고유한 특성 덕분에 단일 ROT13 변환기는 ROT13 온라인 인코더와 ROT13 온라인 디코더 워크플로를 설정 없이 모두 처리합니다.',
        '이 페이지의 모든 내용은 JavaScript를 사용하여 브라우저 내에서 100% 클라이언트 측에서 실행됩니다. 귀하의 텍스트는 원격 서버로 전송되거나 데이터베이스에 기록되거나 분석 스크립트에 의해 검사되지 않습니다. 영화 스포일러를 숨기거나, 지오캐싱 퍼즐 단서를 확인하거나, 다단계 암호 파이프라인을 테스트하는 경우, 양방향 작업 영역은 입력하는 즉시 출력을 업데이트하고 입력 또는 출력을 직접 편집할 수 있습니다.',
      ],
      sections: [
        {
          heading: 'ROT 13 알파벳 매핑 표',
          paragraphs: [
            '아래 표는 영어 알파벳의 첫 번째 절반(A–M)을 두 번째 절반(N–Z)에 직접 짝지어 보여줍니다. 왼쪽에서 오른쪽으로 읽으면 평문을 암호화하고, 오른쪽에서 왼쪽으로 읽으면 암호문을 복호화합니다. 소문자도 동일한 규칙(a–m ↔ n–z)을 따르며 모든 단어의 대소문자 규칙을 보존합니다.',
          ],
          table: {
            headers: ['평문 (A–M)', 'ROT13 (N–Z)', '평문 (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'ROT13과 ROT5, ROT18, ROT47의 관계',
          paragraphs: [
            '표준 ROT13은 숫자, 공백, 구두점을 변경하지 않습니다. 숫자나 특수 기호도 난독화해야 하는 경우, 도구의 ROT13 블록으로 설정 패널에서 네 가지 고전적인 회전 변형 간에 직접 전환할 수 있습니다:',
          ],
          table: {
            headers: ['변형', '문자 집합', '시프트', '자기 역 변환?'],
            rows: [
              ['ROT13', '라틴 문자 A–Z, a–z (26자)', '13', '예'],
              ['ROT5', '숫자 0–9 (10자)', '5', '예'],
              ['ROT18', '문자 (ROT13) + 숫자 (ROT5)', '13 / 5', '예'],
              ['ROT47', '인쇄 가능한 ASCII 33–126 (94자)', '47', '예'],
            ],
          },
        },
        {
          heading: '역사 및 인터넷 문화',
          paragraphs: [
            'ROT13은 율리우스 시저가 문자열을 3자리 이동시켜 군사 서신을 은폐했던 고대 시저 암호의 직접적인 후손입니다. 1980년대 초, ROT13은 Usenet 뉴스그룹(특히 net.jokes, rec.puzzles, rec.arts.movies)에서 사랑받는 관행이 되었습니다. 게시자는 심각한 도청자를 막기 위해서가 아니라 독자가 메시지를 의도적으로 해독한 후에야 결말, 퀴즈 답변, 줄거리 반전을 볼 수 있는 예의 바른 속도 저하 장치로 사용했습니다.',
            '초기 뉴스 리더에 내장된 ROT13 명령이 추가되면서 수백만 명의 엔지니어, 학생, 취미가가 ROT13을 처음 접한 암호로 만났습니다. 오늘날에도 지오캐싱 미스터리 캐시, 대체 현실 게임(ARG), 프로그래밍 입문 과제, 캡처 더 플래그(CTF) 워밍업 퍼즐, 소프트웨어 생태계 전반의 고전 이스터 에그에서 찾아볼 수 있습니다.',
          ],
        },
        {
          heading: 'ROT13 인코더 & 디코더 사용법 단계별 가이드',
          paragraphs: [
            '위의 상호작용 파이프라인을 사용하여 텍스트를 즉시 변환하거나 ROT13을 다른 암호 및 바이트 인코더와 결합하세요:',
          ],
          bullets: [
            '"Hello, World!"와 같은 표준 영어 텍스트를 입력 상자에 입력하거나 붙여넣으면 즉시 "Uryyb, Jbeyq!"로 변환됩니다.',
            '숫자나 ASCII 기호를 회전할지 여부에 따라 변형 드롭다운에서 ROT13, ROT5, ROT18, ROT47 사이를 전환하세요.',
            '인코딩과 디코딩을 전환하거나 출력을 직접 편집하여 입력으로 역전파하세요.',
            '출력 형식 선택기를 Hex, Base64, 이진수 또는 십진수로 변경하여 원시 바이트를 검사하세요.',
            '+ 커넥터 버튼을 클릭하거나(Ctrl+K 누름) ROT13을 Affine, Bifid, Bacon, Enigma, RC4로 체인한 후 공유를 클릭해 북마크 가능한 URL을 복사하세요.',
          ],
        },
        {
          heading: '보안 고려 사항 및 제한 사항',
          paragraphs: [
            'ROT13은 암호학적 보안을 전혀 제공하지 않습니다. 비밀 키가 없고 고정된 13자리 회전만 있으며, ROT13을 인식하는 사람이나 디코더에 붙여넣는 사람은 누구나 1초도 안 되어 원래 메시지를 복구할 수 있습니다. 알고리즘을 모르더라도 기본 문자 빈도 분석으로 즉시 밝혀집니다.',
            '비밀번호, API 토큰, 개인 데이터, 기밀 통신을 저장하기 위해 ROT13, ROT5, ROT18, ROT47을 절대 사용하지 마십시오. 스포일러 숨기기, 퍼즐, 교실 데모, 유쾌한 텍스트 난독화에만 사용하세요.',
          ],
        },
      ],
      faq: [
        { q: 'ROT13이란 무엇이며 어떻게 작동하나요?', a: 'ROT13("13자리 회전")은 각 라틴 문자를 26자 알파벳에서 13자리 뒤의 문자로 대체하고 Z에서 A로 회전합니다. 13은 26의 절반이므로 ROT13을 두 번 적용하면 원래 텍스트가 되며, 인코딩과 디코딩은 동일한 단계를 사용합니다.' },
        { q: 'ROT13은 비밀번호나 민감한 데이터에 안전한가요?', a: '아니요. ROT13은 비밀 키가 없고 암호학적 보안을 전혀 제공하지 않습니다. 누구나 즉시 디코딩할 수 있습니다. 비밀번호, API 토큰, 민감한 데이터에 절대 사용하지 말고 현대 암호화를 사용하세요.' },
        { q: 'ROT13 텍스트를 복호화하려면 어떻게 하나요?', a: 'ROT13 암호문을 도구에 붙여넣고 디코더(ROT13은 자기 자신이 역 변환이므로 동일한 인코더도 가능)로 실행하세요. 원래 평문이 브라우저에서 즉시 나타납니다.' },
        { q: '왜 ROT13은 자기 자신이 역 변환인가요?', a: '13을 두 번 이동하면 26자 알파벳을 한 바퀴 돌아 시작 문자로 돌아오기 때문입니다. 한 번의 ROT13 패스가 인코딩과 디코딩 모두입니다.' },
        { q: 'ROT13은 숫자, 공백, 구두점을 변경하나요?', a: '표준 ROT13은 A–Z와 a–z만 회전시킵니다. 숫자, 공백, 구두점, 이모지는 변경되지 않습니다. 숫자나 기호도 회전하려면 ROT18 또는 ROT47을 사용하세요.' },
        { q: 'ROT13과 시저 암호의 차이점은 무엇인가요?', a: 'ROT13은 고정 시프트 13을 사용하는 특정 시저 암호입니다. 고전적인 시저 암호는 역사적으로 시프트 3을 사용했으며, 시저 암호는 어떤 시프트 값도 사용할 수 있습니다.' },
        { q: 'ROT13은 일반적으로 어디서 사용되나요?', a: '영화 스포일러 숨기기, 포럼의 농담 결말, 지오캐싱 퍼즐 단서, ARG 힌트, CTF 워밍업, 프로그래밍 입문 수업 — 실제 비밀보다는 캐주얼한 \'스피드 범프\'를 원하는 곳 어디에서나.' },
        { q: 'rot-13.com은 제 텍스트를 서버로 전송하나요?', a: '절대로 아닙니다. 모든 인코딩과 디코딩은 JavaScript를 사용하여 브라우저 내에서 100% 클라이언트 측에서 실행되며, 아무것도 전송, 기록, 저장되지 않습니다.' },
        { q: 'ROT5, ROT18, ROT47이란 무엇인가요?', a: '도구가 지원하는 회전 변형: ROT5는 숫자 0–9를 회전시키고, ROT18은 ROT13(문자)과 ROT5(숫자)를 결합하며, ROT47은 94개의 인쇄 가능한 ASCII 문자 전체를 회전시킵니다. ROT13과 마찬가지로 각 변형은 자기 자신이 역 변환입니다.' },
        { q: '출력을 직접 편집하여 변환을 역으로 돌릴 수 있나요?', a: '예. 양방향 작업 영역은 입력하는 동안 입력과 출력을 모두 업데이트하므로 출력 상자를 편집하면 즉시 입력으로 역전파됩니다.' },
      ],
    },
    it: {
      heading: 'Cos’è ROT 13? Traduttore ROT13 Online Gratis',
      paragraphs: [
        'ROT 13 (abbreviazione di "rotate by 13 places") è uno dei cifrari di sostituzione di lettere più semplici e riconoscibili mai creati. Sostituisce ogni lettera latina con la lettera situata 13 posizioni più avanti nell’alfabeto di 26 lettere, tornando da Z ad A. Poiché 13 è esattamente la metà di 26, ROT13 è matematicamente autoinverso: applicare la stessa trasformazione ROT13 due volte restituisce il testo originale in chiaro. Questa proprietà unica è il motivo per cui un singolo traduttore ROT13 gestisce sia il codificatore ROT13 online che il decodificatore ROT13 online senza alcuna configurazione.',
        'Tutto ciò che riguarda questa pagina viene eseguito al 100% lato client nel tuo browser utilizzando JavaScript. Il tuo testo non viene mai trasmesso a un server remoto, registrato in un database o ispezionato da script di analisi. Che tu stia nascondendo uno spoiler di un film, verificando un indizio di un enigma geocaching o testando una pipeline di cifratura a più stadi, il nostro spazio di lavoro bidirezionale aggiorna l’output istantaneamente mentre digiti — e ti permette di modificare direttamente sia l’Input che l’Output.',
      ],
      sections: [
        {
          heading: 'Tabella di Mappatura dell’Alfabeto ROT 13',
          paragraphs: [
            'La mappatura qui sotto associa la prima metà dell’alfabeto inglese (A–M) direttamente con la seconda metà (N–Z). Leggendo da sinistra a destra si codifica il testo in chiaro; leggendo da destra a sinistra si decodifica il testo cifrato. Le lettere minuscole seguono esattamente la stessa regola (a–m ↔ n–z), preservando l’uso originale di maiuscole di ogni parola.',
          ],
          table: {
            headers: ['Chiaro (A–M)', 'ROT13 (N–Z)', 'Chiaro (N–Z)', 'ROT13 (A–M)'],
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
          heading: 'Come ROT13 si Relaziona a ROT5, ROT18 e ROT47',
          paragraphs: [
            'ROT13 standard lascia numeri, spazi e punteggiatura invariati. Quando è necessario offuscare anche cifre o simboli speciali, il nostro blocco ROT13 permette di passare tra quattro varianti classiche di rotazione direttamente dal pannello di impostazioni:',
          ],
          table: {
            headers: ['Variante', 'Set di Caratteri', 'Spostamento', 'Autoinverso?'],
            rows: [
              ['ROT13', 'Lettere latine A–Z, a–z (26 caratteri)', '13', 'Sì'],
              ['ROT5', 'Cifre 0–9 (10 caratteri)', '5', 'Sì'],
              ['ROT18', 'Lettere (ROT13) + Cifre (ROT5)', '13 / 5', 'Sì'],
              ['ROT47', 'ASCII stampabile 33–126 (94 caratteri)', '47', 'Sì'],
            ],
          },
        },
        {
          heading: 'Storia e Cultura di Internet',
          paragraphs: [
            'ROT13 è un discendente diretto dell’antico cifrario di Cesare, in cui Giulio Cesare spostava le lettere di 3 posizioni per oscurare la corrispondenza militare. Nei primi anni ’80, ROT13 divenne una convenzione amata sui newsgroup Usenet — in particolare net.jokes, rec.puzzles e rec.arts.movies. Gli utenti lo usavano non per sconfiggere intercettatori seri, ma come un comodo ostacolo: i lettori dovevano decodificare deliberatamente un messaggio prima di vedere una battuta, una risposta di curiosità o un colpo di scena.',
            'Poiché i primi newsgroup aggiunsero un comando ROT13 integrato, milioni di ingegneri, studenti e appassionati incontrarono ROT13 come il loro primissimo cifrario. Oggi appare ancora in misteriose cache geocaching, giochi di realtà alternativa (ARG), esercizi di programmazione introduttiva, rompicapo di riscaldamento capture-the-flag (CTF) e classici Easter egg in tutto l’ecosistema software.',
          ],
        },
        {
          heading: 'Guida Passo Passo: Usare il Codificatore e Decodificatore ROT13',
          paragraphs: [
            'Usa la pipeline interattiva sopra per convertire il testo immediatamente o combina ROT13 con altri cifrari ed encoder di byte:',
          ],
          bullets: [
            'Digita o incolla del testo nella casella Input — il testo inglese standard come "Hello, World!" diventa immediatamente "Uryyb, Jbeyq!".',
            'Cambia il menu a tendina Variante tra ROT13, ROT5, ROT18 e ROT47 a seconda che le cifre o i simboli ASCII debbano essere ruotati.',
            'Alterna tra Codifica e Decodifica, o modifica semplicemente la casella Output direttamente per retropropagare nell’Input.',
            'Ispeziona i byte grezzi cambiando il selettore di formato di Output in Hex, Base64, Binario o Decimale.',
            'Clicca il pulsante connettore + (o premi Ctrl+K) per concatenare ROT13 con Affine, Bifid, Bacon, Enigma o RC4, poi clicca Condividi per copiare un URL segnalabile.',
          ],
        },
        {
          heading: 'Considerazioni di Sicurezza e Limitazioni',
          paragraphs: [
            'ROT13 non fornisce alcuna sicurezza crittografica. Non c’è una chiave segreta, solo una rotazione fissa di 13, e chiunque riconosca ROT13 — o lo incolli in un decodificatore — recupera il messaggio originale in meno di un secondo. Anche se qualcuno non conoscesse l’algoritmo, una semplice analisi delle frequenze delle lettere lo rivela immediatamente.',
            'Non usare mai ROT13, ROT5, ROT18 o ROT47 per memorizzare password, token API, dati personali o comunicazioni riservate. Riservali esclusivamente per nascondere spoiler, enigmi, dimostrazioni in classe e offuscamento ludico di testo.',
          ],
        },
      ],
      faq: [
        { q: 'Cos’è ROT13 e come funziona?', a: 'ROT13 ("ruota di 13 posizioni") sostituisce ogni lettera latina con la lettera 13 posizioni più avanti nell’alfabeto di 26 lettere, tornando da Z ad A. Poiché 13 è la metà di 26, applicare ROT13 due volte restituisce il testo originale, quindi codificare e decodificare usano esattamente lo stesso passo.' },
        { q: 'ROT13 è abbastanza sicuro per password o dati sensibili?', a: 'No. ROT13 non ha una chiave segreta e non offre alcuna sicurezza crittografica. Chiunque può decodificarlo istantaneamente. Non usarlo mai per password, token API o dati riservati; usa invece la crittografia moderna.' },
        { q: 'Come decodifico un testo ROT13?', a: 'Incolla il testo cifrato ROT13 nello strumento ed eseguilo attraverso il decodificatore (o lo stesso codificatore, poiché ROT13 è autoinverso). Il testo in chiaro originale appare immediatamente, interamente nel tuo browser.' },
        { q: 'Perché ROT13 è l’inverso di se stesso?', a: 'Perché spostare di 13 due volte equivale a una rotazione completa di 26 lettere, che torna alla lettera di partenza. Ciò rende un singolo passaggio di ROT13 sia codifica che decodifica.' },
        { q: 'ROT13 modifica numeri, spazi o punteggiatura?', a: 'ROT13 standard ruota solo A–Z e a–z. Cifre, spazi, punteggiatura ed emoji rimangono invariati. Usa ROT18 o ROT47 se hai bisogno di ruotare anche cifre o simboli.' },
        { q: 'Qual è la differenza tra ROT13 e il cifrario di Cesare?', a: 'ROT13 è un cifrario di Cesare specifico con uno spostamento fisso di 13. Il classico cifrario di Cesare usava storicamente uno spostamento di 3, e i cifrari di Cesare possono usare qualsiasi valore di spostamento.' },
        { q: 'Dove viene comunemente usato ROT13?', a: 'Nascondere spoiler di film, battute finali su forum, indizi di enigmi geocaching, suggerimenti ARG, riscaldamenti CTF e lezioni introduttive di programmazione — ovunque tu voglia un "ostacolo" casuale piuttosto che una vera segretezza.' },
        { q: 'rot-13.com invia il mio testo a un server?', a: 'Mai. Tutta la codifica e decodifica viene eseguita al 100% nel tuo browser con JavaScript; nulla viene trasmesso, registrato o memorizzato.' },
        { q: 'Cosa sono ROT5, ROT18 e ROT47?', a: 'Varianti di rotazione supportate dallo strumento: ROT5 ruota cifre 0–9, ROT18 combina ROT13 (lettere) con ROT5 (cifre), e ROT47 ruota tutti i 94 caratteri ASCII stampabili. Come ROT13, ciascuna è autoinversa.' },
        { q: 'Posso modificare l’output direttamente per invertire la trasformazione?', a: 'Sì. Lo spazio di lavoro bidirezionale aggiorna sia l’Input che l’Output mentre digiti, quindi modificare la casella Output retropropaga istantaneamente nell’Input.' },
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
        'La máquina Enigma es el dispositivo de cifrado electromecánico más famoso de la historia. Patenteada por el ingeniero alemán Arthur Scherbius en 1918 y ampliamente desplegada durante la Segunda Guerra Mundial, Enigma cifraba texto plano a través de una cadena de ruedas cableadas giratorias (rotores), un panel de conexiones (clavijero) y un reflector fijo (Umkehrwalze). A diferencia de los cifrados de sustitución estáticos donde A siempre se convierte en la misma letra, cada pulsación de tecla avanzaba los rotores y producía un alfabeto de sustitución completamente nuevo.',
        'Nuestro simulador basado en el navegador reproduce fielmente la Enigma I (Wehrmacht de 3 rotores), la Kriegsmarine M3 (3 rotores con ruedas navales VI–VIII) y la 4-rotor Kriegsmarine M4 (usada en submarinos con reflectores finos B-thin y C-thin). Todos los cálculos se ejecutan localmente en JavaScript, por lo que tus configuraciones y mensajes nunca salen de tu dispositivo.',
      ],
      sections: [
        {
          heading: 'Ruta de la Señal a Través de una Máquina Enigma',
          paragraphs: [
            'Cuando un operador presiona una tecla, la corriente eléctrica sigue un recorrido de ida y vuelta simétrico a través de cada componente configurado. Debido a que el reflector devuelve la corriente a lo largo de un cable diferente del mismo conjunto de rotores, toda la máquina es una involución, lo que significa que el cifrado y el descifrado son operaciones idénticas cuando se inician con la misma configuración de clave.',
          ],
          bullets: [
            'Teclado → Clavijero (Steckerbrett): intercambia hasta 10 pares de letras configurados antes de entrar a los rotores.',
            'Rotor Derecho → Rotor Medio → Rotor Izquierdo (más la 4.ª rueda griega Beta/Gamma en M4): cada rueda aplica un cableado interno de 26 letras desordenado desplazado por su posición actual y ajuste de anillo.',
            'Reflector (Umkehrwalze): empareja cada letra con una letra diferente y envía la señal de vuelta a través de los rotores en orden inverso.',
            'Camino de regreso: Izquierda → Medio → Derecho → Clavijero → Panel de lámparas, encendiendo el carácter cifrado (o descifrado).',
          ],
        },
        {
          heading: 'Mecánica de Avance y Doble Avance Auténtica',
          paragraphs: [
            'Antes de cifrar cada letra, el rotor derecho avanza una posición. Cada rotor lleva una o más muescas de giro; cuando el rotor derecho cruza su muesca, activa el rotor medio. Debido al diseño de trinquete mecánico del hardware Enigma real, cuando el propio rotor medio descansa sobre su propia muesca de giro, presionar la siguiente tecla avanza tanto el rotor medio como el izquierdo simultáneamente, una famosa peculiaridad conocida como doble avance. Nuestro simulador reproduce este comportamiento exacto para que vectores de prueba como "AAAAA" → "BDZGO" (Enigma I, Rotores I-II-III, Reflector B, Anillos AAA, Posiciones AAA) coincidan con las máquinas históricas letra por letra.',
          ],
        },
        {
          heading: 'Configuración de Claves Explicada',
          paragraphs: [
            'Para descifrar un mensaje Enigma con éxito, el destinatario debe igualar cada configuración utilizada durante el cifrado:',
          ],
          table: {
            headers: ['Configuración', 'Función', 'Impacto en la Salida'],
            rows: [
              ['Modelo (I, M3, M4)', 'Selecciona el conjunto de rotores y reflector', 'M4 añade una cuarta rueda griega no avanzadora y un reflector fino'],
              ['Orden de Rotores', 'Elige qué ruedas se colocan en cada ranura', 'Define las permutaciones de cableado interno'],
              ['Ajustes de Anillo (Ringstellung)', 'Desplaza el cableado en relación con el anillo del alfabeto', 'Desplaza el alineamiento de la muesca de giro y el cableado interno'],
              ['Posiciones Iniciales (Grundstellung)', 'Letra visible inicial en cada rotor', 'Determina el alfabeto de sustitución inicial'],
              ['Clavijero (Steckerbrett)', 'Intercambia pares de letras (ej. "AB CD")', 'Multiplica dramáticamente el astronómico espacio de claves'],
            ],
          },
        },
        {
          heading: 'Cómo se Rompió Enigma en Bletchley Park',
          paragraphs: [
            'A pesar de tener aproximadamente 158 trillones de configuraciones diarias posibles, Enigma tenía debilidades matemáticas y operativas fatales. Primero, los criptoanalistas polacos Marian Rejewski, Jerzy Różycki y Henryk Zygalski explotaron claves de mensaje repetidas en la década de 1930. Durante la Segunda Guerra Mundial, Alan Turing, Gordon Welchman y el equipo de Bletchley Park construyeron el Bombe electromecánico para automatizar el descubrimiento de claves.',
            'Crucialmente, el reflector de Enigma garantizaba que una letra nunca pudiera cifrarse a sí misma. Combinado con formulaciones militares predecibles ("cribas" como informes meteorológicos), los analistas podían eliminar millones de configuraciones de rotores rápidamente. Hoy, Enigma sigue siendo un monumento extraordinario a la criptografía clásica, las matemáticas y la informática temprana.',
          ],
        },
      ],
      faq: [
        { q: '¿Qué es la máquina Enigma?', a: 'La máquina Enigma es un famoso dispositivo de cifrado electromecánico patentado por Arthur Scherbius en 1918 y utilizado extensamente por la Alemania Nazi durante la Segunda Guerra Mundial. Cifra texto plano a través de rotores, un panel de conexiones (clavijero) y un reflector, produciendo un alfabeto de sustitución diferente en cada pulsación de tecla.' },
        { q: '¿Cómo funciona una máquina Enigma?', a: "Al presionar una tecla, la corriente pasa por el clavijero, luego a través de una cadena de rotores hasta un reflector y de vuelta, iluminando una letra en el panel de lámparas. Cada pulsación de tecla avanza los rotores, por lo que la sustitución cambia constantemente, a diferencia de los cifrados simples donde una letra siempre se asigna al mismo sustituto." },
        { q: "¿Por qué una letra Enigma no puede cifrarse a sí misma?", a: "El reflector siempre conecta cada contacto de entrada a un contacto de salida diferente, y la ruta de regreso es simétrica. Esta propiedad matemática garantizaba que ninguna letra se cifrara jamás a sí misma, una debilidad que los criptoanalistas de Bletchley Park explotaron." },
        { q: '¿Qué son los rotores Enigma y qué hacen los ajustes de anillo?', a: 'Los rotores son ruedas cableadas que aplican permutaciones de letras desordenadas. Los ajustes de anillo (Ringstellung) desplazan el cableado del rotor en relación con el anillo del alfabeto, cambiando dónde caen las muescas de giro y alterando la sustitución interna para cada letra.' },
        { q: '¿Qué es el clavijero (Steckerbrett)?', a: 'El clavijero intercambia pares de letras antes y después del conjunto de rotores; por ejemplo, "AB" intercambia A↔B. Se pueden configurar hasta 10 pares, y ninguna letra puede aparecer en más de un par. Multiplica masivamente el espacio de claves de Enigma.' },
        { q: '¿Cuál es la diferencia entre Enigma I, M3 y M4?', a: 'Enigma I es el modelo estándar Wehrmacht de 3 rotores. M3 es la versión naval de 3 rotores de la Kriegsmarine con ruedas VI–VIII. M4 es el modelo de 4 rotores de submarino, que añade una rueda griega no avanzadora (Beta o Gamma) y un reflector fino (B-thin o C-thin) para mayor seguridad.' },
        { q: '¿Es Enigma segura hoy en día?', a: 'No. Enigma fue rota durante la Segunda Guerra Mundial en Bletchley Park y puede ser atacada por fuerza bruta instantáneamente en hardware moderno. Usa nuestro simulador estrictamente para estudio histórico, educación, acertijos CTF y demostraciones de criptografía clásica, no para secretos reales.' },
        { q: '¿Por qué "AAAAA" se cifra como "BDZGO"?', a: 'Con Enigma I, Rotores I-II-III, Reflector B, anillos AAA, posiciones iniciales AAA y clavijero vacío, el rotor derecho avanza a B, C, D, E, F en cinco letras. Esto reproduce el conocido vector de prueba histórico "BDZGO" letra por letra.' },
        { q: '¿Cómo descifro un mensaje Enigma?', a: 'El descifrado es idéntico al cifrado: configura el simulador exactamente con el mismo modelo, orden de rotores, ajustes de anillo, posiciones iniciales, reflector y pares de clavijero utilizados durante el cifrado, luego escribe el texto cifrado. Debido a la simetría del reflector, el texto plano original se ilumina.' },
        { q: '¿Salen mis datos Enigma de mi navegador?', a: 'Nunca. Cada cálculo de rotor, intercambio de clavijero y mapeo de reflector se ejecuta localmente en JavaScript dentro de tu navegador. Tu configuración y mensajes nunca se transmiten a un servidor, se registran ni se almacenan.' },
      ],
    },
    ja: {
      heading: 'エニグマ暗号機シミュレーター (I, M3, M4) — ローター暗号の仕組み',
      paragraphs: [
        'エニグマ機は歴史上最も有名な電気機械式暗号機です。ドイツ人技師アルトゥール・シェルビウスが1918年に特許を取得し、第二次世界大戦中に広く配備されました。エニグマは、回転する配線済みローター（ローター）、プラグボード（Steckerbrett）、固定リフレクター（Umkehrwalze）の連鎖によって平文を暗号化します。Aが常に同じ文字になる静的換字式暗号とは異なり、キーを押すたびにローターが進み、毎回異なる換字アルファベットが生成されます。',
        'このブラウザベースのシミュレーターは、Enigma I（Wehrmacht 3ローター）、Kriegsmarine M3（3ローター、海軍用ホイールVI–VIII）、4ローターのKriegsmarine M4（Uボート用、薄型リフレクターB-thin/C-thin使用）を忠実に再現します。すべての計算はJavaScriptでローカルに実行されるため、設定とメッセージはデバイスから外に出ることはありません。',
      ],
      sections: [
        {
          heading: 'エニグマ機における信号経路',
          paragraphs: [
            'オペレーターがキーを押すと、電気信号は設定されたすべてのコンポーネントを対称的な往復経路で辿ります。リフレクターが同じロータースタック内の別のワイヤに信号を跳ね返すため、機械全体が対合（involution）となり、同じキー設定から開始すると暗号化と復号化は同じ操作になります。',
          ],
          bullets: [
            'キーボード → プラグボード（Steckerbrett）：ローターに入る前に最大10組の文字ペアを入れ替えます。',
            '右ローター → 中ローター → 左ローター（M4では4番目のギリシャホイールBeta/Gammaを追加）：各ホイールは、現在の位置とリング設定でシフトされた26文字の内部配線を適用します。',
            'リフレクター（Umkehrwalze）：各文字を別の文字にペアリングし、信号を逆順でローター経由に戻します。',
            '戻り経路：左 → 中 → 右 → プラグボード → ランプボード、暗号化（または復号化）された文字を点灯させます。',
          ],
        },
        {
          heading: '本物のステップおよびダブルステップ機構',
          paragraphs: [
            '各文字が暗号化される前に、右端のローターが1位置進みます。各ローターには1つ以上のターンオーバーノッチがあり、右ローターがノッチを越えると中ローターが作動します。実際のエニグマ機の機械的なトリック設計により、中ローター自身が自身のターンオーバーノッチに位置している場合、次のキーを押すと中ローターと左ローターが同時に進みます。この有名な特徴をダブルステップと呼びます。このシミュレーターはこの動作を正確に再現しているため、テストベクトル "AAAAA" → "BDZGO"（Enigma I、ローターI-II-III、リフレクターB、リングAAA、位置AAA）が歴史的な機械と文字通り一致します。',
          ],
        },
        {
          heading: 'キー設定の説明',
          paragraphs: [
            'エニグマメッセージを正常に復号するには、受信者が暗号化時に使用されたすべての設定を一致させる必要があります：',
          ],
          table: {
            headers: ['設定', '役割', '出力への影響'],
            rows: [
              ['モデル（I, M3, M4）', 'ローターとリフレクターのセットを選択', 'M4は非ステップの第4ギリシャホイールと薄型リフレクターを追加'],
              ['ローター順序', '各スロットに配置するホイールを選択', '内部配線の順列を定義'],
              ['リング設定（Ringstellung）', 'アルファベットリングに対する配線のオフセット', 'ターンオーバーノッチの位置合わせと内部配線をシフト'],
              ['開始位置（Grundstellung）', '各ローターの初期表示文字', '開始の換字アルファベットを決定'],
              ['プラグボード（Steckerbrett）', '文字ペアを入れ替え（例 "AB CD"）', '鍵空間を劇的に拡大'],
            ],
          },
        },
        {
          heading: 'ブレッチリー・パークにおけるエニグマ解読',
          paragraphs: [
            'おおよそ15800京の日次設定があるにもかかわらず、エニグマには致命的な数学的および運用上の弱点がありました。まず、ポーランドの暗号解読者マリアン・レイェフスキ、ジェルジー・ロジツキ、ヘンリク・ツィガルスキーが1930年代に繰り返しメッセージキーを悪用しました。第二次世界大戦中、アラン・チューリング、ゴードン・ウェルチマン、ブレッチリー・パークのチームが電気機械式ボンベを構築し、キー発見を自動化しました。',
            '重要なのは、エニグマのリフレクターにより文字が自分自身に暗号化されることがないという点です。予測可能な軍事用語（「気象報告書」などのcrib）と組み合わせることで、解読者は数百万のローター設定を迅速に排除できました。今日、エニグマは古典暗号、数学、初期計算機の驚くべき記念碑として残っています。',
          ],
        },
      ],
      faq: [
        { q: 'エニグマ機とは何ですか？', a: 'エニグマ機は、1918年にアルトゥール・シェルビウスが特許を取得し、第二次世界大戦中にナチス・ドイツで広く使用された有名な電気機械式暗号機です。ローター、プラグボード（Steckerbrett）、リフレクターによって平文を換字し、キーを押すたびに異なる換字アルファベットを生成します。' },
        { q: 'エニグマ機はどのように動作しますか？', a: 'キーを押すと電流がプラグボードを通り、ローターの連鎖を経てリフレクターに到達し、再び戻ってランプボードの文字を点灯させます。キーを押すたびにローターが進み、換字が常に変化します。単純な暗号では1文字が常に同じ代替文字に対応するのとは異なります。' },
        { q: 'なぜエニグマの文字は自分自身に暗号化されないのですか？', a: 'リフレクターは常に各入力接点を異なる出力接点に配線し、戻り経路は対称です。この数学的特性により、どの文字も自分自身に暗号化されることがなく、ブレッチリー・パークの暗号解読者によって悪用された弱点となりました。' },
        { q: 'エニグマのローターとは何か、リング設定は何をしますか？', a: 'ローターは換字された文字順列を適用する配線済みのホイールです。リング設定（Ringstellung）はアルファベットリングに対するローター配線をオフセットし、ターンオーバーノッチの位置をシフトしてすべての文字の内部換字を変更します。' },
        { q: 'プラグボード（Steckerbrett）とは何ですか？', a: 'プラグボードはロータースタックの前後で文字ペアを入れ替えます。例えば "AB" は A↔B を入れ替えます。最大10組まで設定可能で、1つの文字が複数のペアに登場することはできません。エニグマの鍵空間を大幅に倍増させます。' },
        { q: 'Enigma I、M3、M4の違いは何ですか？', a: 'Enigma Iは標準的なWehrmacht 3ローター模型です。M3はKriegsmarine 3ローター海軍版でホイールVI–VIIIを使用します。M4はUボート用の4ローター模型で、非ステップのギリシャホイール（BetaまたはGamma）と薄型リフレクター（B-thinまたはC-thin）を追加してセキュリティを強化しています。' },
        { q: 'エニグマは今日でも安全ですか？', a: 'いいえ。エニグマは第二次世界大戦中にブレッチリー・パークで破られ、現代のハードウェアでは即座に総当たり攻撃が可能です。このシミュレーターは歴史的研究、教育、CTFパズル、古典暗号のデモンストレーション専用であり、実際の秘密には使用しないでください。' },
        { q: 'なぜ "AAAAA" は "BDZGO" に暗号化されるのですか？', a: 'Enigma I、ローターI–II–III、リフレクターB、リングAAA、開始位置AAA、空のプラグボードの場合、右ローターは5文字にわたってB, C, D, E, Fへと進みます。これにより、よく知られた歴史的テストベクトル "BDZGO" が文字通り再現されます。' },
        { q: 'エニグマメッセージを復号するにはどうすればよいですか？', a: '復号は暗号化と同じ操作です。暗号化に使用したのと完全に同じモデル、ローター順序、リング設定、開始位置、リフレクター、プラグボードペアでシミュレーターを設定し、暗号文を入力してください。リフレクターの対称性により、元の平文が点灯します。' },
        { q: 'エニグマのデータはブラウザから外に出ますか？', a: '決してありません。すべてのローター計算、プラグボード交換、リフレクターのマッピングはブラウザ内のJavaScriptでローカルに実行されます。設定とメッセージはサーバーに送信、記録、保存されることは決してありません。' },
      ],
    },
    zh: {
      heading: '恩尼格玛密码机模拟器 (I, M3, M4) — 转子加密原理',
      paragraphs: [
        '恩尼格玛密码机是有史以来最著名的电动机械式密码设备。由德国工程师亚瑟·谢尔比乌斯于1918年申请专利，并在第二次世界大战期间广泛部署，恩尼格玛通过一串旋转的带线转子（转子）、插线板（Steckerbrett）和固定反射器（Umkehrwalze）对明文进行混淆。与A始终映射为同一文字的静态替换密码不同，每次按键都会推进转子并产生全新的替换字母表。',
        '我们的浏览器模拟器忠实还原了恩尼格玛 I（Wehrmacht 3转子）、Kriegsmarine M3（带海军转子VI–VIII的3转子）和4转子Kriegsmarine M4（用于U型潜艇，带薄反射器B-thin和C-thin）。所有计算均在JavaScript中本地运行，因此您的设置和消息永远不会离开您的设备。',
      ],
      sections: [
        {
          heading: '恩尼格玛密码机中的信号路径',
          paragraphs: [
            '当操作员按下按键时，电流沿着对称的往返路径经过每个配置的组件。由于反射器将电流沿同一转子堆栈中的另一根线弹回，整台机器是一个自逆（involution），这意味着在相同密钥设置下启动时，加密和解密是相同的操作。',
          ],
          bullets: [
            '键盘 → 插线板（Steckerbrett）：在进入转子之前交换最多10对配置的字母。',
            '右转子 → 中转子 → 左转子（M4上额外的第4个希腊转子Beta/Gamma）：每个转子应用一个由当前位置和环设置移位的26字母内部混淆连线。',
            '反射器（Umkehrwalze）：将每个字母配对到不同的字母，并将信号以相反顺序发回转子。',
            '返回路径：左 → 中 → 右 → 插线板 → 灯板，点亮加密（或解密）的字符。',
          ],
        },
        {
          heading: '真实的转子步进与双步进机制',
          paragraphs: [
            '在每个字母被加密之前，最右侧转子前进一个位置。每个转子携带一个或多个转动缺口；当最右侧转子越过其缺口时，它会接合中转子。由于真实恩尼格玛硬件的机械棘轮设计，当中转子本身处于其自身转动缺口时，按下下一个按键会同时推进中转子和左转子——这一著名的怪癖称为双步进。我们的模拟器精确复制了这种行为，因此像 "AAAAA" → "BDZGO"（恩尼格玛 I，转子I-II-III，反射器B，环AAA，位置AAA）这样的测试向量能与历史机器逐字母匹配。',
          ],
        },
        {
          heading: '密钥设置说明',
          paragraphs: [
            '要成功解密恩尼格玛消息，接收者必须匹配加密期间使用的每个设置：',
          ],
          table: {
            headers: ['设置', '作用', '对输出的影响'],
            rows: [
              ['型号（I, M3, M4）', '选择转子和反射器集合', 'M4增加非步进第4个希腊转子和薄反射器'],
              ['转子顺序', '选择哪些转子放在每个槽中', '定义内部连线排列'],
              ['环设置（Ringstellung）', '将连线相对于字母环移位', '移动转动缺口对齐和内部连线'],
              ['初始位置（Grundstellung）', '每个转子上的初始可见字母', '确定开始替换字母表'],
              ['插线板（Steckerbrett）', '交换字母对（例如 "AB CD"）', '剧烈扩大天文数字的密钥空间'],
            ],
          },
        },
        {
          heading: '布莱切利园如何破解恩尼格玛',
          paragraphs: [
            '尽管有大约158京（158 quintillion）种可能的每日配置，恩尼格玛存在致命的数学和操作弱点。首先，波兰密码分析家玛丽安·雷耶夫斯基、杰日·罗热茨基和亨利克·齐加斯基在1930年代利用了重复消息密钥。第二次世界大战期间，艾伦·图灵、戈登·韦尔奇曼和布莱切利园的团队建造了电动机械式炸弹（Bombe）来自动化密钥发现。',
            '至关重要的是，恩尼格玛的反射器保证了一个字母永远不会加密为其自身。结合可预测的军事措辞（“crib”如天气报告），分析家可以快速排除数百万个转子设置。今天，恩尼格玛仍然是古典密码学、数学和早期计算机的非凡纪念碑。',
          ],
        },
      ],
      faq: [
        { q: '什么是恩尼格玛密码机？', a: '恩尼格玛密码机是一种著名的电动机械式密码设备，由亚瑟·谢尔比乌斯于1918年申请专利，在二战期间被纳粹德国广泛使用。它通过转子、插线板（Steckerbrett）和反射器对明文进行混淆，每次按键都会产生不同的替换字母表。' },
        { q: '恩尼格玛密码机是如何工作的？', a: '按下按键会将电流发送到插线板，然后通过一串转子到反射器并返回，点亮灯板上的字母。每次按键都会推进转子，因此替换字母表不断变化，与始终用相同替代字母的简单密码不同。' },
        { q: '为什么恩尼格玛的字母不能加密为其自身？', a: '反射器始终将每个输入触点连接到不同的输出触点，且回程路径是对称的。这一数学属性保证了没有字母会加密为其自身——布莱切利园的密码分析家利用了这一弱点。' },
        { q: '恩尼格玛转子是什么，环设置有什么作用？', a: '转子是应用混淆字母排列的带线轮子。环设置（Ringstellung）将转子连线相对于字母环移位，改变转动缺口的位置并为每个字母改变内部替换。' },
        { q: '什么是插线板（Steckerbrett）？', a: '插线板在转子堆栈前后交换字母对，例如 "AB" 交换 A↔B。最多可配置10对，且没有字母会出现在多于一对中。它大大扩大了恩尼格玛的密钥空间。' },
        { q: '恩尼格玛 I、M3 和 M4 之间有什么区别？', a: '恩尼格玛 I 是标准的Wehrmacht 3转子型号。M3 是Kriegsmarine 3转子海军版本，使用转子 VI–VIII。M4 是4转子U型潜艇型号，增加了非步进希腊转子（Beta或Gamma）和薄反射器（B-thin或C-thin）以增加安全性。' },
        { q: '恩尼格玛今天还安全吗？', a: '不安全。恩尼格玛在二战期间被布莱切利园破解，在现代硬件上可以瞬间暴力破解。请仅将我们的模拟器用于历史研究、教育、CTF谜题和古典密码演示——不要用于真实秘密。' },
        { q: '为什么 "AAAAA" 会加密为 "BDZGO"？', a: '使用恩尼格玛 I，转子 I–II–III，反射器 B，环 AAA，初始位置 AAA，空插线板，最右转子在五个字母中依次前进到 B, C, D, E, F。这精确复现了著名的历史测试向量 "BDZGO"。' },
        { q: '如何解密恩尼格玛消息？', a: '解密与加密完全相同的操作：将模拟器设置为加密时使用的完全相同的型号、转子顺序、环设置、初始位置、反射器和插线板对，然后输入密文。由于反射器的对称性，原始明文会点亮。' },
        { q: '我的恩尼格玛数据会离开浏览器吗？', a: '绝不会。每个转子计算、插线板交换和反射器映射都在您的浏览器中的JavaScript里本地运行。您的设置和消息从不被传输到服务器、记录或存储。' },
      ],
    },
    fr: {
      heading: 'Simulateur Machine Enigma (I, M3, M4) — Fonctionnement des rotors',
      paragraphs: [
        'La machine Enigma est le dispositif de chiffrement électromécanique le plus célèbre de l’histoire. Brevetée par l’ingénieur allemand Arthur Scherbius en 1918 et largement déployée durant la Seconde Guerre mondiale, Enigma brouillait le texte en clair par une chaîne de roues câblées rotatives (rotors), un tableau de connexions (Steckerbrett) et un réflecteur fixe (Umkehrwalze). Contrairement aux chiffres de substitution statiques où A devient toujours la même lettre, chaque touche actionnée avançait les rotors et produisait un nouvel alphabet de substitution.',
        'Notre simulateur basé sur le navigateur reproduit fidèlement l’Enigma I (Wehrmacht 3-rotor), la Kriegsmarine M3 (3-rotor avec roues navales VI–VIII) et la 4-rotor Kriegsmarine M4 (utilisée sur les U-boats avec les réflecteurs minces B-thin et C-thin). Tous les calculs s’effectuent localement en JavaScript, de sorte que vos réglages et messages ne quittent jamais votre appareil.',
      ],
      sections: [
        {
          heading: 'Chemin du Signal à Travers une Machine Enigma',
          paragraphs: [
            'Lorsqu’un opérateur appuie sur une touche, le courant électrique suit un parcours symétrique aller-retour à travers chaque composant configuré. Comme le réflecteur renvoie le courant par un autre fil de la même pile de rotors, toute la machine est une involution — ce qui signifie que le chiffrement et le déchiffrement sont des opérations identiques lorsqu’on part des mêmes réglages de clé.',
          ],
          bullets: [
            'Clavier → Tableau de connexions (Steckerbrett) : permute jusqu’à 10 paires de lettres configurées avant d’entrer dans les rotors.',
            'Rotor droit → Rotor milieu → Rotor gauche (plus la 4e roue grecque Beta/Gamma sur M4) : chaque roue applique un câblage interne de 26 lettres brouillé décalé par sa position actuelle et son réglage de bague.',
            'Réflecteur (Umkehrwalze) : appaire chaque lettre à une lettre différente et renvoie le signal à travers les rotors dans l’ordre inverse.',
            'Chemin de retour : Gauche → Milieu → Droit → Tableau de connexions → Tableau de lampes, allumant la lettre chiffrée (ou déchiffrée).',
          ],
        },
        {
          heading: 'Mécanisme d’Avancement et Double Avancement Authentique',
          paragraphs: [
            'Avant que chaque lettre ne soit chiffrée, le rotor droit avance d’une position. Chaque rotor comporte une ou plusieurs encoches de bascule ; lorsque le rotor droit franchit son encoche, il entraîne le rotor milieu. En raison de la conception mécanique à cliquet des véritables machines Enigma, lorsque le rotor milieu repose sur sa propre encoche de bascule, appuyer sur la touche suivante avance simultanément le rotor milieu et le rotor gauche — une particularité célèbre connue sous le nom de double-avancement. Notre simulateur reproduit ce comportement exact, de sorte que les vecteurs de test tels que "AAAAA" → "BDZGO" (Enigma I, Rotors I-II-III, Réflecteur B, Bagues AAA, Positions AAA) correspondent aux machines historiques lettre pour lettre.',
          ],
        },
        {
          heading: 'Réglages de Clé Expliqués',
          paragraphs: [
            'Pour déchiffrer un message Enigma avec succès, le destinataire doit reproduire exactement chaque réglage utilisé lors du chiffrement :',
          ],
          table: {
            headers: ['Réglage', 'Rôle', 'Impact sur la Sortie'],
            rows: [
              ['Modèle (I, M3, M4)', 'Sélectionne le jeu de rotors et de réflecteur', 'M4 ajoute une 4e roue grecque non avançaante et un réflecteur mince'],
              ['Ordre des Rotors', 'Choisit les roues placées dans chaque slot', 'Définit les permutations de câblage interne'],
              ['Réglages de Bague (Ringstellung)', 'Décale le câblage par rapport à l’anneau de l’alphabet', 'Décale l’alignement de l’encoche de bascule et le câblage interne'],
              ['Positions de Départ (Grundstellung)', 'Lettre visible initiale sur chaque rotor', 'Détermine l’alphabet de substitution de départ'],
              ['Tableau de connexions (Steckerbrett)', 'Permute des paires de lettres (ex. "AB CD")', 'Multiplie considérablement l’espace astronomique des clés'],
            ],
          },
        },
        {
          heading: 'Comment Enigma Fut Cassé à Bletchley Park',
          paragraphs: [
            'Malgré environ 158 trillions de configurations quotidiennes possibles, Enigma présentait des faiblesses mathématiques et opérationnelles fatales. D’abord, les cryptanalystes polonais Marian Rejewski, Jerzy Różycki et Henryk Zygalski exploitaient les clés de message répétées dans les années 1930. Pendant la Seconde Guerre mondiale, Alan Turing, Gordon Welchman et l’équipe de Bletchley Park construisirent le Bombe électromécanique pour automatiser la découverte des clés.',
            'Crucialement, le réflecteur d’Enigma garantissait qu’une lettre ne pouvait jamais se chiffrer en elle-même. Combiné à des formulations militaires prévisibles (« cribs » comme les bulletins météo), les analystes pouvaient éliminer des millions de réglages de rotors rapidement. Aujourd’hui, Enigma reste un monument extraordinaire à la cryptographie classique, aux mathématiques et à l’informatique ancienne.',
          ],
        },
      ],
      faq: [
        { q: 'Qu’est-ce que la machine Enigma ?', a: 'La machine Enigma est un célèbre dispositif de chiffrement électromécanique breveté par Arthur Scherbius en 1918 et utilisé largement par l’Allemagne nazie durant la Seconde Guerre mondiale. Elle brouille le texte en clair par des rotors, un tableau de connexions (Steckerbrett) et un réflecteur, produisant un alphabet de substitution différent à chaque touche actionnée.' },
        { q: 'Comment fonctionne une machine Enigma ?', a: 'Appuyer sur une touche envoie le courant à travers le tableau de connexions, puis à travers une chaîne de rotors jusqu’à un réflecteur et retour, allumant une lettre du tableau de lampes. Chaque touche actionnée fait avancer les rotors, donc la substitution change constamment — contrairement aux chiffres simples où une lettre se mappe toujours au même substitut.' },
        { q: "Pourquoi une lettre Enigma ne peut-elle pas se chiffrer en elle-même ?", a: 'Le réflecter câble toujours chaque contact d’entrée vers un contact de sortie différent, et le chemin de retour est symétrique. Cette propriété mathématique garantissait qu’aucune lettre ne se chiffrait jamais en elle-même — une faiblesse exploitée par les cryptanalystes de Bletchley Park.' },
        { q: 'Que sont les rotors Enigma et que font les réglages de bague ?', a: 'Les rotors sont des roues câblées qui appliquent des permutations de lettres brouillées. Les réglages de bague (Ringstellung) décalent le câblage du rotor par rapport à l’anneau de l’alphabet, déplaçant l’emplacement des encoches de bascule et modifiant la substitution interne pour chaque lettre.' },
        { q: 'Que sont le tableau de connexions (Steckerbrett) ?', a: 'Le tableau de connexions permute des paires de lettres avant et après la pile de rotors — par exemple "AB" permute A↔B. Jusqu’à 10 paires peuvent être configurées, et aucune lettre ne peut apparaître dans plus d’une paire. Il multiplie massivement l’espace de clés d’Enigma.' },
        { q: 'Quelle est la différence entre Enigma I, M3 et M4 ?', a: 'Enigma I est le modèle Wehrmacht standard à 3 rotors. M3 est la version navale à 3 rotors de la Kriegsmarine avec les roues VI–VIII. M4 est le modèle U-boat à 4 rotors, ajoutant une roue grecque non avançaante (Beta ou Gamma) et un réflecteur mince (B-thin ou C-thin) pour une sécurité accrue.' },
        { q: 'Enigma est-elle encore sécurisée aujourd’hui ?', a: 'Non. Enigma a été cassée pendant la Seconde Guerre mondiale à Bletchley Park et peut être brute-forcée instantanément sur du matériel moderne. Utilisez notre simulateur strictement pour l’étude historique, l’éducation, les énigmes CTF et les démonstrations de cryptographie classique — pas pour de vrais secrets.' },
        { q: 'Pourquoi "AAAAA" se chiffre-t-il en "BDZGO" ?', a: 'Avec Enigma I, Rotors I–II–III, Réflecteur B, bagues AAA, positions de départ AAA et tableau de connexions vide, le rotor droit avance sur B, C, D, E, F sur cinq lettres. Cela reproduit le célèbre vecteur de test historique "BDZGO" lettre pour lettre.' },
        { q: 'Comment déchiffrer un message Enigma ?', a: 'Le déchiffrement est identique au chiffrement : réglez le simulateur exactement avec le même modèle, ordre des rotors, réglages de bagues, positions de départ, réflecteur et paires de tableau de connexions utilisés lors du chiffrement, puis tapez le texte chiffré. En raison de la symétrie du réflecteur, le texte en clair d’origine s’allume.' },
        { q: 'Mes données Enigma quittent-elles mon navigateur ?', a: 'Jamais. Chaque calcul de rotor, chaque permutation du tableau de connexions et chaque mappage du réflecter s’exécutent localement en JavaScript dans votre navigateur. Vos réglages et messages ne sont jamais transmis à un serveur, consignés ou stockés.' },
      ],
    },
    de: {
      heading: 'Enigma-Maschine Simulator (I, M3, M4) — Funktionsweise der Walzen',
      paragraphs: [
        'Die Enigma-Maschine ist die berühmteste elektromechanische Chiffriermaschine der Geschichte. 1918 vom deutschen Ingenieur Arthur Scherbius patentiert und im Zweiten Weltkrieg weit verbreitet, verschlüsselte Enigma Klartext durch eine Kette rotierender verdrahteter Walzen (Walzen), ein Steckerbrett und eine feste Umkehrwalze. Im Gegensatz zu statischen Substitutionschiffern, bei denen A immer zum gleichen Buchstaben wird, machte jeder Tastendruck die Walzen einen Schritt weiter und erzeugte ein brandneues Substitutionsalphabet.',
        'Unser browserbasierter Simulator reproduziert Enigma I (Wehrmacht 3-Walzen), Kriegsmarine M3 (3-Walzen mit Marinewalzen VI–VIII) und die 4-Walzen Kriegsmarine M4 (verwendet auf U-Booten mit dünnen Umkehrwalzen B-thin und C-thin) getreulich. Alle Berechnungen laufen lokal in JavaScript, sodass Ihre Einstellungen und Nachrichten Ihr Gerät nie verlassen.',
      ],
      sections: [
        {
          heading: 'Signalweg Durch Eine Enigma-Maschine',
          paragraphs: [
            'Wenn ein Bediener eine Taste drückt, folgt der elektrische Strom einem symmetrischen Rundweg durch jede konfigurierte Komponente. Da die Umkehrwalze den Strom entlang einer anderen Leitung desselben Walzenstapels zurückwirft, ist die gesamte Maschine eine Involution – das bedeutet, dass Verschlüsselung und Entschlüsselung bei denselben Schlüsselseinstellungen identische Operationen sind.',
          ],
          bullets: [
            'Tastatur → Steckerbrett: tauscht bis zu 10 konfigurierte Buchstabenpaare aus, bevor die Walzen erreicht werden.',
            'Rechte Walze → Mittlere Walze → Linke Walze (plus 4. griechisches Rad Beta/Gamma bei M4): jedes Rad wendet eine vermischte 26-Buchstaben-Interne Verdrahtung an, die durch seine aktuelle Position und Ringstellung verschoben ist.',
            'Umkehrwalze: paariert jeden Buchstaben mit einem anderen Buchstaben und sendet das Signal in umgekehrter Reihenfolge zurück durch die Walzen.',
            'Rückweg: Links → Mitte → Rechts → Steckerbrett → Lampenfeld, leuchtet den verschlüsselten (oder entschlüsselten) Buchstaben auf.',
          ],
        },
        {
          heading: 'Authentische Walzenschaltung & Doppelschritt-Mechanik',
          paragraphs: [
            'Vor jedem Buchstaben, der verschlüsselt wird, bewegt sich die rechte Walze um eine Position weiter. Jede Walze hat eine oder mehrere Umschaltkerben; wenn die rechte Walze ihre Kerbe überquert, greift sie die mittlere Walze. Aufgrund der mechanischen Sperrkonstruktion echter Enigma-Hardware, wenn sich die mittlere Walze selbst auf ihrer eigenen Umschaltkerbe befindet, werden durch Drücken der nächsten Taste sowohl die mittlere als auch die linke Walze gleichzeitig vorwärts bewegt – eine berühmte Besonderheit namens Doppelschritt. Unser Simulator reproduziert dieses exakte Verhalten, sodass Testvektoren wie "AAAAA" → "BDZGO" (Enigma I, Walzen I-II-III, Umkehrwalze B, Ringe AAA, Positionen AAA) mit historischen Maschinen Buchstabe für Buchstabe übereinstimmen.',
          ],
        },
        {
          heading: 'Schlüsseleinstellungen Erklärt',
          paragraphs: [
            'Um eine Enigma-Nachricht erfolgreich zu entschlüsseln, muss der Empfänger jede Einstellung übereinstimmen lassen, die während der Verschlüsselung verwendet wurde:',
          ],
          table: {
            headers: ['Einstellung', 'Rolle', 'Auswirkung auf die Ausgabe'],
            rows: [
              ['Modell (I, M3, M4)', 'Wählt den Walzen- und Umkehrwalzensatz aus', 'M4 fügt ein nicht-schreitendes 4. griechisches Rad und eine dünne Umkehrwalze hinzu'],
              ['Walzenordnung', 'Wählt, welche Walzen in welchen Schlitz sitzen', 'Definiert die internen Verdrahtungspermutationen'],
              ['Ringstellungen (Ringstellung)', 'Verschiebt die Verdrahtung relativ zum Alphabetring', 'Verschiebt die Ausrichtung der Umschaltkerbe und die interne Verdrahtung'],
              ['Startpositionen (Grundstellung)', 'Anfänglicher sichtbarer Buchstabe auf jeder Walze', 'Bestimmt das startende Substitutionsalphabet'],
              ['Steckerbrett', 'Tauscht Buchstabenpaare aus (z. B. "AB CD")', 'Multipliziert den astronomischen Schlüsselraum dramatisch'],
            ],
          },
        },
        {
          heading: 'Wie Enigma in Bletchley Park Gebrochen Wurde',
          paragraphs: [
            'Trotz von etwa 158 Trillionen möglichen täglichen Konfigurationen hatte Enigma fatale mathematische und operative Schwächen. Zuerst nutzten polnische Kryptoanalytiker Marian Rejewski, Jerzy Różycki und Henryk Zygalski in den 1930er Jahren wiederholte Nachrichtenschlüssel aus. Während des Zweiten Weltkriegs bauten Alan Turing, Gordon Welchman und das Team in Bletchley Park die elektromechanische Bombe, um die Schlüsselentdeckung zu automatisieren.',
            'Zudem garantierte die Umkehrwalze von Enigma, dass ein Buchstabe niemals auf sich selbst abgebildet wurde. Kombiniert mit vorhersagbaren militärischen Formulierungen ("Cribs" wie Wetterberichte) konnten Kryptoanalysten Millionen von Walzeneinstellungen schnell ausschließen. Heute bleibt Enigma ein außergewöhnliches Denkmal der klassischen Kryptographie, Mathematik und frühen Computertechnik.',
          ],
        },
      ],
      faq: [
        { q: 'Was ist die Enigma-Maschine?', a: 'Die Enigma-Maschine ist ein berühmtes elektromechanisches Chiffriergerät, patentiert von Arthur Scherbius im Jahr 1918 und von Nazi-Deutschland im Zweiten Weltkrieg weit verbreitet. Sie verschlüsselt Klartext durch Walzen, ein Steckerbrett und eine Umkehrwalze, wodurch jeder Tastendruck ein anderes Substitutionsalphabet erzeugt.' },
        { q: 'Wie funktioniert eine Enigma-Maschine?', a: 'Das Drücken einer Taste sendet Strom durch das Steckerbrett, dann durch eine Kette von Walzen zu einer Umkehrwalze und zurück, wodurch ein Buchstabe auf dem Lampenfeld aufleuchtet. Jeder Tastendruck bewegt die Walzen vorwärts, sodass sich die Substitution ständig ändert – anders als bei einfachen Chiffern, bei denen ein Buchstabe immer zum gleichen Ersatzbuchstaben wird.' },
        { q: "Warum kann ein Enigma-Buchstabe nicht auf sich selbst verschlüsselt werden?", a: "Die Umkehrwalze verdrahtet jeden Eingabekontakt immer an einen anderen Ausgabekontakt, und der Rückweg ist symmetrisch. Diese mathematische Eigenschaft garantierte, dass kein Buchstabe jemals auf sich selbst verschlüsselt wurde – eine Schwäche, die von den Kryptoanalysten in Bletchley Park ausgenutzt wurde." },
        { q: 'Was sind Enigma-Walzen und was tun Ringstellungen?', a: 'Walzen sind verdrahtete Räder, die verwirrte Buchstabenpermutationen anwenden. Ringstellungen (Ringstellung) verschieben die Walzenverdrahtung relativ zum Alphabetring, verschieben den Ort der Umschaltkerben und ändern die interne Substitution für jeden Buchstaben.' },
        { q: 'Was ist das Steckerbrett?', a: 'Das Steckerbrett tauscht Buchstabenpaare vor und nach dem Walzenstapel aus – zum Beispiel "AB" tauscht A↔B. Bis zu 10 Paare können konfiguriert werden, und kein Buchstabe darf in mehr als einem Paar vorkommen. Es vervielfacht den Schlüsselraum von Enigma massiv.' },
        { q: 'Was ist der Unterschied zwischen Enigma I, M3 und M4?', a: 'Enigma I ist das standardmäßige Wehrmacht 3-Walzen-Modell. M3 ist die 3-Walzen-Marinversion der Kriegsmarine mit den Walzen VI–VIII. M4 ist das 4-Walzen-U-Boot-Modell, das ein nicht-schreitendes griechisches Rad (Beta oder Gamma) und eine dünne Umkehrwalze (B-thin oder C-thin) für zusätzliche Sicherheit hinzufügt.' },
        { q: 'Ist Enigma heute noch sicher?', a: 'Nein. Enigma wurde während des Zweiten Weltkriegs in Bletchley Park gebrochen und kann auf moderner Hardware sofort per Brute-Force geknackt werden. Verwenden Sie unseren Simulator strikt für historisches Studium, Bildung, CTF-Rätsel und klassische Kryptographie-Demonstrationen – nicht für echte Geheimnisse.' },
        { q: 'Warum verschlüsselt sich "AAAAA" zu "BDZGO"?', a: 'Mit Enigma I, Walzen I-II-III, Umkehrwalze B, Ringe AAA, Startpositionen AAA und leerem Steckerbrett bewegt sich die rechte Walze über fünf Buchstaben hinweg nach B, C, D, E, F. Dies reproduziert den bekannten historischen Testvektor "BDZGO" buchstabe für buchstabe.' },
        { q: 'Wie entschlüssle ich eine Enigma-Nachricht?', a: 'Entschlüsselung ist identisch mit Verschlüsselung: Stellen Sie den Simulator exakt auf dasselbe Modell, Walzenordnung, Ringstellungen, Startpositionen, Umkehrwalze und Steckerbrettpaare wie während der Verschlüsselung ein, tippen Sie dann den Geheimtext ein. Aufgrund der Symmetrie der Umkehrwalze leuchtet der ursprüngliche Klartext auf.' },
        { q: 'Verlassen meine Enigma-Daten meinen Browser?', a: 'Nie. Jede Walzeberechnung, jeder Steckerbrett-Tausch und jede Umkehrwalze-Zuordnung laufen lokal in JavaScript in Ihrem Browser ab. Ihre Einstellungen und Nachrichten werden niemals an einen Server übertragen, protokolliert oder gespeichert.' },
      ],
    },
    pt: {
      heading: 'Simulador Máquina Enigma (I, M3, M4) — Como funciona a cifra de rotores',
      paragraphs: [
        'A máquina Enigma é o dispositivo de cifra eletromecânico mais famoso da história. Patenteada pelo engenheiro alemão Arthur Scherbius em 1918 e amplamente utilizada durante a Segunda Guerra Mundial, a Enigma cifrava texto claro através de uma corrente de rodas giratórias com fios (rotores), um painel de conexões (steckerbrett) e um refletor fixo (Umkehrwalze). Ao contrário de cifras de substituição estáticas, onde A sempre se torna a mesma letra, cada tecla pressionada fazia os rotores avançarem e produzia um alfabeto de substituição completamente novo.',
        'Nosso simulador baseado em navegador reproduz fielmente a Enigma I (Wehrmacht de 3 rotores), a Kriegsmarine M3 (3 rotores com rodas navais VI–VIII) e a 4-rotor Kriegsmarine M4 (usada em submarinos com refletores finos B-thin e C-thin). Todos os cálculos são executados localmente em JavaScript, então suas configurações e mensagens nunca saem do seu dispositivo.',
      ],
      sections: [
        {
          heading: 'Caminho do Sinal Através de uma Máquina Enigma',
          paragraphs: [
            'Quando um operador pressiona uma tecla, a corrente elétrica segue um caminho simétrico de ida e volta através de cada componente configurado. Como o refletor envia a corrente de volta ao longo de um fio diferente da mesma pilha de rotores, toda a máquina é uma involução — o que significa que cifrar e decifrar são operações idênticas quando iniciadas com a mesma configuração de chave.',
          ],
          bullets: [
            'Teclado → Painel de conexões (Steckerbrett): troca até 10 pares de letras configurados antes de entrar nos rotores.',
            'Rotor Direito → Rotor Médio → Rotor Esquerdo (mais a 4ª roda grega Beta/Gamma no M4): cada roda aplica uma permutação interna embaralhada de 26 letras deslocada por sua posição atual e ajuste de anel.',
            'Refletor (Umkehrwalze): emparelha cada letra com uma letra diferente e envia o sinal de volta através dos rotores em ordem inversa.',
            'Caminho de retorno: Esquerda → Médio → Direito → Painel de conexões → Painel de lâmpadas, acendendo o caractere cifrado (ou decifrado).',
          ],
        },
        {
          heading: 'Mecânica de Avanço Autêntica e Duplo Avanço',
          paragraphs: [
            'Antes de cada letra ser cifrada, o rotor direito avança uma posição. Cada rotor carrega uma ou mais moscas de virada; quando o rotor direito cruza sua mosca, ele engaja o rotor médio. Devido ao design de trinquete mecânico no hardware Enigma real, quando o rotor médio repousa sobre sua própria mosca de virada, pressionar a próxima tecla avança tanto o rotor médio quanto o esquerdo simultaneamente — uma famosa peculiaridade conhecida como duplo avanço. Nosso simulador reproduz esse comportamento exato, de modo que vetores de teste como "AAAAA" → "BDZGO" (Enigma I, Rotores I-II-III, Refletor B, Anéis AAA, Posições AAA) correspondem às máquinas históricas letra por letra.',
          ],
        },
        {
          heading: 'Configurações de Chave Explicadas',
          paragraphs: [
            'Para decifrar uma mensagem Enigma com sucesso, o destinatário deve corresponder a cada configuração usada durante a cifragem:',
          ],
          table: {
            headers: ['Configuração', 'Função', 'Impacto na Saída'],
            rows: [
              ['Modelo (I, M3, M4)', 'Seleciona o conjunto de rotores e refletor', 'M4 adiciona uma 4ª roda grega não-avancista e refletor fino'],
              ['Ordem dos Rotores', 'Escolhe quais rodas ficam em cada slot', 'Define as permutações de fiação interna'],
              ['Ajustes de Anel (Ringstellung)', 'Desloca a fiação em relação ao anel do alfabeto', 'Desloca o alinhamento da mosca de virada e a fiação interna'],
              ['Posições Iniciais (Grundstellung)', 'Letra inicial visível em cada rotor', 'Determina o alfabeto de substituição inicial'],
              ['Painel de Conexões (Steckerbrett)', 'Troca pares de letras (ex. "AB CD")', 'Multiplica dramaticamente o gigantesco espaço de chaves'],
            ],
          },
        },
        {
          heading: 'Como a Enigma Foi Quebrada em Bletchley Park',
          paragraphs: [
            'Apesar de ter aproximadamente 158 quintilhões de configurações diárias possíveis, a Enigma tinha fraquezas matemáticas e operacionais fatais. Primeiro, os criptoanalistas poloneses Marian Rejewski, Jerzy Różycki e Henryk Zygalski exploraram chaves de mensagem repetidas na década de 1930. Durante a Segunda Guerra Mundial, Alan Turing, Gordon Welchman e a equipe de Bletchley Park construíram o Bombe eletromecânico para automatizar a descoberta de chaves.',
            'Crucialmente, o refletor da Enigma garantia que uma letra nunca poderia cifrar para si mesma. Combinado com formulações militares previsíveis ("cribs" como relatórios meteorológicos), os analistas podiam eliminar milhões de configurações de rotores rapidamente. Hoje, a Enigma continua sendo um monumento extraordinário à criptografia clássica, matemática e computação inicial.',
          ],
        },
      ],
      faq: [
        { q: 'O que é a máquina Enigma?', a: 'A máquina Enigma é um famoso dispositivo de cifra eletromecânico patenteado por Arthur Scherbius em 1918 e usado extensivamente pela Alemanha Nazista durante a Segunda Guerra Mundial. Ela cifrava texto claro através de rotores, um painel de conexões (Steckerbrett) e um refletor, produzindo um alfabeto de substituição diferente a cada tecla pressionada.' },
        { q: 'Como funciona uma máquina Enigma?', a: 'Pressionar uma tecla envia corrente através do painel de conexões, depois por uma corrente de rotores até um refletor e de volta, acendendo uma letra no painel de lâmpadas. Cada tecla pressionada faz os rotores avançarem, então a substituição muda constantemente — diferente de cifras simples onde uma letra sempre se mapeia para o mesmo substituto.' },
        { q: 'Por que uma letra Enigma não pode cifrar para si mesma?', a: 'O refletor sempre fia cada contato de entrada para um contato de saída diferente, e o caminho de retorno é simétrico. Essa propriedade matemática garantia que nenhuma letra cifrava para si mesma — uma fraqueza explorada pelos criptoanalistas em Bletchley Park.' },
        { q: 'O que são rotores Enigma e o que fazem os ajustes de anel?', a: 'Rotores são rodas fiaras que aplicam permutações embaralhadas de letras. Os ajustes de anel (Ringstellung) deslocam a fiação do rotor em relação ao anel do alfabeto, mudando onde as moscas de virada aterrissam e alterando a substituição interna para cada letra.' },
        { q: 'O que é o painel de conexões (Steckerbrett)?', a: 'O painel de conexões troca pares de letras antes e depois da pilha de rotores — por exemplo "AB" troca A↔B. Até 10 pares podem ser configurados, e nenhuma letra pode aparecer em mais de um par. Ele multiplica massivamente o espaço de chaves da Enigma.' },
        { q: 'Qual é a diferença entre Enigma I, M3 e M4?', a: 'Enigma I é o modelo padrão Wehrmacht de 3 rotores. M3 é a versão naval de 3 rotores da Kriegsmarine com rodas VI–VIII. M4 é o modelo de 4 rotores de submarino, adicionando uma roda grega não-avancista (Beta ou Gamma) e um refletor fino (B-thin ou C-thin) para segurança extra.' },
        { q: 'A Enigma ainda é segura hoje?', a: 'Não. A Enigma foi quebrada durante a Segunda Guerra Mundial em Bletchley Park e pode ser quebrada por força bruta instantaneamente em hardware moderno. Use nosso simulador estritamente para estudo histórico, educação, quebra-cabeças CTF e demonstrações de criptografia clássica — não para segredos reais.' },
        { q: 'Por que "AAAAA" cifra para "BDZGO"?', a: 'Com Enigma I, Rotores I-II-III, Refletor B, Anéis AAA, Posições iniciais AAA e painel de conexões vazio, o rotor direito avança para B, C, D, E, F em cinco letras. Isso reproduz o conhecido vetor de teste histórico "BDZGO" letra por letra.' },
        { q: 'Como decifrar uma mensagem Enigma?', a: 'A decifração é idêntica à cifração: configure o simulador exatamente com o mesmo modelo, ordem de rotores, ajustes de anel, posições iniciais, refletor e pares de painel de conexões usados durante a cifragem, então digite o texto cifrado. Devido à simetria do refletor, o texto claro original se acende.' },
        { q: 'Meus dados Enigma saem do meu navegador?', a: 'Nunca. Cada cálculo de rotor, troca de painel de conexões e mapeamento de refletor é executado localmente em JavaScript dentro do seu navegador. Suas configurações e mensagens nunca são transmitidas para um servidor, registradas ou armazenadas.' },
      ],
    },
    ko: {
      heading: '에니그마 기계 시뮬레이터 (I, M3, M4) — 로터 암호 작동 원리',
      paragraphs: [
        '에니그마 기계는 역사상 가장 유명한 전기기계식 암호 장치입니다. 독일 엔지니어 아르투어 쉐르비우스가 1918년에 특허를 취득했으며 제2차 세계대전 중에 광범위하게 배치되었습니다. 에니그마는 회전하는 연결된 바퀴(로터), 플러그보드(Steckerbrett), 고정된 반사판(Umkehrwalze)의 연결을 통해 평문을 암호화합니다. A가 항상 같은 문자로 매핑되는 정적 치환 암호와 달리, 키를 누를 때마다 로터가 앞으로 이동하여 매번 새로운 치환 알파벳을 생성합니다.',
        '우리의 브라우저 기반 시뮬레이터는 Enigma I(Wehrmacht 3-로터), Kriegsmarine M3(해군용 바퀴 VI–VIII를 갖춘 3-로터), 그리고 4-로터 Kriegsmarine M4(잠수함에서 사용되는 얇은 반사판 B-thin과 C-thin 사용)를 충실히 재현합니다. 모든 계산은 JavaScript에서 로컬로 실행되므로 귀하의 설정과 메시지는 장치를 절대 떠나지 않습니다.',
      ],
      sections: [
        {
          heading: '에니그마 기계의 신호 경로',
          paragraphs: [
            '운영자가 키를 누를 때, 전기 전류는 구성된 모든 구성 요소를 대칭적인 왕복 경로로 따릅니다. 반사판이 동일한 로터 스택 내의 다른 와이어로 전류를 다시 반환하기 때문에, 전체 기계는 인볼루션(involution)이며, 즉 동일한 키 설정에서 시작할 때 암호화와 복호화는 동일한 연산입니다.',
          ],
          bullets: [
            '키보드 → 플러그보드(Steckerbrett): 로터에 들어가기 전에 최대 10개의 구성된 문자 쌍을 교환합니다.',
            '오른쪽 로터 → 중간 로터 → 왼쪽 로터(M4의 경우 4번 그리스 바퀴 Beta/Gamma 추가): 각 바퀴는 현재 위치와 링 설정에 의해 이동된 26자 문자 내부 혼선 연결을 적용합니다.',
            '반사판(Umkehrwalze): 각 문자를 서로 다른 문자와 짝지은 후 신호를 역순으로 로터를 통해 다시 보냅니다.',
            '반환 경로: 왼쪽 → 중간 → 오른쪽 → 플러그보드 → 램프보드, 암호화(또는 복호화)된 문자를 점등합니다.',
          ],
        },
        {
          heading: '실제 스텝 및 더블 스텝 메커니즘',
          paragraphs: [
            '각 문자가 암호화되기 전에 오른쪽 로터가 한 위치 전진합니다. 각 로터는 하나 이상의 이월 노치를 가지고 있으며, 오른쪽 로터가 노치를 넘어서면 중간 로터를 작동시킵니다. 실제 에니그마 하드웨어의 기계적 래치 설계로 인해, 중간 로터 자체가 자신의 이월 노치에 위치해 있을 때 다음 키를 누르면 중간 로터와 왼쪽 로터가 동시에 전진합니다. 이를 더블 스텝(이중 스텝)이라는 유명한 특이점이라고 합니다. 우리의 시뮬레이터는 이 정확한 동작을 재현하므로 테스트 벡터 "AAAAA" → "BDZGO"(Enigma I, 로터 I-II-III, 반사판 B, 링 AAA, 시작 위치 AAA)가 역사적 기계와 문자로 일치합니다.',
          ],
        },
        {
          heading: '키 설정 설명',
          paragraphs: [
            '에니그마 메시지를 성공적으로 복호화하려면 수신자가 암호화에 사용된 모든 설정을 일치시켜야 합니다:',
          ],
          table: {
            headers: ['설정', '역할', '출력에 미치는 영향'],
            rows: [
              ['모델(I, M3, M4)', '로터 및 반사판 세트 선택', 'M4는 비전진 4번 그리스 바퀴와 얇은 반사판 추가'],
              ['로터 순서', '각 슬롯에 들어갈 바퀴 선택', '내부 연결 순열 정의'],
              ['링 설정(Ringstellung)', '알파벳 링에 대한 연결 오프셋', '이월 노치 정렬 및 내부 연결 이동'],
              ['시작 위치(Grundstellung)', '각 로터의 초기 표시 문자', '시작 치환 알파벳 결정'],
              ['플러그보드(Steckerbrett)', '문자 쌍 교환(예: "AB CD")', '천문학적 키 공간을 크게 증가시킴'],
            ],
          },
        },
        {
          heading: '블레츨리 파크에서의 에니그마 해독',
          paragraphs: [
            '대략 158경 개의 일일 구성 가능성에도 불구하고, 에니그마는 치명적인 수학적 및 운영적 약점을 가지고 있었습니다. 먼저, 폴란드 암호학자 마리안 레이예프스키, 제르지 로지츠키, 헨리크 지갈스키가 1930년대에 반복된 메시지 키를 악용했습니다. 제2차 세계대전 중에 앨런 튜링, 고든 웰치먼, 블레츨리 파크 팀은 키 발견을 자동화하기 위해 전기기계식 봄베를 만들었습니다.',
            '중요하게도, 에니그마의 반사판은 문자가 스스로에게 암호화될 수 없음을 보장했습니다. 예측 가능한 군사 용어("예보 보고서" 등 crib)와 결합하여, 분석가들은 수백만 개의 로터 설정을 빠르게 제거할 수 있었습니다. 오늘날 에니그마는 고전 암호학, 수학, 초기 컴퓨팅의 특별한 기념물로 남아 있습니다.',
          ],
        },
      ],
      faq: [
        { q: '에니그마 기계란 무엇인가요?', a: '에니그마 기계는 1918년 아르투어 쉐르비우스가 특허를 취득하고 제2차 세계대전 중 나치 독일에서 널리 사용된 유명한 전기기계식 암호 장치입니다. 평문을 로터, 플러그보드(Steckerbrett), 반사판을 통해 암호화하며, 키를 누를 때마다 다른 치환 알파벳을 생성합니다.' },
        { q: '에니그마 기계는 어떻게 작동하나요?', a: '키를 누르면 전류가 플러그보드를 통해 전달되고, 로터 연결을 거쳐 반사판에 도달한 후 다시 되돌아와 램프보드 문자를 점등합니다. 키를 누를 때마다 로터가 앞으로 이동하므로 치환이 계속 변하며, 한 문자가 항상 같은 대체 문자에 매핑되는 간단한 암호와 다릅니다.' },
        { q: '왜 에니그마 문자가 스스로에게 암호화될 수 없나요?', a: '반사판은 각 입력 접촉점을 항상 다른 출력 접촉점에 배선하며, 반환 경로는 대칭입니다. 이 수학적 특성은 어떤 문자도 스스로에게 암호화될 수 없음을 보장했으며, 블레츨리 파크 암호학자들이 이를 악용했습니다.' },
        { q: '에니그마 로터란 무엇이며 링 설정은 무엇을 하나요?', a: '로터는 혼동된 문자 순열을 적용하는 연결된 바퀴입니다. 링 설정(Ringstellung)은 로터 연결을 알파벳 링에 대해 오프셋하여 이월 노치의 위치를 이동하고 각 문자에 대한 내부 치환을 변경합니다.' },
        { q: '플러그보드(Steckerbrett)란 무엇인가요?', a: '플러그보드는 로터 스택 앞뒤에서 문자 쌍을 교환합니다. 예를 들어 "AB"는 A↔B를 교환합니다. 최대 10쌍까지 구성할 수 있으며, 한 문자가 두 개 이상의 쌍에 포함될 수 없습니다. 이는 에니그마의 키 공간을 크게 증가시킵니다.' },
        { q: 'Enigma I, M3, M4의 차이점은 무엇인가요?', a: 'Enigma I은 표준 Wehrmacht 3-로터 모델입니다. M3은 Kriegsmarine 3-로터 해군 버전으로 바퀴 VI–VIII를 사용합니다. M4은 잠수함용 4-로터 모델로, 비전진 그리스 바퀴(Beta 또는 Gamma)와 얇은 반사판(B-thin 또는 C-thin)을 추가하여 보안을 강화했습니다.' },
        { q: '에니그마는 오늘날에도 안전한가요?', a: '아니요. 에니그마는 제2차 세계대전 중 블레츨리 파크에서 해독되었으며 현대 하드웨어에서는 즉시 무차별 대입 공격이 가능합니다. 우리 시뮬레이터는 역사적 연구, 교육, CTF 퍼즐, 고전 암호학 시연에만 사용하시고 실제 비밀에는 사용하지 마세요.' },
        { q: '왜 "AAAAA"가 "BDZGO"로 암호화되나요?', a: 'Enigma I, 로터 I-II-III, 반사판 B, 링 AAA, 시작 위치 AAA, 빈 플러그보드의 경우 오른쪽 로터가 다섯 글자에 걸쳐 B, C, D, E, F로 전진합니다. 이는 유명한 역사적 테스트 벡터 "BDZGO"를 문자로 재현합니다.' },
        { q: '에니그마 메시지를 복호화하려면 어떻게 하나요?', a: '복호화는 암호화와 동일한 연산입니다. 암호화에 사용된 것과 동일한 모델, 로터 순서, 링 설정, 시작 위치, 반사판, 플러그보드 쌍으로 시뮬레이터를 설정한 후 암호문을 입력하세요. 반사판의 대칭성 덕분에 원래 평문이 점등됩니다.' },
        { q: '에니그마 데이터가 제 브라우저에서 나가지 않나요?', a: '결코 그렇지 않습니다. 모든 로터 계산, 플러그보드 교환, 반사판 매핑은 브라우저 내에서 JavaScript로 로컬로 실행됩니다. 귀하의 설정과 메시지는 서버로 전송, 기록, 저장되지 않습니다.' },
      ],
    },
    it: {
      heading: 'Simulatore Macchina Enigma (I, M3, M4) — Come funziona la cifratura a rotori',
      paragraphs: [
        'La macchina Enigma è il dispositivo di cifratura elettromeccanico più famoso della storia. Brevettata dall’ingegnere tedesco Arthur Scherbius nel 1918 e ampiamente impiegata durante la Seconda Guerra Mondiale, Enigma mescolava il testo in chiaro attraverso una catena di ruote cablate rotanti (rotori), un pannello a prese (Steckerbrett) e un riflettore fisso (Umkehrwalze). A differenza dei cifrari di sostituzione statici dove A diventa sempre la stessa lettera, ogni pressione di tasto faceva avanzare i rotori e produceva un nuovo alfabeto di sostituzione.',
        'Il nostro simulatore basato sul browser riproduce fedelmente Enigma I (Wehrmacht 3-rotori), Kriegsmarine M3 (3-rotori con ruote navali VI–VIII) e la 4-rotori Kriegsmarine M4 (usata sugli U-boot con riflettori sottili B-thin e C-thin). Tutti i calcoli vengono eseguiti localmente in JavaScript, quindi le tue impostazioni e i tuoi messaggi non lasciano mai il tuo dispositivo.',
      ],
      sections: [
        {
          heading: 'Percorso del Segnale Attraverso una Macchina Enigma',
          paragraphs: [
            'Quando un operatore preme un tasto, la corrente elettrica segue un percorso simmetrico di andata e ritorno attraverso ogni componente configurato. Poiché il riflettore rimanda il corrente indietro lungo un filo diverso dello stesso stack di rotori, l’intera macchina è un’involuzione — cioè cifratura e decifratura sono operazioni identiche quando si parte dalle stesse impostazioni di chiave.',
          ],
          bullets: [
            'Tastiera → Pannello a prese (Steckerbrett): scambia fino a 10 coppie di lettere configurate prima di entrare nei rotori.',
            'Rotor Destro → Rotor Centrale → Rotor Sinistro (più la 4ª ruota greca Beta/Gamma su M4): ogni ruota applica una cablatura interna di 26 lettere mescolata spostata dalla sua posizione attuale e impostazione anello.',
            'Riflettore (Umkehrwalze): associa ogni lettera a una lettera diversa e rispedisce il segnale attraverso i rotori in ordine inverso.',
            'Percorso di ritorno: Sinistro → Centrale → Destro → Pannello a prese → Pannello lampade, accendendo il carattere cifrato (o decifrato).',
          ],
        },
        {
          heading: 'Meccanismo di Avanzamento Autentico e Doppio Passo',
          paragraphs: [
            'Prima che ogni lettera venga cifrata, il rotore destro avanza di una posizione. Ogni rotore ha una o più tacche di scambio; quando il rotore destro supera la sua tacca, innesta il rotore centrale. A causa del progetto meccanico a scatto del vero hardware Enigma, quando il rotore centrale stesso poggia sulla propria tacca di scambio, premere il tasto successivo avanza sia il rotore centrale che quello sinistro simultaneamente — una famosa particolarità nota come doppio passo. Il nostro simulatore riproduce questo comportamento esatto, quindi vettori di test come "AAAAA" → "BDZGO" (Enigma I, Rotori I-II-III, Riflettore B, Anelli AAA, Posizioni AAA) corrispondono alle macchine storiche lettera per lettera.',
          ],
        },
        {
          heading: 'Impostazioni Chiave Spiegate',
          paragraphs: [
            'Per decifrare un messaggio Enigma con successo, il destinatario deve corrispondere a ogni impostazione usata durante la cifratura:',
          ],
          table: {
            headers: ['Impostazione', 'Ruolo', 'Impatto sull’Output'],
            rows: [
              ['Modello (I, M3, M4)', 'Seleziona il set di rotori e riflettore', 'M4 aggiunge una 4ª ruota greca non-avanzante e un riflettore sottile'],
              ['Ordine dei Rotori', 'Sceglie quali ruote si trovano in ogni slot', 'Definisce le permutazioni di cablaggio interno'],
              ['Impostazioni Anello (Ringstellung)', 'Sposta il cablaggio rispetto all’anello dell’alfabeto', 'Sposta l’allineamento della tacca di scambio e il cablaggio interno'],
              ['Posizioni Iniziali (Grundstellung)', 'Lettera iniziale visibile su ogni rotore', 'Determina l’alfabeto di sostituzione iniziale'],
              ['Pannello a prese (Steckerbrett)', 'Scambia coppie di lettere (es. "AB CD")', 'Moltiplica drasticamente l’astronomico spazio chiave'],
            ],
          },
        },
        {
          heading: 'Come Enigma Fu Rotto a Bletchley Park',
          paragraphs: [
            'Nonostante circa 158 quintilioni di possibili configurazioni giornaliere, Enigma aveva debolezze matematiche e operative fatali. Innanzitutto, i crittoanalisti polacchi Marian Rejewski, Jerzy Różycki e Henryk Zygalski sfruttarono le chiavi di messaggio ripetute negli anni ’30. Durante la Seconda Guerra Mondiale, Alan Turing, Gordon Welchman e il team di Bletchley Park costruirono il Bombe elettromeccanico per automatizzare la scoperta delle chiavi.',
            'Crucialmente, il riflettore di Enigma garantiva che una lettera non potesse mai cifrarsi in sé stessa. Combinato con frasi militari prevedibili ("crib" come i rapporti meteo), gli analisti potevano eliminare milioni di impostazioni dei rotori rapidamente. Oggi, Enigma rimane un monumento straordinario alla crittografia classica, alla matematica e all’informatica primitiva.',
          ],
        },
      ],
      faq: [
        { q: 'Cos’è la Macchina Enigma?', a: 'La Macchina Enigma è un famoso dispositivo di cifratura elettromeccanico brevettato da Arthur Scherbius nel 1918 e usato ampiamente dalla Germania Nazista durante la Seconda Guerra Mondiale. Cifra il testo in chiaro attraverso rotori, un pannello a prese (Steckerbrett) e un riflettore, producendo un diverso alfabeto di sostituzione a ogni pressione di tasto.' },
        { q: 'Come funziona una Macchina Enigma?', a: 'Premere un tasto invia corrente attraverso il pannello a prese, poi attraverso una catena di rotori fino a un riflettore e di ritorno, accendendo una lettera sul pannello lampade. Ogni pressione di tasto fa avanzare i rotori, quindi la sostituzione cambia costantemente — a differenza dei cifrari semplici dove una lettera si mappa sempre allo stesso sostituto.' },
        { q: 'Perché una lettera Enigma non può cifrarsi in sé stessa?', a: 'Il riflettore cablava sempre ogni contatto di ingresso verso un contatto di uscita diverso, e il percorso di ritorno è simmetrico. Questa proprietà matematica garantiva che nessuna lettera si cifrasse mai in sé stessa — una debolezza sfruttata dai crittoanalisti di Bletchley Park.' },
        { q: 'Cosa sono i rotori Enigma e cosa fanno le impostazioni anello?', a: 'I rotori sono ruote cablate che applicano permutazioni di lettere mescolate. Le impostazioni anello (Ringstellung) spostano il cablaggio del rotore rispetto all’anello dell’alfabeto, spostando dove cadono le tacche di scambio e modificando la sostituzione interna per ogni lettera.' },
        { q: 'Cosa è il pannello a prese (Steckerbrett)?', a: 'Il pannello a prese scambia coppie di lettere prima e dopo lo stack di rotori — per esempio "AB" scambia A↔B. Fino a 10 coppie possono essere configurate, e nessuna lettera può apparire in più di una coppia. Moltiplica massicciamente lo spazio chiave di Enigma.' },
        { q: 'Qual è la differenza tra Enigma I, M3 e M4?', a: 'Enigma I è il modello Wehrmacht standard a 3 rotori. M3 è la versione navale a 3 rotori della Kriegsmarine con ruote VI–VIII. M4 è il modello a 4 rotori per U-boot, che aggiunge una ruota greca non-avanzante (Beta o Gamma) e un riflettore sottile (B-thin o C-thin) per una sicurezza extra.' },
        { q: 'Enigma è ancora sicura oggi?', a: 'No. Enigma fu rotto durante la Seconda Guerra Mondiale a Bletchley Park e può essere forzato brutalmente istantaneamente su hardware moderno. Usa il nostro simulatore strettamente per studio storico, educazione, rompicapo CTF e dimostrazioni di crittografia classica — non per segreti veri.' },
        { q: 'Perché "AAAAA" si cifra in "BDZGO"?', a: 'Con Enigma I, Rotori I–II–III, Riflettore B, Anelli AAA, Posizioni iniziali AAA e pannello a prese vuoto, il rotore destro avanza su B, C, D, E, F su cinque lettere. Ciò riproduce il famoso vettore di test storico "BDZGO" lettera per lettera.' },
        { q: 'Come decifro un messaggio Enigma?', a: 'La decifratura è identica alla cifratura: imposta il simulatore esattamente con lo stesso modello, ordine dei rotori, impostazioni anello, posizioni iniziali, riflettore e coppie di pannello a prese usati durante la cifratura, poi digita il testo cifrato. A causa della simmetria del riflettore, il testo in chiaro originale si illumina.' },
        { q: 'I miei dati Enigma lasciano il mio browser?', a: 'Mai. Ogni calcolo dei rotori, ogni scambio del pannello a prese e ogni mappatura del riflettore vengono eseguiti localmente in JavaScript all’interno del tuo browser. Le tue impostazioni e messaggi non vengono mai trasmessi a un server, registrati o memorizzati.' },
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
      heading: 'Fórmula del Cifrado Afín E(x) = (ax + b) mod 26 & Guía del Inverso Modular',
      paragraphs: [
        'El cifrado Afín es un clásico cifrado de sustitución monoalfabética basado en la aritmética modular. En lugar de simplemente desplazar cada letra una cantidad constante como el cifrado César, el cifrado Afín multiplica la posición numérica de cada letra por un multiplicador a, añade un desplazamiento b y envuelve el resultado módulo 26. Esta simple ecuación lineal introduce a estudiantes y entusiastas de los acertijos a los máximos comunes divisores, los enteros coprimos y los inversos multiplicativos modulares.',
        'Nuestro codificador y decodificador de cifrado Afín en línea gratuito se ejecuta al 100% en tu navegador. Simplemente selecciona un multiplicador a válido, elige un desplazamiento b entre 0 y 25, y observa cómo tu texto plano se cifra o descifra en tiempo real con propagación bidireccional.',
      ],
      sections: [
        {
          heading: 'Fórmulas de Cifrado y Descifrado',
          paragraphs: [
            'Primero, asigna a cada letra latina un valor numérico del 0 al 25 (A = 0, B = 1, ..., Z = 25). El cifrado y el descifrado se definen entonces mediante dos ecuaciones modulares complementarias:',
          ],
          callout: {
            title: 'Ecuaciones del Cifrado Afín',
            body: 'Cifrar: E(x) = (a · x + b) mod 26  |  Descifrar: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: 'Por qué el Multiplicador (a) Debe Ser Coprimo con 26',
          paragraphs: [
            'Para que el descifrado recupere una letra original única, cada letra del texto plano debe mapearse a una letra del texto cifrado distinta (una biyección). Eso ocurre si y solo si gcd(a, 26) = 1—significando que a no puede compartir un factor de 2 o 13 con 26. Por lo tanto, solo 12 enteros entre 1 y 25 son multiplicadores válidos, cada uno emparejado con su único inverso multiplicativo modular a⁻¹ módulo 26:',
          ],
          table: {
            headers: ['Multiplicador (a)', 'Inverso (a⁻¹ mod 26)', 'Comprobación (a · a⁻¹ mod 26)'],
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
          heading: 'Casos Especiales: Cifrados César y Atbash',
          paragraphs: [
            'El cifrado Afín generaliza limpiamente dos cifrados clásicos más antiguos. Configurar a = 1 colapsa la fórmula a E(x) = (x + b) mod 26, que es el cifrado César estándar (y ROT13 cuando a = 1, b = 13). Configurar a = 25 y b = 25 produce E(x) = (−x − 1) mod 26, que invierte el alfabeto completamente (A ↔ Z, B ↔ Y)—el famoso cifrado Atbash.',
          ],
        },
        {
          heading: 'Recorrido Paso a Paso: Cifrando "AFÍN"',
          paragraphs: [
            'Usando la clave predeterminada a = 5 y b = 8, cada letra se transforma paso a paso: A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C). Así que "AFÍN" se cifra como "IHHWVC". Para descifrar, multiplica por a⁻¹ = 21 y resta 8 módulo 26.',
          ],
        },
        {
          heading: 'Criptoanálisis y Tamaño del Espacio de Claves',
          paragraphs: [
            'Como hay solo 12 multiplicadores a válidos y 26 desplazamientos b posibles, el cifrado Afín tiene un espacio de claves diminuto de 12 × 26 = 312 claves (311 excluyendo la clave de identidad trivial a = 1, b = 0). Una computadora puede probar todas las claves en microsegundos, y un criptoanalista humano puede resolverlo identificando las dos letras más frecuentes del texto cifrado y resolviendo un sistema de dos congruencias lineales. Usa el cifrado Afín para educación, demostraciones matemáticas y acertijos—nunca para información sensible.',
          ],
        },
      ],
      faq: [
        { q: '¿Cuál es la fórmula de cifrado del cifrado Afín?', a: 'E(x) = (a·x + b) mod 26, donde x es el índice de la letra del texto plano (A=0 … Z=25), a es el multiplicador (debe ser coprimo con 26), y b es el desplazamiento aditivo. Nuestra herramienta aplica esta fórmula automáticamente.' },
        { q: '¿Cómo encuentro el inverso modular de a módulo 26?', a: 'Encuentra el número a⁻¹ tal que (a × a⁻¹) mod 26 = 1. Para valores pequeños puedes buscar múltiplos de a hasta que uno sea 1 más que un múltiplo de 26 (por ejemplo. 5 × 21 = 105 = 4 × 26 + 1, así que 5⁻¹ = 21); para valores más grandes usa el algoritmo de Euclides extendido. Solo los valores de a coprimos tienen un inverso.' },
        { q: '¿Cómo descifro un cifrado Afín sin conocer la clave?', a: 'Prueba todas las 312 claves posibles (fuerza bruta: 12 multiplicadores coprimos válidos × 26 desplazamientos), o usa análisis de frecuencias emparejando las dos letras más frecuentes del texto cifrado con letras comunes del texto plano y resolviendo las congruencias lineales resultantes.' },
        { q: '¿El cifrado Afín preserva mayúsculas, minúsculas y puntuación?', a: 'Sí. Los caracteres no alfabéticos como espacios, dígitos y puntuación se mantienen sin cambios, y se preserva el caso de las letras.' },
        { q: '¿Puede el desplazamiento b ser negativo o mayor que 25?', a: 'Como todo es módulo 26, cualquier valor entero de b funciona—los valores negativos y los valores mayores que 25 dan la vuelta, así que b = -1 es equivalente a b = 25. Nuestra herramienta acepta b de 0 a 25.' },
        { q: '¿Qué sucede si a no es coprimo con 26?', a: 'Varias letras del texto plano chocan en la misma letra del texto cifrado, haciendo imposible el descifrado único. Nuestra herramienta restringe a a los 12 valores coprimos válidos.' },
        { q: '¿Cuántas claves posibles tiene el cifrado Afín?', a: 'Exactamente 12 × 26 = 312 claves totales, incluyendo la transformación de identidad trivial (a = 1, b = 0).' },
        { q: '¿Cómo recupero César o ROT13 usando Afín?', a: 'Configura el multiplicador a = 1 y elige tu desplazamiento deseado b (para ROT13, configura a = 1 y b = 13).' },
        { q: '¿Es seguro el cifrado Afín?', a: 'No. Con solo 312 claves y frecuencias de letras preservadas, puede romperse al instante por fuerza bruta o análisis de frecuencias.' },
      ],
    },
    ja: {
      heading: 'アフィン暗号の公式 E(x) = (ax + b) mod 26 & モジュラ逆数ガイド',
      paragraphs: [
        'アフィン暗号はモジュラ算術に基づく古典的な単一換字式暗号です。シーザー暗号のように各文字を単に一定量シフトするのではなく、アフィン暗号は各文字の数値位置に乗数 a を乗算し、シフト b を加算して結果を 26 で剰余します。この単純な線形方程式は、学生やパズル愛好家に最大公約数、互いに素な整数、モジュラ乗法的逆数を紹介します。',
        '無料のオンラインアフィン暗号エンコーダー＆デコーダーはブラウザ内で 100% 動作します。単に有効な乗数 a を選択し、シフト b を 0 から 25 の間で選択すると、平文がリアルタイムで暗号化または復号され、双方向伝播で動作します。',
      ],
      sections: [
        {
          heading: '暗号化と復号化の公式',
          paragraphs: [
            'まず、各ラテン文字に 0 から 25 の数値を割り当てます（A = 0, B = 1, ..., Z = 25）。暗号化と復号化は、次の二つの補完的なモジュラ方程式で定義されます：',
          ],
          callout: {
            title: 'アフィン暗号の方程式',
            body: '暗号化: E(x) = (a · x + b) mod 26  |  復号化: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: '乗数 (a) が 26 と互いに素でなければならない理由',
          paragraphs: [
            '復号化が一意の元の文字を復元するためには、すべての平文文字が異なる暗号文文字にマッピングされる必要があります（一対一対応）。これは gcd(a, 26) = 1 の場合に限り成立します—つまり a が 26 と 2 または 13 の因数を共有できないということです。したがって、1 から 25 の間の 12 の整数のみが有効な乗数であり、それぞれモジュロ 26 における一意のモジュラ乗法的逆数 a⁻¹ とペアになります：',
          ],
          table: {
            headers: ['乗数 (a)', '逆数 (a⁻¹ mod 26)', '確認 (a · a⁻¹ mod 26)'],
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
          heading: '特殊ケース: シーザー暗号とアトバッシュ暗号',
          paragraphs: [
            'アフィン暗号は、より古典的な二つの暗号をきれいに一般化します。a = 1 を設定すると式は E(x) = (x + b) mod 26 になり、これは標準的なシーザー暗号（a = 1, b = 13 のとき ROT13）となります。a = 25 と b = 25 を設定すると E(x) = (−x − 1) mod 26 が生じ、アルファベットを完全に反転させます（A ↔ Z, B ↔ Y）—有名なアトバッシュ暗号です。',
          ],
        },
        {
          heading: 'ウォークスルー: 「AFFINE」の暗号化',
          paragraphs: [
            'デフォルトの鍵 a = 5 と b = 8 を使用して、各文字は段階的に変換されます: A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C)。したがって「AFFINE」は「IHHWVC」に暗号化されます。復号化は、a⁻¹ = 21 を乗算して 8 をモジュロ 26 で引くことで行います。',
          ],
        },
        {
          heading: '暗号解読と鍵空間のサイズ',
          paragraphs: [
            '有効な乗数 a は 12 種類、可能なシフト b は 26 種類しかないため、アフィン暗号の鍵空間はごく小さく 12 × 26 = 312 鍵（自明な恒等鍵 a = 1, b = 0 を除くと 311）です。コンピュータは全ての鍵をマイクロ秒単位で試すことができ、人間の暗号解読者は暗号文中の最も頻出の二文字を特定して二つの線形合同式の連立方程式を解くことで解くことができます。アフィン暗号は教育、数学デモンストレーション、パズルのために使用し、機密情報には決して使用しないでください。',
          ],
        },
      ],
      faq: [
        { q: 'アフィン暗号の暗号化式は何ですか？', a: 'E(x) = (a·x + b) mod 26。x は平文文字のインデックス (A=0 … Z=25)、a は乗数 (26 と互いに素である必要があります)、b は加算シフトです。ツールがこの式を自動的に適用します。' },
        { q: 'a のモジュラ逆数 mod 26 をどうやって見つけますか？', a: 'a⁻¹ で (a × a⁻¹) mod 26 = 1 となる数を見つけます。小さい値なら a の倍数を探して 26 の倍数より 1 大きいものを見つけます (例: 5 × 21 = 105 = 4 × 26 + 1 なので 5⁻¹ = 21)。大きい値なら拡張ユークリッドの互除法を使います。逆数を持つのは互いに素な a のみです。' },
        { q: '鍵を知らずにアフィン暗号を復号化するには？', a: '312 通りの可能鍵 (有効な互いに素な乗数 12 × シフト 26) を全て試す (総当たり)、あるいは頻度解析を使って暗号文中の最も頻出の二文字を平文中の共通の文字に対応させ、生じた線形合同式を解くことで復号します。' },
        { q: 'アフィン暗号は大文字・小文字・句読点を保持しますか？', a: 'はい。スペース、数字、句読点などの非アルファベット文字は変更されず、文字の大小も保持されます。' },
        { q: 'シフト b は負でも 25 より大きくても良いですか？', a: '全て mod 26 なので、どんな整数 b も動作します。負の値や 25 以上の値も折り返され、b = -1 は b = 25 と等価です。ツールは b を 0 から 25 で受け付けます。' },
        { q: 'a が 26 と互いに素でないとどうなりますか？', a: '複数の平文文字が同じ暗号文字に衝突し、一意の復号化が不可能になります。ツールは a を 12 の有効な互いに素な値に制限します。' },
        { q: 'アフィン暗号に可能な鍵はいくつありますか？', a: '正確に 12 × 26 = 312 通りの鍵 (自明な恒等変換 a = 1, b = 0 を含む) です。' },
        { q: 'アフィンでシーザーや ROT13 をどうやって使いますか？', a: '乗数 a = 1 を設定し、希望のシフト b を選択します (ROT13 の場合、a = 1, b = 13 に設定)。' },
        { q: 'アフィン暗号は安全ですか？', a: 'いいえ。312 通りしか鍵がなく文字頻度が保持されるため、総当たり攻撃や頻度解析ですぐに破られます。' },
      ],
    },
    zh: {
      heading: '仿射密码公式 E(x) = (ax + b) mod 26 与模逆元指南',
      paragraphs: [
        '仿射密码是一种经典的单表替换密码，基于模运算。它不像凯撒密码那样仅将每个字母向后移动固定数量的位置，而是将每个字母的数值位置乘以一个乘数 a，再加上偏移 b，然后将结果取模 26。这个简单的线性方程让学生和解谜爱好者了解最大公约数、互质整数和模乘法逆元。',
        '我们的免费在线仿射密码编码器和解码器 100% 在浏览器中运行。只需选择一个有效的乘数 a，选择 0 到 25 之间的偏移 b，即可实时观察明文被加密或解密，并支持双向传播。',
      ],
      sections: [
        {
          heading: '加密与解密公式',
          paragraphs: [
            '首先，给每个拉丁字母分配 0 到 25 的数值（A = 0, B = 1, ..., Z = 25）。加密和解密由两个互补的模方程定义：',
          ],
          callout: {
            title: '仿射密码方程',
            body: '加密: E(x) = (a · x + b) mod 26  |  解密: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: '为什么乘数 (a) 必须与 26 互质',
          paragraphs: [
            '为了使解密能恢复唯一的原始字母，每个明文字母必须映射到一个不同的密文字母（双射）。这只有在 gcd(a, 26) = 1 时才成立——即 a 不能与 26 共享因数 2 或 13。因此，1 到 25 之间只有 12 个整数是有效的乘数，每个乘数与其唯一的模乘法逆元 a⁻¹ 模 26 配对：',
          ],
          table: {
            headers: ['乘数 (a)', '逆元 (a⁻¹ mod 26)', '验证 (a · a⁻¹ mod 26)'],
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
          heading: '特殊案例：凯撒密码与阿特巴什密码',
          paragraphs: [
            '仿射密码简洁地概括了两个更古老的经典密码。设置 a = 1 时，公式简化为 E(x) = (x + b) mod 26，即标准凯撒密码（a = 1, b = 13 时为 ROT13）。设置 a = 25 和 b = 25 时，生成 E(x) = (−x − 1) mod 26，它完全反转字母表（A ↔ Z, B ↔ Y）——即著名的阿特巴什密码。',
          ],
        },
        {
          heading: '逐步演示：加密 "AFFINE"',
          paragraphs: [
            '使用默认密钥 a = 5 和 b = 8，每个字母逐步变换：A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C)。因此 "AFFINE" 加密为 "IHHWVC"。解密时，乘以 a⁻¹ = 21 并减去 8 模 26。',
          ],
        },
        {
          heading: '密码分析与密钥空间大小',
          paragraphs: [
            '由于只有 12 个有效乘数 a 和 26 个可能的偏移 b，仿射密码的密钥空间极小，为 12 × 26 = 312 个密钥（不包括自恒等式密钥 a = 1, b = 0 时为 311 个）。计算机可以在微秒内测试每个密钥，而人类密码分析者可以通过识别密文中出现频率最高的两个字母并求解两个线性同余方程组来破解它。请将仿射密码用于教育、数学演示和谜题——绝不要用于敏感信息。',
          ],
        },
      ],
      faq: [
        { q: '什么是仿射密码加密公式？', a: 'E(x) = (a·x + b) mod 26，其中 x 是明文字母索引（A=0 … Z=25），a 是乘数（必须与 26 互质），b 是加法偏移。我们的工具自动应用该公式。' },
        { q: '如何找到 a 模 26 的模逆元？', a: '找到数字 a⁻¹ 使得 (a × a⁻¹) mod 26 = 1。对于小值，可以搜索 a 的倍数直到某个倍数比 26 的倍数大 1（例如 5 × 21 = 105 = 4 × 26 + 1，所以 5⁻¹ = 21）；对于较大的值，使用扩展欧几里得算法。只有互质的 a 值才有逆元。' },
        { q: '不知道密钥的情况下如何解密仿射密码？', a: '尝试所有 312 个可能密钥（12 个有效互质乘数 × 26 个偏移，即暴力破解），或者使用频率分析，将密文中出现频率最高的两个字母与常见明文字母对应，并求解所得的线性同余方程。' },
        { q: '仿射密码是否保留大写、小写和标点？', a: '是的。空格、数字和标点等非字母字符保持不变，并且保留字母大小写。' },
        { q: '偏移 b 可以是负数或大于 25 吗？', a: '因为一切都是模 26，任何整数 b 都可以——负值和大于 25 的值都会绕回，因此 b = -1 等价于 b = 25。我们的工具接受 0 到 25 的 b。' },
        { q: '如果 a 与 26 不互质会怎样？', a: '多个明文字母会映射到同一个密文字母，使得唯一解密不可能。我们的工具将 a 限制为 12 个有效的互质值。' },
        { q: '仿射密码有多少个可能的密钥？', a: '正好 12 × 26 = 312 个密钥，包括自恒等式变换（a = 1, b = 0）。' },
        { q: '如何使用仿射密码恢复凯撒或 ROT13？', a: '设置乘数 a = 1 并选择所需的偏移 b（对于 ROT13，设置 a = 1 和 b = 13）。' },
        { q: '仿射密码安全吗？', a: '不安全。仅有 312 个密钥且保留了字母频率，可以通过暴力破解或频率分析立即破解。' },
      ],
    },
    fr: {
      heading: 'Formule du Chiffre Affine E(x) = (ax + b) mod 26 & Guide de l\'Inverse Modulaire',
      paragraphs: [
        'Le chiffre Affine est un classique chiffre de substitution monoalphabétique ancré dans l\'arithmétique modulaire. Au lieu de simplement décaler chaque lettre d\'un montant constant comme le chiffre de César, le chiffre Affine multiplie la position numérique de chaque lettre par un multiplicateur a, ajoute un décalage b, et enveloppe le résultat modulo 26. Cette simple équation linéaire introduit les étudiants et les amateurs d\'énigmes aux plus grands diviseurs communs, aux entiers premiers entre eux et aux inverses multiplicatifs modulaires.',
        'Notre encodeur et décodeur de chiffre Affine gratuit en ligne s\'exécute à 100 % dans votre navigateur. Sélectionnez simplement un multiplicateur a valide, choisissez un décalage b entre 0 et 25, et regardez votre texte en clair se chiffrer ou se déchiffrer en temps réel avec propagation bidirectionnelle.',
      ],
      sections: [
        {
          heading: 'Formules de Chiffrement et de Déchiffrement',
          paragraphs: [
            'Tout d\'abord, assignez à chaque lettre latine une valeur numérique de 0 à 25 (A = 0, B = 1, ..., Z = 25). Le chiffrement et le déchiffrement sont alors définis par deux équations modulaires complémentaires :',
          ],
          callout: {
            title: 'Équations du Chiffre Affine',
            body: 'Chiffrer : E(x) = (a · x + b) mod 26  |  Déchiffrer : D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: 'Pourquoi le Multiplicateur (a) Doit Être Premier avec 26',
          paragraphs: [
            'Pour que le déchiffrement récupère une lettre originale unique, chaque lettre du texte clair doit correspondre à une lettre du texte chiffré distincte (une bijection). Cela se produit si et seulement si pgcd(a, 26) = 1 — ce qui signifie que a ne peut partager un facteur 2 ou 13 avec 26. Par conséquent, seuls 12 entiers entre 1 et 25 sont des multiplicateurs valides, chacun associé à son inverse multiplicatif modulaire a⁻¹ unique modulo 26 :',
          ],
          table: {
            headers: ['Multiplicateur (a)', 'Inverse (a⁻¹ mod 26)', 'Vérification (a · a⁻¹ mod 26)'],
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
          heading: 'Cas Particuliers : Chiffres de César et Atbash',
          paragraphs: [
            'Le chiffre Affine généralise proprement deux chiffres classiques plus anciens. Définir a = 1 ramène la formule à E(x) = (x + b) mod 26, qui est le chiffre de César standard (et ROT13 lorsque a = 1, b = 13). Définir a = 25 et b = 25 produit E(x) = (−x − 1) mod 26, qui inverse complètement l\'alphabet (A ↔ Z, B ↔ Y) — le fameux chiffre Atbash.',
          ],
        },
        {
          heading: 'Exemple Pas à Pas : Chiffrement de "AFFINE"',
          paragraphs: [
            'En utilisant la clé par défaut a = 5 et b = 8, chaque lettre se transforme étape par étape : A(0) → (5·0+8) mod 26 = 8(I) ; F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H) ; I(8) → (40+8) mod 26 = 22(W) ; N(13) → (65+8) mod 26 = 21(V) ; E(4) → (20+8) mod 26 = 2(C). Ainsi "AFFINE" se chiffre en "IHHWVC". Pour déchiffrer, multipliez par a⁻¹ = 21 et soustrayez 8 modulo 26.',
          ],
        },
        {
          heading: 'Cryptanalyse et Taille de l\'Espace des Clés',
          paragraphs: [
            'Comme il n\'y a que 12 multiplicateurs a valides et 26 décalages b possibles, le chiffre Affine a un minuscule espace de clés de 12 × 26 = 312 clés (311 excluant la clé d\'identité triviale a = 1, b = 0). Un ordinateur peut tester toutes les clés en microsecondes, et un cryptanalyste humain peut le résoudre en identifiant les deux lettres les plus fréquentes du texte chiffré et en résolvant un système de deux congruences linéaires. Utilisez le chiffre Affine pour l\'éducation, les démonstrations mathématiques et les énigmes — jamais pour des informations sensibles.',
          ],
        },
      ],
      faq: [
        { q: 'Qu\'est-ce que la formule de chiffrement du chiffre Affine ?', a: 'E(x) = (a·x + b) mod 26, où x est l\'index de la lettre en clair (A=0 … Z=25), a est le multiplicateur (doit être premier avec 26), et b est le décalage additif. Notre outil applique cette formule automatiquement.' },
        { q: 'Comment trouver l\'inverse modulaire de a modulo 26 ?', a: 'Trouvez le nombre a⁻¹ tel que (a × a⁻¹) mod 26 = 1. Pour les petites valeurs, vous pouvez chercher les multiples de a jusqu\'à ce qu\'un soit 1 de plus qu\'un multiple de 26 (par ex. 5 × 21 = 105 = 4 × 26 + 1, donc 5⁻¹ = 21) ; pour les valeurs plus grandes, utilisez l\'algorithme d\'Euclide étendu. Seules les valeurs de a premières avec 26 ont un inverse.' },
        { q: 'Comment déchiffrer un texte chiffré avec le chiffre Affine sans connaître la clé ?', a: 'Essayez toutes les 312 clés possibles (12 multiplicateurs a premiers avec 26 × 26 décalages b = force brute), ou utilisez l\'analyse fréquentielle en faisant correspondre les deux lettres les plus fréquentes du texte chiffré à des lettres communes du texte clair et en résolvant les congruences linéaires résultantes.' },
        { q: 'Le chiffre Affine préserve-t-il les majuscules, les minuscules et la ponctuation ?', a: 'Oui. Les caractères non alphabétiques tels que les espaces, les chiffres et la ponctuation restent inchangés, et la casse des lettres est préservée.' },
        { q: 'Le décalage b peut-il être négatif ou supérieur à 25 ?', a: 'Comme tout est modulo 26, n\'importe quel entier b fonctionne — les valeurs négatives et supérieures à 25 font un tour, donc b = -1 est équivalent à b = 25. Notre outil accepte b de 0 à 25.' },
        { q: 'Que se passe-t-il si a n\'est pas premier avec 26 ?', a: 'Plusieurs lettres en clair entrent en collision dans la même lettre chiffrée, rendant le déchiffrement unique impossible. Notre outil restreint a aux 12 valeurs premières avec 26 valides.' },
        { q: 'Combien de clés possibles le chiffre Affine a-t-il ?', a: 'Exactement 12 × 26 = 312 clés au total, y compris la transformation d\'identité triviale (a = 1, b = 0).' },
        { q: 'Comment récupérer César ou ROT13 avec Affine ?', a: 'Définissez le multiplicateur a = 1 et choisissez votre décalage souhaité b (pour ROT13, définissez a = 1 et b = 13).' },
        { q: 'Le chiffre Affine est-il sécurisé ?', a: 'Non. Avec seulement 312 clés et des fréquences de lettres préservées, il peut être brisé instantanément par force brute ou analyse fréquentielle.' },
      ],
    },
    de: {
      heading: 'Affine Chiffre Formel E(x) = (ax + b) mod 26 & Modulares Inverses Handbuch',
      paragraphs: [
        'Die Affine Chiffre ist ein klassisches monoalphabetisches Substitutionschiffre, das auf der Modulararithmetik beruht. Anstatt jeden Buchstaben einfach um einen festen Betrag nach vorne zu verschieben wie das Caesar-Verfahren, multipliziert die Affine Chiffre die numerische Position jedes Buchstabens mit einem Multiplikator a, addiert einen Verschiebungswert b und umschließt das Ergebnis modulo 26. Diese einfache lineare Gleichung führt Schüler und Rätselenthusiasten zu größten gemeinsamen Teilern, teilerfremden Zahlen und modularen multiplikativen Inversen.',
        'Unser kostenloser Online-Affine-Chiffre-Encoder und -Decoder läuft zu 100 % in Ihrem Browser. Wählen Sie einfach einen gültigen Multiplikator a, wählen Sie einen Verschiebungswert b zwischen 0 und 25, und beobachten Sie, wie Ihr Klartext in Echtzeit verschlüsselt oder entschlüsselt wird, mit bidirektionaler Weitergabe.',
      ],
      sections: [
        {
          heading: 'Verschlüsselungs- und Entschlüsselungsformeln',
          paragraphs: [
            'Zuerst weisen Sie jedem lateinischen Buchstaben einen numerischen Wert von 0 bis 25 zu (A = 0, B = 1, ..., Z = 25). Verschlüsselung und Entschlüsselung werden dann durch zwei komplementäre modulare Gleichungen definiert:',
          ],
          callout: {
            title: 'Affine-Chiffre-Gleichungen',
            body: 'Verschlüsseln: E(x) = (a · x + b) mod 26  |  Entschlüsseln: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: 'Warum der Multiplikator (a) Teilerfremd zu 26 Sein Muss',
          paragraphs: [
            'Damit die Entschlüsselung einen eindeutigen ursprünglichen Buchstaben wiederherstellt, muss jeder Klartextbuchstabe auf einen eindeutigen Geheimtextbuchstaben abgebildet werden (eine Bijektion). Das gilt genau dann, wenn ggt(a, 26) = 1 — das bedeutet, a darf keinen Teiler 2 oder 13 mit 26 teilen. Daher sind nur 12 ganze Zahlen zwischen 1 und 25 gültige Multiplikatoren, jeder mit seinem einzigartigen modularen multiplikativen Inversen a⁻¹ modulo 26 gepaart:',
          ],
          table: {
            headers: ['Multiplikator (a)', 'Inverses (a⁻¹ mod 26)', 'Prüfung (a · a⁻¹ mod 26)'],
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
          heading: 'Spezialfälle: Caesar- und Atbash-Chiffre',
          paragraphs: [
            'Die Affine Chiffre verallgemeinert sauber zwei ältere klassische Chiffren. Die Einstellung a = 1 kollabiert die Formel zu E(x) = (x + b) mod 26, was das Standard-Caesar-Verfahren ist (und ROT13, wenn a = 1, b = 13). Die Einstellung a = 25 und b = 25 erzeugt E(x) = (−x − 1) mod 26, was das Alphabet vollständig umkehrt (A ↔ Z, B ↔ Y) — die berühmte Atbash-Chiffre.',
          ],
        },
        {
          heading: 'Geführtes Beispiel: Verschlüsseln von "AFFINE"',
          paragraphs: [
            'Unter Verwendung des Standard-Schlüssels a = 5 und b = 8 transformiert sich jeder Buchstabe schrittweise: A(0) → (5·0+8) mod 26 = 8(I) ; F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H) ; I(8) → (40+8) mod 26 = 22(W) ; N(13) → (65+8) mod 26 = 21(V) ; E(4) → (20+8) mod 26 = 2(C). Somit wird "AFFINE" zu "IHHWVC" verschlüsselt. Zum Entschlüsseln multiplizieren Sie mit a⁻¹ = 21 und ziehen 8 modulo 26 ab.',
          ],
        },
        {
          heading: 'Kryptoanalyse und Schlüsselraumgröße',
          paragraphs: [
            'Da es nur 12 gültige Multiplikatoren a und 26 mögliche Verschiebungen b gibt, hat die Affine Chiffre einen winzigen Schlüsselraum von 12 × 26 = 312 Schlüsseln (311 ohne den trivialen Identitätsschlüssel a = 1, b = 0). Ein Computer kann jeden einzelnen Schlüssel in Mikrosekunden testen, und ein menschlicher Kryptoanalytiker kann ihn lösen, indem er die zwei häufigsten Buchstaben im Geheimtext identifiziert und ein System aus zwei linearen Kongruenzen löst. Verwenden Sie die Affine Chiffre für Bildung, mathematische Vorführungen und Rätsel — niemals für vertrauliche Informationen.',
          ],
        },
      ],
      faq: [
        { q: 'Was ist die Verschlüsselungsformel der Affine Chiffre?', a: 'E(x) = (a·x + b) mod 26, wobei x der Klartextbuchstabenindex (A=0 … Z=25) ist, a der Multiplikator (muss teilerfremd zu 26 sein) und b der additive Verschiebungswert. Unser Tool wendet diese Formel automatisch an.' },
        { q: 'Wie finde ich das modulare Inverse von a modulo 26?', a: 'Finden Sie die Zahl a⁻¹, sodass (a × a⁻¹) mod 26 = 1. Für kleine Werte können Sie Vielfache von a durchsuchen, bis eines um 1 größer als ein Vielfaches von 26 ist (z. B. 5 × 21 = 105 = 4 × 26 + 1, also 5⁻¹ = 21); für größere Werte verwenden Sie den erweiterten Euklidischen Algorithmus. Nur teilerfremde a-Werte haben ein Inverses.' },
        { q: 'Wie entschlüssle ich eine Affine Chiffre ohne Kenntnis des Schlüssels?', a: 'Probieren Sie alle 312 möglichen Schlüssel (Brute Force: 12 gültige teilerfremde Multiplikatoren × 26 Verschiebungen), oder nutzen Sie die Buchstabenhäufigkeitsanalyse, indem Sie die zwei häufigsten Geheimtextbuchstaben mit häufigen Klartextbuchstaben abgleichen und die daraus resultierenden linearen Kongruenzen lösen.' },
        { q: 'Bewahrt die Affine Chiffre Groß- und Kleinschreibung sowie Satzzeichen?', a: 'Ja. Nicht-alphabetische Zeichen wie Leerzeichen, Ziffern und Satzzeichen bleiben unverändert, und die Groß-/Kleinschreibung der Buchstaben wird erhalten.' },
        { q: 'Kann der Verschiebungswert b negativ oder größer als 25 sein?', a: 'Da alles modulo 26 funktioniert, funktioniert jeder ganzzahlige Wert von b — negative Werte und Werte über 25 wickeln sich um, sodass b = -1 äquivalent zu b = 25 ist. Unser Tool akzeptiert b von 0 bis 25.' },
        { q: 'Was passiert, wenn a nicht teilerfremd zu 26 ist?', a: 'Mehrere Klartextbuchstaben kollidieren im selben Geheimtextbuchstaben, was eine eindeutige Entschlüsselung unmöglich macht. Unser Tool beschränkt a auf die 12 gültigen teilerfremden Werte.' },
        { q: 'Wie viele mögliche Schlüssel hat die Affine Chiffre?', a: 'Genau 12 × 26 = 312 Schlüssel insgesamt, einschließlich der trivialen Identitätstransformation (a = 1, b = 0).' },
        { q: 'Wie erhalte ich Caesar oder ROT13 mit Affine?', a: 'Setzen Sie den Multiplikator a = 1 und wählen Sie Ihren gewünschten Verschiebungswert b (für ROT13 setzen Sie a = 1 und b = 13).' },
        { q: 'Ist die Affine Chiffre sicher?', a: 'Nein. Mit nur 312 Schlüsseln und erhaltenen Buchstabenhäufigkeiten kann sie sofort durch Brute-Force oder Häufigkeitsanalyse geknackt werden.' },
      ],
    },
    pt: {
      heading: 'Fórmula da Cifra Afim E(x) = (ax + b) mod 26 & Guia do Inverso Modular',
      paragraphs: [
        'A Cifra Afim é um clássico cifrado de substituição monoalfabética baseado em aritmética modular. Em vez de simplesmente deslocar cada letra por uma quantidade constante como o Ciframento de César, a Cifra Afim multiplica a posição numérica de cada letra por um multiplicador a, adiciona um deslocamento b e envolve o resultado módulo 26. Esta equação linear simples introduz estudantes e entusiastas de quebra-cabeças aos maiores divisores comuns, inteiros coprimos e inversos multiplicativos modulares.',
        'Nosso codificador e decodificador de Cifra Afim online gratuito é executado 100% no seu navegador. Basta selecionar um multiplicador a válido, escolher um deslocamento b entre 0 e 25, e assistir seu texto claro ser cifrado ou decifrado em tempo real com propagação bidirecional.',
      ],
      sections: [
        {
          heading: 'Fórmulas de Cifração e Decifração',
          paragraphs: [
            'Primeiro, atribua a cada letra latina um valor numérico de 0 a 25 (A = 0, B = 1, ..., Z = 25). A cifração e a decifração são então definidas por duas equações modulares complementares:',
          ],
          callout: {
            title: 'Equações da Cifra Afim',
            body: 'Cifrar: E(x) = (a · x + b) mod 26  |  Decifrar: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: 'Por que o Multiplicador (a) Deve Ser Coprimo com 26',
          paragraphs: [
            'Para que a decifração recupere uma letra original única, cada letra do texto claro deve mapear para uma letra do texto cifrado distinta (uma bijeção). Isso acontece se e somente se mdc(a, 26) = 1 — significando que a não pode compartilhar um fator de 2 ou 13 com 26. Portanto, apenas 12 inteiros entre 1 e 25 são multiplicadores válidos, cada um emparelhado com seu único inverso multiplicativo modular a⁻¹ módulo 26:',
          ],
          table: {
            headers: ['Multiplicador (a)', 'Inverso (a⁻¹ mod 26)', 'Verificação (a · a⁻¹ mod 26)'],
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
          heading: 'Casos Especiais: Ciframentos de César e Atbash',
          paragraphs: [
            'A Cifra Afim generaliza limpo dois ciframentos clássicos mais antigos. Definir a = 1 colapsa a fórmula para E(x) = (x + b) mod 26, que é o Ciframento de César padrão (e ROT13 quando a = 1, b = 13). Definir a = 25 e b = 25 produz E(x) = (−x − 1) mod 26, que inverte o alfabeto completamente (A ↔ Z, B ↔ Y) — o famoso Ciframento Atbash.',
          ],
        },
        {
          heading: 'Passo a Passo: Cifrando "AFIM"',
          paragraphs: [
            'Usando a chave padrão a = 5 e b = 8, cada letra se transforma passo a passo: A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C). Assim "AFIM" se cifra como "IHHWVC". Para decifrar, multiplique por a⁻¹ = 21 e subtraia 8 módulo 26.',
          ],
        },
        {
          heading: 'Criptoanálise e Tamanho do Espaço de Chaves',
          paragraphs: [
            'Como há apenas 12 multiplicadores a válidos e 26 deslocamentos b possíveis, a Cifra Afim tem um espaço de chaves muito pequeno de 12 × 26 = 312 chaves (311 excluindo a chave de identidade trivial a = 1, b = 0). Um computador pode testar todas as chaves em microssegundos, e um criptoanalista humano pode resolvê-la identificando as duas letras mais frequentes no texto cifrado e resolvendo um sistema de duas congruências lineares. Use a Cifra Afim para educação, demonstrações matemáticas e quebra-cabeças — nunca para informações sensíveis.',
          ],
        },
      ],
      faq: [
        { q: 'Qual é a fórmula de cifração da Cifra Afim?', a: 'E(x) = (a·x + b) mod 26, onde x é o índice da letra no texto claro (A=0 … Z=25), a é o multiplicador (deve ser coprimo com 26), e b é o deslocamento aditivo. Nossa ferramenta aplica esta fórmula automaticamente.' },
        { q: 'Como encontro o inverso modular de a módulo 26?', a: 'Encontre o número a⁻¹ tal que (a × a⁻¹) mod 26 = 1. Para valores pequenos, você pode buscar múltiplos de a até que um seja 1 a mais que um múltiplo de 26 (por exemplo, 5 × 21 = 105 = 4 × 26 + 1, então 5⁻¹ = 21); para valores maiores, use o algoritmo de Euclides estendido. Apenas valores de a coprimos têm um inverso.' },
        { q: 'Como decifrar uma Cifra Afim sem conhecer a chave?', a: 'Tente todas as 312 chaves possíveis (força bruta: 12 multiplicadores coprimos válidos × 26 deslocamentos), ou use análise de frequência emparelhando as duas letras mais frequentes no texto cifrado com letras comuns no texto claro e resolvendo as congruências lineares resultantes.' },
        { q: 'A Cifra Afim preserva maiúsculas, minúsculas e pontuação?', a: 'Sim. Caracteres não alfabéticos como espaços, dígitos e pontuação permanecem inalterados, e o uso de maiúsculas das letras é preservado.' },
        { q: 'O deslocamento b pode ser negativo ou maior que 25?', a: 'Como tudo é módulo 26, qualquer inteiro b funciona — valores negativos e acima de 25 envolvem, então b = -1 é equivalente a b = 25. Nossa ferramenta aceita b de 0 a 25.' },
        { q: 'O que acontece se a não for coprimo com 26?', a: 'Múltiplas letras do texto claro colidem na mesma letra do texto cifrado, tornando a decifração única impossível. Nossa ferramenta restringe a aos 12 valores coprimos válidos.' },
        { q: 'Quantas chaves possíveis a Cifra Afim tem?', a: 'Exatamente 12 × 26 = 312 chaves totais, incluindo a transformação de identidade trivial (a = 1, b = 0).' },
        { q: 'Como recuperar César ou ROT13 usando Afim?', a: 'Defina o multiplicador a = 1 e escolha seu deslocamento desejado b (para ROT13, defina a = 1 e b = 13).' },
        { q: 'A Cifra Afim é segura?', a: 'Não. Com apenas 312 chaves e frequências de letras preservadas, ela pode ser quebrada instantaneamente por força bruta ou análise de frequência.' },
      ],
    },
    ko: {
      heading: '아핀 암호 공식 E(x) = (ax + b) mod 26 & 모듈러 역수 가이드',
      paragraphs: [
        '아핀 암호는 모듈러 산술에 뿌리를 둔 고전적인 단일 치환 암호입니다. 시저 암호처럼 각 문자를 일정량 앞으로 단순히 이동시키는 대신, 아핀 암호는 각 문자의 숫자 위치에 승수 a를 곱하고, 이동 b를 더한 뒤 결과를 26으로 나눈 나머지로 감쌉니다. 이 간단한 선형 방정식은 학생과 퍼즐 애호가에게 최대공약수, 상호소 정수, 모듈러 곱셈 역수를 소개합니다.',
        '무료 온라인 아핀 암호 인코더와 디코더는 브라우저에서 100% 실행됩니다. 유효한 승수 a를 선택하고, 0과 25 사이의 이동 b를 고른 뒤, 평문이 실시간으로 암호화되거나 복호화되는 것을 양방향 전파로 지켜보세요.',
      ],
      sections: [
        {
          heading: '암호화 및 복호화 공식',
          paragraphs: [
            '먼저 각 라틴 문자에 0부터 25까지의 숫자 값을 할당하세요 (A = 0, B = 1, ..., Z = 25). 암호화와 복호화는 두 가지 상호보완적인 모듈러 방정식으로 정의됩니다:',
          ],
          callout: {
            title: '아핀 암호 방정식',
            body: '암호화: E(x) = (a · x + b) mod 26  |  복호화: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: '승수 (a)가 26과 상호소여야 하는 이유',
          paragraphs: [
            '복호화가 유일한 원래 문자를 복구하려면, 각 평문 문자가 서로 다른 암호문 문자에 매핑되어야 합니다 (단사). gcd(a, 26) = 1 일 때만 가능합니다 — 즉, a가 26과 2 또는 13의 인수를 공유할 수 없습니다. 따라서 1부터 25 사이의 정수 중 12개만이 유효한 승수이며, 각각 모듈로 26에 대한 고유한 모듈러 곱셈 역수 a⁻¹과 짝을 이룹니다:',
          ],
          table: {
            headers: ['승수 (a)', '역수 (a⁻¹ mod 26)', '검증 (a · a⁻¹ mod 26)'],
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
          heading: '특수 사례: 시저 및 아트배시 암호',
          paragraphs: [
            '아핀 암호는 두 가지 고전 암호를 깔끔하게 일반화합니다. a = 1을 설정하면 공식이 E(x) = (x + b) mod 26로 축소되며, 이는 표준 시저 암호 (a = 1, b = 13일 때 ROT13)입니다. a = 25와 b = 25를 설정하면 E(x) = (−x − 1) mod 26가 생성되어 알파벳을 완전히 뒤집습니다 (A ↔ Z, B ↔ Y) — 유명한 아트배시 암호입니다.',
          ],
        },
        {
          heading: '단계별 연습: "AFFINE" 암호화',
          paragraphs: [
            '기본 키 a = 5와 b = 8을 사용하여 각 문자가 단계별로 변환됩니다: A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C). 따라서 "AFFINE"은 "IHHWVC"로 암호화됩니다. 복호화하려면 a⁻¹ = 21을 곱하고 8을 모듈로 26로 빼세요.',
          ],
        },
        {
          heading: '암호해독 및 키 공간 크기',
          paragraphs: [
            '유효한 승수 a가 12개뿐이고 가능한 이동 b가 26개뿐이므로, 아핀 암호의 키 공간은 12 × 26 = 312개 키 (자명한 동일 키 a = 1, b = 0 제외 시 311개)로 매우 작습니다. 컴퓨터는 모든 키를 마이크로초 만에 테스트할 수 있고, 인간 암호해독자는 암호문에서 가장 빈도가 높은 두 문자를 식별하여 두 개의 선형 합동식 연립 방정식을 풀어 해결할 수 있습니다. 아핀 암호는 교육, 수학 데모, 퍼즐에 사용하되 민감한 정보에는 절대 사용하지 마세요.',
          ],
        },
      ],
      faq: [
        { q: '아핀 암호 암호화 공식은 무엇인가요?', a: 'E(x) = (a·x + b) mod 26, 여기서 x는 평문 문자 인덱스 (A=0 … Z=25), a는 승수 (26과 상호소여야 함), b는 덧셈 이동입니다. 우리 도구가 이 공식을 자동으로 적용합니다.' },
        { q: 'a의 모듈로 26 모듈러 역수를 어떻게 찾나요?', a: 'a⁻¹로 (a × a⁻¹) mod 26 = 1이 되는 수를 찾으세요. 작은 값의 경우 a의 배수를 검색하여 26의 배수보다 1 큰 것을 찾으세요 (예: 5 × 21 = 105 = 4 × 26 + 1, 따라서 5⁻¹ = 21); 큰 값의 경우 확장 유클리드 알고리즘을 사용하세요. 상호소인 a 값만 역수를 가집니다.' },
        { q: '키를 모르면 아핀 암호를 어떻게 복호화하나요?', a: '모든 312개 가능한 키를 시도하세요 (무차별 대입: 유효한 상호소 승수 12개 × 이동 26개), 또는 빈도 분석을 사용하여 암호문에서 가장 빈도가 높은 두 문자를 일반 평문 문자와 매칭하고 결과 선형 합동식을 풀어보세요.' },
        { q: '아핀 암호가 대소문자, 구두점을 보존하나요?', a: '네. 공백, 숫자, 구두점 같은 비 알파벳 문자는 변경되지 않으며 문자 대소문자가 보존됩니다.' },
        { q: '이동 b가 음수이거나 25보다 클 수 있나요?', a: '모두 모듈로 26이므로 모든 정수 b가 작동합니다 — 음수 값과 25 이상의 값도 래핑되어 b = -1은 b = 25와 동일합니다. 우리 도구는 b를 0부터 25까지 받습니다.' },
        { q: 'a가 26과 상호소가 아니면 어떻게 되나요?', a: '여러 평문 문자가 같은 암호 문자로 충돌하여 유일한 복호화가 불가능해집니다. 우리 도구는 a를 12개의 유효한 상호소 값으로 제한합니다.' },
        { q: '아핀 암호에 가능한 키는 몇 개인가요?', a: '정확히 12 × 26 = 312개 키이며, 자명한 동일 변환 (a = 1, b = 0)을 포함합니다.' },
        { q: '아핀으로 시저 또는 ROT13을 어떻게 구현하나요?', a: '승수 a = 1을 설정하고 원하는 이동 b를 선택하세요 (ROT13의 경우 a = 1, b = 13으로 설정).' },
        { q: '아핀 암호는 안전한가요?', a: '아니요. 키가 312개뿐이고 문자 빈도가 보존되므로 무차별 대입 또는 빈도 분석으로 즉시 깨질 수 있습니다.' },
      ],
    },
    it: {
      heading: 'Formula del Cifrario Affine E(x) = (ax + b) mod 26 & Guida all\'Inverso Modulare',
      paragraphs: [
        'Il cifrario Affine è un classico cifrario di sostituzione monoalfabetica basato sull\'aritmetica modulare. Invece di spostare semplicemente ogni lettera di un importo costante come il cifrario di Cesare, il cifrario Affine moltiplica la posizione numerica di ogni lettera per un moltiplicatore a, aggiunge uno scorrimento b e avvolge il risultato modulo 26. Questa semplice equazione lineare introduce studenti e appassionati di enigmi ai massimi comuni divisori, agli interi coprimi e agli inversi moltiplicativi modulari.',
        'Il nostro codificatore e decodificatore di cifrario Affine gratuito online funziona al 100% nel tuo browser. Seleziona semplicemente un moltiplicatore a valido, scegli uno scorrimento b tra 0 e 25, e guarda il tuo testo in chiaro cifrare o decifrare in tempo reale con propagazione bidirezionale.',
      ],
      sections: [
        {
          heading: 'Formule di Codifica e Decodifica',
          paragraphs: [
            'Prima, assegna a ogni lettera latina un valore numerico da 0 a 25 (A = 0, B = 1, ..., Z = 25). Codifica e decodifica sono allora definite da due equazioni modulari complementari:',
          ],
          callout: {
            title: 'Equazioni del Cifrario Affine',
            body: 'Codifica: E(x) = (a · x + b) mod 26  |  Decodifica: D(y) = a⁻¹ · (y − b) mod 26',
          },
        },
        {
          heading: 'Perché il Moltiplicatore (a) Deve Essere Coprimo con 26',
          paragraphs: [
            'Affinché la decodifica recuperi una lettera originale univoca, ogni lettera del testo in chiaro deve mappare a una lettera del testo cifrato distinta (una biezione). Ciò accade se e solo se mcd(a, 26) = 1 — ovvero a non può condividere un fattore di 2 o 13 con 26. Pertanto, solo 12 interi tra 1 e 25 sono moltiplicatori validi, ciascuno accoppiato con il suo unico inverso moltiplicativo modulare a⁻¹ modulo 26:',
          ],
          table: {
            headers: ['Moltiplicatore (a)', 'Inverso (a⁻¹ mod 26)', 'Verifica (a · a⁻¹ mod 26)'],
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
          heading: 'Casi Speciali: Cifrari di Cesare e Atbash',
          paragraphs: [
            'Il cifrario Affine generalizza pulitamente due cifrari classici più antichi. Impostare a = 1 collassa la formula a E(x) = (x + b) mod 26, che è il cifrario di Cesare standard (e ROT13 quando a = 1, b = 13). Impostare a = 25 e b = 25 produce E(x) = (−x − 1) mod 26, che inverte completamente l\'alfabeto (A ↔ Z, B ↔ Y) — il famoso cifrario Atbash.',
          ],
        },
        {
          heading: 'Procedura Guidata: Codifica di "AFFINE"',
          paragraphs: [
            'Utilizzando la chiave predefinita a = 5 e b = 8, ogni lettera si trasforma passo dopo passo: A(0) → (5·0+8) mod 26 = 8(I); F(5) → (5·5+8) mod 26 = 33 mod 26 = 7(H); I(8) → (40+8) mod 26 = 22(W); N(13) → (65+8) mod 26 = 21(V); E(4) → (20+8) mod 26 = 2(C). Quindi "AFFINE" si codifica in "IHHWVC". Per decodificare, moltiplica per a⁻¹ = 21 e sottrai 8 modulo 26.',
          ],
        },
        {
          heading: 'Criptoanalisi e Dimensione dello Spazio Chiave',
          paragraphs: [
            'Poiché ci sono solo 12 moltiplicatori a validi e 26 possibili scorrimenti b, il cifrario Affine ha uno spazio chiave minuscolo di 12 × 26 = 312 chiavi (311 escludendo la chiave identità banale a = 1, b = 0). Un computer può testare ogni singola chiave in microsecondi, e un criptoanalista umano può risolverlo identificando le due lettere più frequenti nel testo cifrato e risolvendo un sistema di due congruenze lineari. Usa il cifrario Affine per educazione, dimostrazioni matematiche ed enigmi — mai per informazioni sensibili.',
          ],
        },
      ],
      faq: [
        { q: 'Qual è la formula di codifica del cifrario Affine?', a: 'E(x) = (a·x + b) mod 26, dove x è l\'indice della lettera in chiaro (A=0 … Z=25), a è il moltiplicatore (deve essere coprimo con 26), e b è lo scorrimento additivo. Il nostro strumento applica questa formula automaticamente.' },
        { q: 'Come trovo l\'inverso modulare di a modulo 26?', a: 'Trova il numero a⁻¹ tale che (a × a⁻¹) mod 26 = 1. Per valori piccoli puoi cercare i multipli di a finché uno non è 1 più di un multiplo di 26 (es. 5 × 21 = 105 = 4 × 26 + 1, quindi 5⁻¹ = 21); per valori maggiori usa l\'algoritmo di Euclide esteso. Solo i valori di a coprimi hanno un inverso.' },
        { q: 'Come decodifico un cifrario Affine senza conoscere la chiave?', a: 'Prova tutte le 312 chiavi possibili (forza bruta: 12 moltiplicatori coprimi validi × 26 scorrimenti), o usa l\'analisi delle frequenze abbinando le due lettere più frequenti nel testo cifrato a lettere comuni del testo in chiaro e risolvendo le congruenze lineari risultanti.' },
        { q: 'Il cifrario Affine preserva maiuscole, minuscole e punteggiatura?', a: 'Sì. I caratteri non alfabetici come spazi, cifre e punteggiatura rimangono invariati, e l\'uso originale di maiuscole delle lettere è preservato.' },
        { q: 'Lo scorrimento b può essere negativo o maggiore di 25?', a: 'Poiché tutto è modulo 26, qualsiasi intero b funziona — i valori negativi e superiori a 25 avvolgono, quindi b = -1 è equivalente a b = 25. Il nostro strumento accetta b da 0 a 25.' },
        { q: 'Cosa succede se a non è coprimo con 26?', a: 'Diverse lettere in chiaro collidono nella stessa lettera cifrata, rendendo impossibile la decodifica univoca. Il nostro strumento limita a ai 12 valori coprimi validi.' },
        { q: 'Quante chiavi possibili ha il cifrario Affine?', a: 'Esattamente 12 × 26 = 312 chiavi totali, inclusa la trasformazione identità banale (a = 1, b = 0).' },
        { q: 'Come recupero Cesare o ROT13 usando Affine?', a: 'Imposta il moltiplicatore a = 1 e scegli il tuo scorrimento desiderato b (per ROT13, imposta a = 1 e b = 13).' },
        { q: 'Il cifrario Affine è sicuro?', a: 'No. Con solo 312 chiavi e frequenze di lettere preservate, può essere rotto istantaneamente con forza bruta o analisi delle frequenze.' },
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
        'Inventado alrededor de 1901 por el criptógrafo aficionado francés Félix Delastelle, el cifrado Bífido es uno de los cifrados de lápiz y papel más ingeniosos jamás diseñados. Combina dos principios criptográficos clásicos: sustitución mediante un cuadrado de Polibio 5×5 y transposición mediante fraccionamiento, para dispersar la identidad de cada letra del texto plano entre dos letras diferentes del texto cifrado.',
        'Nuestro codificador y decodificador de cifrado Bífido en línea gratuito se ejecuta completamente en tu navegador, permitiéndote experimentar con palabras clave personalizadas, longitudes de período ajustables, alfabetos personalizados de Polibio de 25 caracteres y manejo de no letras (mantener en su lugar o ignorar) con actualizaciones bidireccionales en vivo.',
      ],
      sections: [
        {
          heading: 'Cómo funciona el cifrado Bífido paso a paso',
          paragraphs: [
            'El cifrado Bífido transforma un bloque de letras (cuya longitud es igual al Período elegido) en cuatro pasos sencillos:',
          ],
          bullets: [
            'Paso 1 (Configuración de la cuadrícula): Construye un cuadrado de Polibio 5×5 que contenga 25 letras (generalmente fusionando I y J en una sola celda). Cualquier palabra clave opcional se coloca primero sin letras duplicadas, seguida de las letras restantes sin usar del alfabeto.',
            'Paso 2 (Búsqueda de coordenadas): Reemplaza cada letra del bloque por su coordenada (fila, columna) de 1 a 5. Escribe todas las coordenadas de fila en una línea y todas las coordenadas de columna directamente debajo.',
            'Paso 3 (Fraccionamiento y lectura horizontal): Concatena toda la línea de filas seguida de toda la línea de columnas en una secuencia plana de dígitos, luego divide esa secuencia en pares consecutivos.',
            'Paso 4 (Búsqueda inversa): Convierte cada nuevo par de dígitos (fila, columna) nuevamente en una letra usando el mismo cuadrado de Polibio 5×5.',
          ],
        },
        {
          heading: 'Cuadrado de Polibio 5×5 predeterminado (I/J fusionadas)',
          paragraphs: [
            'Cuando no se ingresa una palabra clave, se utiliza la cuadrícula alfabética estándar a continuación. Al ingresar una palabra clave como "CRYPTO", se colocan C, R, Y, P, T, O en la parte superior izquierda del cuadrado antes de completar las letras restantes.',
          ],
          table: {
            headers: ['Fila / Col', '1', '2', '3', '4', '5'],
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
          heading: 'Elección de la longitud del Período',
          paragraphs: [
            'El Período determina cuántas letras se fraccionan juntas antes de recombinar filas y columnas. Un período de 5 divide el mensaje en grupos de 5 letras, haciendo que el trabajo manual sea manejable y limitando la propagación de errores si una sola letra se escribe incorrectamente durante la transmisión. Configurar el Período en 0 procesa todo el mensaje como un solo bloque, maximizando la difusión en todo el texto. Recuerda que tanto el remitente como el receptor deben usar exactamente el mismo Período y palabra clave para descifrar con precisión.',
          ],
        },
        {
          heading: 'Por qué el fraccionamiento mejora la seguridad clásica',
          paragraphs: [
            'Los cifrados de sustitución simples como César y Afín preservan las frecuencias de una sola letra: la letra más común en el texto cifrado casi con certeza representa E o T. Debido a que Bífido divide cada letra en dos coordenadas y las empareja con coordenadas de posiciones completamente diferentes en el bloque, cada letra del texto cifrado depende de dos caracteres diferentes del texto plano. Esto aplana drásticamente las distribuciones de frecuencia de una sola letra, obligando a los criptoanalistas a recurrir a un análisis de dígrafos mucho más difícil y al recocido simulado.',
            'Aun así, el cifrado Bífido nunca debe usarse para proteger datos modernos sensibles. Las computadoras modernas pueden romper mensajes Bífidos de corto período con algoritmos de búsqueda estadística, así que trátalo como un cifrado educativo rico y una herramienta favorita para diseñadores de acertijos y salas de escape.',
          ],
        },
      ],
      faq: [
        { q: '¿Por qué el cuadrado de Polibio fusiona I y J?', a: 'Una cuadrícula 5×5 tiene 25 celdas mientras que el alfabeto inglés tiene 26 letras. Fusionar I y J en una sola celda es la convención clásica para que cada letra quepa limpiamente en un solo cuadrado.' },
        { q: '¿Qué significa Período en Bífido?', a: 'El Período es el tamaño del bloque: cuántas letras se fraccionan juntas antes de recombinar las coordenadas. Un período de 5 mezcla letras en bloques de 5; Período 0 trata todo el mensaje como un solo bloque.' },
        { q: '¿Qué significa Período = 0?', a: 'Configurar Período en 0 aplica el fraccionamiento Bífido en todo el mensaje como un solo bloque en lugar de dividirlo en grupos más pequeños.' },
        { q: '¿Quién inventó el cifrado Bífido?', a: 'El criptógrafo francés Félix Delastelle inventó el cifrado Bífido alrededor de 1901, junto con los relacionados cifrados Trífido y Cuatro Cuadrados.' },
        { q: '¿Cómo se compara Bífido con el cifrado Trífido?', a: 'Bífido usa una cuadrícula 5×5 2D (2 coordenadas por letra), mientras que Trífido extiende la misma idea de fraccionamiento a un cubo 3×3×3 3D (3 coordenadas por letra).' },
        { q: '¿Necesitan el remitente y el receptor la misma palabra clave y período?', a: 'Sí. La descifración requiere exactamente el mismo cuadrado de Polibio 5×5 (palabra clave), el mismo Período y la misma convención I/J; de lo contrario, la descifración produce texto ilegible.' },
        { q: '¿Es Bífido lo mismo que el cifrado del cuadrado de Polibio?', a: 'No. Polibio reemplaza cada letra con su propio par de coordenadas (el texto cifrado es el doble de largo). Bífido usa el mismo cuadrado pero añade fraccionamiento: las líneas de filas y columnas se concatenan y reagrupan en pares nuevos, por lo que la longitud del texto cifrado coincide con la del texto plano.' },
        { q: '¿Se puede romper Bífido sin la palabra clave?', a: 'Sin la palabra clave debes buscar entre cuadrados 5×5 posibles, lo que necesita un mensaje más largo y una búsqueda mucho más pesada que un barrido de período. Con la palabra clave conocida, Bífido aún puede romperse mediante análisis de frecuencia y dígrafos más recocido simulado.' },
        { q: '¿Es el cifrado Bífido lo suficientemente seguro para datos modernos?', a: 'No. Bífido es un cifrado histórico y educativo. Las computadoras modernas pueden romper mensajes Bífidos de corto período con algoritmos de búsqueda estadística; úsalo para aprender y acertijos, no para datos sensibles.' },
      ],
    },
    ja: {
      heading: 'ビフィド暗号と 5×5 ポリュビオス方陣の分割処理',
      paragraphs: [
        '1901年頃にフランス人アマチュア暗号学者フェリックス・ドラステルによって考案されたビフィド暗号は、これまでに設計された最も独創的な鉛筆と紙の暗号の一つです。5×5ポリュビオス方陣による換字と分割による転置という2つの古典的な暗号原理を組み合わせ、各平文文字の識別性を2つの異なる暗号文文字に分散させます。',
        '無料のオンラインビフィド暗号エンコーダー＆デコーダーはブラウザ内で完全に動作し、カスタムキーワード、調整可能な周期長、カスタム25文字ポリュビオスアルファベット、非文字の扱い（そのまま残すか無視する）を試すことができ、双方向のライブ更新で動作します。',
      ],
      sections: [
        {
          heading: 'ビフィド暗号化のステップバイステップ動作',
          paragraphs: [
            'ビフィド暗号は、選択した周期と長さが同じ文字ブロックを4つの簡単なステップで変換します：',
          ],
          bullets: [
            'ステップ1（方陣設定）：25文字（通常はIとJを1セルに統合）を含む5×5ポリュビオス方陣を構築します。オプションのキーワードは重複文字なしで最初に配置され、その後にアルファベットの未使用の残りの文字が続きます。',
            'ステップ2（座標ルックアップ）：ブロック内のすべての文字を1から5の(行, 列)座標に置き換えます。すべての行座標を1行に書き、すべての列座標をその直下に書きます。',
            'ステップ3（分割と横読み）：すべての行行を連結した後にすべての列行を連結して1つの平坦な数字ストリームを作り、そのストリームを連続するペアに分割します。',
            'ステップ4（逆ルックアップ）：同じ5×5ポリュビオス方陣を使用して、新しい(行, 列)数字ペアをそれぞれ文字に戻します。',
          ],
        },
        {
          heading: 'デフォルト5×5ポリュビオス方陣 (I/J統合)',
          paragraphs: [
            'キーワードが入力されていない場合、以下の標準アルファベット方陣が使用されます。"CRYPTO"のようなキーワードを入力すると、残りの文字を埋める前にC, R, Y, P, T, Oが方陣の左上隅に配置されます。',
          ],
          table: {
            headers: ['行 / 列', '1', '2', '3', '4', '5'],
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
          heading: '周期長の選択',
          paragraphs: [
            '周期は、行と列を再結合する前に一緒に分割される文字数を決定します。周期5はメッセージを5文字ブロックに分割し、手作業を管理しやすくし、送信中に1文字が誤って入力された場合のエラー伝播を制限します。周期を0に設定すると、メッセージ全体を1つのブロックとして処理し、テキスト全体にわたる拡散を最大化します。送信者と受信者が正確な復号化のためにまったく同じ周期とキーワードを使用しなければならないことを忘れないでください。',
          ],
        },
        {
          heading: '分割が古典的なセキュリティを改善する理由',
          paragraphs: [
            'シーザー暗号やアフィン暗号のような単純な換字暗号は単一文字の頻度を保存します：暗号文中の最も頻出文字はほぼ確実にEまたはTを表します。ビフィド暗号は各文字を2つの座標に分割し、それらをブロック内の全く異なる位置にある座標とペアにするため、各暗号文字は2つの異なる平文字に依存します。これにより単一文字頻度分布が劇的に平準化され、暗号解読者ははるかに困難な二重文字分析と焼きなまし法に依存することを強いられます。',
            'それでも、ビフィド暗号を機密性の高い現代データの保護に決して使用すべきではありません。現代のコンピュータは統計検索アルゴリズムで短周期ビフィドメッセージを解読できます。教育用の暗号として、パズルデザイナーやエスケープルームのお気に入りのツールとして扱ってください。',
          ],
        },
      ],
      faq: [
        { q: 'なぜポリュビオス方陣はIとJを統合するのですか？', a: '5×5方陣には25セルしかありませんが、英語のアルファベットは26文字あります。IとJを1セルに統合するのは古典的な慣習であり、すべての文字が1つの方陣にきれいに収まるようにするためです。' },
        { q: 'ビフィド暗号における周期とは何ですか？', a: '周期はブロックサイズです：座標が再結合される前に一緒に分割される文字数です。周期5は5文字ブロックで文字を混ぜ、周期0はメッセージ全体を1つのブロックとして扱います。' },
        { q: '周期 = 0とは何を意味しますか？', a: '周期を0に設定すると、ビフィド分割を小さなグループに分割する代わりにメッセージ全体を1つのブロックとして適用します。' },
        { q: 'ビフィド暗号を発明したのは誰ですか？', a: 'フランスの暗号学者フェリックス・ドラステルが1901年頃にビフィド暗号を発明し、関連するTrifidおよびFour-square暗号も設計しました。' },
        { q: 'ビフィド暗号とTrifid暗号はどのように比較されますか？', a: 'ビフィド暗号は2D 5×5方陣（文字あたり2座標）を使用し、Trifid暗号は同じ分割アイデアを3D 3×3×3立方体（文字あたり3座標）に拡張します。' },
        { q: '送信者と受信者は同じキーワードと周期が必要ですか？', a: 'はい。復号化にはまったく同じ5×5ポリュビオス方陣（キーワード）、同じ周期、同じI/Jの慣習が必要です。そうでないと、復号化は読めないテキストを生成します。' },
        { q: 'ビフィド暗号はポリュビオス方陣暗号と同じですか？', a: 'いいえ。ポリュビオス方陣は各文字をそれ自身の座標ペアに置き換えます（暗号文は2倍の長さになります）。ビフィド暗号は同じ方陣を使用しますが分割を追加します：行と列の行を連結し、新しいペアに再グループ化するため、暗号文の長さは平文と一致します。' },
        { q: 'キーワードなしでビフィド暗号を解読できますか？', a: 'キーワードなしでは、可能な5×5方陣をすべて検索する必要があり、これにはより長いメッセージと期間スイープよりもはるかに重い検索が必要です。キーワードが既知の場合でも、ビフィド暗号は頻度分析と二重文字分析、さらに焼きなまし法によってまだ解読できます。' },
        { q: 'ビフィド暗号は現代データに十分安全ですか？', a: 'いいえ。ビフィド暗号は歴史的で教育的な暗号です。現代のコンピュータは統計検索アルゴリズムで短周期ビフィドメッセージを解読できます。学習とパズルに使用し、機密データには使用しないでください。' },
      ],
    },
    zh: {
      heading: 'Bifid 双密码与 5×5 波利比奥斯方阵分数化',
      paragraphs: [
        '约 1901 年由法国业余密码学家费利克斯·德拉斯特尔发明，Bifid 双密码是有史以来设计最巧妙的铅笔纸密码之一。它结合了两种古典密码原理——通过 5×5 波利比奥斯方阵进行替换和通过分数化进行换位——从而将每个明文字母的身份分散到两个不同的密文字母上。',
        '我们的免费在线 Bifid 双密码编码器和解码器完全在浏览器中运行，让您使用自定义关键词、可调周期长度、自定义 25 字符波利比奥斯字母表以及非字母处理（原位保留或忽略）进行实验，并支持实时双向更新。',
      ],
      sections: [
        {
          heading: 'Bifid 加密的逐步工作原理',
          paragraphs: [
            'Bifid 双密码将一个字母块（长度等于所选周期）在四个简单步骤中进行变换：',
          ],
          bullets: [
            '步骤 1（方阵设置）：构建一个包含 25 个字母的 5×5 波利比奥斯方阵（通常将 I 和 J 合并为一个单元格）。任何可选关键词都会在没有重复字母的情况下首先放置，然后是字母表中其余未使用的字母。',
            '步骤 2（坐标查找）：将块中的每个字母替换为其从 1 到 5 的 (行, 列) 坐标。将所有行坐标写在一行上，并将所有列坐标直接写在其下方。',
            '步骤 3（分数化与横向读取）：将整个行线后跟整个列线连接成一个平坦的数字流，然后将该流拆分为连续的对。',
            '步骤 4（反向查找）：使用相同的 5×5 波利比奥斯方阵将每个新的 (行, 列) 数字对转换回字母。',
          ],
        },
        {
          heading: '默认 5×5 波利比奥斯方阵 (I/J 合并)',
          paragraphs: [
            '当未输入关键词时，使用下面的标准字母方阵。输入像 "CRYPTO" 这样的关键词会将 C, R, Y, P, T, O 放在方阵的左上角，然后再填充剩余字母。',
          ],
          table: {
            headers: ['行 / 列', '1', '2', '3', '4', '5'],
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
          heading: '选择周期长度',
          paragraphs: [
            '周期决定在重新组合行和列之前有多少个字母被一起分数化。周期 5 将消息分成 5 字母组，使手动工作易于管理，并在传输过程中单个字母误输入时限制错误传播。将周期设置为 0 将整个消息作为单个块处理，从而在整个文本中最大化扩散。请记住，发送方和接收方必须使用完全相同的周期和关键词才能准确解密。',
          ],
        },
        {
          heading: '为什么分数化提高古典安全性',
          paragraphs: [
            '像凯撒密码和仿射密码这样的简单替换密码保留了单字母频率：密文中出现频率最高的字母几乎肯定代表 E 或 T。由于 Bifid 双密码将每个字母分割为两个坐标，并将其与块中完全不同位置的坐标配对，因此每个密文字母都依赖于两个不同的明文字符。这大大平坦了单字母频率分布，迫使密码分析者依赖于更困难的双字母分析和模拟退火。',
            '尽管如此，Bifid 双密码绝不应用于保护敏感的现代数据。现代计算机可以使用统计搜索算法破解短周期 Bifid 消息，因此请将其视为丰富的教育密码和拼图设计者及密室逃脱的首选工具。',
          ],
        },
      ],
      faq: [
        { q: '为什么波利比奥斯方阵会合并 I 和 J？', a: '5×5 方阵有 25 个单元格，而英文字母表有 26 个字母。将 I 和 J 合并为一个单元格是经典约定，使每个字母都能整齐地放入单个方阵中。' },
        { q: 'Bifid 双密码中的周期是什么意思？', a: '周期是块大小：在重新组合坐标之前有多少个字母被一起分数化。周期 5 每次在 5 字母块中混合字母；周期 0 将整个消息视为一个单一块。' },
        { q: '周期 = 0 是什么意思？', a: '将周期设置为 0 将 Bifid 分数化应用于整个消息作为一个单一块，而不是将其分块为较小的组。' },
        { q: '谁发明了 Bifid 双密码？', a: '法国密码学家费利克斯·德拉斯特尔于约 1901 年发明了 Bifid 双密码，同时还设计了相关的 Trifid 和四方密码。' },
        { q: 'Bifid 双密码与 Trifid 密码相比如何？', a: 'Bifid 双密码使用 2D 5×5 方阵（每个字母 2 个坐标），而 Trifid 将相同的分数化思想扩展到 3D 3×3×3 立方体（每个字母 3 个坐标）。' },
        { q: '发送方和接收方是否需要相同的关键词和周期？', a: '是的。解密需要完全相同的 5×5 波利比奥斯方阵（关键词）、相同的周期和相同的 I/J 约定；否则解密会产生无法阅读的文本。' },
        { q: 'Bifid 双密码与波利比奥斯方阵密码是否相同？', a: '不同。波利比奥斯方阵将每个字母替换为其自身的坐标对（密文长度是明文的两倍）。Bifid 双密码使用相同的方阵但添加了分数化——行线和列线被连接并重新分组为新对——因此密文长度与明文长度一致。' },
        { q: '不使用关键词能破解 Bifid 双密码吗？', a: '没有关键词，你必须搜索可能的 5×5 方阵，这需要更长的消息和比周期扫描更重的搜索。即使知道关键词，Bifid 双密码仍可通过频率分析和双字母分析加上模拟退火来破解。' },
        { q: 'Bifid 双密码足以保护现代数据吗？', a: '不安全。Bifid 双密码是一个历史性的教育密码。现代计算机可以使用统计搜索算法破解短周期 Bifid 消息；请用于学习和拼图，而非敏感数据。' },
      ],
    },
    fr: {
      heading: 'Chiffre Bifide & Fractionnement sur Carré de Polybe 5×5',
      paragraphs: [
        'Inventé vers 1901 par le cryptographe amateur français Félix Delastelle, le chiffre Bifide est l\'un des chiffres crayon-papier les plus ingénieux jamais conçus. Il combine deux principes cryptographiques classiques — substitution via un carré de Polybe 5×5 et transposition via le fractionnement — pour disperser l\'identité de chaque lettre en clair sur deux lettres de chiffrement différentes.',
        'Notre encodeur et décodeur de chiffre Bifide gratuit en ligne s\'exécute entièrement dans votre navigateur, vous permettant d\'expérimenter avec des mots-clés personnalisés, des longueurs de période réglables, des alphabets Polybe personnalisés de 25 caractères, et la gestion des non-lettres (conserver sur place ou ignorer) avec des mises à jour bidirectionnelles en direct.',
      ],
      sections: [
        {
          heading: 'Fonctionnement du Chiffrement Bifide Étape par Étape',
          paragraphs: [
            'Le chiffre Bifide transforme un bloc de lettres (dont la longueur est égale à la Période choisie) en quatre étapes simples :',
          ],
          bullets: [
            'Étape 1 (Configuration de la grille) : Construisez un carré de Polybe 5×5 contenant 25 lettres (généralement en fusionnant I et J en une seule cellule). Tout mot-clé optionnel est placé en premier sans lettres en double, suivi des lettres restantes non utilisées de l\'alphabet.',
            'Étape 2 (Recherche de coordonnées) : Remplacez chaque lettre du bloc par sa coordonnée (ligne, colonne) de 1 à 5. Écrivez toutes les coordonnées de ligne sur une ligne et toutes les coordonnées de colonne directement en dessous.',
            'Étape 3 (Fractionnement et lecture horizontale) : Concaténez toute la ligne de lignes suivie de toute la ligne de colonnes en un seul flux de chiffres plat, puis divisez ce flux en paires consécutives.',
            'Étape 4 (Recherche inverse) : Convertissez chaque nouvelle paire de chiffres (ligne, colonne) en lettre en utilisant le même carré de Polybe 5×5.',
          ],
        },
        {
          heading: 'Carré de Polybe 5×5 par Défaut (I/J Fusionnés)',
          paragraphs: [
            'Lorsqu\'aucun mot-clé n\'est saisi, la grille alphabétique standard ci-dessous est utilisée. La saisie d\'un mot-clé comme "CRYPTO" place C, R, Y, P, T, O en haut à gauche du carré avant de remplir les lettres restantes.',
          ],
          table: {
            headers: ['Ligne / Col', '1', '2', '3', '4', '5'],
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
          heading: 'Choix de la Longueur de Période',
          paragraphs: [
            'La Période détermine combien de lettres sont fractionnées ensemble avant de recombiner les lignes et les colonnes. Une période de 5 divise le message en groupes de 5 lettres, rendant le travail manuel gérable et limitant la propagation des erreurs si une seule lettre est mal saisie pendant la transmission. Définir la Période à 0 traite tout le message comme un seul bloc, maximisant la diffusion sur l\'ensemble du texte. Rappelez-vous que l\'expéditeur et le destinataire doivent utiliser exactement la même Période et le même mot-clé pour déchiffrer avec précision.',
          ],
        },
        {
          heading: 'Pourquoi le Fractionnement Améliore la Sécurité Classique',
          paragraphs: [
            'Les chiffres de substitution simples comme César et Affine préservent les fréquences d\'une seule lettre : la lettre la plus courante dans le texte chiffré représente presque certainement E ou T. Parce que Bifide divise chaque lettre en deux coordonnées et les associe à des coordonnées de positions complètement différentes dans le bloc, chaque lettre du texte chiffré dépend de deux caractères différents du texte en clair. Cela aplatit considérablement les distributions de fréquences d\'une seule lettre, obligeant les cryptanalystes à recourir à une analyse de digrammes beaucoup plus difficile et au recuit simulé.',
            'Néanmoins, le chiffre Bifide ne doit jamais être utilisé pour protéger des données modernes sensibles. Les ordinateurs modernes peuvent casser les messages Bifide à courte période avec des algorithmes de recherche statistique, alors traitez-le comme un chiffre éducatif riche et un outil favori pour les concepteurs d\'énigmes et les escape rooms.',
          ],
        },
      ],
      faq: [
        { q: 'Pourquoi le carré de Polybe fusionne-t-il I et J ?', a: 'Une grille 5×5 contient 25 cellules alors que l\'alphabet anglais compte 26 lettres. Fusionner I et J dans une seule cellule est la convention classique pour que chaque lettre rentre proprement dans un seul carré.' },
        { q: 'Que signifie la Période dans Bifide ?', a: 'La Période est la taille du bloc : combien de lettres sont fractionnées ensemble avant que les coordonnées ne soient recombinées. Une période de 5 mélange les lettres par blocs de 5 ; Période 0 traite tout le message comme un seul bloc.' },
        { q: 'Que signifie Période = 0 ?', a: 'Définir la Période à 0 applique le fractionnement Bifide sur tout le message comme un seul bloc au lieu de le diviser en groupes plus petits.' },
        { q: 'Qui a inventé le chiffre Bifide ?', a: 'Le cryptographe français Félix Delastelle a inventé le chiffre Bifide vers 1901, ainsi que les chiffres Trifide et Four-square associés.' },
        { q: 'Comment le chiffre Bifide se compare-t-il au chiffre Trifide ?', a: 'Bifide utilise une grille 5×5 en 2D (2 coordonnées par lettre), tandis que Trifide étend la même idée de fractionnement à un cube 3×3×3 en 3D (3 coordonnées par lettre).' },
        { q: 'L\'expéditeur et le destinataire ont-ils besoin du même mot-clé et de la même période ?', a: 'Oui. Le déchiffrement nécessite exactement le même carré de Polybe 5×5 (mot-clé), la même Période et la même convention I/J ; sinon le déchiffrement produit un texte illisible.' },
        { q: 'Le chiffre Bifide est-il le même que le chiffre du carré de Polybe ?', a: 'Non. Polybe remplace chaque lettre par sa propre paire de coordonnées (le texte chiffré est deux fois plus long). Bifide utilise le même carré mais ajoute le fractionnement : les lignes de lignes et de colonnes sont concatenées et regroupées en nouvelles paires, donc la longueur du texte chiffré correspond à celle du texte en clair.' },
        { q: 'Peut-on casser Bifide sans le mot-clé ?', a: 'Sans le mot-clé, vous devez rechercher parmi les carrés 5×5 possibles, ce qui nécessite un message plus long et une recherche bien plus lourde qu\'un balayage de période. Même avec le mot-clé connu, Bifide peut encore être cassé par analyse fréquentielle et d\'analyse de digrammes plus le recuit simulé.' },
        { q: 'Le chiffre Bifide est-il assez sécurisé pour des données modernes ?', a: 'Non. Bifide est un chiffre historique et éducatif. Les ordinateurs modernes peuvent casser les messages Bifide à courte période avec des algorithmes de recherche statistique ; utilisez-le pour l\'apprentissage et les énigmes, pas pour des données sensibles.' },
      ],
    },
    de: {
      heading: 'Bifid-Chiffre & Fraktionierung im 5×5-Polybios-Quadrat',
      paragraphs: [
        'Um 1901 erfunden vom französischen Hobby-Kryptographen Félix Delastelle, ist die Bifid-Chiffre einer der genialsten Stift-und-Papier-Chiffren, die je entworfen wurden. Sie vereint zwei klassische kryptografische Prinzipien — Substitution über ein 5×5-Polybios-Quadrat und Transposition über Fraktionierung — um die Identität jedes Klartextbuchstabens über zwei verschiedene Geheimtextbuchstaben zu streuen.',
        'Unser kostenloser Online-Bifid-Chiffre-Encoder und -Decoder läuft vollständig in Ihrem Browser und ermöglicht das Experimentieren mit eigenen Schlüsselwörtern, einstellbaren Periodenlängen, eigenen 25-Zeichen-Polybios-Alphabeten und Nicht-Buchstaben-Behandlung (beibehalten oder ignorieren) mit live bidirektionalen Updates.',
      ],
      sections: [
        {
          heading: 'So funktioniert die Bifid-Verschlüsselung Schritt für Schritt',
          paragraphs: [
            'Die Bifid-Chiffre transformiert einen Buchstabenblock (dessen Länge der gewählten Periode entspricht) in vier einfachen Schritten:',
          ],
          bullets: [
            'Schritt 1 (Raster-Aufbau): Erstellen Sie ein 5×5-Polybios-Quadrat mit 25 Buchstaben (in der Regel werden I und J in einer Zelle zusammengefasst). Ein optionales Schlüsselwort wird zuerst ohne doppelte Buchstaben platziert, gefolgt von den restlichen nicht verwendeten Buchstaben des Alphabets.',
            'Schritt 2 (Koordinaten-Abfrage): Ersetzen Sie jeden Buchstaben im Block durch seine (Zeile, Spalte)-Koordinate von 1 bis 5. Schreiben Sie alle Zeilennummern in eine Zeile und alle Spaltennummern direkt darunter.',
            'Schritt 3 (Fraktionierung & Querlesen): Verketteten Sie die gesamte Zeile gefolgt von der gesamten Spalte zu einem flachen Ziffernstrom, dann teilen Sie diesen Strom in aufeinanderfolgende Paare.',
            'Schritt 4 (Umgekehrte Abfrage): Konvertieren Sie jedes neue (Zeile, Spalte)-Zifferpaar zurück in einen Buchstaben unter Verwendung desselben 5×5-Polybios-Quadrats.',
          ],
        },
        {
          heading: 'Standard 5×5-Polybios-Quadrat (I/J kombiniert)',
          paragraphs: [
            'Wenn kein Schlüsselwort eingegeben wird, wird das untenstehende standardmäßige Alphabet-Raster verwendet. Die Eingabe eines Schlüsselworts wie "CRYPTO" platziert C, R, Y, P, T, O oben links im Quadrat, bevor die restlichen Buchstaben ergänzt werden.',
          ],
          table: {
            headers: ['Zeile / Spalte', '1', '2', '3', '4', '5'],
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
          heading: 'Wahl der Periodenlänge',
          paragraphs: [
            'Die Periode bestimmt, wie viele Buchstaben vor der Rekombination von Zeilen und Spalten gemeinsam fraktioniert werden. Eine Periode von 5 unterteilt die Nachricht in 5-Buchstaben-Gruppen, was die manuelle Arbeit handhabbar macht und die Fehlerverbreitung einschränkt, falls ein einzelner Buchstabe während der Übertragung falsch eingetippt wird. Die Einstellung der Periode auf 0 verarbeitet die gesamte Nachricht als einen einzigen Block, wodurch die Diffusion über den gesamten Text maximiert wird. Denken Sie daran, dass sowohl Absender als auch Empfänger genau dieselbe Periode und dasselbe Schlüsselwort verwenden müssen, um genau zu entschlüsseln.',
          ],
        },
        {
          heading: 'Warum Fraktionierung die klassische Sicherheit verbessert',
          paragraphs: [
            'Einfache Substitutionschiffren wie Caesar und Affine bewahren Einzelbuchstabenhäufigkeiten: der häufigste Buchstabe im Geheimtext ist fast sicher E oder T. Da Bifid jeden Buchstaben in zwei Koordinaten aufteilt und sie mit Koordinaten von völlig anderen Positionen im Block paart, hängt jeder Geheimtextbuchstabe von zwei verschiedenen Klartextzeichen ab. Dies flacht Einzelbuchstaben-Häufigkeitsverteilungen dramatisch ab und zwingt Kryptoanalytiker dazu, auf viel schwierigere Digraphenanalyse und simuliertes Abschmelzen zurückzugreifen.',
            'Trotzdem sollte die Bifid-Chiffre niemals zum Schutz sensibler moderner Daten verwendet werden. Moderne Computer können kurze Bifid-Nachrichten mit statistischen Suchalgorithmen knacken, daher behandeln Sie sie als einen reichen Lehrchiffre und ein Lieblingswerkzeug für Rätseldesigner und Escape-Rooms.',
          ],
        },
      ],
      faq: [
        { q: 'Warum kombiniert das Polybios-Quadrat I und J?', a: 'Ein 5×5-Raster hat 25 Zellen, während das englische Alphabet 26 Buchstaben hat. Das Zusammenfassen von I und J in einer Zelle ist die klassische Konvention, damit jeder Buchstabe sauber in ein einziges Quadrat passt.' },
        { q: 'Was bedeutet die Periode bei Bifid?', a: 'Die Periode ist die Blockgröße: wie viele Buchstaben gemeinsam fraktioniert werden, bevor die Koordinaten rekombiniert werden. Eine Periode von 5 mischt Buchstaben in Blöcken von 5; Periode 0 behandelt die gesamte Nachricht als einen einzigen Block.' },
        { q: 'Was bedeutet Periode = 0?', a: 'Die Einstellung der Periode auf 0 wendet die Bifid-Fraktionierung auf die gesamte Nachricht als einen einzigen Block an, anstatt sie in kleinere Gruppen zu unterteilen.' },
        { q: 'Wer hat die Bifid-Chiffre erfunden?', a: 'Der französische Kryptograph Félix Delastelle erfand die Bifid-Chiffre um 1901, zusammen mit den verwandten Trifid- und Vier-Quadrate-Chiffren.' },
        { q: 'Wie vergleicht sich Bifid mit der Trifid-Chiffre?', a: 'Bifid verwendet ein 5×5-Raster in 2D (2 Koordinaten pro Buchstabe), während Trifid dieselbe Fraktionsidee auf einen 3×3×3-Würfel in 3D (3 Koordinaten pro Buchstabe) ausdehnt.' },
        { q: 'Müssen Absender und Empfänger dasselbe Schlüsselwort und dieselbe Periode verwenden?', a: 'Ja. Die Entschlüsselung erfordert genau dasselbe 5×5-Polybios-Quadrat (Schlüsselwort), dieselbe Periode und dieselbe I/J-Konvention; andernfalls erzeugt die Entschlüsselung unlesbaren Text.' },
        { q: 'Ist Bifid dasselbe wie das Polybios-Quadrat-Chiffre?', a: 'Nein. Polybios ersetzt jeden Buchstaben durch sein eigenes Koordinatenpaar (Geheimtext ist doppelt so lang). Bifid verwendet dasselbe Quadrat, fügt aber Fraktionierung hinzu: Zeilen- und Spaltenlinien werden verkettet und in neue Paare neu gruppiert, sodass die Geheimtextlänge mit der Klartextlänge übereinstimmt.' },
        { q: 'Kann Bifid ohne das Schlüsselwort geknackt werden?', a: 'Ohne das Schlüsselwort müssen Sie mögliche 5×5-Quadrate durchsuchen, was eine längere Nachricht und eine viel schwerere Suche erfordert als ein Periodendurchlauf. Bei bekanntem Schlüsselwort kann Bifid dennoch durch Häufigkeits- und Digraphenanalyse plus simuliertes Abschmelzen geknackt werden.' },
        { q: 'Ist die Bifid-Chiffre sicher genug für moderne Daten?', a: 'Nein. Bifid ist ein historischer, lehrreicher Chiffre. Moderne Computer können kurze Bifid-Nachrichten mit statistischen Suchalgorithmen knacken; verwenden Sie sie zum Lernen und für Rätsel, nicht für sensible Daten.' },
      ],
    },
    pt: {
      heading: 'Cifra Bífida e Fracionamento no Quadrado de Políbio 5×5',
      paragraphs: [
        'Inventada por volta de 1901 pelo criptógrafo amador francês Félix Delastelle, a Cifra Bífida é um dos cifrados de lápis e papel mais engenhosos já criados. Ela combina dois princípios criptográficos clássicos — substituição por um quadrado de Políbio 5×5 e transposição por fracionamento — para espalhar a identidade de cada letra do texto claro entre duas letras diferentes do texto cifrado.',
        'Nosso codificador e decodificador de Cifra Bífida online gratuito é executado inteiramente no seu navegador, permitindo experimentar com palavras-chave personalizadas, períodos ajustáveis, alfabetos personalizados de Políbio de 25 caracteres e tratamento de não-letras (manter no lugar ou ignorar) com atualizações bidirecionais ao vivo.',
      ],
      sections: [
        {
          heading: 'Como Funciona a Cifração Bífida Passo a Passo',
          paragraphs: [
            'A Cifra Bífida transforma um bloco de letras (cujo comprimento é igual ao Período escolhido) em quatro passos simples:',
          ],
          bullets: [
            'Passo 1 (Configuração da grade): Construa um quadrado de Políbio 5×5 contendo 25 letras (geralmente mesclando I e J em uma única célula). Qualquer palavra-chave opcional é colocada primeiro sem letras duplicadas, seguida pelas letras restantes não usadas do alfabeto.',
            'Passo 2 (Busca de coordenadas): Substitua cada letra no bloco por sua coordenada (linha, coluna) de 1 a 5. Escreva todas as coordenadas de linha em uma linha e todas as coordenadas de coluna diretamente abaixo.',
            'Passo 3 (Fracionamento e leitura horizontal): Concatene toda a linha de linhas seguida de toda a linha de colunas em um fluxo plano de dígitos, depois divida esse fluxo em pares consecutivos.',
            'Passo 4 (Busca inversa): Converta cada novo par de dígitos (linha, coluna) de volta para uma letra usando o mesmo quadrado de Políbio 5×5.',
          ],
        },
        {
          heading: 'Quadrado de Políbio 5×5 Padrão (I/J Mescladas)',
          paragraphs: [
            'Quando nenhuma palavra-chave é inserida, a grade alfabética padrão abaixo é usada. Inserir uma palavra-chave como "CRYPTO" coloca C, R, Y, P, T, O no canto superior esquerdo do quadrado antes de preencher as letras restantes.',
          ],
          table: {
            headers: ['Linha / Col', '1', '2', '3', '4', '5'],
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
          heading: 'Escolha do Tamanho do Período',
          paragraphs: [
            'O Período determina quantas letras são fracionadas juntas antes de recombinar linhas e colunas. Um período de 5 divide a mensagem em grupos de 5 letras, tornando o trabalho manual gerenciável e limitando a propagação de erros se uma única letra for digitada incorretamente durante a transmissão. Definir o Período como 0 processa toda a mensagem como um único bloco, maximizando a difusão em todo o texto. Lembre-se de que tanto o remetente quanto o destinatário devem usar exatamente o mesmo Período e palavra-chave para decifrar com precisão.',
          ],
        },
        {
          heading: 'Por que o Fracionamento Melhora a Segurança Clássica',
          paragraphs: [
            'Cifrados de substituição simples como César e Afim preservam as frequências de uma única letra: a letra mais comum no texto cifrado quase certamente representa E ou T. Como a Cifra Bífida divide cada letra em duas coordenadas e as emparelha com coordenadas de posições completamente diferentes no bloco, cada letra do texto cifrado depende de dois caracteres diferentes do texto claro. Isso aplana drasticamente as distribuições de frequência de uma única letra, forçando criptoanalistas a recorrer a uma análise de dígrafo muito mais difícil e recozimento simulado.',
            'Ainda assim, a Cifra Bífida nunca deve ser usada para proteger dados modernos sensíveis. Computadores modernos podem quebrar mensagens Bífida de curto período com algoritmos de busca estatística, então trate-a como um cifrado educativo rico e uma ferramenta favorita para designers de quebra-cabeças e salas de fuga.',
          ],
        },
      ],
      faq: [
        { q: 'Por que o quadrado de Políbio mescla I e J?', a: 'Uma grade 5×5 tem 25 células enquanto o alfabeto inglês tem 26 letras. Mesclar I e J em uma única célula é a convenção clássica para que cada letra caiba limpinamente em um único quadrado.' },
        { q: 'O que significa Período na Cifra Bífida?', a: 'O Período é o tamanho do bloco: quantas letras são fracionadas juntas antes de as coordenadas serem recombinadas. Um período de 5 mistura letras em blocos de 5; Período 0 trata toda a mensagem como um único bloco.' },
        { q: 'O que significa Período = 0?', a: 'Definir Período como 0 aplica o fracionamento Bífida em toda a mensagem como um único bloco em vez de dividi-la em grupos menores.' },
        { q: 'Quem inventou a Cifra Bífida?', a: 'O criptógrafo francês Félix Delastelle inventou a Cifra Bífida por volta de 1901, junto com os relacionados cifrados Trífido e Quatro Quadrados.' },
        { q: 'Como a Cifra Bífida se compara ao Cifrado Trífido?', a: 'A Cifra Bífida usa uma grade 5×5 2D (2 coordenadas por letra), enquanto o Trífido estende a mesma ideia de fracionamento para um cubo 3×3×3 3D (3 coordenadas por letra).' },
        { q: 'Remetente e destinatário precisam da mesma palavra-chave e período?', a: 'Sim. A decifração requer exatamente o mesmo quadrado de Políbio 5×5 (palavra-chave), o mesmo Período e a mesma convenção I/J; caso contrário, a decifração produz texto ilegível.' },
        { q: 'A Cifra Bífida é a mesma que o cifrado do quadrado de Políbio?', a: 'Não. Políbio substitui cada letra por seu próprio par de coordenadas (o texto cifrado é duas vezes mais longo). A Cifra Bífida usa o mesmo quadrado, mas adiciona fracionamento: as linhas de linhas e colunas são concatenadas e reagrupadas em novos pares, de modo que o comprimento do texto cifrado coincide com o do texto claro.' },
        { q: 'A Cifra Bífida pode ser quebrada sem a palavra-chave?', a: 'Sem a palavra-chave, você deve buscar entre quadrados 5×5 possíveis, o que precisa de uma mensagem mais longa e uma busca muito mais pesada que uma varredura de período. Com a palavra-chave conhecida, a Cifra Bífida ainda pode ser quebrada por frequência e análise de dígrafo mais recozimento simulado.' },
        { q: 'A Cifra Bífida é segura o suficiente para dados modernos?', a: 'Não. A Cifra Bífida é um cifrado histórico e educativo. Computadores modernos podem quebrar mensagens Bífida de curto período com algoritmos de busca estatística; use-a para aprendizado e quebra-cabeças, não para dados sensíveis.' },
      ],
    },
    ko: {
      heading: '비피드 암호와 5×5 폴리비우스 사각형 분획화',
      paragraphs: [
        '약 1901년 프랑스 아마추어 암호학자 펠릭스 델라스텔에 의해 발명된 비피드 암호는 지금까지 설계된 가장 교묘한 연필-종이 암호 중 하나입니다. 5×5 폴리비우스 사각형을 통한 치환과 분획을 통한 전치라는 두 가지 고전적인 암호 원리를 결합하여 각 평문 문자의 정체성을 두 개의 다른 암호 문자 속에 분산시킵니다.',
        '무료 온라인 비피드 암호 인코더 및 디코더는 브라우저에서 완전히 실행되며, 사용자 정의 키워드, 조정 가능한 주기 길이, 사용자 정의 25자 폴리비우스 알파벳, 비문자 처리(제자리 유지 또는 무시)를 실험할 수 있으며 실시간 양방향 업데이트와 함께 작동합니다.',
      ],
      sections: [
        {
          heading: '비피드 암호화 단계별 작동 원리',
          paragraphs: [
            '비피드 암호는 선택한 주기와 길이가 같은 문자 블록을 네 가지 간단한 단계로 변환합니다:',
          ],
          bullets: [
            '단계 1 (그리드 설정): 25개의 문자를 포함하는 5×5 폴리비우스 사각형을 만듭니다(일반적으로 I와 J를 하나의 셀에 병합). 선택적 키워드는 중복 문자 없이 먼저 배치되고, 그 뒤에 알파벳의 나머지 사용되지 않은 문자들이 이어집니다.',
            '단계 2 (좌표 조회): 블록의 각 문자를 1부터 5까지의 (행, 열) 좌표로 대체합니다. 모든 행 좌표를 한 줄에 쓰고, 모든 열 좌표를 바로 아래에 씁니다.',
            '단계 3 (분획화 및 가로 읽기): 전체 행 줄과 전체 열 줄을 하나의 평평한 숫자 스트림으로 연결한 후, 해당 스트림을 연속된 쌍으로 나눕니다.',
            '단계 4 (역 조회): 동일한 5×5 폴리비우스 사각형을 사용하여 각 새로운 (행, 열) 숫자 쌍을 다시 문자로 변환합니다.',
          ],
        },
        {
          heading: '기본 5×5 폴리비우스 사각형 (I/J 병합)',
          paragraphs: [
            '키워드가 입력되지 않은 경우 아래의 표준 알파벳 그리드가 사용됩니다. "CRYPTO"와 같은 키워드를 입력하면 나머지 문자를 채우기 전에 C, R, Y, P, T, O가 사각형의 왼쪽 상단에 배치됩니다.',
          ],
          table: {
            headers: ['행 / 열', '1', '2', '3', '4', '5'],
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
          heading: '주기 길이 선택',
          paragraphs: [
            '주기는 행과 열을 재결합하기 전에 함께 분획되는 문자 수를 결정합니다. 주기 5는 메시지를 5자 블록으로 나누어 수작업을 관리 가능하게 만들고, 전송 중 한 문자가 잘못 입력된 경우 오류 전파를 제한합니다. 주기를 0으로 설정하면 전체 메시지를 하나의 단일 블록으로 처리하여 전체 텍스트에 걸쳐 확산을 극대화합니다. 송신자와 수신자는 정확한 복호화를 위해 정확히 동일한 주기와 키워드를 사용해야 한다는 점을 기억하세요.',
          ],
        },
        {
          heading: '분획화가 고전적 보안을 개선하는 이유',
          paragraphs: [
            '시저 및 아핀 암호와 같은 단순 치환 암호는 단일 문자 빈도를 보존합니다: 암호문에서 가장 흔한 문자는 거의 확실하게 E 또는 T를 나타냅니다. 비피드 암호는 각 문자를 두 개의 좌표로 분할하고 블록 내 완전히 다른 위치의 좌표와 짝을 이루기 때문에, 모든 암호문 문자는 서로 다른 두 평문 문자에 의존합니다. 이는 단일 문자 빈도 분포를 극적으로 평탄화하여 암호학자들이 훨씬 더 어려운 디그래프 분석과 시뮬레이티드 어닐링에 의존하도록 강제합니다.',
            '그럼에도 불구하고 비피드 암호를 민감한 현대 데이터 보호에 사용해서는 안 됩니다. 현대 컴퓨터는 통계 검색 알고리즘으로 짧은 주기 비피드 메시지를 해독할 수 있으므로, 이를 풍부한 교육용 암호이자 퍼즐 디자이너와 탈출실의 선호 도구로 간주하세요.',
          ],
        },
      ],
      faq: [
        { q: '왜 폴리비우스 사각형은 I와 J를 병합하나요?', a: '5×5 그리드는 25개의 셀을 가지지만 영어 알파벳은 26자입니다. I와 J를 하나의 셀로 병합하는 것이 모든 문자가 하나의 사각형에 깔끔하게 들어가도록 하는 고전적인 관례입니다.' },
        { q: '비피드 암호에서 주기란 무엇인가요?', a: '주기는 블록 크기입니다: 좌표가 재결합되기 전에 함께 분획되는 문자 수입니다. 주기 5는 5자 블록으로 문자를 혼합하며, 주기 0은 전체 메시지를 하나의 단일 블록으로 처리합니다.' },
        { q: '주기 = 0은 무엇을 의미하나요?', a: '주기를 0으로 설정하면 비피드 분획화를 작은 그룹으로 나누는 대신 전체 메시지에 단일 블록으로 적용합니다.' },
        { q: '비피드 암호를 발명한 사람은 누구인가요?', a: '프랑스 암호학자 펠릭스 델라스텔이 약 1901년에 비피드 암호를 발명했으며, 관련 트리파드 및 포스퀘어 암호도 설계했습니다.' },
        { q: '비피드 암호와 트리파드 암호는 어떻게 비교되나요?', a: '비피드 암호는 2D 5×5 그리드(문자당 2개 좌표)를 사용하는 반면, 트리파드는 동일한 분획화 아이디어를 3D 3×3×3 큐브(문자당 3개 좌표)로 확장합니다.' },
        { q: '송신자와 수신자는 동일한 키워드와 주기가 필요한가요?', a: '예. 복호화에는 정확히 동일한 5×5 폴리비우스 사각형(키워드), 동일한 주기, 동일한 I/J 규칙이 필요합니다. 그렇지 않으면 복호화는 읽을 수 없는 텍스트를 생성합니다.' },
        { q: '비피드 암호는 폴리비우스 사각형 암호와 동일한가요?', a: '아니요. 폴리비우스 사각형은 각 문자를 그 자체의 좌표 쌍으로 대체합니다(암호문 길이가 두 배). 비피드 암호는 동일한 사각형을 사용하지만 분획화를 추가합니다: 행 줄과 열 줄을 연결하고 새로운 쌍으로 재그룹화하므로 암호문 길이는 평문 길과 일치합니다.' },
        { q: '키워드 없이 비피드 암호를 해독할 수 있나요?', a: '키워드 없이는 가능한 5×5 사각형을 모두 검색해야 하며, 이는 주기 스윕보다 더 긴 메시지와 훨씬 더 무거운 검색이 필요합니다. 키워드가 알려져 있어도 비피드 암호는 빈도 및 디그래프 분석과 시뮬레이티드 어닐링으로 여전히 해독될 수 있습니다.' },
        { q: '비피드 암호는 현대 데이터에 안전한가요?', a: '아니요. 비피드 암호는 역사적, 교육용 암호입니다. 현대 컴퓨터는 통계 검색 알고리즘으로 짧은 주기 비피드 메시지를 해독할 수 있습니다. 학습과 퍼즐에 사용하되 민감한 데이터에는 사용하지 마세요.' },
      ],
    },
    it: {
      heading: 'Cifrario Bifido e Frazionamento su Quadrato di Polibio 5×5',
      paragraphs: [
        'Inventato intorno al 1901 dal crittografo dilettante francese Félix Delastelle, il cifrario Bifido è uno dei cifrari a matita e carta più ingegnosi mai progettati. Combina due principi crittografici classici — sostituzione tramite un quadrato di Polibio 5×5 e transposizione tramite frazionamento — per disperdere l\'identità di ogni lettera in chiaro su due diverse lettere cifrate.',
        'Il nostro codificatore e decodificatore di cifrario Bifido gratuito online funziona interamente nel tuo browser, permettendoti di sperimentare con parole chiave personalizzate, lunghezze di periodo regolabili, alfabeti di Polibio personalizzati di 25 caratteri e gestione dei non-lettere (mantieni sul posto o ignora) con aggiornamenti bidirezionali in tempo reale.',
      ],
      sections: [
        {
          heading: 'Come Funziona la Codifica Bifido Passo dopo Passo',
          paragraphs: [
            'Il cifrario Bifido trasforma un blocco di lettere (la cui lunghezza è uguale al Periodo scelto) in quattro semplici passaggi:',
          ],
          bullets: [
            'Passo 1 (Configurazione della griglia): Costruisci un quadrato di Polibio 5×5 contenente 25 lettere (tipicamente unendo I e J in una singola cella). Qualsiasi parola chiave opzionale viene posta per prima senza lettere duplicate, seguita dalle lettere rimanenti non utilizzate dell\'alfabeto.',
            'Passo 2 (Ricerca delle Coordinate): Sostituisci ogni lettera nel blocco con la sua coordinata (riga, colonna) da 1 a 5. Scrivi tutte le coordinate di riga su una riga e tutte le coordinate di colonna direttamente sotto.',
            'Passo 3 (Frazionamento e Lettura Orizzontale): Concatena l\'intera riga di righe seguita dall\'intera riga di colonne in un unico flusso di cifre piatto, quindi dividi tale flusso in coppie consecutive.',
            'Passo 4 (Ricerca Inversa): Converti ogni nuova coppia di cifre (riga, colonna) di nuovo in una lettera usando lo stesso quadrato di Polibio 5×5.',
          ],
        },
        {
          heading: 'Quadrato di Polibio 5×5 Predefinito (I/J Unite)',
          paragraphs: [
            'Quando non viene inserita alcuna parola chiave, viene utilizzata la griglia alfabetica standard sottostante. L\'inserimento di una parola chiave come "CRYPTO" posiziona C, R, Y, P, T, O in alto a sinistra del quadrato prima di riempire le lettere rimanenti.',
          ],
          table: {
            headers: ['Riga / Col', '1', '2', '3', '4', '5'],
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
          heading: 'Scelta della Lunghezza del Periodo',
          paragraphs: [
            'Il Periodo determina quante lettere vengono frazionate insieme prima di ricombinare righe e colonne. Un periodo di 5 divide il messaggio in gruppi di 5 lettere, rendendo il lavoro manuale gestibile e limitando la propagazione degli errori se una singola lettera viene digitata erroneamente durante la trasmissione. Impostare il Periodo a 0 elabora l\'intero messaggio come un singolo blocco, massimizzando la diffusione su tutto il testo. Ricorda che sia mittente che destinatario devono usare esattamente lo stesso Periodo e la stessa parola chiave per decodificare accuratamente.',
          ],
        },
        {
          heading: 'Perché il Frazionamento Migliora la Sicurezza Classica',
          paragraphs: [
            'I semplici cifrari di sostituzione come Cesare e Affine preservano le frequenze di una singola lettera: la lettera più comune nel testo cifrato rappresenta quasi certamente E o T. Poiché Bifido divide ogni lettera in due coordinate e le abbina con coordinate da posizioni completamente diverse nel blocco, ogni lettera cifrata dipende da due diversi caratteri in chiaro. Ciò appiattisce drasticamente le distribuzioni di frequenza di una singola lettera, costringendo i crittoanalisti a fare affidamento su un\'analisi di digrammi molto più difficile e sul ricotto simulato.',
            'Tuttavia, il cifrario Bifido non dovrebbe mai essere usato per proteggere dati moderni sensibili. I computer moderni possono rompere messaggi Bifido a breve periodo con algoritmi di ricerca statistica, quindi trattalo come un ricco cifrario educativo e uno strumento preferito per designer di enigmi e escape room.',
          ],
        },
      ],
      faq: [
        { q: 'Perché il quadrato di Polibio unisce I e J?', a: 'Una griglia 5×5 ha 25 celle mentre l\'alfabeto inglese ha 26 lettere. Unire I e J in una singola cella è la convenzione classica per far sì che ogni lettera entri pulitamente in un singolo quadrato.' },
        { q: 'Cosa significa Periodo in Bifido?', a: 'Il Periodo è la dimensione del blocco: quante lettere vengono frazionate insieme prima che le coordinate vengano ricombinate. Un periodo di 5 mescola le lettere in blocchi di 5; Periodo 0 tratta l\'intero messaggio come un singolo blocco.' },
        { q: 'Cosa significa Periodo = 0?', a: 'Impostare Periodo a 0 applica il frazionamento Bifido all\'intero messaggio come un singolo blocco invece di dividerlo in gruppi più piccoli.' },
        { q: 'Chi ha inventato il cifrario Bifido?', a: 'Il crittografo francese Félix Delastelle inventò il cifrario Bifido intorno al 1901, insieme ai correlati cifrari Trifid e Four-square.' },
        { q: 'Come si confronta Bifido con il cifrario Trifid?', a: 'Bifido usa una griglia 5×5 2D (2 coordinate per lettera), mentre Trifid estende la stessa idea di frazionamento a un cubo 3×3×3 3D (3 coordinate per lettera).' },
        { q: 'Mittente e destinatario devono usare la stessa parola chiave e periodo?', a: 'Sì. La decodifica richiede esattamente lo stesso quadrato di Polibio 5×5 (parola chiave), lo stesso Periodo e la stessa convenzione I/J; altrimenti la decodifica produce testo illeggibile.' },
        { q: 'Bifido è lo stesso del cifrario del quadrato di Polibio?', a: 'No. Polibio sostituisce ogni lettera con la propria coppia di coordinate (il testo cifrato è il doppio del lungo). Bifido usa lo stesso quadrato ma aggiunge frazionamento: le righe e le colonne vengono concatenate e raggruppate in nuove coppie, quindi la lunghezza del testo cifrato corrisponde a quella del testo in chiaro.' },
        { q: 'Si può rompere Bifido senza la parola chiave?', a: 'Senza la parola chiave devi cercare tra i possibili quadrati 5×5, il che richiede un messaggio più lungo e una ricerca molto più pesante di un sweep di periodo. Anche con la parola chiave nota, Bifido può ancora essere rotto da analisi di frequenza e di digrammi più ricotto simulato.' },
        { q: 'Il cifrario Bifido è abbastanza sicuro per i dati moderni?', a: 'No. Bifido è un cifrario storico ed educativo. I computer moderni possono rompere messaggi Bifido a breve periodo con algoritmi di ricerca statistica; usalo per l\'apprendimento e gli enigmi, non per dati sensibili.' },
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
        'Creado por Sir Francis Bacon en 1605, el cifrado de Bacon (también conocido como cifrado Baconiano o biliteral) es uno de los primeros códigos binarios documentados en la historia occidental. En lugar de mezclar letras directamente con otras letras, Bacon representó cada letra del alfabeto como una cadena única de 5 caracteres construida a partir de solo dos símbolos distintos —tradicionalmente A y B, o equivalentemente 0 y 1.',
        'Nuestro codificador y decodificador de cifrado de Bacon en línea gratuito se ejecuta al 100% localmente en tu navegador. Cambia sin problemas entre el alfabeto clásico de 24 letras (donde I=J y U=V) y el alfabeto moderno de 26 letras, alterna entre los símbolos A/B y 0/1, y retropropaga cualquier texto cifrado de 5 símbolos al texto plano instantáneamente.',
      ],
      sections: [
        {
          heading: 'Cómo Bacon logró la esteganografía en la impresión',
          paragraphs: [
            'El verdadero avance de Bacon no fue el alfabeto binario en sí, sino cómo lo escondió a la vista. En el siglo XVII, los impresores podían componer un mensaje de apariencia ordinaria usando dos tipos de letra ligeramente diferentes—uno que representa A (por ejemplo, tipo romano vertical) y el otro que representa B (por ejemplo, tipo itálica ligeramente inclinada). Un lector casual veía solo un párrafo inocente, mientras que un destinatario conocedor extraía la secuencia de tipo de letra de 5 bits y decodificaba un mensaje secreto completamente diferente escondido debajo.',
            'Esta técnica es el ejemplo clásico de esteganografía: ocultar la existencia misma de un mensaje en lugar de simplemente hacer que su contenido sea ilegible. Hoy en día, los creadores de acertijos esconden códigos de Bacon usando letras mayúsculas/minúsculas, dos caracteres de espacio en blanco Unicode, formato negrita/regular, o colores alternados.',
          ],
        },
        {
          heading: 'Variante moderna de 26 letras vs variante clásica de 24 letras',
          paragraphs: [
            'En el inglés isabelino, las letras I/J y U/V a menudo eran intercambiables, lo que producía un alfabeto de 24 letras (índices 0–23). Los acertijos modernos generalmente prefieren el alfabeto completo de 26 letras (índices 0–25) para que cada letra tenga su propio código de 5 bits distinto. Como 2⁵ = 32, ambas variantes caben cómodamente dentro de cinco bits binarios:',
          ],
          table: {
            headers: ['Letra', '26 letras (A/B)', '26 letras (0/1)', 'Letra', '26 letras (A/B)'],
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
          heading: 'Codificación, Descodificación y Limitaciones de Seguridad',
          paragraphs: [
            'Al decodificar, se ignoran los espacios entre grupos de 5 caracteres, por lo que "AAAAA AAAAB" y "AAAAAAAAAB" decodifican ambos limpiamente a "AB". Sin embargo, el cifrado de Bacon es una codificación fija sin una clave secreta. Cualquiera que reconozca el patrón de dos símbolos (o sospeche una codificación esteganográfica binaria) puede recuperar el texto plano inmediatamente usando la tabla de búsqueda estándar. Usa el cifrado de Bacon para geocaching, ARGs, lecciones de historia de la criptografía y acertijos creativos—nunca para proteger datos privados o confidenciales.',
          ],
        },
      ],
      faq: [
        { q: '¿Por qué el cifrado de Bacon usa 5 símbolos por letra?', a: 'Cinco bits binarios pueden representar 2⁵ = 32 valores distintos, que es la menor potencia de dos capaz de codificar un alfabeto de 24 o 26 letras.' },
        { q: '¿Cuál es la diferencia entre la variante de 24 letras y la de 26 letras?', a: 'La variante clásica de 1605 con 24 letras fusiona I con J y U con V. La variante moderna de 26 letras le da a cada letra del inglés su propio código de 5 bits único.' },
        { q: '¿Puedo usar 0 y 1 en lugar de A y B?', a: 'Sí. Activa el control de Símbolos en la configuración del bloque para cambiar entre salida A/B y 0/1 sin problemas.' },
        { q: '¿El cifrado de Bacon es lo mismo que el binario ASCII?', a: 'No. ASCII usa 7 u 8 bits por carácter con A comenzando en 65 (01000001). El cifrado de Bacon comienza en A = 00000 y usa solo 5 bits.' },
        { q: '¿Importan los espacios entre grupos de 5 símbolos al decodificar?', a: 'No. Los espacios entre grupos de 5 caracteres se ignoran, por lo que "AAAAA AAAAB" y "AAAAAAAAAB" decodifican ambos limpiamente a "AB".' },
        { q: '¿Es el cifrado de Bacon un verdadero cifrado de clave secreta?', a: 'No. Es una codificación fija sin una clave secreta. Cualquiera que reconozca el patrón de dos símbolos puede recuperar el texto plano inmediatamente usando la tabla de búsqueda estándar.' },
        { q: '¿Quién inventó el cifrado de Bacon?', a: 'Sir Francis Bacon lo creó en 1605 como una forma temprana de esteganografía, ocultando mensajes secretos dentro de texto impreso normal usando dos tipos de letra diferentes.' },
        { q: '¿Es el cifrado de Bacon lo suficientemente seguro para datos sensibles?', a: 'No. Úsalo para geocaching, ARGs, lecciones de historia de la criptografía y acertijos creativos—nunca para proteger datos privados o confidenciales.' },
      ],
    },
    ja: {
      heading: 'ベーコンの二文字暗号（5ビット・ステガノグラフィー）',
      paragraphs: [
        '1605年にフランシス・ベーコン卿によって考案されたベーコン暗号（ベーコン式暗号または二文字暗号とも呼ばれる）は、西洋史上最も初期の文書化された二進数エンコーディングの一つです。文字を直接他の文字に変換する代わりに、ベーコンはアルファベットのすべての文字を、伝統的にAとB、または0と1という、たった2種類の異なるシンボルからなるユニークな5文字の文字列として表現しました。',
        '無料のオンラインベーコン暗号エンコーダー＆デコーダーはブラウザ内で100%ローカルに実行されます。I=JおよびU=Vとなるクラシックな24文字アルファベットと、すべての文字に固有の5ビットコードを持つ現代的な26文字アルファベットの間をシームレスに切り替え、A/Bと0/1シンボルをトグルし、あらゆる5シンボルの暗号文を即座に平文に逆伝播させることができます。',
      ],
      sections: [
        {
          heading: 'ベーコンが印刷物でステガノグラフィーを実現した方法',
          paragraphs: [
            'ベーコンの真のブレークスルーは二進アルファベットそのものではなく、それを公然と隠した方法でした。17世紀、印刷業者は2種類のやや異なる書体（例えば、ストレートなローマン書体がAを、やや傾いたイタリック書体がBを表す）を使って、一見普通のカバーメッセージを組版できました。カジュアルな読者は無害な段落だけを見ていましたが、情報を知っている受信者は5ビットの書体配列を抽出して、下に隠されたまったく異なる秘密メッセージを解読しました。',
            'この手法はステガノグラフィーの古典的な教科書的な例です：メッセージの内容を単に読めなくするのではなく、メッセージの存在そのものを隠す手法です。今日では、パズル作成者は大文字/小文字、2種類のUnicode空白文字、太字/通常のフォーマット、または交互の色を使ってベーコン符号を隠しています。',
          ],
        },
        {
          heading: '26文字現代版と24文字クラシック版の比較',
          paragraphs: [
            'エリザベス朝英語では、I/JとU/Vがしばしば入れ替え可能であり、24文字のアルファベット（インデックス0–23）が生じていました。現代のパズルでは通常、すべての文字に異なる5ビットコードを持たせるため、完全な26文字のアルファベット（インデックス0–25）が好まれます。2⁵ = 32であるため、どちらのバージョンも5ビットの二進数ビットに収まります：',
          ],
          table: {
            headers: ['文字', '26文字 (A/B)', '26文字 (0/1)', '文字', '26文字 (A/B)'],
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
          heading: 'エンコード、デコード、セキュリティ制限',
          paragraphs: [
            'デコード時、5文字グループ間の空白は無視されるため、「AAAAA AAAAB」と「AAAAAAAAAB」はどちらも「AB」にきれいにデコードされます。しかし、ベーコン暗号は秘密鍵を持たない固定エンコーディングです。2つのシンボルのパターン（または二進ステガノグラフィックエンコーディングと疑うパターン）を認識する人は誰でも、標準のルックアップテーブルを使用して即座に平文を回復できます。ベーコン暗号はジオキャッシング、ARG、暗号史の授業、クリエイティブなパズルに使用し、プライベートまたは機密データの保護には決して使用しないでください。',
          ],
        },
      ],
      faq: [
        { q: 'なぜベーコン暗号は1文字あたり5つのシンボルを使用するのですか？', a: '5ビットの二進数は2⁵ = 32個の異なる値を表現でき、24文字または26文字のアルファベットをエンコードできる最小の2の累乗です。' },
        { q: '24文字版と26文字版の違いは何ですか？', a: '1605年の古典的な24文字版はIとJ、UとVを統合しています。現代的な26文字版は、すべての英語の文字に固有の5ビットコードを与えます。' },
        { q: 'AとBの代わりに0と1を使用できますか？', a: 'はい。レンガ設定のSymbols制御を切り替えて、A/Bと0/1の出力をシームレスに切り替えることができます。' },
        { q: 'ベーコン暗号はASCII二進数と同じですか？', a: 'いいえ。ASCIIは1文字あたり7ビットまたは8ビットを使用し、Aは65（01000001）から始まります。ベーコン暗号はA = 00000から始まり、5ビットのみを使用します。' },
        { q: 'デコード時に5シンボルグループ間の空白は重要ですか？', a: 'いいえ。5文字グループ間の空白は無視され、「AAAAA AAAAB」と「AAAAAAAAAB」はどちらも「AB」にきれいにデコードされます。' },
        { q: 'ベーコン暗号は真の秘密鍵暗号ですか？', a: 'いいえ。秘密鍵を持たない固定エンコーディングです。2つのシンボルのパターンを認識する人は誰でも、標準のルックアップテーブルを使用して即座に平文を回復できます。' },
        { q: '誰がベーコン暗号を発明しましたか？', a: 'フランシス・ベーコン卿が1605年に、異なる2種類の書体を使って通常の印刷テキストの中に秘密メッセージを隠すステガノグラフィーの初期形態として作成しました。' },
        { q: 'ベーコン暗号は機密データに十分安全ですか？', a: 'いいえ。ジオキャッシング、ARG、暗号史の授業、クリエイティブなパズルに使用し、プライベートまたは機密データの保護には決して使用しないでください。' },
      ],
    },
    zh: {
      heading: '培根双字母密码（5 位二进制隐写术）',
      paragraphs: [
        '培根双字母密码由弗朗西斯·培根爵士于 1605 年设计（又称培根密码或双字母密码），是西方历史上最早记录的二进制编码之一。它不直接将字母替换为其他字母，而是用仅由两种不同符号（传统上为 A 和 B，或等价的 0 和 1）构成的唯一 5 位字符串表示每个字母。',
        '我们的免费在线培根密码编码器和解码器 100% 在浏览器本地运行。可在经典 26 字母（I=J 和 U=V 合并）和现代 26 字母之间无缝切换，在 A/B 和 0/1 符号间切换，并可将任意 5 位符号密文瞬间逆向传播回明文。',
      ],
      sections: [
        {
          heading: '培根如何在印刷中实现隐写术',
          paragraphs: [
            '培根的真正突破不在于二进制字母本身，而在于他将其隐藏于显而易见之处的方式。17世纪，印刷工可以用两种略有不同的字体排版一段看似普通的掩盖信息——一种代表 A（例如直立罗马体），另一种代表 B（例如略微倾斜的斜体）。普通读者只看到一段无害的文字，而知情的接收者则提取出 5 位字体序列，解码出隐藏在下方的完全不同的秘密信息。',
            '这种技术是隐写术的经典教科书示例：隐藏消息本身的存在，而不仅仅是使内容不可读。如今，谜题创建者通过大写/小写字母、两个 Unicode 空白字符、粗体/常规格式或交替颜色来隐藏培根代码。',
          ],
        },
        {
          heading: '26 字母现代版与 24 字母经典版',
          paragraphs: [
            '伊丽莎白时代英语中，I/J 和 U/V 经常可互换，形成 24 字母表（索引 0–23）。现代谜题通常偏好完整的 26 字母表（索引 0–25），使每个字母都有其独特的 5 位二进制代码。因为 2⁵ = 32，两种变体都能舒适地放在五个二进制位内：',
          ],
          table: {
            headers: ['字母', '26 字母 (A/B)', '26 字母 (0/1)', '字母', '26 字母 (A/B)'],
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
          heading: '编码、解码与安全性限制',
          paragraphs: [
            '解码时，5 个字符组之间的空格被忽略，因此 "AAAAA AAAAB" 和 "AAAAAAAAAB" 都能整齐地解码为 "AB"。然而，培根密码是一种没有密钥的固定编码。任何识别出两符号模式（或怀疑是二进制隐写编码）的人都可以使用标准查找表立即恢复明文。请将培根密码用于地理定位寻宝、ARG、密码学历史课程和创意谜题——绝不要用于保护私人或机密数据。',
          ],
        },
      ],
      faq: [
        { q: '为什么培根密码每个字母使用 5 个符号？', a: '五个二进制位可以表示 2⁵ = 32 个不同的值，这是能够编码 24 字母或 26 字母表的最小 2 的幂。' },
        { q: '24 字母版和 26 字母版有什么区别？', a: '经典的 1605 年 24 字母版合并 I 与 J，以及 U 与 V。现代 26 字母版为每个英文字母分配其自身的唯一 5 位二进制代码。' },
        { q: '我可以用 0 和 1 替代 A 和 B 吗？', a: '可以。在积砖设置中切换符号控制，即可在 A/B 和 0/1 输出之间无缝切换。' },
        { q: '培根密码与 ASCII 二进制相同吗？', a: '不同。ASCII 每个字符使用 7 或 8 位，A 从 65（01000001）开始。培根密码从 A = 00000 开始，仅使用 5 位。' },
        { q: '解码时 5 符号组之间的空格重要吗？', a: '不重要。5 个字符组之间的空格被忽略，因此 "AAAAA AAAAB" 和 "AAAAAAAAAB" 都能整齐地解码为 "AB"。' },
        { q: '培根密码是真正的秘密密钥密码吗？', a: '不是。它是一种没有密钥的固定编码。任何识别出两符号模式的人都可以使用标准查找表立即恢复明文。' },
        { q: '谁发明了培根密码？', a: '弗朗西斯·培根爵士于 1605 年创造了它，作为一种早期的隐写术，使用两种不同字体将秘密消息隐藏在正常的印刷文本中。' },
        { q: '培根密码足以保护敏感数据吗？', a: '不安全。请将其用于地理定位寻宝、ARG、密码学历史课程和创意谜题——绝不要用于保护私人或机密数据。' },
      ],
    },
    fr: {
      heading: 'Chiffre Bilitère de Bacon (Stéganographie 5 bits)',
      paragraphs: [
        'Conçu par Sir Francis Bacon en 1605, le chiffre de Bacon (également appelé chiffre Baconien ou chiffre bilitère) est l\'un des premiers encodages binaires documentés de l\'histoire occidentale. Au lieu de brouiller directement les lettres en d\'autres lettres, Bacon représentait chaque lettre de l\'alphabet comme une chaîne unique de 5 caractères construite à partir de seulement deux symboles distincts — traditionnellement A et B, ou équivalentement 0 et 1.',
        'Notre encodeur et décodeur de chiffre de Bacon gratuit en ligne s\'exécute à 100 % localement dans votre navigateur. Basculez sans effort entre l\'alphabet classique de 24 lettres (où I=J et U=V) et l\'alphabet moderne de 26 lettres, alternez entre les symboles A/B et 0/1, et rétropropagez instantanément n\'importe quel texte chiffré de 5 symboles en clair.',
      ],
      sections: [
        {
          heading: 'Comment Bacon a réalisé la stéganographie à l\'imprimé',
          paragraphs: [
            'La véritable percée de Bacon n\'était pas l\'alphabet binaire lui-même, mais la façon dont il l\'a caché à la vue de tous. Au XVIIe siècle, les imprimeurs pouvaient composer un message de couverture d\'apparence ordinaire en utilisant deux polices légèrement différentes—l\'une représentant A (par exemple, le romain droit) et l\'autre représentant B (par exemple, l\'italique légèrement incliné). Un lecteur occasionnel ne voyait qu\'un paragraphe innocent, tandis qu\'un destinataire averti extrayait la séquence de police de 5 bits et décodait un message secret complètement différent caché en dessous.',
            'Cette technique est l\'exemple classique de stéganographie : cacher l\'existence même d\'un message plutôt que de simplement rendre son contenu illisible. Aujourd\'hui, les créateurs d\'énigmes cachent les codes Bacon en utilisant des majuscules/minuscules, deux caractères d\'espace Unicode, un formatage gras/régulier, ou des couleurs alternées.',
          ],
        },
        {
          heading: 'Variante moderne 26 lettres vs variante classique 24 lettres',
          paragraphs: [
            'En anglais élisabéthain, les lettres I/J et U/V étaient souvent interchangeables, produisant un alphabet de 24 lettres (indices 0–23). Les énigmes modernes préfèrent généralement l\'alphabet complet de 26 lettres (indices 0–25) afin que chaque lettre ait son propre code de 5 bits distinct. Comme 2⁵ = 32, les deux variantes tiennent confortablement dans cinq bits binaires :',
          ],
          table: {
            headers: ['Lettre', '26 lettres (A/B)', '26 lettres (0/1)', 'Lettre', '26 lettres (A/B)'],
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
          heading: 'Encodage, Décodage et Limitations de Sécurité',
          paragraphs: [
            'Lors du décodage, les espaces entre les groupes de 5 caractères sont ignorés, donc "AAAAA AAAAB" et "AAAAAAAAAB" décodent tous les deux proprement en "AB". Cependant, le chiffre de Bacon est un encodage fixe sans clé secrète. Quiconque reconnaît le motif de deux symboles (ou soupçonne un encodage stéganographique binaire) peut récupérer le texte en clair immédiatement à l\'aide de la table de correspondance standard. Utilisez le chiffre de Bacon pour le géocaching, les ARG, les leçons d\'histoire de la cryptographie et les énigmes créatives — jamais pour protéger des données privées ou confidentielles.',
          ],
        },
      ],
      faq: [
        { q: 'Pourquoi le chiffre de Bacon utilise-t-il 5 symboles par lettre ?', a: 'Cinq bits binaires peuvent représenter 2⁵ = 32 valeurs distinctes, qui est la plus petite puissance de deux capable d\'encoder un alphabet de 24 ou 26 lettres.' },
        { q: 'Quelle est la différence entre les variantes 24 lettres et 26 lettres ?', a: 'La variante classique de 24 lettres de 1605 fusionne I avec J et U avec V. La variante moderne de 26 lettres donne à chaque lettre anglaise son propre code de 5 bits unique.' },
        { q: 'Puis-je utiliser 0 et 1 au lieu de A et B ?', a: 'Oui. Basculez le contrôle Symboles dans les paramètres de la brique pour passer sans effort entre la sortie A/B et 0/1.' },
        { q: 'Le chiffre de Bacon est-il le même que le binaire ASCII ?', a: 'Non. ASCII utilise 7 ou 8 bits par caractère avec A commençant à 65 (01000001). Le chiffre de Bacon commence à A = 00000 et n\'utilise que 5 bits.' },
        { q: 'Les espaces entre les groupes de 5 symboles ont-ils de l\'importance lors du décodage ?', a: 'Non. Les espaces entre les groupes de 5 caractères sont ignorés, donc "AAAAA AAAAB" et "AAAAAAAAAB" décodent tous les deux proprement en "AB".' },
        { q: 'Le chiffre de Bacon est-il un véritable chiffre à clé secrète ?', a: 'Non. C\'est un encodage fixe sans clé secrète. Quiconque reconnaît le motif de deux symboles peut récupérer le texte en clair immédiatement à l\'aide de la table de correspondance standard.' },
        { q: 'Qui a inventé le chiffre de Bacon ?', a: 'Sir Francis Bacon l\'a créé en 1605 comme une forme précoce de stéganographie, cachant des messages secrets dans du texte imprimé normal en utilisant deux polices différentes.' },
        { q: 'Le chiffre de Bacon est-il assez sécurisé pour des données sensibles ?', a: 'Non. Utilisez-le pour le géocaching, les ARG, les leçons d\'histoire de la cryptographie et les énigmes créatives — jamais pour protéger des données privées ou confidentielles.' },
      ],
    },
    de: {
      heading: 'Bacons Biliteral-Chiffre (5-Bit-Steganographie)',
      paragraphs: [
        '1605 von Sir Francis Bacon entwickelt, ist Bacons Chiffre (auch als Bacon-Chiffre oder Biliteral-Chiffre bekannt) eine der frühesten dokumentierten Binärcodierungen in der westlichen Geschichte. Anstatt Buchstaben direkt in andere Buchstaben zu verschlüsseln, stellte Bacon jeden Buchstaben des Alphabets als eine einzigartige 5-stellige Zeichenfolge dar, die aus nur zwei verschiedenen Symbolen besteht – traditionell A und B, oder äquivalent 0 und 1.',
        'Unser kostenloser Online-Bacon-Chiffre-Encoder und -Decoder läuft zu 100 % lokal in Ihrem Browser. Wechseln Sie nahtlos zwischen dem klassischen 26-Buchstaben-Alphabet (wobei I=J und U=V) und dem modernen 26-Buchstaben-Alphabet, schalten Sie zwischen A/B- und 0/1-Symbolen um und propagieren Sie jeden beliebigen 5-Symbol-Geheimtext sofort rückwärts in Klartext.',
      ],
      sections: [
        {
          heading: 'Wie Bacon Steganographie im Druck erreichte',
          paragraphs: [
            'Bacons eigentlicher Durchbruch war nicht das Binäralphabet selbst, sondern die Art und Weise, wie er es offen sichtbar versteckte. Im 17. Jahrhundert konnten Drucker eine scheinbar gewöhnliche Botschaft mit zwei leicht unterschiedlichen Schriftarten setzen – eine repräsentierte A (zum Beispiel aufrechte römische Schrift) und die andere B (zum Beispiel leicht geneigte Kursivschrift). Ein Gelegenheitsleser sah nur einen harmlosen Absatz, während ein informierter Empfänger die 5-Bit-Schriftartsequenz extrahierte und eine völlig andere, darunter versteckte geheime Botschaft decodierte.',
            'Diese Technik ist das klassische Lehrbuchbeispiel für Steganographie: das Verbergen der bloßen Existenz einer Botschaft anstatt nur deren Inhalt unlesbar zu machen. Heute verstecken Rätselersteller Bacon-Codes mit Groß-/Kleinschreibung, zwei Unicode-Leerzeichen, Fett-/Normalformatierung oder wechselnden Farben.',
          ],
        },
        {
          heading: 'Modernes 26-Buchstaben vs. klassisches 24-Buchstaben-Alphabet',
          paragraphs: [
            'Im Elizabethanischen Englisch waren die Buchstaben I/J und U/V oft austauschbar, was zu einem 26-Buchstaben-Alphabet (Indizes 0–23) führte. Moderne Rätsel bevorzugen normalerweise das volle 26-Buchstaben-Alphabet (Indizes 0–25), damit jeder Buchstabe einen eindeutigen 5-Bit-Code erhält. Da 2⁵ = 32, passen beide Varianten bequem in fünf Binärbits:',
          ],
          table: {
            headers: ['Buchstabe', '26 Buchstaben (A/B)', '26 Buchstaben (0/1)', 'Buchstabe', '26 Buchstaben (A/B)'],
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
          heading: 'Verschlüsselung, Entschlüsselung und Sicherheitsbeschränkungen',
          paragraphs: [
            'Beim Entschlüsseln werden Leerzeichen zwischen 5-Zeichen-Gruppen ignoriert, sodass „AAAAA AAAAB“ und „AAAAAAAAAB“ beide sauber zu „AB“ entschlüsselt werden. Bacons Chiffre ist jedoch eine feste Codierung ohne geheimen Schlüssel. Jeder, der das Zwei-Symbol-Muster erkennt (oder eine binäre Steganografie-Codierung vermutet), kann den Klartext sofort mit der standardmäßigen Nachschlagetabelle wiederherstellen. Verwenden Sie Bacons Chiffre für Geocaching, ARGs, Kryptographiegeschichtsstunden und kreative Rätsel – niemals zum Schutz privater oder vertraulicher Daten.',
          ],
        },
      ],
      faq: [
        { q: 'Warum verwendet Bacons Chiffre 5 Symbole pro Buchstabe?', a: 'Fünf Binärbits können 2⁵ = 32 unterschiedliche Werte darstellen, die kleinste Zweierpotenz, die ein 26- oder 24-Buchstaben-Alphabet codieren kann.' },
        { q: 'Was ist der Unterschied zwischen der 24- und der 26-Buchstaben-Variante?', a: 'Die klassische 26-Buchstaben-Variante von 1605 führt I mit J und U mit V zusammen. Die moderne 26-Buchstaben-Variante gibt jedem englischen Buchstaben seinen eigenen eindeutigen 5-Bit-Code.' },
        { q: 'Kann ich 0 und 1 anstelle von A und B verwenden?', a: 'Ja. Schalten Sie über die Symbol-Steuerung in den Backstein-Einstellungen nahtlos zwischen A/B- und 0/1-Ausgabe um.' },
        { q: 'Ist Bacons Chiffre dasselbe wie ASCII-Binär?', a: 'Nein. ASCII verwendet 7 oder 8 Bits pro Zeichen, wobei A bei 65 (01000001) beginnt. Bacons Chiffre beginnt bei A = 00000 und verwendet nur 5 Bits.' },
        { q: 'Spielen Leerzeichen zwischen 5-Symbol-Gruppen beim Entschlüsseln eine Rolle?', a: 'Nein. Leerzeichen zwischen 5-Zeichen-Gruppen werden ignoriert, sodass „AAAAA AAAAB“ und „AAAAAAAAAB“ beide sauber zu „AB“ entschlüsselt werden.' },
        { q: 'Ist Bacons Chiffre ein echter Schlüsselchiffre?', a: 'Nein. Es ist eine feste Codierung ohne geheimen Schlüssel. Jeder, das Zwei-Symbol-Muster erkennt, kann den Klartext sofort mit der standardmäßigen Nachschlagetabelle wiederherstellen.' },
        { q: 'Wer hat Bacons Chiffre erfunden?', a: 'Sir Francis Bacon entwickelte es 1605 als frühe Form der Steganographie, indem er geheime Botschaften in normalen Drucktext mit zwei verschiedenen Schriftarten versteckte.' },
        { q: 'Ist Bacons Chiffre sicher genug für sensible Daten?', a: 'Nein. Verwenden Sie es für Geocaching, ARGs, Kryptographiegeschichtsstunden und kreative Rätsel – niemals zum Schutz privater oder vertraulicher Daten.' },
      ],
    },
    pt: {
      heading: 'Cifra Biliteral de Bacon (Esteganografia de 5 bits)',
      paragraphs: [
        'Criada por Sir Francis Bacon em 1605, a Cifra de Bacon (também conhecida como Cifra Baconiana ou Biliteral) é uma das primeiras codificações binárias documentadas da história ocidental. Em vez de embaralhar letras diretamente em outras letras, Bacon representou cada letra do alfabeto como uma string única de 5 caracteres construída a partir de apenas dois símbolos distintos — tradicionalmente A e B, ou equivalentemente 0 e 1.',
        'Nosso codificador e decodificador de Cifra de Bacon online gratuito é executado 100% localmente no seu navegador. Alterne perfeitamente entre o alfabeto clássico de 24 letras (onde I=J e U=V) e o alfabeto moderno de 26 letras, alterne entre símbolos A/B e 0/1, e retropropague qualquer texto cifrado de 5 símbolos de volta ao texto claro instantaneamente.',
      ],
      sections: [
        {
          heading: 'Como Bacon conseguiu esteganografia em impressão',
          paragraphs: [
            'O verdadeiro avanço de Bacon não foi o alfabeto binário em si, mas como ele o escondeu à vista de todos. No século XVII, impressores podiam compor uma mensagem de capa de aparência comum usando duas fontes ligeiramente diferentes—uma representando A (por exemplo, tipo romano vertical) e a outra representando B (por exemplo, itálico ligeiramente inclinado). Um leitor casual via apenas um parágrafo inocente, enquanto um destinatário conhecedor extraía a sequência de fonte de 5 bits e decodificava uma mensagem secreta completamente diferente escondida embaixo.',
            'Esta técnica é o exemplo clássico de esteganografia: ocultar a existência mesma de uma mensagem em vez de simplesmente tornar seu conteúdo ilegível. Hoje, criadores de quebra-cabeças escondem códigos de Bacon usando letras maiúsculas/minúsculas, dois caracteres de espaço em branco Unicode, formatação negrito/regular ou cores alternadas.',
          ],
        },
        {
          heading: 'Variante moderna de 26 letras vs variante clássica de 24 letras',
          paragraphs: [
            'No inglês elisabetano, as letras I/J e U/V eram frequentemente intercambiáveis, resultando em um alfabeto de 24 letras (índices 0–23). Quebra-cabeças modernos geralmente preferem o alfabeto completo de 26 letras (índices 0–25) para que cada letra tenha seu próprio código de 5 bits distinto. Como 2⁵ = 32, ambas as variantes cabem confortavelmente dentro de cinco bits binários:',
          ],
          table: {
            headers: ['Letra', '26 letras (A/B)', '26 letras (0/1)', 'Letra', '26 letras (A/B)'],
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
          heading: 'Codificação, Decodificação e Limitações de Segurança',
          paragraphs: [
            'Ao decodificar, espaços entre grupos de 5 caracteres são ignorados, então "AAAAA AAAAB" e "AAAAAAAAAB" decodificam ambos limpinamente para "AB". No entanto, a Cifra de Bacon é uma codificação fixa sem uma chave secreta. Qualquer pessoa que reconheça o padrão de dois símbolos (ou suspeite de uma codificação esteganográfica binária) pode recuperar o texto claro imediatamente usando a tabela de busca padrão. Use a Cifra de Bacon para geocaching, ARGs, lições de história da criptografia e quebra-cabeças criativos—nunca para proteger dados privados ou confidenciais.',
          ],
        },
      ],
      faq: [
        { q: 'Por que a Cifra de Bacon usa 5 símbolos por letra?', a: 'Cinco bits binários podem representar 2⁵ = 32 valores distintos, que é a menor potência de dois capaz de codificar um alfabeto de 24 ou 26 letras.' },
        { q: 'Qual é a diferença entre as variantes de 24 e 26 letras?', a: 'A variante clássica de 24 letras de 1605 mescla I com J e U com V. A variante moderna de 26 letras dá a cada letra do inglês seu próprio código de 5 bits único.' },
        { q: 'Posso usar 0 e 1 em vez de A e B?', a: 'Sim. Ative o controle de Símbolos nas configurações do bloco para alternar entre saída A/B e 0/1 sem problemas.' },
        { q: 'A Cifra de Bacon é a mesma que o binário ASCII?', a: 'Não. O ASCII usa 7 ou 8 bits por caractere com A começando em 65 (01000001). A Cifra de Bacon começa em A = 00000 e usa apenas 5 bits.' },
        { q: 'Espaços entre grupos de 5 símbolos importam ao decodificar?', a: 'Não. Espaços entre grupos de 5 caracteres são ignorados, então "AAAAA AAAAB" e "AAAAAAAAAB" decodificam ambos limpinamente para "AB".' },
        { q: 'A Cifra de Bacon é um verdadeiro cifra de chave secreta?', a: 'Não. É uma codificação fixa sem uma chave secreta. Qualquer pessoa que reconheça o padrão de dois símbolos pode recuperar o texto claro imediatamente usando a tabela de busca padrão.' },
        { q: 'Quem inventou a Cifra de Bacon?', a: 'Sir Francis Bacon a criou em 1605 como uma forma inicial de esteganografia, ocultando mensagens secretas em texto impresso normal usando duas fontes tipográficas diferentes.' },
        { q: 'A Cifra de Bacon é segura o suficiente para dados sensíveis?', a: 'Não. Use-a para geocaching, ARGs, lições de história da criptografia e quebra-cabeças criativos—nunca para proteger dados privados ou confidenciais.' },
      ],
    },
    ko: {
      heading: '베이컨의 이진 문자 암호 (5비트 스테가노그래피)',
      paragraphs: [
        '1605년 프랜시스 베이컨 경에 의해 고안된 베이컨 암호(베이컨식 암호 또는 이진 문자 암호라고도 함)는 서양 역사상 가장 초기에 문서화된 이진 인코딩 중 하나입니다. 문자를 직접 다른 문자로 뒤섞는 대신, 베이컨은 알파벳의 모든 문자를 전통적으로 A와 B, 또는 0과 1로 대표되는 오직 두 가지 서로 다른 기호로 이루어진 고유한 5자리 문자열로 표현했습니다.',
        '무료 온라인 베이컨 암호 인코더 및 디코더는 브라우저에서 100% 로컬로 실행됩니다. 고전적인 24자 알파벳(I=J 및 U=V)과 현대적인 26자 알파벳 사이를 원활하게 전환하고, A/B와 0/1 기호를 전환하며, 모든 5기호 암호문을 즉시 평문으로 역전파할 수 있습니다.',
      ],
      sections: [
        {
          heading: '베이컨이 인쇄물에서 스테가노그래피를 구현한 방법',
          paragraphs: [
            '베이컨의 진정한 혁신은 이진 알파벳 그 자체가 아니라, 이를 당당히 눈에 보이게 숨긴 방법에 있었습니다. 17세기 인쇄업자들은 두 가지 약간 다른 글꼴(예: 직립 로만 서체가 A를, 약간 기울어진 이탤릭 서체가 B를 나타냄)을 사용하여 외관상 평범한 덮개 메시지를 인쇄할 수 있었습니다. 일반적인 독자는 무해한 단락만 보았지만, 정보를 아는 수신자는 5비트 글꼴 시퀀스를 추출하여 그 아래에 숨겨진 완전히 다른 비밀 메시지를 해독했습니다.',
            '이 기법은 스테가노그래피의 고전적인 교과서 예시입니다: 메시지의 내용을 단순히 읽을 수 없게 만드는 것이 아니라 메시지의 존재 자체를 숨기는 기술입니다. 오늘날 퍼즐 제작자는 대소문자, 두 개의 유니코드 공백 문자, 굵은/일반 서식, 또는 교대 색상을 사용하여 베이컨 코드를 숨깁니다.',
          ],
        },
        {
          heading: '현대적인 26자 변형과 고전적인 24자 변형',
          paragraphs: [
            '엘리자베스 영어에서 I/J와 U/V는 종종 상호 교환 가능하여 24자 알파벳(인덱스 0–23)을 만들어냈습니다. 현대 퍼즐은 일반적으로 모든 문자에 고유한 5비트 코드를 할당하기 위해 전체 26자 알파벳(인덱스 0–25)을 선호합니다. 2⁵ = 32이므로 두 변형 모두 다섯 개의 이진 비트에 편안하게 들어맞습니다:',
          ],
          table: {
            headers: ['문자', '26자 (A/B)', '26자 (0/1)', '문자', '26자 (A/B)'],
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
          heading: '인코딩, 디코딩 및 보안 제한 사항',
          paragraphs: [
            '디코딩 시 5자리 문자 그룹 사이의 공백은 무시되므로 "AAAAA AAAAB"와 "AAAAAAAAAB"는 모두 "AB"로 깨끗하게 디코딩됩니다. 그러나 베이컨 암호는 비밀 키가 없는 고정 인코딩입니다. 두 기호 패턴을 인식하는 사람(또는 이진 스테가노그래픽 인코딩이라고 의심하는 사람)은 표준 조회 테이블을 사용하여 즉시 평문을 복구할 수 있습니다. 베이컨 암호는 지오캐싱, ARG, 암호 역사 수업, 창의적인 퍼즐에 사용하고, 개인 또는 기밀 데이터를 보호하는 데는 절대 사용하지 마십시오.',
          ],
        },
      ],
      faq: [
        { q: '왜 베이컨 암호는 문자에 5개의 기호를 사용하나요?', a: '5개의 이진 비트는 2⁵ = 32개의 서로 다른 값을 나타낼 수 있으며, 24자 또는 26자 알파벳을 인코딩할 수 있는 최소의 2의 거듭제곱입니다.' },
        { q: '24자 변형과 26자 변형의 차이점은 무엇인가요?', a: '고전적인 1605년 24자 변형은 I와 J, U와 V를 병합합니다. 현대적인 26자 변형은 모든 영어 문자에 고유한 5비트 코드를 할당합니다.' },
        { q: 'A와 B 대신 0과 1을 사용할 수 있나요?', a: '네. 벽돌 설정의 기호 제어를 전환하여 A/B와 0/1 출력을 원활하게 전환할 수 있습니다.' },
        { q: '베이컨 암호는 ASCII 이진과 같은가요?', a: '아니요. ASCII는 문자에 7비트 또는 8비트를 사용하며 A는 65(01000001)에서 시작합니다. 베이컨 암호는 A = 00000에서 시작하며 5비트만 사용합니다.' },
        { q: '디코딩 시 5기호 그룹 사이의 공백이 중요한가요?', a: '아니요. 5자리 문자 그룹 사이의 공백은 무시되므로 "AAAAA AAAAB"와 "AAAAAAAAAB"는 모두 "AB"로 깨끗하게 디코딩됩니다.' },
        { q: '베이컨 암호는 진정한 비밀 키 암호인가요?', a: '아니요. 비밀 키가 없는 고정 인코딩입니다. 두 기호 패턴을 인식하는 사람은 누구나 표준 조회 테이블을 사용하여 즉시 평문을 복구할 수 있습니다.' },
        { q: '누가 베이컨 암호를 발명했나요?', a: '프랜시스 베이컨 경이 1605년에 두 가지 다른 글꼴을 사용하여 일반적인 인쇄 텍스트 안에 비밀 메시지를 숨기는 초기 형태의 스테가노그래피로 만들었습니다.' },
        { q: '베이컨 암호는 민감한 데이터에 안전한가요?', a: '아니요. 지오캐싱, ARG, 암호 역사 수업, 창의적인 퍼즐에 사용하고, 개인 또는 기밀 데이터를 보호하는 데는 절대 사용하지 마십시오.' },
      ],
    },
    it: {
      heading: 'Cifrario Biliterale di Bacone (Steganografia a 5 bit)',
      paragraphs: [
        'Ideato da Sir Francis Bacon nel 1605, il cifrario di Bacon (noto anche come cifrario Baconiano o biliterale) è una delle prime codifiche binarie documentate della storia occidentale. Invece di mescolare direttamente le lettere in altre lettere, Bacon rappresentò ogni lettera dell\'alfabeto come una stringa unica di 5 caratteri costruita a partire da solo due simboli distinti—tradizionalmente A e B, o equivalentemente 0 e 1.',
        'Il nostro codificatore e decodificatore di cifrario di Bacon gratuito online funziona al 100% localmente nel tuo browser. Passa senza soluzione di continuità tra l\'alfabeto classico di 24 lettere (dove I=J e U=V) e l\'alfabeto moderno di 26 lettere, alterna tra i simboli A/B e 0/1, e retropropaga istantaneamente qualsiasi testo cifrato di 5 simboli in testo in chiaro.',
      ],
      sections: [
        {
          heading: 'Come Bacon realizzò la steganografia nella stampa',
          paragraphs: [
            'Il vero progresso di Bacon non fu l\'alfabeto binario stesso, ma come lo nascose in piena vista. Nel XVII secolo, i tipografi potevano impostare un messaggio di copertura dall\'aspetto ordinario usando due font leggermente diverse—una che rappresentava A (per esempio, carattere romano dritto) e l\'altra che rappresentava B (per esempio, carattere corsivo leggermente inclinato). Un lettore occasionale vedeva solo un paragrafo innocente, mentre un destinatario esperto estraeva la sequenza di carattere di 5 bit e decodificava un messaggio segreto completamente diverso nascosto sotto.',
            'Questa tecnica è l\'esempio classico di steganografia: nascondere l\'esistenza stessa di un messaggio invece di semplicemente rendere illeggibile il suo contenuto. Oggi, i creatori di enigmi nascondono codici Bacon usando lettere maiuscole/minuscole, due caratteri di spazio Unicode, formattazione grassetto/regolare, o colori alternati.',
          ],
        },
        {
          heading: 'Variante moderna di 26 lettere vs variante classica di 24 lettere',
          paragraphs: [
            'Nell\'inglese elisabettiano, le lettere I/J e U/V erano spesso intercambiabili, producendo un alfabeto di 24 lettere (indici 0–23). Gli enigmi moderni preferiscono generalmente l\'alfabeto completo di 26 lettere (indici 0–25) così che ogni lettera abbia il proprio codice di 5 bit distinto. Poiché 2⁵ = 32, entrambe le varianti si adattano comodamente dentro cinque bit binari:',
          ],
          table: {
            headers: ['Lettera', '26 lettere (A/B)', '26 lettere (0/1)', 'Lettera', '26 lettere (A/B)'],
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
          heading: 'Codifica, Decodifica e Limitazioni di Sicurezza',
          paragraphs: [
            'Durante la decodifica, gli spazi tra gruppi di 5 caratteri vengono ignorati, quindi "AAAAA AAAAB" e "AAAAAAAAAB" decodificano entrambi pulitamente in "AB". Tuttavia, il cifrario di Bacon è una codifica fissa senza una chiave segreta. Chiunque riconosca lo schema di due simboli (o sospetti una codifica steganografica binaria) può recuperare il testo in chiaro immediatamente usando la tabella di ricerca standard. Usa il cifrario di Bacon per geocaching, ARG, lezioni di storia della crittografia e enigmi creativi—mai per proteggere dati privati o riservati.',
          ],
        },
      ],
      faq: [
        { q: 'Perché il cifrario di Bacon usa 5 simboli per lettera?', a: 'Cinque bit binari possono rappresentare 2⁵ = 32 valori distinti, che è la più piccola potenza di due capace di codificare un alfabeto di 24 o 26 lettere.' },
        { q: 'Qual è la differenza tra le varianti di 24 e 26 lettere?', a: 'La variante classica di 24 lettere del 1605 unisce I con J e U con V. La variante moderna di 26 lettere dà a ogni lettera inglese il proprio codice di 5 bit unico.' },
        { q: 'Posso usare 0 e 1 invece di A e B?', a: 'Sì. Attiva il controllo di Simboli nelle impostazioni del mattone per passare senza soluzione di continuità tra output A/B e 0/1.' },
        { q: 'Il cifrario di Bacon è lo stesso del binario ASCII?', a: 'No. ASCII usa 7 o 8 bit per carattere con A che inizia a 65 (01000001). Il cifrario di Bacon inizia a A = 00000 e usa solo 5 bit.' },
        { q: 'Gli spazi tra gruppi di 5 simboli sono importanti durante la decodifica?', a: 'No. Gli spazi tra gruppi di 5 caratteri vengono ignorati, quindi "AAAAA AAAAB" e "AAAAAAAAAB" decodificano entrambi pulitamente in "AB".' },
        { q: 'Il cifrario di Bacon è un vero cifrario a chiave segreta?', a: 'No. È una codifica fissa senza una chiave segreta. Chiunque riconosca lo schema di due simboli può recuperare il testo in chiaro immediatamente usando la tabella di ricerca standard.' },
        { q: 'Chi ha inventato il cifrario di Bacon?', a: 'Sir Francis Bacon lo creò nel 1605 come una forma antica di steganografia, nascondendo messaggi segreti dentro testo stampato normale usando due tipi di carattere diversi.' },
        { q: 'Il cifrario di Bacon è abbastanza sicuro per dati sensibili?', a: 'No. Usalo per geocaching, ARG, lezioni di storia della crittografia e enigmi creativi—mai per proteggere dati privati o riservati.' },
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
      heading: 'Cifrado de Flujo RC4 — KSA, PRGA y RC4-dropN & Guía de Seguridad',
      paragraphs: [
        'RC4 (Rivest Cipher 4, también conocido como ARC4 o ARCFOUR) es uno de los cifrados de flujo simétrico más estudiados en la historia de la computación moderna. Diseñado por Ron Rivest en 1987 para RSA Security, RC4 destacó por su notable simplicidad y velocidad: todo su algoritmo central puede expresarse en aproximadamente una docena de líneas de código utilizando solo intercambios de bytes, sumas módulo 256 y XOR bit a bit.',
        'Nuestro codificador y decodificador de RC4 basado en el navegador te permite experimentar de forma segura con RC4 completamente del lado del cliente. Proporciona claves en formato Texto, Hex o Base64, configura el descarte opcional RC4-dropN del flujo de claves e inspecciona bytes del texto cifrado como Hex, Base64, Binario o Decimal.',
      ],
      sections: [
        {
          heading: 'Cómo funciona RC4: KSA y PRGA',
          paragraphs: [
            'A diferencia de los cifrados por bloques como AES que procesan datos en bloques fijos de 128 bits, RC4 genera un flujo continuo de bytes pseudoaleatorios (el flujo de claves) y aplica XOR de cada byte del flujo de claves con un byte de texto plano. Como el XOR es su propia inversa, descifrar simplemente regenera el mismo flujo de claves a partir de la misma clave y aplica XOR con el texto cifrado. El algoritmo se ejecuta en dos fases:',
          ],
          bullets: [
            'Fase 1 — Algoritmo de Programación de Claves (KSA): Inicializa un array de permutación de 256 bytes S = [0, 1, ..., 255]. Luego itera 256 veces, mezclando bytes de la clave secreta (de 1 a 256 bytes de longitud) en la permutación mediante suma modular e intercambios.',
            'Fase 2 — Algoritmo de Generación Pseudoaleatoria (PRGA): Mantiene dos punteros de índice i y j. Para cada byte de salida, incrementa i, añade S[i] a j módulo 256, intercambia S[i] y S[j], y emite S[(S[i] + S[j]) mod 256] como el siguiente byte del flujo de claves.',
          ],
        },
        {
          heading: '¿Qué es RC4-dropN?',
          paragraphs: [
            'Los criptoanalistas descubrieron que los primeros bytes generados por el PRGA de RC4 presentan sesgos estadísticos medibles—no son uniformemente aleatorios y filtran información sobre la clave secreta. Para mitigar los sesgos iniciales más evidentes, los ingenieros introdujeron RC4-dropN (comúnmente RC4-drop256, RC4-drop768 o RC4-drop3072), que simplemente ejecuta el PRGA durante N bytes y los descarta antes de aplicar XOR al primer byte de texto plano real. Puedes ajustar el parámetro Descartar N bytes en nuestra herramienta para ver cómo descartar los bytes iniciales del flujo de claves cambia el texto cifrado.',
          ],
        },
        {
          heading: 'Vectores de Prueba Históricos',
          paragraphs: [
            'Verifica las salidas estándar de RC4 directamente dentro del canal interactivo de arriba (formato de salida establecido en Hex, Descartar N = 0):',
          ],
          table: {
            headers: ['Clave (Texto)', 'Texto plano (Texto)', 'Texto cifrado (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'Por qué RC4 Está Obsoleto en Criptografía Moderna',
          paragraphs: [
            'Aunque RC4 protegió redes Wi-Fi WEP, conexiones SSL/TLS tempranas, ofuscación de BitTorrent y documentos PDF heredados, décadas de criptoanálisis expusieron graves fallas estructurales. Ataques de clave relacionada (especialmente Fluhrer–Mantin–Shamir, que rompió famosamente WEP en minutos), sesgos de un byte y dos bytes en el flujo de claves, y la falta de autenticación integrada llevaron al IETF a prohibir RC4 en TLS (RFC 7465).',
            'Nunca uses RC4 para seguridad en el mundo real. Para aplicaciones modernas que requieren cifrado simétrico autenticado, usa AES-GCM o ChaCha20-Poly1305. Nuestra herramienta RC4 existe estrictamente para el aprendizaje, la verificación de vectores de prueba heredados y la comprensión de los fundamentos de los cifrados de flujo.',
          ],
        },
      ],
      faq: [
        { q: '¿Por qué las salidas de RC4 suelen aparecer en Hex o Base64?', a: 'Porque aplicar XOR al texto plano con bytes del flujo de claves pseudoaleatorios frecuentemente produce caracteres de control no imprimibles o secuencias UTF-8 inválidas. Hex y Base64 muestran cada byte crudo de forma segura.' },
        { q: '¿Qué ocurre si reutilizo una clave RC4 para dos mensajes?', a: 'Reutilizar la misma clave genera el mismo flujo de claves. Aplicar XOR a ambos textos cifrados cancela el flujo de claves y revela el XOR de los dos textos planos—un catastrófico fallo de "two-time pad".' },
        { q: '¿Por qué RC4 está prohibido en TLS moderno?', a: 'Múltiples sesgos estadísticos en el flujo de claves permiten a los atacantes recuperar secretos repetidos (como cookies HTTP) a través de muchas conexiones. RFC 7465 prohíbe formalmente RC4 en TLS.' },
        { q: '¿RC4 es simétrico?', a: 'Sí. El cifrado y el descifrado realizan exactamente la misma operación XOR con la misma clave y la misma configuración de RC4-dropN.' },
        { q: '¿Qué longitudes de clave soporta RC4?', a: 'RC4 acepta claves de longitud variable de 1 a 256 bytes (aproximadamente de 8 a 2048 bits); las claves típicas del mundo real oscilan entre 40 y 128 bits (5–16 bytes). Nuestra herramienta acepta claves en formato Texto, Hex o Base64.' },
        { q: '¿Qué es RC4-dropN, y qué valor debería usar?', a: 'RC4-dropN descarta los primeros N bytes del flujo de claves antes de aplicar XOR al texto plano, mitigando los sesgos de bytes iniciales. Los valores comunes son 256, 768 o 3072 bytes. Ningún valor de descarte hace que RC4 sea seguro para la seguridad en el mundo real.' },
        { q: '¿Se puede usar RC4 para cifrado de archivos?', a: 'No. RC4 está criptográficamente roto y nunca debería usarse para proteger archivos o datos sensibles. Usa AES-GCM o ChaCha20-Poly1305 para cifrado simétrico autenticado moderno.' },
        { q: '¿Dónde se usó RC4 históricamente?', a: 'RC4 se usó ampliamente en seguridad Wi-Fi WEP/WPA, SSL/TLS temprano, ofuscación de BitTorrent, RDP y cifrado de PDF heredado antes de que sus debilidades llevaran a la obsolescencia.' },
      ],
    },
    ja: {
      heading: 'RC4 ストリーム暗号 — KSA、PRGA、RC4-dropN & セキュリティガイド',
      paragraphs: [
        'RC4（Rivest Cipher 4、ARC4またはARCFOURとも呼ばれる）は、現代コンピューティングの歴史において最も広く研究されている対称ストリーム暗号の一つです。1987年にロナルド・リベストがRSA Securityのために設計し、RC4はその驚くべきシンプルさと速さで際立っていました。そのコアルゴリズム全体を、バイトスワップ、256でのモジュラ加算、ビットごとのXORのみを使用して、およそ12行のコードで表現できます。',
        'ブラウザベースのRC4エンコーダー＆デコーダーを使用すると、RC4を完全にクライアント側で安全に試すことができます。テキスト、Hex、Base64形式でキーを指定し、オプションのRC4-dropNキーストリーム破棄を設定し、生の暗号文バイトをHex、Base64、バイナリ、または10進数で検査できます。',
      ],
      sections: [
        {
          heading: 'RC4の動作原理: KSAとPRGA',
          paragraphs: [
            'AESのようなブロック暗号がデータを固定128ビットブロックで処理するのとは異なり、RC4は擬似乱数バイトの連続ストリーム（キーストリーム）を生成し、各キーストリームバイトを平文の1バイトとXORします。XORはそれ自身が逆変換であるため、復号は同じキーからまったく同じキーストリームを再生成し、それを暗号文とXORするだけで行います。アルゴリズムは2つのフェーズで動作します：',
          ],
          bullets: [
            'フェーズ1 — キースケジューリングアルゴリズム (KSA): 256バイトの変換配列 S = [0, 1, ..., 255] を初期化します。その後、256回ループし、秘密キー（1–256バイトの長さ）のバイトをモジュラ加算とスワップを介して変換に混合します。',
            'フェーズ2 — 擬似乱数生成アルゴリズム (PRGA): 2つのインデックスポインタ i と j を維持します。各出力バイトに対して、i を増分し、S[i] を j にモジュラ256 で加算し、S[i] と S[j] をスワップし、S[(S[i] + S[j]) mod 256] を次のキーストリームバイトとして出力します。',
          ],
        },
        {
          heading: 'RC4-dropNとは？',
          paragraphs: [
            '暗号解読者は、RC4 PRGAによって生成される最初のバイトが測定可能な統計的偏りを示し、均一にランダムではなく秘密キーに関する情報を漏らすことを発見しました。最も顕著な初期偏りを軽減するため、エンジニアはRC4-dropN（一般的にRC4-drop256、RC4-drop768、RC4-drop3072）を導入しました。これは単にPRGAをNバイト実行し、実際の平文の最初のバイトをXORする前にそれらを破棄するものです。ツールの「先頭Nバイト破棄」パラメータを調整して、初期キーストリームバイトを破棄することで暗号文がどのように変化するかを確認できます。',
          ],
        },
        {
          heading: '歴史的テストベクトル',
          paragraphs: [
            '上記のインタラクティブパイプライン内で標準的なRC4出力を直接検証してください（出力形式をHex、Drop N = 0に設定）：',
          ],
          table: {
            headers: ['キー (テキスト)', '平文 (テキスト)', '暗号文 (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'なぜRC4が現代暗号で廃止されているか',
          paragraphs: [
            'RC4はかつてWEP Wi-Fiネットワーク、初期のSSL/TLS接続、BitTorrent難読化、レガシーPDFドキュメントを保護していましたが、数十年にわたる暗号解読により深刻な構造的欠陥が露呈しました。鍵関連攻撃（特に、WEPを数分で有名に破ったFluhrer–Mantin–Shamir）、単バイトおよび二バイトのキーストリーム偏り、および組み込み認証の欠如により、IETFはTLS（RFC 7465）でのRC4使用を禁止しました。',
            '実世界のセキュリティにRC4を決して使用しないでください。認証付き対称暗号化を必要とする現代アプリケーションでは、AES-GCMまたはChaCha20-Poly1305を使用してください。RC4ツールは学習、レガシーテストベクトルの検証、ストリーム暗号の基礎を理解するためにのみ存在します。',
          ],
        },
      ],
      faq: [
        { q: 'なぜRC4の出力は通常HexまたはBase64で表示されるのですか？', a: '平文を擬似乱数キーストリームバイトとXORすると、頻繁に非印刷可能な制御文字や無効なUTF-8シーケンスが生成されるためです。HexとBase64はすべての生バイトを安全に表示します。' },
        { q: '2つのメッセージに同じRC4キーを再利用するとどうなりますか？', a: '同じキーを再利用すると同じキーストリームが生成されます。両方の暗号文をXORするとキーストリームがキャンセルされ、2つの平文のXORが明らかになります—壊滅的な「two-time pad」の失敗です。' },
        { q: 'なぜRC4は現代のTLSで禁止されているのですか？', a: 'キーストリームにおける複数の統計的偏りにより、攻撃者が多くの接続を通じて繰り返しシークレット（HTTP Cookieなど）を復元できるようになります。RFC 7465がTLSでのRC4使用を正式に禁止しています。' },
        { q: 'RC4は対称暗号ですか？', a: 'はい。暗号化と復号はまったく同じキーとRC4-dropN設定で、まったく同じXOR操作を実行します。' },
        { q: 'RC4がサポートするキー長はどれですか？', a: 'RC4は1〜256バイト（おおよそ8〜2048ビット）の可変長キーを受け付けます。一般的な実世界のキーは40〜128ビット（5〜16バイト）の範囲です。ツールはテキスト、Hex、Base64形式のキーを受け付けます。' },
        { q: 'RC4-dropNとは何ですか？どの値を使うべきですか？', a: 'RC4-dropNは平文をXORする前にキーストリームの最初のNバイトを破棄し、初期バイトの偏りを軽減します。一般的な値は256、768、3072バイトです。どのドロップ値もRC4を実世界のセキュリティに安全にはしません。' },
        { q: 'RC4はファイル暗号化に使用できますか？', a: 'いいえ。RC4は暗号学的に破られており、ファイルや機密データを保護するために決して使用すべきではありません。現代の認証付き対称暗号化にはAES-GCMまたはChaCha20-Poly1305を使用してください。' },
        { q: 'RC4は歴史的にどこで使用されていましたか？', a: 'RC4はWEP/WPA Wi-Fiセキュリティ、初期のSSL/TLS、BitTorrent難読化、RDP、レガシーPDF暗号化に広く使用されていましたが、その脆弱性により廃止に至りました。' },
      ],
    },
    zh: {
      heading: 'RC4 流密码 — KSA、PRGA 与 RC4-dropN & 安全指南',
      paragraphs: [
        'RC4（Rivest Cipher 4，又称 ARC4 或 ARCFOUR）是现代计算机历史上研究最广泛的对称流密码之一。由 Ron Rivest 于 1987 年为 RSA Security 设计，RC4 以其非凡的简洁和速度脱颖而出：其核心算法全部可用大约十几行代码表达，仅使用字节交换、模 256 加法和按位异或。',
        '我们的浏览器基础 RC4 编码器和解码器允许你完全在客户端安全地试验 RC4。以文本、Hex 或 Base64 格式提供密钥，配置可选的 RC4-dropN 密钥流丢弃，并以 Hex、Base64、二进制或十进制检查原始密文字节。',
      ],
      sections: [
        {
          heading: 'RC4 的工作原理：KSA 和 PRGA',
          paragraphs: [
            '与 AES 等以固定 128 位块处理数据的块密码不同，RC4 生成一个连续的伪随机字节流（密钥流），并将每个密钥流字节与一个明文字节异或。因为异或是其自身的逆运算，所以解密只需从同一密钥重新生成完全相同的密钥流，然后与密文异或即可。算法分为两个阶段：',
          ],
          bullets: [
            '阶段 1 — 密钥调度算法（KSA）：初始化一个 256 字节的置换数组 S = [0, 1, ..., 255]。然后循环 256 次，通过模加法和交换将秘密密钥（1–256 字节长）的字节混入置换中。',
            '阶段 2 — 伪随机生成算法（PRGA）：维护两个索引指针 i 和 j。对于每个输出字节，递增 i，将 S[i] 加到 j 上取模 256，交换 S[i] 和 S[j]，并将 S[(S[i] + S[j]) mod 256] 作为下一个密钥流字节输出。',
          ],
        },
        {
          heading: '什么是 RC4-dropN？',
          paragraphs: [
            '密码分析者发现，RC4 PRGA 生成的最初几个字节存在可测的统计偏差——它们不是均匀随机的，并且会泄露关于秘密密钥的信息。为了缓解最明显的早期偏差，工程师引入了 RC4-dropN（通常为 RC4-drop256、RC4-drop768 或 RC4-drop3072），它只是运行 PRGA N 个字节并丢弃它们，然后再对实际明文的第一个字节进行异或。你可以调整我们工具中的“丢弃前 N 个字节”参数，以查看丢弃初始密钥流字节如何改变密文。',
          ],
        },
        {
          heading: '历史测试向量',
          paragraphs: [
            '在上面的交互式管道中直接验证标准 RC4 输出（输出格式设置为 Hex，Drop N = 0）：',
          ],
          table: {
            headers: ['密钥 (文本)', '明文 (文本)', '密文 (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: '为什么 RC4 在现代密码学中已弃用',
          paragraphs: [
            '虽然 RC4 曾保护 WEP Wi-Fi 网络、早期 SSL/TLS 连接、BitTorrent 混淆和旧版 PDF 文档，但数十年的密码分析暴露了严重的结构性缺陷。相关密钥攻击（尤其是著名的几分钟内破解 WEP 的 Fluhrer–Mantin–Shamir）、单字节和双字节密钥流偏差以及缺乏内置身份验证，导致 IETF 禁止 RC4 在 TLS 中使用（RFC 7465）。',
            '绝不要在现实世界的安全场景中使用 RC4。对于需要认证对称加密的现代应用，请使用 AES-GCM 或 ChaCha20-Poly1305。我们的 RC4 工具严格用于学习、验证旧版测试向量和理解流密码基础。',
          ],
        },
      ],
      faq: [
        { q: '为什么 RC4 的输出通常以 Hex 或 Base64 显示？', a: '因为将明文与伪随机密钥流字节异或经常会产生不可打印的控制字符或无效的 UTF-8 序列。Hex 和 Base64 安全地显示每个原始字节。' },
        { q: '如果我在两条消息中重复使用 RC4 密钥会怎样？', a: '重复使用相同的密钥会生成相同的密钥流。对两条密文进行异或会抵消密钥流，从而揭示两条明文的异或——这是灾难性的“two-time pad”失败。' },
        { q: '为什么 RC4 在现代 TLS 中被禁止？', a: '密钥流中的多个统计偏差使攻击者能够跨多个连接恢复重复的秘密（例如 HTTP Cookie）。RFC 7465 正式禁止 TLS 中的 RC4。' },
        { q: 'RC4 是对称的吗？', a: '是的。加密和解密使用相同的密钥和 RC4-dropN 设置执行完全相同的异或操作。' },
        { q: 'RC4 支持哪些密钥长度？', a: 'RC4 接受 1 到 256 字节（大约 8 到 2048 位）的可变长度密钥；典型的现实世界密钥范围从 40 到 128 位（5–16 字节）。我们的工具接受文本、Hex 或 Base64 格式的密钥。' },
        { q: '什么是 RC4-dropN，我应该使用哪个值？', a: 'RC4-dropN 在异或明文之前丢弃前 N 个字节的密钥流，从而减轻早期字节偏差。常见的值是 256、768 或 3072 字节。没有任何丢弃值能使 RC4 在现实世界的安全场景中安全。' },
        { q: 'RC4 可以用于文件加密吗？', a: '不可以。RC4 已在密码学上被攻破，绝不应用于保护文件或敏感数据。请使用 AES-GCM 或 ChaCha20-Poly1305 进行现代认证对称加密。' },
        { q: 'RC4 历史上在哪里使用过？', a: 'RC4 在 WEP/WPA Wi-Fi 安全、早期 SSL/TLS、BitTorrent 混淆、RDP 和旧版 PDF 加密中被广泛使用，随后因其弱点而弃用。' },
      ],
    },
    fr: {
      heading: 'Chiffrement par Flot RC4 — KSA, PRGA & RC4-dropN & Guide de Sécurité',
      paragraphs: [
        'RC4 (Rivest Cipher 4, également connu sous les noms ARC4 ou ARCFOUR) est l\'un des chiffres de flux symétriques les plus étudiés de l\'histoire de l\'informatique moderne. Conçu par Ron Rivest en 1987 pour RSA Security, RC4 se distinguait par sa simplicité et sa vitesse remarquables : l\'ensemble de son algorithme central peut être exprimé en environ une douzaine de lignes de code en utilisant uniquement des permutations d\'octets, des additions modulo 256 et des XOR bit à bit.',
        'Notre encodeur et décodeur RC4 basés sur le navigateur vous permettent d\'expérimenter en toute sécurité avec RC4 entièrement côté client. Fournissez des clés au format Texte, Hex ou Base64, configurez l\'élimination optionnelle du keystream RC4-dropN, et inspectez les octets bruts du texte chiffré sous forme de Hex, Base64, Binaire ou Décimal.',
      ],
      sections: [
        {
          heading: 'Fonctionnement de RC4 : KSA et PRGA',
          paragraphs: [
            'Contrairement aux chiffrements par blocs tels que AES qui traitent les données en blocs fixes de 128 bits, RC4 génère un flux continu d\'octets pseudoaléatoires (le keystream) et applique un XOR entre chaque octet du keystream et un octet du texte en clair. Comme le XOR est sa propre inverse, le déchiffrement régénère simplement exactement le même keystream à partir de la même clé et l\'applique en XOR avec le texte chiffré. L\'algorithme s\'exécute en deux phases :',
          ],
          bullets: [
            'Phase 1 — Algorithme de Programmation de Clé (KSA) : Initialise un tableau de permutation de 256 octets S = [0, 1, ..., 255]. Il boucle ensuite 256 fois, mélangeant les octets de la clé secrète (de 1 à 256 octets de long) dans la permutation par addition modulaire et échanges.',
            'Phase 2 — Algorithme de Génération Pseudo-aléatoire (PRGA) : Maintient deux pointeurs d\'index i et j. Pour chaque octet de sortie, il incrémente i, ajoute S[i] à j modulo 256, échange S[i] et S[j], et produit S[(S[i] + S[j]) mod 256] comme octet suivant du keystream.',
          ],
        },
        {
          heading: 'Qu\'est-ce que RC4-dropN ?',
          paragraphs: [
            'Les cryptanalystes ont découvert que les tout premiers octets produits par le PRGA de RC4 présentent des biais statistiques mesurables — ils ne sont pas uniformément aléatoires et fuient des informations sur la clé secrète. Pour atténuer les biais initiaux les plus évidents, les ingénieurs ont introduit RC4-dropN (communément RC4-drop256, RC4-drop768 ou RC4-drop3072), qui exécute simplement le PRGA pendant N octets et les écarte avant d\'appliquer le XOR sur le premier octet de texte en clair réel. Vous pouvez ajuster le paramètre « Éliminer N octets » dans notre outil pour voir comment l\'élimination des premiers octets du keystream modifie le texte chiffré.',
          ],
        },
        {
          heading: 'Vecteurs de Test Historiques',
          paragraphs: [
            'Vérifiez les sorties RC4 standards directement dans le pipeline interactif ci-dessus (format de sortie défini sur Hex, Éliminer N = 0) :',
          ],
          table: {
            headers: ['Clé (Texte)', 'Texte en clair (Texte)', 'Texte chiffré (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'Pourquoi RC4 Est Déprécié en Cryptographie Moderne',
          paragraphs: [
            'Bien que RC4 ait autrefois sécurisé les réseaux Wi-Fi WEP, les connexions SSL/TLS précoces, l\'obfuscation BitTorrent et les documents PDF hérités, des décennies de cryptanalyse ont exposé de graves défauts structurels. Les attaques par clé liée (notamment Fluhrer–Mantin–Shamir, qui a cassé WEP en quelques minutes), les biais de keystream sur un ou deux octets, et l\'absence d\'authentification intégrée ont conduit l\'IETF à interdire RC4 dans TLS (RFC 7465).',
            'N\'utilisez jamais RC4 pour la sécurité réelle. Pour les applications modernes nécessitant un chiffrement symétrique authentifié, utilisez AES-GCM ou ChaCha20-Poly1305. Notre outil RC4 existe strictement pour l\'apprentissage, la vérification de vecteurs de test hérités et la compréhension des fondamentaux du chiffrement par flux.',
          ],
        },
      ],
      faq: [
        { q: 'Pourquoi les sorties RC4 apparaissent-elles généralement en Hex ou Base64 ?', a: 'Parce que le XOR du texte en clair avec des octets de keystream pseudoaléatoires produit fréquemment des caractères de contrôle non imprimables ou des séquences UTF-8 invalides. Hex et Base64 affichent chaque octet brut en toute sécurité.' },
        { q: 'Que se passe-t-il si je réutilise une clé RC4 pour deux messages ?', a: 'Réutiliser la même clé génère le même keystream. Appliquer le XOR sur les deux textes chiffrés annule le keystream et révèle le XOR des deux textes en clair — une défaillance catastrophique de "two-time pad".' },
        { q: 'Pourquoi RC4 est-il interdit dans TLS moderne ?', a: 'Plusieurs biais statistiques dans le keystream permettent aux attaquants de récupérer des secrets répétés (comme les cookies HTTP) sur de nombreuses connexions. RFC 7465 interdit formellement RC4 dans TLS.' },
        { q: 'RC4 est-il symétrique ?', a: 'Oui. Le chiffrement et le déchiffrement effectuent exactement la même opération XOR avec exactement la même clé et le même réglage RC4-dropN.' },
        { q: 'Quelles longueurs de clé RC4 prend-il en charge ?', a: 'RC4 accepte des clés de longueur variable de 1 à 256 octets (environ 8 à 2048 bits) ; les clés réelles typiques varient de 40 à 128 bits (5–16 octets). Notre outil accepte les clés au format Texte, Hex ou Base64.' },
        { q: 'Qu\'est-ce que RC4-dropN, et quelle valeur devrais-je utiliser ?', a: 'RC4-dropN élimine les N premiers octets du keystream avant d\'appliquer le XOR sur le texte en clair, atténuant les biais des premiers octets. Les valeurs courantes sont 256, 768 ou 3072 octets. Aucune valeur d\'élimination ne rend RC4 sûr pour la sécurité réelle.' },
        { q: 'RC4 peut-il être utilisé pour le chiffrement de fichiers ?', a: 'Non. RC4 est cryptographiquement cassé et ne devrait jamais être utilisé pour protéger des fichiers ou des données sensibles. Utilisez AES-GCM ou ChaCha20-Poly1305 pour le chiffrement symétrique authentifié moderne.' },
        { q: 'Où RC4 a-t-il été utilisé historiquement ?', a: 'RC4 a été largement utilisé dans la sécurité Wi-Fi WEP/WPA, le SSL/TLS ancien, l\'obfuscation BitTorrent, le RDP et le chiffrement PDF hérité avant que ses faiblesses ne conduisent à son obsolescence.' },
      ],
    },
    de: {
      heading: 'RC4-Stromchiffre — KSA, PRGA & RC4-dropN & Sicherheitshandbuch',
      paragraphs: [
        'RC4 (Rivest Cipher 4, auch bekannt als ARC4 oder ARCFOUR) ist einer der am weitesten verbreiteten symmetrischen Stromchiffren in der Geschichte der modernen Computertechnik. Entworfen von Ron Rivest im Jahr 1987 für RSA Security, zeichnete sich RC4 durch seine bemerkenswerte Einfachheit und Geschwindigkeit aus: sein gesamter Kernalgorithmus kann in etwa einem Dutzend Zeilen Code ausgedrückt werden, wobei nur Byte-Vertauschungen, Additionen modulo 256 und bitweise XOR verwendet werden.',
        'Unser browserbasierter RC4-Encoder und -Decoder lässt Sie RC4 sicher und vollständig clientseitig ausprobieren. Liefern Sie Schlüssel im Format Text, Hex oder Base64, konfigurieren Sie optionales RC4-dropN-Verwerfen des Keystreams und inspizieren Sie rohe Geheimtext-Bytes als Hex, Base64, Binär oder Dezimal.',
      ],
      sections: [
        {
          heading: 'So funktioniert RC4: KSA und PRGA',
          paragraphs: [
            'Im Gegensatz zu Blockchiffren wie AES, die Daten in festen 128-Bit-Blöcken verarbeiten, generiert RC4 einen kontinuierlichen Pseudozufallsstrom von Bytes (den Keystream) und XORt jeden Keystream-Byte mit einem Byte des Klartexts. Da XOR seine eigene Umkehrfunktion ist, besteht das Entschlüsseln einfach darin, denselben Keystream aus demselben Schlüssel neu zu generieren und ihn mit dem Geheimtext zu XORen. Der Algorithmus läuft in zwei Phasen ab:',
          ],
          bullets: [
            'Phase 1 — Key-Scheduling-Algorithmus (KSA): Initialisiert ein 256-Byte-Permutations-Array S = [0, 1, ..., 255]. Es durchläuft anschließend 256 Schleifen, indem es Bytes des geheimen Schlüssels (1–256 Byte lang) durch modulare Addition und Vertauschungen in die Permutation mischt.',
            'Phase 2 — Pseudo-Random Generation Algorithm (PRGA): Hält zwei Indexzeiger i und j vor. Für jeden Ausgabe-Byte wird i inkrementiert, S[i] zu j modulo 256 addiert, S[i] und S[j] getauscht und S[(S[i] + S[j]) mod 256] als nächster Keystream-Byte ausgegeben.',
          ],
        },
        {
          heading: 'Was ist RC4-dropN?',
          paragraphs: [
            'Kryptoanalysten entdeckten, dass die ersten Bytes, die vom PRGA von RC4 erzeugt werden, messbare statistische Verzerrungen aufweisen — sie sind nicht gleichmäßig verteilt und geben Informationen über den geheimen Schlüssel preis. Um die offensichtlichsten frühen Verzerrungen zu mildern, führten Ingenieure RC4-dropN ein (häufig RC4-drop256, RC4-drop768 oder RC4-drop3072), das einfach den PRGA für N Bytes ausführt und diese verwirft, bevor der erste Byte des tatsächlichen Klartexts mit XOR verknüpft wird. Sie können den Parameter «N Bytes verwerfen» in unserem Tool anpassen, um zu sehen, wie das Verwerfen der anfänglichen Keystream-Bytes den Geheimtext verändert.',
          ],
        },
        {
          heading: 'Historische Testvektoren',
          paragraphs: [
            'Überprüfen Sie die Standard-RC4-Ausgaben direkt im interaktiven Pipeline oben (Ausgabeformat auf Hex, Drop N = 0 eingestellt):',
          ],
          table: {
            headers: ['Schlüssel (Text)', 'Klartext (Text)', 'Geheimtext (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'Warum RC4 in der modernen Kryptographie veraltet ist',
          paragraphs: [
            'Obwohl RC4 einst WEP-WLAN-Netzwerke, frühe SSL/TLS-Verbindungen, BitTorrent-Obfuskation und veraltete PDF-Dokumente sicherte, legten Jahrzehnte der Kryptoanalyse schwere strukturelle Mängel offen. Schlüssel-zu-Schlüssel-Angriffe (insbesondere Fluhrer–Mantin–Shamir, der WEP berühmt innerhalb weniger Minuten knackte), Einzel- und Doppelbyte-Keystream-Verzerrungen sowie der Mangel an integrierter Authentifizierung führten dazu, dass die IETF RC4 in TLS verbot (RFC 7465).',
            'Verwenden Sie RC4 niemals für Sicherheit in der realen Welt. Für moderne Anwendungen, die authentifizierte symmetrische Verschlüsselung erfordern, verwenden Sie AES-GCM oder ChaCha20-Poly1305. Unser RC4-Tool existiert ausschließlich zum Lernen, zur Überprüfung veralteter Testvektoren und zum Verständnis der Grundlagen von Stromchiffren.',
          ],
        },
      ],
      faq: [
        { q: 'Warum erscheinen RC4-Ausgaben meist in Hex oder Base64?', a: 'Weil das XORen von Klartext mit pseudozufälligen Keystream-Bytes häufig nicht druckbare Steuerzeichen oder ungültige UTF-8-Sequenzen ergibt. Hex und Base64 zeigen jedes rohe Byte sicher an.' },
        { q: 'Was passiert, wenn ich einen RC4-Schlüssel für zwei Nachrichten wiederverwende?', a: 'Die Wiederverwendung desselben Schlüssels generiert denselben Keystream. Das XORen beider Geheimtexte hebt den Keystream auf und offenbart das XOR der beiden Klartexte — ein katastrophaler „Two-Time-Pad“-Fehler.' },
        { q: 'Warum ist RC4 in modernen TLS verboten?', a: 'Mehrere statistische Verzerrungen im Keystream erlauben es Angreifern, wiederholte Geheimnisse (wie HTTP-Cookies) über viele Verbindungen hinweg wiederherzustellen. RFC 7465 verbietet RC4 in TLS formal.' },
        { q: 'Ist RC4 symmetrisch?', a: 'Ja. Verschlüsselung und Entschlüsselung führen genau dieselbe XOR-Operation mit genau demselben Schlüssel und derselben RC4-dropN-Einstellung durch.' },
        { q: 'Welche Schlüsselgrößen unterstützt RC4?', a: 'RC4 akzeptiert variabel lange Schlüssel von 1 bis 256 Bytes (etwa 8 bis 2048 Bits); typische Schlüssel aus der realen Welt liegen im Bereich von 40 bis 128 Bits (5–16 Bytes). Unser Tool akzeptiert Schlüssel im Format Text, Hex oder Base64.' },
        { q: 'Was ist RC4-dropN, und welchen Wert sollte ich verwenden?', a: 'RC4-dropN verwirft die ersten N Bytes des Keystreams, bevor Klartext mit XOR verknüpft wird, und mildert so frühzeitige Byte-Verzerrungen. Übliche Werte sind 256, 768 oder 3072 Bytes. Kein Verworf-Wert macht RC4 für die Sicherheit in der realen Welt sicher.' },
        { q: 'Kann RC4 für die Dateiverschlüsselung verwendet werden?', a: 'Nein. RC4 ist kryptographisch gebrochen und sollte niemals zum Schutz von Dateien oder sensiblen Daten verwendet werden. Verwenden Sie AES-GCM oder ChaCha20-Poly1305 für moderne authentifizierte symmetrische Verschlüsselung.' },
        { q: 'Wo wurde RC4 historisch verwendet?', a: 'RC4 wurde weit verbreitet in WEP/WPA-WLAN-Sicherheit, frühem SSL/TLS, BitTorrent-Obfuskation, RDP und veralteter PDF-Verschlüsselung verwendet, bevor seine Schwächen zur Einstellung führten.' },
      ],
    },
    pt: {
      heading: 'Cifra de Fluxo RC4 — KSA, PRGA & RC4-dropN & Guia de Segurança',
      paragraphs: [
        'RC4 (Rivest Cipher 4, também conhecida como ARC4 ou ARCFOUR) é um dos cifrados de fluxo simétrico mais estudados na história da computação moderna. Projetada por Ron Rivest em 1987 para a RSA Security, o RC4 se destacou por sua notável simplicidade e velocidade: todo o seu algoritmo central pode ser expresso em cerca de uma dúzia de linhas de código usando apenas trocas de bytes, adições módulo 256 e XOR bit a bit.',
        'Nosso codificador e decodificador de RC4 baseado em navegador permite que você experimente com RC4 de forma segura, completamente do lado do cliente. Forneça chaves em formato Texto, Hex ou Base64, configure o descarte opcional do fluxo de chaves RC4-dropN e inspecione bytes de texto cifrado brutos como Hex, Base64, Binário ou Decimal.',
      ],
      sections: [
        {
          heading: 'Como o RC4 Funciona: KSA e PRGA',
          paragraphs: [
            'Ao contrário de cifrados de bloco como o AES que processam dados em blocos fixos de 128 bits, o RC4 gera um fluxo contínuo de bytes pseudoaleatórios (o fluxo de chaves) e aplica XOR entre cada byte do fluxo de chaves e um byte de texto claro. Como o XOR é sua própria inversa, decifrar simplesmente regenera o mesmo fluxo de chaves a partir da mesma chave e aplica XOR com o texto cifrado. O algoritmo é executado em duas fases:',
          ],
          bullets: [
            'Fase 1 — Algoritmo de Programação de Chave (KSA): Inicializa um array de permutação de 256 bytes S = [0, 1, ..., 255]. Em seguida, itera 256 vezes, misturando bytes da chave secreta (de 1 a 256 bytes de comprimento) na permutação por meio de adição modular e trocas.',
            'Fase 2 — Algoritmo de Geração Pseudoaleatória (PRGA): Mantém dois ponteiros de índice i e j. Para cada byte de saída, incrementa i, adiciona S[i] a j módulo 256, troca S[i] e S[j], e emite S[(S[i] + S[j]) mod 256] como o próximo byte do fluxo de chaves.',
          ],
        },
        {
          heading: 'O Que É RC4-dropN?',
          paragraphs: [
            'Criptoanalistas descobriram que os primeiros bytes gerados pelo PRGA do RC4 exibem vieses estatísticos mensuráveis — eles não são uniformemente aleatórios e vazam informações sobre a chave secreta. Para mitigar os vieses iniciais mais evidentes, os engenheiros introduziram o RC4-dropN (comumente RC4-drop256, RC4-drop768 ou RC4-drop3072), que simplesmente executa o PRGA por N bytes e os descarta antes de aplicar XOR no primeiro byte de texto claro real. Você pode ajustar o parâmetro Descartar N bytes em nossa ferramenta para ver como descartar os bytes iniciais do fluxo de chaves muda o texto cifrado.',
          ],
        },
        {
          heading: 'Vetores de Teste Históricos',
          paragraphs: [
            'Verifique as saídas padrão do RC4 diretamente no pipeline interativo acima (formato de saída definido como Hex, Descartar N = 0):',
          ],
          table: {
            headers: ['Chave (Texto)', 'Texto Claro (Texto)', 'Texto Cifrado (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'Por Que o RC4 Está Obsoleto na Criptografia Moderna',
          paragraphs: [
            'Embora o RC4 tenha protegido redes Wi-Fi WEP, conexões SSL/TLS antigas, ofuscação do BitTorrent e documentos PDF legados, décadas de criptoanálise expuseram graves falhas estruturais. Ataques de chave relacionada (notavelmente Fluhrer–Mantin–Shamir, que quebrou famosamente o WEP em minutos), vieses de um byte e dois bytes no fluxo de chaves, e a falta de autenticação integrada levaram o IETF a proibir o RC4 no TLS (RFC 7465).',
            'Nunca use o RC4 para segurança no mundo real. Para aplicações modernas que exigem criptografia simétrica autenticada, use AES-GCM ou ChaCha20-Poly1305. Nossa ferramenta RC4 existe estritamente para aprendizado, verificação de vetores de teste legados e compreensão dos fundamentos de cifrados de fluxo.',
          ],
        },
      ],
      faq: [
        { q: 'Por que as saídas do RC4 geralmente aparecem em Hex ou Base64?', a: 'Porque aplicar XOR no texto claro com bytes do fluxo de chaves pseudoaleatórios frequentemente resulta em caracteres de controle não imprimíveis ou sequências UTF-8 inválidas. Hex e Base64 exibem cada byte bruto com segurança.' },
        { q: 'O que acontece se eu reutilizar uma chave RC4 para duas mensagens?', a: 'Reutilizar a mesma chave gera o mesmo fluxo de chaves. Aplicar XOR em ambos os textos cifrados cancela o fluxo de chaves e revela o XOR dos dois textos claros — um catastrófico falha de "two-time pad".' },
        { q: 'Por que o RC4 é proibido no TLS moderno?', a: 'Múltiplos vieses estatísticos no fluxo de chaves permitem que atacantes recuperem segredos repetidos (como cookies HTTP) em muitas conexões. RFC 7465 proíbe formalmente o RC4 no TLS.' },
        { q: 'O RC4 é simétrico?', a: 'Sim. Cifração e decifração realizam exatamente a mesma operação XOR com exatamente a mesma chave e a mesma configuração de RC4-dropN.' },
        { q: 'Quais tamanhos de chave o RC4 suporta?', a: 'O RC4 aceita chaves de comprimento variável de 1 a 256 bytes (aproximadamente 8 a 2048 bits); chaves típicas do mundo real variam de 40 a 128 bits (5–16 bytes). Nossa ferramenta aceita chaves em formato Texto, Hex ou Base64.' },
        { q: 'O que é RC4-dropN, e qual valor devo usar?', a: 'RC4-dropN descarta os primeiros N bytes do fluxo de chaves antes de aplicar XOR no texto claro, mitigando vieses de bytes iniciais. Valores comuns são 256, 768 ou 3072 bytes. Nenhum valor de descarte torna o RC4 seguro para segurança no mundo real.' },
        { q: 'O RC4 pode ser usado para criptografia de arquivos?', a: 'Não. O RC4 está criptograficamente quebrado e nunca deve ser usado para proteger arquivos ou dados sensíveis. Use AES-GCM ou ChaCha20-Poly1305 para criptografia simétrica autenticada moderna.' },
        { q: 'Onde o RC4 foi usado historicamente?', a: 'O RC4 foi amplamente usado em segurança Wi-Fi WEP/WPA, SSL/TLS inicial, ofuscação de BitTorrent, RDP e criptografia de PDF legada antes que suas fraquezas levassem à obsolescência.' },
      ],
    },
    ko: {
      heading: 'RC4 스트림 암호 — KSA, PRGA & RC4-dropN & 보안 가이드',
      paragraphs: [
        'RC4(Rivest Cipher 4, ARC4 또는 ARCFOUR라고도 함)는 현대 컴퓨팅 역사상 가장 광범위하게 연구된 대칭 스트림 암호 중 하나입니다. 1987년 Ron Rivest가 RSA Security를 위해 설계한 RC4는 탁월한 간결함과 속도로 두각을 나타냈습니다: 전체 핵심 알고리즘은 바이트 스왑, 256으로 나눈 나머지 덧셈, 비트별 XOR만 사용하여 약 12줄의 코드로 표현될 수 있습니다.',
        '브라우저 기반 RC4 인코더 및 디코더를 사용하면 RC4를 완전히 클라이언트 측에서 안전하게 실험할 수 있습니다. 텍스트, Hex 또는 Base64 형식의 키를 제공하고, 선택적인 RC4-dropN 키스트림 버림을 구성하며, 원시 암호문 바이트를 Hex, Base64, 이진수 또는 10진수로 검사할 수 있습니다.',
      ],
      sections: [
        {
          heading: 'RC4의 작동 원리: KSA 및 PRGA',
          paragraphs: [
            'AES와 같은 블록 암호가 데이터를 고정된 128비트 블록으로 처리하는 것과 달리, RC4는 연속적인 의사난수 바이트 스트림(키스트림)을 생성하고 각 키스트림 바이트를 평문 바이트와 XOR합니다. XOR은 자기 자신이 역 연산이므로 복호화는 같은 키에서 정확히 같은 키스트림을 재생성한 후 암호문과 XOR하는 것으로 이루어집니다. 알고리즘은 두 단계로 실행됩니다:',
          ],
          bullets: [
            '단계 1 — 키 스케줄링 알고리즘(KSA): 256바이트 순열 배열 S = [0, 1, ..., 255]를 초기화합니다. 그런 다음 256회 반복하며 모듈러 덧셈과 스왑을 통해 비밀 키(1–256바이트 길이)의 바이트를 순열에 혼합합니다.',
            '단계 2 — 의사난수 생성 알고리즘(PRGA): 두 인덱스 포인터 i와 j를 유지합니다. 각 출력 바이트에 대해 i를 증가시키고, S[i]를 j에 256으로 나눈 나머지로 더한 후, S[i]와 S[j]를 스왑하고 S[(S[i] + S[j]) mod 256]을 다음 키스트림 바이트로 출력합니다.',
          ],
        },
        {
          heading: 'RC4-dropN이란 무엇인가요?',
          paragraphs: [
            '암호분석가는 RC4 PRGA에 의해 생성된 처음 몇 바이트가 측정 가능한 통계적 편향을 보이며, 균일하게 무작위가 아니며 비밀 키에 대한 정보를 누출한다는 사실을 발견했습니다. 가장 명백한 초기 편향을 완화하기 위해 엔지니어는 RC4-dropN(일반적으로 RC4-drop256, RC4-drop768 또는 RC4-drop3072)을 도입했습니다. 이는 단순히 PRGA를 N바이트 실행하고 실제 평문의 첫 번째 바이트를 XOR하기 전에 이를 버리는 것입니다. 도구의 "첫 N 바이트 버리기" 매개변수를 조정하여 초기 키스트림 바이트를 버리는 것이 암호문을 어떻게 변경하는지 확인할 수 있습니다.',
          ],
        },
        {
          heading: '역사적 테스트 벡터',
          paragraphs: [
            '위의 인터랙티브 파이프라인에서 표준 RC4 출력을 직접 확인하세요(출력 형식을 Hex로 설정, Drop N = 0):',
          ],
          table: {
            headers: ['키 (텍스트)', '평문 (텍스트)', '암호문 (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: '왜 RC4가 현대 암호학에서 폐기되었는가',
          paragraphs: [
            'RC4는 한때 WEP Wi-Fi 네트워크, 초기 SSL/TLS 연결, BitTorrent 난독화, 레거시 PDF 문서를 보호하는 데 사용되었지만, 수십 년에 걸친 암호분석을 통해 심각한 구조적 결함이 드러났습니다. 키 관련 공격(특히 Fluhrer–Mantin–Shamir, WEP을 유명하게 수 분 만에 깨뜨림), 단일 바이트 및 이중 바이트 키스트림 편향, 내장 인증의 부재로 인해 IETF는 TLS(RFC 7465)에서 RC4 사용을 금지했습니다.',
            '실제 보안에 RC4를 절대 사용하지 마십시오. 인증된 대칭 암호화가 필요한 현대 애플리케이션에는 AES-GCM 또는 ChaCha20-Poly1305를 사용하십시오. RC4 도구는 학습, 레거시 테스트 벡터 검증, 스트림 암호의 기초 이해를 위해 엄격하게 존재합니다.',
          ],
        },
      ],
      faq: [
        { q: '왜 RC4 출력은 일반적으로 Hex 또는 Base64로 나타나나요?', a: '평문을 의사난수 키스트림 바이트와 XOR하면 자주 인쇄 불가능한 제어 문자나 유효하지 않은 UTF-8 시퀀스가 생성되기 때문입니다. Hex와 Base64는 모든 원시 바이트를 안전하게 표시합니다.' },
        { q: '두 메시지에 같은 RC4 키를 재사용하면 어떻게 되나요?', a: '같은 키를 재사용하면 같은 키스트림이 생성됩니다. 두 암호문을 XOR하면 키스트림이 상쇄되고 두 평문의 XOR이 드러나며 — 치명적인 "two-time pad" 실패가 발생합니다.' },
        { q: '왜 RC4가 현대 TLS에서 금지되었나요?', a: '키스트림의 여러 통계적 편향으로 인해 공격자가 여러 연결에 걸쳐 반복되는 비밀(예: HTTP 쿠키)을 복구할 수 있습니다. RFC 7465가 TLS에서 RC4 사용을 공식적으로 금지합니다.' },
        { q: 'RC4는 대칭 암호인가요?', a: '네. 암호화와 복호화는 정확히 같은 키와 RC4-dropN 설정으로 정확히 같은 XOR 연산을 수행합니다.' },
        { q: 'RC4가 지원하는 키 길이는 무엇인가요?', a: 'RC4는 1에서 256바이트(대략 8에서 2048비트)의 가변 길이 키를 받습니다. 일반적인 실제 키는 40에서 128비트(5~16바이트) 범위입니다. 도구는 텍스트, Hex 또는 Base64 형식의 키를 받습니다.' },
        { q: 'RC4-dropN이란 무엇인가요? 어떤 값을 사용해야 하나요?', a: 'RC4-dropN은 평문을 XOR하기 전에 키스트림의 첫 N바이트를 버려 초기 바이트 편향을 완화합니다. 일반적인 값은 256, 768 또는 3072바이트입니다. 어떤 버림 값도 RC4를 실제 보안에 안전하게 만들지 않습니다.' },
        { q: 'RC4를 파일 암호화에 사용할 수 있나요?', a: '아니요. RC4는 암호학적으로 깨졌으며 파일이나 민감한 데이터를 보호하는 데 결코 사용해서는 안 됩니다. 현대 인증된 대칭 암호화에는 AES-GCM 또는 ChaCha20-Poly1305를 사용하십시오.' },
        { q: 'RC4는 역사적으로 어디에서 사용되었나요?', a: 'RC4는 WEP/WPA Wi-Fi 보안, 초기 SSL/TLS, BitTorrent 난독화, RDP, 레거시 PDF 암호화에 광범위하게 사용되었으나 그 취약성으로 인해 폐기되었습니다.' },
      ],
    },
    it: {
      heading: 'Cifrario a Flusso RC4 — KSA, PRGA & RC4-dropN & Guida alla Sicurezza',
      paragraphs: [
        'RC4 (Rivest Cipher 4, noto anche come ARC4 o ARCFOUR) è uno dei cifrari di flusso simmetrici più studiati nella storia dell\'informatica moderna. Progettato da Ron Rivest nel 1987 per RSA Security, RC4 si distinse per la sua notevole semplicità e velocità: l\'intero algoritmo centrale può essere espresso in circa una dozzina di righe di codice usando solo scambi di byte, addizioni modulo 256 e XOR bit a bit.',
        'Il nostro codificatore e decodificatore RC4 basato sul browser ti permette di sperimentare con RC4 in sicurezza completamente lato client. Fornisci chiavi in formato Testo, Hex o Base64, configura lo scarto opzionale del keystream RC4-dropN e ispeziona i byte grezzi del testo cifrato come Hex, Base64, Binario o Decimale.',
      ],
      sections: [
        {
          heading: 'Come Funziona RC4: KSA e PRGA',
          paragraphs: [
            'A differenza dei cifrari a blocchi come AES che elaborano dati in blocchi fissi da 128 bit, RC4 genera un flusso continuo di byte pseudocasuali (il keystream) e applica XOR tra ogni byte del keystream e un byte di testo in chiaro. Poiché XOR è la propria inversa, decodificare rigenera semplicemente esattamente lo stesso keystream dalla stessa chiave e lo applica in XOR con il testo cifrato. L\'algoritmo si esegue in due fasi:',
          ],
          bullets: [
            'Fase 1 — Key-Scheduling Algorithm (KSA): Inizializza un array di permutazione di 256 byte S = [0, 1, ..., 255]. Esegue quindi 256 cicli, miscelando i byte della chiave segreta (da 1 a 256 byte di lunghezza) nella permutazione tramite addizione modulare e scambi.',
            'Fase 2 — Pseudo-Random Generation Algorithm (PRGA): Mantiene due puntatori di indice i e j. Per ogni byte di output, incrementa i, aggiunge S[i] a j modulo 256, scambia S[i] e S[j], e restituisce S[(S[i] + S[j]) mod 256] come byte successivo del keystream.',
          ],
        },
        {
          heading: 'Cos\'è RC4-dropN?',
          paragraphs: [
            'I crittoanalisti hanno scoperto che i primi byte prodotti dal PRGA di RC4 mostrano pregiudizi statistici misurabili: non sono uniformemente casuali e rivelano informazioni sulla chiave segreta. Per mitigare i pregiudizi iniziali più evidenti, gli ingegneri introdussero RC4-dropN (comunemente RC4-drop256, RC4-drop768 o RC4-drop3072), che esegue semplicemente il PRGA per N byte e li scarta prima di applicare XOR al primo byte di testo in chiaro reale. Puoi regolare il parametro Scarta N byte nel nostro strumento per vedere come lo scarto dei byte iniziali del keystream modifichi il testo cifrato.',
          ],
        },
        {
          heading: 'Vettori di Test Storici',
          paragraphs: [
            'Verifica gli output standard di RC4 direttamente nella pipeline interativa sopra (formato di output impostato su Hex, Drop N = 0):',
          ],
          table: {
            headers: ['Chiave (Testo)', 'Testo in chiaro (Testo)', 'Testo cifrato (Hex)'],
            rows: [
              ['Key', 'Plaintext', 'BB F3 16 E8 D9 40 AF 0A D3'],
              ['Wiki', 'pedia', '10 21 BF 04 20'],
              ['Secret', 'Attack at dawn', '45 A0 1F 64 5F C3 5B 38 35 52 54 4B 9B F5'],
            ],
          },
        },
        {
          heading: 'Perché RC4 È Obsoleto nella Crittografia Moderna',
          paragraphs: [
            'Sebbene RC4 un tempo proteggesse le reti Wi-Fi WEP, le prime connessioni SSL/TLS, l\'offuscamento BitTorrent e documenti PDF legacy, decenni di crittoanalisi hanno esposto gravi difetti strutturali. Attacchi a chiave correlata (in particolare Fluhrer–Mantin–Shamir, che ruppe famosamente WEP in pochi minuti), pregiudizi di singoli byte e due byte nel keystream, e la mancanza di autenticazione integrata portarono l\'IETF a vietare RC4 in TLS (RFC 7465).',
            'Non usare mai RC4 per la sicurezza reale. Per applicazioni moderne che richiedono crittografia simmetrica autenticata, usa AES-GCM o ChaCha20-Poly1305. Il nostro strumento RC4 esiste esclusivamente per l\'apprendimento, la verifica di vettori di test legacy e la comprensione dei fondamenti dei cifrari di flusso.',
          ],
        },
      ],
      faq: [
        { q: 'Perché gli output di RC4 appaiono solitamente in Hex o Base64?', a: 'Perché applicare XOR al testo in chiaro con byte del keystream pseudo-casuali produce frequentemente caratteri di controllo non stampabili o sequenze UTF-8 non valide. Hex e Base64 mostrano ogni byte grezzo in modo sicuro.' },
        { q: 'Cosa succede se riutilizzo una chiave RC4 per due messaggi?', a: 'Riutilizzare la stessa chiave genera lo stesso keystream. Applicando XOR a entrambi i testi cifrati si annulla il keystream e si rivela l\'XOR dei due testi in chiaro — una catastrofica falla di "two-time pad".' },
        { q: 'Perché RC4 è vietato nel TLS moderno?', a: 'Molti pregiudizi statistici nel keystream permettono agli attaccanti di recuperare segreti ripetuti (come i cookie HTTP) su molte connessioni. RFC 7465 vieta formalmente RC4 in TLS.' },
        { q: 'RC4 è simmetrico?', a: 'Sì. Codifica e decodifica eseguono esattamente la stessa operazione XOR con esattamente la stessa chiave e la stessa impostazione di RC4-dropN.' },
        { q: 'Quali lunghezze di chiave supporta RC4?', a: 'RC4 accetta chiavi di lunghezza variabile da 1 a 256 byte (circa da 8 a 2048 bit); le chiavi tipiche del mondo reale variano da 40 a 128 bit (5–16 byte). Il nostro strumento accetta chiavi in formato Testo, Hex o Base64.' },
        { q: 'Cos\'è RC4-dropN, e quale valore dovrei usare?', a: 'RC4-dropN scarta i primi N byte del keystream prima di applicare XOR al testo in chiaro, mitigando i pregiudizi dei byte iniziali. I valori comuni sono 256, 768 o 3072 byte. Nessun valore di scarto rende RC4 sicuro per la sicurezza reale.' },
        { q: 'RC4 può essere usato per la cifratura di file?', a: 'No. RC4 è crittograficamente rotto e non dovrebbe mai essere usato per proteggere file o dati sensibili. Usa AES-GCM o ChaCha20-Poly1305 per la crittografia simmetrica autenticata moderna.' },
        { q: 'Dove è stato usato storicamente RC4?', a: 'RC4 è stato usato ampiamente nella sicurezza Wi-Fi WEP/WPA, nei primi SSL/TLS, nell\'offuscamento BitTorrent, nel RDP e nella cifratura PDF legacy prima che le sue debolezze portassero alla deprecazione.' },
      ],
    },
  },
};
