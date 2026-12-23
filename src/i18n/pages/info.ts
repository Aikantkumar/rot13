import type { Lang } from '../ui';

export interface InfoSection {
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

export interface InfoGuideContent {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  h1: string;
  subtitle: string;
  intro: string;
  sections: InfoSection[];
  ctaText: string;
  ctaLinkLabel: string;
}

export type InfoSlug = 'ciphers' | 'cryptography' | 'encoding' | 'polybius-square';

export const INFO_CONTENT: Record<InfoSlug, Record<Lang, InfoGuideContent>> = {
  ciphers: {
    en: {
      metaTitle: 'Ciphers Guide — Types, History & How Ciphers Work | rot-13.com',
      metaDescription:
        'Complete informational guide to ciphers: Caesar, Affine, Vigenère, Enigma, ROT13, Bacon, A1Z26, alphabetical substitution, and rail fence cipher.',
      metaKeywords:
        'ciphers, types of ciphers, Caesar cipher, Affine cipher, Vigenere cipher, Enigma machine, ROT13, Bacon cipher, A1Z26, rail fence cipher',
      h1: 'Ciphers Guide',
      subtitle: 'Types, history, and how classical ciphers work',
      intro:
        'A cipher is a structured method for transforming readable information into an obscured form so that its meaning remains hidden from anyone who does not possess the method or the secret key. For thousands of years—from wax-sealed Roman dispatches and Renaissance diplomatic letters to World War II electro-mechanical rotor machines—ciphers have shaped warfare, commerce, literature, and modern computer science. This educational guide explains the major families of classical ciphers, how they operate, why they were eventually broken, and how they connect to the interactive tools inside our cipher pipeline.',
      ctaText: 'Want to try encoding or decoding text yourself?',
      ctaLinkLabel: 'Open the Cipher Pipeline →',
      sections: [
        {
          heading: 'What Is a Cipher?',
          paragraphs: [
            'At its core, a cipher takes readable input called plaintext and transforms it into obscured output called ciphertext using a well-defined procedure known as an algorithm. Most ciphers also rely on a key—a piece of secret information (such as a numeric shift, a keyword, a grid permutation, or rotor wiring) that governs the exact transformation. The authorized recipient reverses the process with the matching key, a step called decryption or decoding.',
            'Classical ciphers should not be confused with codes or encodings. A code substitutes entire words or phrases using a pre-shared codebook (for example, replacing "attack at dawn" with "BLUE JAY"). An encoding like Base64 or UTF-8 converts data into a transport-safe format without any secrecy goal. A cipher, by contrast, operates mathematically or structurally on individual characters, letter pairs, or bytes.',
          ],
          table: {
            headers: ['Family', 'What It Does', 'Classic Examples', 'Typical Weakness'],
            rows: [
              ['Monoalphabetic Substitution', 'Replaces each letter consistently with one fixed substitute.', 'Caesar, ROT13, Atbash, Affine, A1Z26', 'Preserves single-letter frequencies'],
              ['Polyalphabetic Substitution', 'Changes the substitution alphabet across the message using a key.', 'Vigenère, Beaufort, Autokey, Enigma', 'Repeating key length or mechanical flaws'],
              ['Transposition', 'Keeps the original letters but rearranges their positions.', 'Rail fence, route cipher, columnar transposition', 'Language anagramming and letter statistics'],
              ['Fractionating Grid', 'Splits letters into coordinates, shuffles them, and recombines.', 'Polybius square, Bifid, Trifid, ADFGX', 'Digraph/trigraph analysis and modern search'],
            ],
          },
        },
        {
          heading: 'Monoalphabetic Substitution: Caesar, ROT13, Atbash & Affine',
          paragraphs: [
            'The Caesar cipher is among the earliest documented substitution ciphers, shifting each Latin letter forward by a fixed offset between 1 and 25. Its most famous modern descendant is ROT13, which fixes the shift at 13 so that applying the cipher twice restores the original text. The Atbash cipher mirrors the alphabet from front to back (A ↔ Z, B ↔ Y).',
            'The Affine cipher generalizes both Caesar and Atbash with the linear modular formula E(x) = (a·x + b) mod 26. Setting a = 1 recovers Caesar; setting a = 25, b = 25 recovers Atbash. Although Affine introduces multiplication, it remains monoalphabetic: there are only 312 possible keys, and every occurrence of E in the plaintext maps to the exact same letter in the ciphertext.',
          ],
          callout: { title: 'Example: Caesar Shift of 3', body: 'Plaintext: HELLO WORLD  →  Ciphertext: KHOOR ZRUOG (each letter moves 3 places forward)' },
        },
        {
          heading: 'Frequency Analysis: How Substitution Ciphers Are Broken',
          paragraphs: [
            'In the ninth century CE, Arab polymath Al-Kindi wrote one of the earliest treatises on cryptanalysis, introducing frequency analysis. Every natural language has a characteristic statistical fingerprint. In typical English prose, E appears roughly 12.7% of the time, followed by T (9.1%), A (8.2%), O (7.5%), and I (7.0%), while letters like Q, X, and Z are rare.',
            'Because a monoalphabetic substitution never hides how often each symbol repeats, an analyst simply counts ciphertext letter frequencies, matches peaks against known language distributions, inspects common short words (such as THE and AND), and recovers the entire mapping without guessing the key.',
          ],
        },
        {
          heading: 'Polyalphabetic Ciphers & Historical Rotor Machines',
          paragraphs: [
            'To defeat simple frequency analysis, cryptographers developed polyalphabetic ciphers such as the Vigenère cipher, which applies a repeating keyword to cycle through multiple Caesar shifts. For centuries Vigenère was nicknamed "le chiffre indéchiffrable" (the indecipherable cipher) until Charles Babbage and Friedrich Kasiski discovered how to detect repeating ciphertext sequences and deduce the keyword length.',
            'In the twentieth century, electro-mechanical rotor machines automated polyalphabetic substitution at unprecedented scale. The German Enigma machine combined a plugboard (Steckerbrett), three or four rotating wired wheels, and a reflector so that the substitution alphabet changed on every keypress. Despite an astronomical keyspace, Polish mathematicians and British codebreakers at Bletchley Park exploited repeated keys, operator habits, and the reflector rule that no letter could encrypt to itself.',
          ],
        },
        {
          heading: 'Transposition, Fractionation & Steganography',
          paragraphs: [
            'Rather than replacing letters, transposition ciphers (such as the rail fence and columnar transposition ciphers) scramble letter order. Combining substitution and transposition yields a product cipher—a foundational concept still echoed in modern block ciphers like AES. Fractionating ciphers like Félix Delastelle’s Bifid cipher achieve a similar effect with pencil and paper by mapping letters to 5×5 Polybius coordinates and interleaving rows and columns.',
            'Finally, steganographic ciphers such as Francis Bacon’s 1605 biliteral cipher conceal the very existence of a message. By encoding each letter as a 5-bit binary pattern of two symbols (A/B or 0/1) hidden inside subtle typeface differences, a secret dispatch can travel inside an apparently harmless printed letter.',
          ],
        },
        {
          heading: 'Why Classical Ciphers Still Matter Today',
          paragraphs: [
            'No classical cipher provides real-world security against modern computers, yet studying them remains essential. Every concept used in modern cryptography—substitution, permutation, confusion, diffusion, keyspace analysis, and statistical attacks—originated in classical cipher design. Exploring these historical algorithms hands-on builds intuition for why modern systems rely on rigorously vetted standards like AES-GCM, ChaCha20-Poly1305, and SHA-256.',
          ],
          bullets: [
            'Try self-inverse shifts with our ROT13 Encoder & Decoder.',
            'Explore modular multiplicative inverses in the Affine Cipher tool.',
            'Experiment with fractionation and keywords in the Bifid Cipher tool.',
            'Step through authentic rotor double-stepping in the Enigma Machine simulator.',
            'Hide text in 5-bit binary symbols with Bacon’s Cipher.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Guía de Cifrados — Tipos, Historia y Cómo Funcionan los Cifrados | rot-13.com',
      metaDescription:
        'Guía informativa completa sobre cifrados: César, Afín, Vigenère, Enigma, ROT13, Bacon, A1Z26, sustitución alfabética y cifrado de rieles.',
      metaKeywords:
        'cifrados, tipos de cifrados, cifrado César, cifrado Afín, cifrado Vigenère, máquina Enigma, ROT13, cifrado Bacon, A1Z26, cifrado de rieles',
      h1: 'Guía de Cifrados',
      subtitle: 'Tipos, historia y funcionamiento de los cifrados clásicos',
      intro:
        'Un cifrado es un método estructurado para transformar información legible en una forma oscurecida de modo que su significado permanezca oculto para cualquier persona que no posea el método o la clave secreta. Durante miles de años, desde los despachos romanos sellados con cera y las cartas diplomáticas del Renacimiento hasta las máquinas rotor electromecánicas de la Segunda Guerra Mundial, los cifrados han dado forma a la guerra, el comercio, la literatura y la informática moderna. Esta guía educativa explica las principales familias de cifrados clásicos, cómo funcionan, por qué finalmente se rompieron y cómo se conectan con las herramientas interactivas de nuestro pipeline de cifrado.',
      ctaText: '¿Quieres probar a codificar o decodificar texto tú mismo?',
      ctaLinkLabel: 'Abrir el Pipeline de Cifrado →',
      sections: [
        {
          heading: '¿Qué es un cifrado?',
          paragraphs: [
            'En esencia, un cifrado toma una entrada legible llamada texto plano y la transforma en una salida oscurecida llamada texto cifrado utilizando un procedimiento bien definido conocido como algoritmo. La mayoría de los cifrados también se basan en una clave: una pieza de información secreta (como un desplazamiento numérico, una palabra clave, una permutación de cuadrícula o cableado de rotores) que rige la transformación exacta. El destinatario autorizado invierte el proceso con la clave correspondiente, un paso llamado descifrado o decodificación.',
            'Los cifrados clásicos no deben confundirse con códigos o codificaciones. Un código sustituye palabras o frases enteras mediante un código compartido previamente (por ejemplo, reemplazar "attack at dawn" por "BLUE JAY"). Una codificación como Base64 o UTF-8 convierte los datos en un formato seguro para el transporte sin ningún objetivo de secreto. Un cifrado, por el contrario, opera matemática o estructuralmente sobre caracteres individuales, pares de letras o bytes.',
          ],
          table: {
            headers: ['Familia', 'Qué hace', 'Ejemplos clásicos', 'Debilidad típica'],
            rows: [
              ['Sustitución monoalfabética', 'Reemplaza cada letra de forma consistente con un sustituto fijo.', 'César, ROT13, Atbash, Afín, A1Z26', 'Conserva las frecuencias de una sola letra'],
              ['Sustitución polialfabética', 'Cambia el alfabeto de sustitución a lo largo del mensaje utilizando una clave.', 'Vigenère, Beaufort, Autokey, Enigma', 'Longitud de clave repetida o fallos mecánicos'],
              ['Transposición', 'Conserva las letras originales pero reorganiza sus posiciones.', 'Rail fence, cifrado de ruta, transposición columnar', 'Anagramas del lenguaje y estadísticas de letras'],
              ['Cuadrícula fraccionadora', 'Divide las letras en coordenadas, las baraja y las recombina.', 'Cuadrado de Polibio, Bifid, Trifid, ADFGX', 'Análisis de dígrafos/trígrafos y búsqueda moderna'],
            ],
          },
        },
        {
          heading: 'Sustitución monoalfabética: César, ROT13, Atbash y Afín',
          paragraphs: [
            'El cifrado César es uno de los primeros cifrados de sustitución documentados, desplazando cada letra latina hacia adelante por un desplazamiento fijo entre 1 y 25. Su descendiente moderno más famoso es ROT13, que fija el desplazamiento en 13 para que aplicar el cifrado dos veces restaure el texto original. El cifrado Atbash refleja el alfabeto de principio a fin (A ↔ Z, B ↔ Y).',
            'El cifrado Afín generaliza tanto César como Atbash con la fórmula lineal modular E(x) = (a·x + b) mod 26. Establecer a = 1 recupera César; establecer a = 25, b = 25 recupera Atbash. Aunque Afín introduce multiplicación, sigue siendo monoalfabético: solo hay 312 claves posibles, y cada ocurrencia de E en el texto plano se asigna a la misma letra en el texto cifrado.',
          ],
          callout: { title: 'Ejemplo: Desplazamiento César de 3', body: 'Texto plano: HELLO WORLD  →  Texto cifrado: KHOOR ZRUOG (cada letra se mueve 3 lugares adelante)' },
        },
        {
          heading: 'Análisis de frecuencias: cómo se rompen los cifrados de sustitución',
          paragraphs: [
            'En el siglo IX d. C., el polímata árabe Al-Kindi escribió uno de los primeros tratados sobre criptoanálisis, introduciendo el análisis de frecuencias. Cada idioma natural tiene una huella dactilar estadística característica. En la prosa inglesa típica, la E aparece aproximadamente el 12,7 % de las veces, seguida de T (9,1 %), A (8,2 %), O (7,5 %) e I (7,0 %), mientras que letras como Q, X y Z son raras.',
            'Como una sustitución monoalfabética nunca oculta la frecuencia con la que se repite cada símbolo, un analista simplemente cuenta las frecuencias de las letras del texto cifrado, compara los picos con las distribuciones de idiomas conocidos, inspecciona palabras cortas comunes (como THE y AND) y recupera todo el mapeo sin adivinar la clave.',
          ],
        },
        {
          heading: 'Cifrados polialfabéticos y máquinas rotor históricas',
          paragraphs: [
            'Para vencer el análisis de frecuencias sencillo, los criptógrafos desarrollaron cifrados polialfabéticos como el cifrado Vigenère, que aplica una palabra clave repetida para alternar entre varios desplazamientos César. Durante siglos, Vigenère se apodó "le chiffre indéchiffrable" (el cifrado indescifrable) hasta que Charles Babbage y Friedrich Kasiski descubrieron cómo detectar secuencias repetidas de texto cifrado y deducir la longitud de la palabra clave.',
            'En el siglo XX, las máquinas rotor electromecánicas automatizaron la sustitución polialfabética a una escala sin precedentes. La máquina Enigma alemana combinaba un clavijero (Steckerbrett), tres o cuatro ruedas alámbricas giratorias y un reflector para que el alfabeto de sustitución cambiara en cada pulsación de tecla. A pesar de un espacio de claves astronómico, matemáticos polacos y criptoanalistas británicos en Bletchley Park aprovecharon claves repetidas, hábitos de los operadores y la regla del reflector de que ninguna letra podía cifrarse a sí misma.',
          ],
        },
        {
          heading: 'Transposición, fraccionamiento y esteganografía',
          paragraphs: [
            'En lugar de reemplazar letras, los cifrados de transposición (como los cifrados de rieles y de transposición columnar) desordenan el orden de las letras. Combinar sustitución y transposición produce un cifrado producto, un concepto fundamental que aún se refleja en los cifrados por bloque modernos como AES. Los cifrados fraccionadores como el cifrado Bifid de Félix Delastelle logran un efecto similar con lápiz y papel asignando letras a coordenadas de Polibio de 5×5 e intercalando filas y columnas.',
            'Finalmente, los cifrados esteganográficos como el cifrado biliteral de Francis Bacon de 1605 ocultan la propia existencia de un mensaje. Al codificar cada letra como un patrón binario de 5 bits de dos símbolos (A/B u 0/1) escondido dentro de diferencias sutiles de tipografía, un despacho secreto puede viajar dentro de una carta impresa aparentemente inofensiva.',
          ],
        },
        {
          heading: 'Por qué los cifrados clásicos siguen siendo importantes hoy',
          paragraphs: [
            'Ningún cifrado clásico proporciona seguridad en el mundo real contra las computadoras modernas, sin embargo, estudiarlos sigue siendo esencial. Todos los conceptos utilizados en la criptografía moderna: sustitución, permutación, confusión, difusión, análisis de espacio de claves y ataques estadísticos, se originaron en el diseño de cifrados clásicos. Explorar estos algoritmos históricos de forma práctica desarrolla la intuición sobre por qué los sistemas modernos se basan en estándares rigurosamente evaluados como AES-GCM, ChaCha20-Poly1305 y SHA-256.',
          ],
          bullets: [
            'Prueba desplazamientos autos inversos con nuestro Codificador y Decodificador ROT13.',
            'Explora inversos multiplicativos modulares en la herramienta Cifrado Afín.',
            'Experimenta con fraccionamiento y palabras clave en la herramienta Cifrado Bifid.',
            'Recorre el doble avanzamiento de rotores auténtico en el simulador de máquina Enigma.',
            'Oculta texto en símbolos binarios de 5 bits con el Cifrado de Bacon.',
          ],
        },
      ],
    },
    ja: {
      metaTitle: '暗号ガイド — 種類・歴史・仕組み | rot-13.com',
      metaDescription: 'シーザー暗号、アフィン暗号、ヴィジュネル暗号、エニグマ、ROT13、ベーコン暗号、A1Z26、アルファベット置換、レールフェンス暗号の完全な情報ガイド。',
      metaKeywords: '暗号, 暗号の種類, シーザー暗号, アフィン暗号, ヴィジュネル暗号, エニグマ, ROT13, ベーコン暗号, A1Z26, レールフェンス暗号',
      h1: '暗号ガイド',
      subtitle: '古典暗号の種類、歴史、仕組み',
      intro:
        '暗号とは、読み取り可能な情報を隠蔽された形に変換し、方法や秘密鍵を持たない者から意味を隠すための構造化された手法です。何千年もの間、蝋封のローマの書簡やルネサンス期の外交書簡、第二次世界大戦の電機式ローター機に至るまで、暗号は戦争、商業、文学、現代コンピュータ科学を形作ってきました。この教育ガイドでは、主要な古典暗号の系統、その仕組み、なぜ最終的に破られ、そしてどのように暗号パイプライン内のインタラクティブツールとつながっているかを説明します。',
      ctaText: '実際に暗号化・復号を試してみませんか？',
      ctaLinkLabel: '暗号パイプラインを開く →',
      sections: [
        {
          heading: '暗号とは何か？',
          paragraphs: [
            '本質的に、暗号は平文と呼ばれる読み取り可能な入力を取り、アルゴリズムと呼ばれる明確に定義された手順を用いて、暗号文と呼ばれる隠蔽された出力に変換します。ほとんどの暗号はまた、鍵（数値シフト、キーワード、グリッド順列、ローター配線などの秘密情報）に依存し、正確な変換を規定します。権限を持つ受信者は一致する鍵を用いてプロセスを逆転させ、この手順を復号またはデコードと呼びます。',
            '古典暗号はコードやエンコーディングと混同すべきではありません。コードは事前に共有されたコードブックを用いて単語やフレーズ全体を置換します（例えば "attack at dawn" を "BLUE JAY" に置換するなど）。Base64やUTF-8のようなエンコーディングは、秘匿の目標なくデータを転送可能な形式に変換します。それに対し暗号は、数学的または構造的に個々の文字、文字ペア、バイトに対して動作します。',
          ],
          table: {
            headers: ['系統', '仕組み', '代表例', '典型的な弱点'],
            rows: [
              ['単一換字式暗号', '各文字を一貫して一つの固定された置換文字に置き換える。', 'シーザー、ROT13、アトバッシュ、アフィン、A1Z26', '単一文字の頻度を保持する'],
              ['多重換字式暗号', '鍵を用いてメッセージ全体にわたって換字アルファベットを変更する。', 'ヴィジュネル、ボーフォート、オートキー、エニグマ', '鍵の繰り返し長さまたは機械的な欠陥'],
              ['転置式暗号', '元の文字をそのままに、位置を並べ替える。', 'レールフェンス暗号、経路暗号、列転置', '言語アナグラムと文字統計'],
              ['分数グリッド', '文字を座標に分割し、シャッフルして再結合する。', 'ポリュビオスの方陣、ビフィド、トライフィド、ADFGX', '二重字/三重字分析と現代検索'],
            ],
          },
        },
        {
          heading: '単一換字式暗号：シーザー、ROT13、アトバッシュ、アフィン',
          paragraphs: [
            'シーザー暗号は、最も初期に記録された置換式暗号の一つで、各ラテン文字を1から25の間の固定オフセットだけ前にシフトします。その最も有名な現代の子孫はROT13で、シフトを13に固定し、暗号を二度適用すると元のテキストに戻ります。アトバッシュ暗号はアルファベットを前後で鏡像化します（A ↔ Z, B ↔ Y）。',
            'アフィン暗号は線形モジュラー式 E(x) = (a·x + b) mod 26 を用いてシーザーとアトバッシュの両方を一般化します。a = 1 を設定するとシーザーが得られ、a = 25, b = 25 を設定するとアトバッシュが得られます。アフィンは乗法を導入しますが、単一換字式のままです：可能な鍵はわずか312通りであり、平文内のEのすべての出現は暗号文内の正確に同じ文字にマッピングされます。',
          ],
          callout: { title: '例：シーザー3文字シフト', body: '平文: HELLO WORLD  →  暗号文: KHOOR ZRUOG（各文字を3つ前に移動）' },
        },
        {
          heading: '頻度分析：置換式暗号がどのように破られるか',
          paragraphs: [
            '9世紀、アラブの博学者アル＝キンディは、頻度分析を導入した暗号解読の最も初期の論文の一つを執筆しました。すべての自然言語には特徴的な統計的フィンガープリントがあります。典型的な英語の散文では、Eが約12.7%の頻度で現れ、続いてT（9.1%）、A（8.2%）、O（7.5%）、I（7.0%）であり、Q、X、Zのような文字は稀です。',
            '単一換字式暗号は各シンボルがどのくらい繰り返されるかを決して隠さないため、解読者は単に暗号文の文字頻度を数え、既知の言語分布とピークを照合し、THEやANDのような一般的な短い単語を調べ、鍵を推測することなく全体のマッピングを回復します。',
          ],
        },
        {
          heading: '多重換字式暗号と歴史的ローター機械',
          paragraphs: [
            '単純な頻度分析を打ち破るため、暗号学者は複数のシーザーシフトをサイクルさせる繰り返しキーワードを適用するヴィジュネル暗号などの多重換字式暗号を開発しました。ヴィジュネルは、"le chiffre indéchiffrable"（解読不可能な暗号）と何世紀にもわたって呼ばれていましたが、チャールズ・バベッジとフリードリヒ・カシスキが暗号文内の繰り返しシーケンスを検出しキーワード長を推定する方法を発見しました。',
            '20世紀、電機式ローター機械が前例のない規模で多重換字式代替を自動化しました。ドイツのエニグマ機はプラグボード（Steckerbrett）、3つまたは4つの回転配線ホイール、反射板を組み合わせ、キープレスごとに換字アルファベットを変更しました。天文数字的な鍵空間にもかかわらず、ポーランドの数学者とブレッチレイ・パークの英国解読者は、繰り返し鍵、オペレーターの習慣、そしてどの文字もそれ自身に暗号化できないという反射板ルールを悪用しました。',
          ],
        },
        {
          heading: '転置、分数化、ステガノグラフィ',
          paragraphs: [
            '文字を置換する代わりに、転置式暗号（レールフェンス暗号や列転置式暗号など）は文字の順序を混乱させます。代替と転置を組み合わせると積層暗号が生まれます。これは現代のブロック暗号（AESなど）にも反映されている基礎的な概念です。フェリックス・デラステルのビフィド暗号のような分数化暗号は、5×5ポリュビオス座標に文字をマッピングし、行と列をインターリーブすることで、鉛筆と紙で同様の効果を達成します。',
            '最後に、フランシス・ベーコンの1605年バイリテラル暗号のようなステガノグラフィ暗号は、メッセージの存在そのものを隠蔽します。各文字を2種類のシンボル（A/Bまたは0/1）の5ビットバイナリパターンとしてエンコードし、微妙な書体の違いの中に隠すことで、秘密の文書は一見無害な印刷文字の中を旅することができます。',
          ],
        },
        {
          heading: 'なぜ古典暗号が今日も重要なのか',
          paragraphs: [
            'いかなる古典暗号も現代コンピュータに対する実世界のセキュリティを提供しませんが、それらを研究することは依然として不可欠です。現代暗号で使用されるすべての概念（代替、置換、混乱、拡散、鍵空間分析、統計攻撃）は古典暗号の設計に起源を持ちます。これらの歴史的アルゴリズムを実際に探求することで、なぜ現代システムがAES-GCM、ChaCha20-Poly1305、SHA-256のような厳格に検証された標準に依存するのかの直感が養われます。',
          ],
          bullets: [
            'ROT13エンコーダー＆デコーダーで自己逆シフトを試してみてください。',
            'アフィン暗号ツールでモジュラ乗法逆元を探索してください。',
            'ビフィド暗号ツールで分数化とキーワードを実験してください。',
            'エニグマ機シミュレーターで本物のローター二重ステッピングを段階的に追跡してください。',
            'ベーコン暗号でテキストを5ビットバイナリシンボルに隠してください。',
          ],
        },
      ],
    },
    zh: {
      metaTitle: '密码指南 — 类型、历史与工作原理 | rot-13.com',
      metaDescription: '关于凯撒密码、仿射密码、维吉尼亚密码、恩尼格玛、ROT13、培根密码、A1Z26、字母替换和栅栏密码的完整科普指南。',
      metaKeywords: '密码指南, 密码类型, 凯撒密码, 仿射密码, 维吉尼亚密码, 恩尼格玛密码机, rot13, 培根密码, A1Z26, 栅栏密码',
      h1: '密码指南',
      subtitle: '古典密码的类型、历史与工作原理',
      intro:
        '密码是一种结构化的方法，将可读信息转换为隐蔽形式，使其含义对不具备方法或密钥的人隐藏。数千年来，从蜡封的罗马公文和文艺复兴时期的外交信件，到第二次世界大战的电机式转子机器，密码塑造了战争、商业、文学和现代计算机科学。本科普指南介绍主要古典密码家族、其运作方式、为何最终被破解，以及它们如何与我们密码管道中的交互式工具相连接。',
      ctaText: '想亲自体验加密与解密吗？',
      ctaLinkLabel: '打开密码管道 →',
      sections: [
        {
          heading: '什么是密码？',
          paragraphs: [
            '从本质上讲，密码将称为明文的可读输入，通过一种称为算法的明确定义的程序，转换为称为密文的隐蔽输出。大多数密码还依赖于密钥（一种秘密信息，如数值移位、关键字、网格置换或转子布线）来控制确切的转换。授权接收者使用匹配的密钥逆转该过程，这一步骤称为解密或解码。',
            '古典密码不应与密码本或编码混淆。密码本使用预共享的密码本替换整个单词或短语（例如，将 "attack at dawn" 替换为 "BLUE JAY"）。Base64 或 UTF-8 之类的编码将数据转换为传输安全的格式，不带有任何保密目标。相比之下，密码在单个字符、字母对或字节上进行数学或结构性操作。',
          ],
          table: {
            headers: ['家族', '原理', '代表密码', '典型弱点'],
            rows: [
              ['单表替换密码', '将每个字母始终替换为一个固定的替代字母。', '凯撒、ROT13、阿特巴什、仿射、A1Z26', '保留单字母频率'],
              ['多表替换密码', '使用密钥在整个消息中更换替换字母表。', '维吉尼亚、博福特、自动密钥、恩尼格玛', '重复密钥长度或机械缺陷'],
              ['置换密码', '保留原始字母，但重新排列其位置。', '栅栏密码、路径密码、列置换密码', '语言重排和字母统计'],
              ['分数网格', '将字母分割为坐标，打乱并重新组合。', '波利比奥斯方阵、比菲德、特里菲德、ADFGX', '双字母/三字母分析和现代搜索'],
            ],
          },
        },
        {
          heading: '单表替换：凯撒、ROT13、阿特巴什与仿射',
          paragraphs: [
            '凯撒密码是最早有记录的替换式密码之一，将每个拉丁字母向前固定偏移 1 到 25 位。其最著名的现代后代是 ROT13，将偏移量固定为 13，因此应用两次即可恢复原文。阿特巴什密码将字母表从前到后镜像（A ↔ Z，B ↔ Y）。',
            '仿射密码使用线性模组公式 E(x) = (a·x + b) mod 26 来推广凯撒和阿特巴什。设置 a = 1 得到凯撒；设置 a = 25，b = 25 得到阿特巴什。尽管仿射引入了乘法，它仍然是单表替换：只有 312 个可能的密钥，明文中每个 E 的出现都映射到密文中的完全相同的字母。',
          ],
          callout: { title: '示例：凯撒偏移 3 位', body: '明文: HELLO WORLD  →  密文: KHOOR ZRUOG（每个字母向前移动 3 位）' },
        },
        {
          heading: '频率分析：替换式密码如何被破解',
          paragraphs: [
            '9世纪，阿拉伯博学者 Al-Kindi 撰写了最早的密码分析论文之一，引入了频率分析。每种自然语言都有一个特征统计指纹。在典型的英文散文中，E 出现的频率约为 12.7%，其次是 T（9.1%）、A（8.2%）、O（7.5%）和 I（7.0%），而 Q、X、Z 等字母则很少见。',
            '由于单表替换从不隐藏每个符号重复出现的频率，分析人员只需计算密文字母频率，将峰值与已知语言分布相匹配，检查常见的短单词（如 THE 和 AND），即可在不猜测密钥的情况下恢复完整映射。',
          ],
        },
        {
          heading: '多表替换与历史转子机器',
          paragraphs: [
            '为了击败简单的频率分析，密码学家开发了多表替换密码，例如维吉尼亚密码，它应用重复关键词来循环多个凯撒偏移。几个世纪以来，维吉尼亚被称为 "le chiffre indéchiffrable"（不可破译的密码），直到查尔斯·巴贝奇和弗里德里希·卡西斯基发现如何检测密文中的重复序列并推导关键词长度。',
            '20世纪，电机式转子机器以空前的规模自动化了多表替换。德国恩尼格玛机结合了接线板（Steckerbrett）、三个或四个带线的旋转轮和反射器，使得替换字母表在每次按键时都改变。尽管密钥空间天文数字般巨大，但波兰数学家和布莱切利公园的英国密码破解者利用了重复密钥、操作员习惯以及反射器规则（没有任何字母可以加密为它本身）。',
          ],
        },
        {
          heading: '置换、分数化与隐写术',
          paragraphs: [
            '置换式密码（如栅栏密码和列置换密码）不替换字母，而是打乱字母顺序。结合替换和置换可产生积乘密码——这是现代分组密码（如 AES）中仍然回响的基础概念。像费利克斯·德拉斯特尔的比菲德密码这样的分数化密码，将字母映射到 5×5 波利比奥斯坐标并交错行和列，用铅笔和纸实现类似效果。',
            '最后，像弗朗西斯·培根 1605 年的双写式密码这样的隐写密码隐藏了消息的存在本身。通过将每个字母编码为两个符号（A/B 或 0/1）的 5 位二进制模式，并隐藏在微妙的字体差异中，秘密文件可以藏在一封看似无害的印刷信中传递。',
          ],
        },
        {
          heading: '为什么古典密码今天仍然重要',
          paragraphs: [
            '没有任何古典密码能提供对现代计算机的实际安全性，但研究它们仍然至关重要。现代密码学中使用的每一个概念——替换、置换、混淆、扩散、密钥空间分析和统计攻击——都起源于古典密码设计。亲身探索这些历史算法能建立直感，理解现代系统为何依赖经过严格审查的标准，如 AES-GCM、ChaCha20-Poly1305 和 SHA-256。',
          ],
          bullets: [
            '使用我们的 ROT13 编码器和解码器尝试自反向移位。',
            '在仿射密码工具中探索模组乘法逆元。',
            '在比菲德密码工具中尝试分数化和关键词。',
            '在恩尼格玛机模拟器中逐步体验真实的转子双步进。',
            '使用培根密码将文本隐藏在 5 位二进制符号中。',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Guide des Chiffres — Types, Histoire & Fonctionnement | rot-13.com',
      metaDescription: 'Guide complet sur les chiffres : César, Affine, Vigenère, Enigma, ROT13, Bacon, A1Z26, substitution alphabétique et chiffrement par rail fence.',
      metaKeywords: 'chiffres, types de chiffres, chiffre de César, chiffre affine, chiffre de Vigenère, machine Enigma, ROT13, chiffre de Bacon, A1Z26, chiffre rail fence',
      h1: 'Guide des Chiffres',
      subtitle: 'Types, histoire et fonctionnement des chiffres classiques',
      intro:
        'Un chiffre est une méthode structurée transformant une information lisible en une forme obscurcie de sorte que son sens reste caché à quiconque ne possède ni la méthode ni la clé secrète. Pendant des milliers d’années — des dépêches romaines scellées à la cire et des lettres diplomatiques de la Renaissance aux machines à rotors électromécaniques de la Seconde Guerre mondiale — les chiffres ont façonné la guerre, le commerce, la littérature et l’informatique moderne. Ce guide éducatif explique les principales familles de chiffres classiques, comment ils fonctionnent, pourquoi ils ont finalement été brisés, et comment ils se connectent aux outils interactifs de notre pipeline de chiffrement.',
      ctaText: 'Envie de chiffrer ou déchiffrer du texte vous-même ?',
      ctaLinkLabel: 'Ouvrir le Pipeline →',
      sections: [
        {
          heading: 'Qu’est-ce qu’un chiffre ?',
          paragraphs: [
            'À la base, un chiffre prend une entrée lisible appelée texte en clair et la transforme en une sortie obscurcie appelée texte chiffré, au moyen d’une procédure bien définie appelée algorithme. La plupart des chiffres reposent également sur une clé — une information secrète (telle qu’un décalage numérique, un mot-clé, une permutation de grille ou un câblage de rotors) qui régit la transformation exacte. Le destinataire autorisé inverse le processus avec la clé correspondante, une étape appelée déchiffrement ou décodage.',
            'Les chiffres classiques ne doivent pas être confondus avec les codes ou les encodages. Un code substitue des mots ou des phrases entiers à l’aide d’un codebook pré-partagé (par exemple, remplacer "attack at dawn" par "BLUE JAY"). Un encodage comme Base64 ou UTF-8 convertit les données dans un format sûr pour le transport sans aucun objectif de secret. Un chiffre, au contraire, opère mathématiquement ou structurellement sur des caractères individuels, des paires de lettres ou des octets.',
          ],
          table: {
            headers: ['Famille', 'Principe', 'Exemples classiques', 'Faiblesse typique'],
            rows: [
              ['Substitution monoalphabétique', 'Remplace chaque lettre de manière cohérente par un substitut fixe.', 'César, ROT13, Atbash, Affine, A1Z26', 'Conserve les fréquences des lettres uniques'],
              ['Substitution polyalphabétique', 'Change l’alphabet de substitution à travers le message à l’aide d’une clé.', 'Vigenère, Beaufort, Autokey, Enigma', 'Longueur de clé répétée ou défauts mécaniques'],
              ['Transposition', "Conserve les lettres originales mais réorganise leurs positions.", 'Rail fence, chiffre par route, transposition columnare', 'Anagrammes de langue et statistiques de lettres'],
              ['Grille fractionnée', 'Découpe les lettres en coordonnées, les mélange et les recombine.', 'Carré de Polybe, Bifid, Trifid, ADFGX', 'Analyse de digrammes/trigrammes et recherche moderne'],
            ],
          },
        },
        {
          heading: 'Substitution monoalphabétique : César, ROT13, Atbash et Affine',
          paragraphs: [
            'Le chiffre de César est l’un des premiers chiffres de substitution documentés, décalant chaque lettre latine d’un décalage fixe compris entre 1 et 25. Son descendant moderne le plus célèbre est ROT13, qui fixe le décalage à 13 de sorte qu’appliquer le chiffre deux fois restaure le texte original. Le chiffre Atbash reflète l’alphabet d’avant en arrière (A ↔ Z, B ↔ Y).',
            'Le chiffre Affine généralise à la fois César et Atbash avec la formule modulaire linéaire E(x) = (a·x + b) mod 26. Définir a = 1 récupère César ; définir a = 25, b = 25 récupère Atbash. Bien qu’Affine introduise la multiplication, il reste monoalphabétique : il n’y a que 312 clés possibles, et chaque occurrence de E dans le texte en clair se mappe exactement sur la même lettre dans le texte chiffré.',
          ],
          callout: { title: 'Exemple : Décalage de César de 3', body: 'Texte en clair : HELLO WORLD  →  Texte chiffré : KHOOR ZRUOG (chaque lettre avance de 3 rangs).' },
        },
        {
          heading: 'Analyse de fréquences : comment les chiffres de substitution sont brisés',
          paragraphs: [
            'Au neuvième siècle de notre ère, le polymathe arabe Al-Kindi a écrit l’un des premiers traités de cryptanalyse, introduisant l’analyse de fréquences. Toute langue naturelle possède une empreinte statistique caractéristique. Dans une prose anglaise typique, E apparaît environ 12,7 % du temps, suivi de T (9,1 %), A (8,2 %), O (7,5 %) et I (7,0 %), tandis que des lettres comme Q, X et Z sont rares.',
            "Comme une substitution monoalphabétique ne cache jamais la fréquence de répétition de chaque symbole, un analyste compte simplement les fréquences des lettres du texte chiffré, compare les pics aux distributions de langue connues, inspecte les mots courts courants (tels que THE et AND), et récupère l’intégralité du mappage sans deviner la clé.",
          ],
        },
        {
          heading: 'Chiffres polyalphabétiques et machines à rotors historiques',
          paragraphs: [
            'Pour vaincre l’analyse de fréquences simple, les cryptographes ont développé des chiffres polyalphabétiques tels que le chiffre de Vigenère, qui applique un mot-clé répété pour faire circuler plusieurs décalages de César. Pendant des siècles, Vigenère fut surnommé "le chiffre indéchiffrable" jusqu’à ce que Charles Babbage et Friedrich Kasiski découvrent comment détecter les séquences de texte chiffré répétées et déduire la longueur du mot-clé.',
            'Au vingtième siècle, les machines à rotors électromécaniques ont automatisé la substitution polyalphabétique à une échelle sans précédent. La machine Enigma allemande combinait un tableau de connexions (Steckerbrett), trois ou quatre roues filaires rotatives, et un réflecteur de sorte que l’alphabet de substitution change à chaque frappe. Malgré un espace de clés astronomique, les mathématiciens polonais et les décrypteurs britanniques de Bletchley Park ont exploité les clés répétées, les habitudes des opérateurs, et la règle du réflecteur selon laquelle aucune lettre ne peut être chiffrée en elle-même.',
          ],
        },
        {
          heading: 'Transposition, fractionnement et stéganographie',
          paragraphs: [
            "Plutôt que de remplacer les lettres, les chiffres de transposition (tels que le chiffrement rail fence et la transposition columnare) brouillent l’ordre des lettres. Combiner substitution et transposition produit un chiffrement produit — un concept fondamental toujours présent dans les chiffrements par blocs modernes comme AES. Les chiffres à fractionnement comme le chiffre Bifid de Félix Delastelle produisent un effet similaire avec un crayon et du papier en mappant les lettres sur les coordonnées 5×5 de Polybe et en intercalant les lignes et les colonnes.",
            'Enfin, les chiffres stéganographiques tels que le chiffre bilatéral de Francis Bacon (1605) cachent l’existence même d’un message. En encodant chaque lettre comme un motif binaire de 5 bits composé de deux symboles (A/B ou 0/1) caché à l’intérieur de différences subtiles de typographie, une dépêche secrète peut voyager à l’intérieur d’une lettre imprimée apparemment inoffensive.',
          ],
        },
        {
          heading: 'Pourquoi les chiffres classiques sont encore importants aujourd’hui',
          paragraphs: [
            'Aucun chiffre classique ne fournit une sécurité réelle contre les ordinateurs modernes, mais les étudier reste essentiel. Chaque concept utilisé en cryptographie moderne — substitution, permutation, confusion, diffusion, analyse de l’espace de clés, attaques statistiques — trouve son origine dans la conception des chiffres classiques. Explorer ces algorithmes historiques de manière pratique développe l’intuition sur la raison pour laquelle les systèmes modernes reposent sur des normes rigoureusement vérifiées telles que AES-GCM, ChaCha20-Poly1305 et SHA-256.',
          ],
          bullets: [
            'Essayez les décalages auto-inverses avec notre codeur et décodeur ROT13.',
            'Explorez les inverses multiplicatifs modulaires dans l’outil Chiffre Affine.',
            'Expérimentez le fractionnement et les mots-clés dans l’outil Chiffre Bifid.',
            'Suivez le double-stepping authentique des rotors dans le simulateur de machine Enigma.',
            'Cachez du texte dans des symboles binaires de 5 bits avec le Chiffre de Bacon.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Chiffren-Leitfaden — Arten, Geschichte & Funktionsweise | rot-13.com',
      metaDescription: 'Umfassender Leitfaden zu Chiffren: Caesar, Affine, Vigenère, Enigma, ROT13, Bacon, A1Z26, alphabetische Substitution und Zaunzaun-Chiffre.',
      metaKeywords: 'chiffren, arten von chiffren, caesar chiffre, affine chiffre, vigenere, enigma, rot13, bacon chiffre, A1Z26, zaunzaun-chiffre',
      h1: 'Chiffren-Leitfaden',
      subtitle: 'Arten, Geschichte und Funktionsweise klassischer Chiffren',
      intro:
        'Eine Chiffre ist ein strukturiertes Verfahren, um lesbare Informationen in eine verschleierte Form umzuwandeln, sodass deren Bedeutung vor allen verborgen bleibt, die weder das Verfahren noch den geheimen Schlüssel besitzen. Seit Jahrtausenden — von wax-versiegelten römischen Depeschen und renaissancen diplomatischen Briefen bis hin zu elektromechanischen Rotormaschinen des Zweiten Weltkriegs — haben Chiffren Krieg, Handel, Literatur und moderne Informatik geprägt. Dieser Bildungsleitfaden erklärt die großen Familien klassischer Chiffren, wie sie funktionieren, warum sie schließlich gebrochen wurden und wie sie mit den interaktiven Tools in unserer Chiffrier-Pipeline verbunden sind.',
      ctaText: 'Möchten Sie Texte selbst kodieren oder dekodieren?',
      ctaLinkLabel: 'Chiffrier-Pipeline öffnen →',
      sections: [
        {
          heading: 'Was ist eine Chiffre?',
          paragraphs: [
            'Im Kern nimmt eine Chiffre lesbaren Input namens Klartext auf und verwandelt ihn mithilfe eines gut definierten Verfahrens, bekannt als Algorithmus, in verschleierten Output namens Geheimtext. Die meisten Chiffren stützen sich zudem auf einen Schlüssel — geheime Informationen (wie einen numerischen Versatz, ein Schlüsselwort, eine Grid-Permutation oder Rotorverkabelung), der die genaue Umwandlung regelt. Der berechtigte Empfänger kehrt den Prozess mit dem passenden Schlüssel um, ein Schritt, der als Dekodierung oder Entschlüsselung bezeichnet wird.',
            'Klassische Chiffren sollten nicht mit Codes oder Kodierungen verwechselt werden. Ein Code ersetzt ganze Wörter oder Phrasen mittels eines vorab geteilten Codebuchs (z. B. „attack at dawn“ durch „BLUE JAY“ ersetzen). Eine Kodierung wie Base64 oder UTF-8 wandelt Daten in ein transport-sicheres Format ohne jedes Geheimnisziel um. Eine Chiffre hingegen operiert mathematisch oder strukturell auf einzelnen Zeichen, Buchstabenpaaren oder Bytes.',
          ],
          table: {
            headers: ['Familie', 'Wirkungsweise', 'Klassische Beispiele', 'Typische Schwäche'],
            rows: [
              ['Monoalphabetische Substitution', 'Ersetzt jeden Buchstaben konsistent durch einen festen Ersatz.', 'Caesar, ROT13, Atbash, Affine, A1Z26', 'Erhält Einzelbuchstaben-Häufigkeiten'],
              ['Polyalphabetische Substitution', 'Ändert das Substitutionsalphabet über die Nachricht hinweg unter Verwendung eines Schlüssels.', 'Vigenère, Beaufort, Autokey, Enigma', 'Wiederholte Schlüssellänge oder mechanische Mängel'],
              ['Transposition', 'Behält die ursprünglichen Buchstaben bei, ordnet aber ihre Positionen um.', 'Zaunzaun-Chiffre, Routen-Chiffre, Spaltentransposition', 'Sprach-Anagrammierung und Buchstabenstatistik'],
              ['Bruchteil-Grid', 'Teilt Buchstaben in Koordinaten auf, mischt sie und setzt sie wieder zusammen.', 'Polybius-Quadrat, Bifid, Trifid, ADFGX', 'Digraph-/Trigraph-Analyse und moderne Suche'],
            ],
          },
        },
        {
          heading: 'Monoalphabetische Substitution: Caesar, ROT13, Atbash und Affine',
          paragraphs: [
            'Der Caesar-Chiffre ist einer der frühesten dokumentierten Substitutionschiffren, der jeden lateinischen Buchstaben um einen festen Versatz zwischen 1 und 25 nach vorne verschiebt. Sein berühmtester moderner Nachkomme ist ROT13, der den Versatz auf 13 festlegt, sodass eine doppelte Anwendung des Chiffres den ursprünglichen Text wiederherstellt. Der Atbash-Chiffre spiegelt das Alphabet von vorne nach hinten wider (A ↔ Z, B ↔ Y).',
            'Der Affine-Chiffre verallgemeinert sowohl Caesar als auch Atbash mit der linearen modularen Formel E(x) = (a·x + b) mod 26. Setzt man a = 1, erhält man Caesar; setzt man a = 25, b = 25, erhält man Atbash. Obwohl Affine Multiplikation einführt, bleibt es monoalphabetisch: Es gibt nur 312 mögliche Schlüssel, und jedes Vorkommen von E im Klartext wird auf denselben Buchstaben im Geheimtext abgebildet.',
          ],
          callout: { title: 'Beispiel: Caesar-Verschiebung von 3', body: 'Klartext: HELLO WORLD  →  Geheimtext: KHOOR ZRUOG (jeder Buchstabe rückt 3 Stellen vor)' },
        },
        {
          heading: 'Häufigkeitsanalyse: Wie Substitutionschiffren gebrochen werden',
          paragraphs: [
            'Im neunten Jahrhundert n. Chr. schrieb der arabische Universalgelehrte Al-Kindi einen der frühesten Abhandlungen über Kryptoanalyse und führte die Häufigkeitsanalyse ein. Jede natürliche Sprache hat einen charakteristischen statistischen Fingerabdruck. In typischer englischer Prosa kommt E etwa 12,7 % der Zeit vor, gefolgt von T (9,1 %), A (8,2 %), O (7,5 %) und I (7,0 %), während Buchstaben wie Q, X und Z selten sind.',
            'Da eine monoalphabetische Substitution nie verbirgt, wie oft jedes Symbol vorkommt, zählt ein Analyst einfach die Buchstabenhäufigkeiten des Geheimtextes, stimmt Spitzen mit bekannten Sprachverteilungen ab, untersucht häufige kurze Wörter (wie THE und AND) und stellt die gesamte Zuordnung ohne Schlüsselraterei wieder her.',
          ],
        },
        {
          heading: 'Polyalphabetische Chiffren und historische Rotormaschinen',
          paragraphs: [
            'Um einfache Häufigkeitsanalyse zu besiegen, entwickelten Kryptographen polyalphabetische Chiffren wie den Vigenère-Chiffre, der ein wiederholtes Schlüsselwort anwendet, um durch mehrere Caesar-Verschiebungen zu zyklieren. Jahrhunderte lang wurde Vigenère als „le chiffre indéchiffrable“ (der unknackbar Chiffre) bezeichnet, bis Charles Babbage und Friedrich Kasiski entdeckten, wie man wiederholte Geheimtextsequenzen erkennt und die Schlüsselwortlänge ableitet.',
            'Im zwanzigsten Jahrhundert automatisierten elektromechanische Rotormaschinen polyalphabetische Substitution in beispiellosem Ausmaß. Die deutsche Enigma-Maschine kombinierte ein Steckerbrett, drei oder vier rotierende verdrahtete Räder und einen Umkehrwalze, sodass das Substitutionsalphabet bei jeder Tasteneingabe änderte. Trotz eines astronomischen Schlüsselraums nutzten polnische Mathematiker und britische Codebreaker in Bletchley Park wiederholte Schlüssel, Bedienergewohnheiten und die Umkehrwalzen-Regel, dass kein Buchstabe auf sich selbst verschlüsselt werden kann.',
          ],
        },
        {
          heading: 'Transposition, Fraktionierung und Steganographie',
          paragraphs: [
            'Anstatt Buchstaben zu ersetzen, durcheinander bringen Transpositionschiffren (wie der Zaunzaun-Chiffre und die Spaltentransposition) die Buchstabenreihenfolge. Die Kombination von Substitution und Transposition ergibt ein Produktchiffre — ein grundlegendes Konzept, das noch in modernen Blockchiffren wie AES nachhallt. Bruchteilungs-Chiffren wie Félix Delastelles Bifid-Chiffre erzielen einen ähnlichen Effekt mit Stift und Papier, indem sie Buchstaben auf 5×5 Polybius-Koordinaten abbilden und Zeilen und Spalten verflechten.',
            'Schließlich verschleiern steganografische Chiffren wie Francis Bacons Chiffre von 1605 die bloße Existenz einer Nachricht. Indem jeder Buchstabe als 5-Bit-Binärmuster aus zwei Symbolen (A/B oder 0/1) in subtile Schriftartunterschiede eingebettet kodiert wird, kann eine geheime Depesche in einem scheinbar harmlosen gedruckten Brief reisen.',
          ],
        },
        {
          heading: 'Warum klassische Chiffren heute noch wichtig sind',
          paragraphs: [
            'Kein klassischer Chiffre bietet wirkliche Sicherheit gegen moderne Computer, dennoch ist ihr Studium unerlässlich. Jedes Konzept der modernen Kryptographie — Substitution, Permutation, Verwirrung, Diffusion, Schlüsselraumanalyse und statistische Angriffe — stammt aus dem klassischen Chiffre-Design. Diese historischen Algorithmen praktisch zu erforschen, baut Intuition dafür auf, warum moderne Systeme auf streng geprüften Standards wie AES-GCM, ChaCha20-Poly1305 und SHA-256 basieren.',
          ],
          bullets: [
            'Probieren Sie selbstinverse Verschiebungen mit unserem ROT13-Encoder-&-Decoder aus.',
            'Erkunden Sie modulare multiplikative Inverse im Affine-Chiffre-Tool.',
            'Experimentieren Sie mit Bruchteilung und Schlüsselwörtern im Bifid-Chiffre-Tool.',
            'Gehen Sie authentisches Rotor-Doppelstepping im Enigma-Maschinen-Simulator durch.',
            'Verstecken Sie Text in 5-Bit-Binärsymbolen mit Bacons Chiffre.',
          ],
        },
      ],
    },
    pt: {
      metaTitle: 'Guia de Cifras — Tipos, História e Como Funcionam as Cifras | rot-13.com',
      metaDescription: 'Guia informativo completo sobre cifras: César, Afim, Vigenère, Enigma, ROT13, Bacon, A1Z26, substituição alfabética e cifra de transposição.',
      metaKeywords: 'cifras, tipos de cifras, cifra de César, cifra afim, cifra de Vigenère, máquina Enigma, ROT13, cifra de Bacon, A1Z26, cifra de transposição',
      h1: 'Guia de Cifras',
      subtitle: 'Tipos, história e funcionamento das cifras clássicas',
      intro:
        'Uma cifra é um método estruturado para transformar informações legíveis em uma forma obscurecida de modo que seu significado permaneça oculto para quem não possui o método ou a chave secreta. Durante milhares de anos — de despachos romanos lacrados com cera e cartas diplomáticas do Renascimento até as máquinas rotor eletromecânicas da Segunda Guerra Mundial — as cifras moldaram guerra, comércio, literatura e ciência da computação moderna. Este guia educativo explica as principais famílias de cifras clássicas, como funcionam, por que foram eventualmente quebradas e como se conectam às ferramentas interativas dentro do nosso pipeline de cifras.',
      ctaText: 'Quer testar codificar ou decodificar texto agora?',
      ctaLinkLabel: 'Abrir o Pipeline →',
      sections: [
        {
          heading: 'O que é uma cifra?',
          paragraphs: [
            'No cerne, uma cifra pega uma entrada legível chamada texto puro e a transforma em uma saída obscurecida chamada texto cifrado usando um procedimento bem definido conhecido como algoritmo. A maioria das cifras também depende de uma chave — uma informação secreta (como um deslocamento numérico, uma palavra-chave, uma permutação de grade ou fiação de rotores) que rege a transformação exata. O destinatário autorizado inverte o processo com a chave correspondente, uma etapa chamada decriptação ou decodificação.',
            'Cifras clássicas não devem ser confundidas com códigos ou codificações. Um código substitui palavras ou frases inteiras usando um codebook pré-compartilhado (por exemplo, substituindo "attack at dawn" por "BLUE JAY"). Uma codificação como Base64 ou UTF-8 converte dados em um formato seguro para transporte sem qualquer objetivo de sigilo. Uma cifra, por outro lado, opera matemática ou estruturalmente em caracteres individuais, pares de letras ou bytes.',
          ],
          table: {
            headers: ['Família', 'O que faz', 'Exemplos clássicos', 'Fraqueza típica'],
            rows: [
              ['Substituição monoalfabética', 'Substitui cada letra de forma consistente por um substituto fixo.', 'César, ROT13, Atbash, Afim, A1Z26', 'Preserva frequências de uma única letra'],
              ['Substituição polialfabética', 'Muda o alfabeto de substituição ao longo da mensagem usando uma chave.', 'Vigenère, Beaufort, Autokey, Enigma', 'Comprimento de chave repetida ou falhas mecânicas'],
              ['Transposição', 'Mantém as letras originais, mas reorganiza suas posições.', 'Rail fence, cifra de rota, transposição colunar', 'Anagramas de linguagem e estatísticas de letras'],
              ['Grade fracionada', 'Divide letras em coordenadas, as embaralha e as recombina.', 'Quadrado de Polibio, Bifid, Trifid, ADFGX', 'Análise de dígrafo/trígrafo e busca moderna'],
            ],
          },
        },
        {
          heading: 'Substituição monoalfabética: César, ROT13, Atbash e Afim',
          paragraphs: [
            'A Cifra de César está entre as primeiras cifras de substituição documentadas, deslocando cada letra latina para frente por um deslocamento fixo entre 1 e 25. Seu descendente moderno mais famoso é o ROT13, que fixa o deslocamento em 13 para que aplicar a cifra duas vezes restaure o texto original. A Cifra Atbash espelha o alfabeto da frente para trás (A ↔ Z, B ↔ Y).',
            'A Cifra Afim generaliza tanto César quanto Atbash com a fórmula linear modular E(x) = (a·x + b) mod 26. Definir a = 1 recupera César; definir a = 25, b = 25 recupera Atbash. Embora a Afim introduza multiplicação, ela permanece monoalfabética: há apenas 312 chaves possíveis, e cada ocorrência de E no texto puro mapeia para exatamente a mesma letra no texto cifrado.',
          ],
          callout: { title: 'Exemplo: Deslocamento de César de 3', body: 'Texto puro: HELLO WORLD  →  Texto cifrado: KHOOR ZRUOG (cada letra se move 3 posições para frente)' },
        },
        {
          heading: 'Análise de frequências: como cifras de substituição são quebradas',
          paragraphs: [
            'No século IX d.C., o polímata árabe Al-Kindi escreveu um dos primeiros tratados sobre criptoanálise, introduzindo a análise de frequências. Toda língua natural tem uma impressão digital estatística característica. Na prosa inglesa típica, E aparece cerca de 12,7% do tempo, seguido por T (9,1%), A (8,2%), O (7,5%) e I (7,0%), enquanto letras como Q, X e Z são raras.',
            'Como uma substituição monoalfabética nunca esconde com que frequência cada símbolo se repete, um analista simplesmente conta as frequências de letras do texto cifrado, combina picos com distribuições de língua conhecidas, inspeciona palavras curtas comuns (como THE e AND) e recupera todo o mapeamento sem adivinhar a chave.',
          ],
        },
        {
          heading: 'Cifras polialfabéticas e máquinas rotor históricas',
          paragraphs: [
            'Para derrotar a análise de frequências simples, criptógrafos desenvolveram cifras polialfabéticas como a Cifra de Vigenère, que aplica uma palavra-chave repetida para alternar entre vários deslocamentos de César. Por séculos, Vigenère foi apelidado de "le chiffre indéchiffrable" (a cifra indescritível) até que Charles Babbage e Friedrich Kasiski descobriram como detectar sequências repetidas de texto cifrado e deduzir o comprimento da palavra-chave.',
            'No século XX, máquinas rotor eletromecânicas automatizaram a substituição polialfabética em escala sem precedentes. A máquina Enigma alemã combinava um painel de conexões (Steckerbrett), três ou quatro rodas com fio giratórias e um refletor de modo que o alfabeto de substituição mudasse a cada tecla pressionada. Apesar de um espaço de chaves astronômico, matemáticos poloneses e quebra-códigos britânicos em Bletchley Park exploraram chaves repetidas, hábitos de operadores e a regra do refletor de que nenhuma letra poderia ser criptografada para si mesma.',
          ],
        },
        {
          heading: 'Transposição, fracionamento e esteganografia',
          paragraphs: [
            'Em vez de substituir letras, cifras de transposição (como as cifras de rail fence e transposição colunar) embaralham a ordem das letras. Combinar substituição e transposição produz um cifra produto — um conceito fundamental ainda ecoado em cifras de bloco modernas como AES. Cifras fracionadas como a Cifra Bifid de Félix Delastelle conseguem um efeito semelhante com lápis e papel mapeando letras para coordenadas 5×5 de Políbio e intercalando linhas e colunas.',
            'Por fim, cifras esteganográficas como a Cifra Biliteral de Francis Bacon de 1605 ocultam a própria existência de uma mensagem. Codificando cada letra como um padrão binário de 5 bits de dois símbolos (A/B ou 0/1) escondido dentro de diferenças sutis de tipografia, um despacho secreto pode viajar dentro de uma carta impressa aparentemente inofensiva.',
          ],
        },
        {
          heading: 'Por que as cifras clássicas ainda importam hoje',
          paragraphs: [
            'Nenhuma cifra clássica fornece segurança no mundo real contra computadores modernos, mas estudá-las continua essencial. Todos os conceitos usados na criptografia moderna — substituição, permutação, confusão, difusão, análise de espaço de chaves e ataques estatísticos — se originaram no design de cifras clássicas. Explorar esses algoritmos históricos na prática constrói intuição sobre por que sistemas modernos se baseiam em padrões rigorosamente verificados como AES-GCM, ChaCha20-Poly1305 e SHA-256.',
          ],
          bullets: [
            'Tente deslocamentos auto-inversos com nosso Codificador e Decodificador ROT13.',
            'Explore inversos multiplicativos modulares na ferramenta Cifra Afim.',
            'Experimente fracionamento e palavras-chave na ferramenta Cifra Bifid.',
            'Passe pelo autêntico duplo-step de rotores no simulador de máquina Enigma.',
            'Oculte texto em símbolos binários de 5 bits com a Cifra de Bacon.',
          ],
        },
      ],
    },
    ko: {
      metaTitle: '암호 가이드 — 종류, 역사 및 작동 원리 | rot-13.com',
      metaDescription: '카이사르, 아핀, 비제네르, 에니그마, ROT13, 베이컨, A1Z26, 알파벳 치환 및 레일 펜스 암호에 대한 완전한 안내서.',
      metaKeywords: '암호, 암호 종류, 카이사르 암호, 아핀 암호, 비제네르 암호, 에니그마, ROT13, 베이컨 암호, A1Z26, 레일 펜스 암호',
      h1: '암호 가이드',
      subtitle: '고전 암호의 종류, 역사 및 작동 원리',
      intro:
        '암호는 읽을 수 있는 정보를 은폐된 형태로 변환하여 방법이나 비밀 키를 소유하지 않은 자로부터 그 의미를 숨기는 구조화된 기법입니다. 수천 년 동안 밀랍으로 봉인된 로마의 전령과 르네상스 외교 서신에서 제2차 세계 대전의 전자기 로터 머신에 이르기까지, 암호는 전쟁, 무역, 문학, 현대 컴퓨터 과학을 형성해 왔습니다. 이 교육 가이드는 주요 고전 암호 계열, 작동 방식, 왜 결국 해독되었는지, 그리고 암호 파이프라인 내의 대화형 도구와 어떻게 연결되는지 설명합니다.',
      ctaText: '직접 텍스트를 암호화하거나 복호화해 보고 싶으신가요?',
      ctaLinkLabel: '암호 파이프라인 열기 →',
      sections: [
        {
          heading: '암호란 무엇인가?',
          paragraphs: [
            '핵심적으로, 암호는 평문이라 불리는 읽을 수 있는 입력을 알고리즘이라 불리는 잘 정의된 절차를 사용하여 암호문이라 불리는 은폐된 출력으로 변환합니다. 대부분의 암호는 정확한 변환을 규율하는 비밀 정보(숫자 이동, 키워드, 그리드 순열, 로터 배선 등)인 키에도 의존합니다. 권한이 있는 수신자는 일치하는 키로 프로세스를 역전시키며, 이 단계를 복호화 또는 디코딩이라고 합니다.',
            '고전 암호는 코드나 인코딩과 혼동되어서는 안 됩니다. 코드는 사전 공유된 코드북을 사용하여 전체 단어나 구문을 대체합니다(예: "attack at dawn"을 "BLUE JAY"로 대체). Base64나 UTF-8와 같은 인코딩은 비밀 유지 목표 없이 데이터를 전송 가능한 형식으로 변환합니다. 반면에 암호는 수학적으로 또는 구조적으로 개별 문자, 문자 쌍 또는 바이트에 대해 작동합니다.',
          ],
          table: {
            headers: ['계열', '작동 방식', '대표 예시', '일반적인 약점'],
            rows: [
              ['단일 치환 암호', '각 문자를 고정된 대체 문자로 일관되게 교체합니다.', '카이사르, ROT13, 아트배쉬, 아핀, A1Z26', '단일 문자 빈도수 보존'],
              ['다중 치환 암호', '키를 사용하여 메시지 전반에 걸쳐 치환 알파벳을 변경합니다.', '비제네르, 보포트, 오토키, 에니그마', '반복되는 키 길이 또는 기계적 결함'],
              ['전치 암호', '원래 문자는 그대로 두되 위치를 재배열합니다.', '레일 펜스, 경로 암호, 열 전치', '언어 아나그램 및 문자 통계'],
              ['분수 그리드', '문자를 좌표로 분할하고 섞은 다음 재결합합니다.', '폴리비우스 사각형, 비피드, 트리피드, ADFGX', '이중삼각 분석 및 현대 검색'],
            ],
          },
        },
        {
          heading: '단일 치환 암호: 카이사르, ROT13, 아트배쉬 및 아핀',
          paragraphs: [
            '카이사르 암호는 가장 오래 기록된 치환 암호 중 하나로, 각 라틴 문자를 1에서 25 사이의 고정된 오프셋만큼 앞으로 이동시킵니다. 가장 유명한 현대 후손은 ROT13으로, 이동을 13으로 고정하여 암호를 두 번 적용하면 원문이 복원됩니다. 아트배쉬 암호는 알파벳을 앞뒤로 거울처럼 반전시킵니다(A ↔ Z, B ↔ Y).',
            '아핀 암호는 선형 모듈러 공식 E(x) = (a·x + b) mod 26을 사용하여 카이사르와 아트배쉬를 모두 일반화합니다. a = 1로 설정하면 카이사르가 되며, a = 25, b = 25로 설정하면 아트배쉬가 됩니다. 아핀은 곱셈을 도입하지만 단일 치환으로 유지됩니다: 가능한 키는 단 312개뿐이며, 평문에서 E가 발생할 때마다 암호문의 정확히 같은 문자에 매핑됩니다.',
          ],
          callout: { title: '예시: 카이사르 3칸 이동', body: '평문: HELLO WORLD  →  암호문: KHOOR ZRUOG (각 문자가 3칸 앞으로 이동)' },
        },
        {
          heading: '빈도 분석: 치환 암호가 해독되는 방식',
          paragraphs: [
            '서기 9세기, 아랍의 박식가 알-킨디는 암호 해독에 관한 가장 초기의 논문 중 하나를 작성하며 빈도 분석을 도입했습니다. 모든 자연 언어에는 고유한 통계 지문이 있습니다. 일반적인 영어 산문에서 E는 약 12.7%의 시간 동안 나타나며, 이어서 T(9.1%), A(8.2%), O(7.5%), I(7.0%)가 나오고 Q, X, Z 같은 문자는 드뭅니다.',
            '단일 치환 암호는 각 기호가 얼마나 반복되는지 결코 숨기지 않으므로, 분석가는 단순히 암호문의 문자 빈도를 세고, 알려진 언어 분포와 피크를 일치시키며, THE와 AND 같은 흔한 짧은 단어를 조사하여 키를 추측하지 않고도 전체 매핑을 복구합니다.',
          ],
        },
        {
          heading: '다중 치환 암호 및 역사적 로터 머신',
          paragraphs: [
            '간단한 빈도 분석을 물리치기 위해 암호학자들은 반복 키워드를 적용하여 여러 카이사르 이동을 순환하는 비제네르 암호와 같은 다중 치환 암호를 개발했습니다. 수세기 동안 비제네르는 "le chiffre indéchiffrable"(해독 불가능한 암호)로 불렸으며, 샤를 바베지와 프리드리히 카시스키가 반복된 암호문 시퀀스를 탐지하고 키워드 길이를 추론하는 방법을 발견할 때까지 그러했습니다.',
            '20세기에 전자기 로터 머신은 전례 없는 규모로 다중 치환을 자동화했습니다. 독일의 에니그마 머신은 플러그보드(Steckerbrett), 세 개 또는 네 개의 회전하는 배선 바퀴, 반사판을 결합하여 키를 누를 때마다 치환 알파벳이 변경되도록 했습니다. 천문학적인 키 공간에도 불구하고 폴란드 수학자와 블레츨리 파크의 영국 암호 해독자들은 반복 키, 조작자 습관, 그리고 어떤 문자도 자신으로 암호화될 수 없다는 반사판 규칙을 악용했습니다.',
          ],
        },
        {
          heading: '전치, 분수 및 스테가노그래피',
          paragraphs: [
            '문자를 대체하는 대신, 전치 암호(레일 펜스 및 열 전치 암호 등)는 문자 순서를 뒤섞습니다. 치환과 전치를 결합하면 제품 암호가 생성되며, 이는 AES와 같은 현대 블록 암호에도 반영되는 기초 개념입니다. 펠릭스 들라스텔의 비피드 암호와 같은 분수 암호는 문자를 5×5 폴리비우스 좌표에 매핑하고 행과 열을 교차 배치하여 연필과 종이로 유사한 효과를 달성합니다.',
            '마지막으로, 프란시스 베이컨의 1605년 이중 문자 암호와 같은 스테가노그래피 암호는 메시지의 존재 자체를 숨깁니다. 각 문자를 두 가지 기호(A/B 또는 0/1)의 5비트 바이너리 패턴으로 인코딩하여 미묘한 서체 차이 안에 숨김으로써, 비밀 전파는 apparemment 무해한 인쇄된 편지 안을 여행할 수 있습니다.',
          ],
        },
        {
          heading: '왜 오늘날에도 고전 암호가 중요한가',
          paragraphs: [
            '어떤 고전 암호도 현대 컴퓨터에 대한 실제 보안을 제공하지는 않지만, 연구는 여전히 필수적입니다. 현대 암호학에서 사용되는 모든 개념—치환, 순열, 혼동, 확산, 키 공간 분석, 통계 공격—은 고전 암호 설계에서 유래되었습니다. 이러한 역사적 알고리즘을 직접 탐색함으로써 AES-GCM, ChaCha20-Poly1305 및 SHA-256과 같은 엄격하게 검증된 표준에 현대 시스템이 의존하는 이유를 직관적으로 이해할 수 있습니다.',
          ],
          bullets: [
            'ROT13 인코더 & 디코더로 자기 역수 이동을 시도해 보세요.',
            '아핀 암호 도구에서 모듈러 승법 역수를 탐색하세요.',
            '비피드 암호 도구에서 분수 및 키워드로 실험해 보세요.',
            '에니그마 머신 시뮬레이터에서 진정한 로터 더블 스테핑을 단계별로 진행해 보세요.',
            '베이컨 암호로 텍스트를 5비트 바이너리 기호에 숨겨 보세요.',
          ],
        },
      ],
    },
    it: {
      metaTitle: 'Guida ai Cifrari — Tipi, Storia e Come Funzionano i Cifrari | rot-13.com',
      metaDescription: 'Guida completa ai cifrari: Cesare, Affine, Vigenère, Enigma, ROT13, Bacone, A1Z26, sostituzione alfabetica e cifrario rail fence.',
      metaKeywords: 'cifrari, tipi di cifrari, cifrario di Cesare, cifrario Affine, cifrario di Vigenère, macchina Enigma, ROT13, cifrario di Bacone, A1Z26, cifrario rail fence',
      h1: 'Guida ai Cifrari',
      subtitle: 'Tipi, storia e funzionamento dei cifrari classici',
      intro:
        'Un cifrario è un metodo strutturato per trasformare informazioni leggibili in una forma oscurata, in modo che il significato rimanga nascosto a chi non possiede il metodo o la chiave segreta. Per migliaia di anni — da dispacci romani sigillati con ceralacca e lettere diplomatiche rinascimentali alle macchine a rotori elettromeccaniche della Seconda Guerra Mondiale — i cifrari hanno plasmato guerra, commercio, letteratura e informatica moderna. Questa guida educativa spiega le principali famiglie di cifrari classici, come funzionano, perché sono stati infine violati e come si collegano agli strumenti interni al nostro pipeline di cifrari.',
      ctaText: 'Vuoi provare a codificare o decodificare del testo?',
      ctaLinkLabel: 'Apri la Pipeline →',
      sections: [
        {
          heading: 'Cos’è un cifrario?',
          paragraphs: [
            'Nel suo nucleo, un cifrario prende un input leggibile chiamato testo in chiaro e lo trasforma in un output oscurato chiamato testo cifrato utilizzando una procedura ben definita nota come algoritmo. La maggior parte dei cifrari si basa anche su una chiave — un’informazione segreta (come uno spostamento numerico, una parola chiave, una permutazione di griglia o cablaggio di rotori) che governa la trasformazione esatta. Il destinatario autorizzato inverte il processo con la chiave corrispondente, uno step chiamato decrittazione o decodifica.',
            'I cifrari classici non vanno confusi con codici o encodings. Un codice sostituisce intere parole o frasi utilizzando un codebook pre-condiviso (per esempio, sostituendo "attack at dawn" con "BLUE JAY"). Un encoding come Base64 o UTF-8 converte dati in un formato sicuro per il trasporto senza alcun obiettivo di segretezza. Un cifrario, al contrario, opera matematicamente o strutturalmente su singoli caratteri, coppie di lettere o byte.',
          ],
          table: {
            headers: ['Famiglia', 'Cosa fa', 'Esempi classici', 'Debolezza tipica'],
            rows: [
              ['Sostituzione monoalfabetica', 'Sostituisce ogni lettera in modo coerente con un sostituto fisso.', 'Cesare, ROT13, Atbash, Affine, A1Z26', 'Preserva le frequenze delle singole lettere'],
              ['Sostituzione polialfabetica', 'Cambia l’alfabeto di sostituzione attraverso il messaggio usando una chiave.', 'Vigenère, Beaufort, Autokey, Enigma', 'Lunghezza della chiave ripetuta o difetti meccanici'],
              ['Trasposizione', 'Mantiene le lettere originali ma ne riordina le posizioni.', 'Rail fence, cifrario a percorso, trasposizione colonare', 'Anagrammi linguistici e statistiche delle lettere'],
              ['Griglia frazionata', 'Divide le lettere in coordinate, le mescola e le ricombina.', 'Quadrato di Polibio, Bifid, Trifid, ADFGX', 'Analisi di bigrammi/trigrammi e ricerca moderna'],
            ],
          },
        },
        {
          heading: 'Sostituzione monoalfabetica: Cesare, ROT13, Atbash e Affine',
          paragraphs: [
            'Il cifrario di Cesare è tra i primi cifrari di sostituzione documentati, spostando ogni lettera latina in avanti di un offset fisso tra 1 e 25. Il suo discendente moderno più famoso è ROT13, che fissa lo spostamento a 13 in modo che applicare il cifrario due volte ripristini il testo originale. Il cifrario Atbash riflette l’alfabeto da davanti a dietro (A ↔ Z, B ↔ Y).',
            'Il cifrario Affine generalizza sia Cesare che Atbash con la formula modulare lineare E(x) = (a·x + b) mod 26. Impostando a = 1 si recupera Cesare; impostando a = 25, b = 25 si recupera Atbash. Sebbene Affine introduca la moltiplicazione, rimane monoalfabetico: ci sono solo 312 chiavi possibili, e ogni occorrenza di E nel testo in chiaro si mappa esattamente alla stessa lettera nel testo cifrato.',
          ],
          callout: { title: 'Esempio: Spostamento di Cesare di 3', body: 'Testo in chiaro: HELLO WORLD  →  Testo cifrato: KHOOR ZRUOG (ogni lettera si sposta di 3 posizioni in avanti)' },
        },
        {
          heading: 'Analisi delle frequenze: come i cifrari di sostituzione vengono violati',
          paragraphs: [
            'Nel nono secolo d.C., il polimata arabo Al-Kindi scrisse uno dei primi trattati di crittoanalisi, introducendo l’analisi delle frequenze. Ogni lingua naturale ha un’impronta statistica caratteristica. Nella prosa inglese tipica, E appare circa il 12,7% delle volte, seguito da T (9,1%), A (8,2%), O (7,5%) e I (7,0%), mentre lettere come Q, X e Z sono rare.',
            'Poiché una sostituzione monoalfabetica non nasconde mai la frequenza con cui ogni simbolo si ripete, un analista conta semplicemente le frequenze delle lettere nel testo cifrato, abbina i picchi alle distribuzioni linguistiche note, ispeziona le parole brevi comuni (come THE e AND), e recupera l’intero mappatura senza indovinare la chiave.',
          ],
        },
        {
          heading: 'Cifrari polialfabetici e macchine a rotori storiche',
          paragraphs: [
            'Per sconfiggere la semplice analisi delle frequenze, i crittografi svilupparono cifrari polialfabetici come il cifrario di Vigenère, che applica una parola chiave ripetuta per ciclare attraverso diversi spostamenti di Cesare. Per secoli Vigenère fu soprannominato "le chiffre indéchiffrable" (il cifrario indecifrabile) finché Charles Babbage e Friedrich Kasiski non scoprirono come rilevare sequenze ripetute di testo cifrato e dedurre la lunghezza della parola chiave.',
            'Nel ventesimo secolo, le macchine a rotori elettromeccaniche automatizzarono la sostituzione polialfabetica su scala senza precedenti. La macchina Enigma tedesca combinava un pannello a prese (Steckerbrett), tre o quattro ruote cablate rotanti e un riflettore così che l’alfabeto di sostituzione cambiasse ad ogni pressione di tasto. Nonostante uno spazio delle chiavi astronomico, matematici polacchi e decodatori britannici a Bletchley Park sfruttarono chiavi ripetute, abitudini degli operatori e la regola del riflettore per cui nessuna lettera poteva cifrarsi in se stessa.',
          ],
        },
        {
          heading: 'Trasposizione, frazionamento e steganografia',
          paragraphs: [
            "Piuttosto che sostituire le lettere, i cifrari di trasposizione (come il cifrario rail fence e la trasposizione colonare) mescolano l’ordine delle lettere. Combinare sostituzione e trasposizione produce un cifrario prodotto — un concetto fondamentale ancora riecheggiato nelle cifrari a blocco moderni come AES. I cifrari frazionati come il cifrario Bifid di Félix Delastelle ottengono un effetto simile con matita e carta mappando le lettere in coordinate 5×5 di Polibio e intersecando righe e colonne.",
            'Infine, i cifrari steganografici come il cifrario biliterale di Francis Bacon del 1605 nascondono la stessa esistenza di un messaggio. Codificando ogni lettera come un pattern binario di 5 bit di due simboli (A/B o 0/1) nascosto all’interno di sottili differenze tipografiche, un messaggio segreto può viaggiare dentro una lettera stampata apparentemente innocua.',
          ],
        },
        {
          heading: 'Perché i cifrari classici sono ancora importanti oggi',
          paragraphs: [
            'Nessun cifrario classico fornisce sicurezza reale contro i computer moderni, eppure studiarli rimane essenziale. Ogni concetto usato nella crittografia moderna — sostituzione, permutazione, confusione, diffusione, analisi dello spazio delle chiavi e attacchi statistici — ha origine nel design dei cifrari classici. Esplorare questi algoritmi storici in modo pratico costruisce l’intuizione del perché i sistemi moderni si basino su standard rigorosamente verificati come AES-GCM, ChaCha20-Poly1305 e SHA-256.',
          ],
          bullets: [
            'Prova spostamenti auto-inversi con il nostro Encoder e Decoder ROT13.',
            'Esplora inversi moltiplicativi modulari nello strumento Cifrario Affine.',
            'Sperimenta frazionamento e parole chiave nello strumento Cifrario Bifid.',
            'Segui l’autentico doppio-stepper dei rotori nel simulatore di macchina Enigma.',
            'Nascondi testo in simboli binari di 5 bit con il Cifrario di Bacone.',
          ],
        },
      ],
    },
  },
  cryptography: {
    en: {
      metaTitle: 'Cryptography Guide — Modern Cryptography, Stream & Block Ciphers, Hash & HMAC | rot-13.com',
      metaDescription: 'Informational guide to modern cryptography: block ciphers, RC4 stream cipher, hash functions, HMAC, symmetric and asymmetric encryption.',
      metaKeywords: 'cryptography, modern cryptography, block cipher, RC4, hash function, HMAC, symmetric encryption, asymmetric encryption',
      h1: 'Cryptography Guide',
      subtitle: 'Modern cryptography and its building blocks',
      intro:
        'Cryptography is the science and engineering practice of securing information and communications in the presence of adversaries. While classical ciphers focused almost exclusively on hiding written messages, modern cryptography underpins online banking, private messaging, HTTPS web browsing, software updates, digital signatures, and cloud storage. This guide outlines the core goals of cryptography, compares symmetric and asymmetric systems, and introduces the essential building blocks used across modern security engineering.',
      ctaText: 'Explore classical and stream ciphers in our interactive tool:',
      ctaLinkLabel: 'Open the Cipher Pipeline →',
      sections: [
        {
          heading: 'The Four Core Goals of Cryptography',
          paragraphs: [
            'Modern cryptographic protocols are evaluated against four foundational security properties. Depending on the application, a system may require one, several, or all four guarantees simultaneously:',
          ],
          table: {
            headers: ['Goal', 'Definition', 'Everyday Example'],
            rows: [
              ['Confidentiality', 'Only authorized parties holding the right key can read the plaintext.', 'HTTPS traffic encryption with TLS'],
              ['Integrity', 'Any accidental corruption or malicious tampering is reliably detected.', 'SHA-256 checksums on software downloads'],
              ['Authentication', 'The true identity of the sender or server is cryptographically verified.', 'TLS certificates and HMAC API signatures'],
              ['Non-repudiation', 'A sender cannot credibly deny having created or signed a message.', 'Digital signatures on signed commits or contracts'],
            ],
          },
        },
        {
          heading: 'Kerckhoffs’s Principle: Never Rely on Secrecy of the Algorithm',
          paragraphs: [
            'A cornerstone of modern security, formulated by Auguste Kerckhoffs in 1883, states that a cryptosystem should remain secure even if everything about the system—except the secret key—is public knowledge. Open, peer-reviewed algorithms like AES, ChaCha20, SHA-256, and Ed25519 have survived decades of scrutiny by global researchers. Proprietary "security through obscurity" schemes routinely fail the moment they are reverse-engineered.',
          ],
        },
        {
          heading: 'Symmetric vs Asymmetric Cryptography',
          paragraphs: [
            'Symmetric cryptography uses the exact same shared secret key for both encryption and decryption. Because symmetric operations rely on fast bitwise math, lookups, and modular additions, they excel at encrypting gigabytes of files, disk partitions, and network streams. The primary operational challenge is key distribution: how do two distant parties safely agree on a shared secret over an untrusted network?',
            'Asymmetric (public-key) cryptography solves that problem by generating a mathematically linked key pair: a public key that anyone may freely inspect, and a private key that never leaves its owner. Anyone can encrypt a message or verify a signature using the public key, yet only the private key holder can decrypt or sign. In practice, systems like TLS combine both worlds—using asymmetric key exchange (such as X25519) to agree on a short-lived symmetric session key, then encrypting bulk traffic with fast AEAD ciphers like AES-GCM or ChaCha20-Poly1305.',
          ],
        },
        {
          heading: 'Block Ciphers, Stream Ciphers & The Lesson of RC4',
          paragraphs: [
            'Symmetric encryption splits into two main designs. Block ciphers—such as AES (Advanced Encryption Standard)—process fixed-size chunks of data (128 bits at a time) through multiple rounds of substitution and permutation, paired with a mode of operation such as GCM (Galois/Counter Mode) to encrypt arbitrary-length messages with authentication.',
            'Stream ciphers generate a continuous pseudorandom keystream and XOR it byte-by-byte with plaintext. ChaCha20 is the leading modern stream cipher used across TLS 1.3 and mobile devices. Historically, RC4 (Rivest Cipher 4) filled that role in WEP and early TLS. Although remarkably fast and concise, RC4 suffered from early keystream biases and related-key weaknesses that led RFC 7465 to ban it from TLS. Reusing a keystream in any stream cipher creates a catastrophic "two-time pad," allowing attackers to XOR ciphertexts together and cancel out the key.',
          ],
        },
        {
          heading: 'Cryptographic Hash Functions & HMAC',
          paragraphs: [
            'A cryptographic hash function (such as SHA-256 or BLAKE3) compresses input of any size into a fixed-length digest. Unlike encryption, hashing is strictly one-way: there is no key and no decryption step. Secure hash functions resist preimage attacks (reversing a digest back to input), second-preimage attacks, and collision attacks (finding two distinct inputs with the same digest).',
            'When you need to authenticate a message using a shared secret key, simple hashing is insufficient because an attacker could modify the message and recompute the hash. HMAC (Hash-based Message Authentication Code) solves this by combining a cryptographic hash function with a secret key in a nested construction, guaranteeing both integrity and authenticity.',
          ],
        },
        {
          heading: 'Authenticated Encryption & Modern Best Practices',
          paragraphs: [
            'Historically, many breaches occurred not because the core cipher was broken, but because encryption lacked integrity verification—enabling padding-oracle and bit-flipping attacks. Modern engineers therefore default to AEAD (Authenticated Encryption with Associated Data) constructions that combine confidentiality and tamper detection in a single tested primitive:',
          ],
          bullets: [
            'Use AES-256-GCM or ChaCha20-Poly1305 for symmetric encryption—never ECB mode, DES, or RC4.',
            'Use Argon2id, scrypt, or bcrypt for password hashing—never plain SHA-256 or MD5.',
            'Never reuse a nonce or IV with the same key in GCM, CTR, or stream ciphers.',
            'Generate all keys and nonces from a cryptographically secure pseudorandom number generator (CSPRNG).',
            'Treat classical ciphers like ROT13, Affine, Bifid, and Enigma strictly as educational tools and puzzles.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Guía de Criptografía — Criptografía Moderna, Cifrados de Flujo y Bloque, Hash y HMAC | rot-13.com',
      metaDescription: 'Guía informativa completa sobre criptografía moderna: cifrados de bloque, RC4, funciones hash, HMAC y cifrado simétrico y asimétrico.',
      metaKeywords: 'criptografía, criptografía moderna, cifrado de bloque, RC4, función hash, HMAC, cifrado simétrico, cifrado asimétrico',
      h1: 'Guía de Criptografía',
      subtitle: 'La criptografía moderna y sus bloques fundamentales',
      intro:
        'La criptografía es la ciencia y la práctica de la ingeniería para proteger la información y las comunicaciones en presencia de adversarios. Si bien los cifrados clásicos se centraron casi exclusivamente en ocultar mensajes escritos, la criptografía moderna sustenta la banca en línea, la mensajería privada, la navegación web HTTPS, las actualizaciones de software, las firmas digitales y el almacenamiento en la nube. Esta guía describe los objetivos fundamentales de la criptografía, compara los sistemas simétricos y asimétricos, e introduce los bloques de construcción esenciales utilizados en la ingeniería de seguridad moderna.',
      ctaText: 'Explora cifrados clásicos y de flujo en nuestra herramienta:',
      ctaLinkLabel: 'Abrir el Pipeline de Cifrado →',
      sections: [
        {
          heading: 'Los Cuatro Objetivos Fundamentales de la Criptografía',
          paragraphs: [
            'Los protocolos criptográficos modernos se evalúan en función de cuatro propiedades de seguridad fundamentales. Dependiendo de la aplicación, un sistema puede requerir una, varias o las cuatro garantías simultáneamente:',
          ],
          table: {
            headers: ['Objetivo', 'Definición', 'Ejemplo Cotidiano'],
            rows: [
              ['Confidencialidad', 'Solo las partes autorizadas con la clave correcta pueden leer el texto plano.', 'Cifrado de tráfico HTTPS con TLS'],
              ['Integridad', 'Cualquier corrupción accidental o manipulación maliciosa se detecta de forma fiable.', 'Sumas de verificación SHA-256 en descargas de software'],
              ['Autenticación', 'La identidad real del remitente o el servidor se verifica criptográficamente.', 'Certificados TLS y firmas de API HMAC'],
              ['No repudio', 'Un remitente no puede negar creíble mente haber creado o firmado un mensaje.', 'Firmas digitales en confirmaciones firmadas o contratos'],
            ],
          },
        },
        {
          heading: 'Principio de Kerckhoffs: Nunca Confíes en el Secreto del Algoritmo',
          paragraphs: [
            'Un pilar de la seguridad moderna, formulado por Auguste Kerckhoffs en 1883, establece que un criptosistema debe permanecer seguro incluso si todo sobre el sistema —excepto la clave secreta— es conocimiento público. Los algoritmos abiertos y revisados por pares como AES, ChaCha20, SHA-256 y Ed25519 han sobrevivido décadas de escrutinio por investigadores globales. Los esquemas propietarios de "seguridad por oscuridad" fallan rutinariamente en el momento en que son ingeniería inversa.',
          ],
        },
        {
          heading: 'Criptografía Simétrica vs Asimétrica',
          paragraphs: [
            'La criptografía simétrica utiliza exactamente la misma clave secreta compartida tanto para el cifrado como para el descifrado. Como las operaciones simétricas dependen de matemáticas bitwise rápidas, búsquedas y sumas modulares, destacan en el cifrado de gigabytes de archivos, particiones de disco y flujos de red. El desafío operativo principal es la distribución de claves: ¿cómo se ponen de acuerdo dos partes distantes sobre un secreto compartido a través de una red no confiable?',
            'La criptografía asimétrica (de clave pública) resuelve ese problema generando un par de claves matemáticamente vinculado: una clave pública que cualquiera puede inspeccionar libremente, y una clave privada que nunca abandona a su propietario. Cualquiera puede cifrar un mensaje o verificar una firma utilizando la clave pública, pero solo el titular de la clave privada puede descifrar o firmar. En la práctica, sistemas como TLS combinan ambos mundos —utilizando el intercambio de claves asimétricas (como X25519) para acordar una clave de sesión simétrica de corta duración, y luego cifrando el tráfico masivo con cifrados AEAD rápidos como AES-GCM o ChaCha20-Poly1305.',
          ],
        },
        {
          heading: 'Cifrados de Bloque, Cifrados de Flujo y la Lección de RC4',
          paragraphs: [
            'El cifrado simétrico se divide en dos diseños principales. Los cifrados de bloque —como AES (Advanced Encryption Standard)— procesan fragmentos de datos de tamaño fijo (128 bits a la vez) a través de múltiples rondas de sustitución y permutación, junto con un modo de operación como GCM (Galois/Counter Mode) para cifrar mensajes de longitud arbitraria con autenticación.',
            'Los cifrados de flujo generan un flujo de claves pseudorandom continuo y lo XOR byte a byte con el texto plano. ChaCha20 es el cifrado de flujo moderno líder utilizado en TLS 1.3 y dispositivos móviles. Históricamente, RC4 (Rivest Cipher 4) ocupó ese papel en WEP y en TLS temprano. Aunque notablemente rápido y conciso, RC4 sufrió sesgos en el flujo de claves temprano y debilidades de claves relacionadas que llevaron a RFC 7465 a prohibirlo de TLS. Reutilizar un flujo de claves en cualquier cifrado de flujo crea un devastador "punto de dos tiempos", permitiendo a los atacantes XORar texto cifrados juntos y cancelar la clave.',
          ],
        },
        {
          heading: 'Funciones Hash Criptográficas y HMAC',
          paragraphs: [
            'Una función hash criptográfica (como SHA-256 o BLAKE3) comprime una entrada de cualquier tamaño en un resumen de longitud fija. A diferencia del cifrado, el hash es estrictamente unidireccional: no hay clave ni paso de descifrado. Las funciones hash seguras resisten ataques de preimagen (invertir un resumen de vuelta a la entrada), ataques de preimagen secundaria y ataques de colisión (encontrar dos entradas distintas con el mismo resumen).',
            'Cuando necesitas autenticar un mensaje utilizando una clave secreta compartida, el hashing simple es insuficiente porque un atacante podría modificar el mensaje y recomputar el hash. HMAC (Código de Autenticación de Mensaje basado en Hash) resuelve esto combinando una función hash criptográfica con una clave secreta en una construcción anidada, garantizando tanto la integridad como la autenticidad.',
          ],
        },
        {
          heading: 'Cifrado Autenticado y Mejores Prácticas Modernas',
          paragraphs: [
            'Históricamente, muchas brechas ocurrieron no porque el cifrado central estuviera roto, sino porque el cifrado carecía de verificación de integridad —habilitando ataques de oracle de relleno y bit-flipping. Los ingenieros modernos por lo tanto predeterminan construcciones AEAD (Authenticated Encryption with Associated Data) que combinan confidencialidad y detección de manipulación en un único primitivo probado:',
          ],
          bullets: [
            'Usa AES-256-GCM o ChaCha20-Poly1305 para cifrado simétrico —nunca modo ECB, DES o RC4.',
            'Usa Argon2id, scrypt o bcrypt para hash de contraseñas —nunca SHA-256 o MD5 simples.',
            'Nunca reutilices un nonce o IV con la misma clave en GCM, CTR o cifrados de flujo.',
            'Genera todas las claves y nonces desde un generador de números pseudorandom criptográficamente seguro (CSPRNG).',
            'Trata los cifrados clásicos como ROT13, Afín, Bifid y Enigma estrictamente como herramientas educativas y rompecabezas.',
          ],
        },
      ],
    },
    ja: {
      metaTitle: '暗号技術ガイド — 現代暗号、ストリーム・ブロック暗号、ハッシュ・HMAC | rot-13.com',
      metaDescription: '現代暗号の完全な解説ガイド：ブロック暗号、RC4ストリーム暗号、ハッシュ関数、HMAC、共通鍵と公開鍵暗号。',
      metaKeywords: '暗号技術, 現代暗号, ブロック暗号, RC4, ハッシュ関数, HMAC, 共通鍵暗号, 公開鍵暗号',
      h1: '暗号技術ガイド',
      subtitle: '現代暗号とその構成要素',
      intro:
        '暗号技術とは、敵対者が存在する環境下で情報と通信を保護するための科学的・工学的な実践です。古典暗号が書かれたメッセージを隠すことにほぼ専念していたのに対し、現代暗号はオンラインバンキング、プライベートメッセージング、HTTPSによるウェブ閲覧、ソフトウェア更新、デジタル署名、クラウドストレージを支えています。本ガイドでは暗号技術の核心目標を概説し、共通鍵と公開鍵システムを比較し、現代のセキュリティエンジニアリングで使用される基本構成要素を紹介します。',
      ctaText: 'インタラクティブなツールで古典暗号とストリーム暗号を試す：',
      ctaLinkLabel: '暗号パイプラインを開く →',
      sections: [
        {
          heading: '暗号技術の四つの核心目標',
          paragraphs: [
            '現代の暗号プロトコルは、四つの基礎的セキュリティ特性に基づいて評価されます。アプリケーションによっては、システムは一つ、複数、または四つすべての保証を同時に必要とする場合があります：',
          ],
          table: {
            headers: ['目標', '定義', '日常の例'],
            rows: [
              ['機密性', '正しい鍵を持つ認可された当事者のみが平文を読めること。', 'TLSによるHTTPSトラフィックの暗号化'],
              ['完全性', '偶発的な破損や悪意のある改ざんが確実に検知されること。', 'ソフトウェアダウンロード時のSHA-256チェックサム'],
              ['認証', '送信者またはサーバーの真の身元が暗号的に検証されること。', 'TLS証明書とHMAC API署名'],
              ['否認防止', '送信者がメッセージを作成または署名したことを信頼できる形で否定できないこと。', '署名済みコミットや契約書のデジタル署名'],
            ],
          },
        },
        {
          heading: 'ケルッコフスの原則：アルゴリズムの秘密に依存しない',
          paragraphs: [
            '1883年にオーギュスト・ケルッコフスによって策定された現代セキュリティの基盤となる原則は、暗号システムはシステムのすべて（秘密鍵を除く）が公開されていても安全であるべきであると述べています。オープンでピアレビューされたアルゴリズム（AES、ChaCha20、SHA-256、Ed25519など）は、世界中の研究者による数十年にわたる精査に耐えてきました。所有型の「秘匿によるセキュリティ」手法は、リバースエンジニアリングされる瞬間に定期的に失敗します。',
          ],
        },
        {
          heading: '共通鍵暗号と公開鍵暗号',
          paragraphs: [
            '共通鍵暗号は、暗号化と復号の両方にまったく同じ共有秘密鍵を使用します。共通鍵操作は高速なビット演算、ルックアップ、モジュラー加算に依存するため、ファイル、ディスクパーティション、ネットワークストリームのギガバイト単位の暗号化に優れています。主な運用上の課題は鍵配布です：どのようにして二つの遠隔の当事者が、信頼できないネットワーク上で共有秘密を安全に合意するのでしょうか？',
            '公開鍵（非対称）暗号は、数学的に関連付けられた鍵ペア（誰でも自由に検査できる公開鍵と、所有者の元を決して離れない秘密鍵）を生成することでその問題を解決します。誰でも公開鍵を使用してメッセージを暗号化したり署名を検証したりできますが、秘密鍵の保持者のみが復号または署名できます。実際には、TLSのようなシステムは両方の世界を組み合わせます—非対称鍵交換（X25519など）を使用して短期間の共通鍵セッションキーに合意し、その後高速なAEAD暗号（AES-GCMやChaCha20-Poly1305など）で一括トラフィックを暗号化します。',
          ],
        },
        {
          heading: 'ブロック暗号、ストリーム暗号、RC4の教訓',
          paragraphs: [
            '共通鍵暗号は主に二つの設計に分かれます。ブロック暗号（AESなど）は、固定サイズのデータチャンク（一度に128ビット）を複数ラウンドの置換と順列で処理し、GCM（Galois/Counter Mode）のような動作モードと組み合わせて、任意長のメッセージを認証付きで暗号化します。',
            'ストリーム暗号は、連続する擬似乱数キーストリームを生成し、平文とバイトごとにXOR演算します。ChaCha20は、TLS 1.3やモバイルデバイスで使用される主要な現代ストリーム暗号です。歴史的に、RC4（Rivest Cipher 4）はWEPや初期のTLSでその役割を果たしました。非常に高速かつ簡潔であるにもかかわらず、RC4はキーストリームの初期バイアスや関連鍵の脆弱性に苦しみ、RFC 7465によりTLSからの禁止に至りました。任意のストリーム暗号でキーストリームを再利用すると、壊滅的な「二度使いパッド」が生じ、攻撃者が暗号文をXORして鍵を相殺することを可能にします。',
          ],
        },
        {
          heading: '暗号ハッシュ関数とHMAC',
          paragraphs: [
            '暗号ハッシュ関数（SHA-256やBLAKE3など）は、任意サイズの入力を固定長のダイジェストに圧縮します。暗号化とは異なり、ハッシュ化は厳密に一方向です：鍵も復号ステップもありません。安全なハッシュ関数は、プリイメージ攻撃（ダイジェストを入力に逆転させる）、セカンドプリイメージ攻撃、衝突攻撃（異なる二つの入力が同じダイジェストを持つのを見つける）に耐えます。',
            '共有秘密鍵を使用してメッセージを認証する必要がある場合、単純なハッシュ化では不十分です。なぜなら攻撃者がメッセージを改ざんしハッシュを再計算できるからです。HMAC（ハッシュベースメッセージ認証コード）は、暗号ハッシュ関数と秘密鍵を入れ子構造で組み合わせることでこの問題を解決し、完全性と信頼性の両方を保証します。',
          ],
        },
        {
          heading: '認証付き暗号と現代のベストプラクティス',
          paragraphs: [
            '歴史的に、多くの侵害は核となる暗号が壊れたからではなく、暗号化に完全性検証が欠けていたために発生しました—これによりパディングオラクル攻撃やビットフリップ攻撃が可能になりました。現代のエンジニアはしたがって、機密性と改ざん検知を単一の検証済みプリミティブに組み合わせるAEAD（関連データ付き認証暗号）構成をデフォルトとして採用しています：',
          ],
          bullets: [
            '共通鍵暗号化にはAES-256-GCMまたはChaCha20-Poly1305を使用してください—ECBモード、DES、RC4は決して使用しないでください。',
            'パスワードハッシュ化にはArgon2id、scrypt、またはbcryptを使用してください—単純なSHA-256やMD5は使用しないでください。',
            'GCM、CTR、ストリーム暗号では、同じ鍵でノンスやIVを再利用しないでください。',
            'すべての鍵とノンスを、暗号学的に安全な擬似乱数生成器（CSPRNG）から生成してください。',
            '古典暗号（ROT13、Affine、Bifid、Enigmaなど）は、厳密に教育用ツールおよびパズルとして扱ってください。',
          ],
        },
      ],
    },
    zh: {
      metaTitle: '密码学指南 — 现代密码学、流密码与分组密码、哈希与 HMAC | rot-13.com',
      metaDescription: '关于现代密码学的完整科普指南：分组密码、RC4 流密码、哈希函数、HMAC、对称与非对称加密。',
      metaKeywords: '密码学, 现代密码学, 分组密码, rc4, 哈希函数, hmac, 对称加密, 非对称加密',
      h1: '密码学指南',
      subtitle: '现代密码学及其核心组件',
      intro:
        '密码学是在对手存在的环境下保护信息和通信的科学与工程实践。虽然古典密码几乎只专注于隐藏书面消息，但现代密码学支撑着网上银行、私人消息、HTTPS 网页浏览、软件更新、数字签名和云存储。本指南概述密码学的核心目标，比较对称和非对称系统，并介绍现代安全工程中使用的基本构建块。',
      ctaText: '在交互式工具中体验古典与流密码：',
      ctaLinkLabel: '打开密码管道 →',
      sections: [
        {
          heading: '密码学的四个核心目标',
          paragraphs: [
            '现代密码协议依据四项基础安全属性进行评估。根据应用，系统可能需要同时具备一项、多项或全部四项保证：',
          ],
          table: {
            headers: ['目标', '定义', '日常示例'],
            rows: [
              ['机密性', '只有持有正确密钥的授权方才能读取明文。', '使用 TLS 的 HTTPS 流量加密'],
              ['完整性', '任何意外损坏或恶意篡改都能被可靠检测到。', '软件下载时的 SHA-256 校验和'],
              ['认证', '发送方或服务器的真实身份经过密码学验证。', 'TLS 证书和 HMAC API 签名'],
              ['不可否认性', '发送方不可信赖地否认其创建或签署了消息。', '签名提交或合同的数字签名'],
            ],
          },
        },
        {
          heading: '克尔克霍夫原则：切勿依赖算法的保密性',
          paragraphs: [
            '由奥古斯特·克尔克霍夫于 1883 年提出的现代安全基石原理指出，除秘密密钥外，系统的所有信息即使公开，加密系统也应保持安全。经过全球研究者数十年审查的开源、同行评议算法（如 AES、ChaCha20、SHA-256 和 Ed25519）已经历受过考验。专有的“安全通过隐蔽”方案往往在一经逆向工程时就会失效。',
          ],
        },
        {
          heading: '对称密码与非对称密码',
          paragraphs: [
            '对称密码使用完全相同的共享秘密密钥进行加密和解密。由于对称操作依赖于快速的位运算、查找和模加法，它们在加密 GB 级别的文件、磁盘分区和网络流方面表现出色。主要的运营挑战是密钥分发：两个远方的各方如何在不可信网络上安全地就共享密钥达成一致？',
            '非对称（公钥）密码通过生成一个数学关联的密钥对来解决这个问题：一个任何人都可以自由检查的公钥，以及一个永不离开其所有者的私钥。任何人都可以使用公钥加密消息或验证签名，但只有私钥持有者可以解密或签名。实际上，TLS 等系统结合了两个世界——使用非对称密钥交换（如 X25519）达成短期的对称会话密钥，然后使用快速 AEAD 密码（如 AES-GCM 或 ChaCha20-Poly1305）加密批量流量。',
          ],
        },
        {
          heading: '分组密码、流密码与 RC4 的教训',
          paragraphs: [
            '对称加密分为两种主要设计。分组密码（如 AES，高级加密标准）通过多轮替换和置换处理固定大小的数据块（每次 128 位），并配合 GCM（Galois/Counter Mode）等操作模式，以认证加密任意长度的消息。',
            '流密码生成连续的伪随机密钥流，并按字节与明文异或。ChaCha20 是 TLS 1.3 和移动设备中使用的领先现代流密码。历史上，RC4（Rivest Cipher 4）在 WEP 和早期 TLS 中扮演了该角色。尽管 RC4 非常快速且简洁，但它存在早期密钥流偏差和相关密钥弱点，导致 RFC 7465 将其从 TLS 中禁止。在任何流密码中重复使用密钥流会造成灾难性的“一次一密重复”，允许攻击者将密文互相异或并抵消密钥。',
          ],
        },
        {
          heading: '密码学哈希函数与 HMAC',
          paragraphs: [
            '密码学哈希函数（如 SHA-256 或 BLAKE3）将任意大小的输入压缩为固定长度的摘要。与加密不同，哈希化是严格单向的：没有密钥也没有解密步骤。安全的哈希函数抵抗原像攻击（将摘要逆转回输入）、第二原像攻击和碰撞攻击（找到两个具有相同摘要的不同输入）。',
            '当你需要使用共享秘密密钥来验证消息时，简单哈希是不够的，因为攻击者可以修改消息并重新计算哈希。HMAC（基于哈希的消息认证码）通过将密码学哈希函数与秘密密钥以嵌套构造组合起来解决这个问题，既保证了完整性也保证了真实性。',
          ],
        },
        {
          heading: '认证加密与现代最佳实践',
          paragraphs: [
            '历史上，许多泄露事件的发生不是因为核心密码被破解，而是因为加密缺乏完整性验证——从而导致填充预言机攻击和比特翻转攻击。现代工程师因此默认采用 AEAD（带关联数据的认证加密）构造，在单个经过验证的原语中结合机密性和篡改检测：',
          ],
          bullets: [
            '对称加密使用 AES-256-GCM 或 ChaCha20-Poly1305——绝不使用 ECB 模式、DES 或 RC4。',
            '密码哈希使用 Argon2id、scrypt 或 bcrypt——绝不使用普通的 SHA-256 或 MD5。',
            '在 GCM、CTR 或流密码中，绝不与同一密钥重复使用 nonce 或 IV。',
            '所有密钥和 nonce 都应从密码学安全的伪随机数生成器（CSPRNG）生成。',
            '将古典密码（如 ROT13、仿射、比菲德和恩尼格玛）严格视为教育工具和谜题。',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Guide de Cryptographie — Cryptographie Moderne, Chiffres de Flux et par Blocs, Hachage & HMAC | rot-13.com',
      metaDescription: 'Guide complet sur la cryptographie moderne : chiffres par blocs, RC4, fonctions de hachage, HMAC, chiffrement symétrique et asymétrique.',
      metaKeywords: 'cryptographie, cryptographie moderne, chiffre par bloc, rc4, fonction de hachage, hmac, chiffrement symétrique, chiffrement asymétrique',
      h1: 'Guide de Cryptographie',
      subtitle: 'La cryptographie moderne et ses briques de base',
      intro:
        "La cryptographie est la science et la pratique de l'ingénierie visant à sécuriser l'information et les communications en présence d'adversaires. Alors que les chiffres classiques se concentraient presque exclusivement sur le masquage des messages écrits, la cryptographie moderne sous-tend la banque en ligne, la messagerie privée, la navigation HTTPS, les mises à jour logicielles, les signatures numériques et le stockage dans le cloud. Ce guide présente les objectifs fondamentaux de la cryptographie, compare les systèmes symétriques et asymétriques, et introduit les blocs de construction essentiels utilisés dans l'ingénierie de sécurité moderne.",
      ctaText: 'Testez les chiffres classiques et par flot dans notre outil :',
      ctaLinkLabel: 'Ouvrir le Pipeline →',
      sections: [
        {
          heading: 'Les Quatre Objectifs Fondamentaux de la Cryptographie',
          paragraphs: [
            'Les protocoles cryptographiques modernes sont évalués selon quatre propriétés de sécurité fondamentales. Selon l’application, un système peut nécessiter une, plusieurs ou les quatre garanties simultanément :',
          ],
          table: {
            headers: ['Objectif', 'Définition', 'Exemple Quotidien'],
            rows: [
              ['Confidentialité', 'Seules les parties autorisées détentrices de la bonne clé peuvent lire le texte en clair.', 'Chiffrement du trafic HTTPS avec TLS'],
              ['Intégrité', 'Toute corruption accidentelle ou manipulation malveillante est détectée de manière fiable.', 'Sommes de contrôle SHA-256 lors de téléchargements de logiciels'],
              ['Authentification', 'La véritable identité de l’expéditeur ou du serveur est vérifiée cryptographiquement.', 'Certificats TLS et signatures d’API HMAC'],
              ['Non-répudiation', 'Un expéditeur ne peut crédiblement nier avoir créé ou signé un message.', 'Signatures numériques sur des commits ou contrats signés'],
            ],
          },
        },
        {
          heading: "Principe de Kerckhoffs : Ne Jamais Se Fier au Secret de l'Algorithme",
          paragraphs: [
            'Fondement de la sécurité moderne, formulé par Auguste Kerckhoffs en 1883, ce principe stipule qu’un cryptosystème doit rester sécurisé même si tout ce qui concerne le système — sauf la clé secrète — est de connaissance publique. Les algorithmes ouverts et révisés par des pairs comme AES, ChaCha20, SHA-256 et Ed25519 ont survécu à des décennies de scrutin par des chercheurs du monde entier. Les schémas propriétaires de « sécurité par l’obscurité » échouent systématiquement dès qu’ils sont analysés par ingénierie inverse.',
          ],
        },
        {
          heading: 'Symétrique vs Asymétrique',
          paragraphs: [
            'Le chiffrement symétrique utilise exactement la même clé secrète partagée pour le chiffrement et le déchiffrement. Comme les opérations symétriques reposent sur des mathématiques bitwise rapides, des recherches et des additions modulaires, elles excellent pour chiffrer des gigaoctets de fichiers, des partitions de disque et des flux réseau. Le principal défi opérationnel est la distribution des clés : comment deux parties éloignées peuvent-elles s’accorder en toute sécurité sur un secret partagé sur un réseau non fiable ?',
            'Le chiffrement asymétrique (à clé publique) résout ce problème en générant une paire de clés mathématiquement liée : une clé publique que quiconque peut inspecter librement, et une clé privée qui ne quitte jamais son propriétaire. N’importe qui peut chiffrer un message ou vérifier une signature à l’aide de la clé publique, mais seul le détenteur de la clé privée peut déchiffrer ou signer. En pratique, des systèmes comme TLS combinent les deux mondes — en utilisant un échange de clés asymétrique (comme X25519) pour convenir d’une clé de session symétrique de courte durée, puis en chiffrant le trafic de masse avec des chiffres AEAD rapides comme AES-GCM ou ChaCha20-Poly1305.',
          ],
        },
        {
          heading: 'Chiffres par blocs, par flot & RC4',
          paragraphs: [
            'Le chiffrement symétrique se divise en deux conceptions principales. Les chiffres par blocs (comme AES, Advanced Encryption Standard) traitent des morceaux de données de taille fixe (128 bits à la fois) à travers plusieurs rondes de substitution et de permutation, associés à un mode d’opération tel que GCM (Galois/Counter Mode) pour chiffrer des messages de longueur arbitraire avec authentification.',
            'Les chiffres par flot génèrent un flux de clés pseudo-aléatoire continu et le XOR octet par octet avec le texte en clair. ChaCha20 est le principal chiffre par flot moderne utilisé dans TLS 1.3 et les appareils mobiles. Historiquement, RC4 (Rivest Cipher 4) a rempli ce rôle dans WEP et le premier TLS. Bien que remarquablement rapide et concise, RC4 a souffert de biais de flux de clés initiaux et de faiblesses liées aux clés qui ont conduit la RFC 7465 à l’interdire dans TLS. Réutiliser un flux de clés dans n’importe quel chiffre par flot crée un catastrophique « two-time pad », permettant aux attaquants d’XORer des textes chiffrés entre eux et d’annuler la clé.',
          ],
        },
        {
          heading: 'Fonctions de hachage & HMAC',
          paragraphs: [
            'Une fonction de hachage cryptographique (comme SHA-256 ou BLAKE3) compresse une entrée de n’importe quelle taille en un condensé de longueur fixe. Contrairement au chiffrement, le hachage est strictement à sens unique : il n’y a pas de clé et pas d’étape de déchiffrement. Les fonctions de hachage sécurisées résistent aux attaques par préimage (inverser un condensé pour retrouver l’entrée), aux attaques par second préimage et aux attaques par collision (trouver deux entrées distinctes ayant le même condensé).',
            "Lorsque vous avez besoin d'authentifier un message à l'aide d'une clé secrète partagée, le hachage simple est insuffisant car un attaquant pourrait modifier le message et recalculer le hachage. HMAC (Code d'authentification de message basé sur le hachage) résout ce problème en combinant une fonction de hachage cryptographique avec une clé secrète dans une construction imbriquée, garantissant à la fois l'intégrité et l'authenticité.",
          ],
        },
        {
          heading: 'Chiffrement Authentifié & Bonnes Pratiques Modernes',
          paragraphs: [
            'Historiquement, de nombreuses violations ne se sont pas produites parce que le chiffre central était cassé, mais parce que le chiffrement manquait de vérification d\'intégrité — permettant les attaques par oracle de remplissage et par retournement de bits. Les ingénieurs modernes privilégient donc par défaut des constructions AEAD (Authenticated Encryption with Associated Data) qui combinent confidentialité et détection d\'altération dans une seule primitive testée :',
          ],
          bullets: [
            'Utilisez AES-256-GCM ou ChaCha20-Poly1305 pour le chiffrement symétrique — jamais le mode ECB, le DES ou le RC4.',
            'Utilisez Argon2id, scrypt ou bcrypt pour le hachage de mots de passe — jamais le simple SHA-256 ou le MD5.',
            'N\'utilisez jamais un nonce ou un IV avec la même clé dans GCM, CTR ou les chiffres par flot.',
            'Générez toutes les clés et nonces à partir d\'un générateur de nombres pseudo-aléatoires cryptographiquement sécurisé (CSPRNG).',
            'Traitez les chiffres classiques comme ROT13, Affine, Bifid et Enigma strictement comme des outils éducatifs et des énigmes.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Kryptographie-Leitfaden — Moderne Kryptographie, Strom- & Blockchiffren, Hash & HMAC | rot-13.com',
      metaDescription: 'Umfassender Leitfaden zur modernen Kryptographie: Blockchiffren, RC4-Stromchiffre, Hashfunktionen, HMAC, symmetrische und asymmetrische Verschlüsselung.',
      metaKeywords: 'kryptographie, moderne kryptographie, blockchiffre, rc4, hashfunktion, hmac, symmetrische verschlüsselung, asymmetrische verschlüsselung',
      h1: 'Kryptographie-Leitfaden',
      subtitle: 'Moderne Kryptographie und ihre Bausteine',
      intro:
        'Kryptographie ist die wissenschaftliche und ingenieurwissenschaftliche Praxis, Informationen und Kommunikationen in Gegenwart von Gegnern zu sichern. Während klassische Chiffren sich fast ausschließlich auf das Verstecken geschriebener Nachrichten konzentrierten, bildet moderne Kryptographie die Grundlage für Online-Banking, private Nachrichten, HTTPS-Webbrowsing, Software-Updates, digitale Signaturen und Cloud-Speicher. Dieser Leitfaden skizziert die Kernziele der Kryptographie, vergleicht symmetrische und asymmetrische Systeme und stellt die wesentlichen Bausteine vor, die in der modernen Sicherheitstechnik verwendet werden.',
      ctaText: 'Probieren Sie klassische und Stromchiffren direkt aus:',
      ctaLinkLabel: 'Pipeline öffnen →',
      sections: [
        {
          heading: 'Die Vier Kerneziele der Kryptographie',
          paragraphs: [
            'Moderne kryptographische Protokolle werden anhand von vier grundlegenden Sicherheitseigenschaften bewertet. Je nach Anwendung kann ein System eine, mehrere oder alle vier Garantien gleichzeitig erfordern:',
          ],
          table: {
            headers: ['Ziel', 'Definition', 'Alltagsbeispiel'],
            rows: [
              ['Vertraulichkeit', 'Nur autorisierte Parteien mit dem richtigen Schlüssel können den Klartext lesen.', 'Verschlüsselung des HTTPS-Verkehrs mit TLS'],
              ['Integrität', 'Jegliche zufällige Beschädigung oder böswillige Manipulation wird zuverlässig erkannt.', 'SHA-256-Prüfsummen bei Software-Downloads'],
              ['Authentizität', 'Die wahre Identität des Absenders oder Servers wird kryptografisch bestätigt.', 'TLS-Zertifikate und HMAC-API-Signaturen'],
              ['Nichtabstreitbarkeit', 'Ein Absender kann nicht glaubhaft leugnen, eine Nachricht erstellt oder unterzeichnet zu haben.', 'Digitale Signaturen auf signierten Commits oder Verträgen'],
            ],
          },
        },
        {
          heading: 'Kerckhoffs’s Prinzip: Nie auf die Geheimhaltung des Algorithmus Verlassen',
          paragraphs: [
            'Ein Grundpfeiler der modernen Sicherheit, formuliert von Auguste Kerckhoffs im Jahr 1883, besagt, dass ein Kryptosystem sicher bleiben sollte, selbst wenn alles über das System – außer dem geheimen Schlüssel – öffentlich bekannt ist. Offene, peer-reviewte Algorithmen wie AES, ChaCha20, SHA-256 und Ed25519 haben jahrzehntelanger Prüfung durch globale Forscher standgehalten. Proprietäre „Security through Obscurity“-Schemata scheitern routinemäßig, sobald sie rückentwickelt werden.',
          ],
        },
        {
          heading: 'Symmetrische vs. asymmetrische Kryptographie',
          paragraphs: [
            'Symmetrische Kryptographie verwendet genau denselben geheimen gemeinsamen Schlüssel sowohl für Verschlüsselung als auch für Entschlüsselung. Da symmetrische Operationen auf schnellen bitweisen Mathematik, Lookups und modularen Additionen basieren, sind sie hervorragend geeignet, um Gigabytes von Dateien, Partitionen und Netzwerkströmen zu verschlüsseln. Die primäre operationelle Herausforderung ist die Schlüsselverteilung: Wie können zwei entfernte Parteien sicher einen gemeinsamen Schlüssel über ein unvertrauenswürdiges Netzwerk vereinbaren?',
            'Asymmetrische (Public-Key-)Kryptographie löst dieses Problem, indem sie ein mathematisch verknüpftes Schlüsselpaar generiert: einen öffentlichen Schlüssel, den jeder frei einsehen kann, und einen privaten Schlüssel, der niemals seinen Besitzer verlässt. Jeder kann eine Nachricht verschlüsseln oder eine Signatur mit dem öffentlichen Schlüssel verifizieren, aber nur der Inhaber des privaten Schlüssels kann entschlüsseln oder signieren. In der Praxis kombinieren Systeme wie TLS beide Welten – unter Verwendung asymmetrischer Schlüsselaustausch (wie X25519), um sich auf einen kurzlebigen symmetrischen Sitzungsschlüssel zu einigen, und dann den Massentraffic mit schnellen AEAD-Chiffren wie AES-GCM oder ChaCha20-Poly1305 zu verschlüsseln.',
          ],
        },
        {
          heading: 'Blockchiffren, Stromchiffren & Die Lehre von RC4',
          paragraphs: [
            'Symmetrische Verschlüsselung teilt sich in zwei Hauptdesigns auf. Blockchiffren – wie AES (Advanced Encryption Standard) – verarbeiten Datenblöcke fester Größe (128 Bit auf einmal) durch mehrere Runden von Substitution und Permutation, gekoppelt mit einem Betriebsmodus wie GCM (Galois/Counter Mode), um Nachrichten beliebiger Länge mit Authentifizierung zu verschlüsseln.',
            'Stromchiffren erzeugen einen kontinuierlichen Pseudozufallsschlüsselstrom und XORen ihn byte-weise mit dem Klartext. ChaCha20 ist der führende moderne Stromchiffre, der in TLS 1.3 und mobilen Geräten verwendet wird. Historisch nahm RC4 (Rivest Cipher 4) diese Rolle in WEP und frühem TLS ein. Obwohl bemerkenswert schnell und prägnant, litt RC4 unter frühen Schlüsselstrom-Biasen und verwandten-Schlüssel-Schwächen, die dazu führten, dass RFC 7465 es aus TLS verbot. Die Wiederverwendung eines Schlüsselstroms in einem beliebigen Stromchiffre schafft einen katastrophalen „Two-Time Pad“, der Angreifern erlaubt, Geheimtexte miteinander zu XORen und den Schlüssel zu eliminieren.',
          ],
        },
        {
          heading: 'Kryptographische Hashfunktionen & HMAC',
          paragraphs: [
            'Eine kryptographische Hashfunktion (wie SHA-256 oder BLAKE3) komprimiert Eingaben beliebiger Größe auf einen Digest fester Länge. Im Gegensatz zur Verschlüsselung ist Hashing strikt einweg: Es gibt keinen Schlüssel und keinen Entschlüsselungsschritt. Sichere Hashfunktionen widerstehen Preimage-Angriffen (Rückführung eines Digests auf die Eingabe), Second-Preimage-Angriffen und Kollisionsangriffen (Finden zweier unterschiedlicher Eingaben mit demselben Digest).',
            'Wenn Sie eine Nachricht mit einem geheimen gemeinsamen Schlüssel authentisieren müssen, ist einfaches Hashing unzureichend, weil ein Angreifer die Nachricht modifizieren und den Hash neu berechnen könnte. HMAC (Hash-based Message Authentication Code) löst dieses Problem, indem es eine kryptographische Hashfunktion mit einem geheimen Schlüssel in einer verschachtelten Konstruktion kombiniert und sowohl Integrität als auch Authentizität garantiert.',
          ],
        },
        {
          heading: 'Authentifizierte Verschlüsselung & Moderne Best Practices',
          paragraphs: [
            'Historisch ereigneten sich viele Verletzungen nicht, weil der Kernchiffre gebrochen wurde, sondern weil die Verschlüsselung keine Integritätsverifizierung bot – was Padding-Oracle- und Bit-Flipping-Angriffe ermöglichte. Moderne Ingenieure verlassen sich daher standardmäßig auf AEAD-Konstruktionen (Authenticated Encryption with Associated Data), die Vertraulichkeit und Manipulationserkennung in einem einzigen getesteten Primitiv kombinieren:',
          ],
          bullets: [
            'Verwenden Sie AES-256-GCM oder ChaCha20-Poly1305 für symmetrische Verschlüsselung – niemals ECB-Modus, DES oder RC4.',
            'Verwenden Sie Argon2id, scrypt oder bcrypt für Passwort-Hashing – niemals einfaches SHA-256 oder MD5.',
            'Wiederverwenden Sie niemals einen Nonce oder IV mit demselben Schlüssel in GCM, CTR oder Stromchiffren.',
            'Generieren Sie alle Schlüssel und Nonces aus einem kryptographisch sicheren Pseudozufallszahlengenerator (CSPRNG).',
            'Behandeln Sie klassische Chiffren wie ROT13, Affine, Bifid und Enigma strikt als pädagogische Werkzeuge und Rätsel.',
          ],
        },
      ],
    },
    pt: {
      metaTitle: 'Guia de Criptografia — Criptografia Moderna, Cifras de Fluxo e Bloco, Hash e HMAC | rot-13.com',
      metaDescription: 'Guia completo sobre criptografia moderna: cifras de bloco, RC4, funções hash, HMAC e criptografia simétrica e assimétrica.',
      metaKeywords: 'criptografia, criptografia moderna, cifra de bloco, rc4, função hash, hmac, criptografia simétrica, criptografia assimétrica',
      h1: 'Guia de Criptografia',
      subtitle: 'Criptografia moderna e seus blocos fundamentais',
      intro:
        'A criptografia é a ciência e a prática de engenharia de proteger informações e comunicações na presença de adversários. Enquanto as cifras clássicas se concentraram quase exclusivamente em ocultar mensagens escritas, a criptografia moderna sustenta bancos online, mensagens privadas, navegação web HTTPS, atualizações de software, assinaturas digitais e armazenamento em nuvem. Este guia descreve os objetivos fundamentais da criptografia, compara sistemas simétricos e assimétricos e introduz os blocos de construção essenciais usados na engenharia de segurança moderna.',
      ctaText: 'Explore cifras clássicas e de fluxo na nossa ferramenta:',
      ctaLinkLabel: 'Abrir o Pipeline →',
      sections: [
        {
          heading: 'Os Quatro Objetivos Fundamentais da Criptografia',
          paragraphs: [
            'Os protocolos criptográficos modernos são avaliados com base em quatro propriedades de segurança fundamentais. Dependendo da aplicação, um sistema pode exigir uma, várias ou todas as quatro garantias simultaneamente:',
          ],
          table: {
            headers: ['Objetivo', 'Definição', 'Exemplo do Cotidiano'],
            rows: [
              ['Confidencialidade', 'Somente partes autorizadas com a chave correta podem ler o texto simples.', 'Criptografia de tráfego HTTPS com TLS'],
              ['Integridade', 'Qualquer corrupção acidental ou adulteração maliciosa é detectada de forma confiável.', 'Som de verificação SHA-256 em downloads de software'],
              ['Autenticação', 'A verdadeira identidade do remetente ou servidor é verificada criptograficamente.', 'Certificados TLS e assinaturas de API HMAC'],
              ['Não repúdio', 'O remetente não pode credivelmente negar ter criado ou assinado uma mensagem.', 'Assinaturas digitais em commits assinados ou contratos'],
            ],
          },
        },
        {
          heading: 'Princípio de Kerckhoffs: Nunca Confie no Sigilo do Algoritmo',
          paragraphs: [
            'Um pilar da segurança moderna, formulado por Auguste Kerckhoffs em 1883, afirma que um criptossistema deve permanecer seguro mesmo que tudo sobre o sistema — exceto a chave secreta — seja conhecimento público. Algoritmos abertos e revisados por pares como AES, ChaCha20, SHA-256 e Ed25519 sobreviveram a décadas de escrutínio por pesquisadores globais. Esquemas proprietários de "segurança através da obscuridade" rotineiramente falham no momento em que são engenharia reversa.',
          ],
        },
        {
          heading: 'Criptografia Simétrica vs Assimétrica',
          paragraphs: [
            'A criptografia simétrica usa exatamente a mesma chave secreta compartilhada tanto para criptografia quanto para descriptografia. Como operações simétricas dependem de matemática bitwise rápida, buscas e adições modulares, elas se destacam na criptografia de gigabytes de arquivos, partições de disco e fluxos de rede. O principal desafio operacional é a distribuição de chaves: como duas partes distantes podem concordar com segurança sobre um segredo compartilhado em uma rede não confiável?',
            'A criptografia assimétrica (de chave pública) resolve esse problema gerando um par de chaves matematicamente vinculado: uma chave pública que qualquer um pode inspecionar livremente, e uma chave privada que nunca deixa seu proprietário. Qualquer pessoa pode criptografar uma mensagem ou verificar uma assinatura usando a chave pública, mas apenas o titular da chave privada pode descriptografar ou assinar. Na prática, sistemas como o TLS combinam ambos os mundos — usando troca de chaves assimétricas (como X25519) para concordar com uma chave de sessão simétrica curta, e então criptografando tráfego em massa com cifras AEAD rápidas como AES-GCM ou ChaCha20-Poly1305.',
          ],
        },
        {
          heading: 'Cifras de Bloco, Cifras de Fluxo e a Lição do RC4',
          paragraphs: [
            'A criptografia simétrica se divide em dois projetos principais. Cifras de bloco — como AES (Advanced Encryption Standard) — processam pedaços de dados de tamanho fixo (128 bits por vez) através de múltiplas rodadas de substituição e permutação, combinadas com um modo de operação como GCM (Galois/Counter Mode) para criptografar mensagens de comprimento arbitrário com autenticação.',
            'Cifras de fluxo geram um fluxo de chaves pseudoaleatório contínuo e fazem XOR byte a byte com o texto simples. ChaCha20 é a principal cifra de fluxo moderna usada em TLS 1.3 e dispositivos móveis. Historicamente, RC4 (Rivest Cipher 4) desempenhou esse papel em WEP e no TLS antigo. Embora notavelmente rápido e conciso, o RC4 sofreu de vieses iniciais de fluxo de chaves e fraquezas de chaves relacionadas que levaram a RFC 7465 a banir o RC4 do TLS. Reutilizar um fluxo de chaves em qualquer cifra de fluxo cria um devastador "padrão de dois tempos", permitindo que atacantes façam XOR de textos cifrados juntos e cancelem a chave.',
          ],
        },
        {
          heading: 'Funções Hash Criptográficas e HMAC',
          paragraphs: [
            'Uma função hash criptográfica (como SHA-256 ou BLAKE3) comprime uma entrada de qualquer tamanho em um resumo de tamanho fixo. Diferente da criptografia, o hash é estritamente unidirecional: não há chave nem etapa de descriptografia. Funções hash seguras resistem a ataques de pré-imagem (reverter um resumo de volta para a entrada), ataques de segunda pré-imagem e ataques de colisão (encontrar duas entradas distintas com o mesmo resumo).',
            'Quando você precisa autenticar uma mensagem usando uma chave secreta compartilhada, o hashing simples é insuficiente porque um atacante poderia modificar a mensagem e recomputar o hash. HMAC (Código de Autenticação de Mensagem baseado em Hash) resolve isso combinando uma função hash criptográfica com uma chave secreta em uma construção aninhada, garantindo tanto integridade quanto autenticidade.',
          ],
        },
        {
          heading: 'Criptografia Autenticada e Melhores Práticas Modernas',
          paragraphs: [
            'Historicamente, muitas violações ocorreram não porque o ciframento central foi quebrado, mas porque a criptografia não tinha verificação de integridade — permitindo ataques de oracle de preenchimento e de inversão de bits. Portanto, engenheiros modernos padrão para construções AEAD (Authenticated Encryption with Associated Data) que combinam confidencialidade e detecção de adulteração em um único primitivo testado:',
          ],
          bullets: [
            'Use AES-256-GCM ou ChaCha20-Poly1305 para criptografia simétrica — nunca modo ECB, DES ou RC4.',
            'Use Argon2id, scrypt ou bcrypt para hash de senhas — nunca SHA-256 simples ou MD5.',
            'Nunca reutilize um nonce ou IV com a mesma chave em GCM, CTR ou cifras de fluxo.',
            'Gere todas as chaves e nonces a partir de um gerador de números pseudoaleatórios criptograficamente seguro (CSPRNG).',
            'Trate cifras clássicas como ROT13, Afim, Bifid e Enigma estritamente como ferramentas educativas e quebra-cabeças.',
          ],
        },
      ],
    },
    ko: {
      metaTitle: '암호학 가이드 — 현대 암호학, 스트림 및 블록 암호, 해시 & HMAC | rot-13.com',
      metaDescription: '현대 암호학에 대한 완전한 안내서: 블록 암호, RC4 스트림 암호, 해시 함수, HMAC, 대칭 및 비대칭 암호화.',
      metaKeywords: '암호학, 현대 암호학, 블록 암호, rc4, 해시 함수, hmac, 대칭 암호화, 비대칭 암호화',
      h1: '암호학 가이드',
      subtitle: '현대 암호학과 핵심 구성 요소',
      intro:
        '암호학은 공격자가 존재하는 환경에서 정보와 통신을 보호하는 과학 및 엔지니어링 실천입니다. 고전 암호가 주로 서면 메시지 은폐에 초점을 맞춘 반면, 현대 암호학은 온라인 뱅킹, 개인 메시징, HTTPS 웹 브라우징, 소프트웨어 업데이트, 디지털 서명 및 클라우드 스토리지를 뒷받침합니다. 이 가이드는 암호학의 핵심 목표를 개요하고, 대칭 및 비대칭 시스템을 비교하며, 현대 보안 엔지니어링에서 사용되는 필수 구성 요소를 소개합니다.',
      ctaText: '인터랙티브 도구에서 고전 및 스트림 암호를 체험해 보세요:',
      ctaLinkLabel: '암호 파이프라인 열기 →',
      sections: [
        {
          heading: '암호학의 네 가지 핵심 목표',
          paragraphs: [
            '현대 암호 프로토콜은 네 가지 기초 보안 속성에 따라 평가됩니다. 애플리케이션에 따라 시스템은 하나, 여러 개 또는 모든 네 가지 보증을 동시에 필요로 할 수 있습니다:',
          ],
          table: {
            headers: ['목표', '정의', '일상 예시'],
            rows: [
              ['기밀성', '적절한 키를 가진 승인된 당사자만 평문을 읽을 수 있음.', 'TLS를 사용한 HTTPS 트래픽 암호화'],
              ['무결성', '의도치 않은 손상이나 악의적인 조작이 신뢰할 수 있게 탐지됨.', '소프트웨어 다운로드 시 SHA-256 체크섬'],
              ['인증', '발신자 또는 서버의 진정한 신원이 암호학적으로 검증됨.', 'TLS 인증서 및 HMAC API 서명'],
              ['부인 방지', '발신자가 메시지를 생성하거나 서명했음을 신뢰할 수 없게 부인할 수 없음.', '서명된 커밋 또는 계약서의 디지털 서명'],
            ],
          },
        },
        {
          heading: '케르크호프의 원칙: 알고리즘의 비밀에 의존하지 말라',
          paragraphs: [
            '1883년 오귀스트 케르크호프에 의해 제정된 현대 보안의 초석인 이 원칙은 암호 시스템이 비밀 키를 제외한 모든 것이 공개된 경우에도 안전해야 한다고 말합니다. AES, ChaCha20, SHA-256 및 Ed25519와 같은 공개적이며 피어 리뷰된 알고리즘은 전 세계 연구자들의 수십 년간 심층 검토를 견뎌냈습니다. 독점적인 "보안 이면에 숨기기" 방식은 리버스 엔지니어링되는 순간 정기적으로 실패합니다.',
          ],
        },
        {
          heading: '대칭 암호와 비대칭 암호',
          paragraphs: [
            '대칭 암호는 암호화와 복호화 모두에 정확히 동일한 공유 비밀 키를 사용합니다. 대칭 작업은 빠른 비트 연산, 조회, 모듈러 덧셈에 의존하므로 기가바이트 단위의 파일, 디스크 파티션 및 네트워크 스트림 암호화에 탁월합니다. 주요 운영 과제는 키 분배입니다: 두 원격 당사자가 신뢰할 수 없는 네트워크를 통해 공유 비밀에 어떻게 안전하게 합의할까요?',
            '비대칭(공개 키) 암호는 수학적으로 연결된 키 쌍(누구나 자유롭게 검사할 수 있는 공개 키와 소유자가 떠나지 않는 개인 키)을 생성하여 이 문제를 해결합니다. 누구나 공개 키를 사용하여 메시지를 암호화하거나 서명을 검증할 수 있지만, 개인 키 소유자만이 복호화하거나 서명할 수 있습니다. 실제로는 TLS와 같은 시스템이 두 세계를 결합합니다(비대칭 키 교환(예: X25519)을 사용하여 단기 대칭 세션 키에 합의한 후, AES-GCM 또는 ChaCha20-Poly1305와 같은 빠른 AEAD 암호로 대량 트래픽을 암호화).',
          ],
        },
        {
          heading: '블록 암호, 스트림 암호 및 RC4의 교훈',
          paragraphs: [
            '대칭 암호화는 두 가지 주요 설계로 나뉩니다. 블록 암호(AES와 같은)는 고정 크기 데이터 청크(한 번에 128비트)를 여러 라운드의 치환과 순열을 통해 처리하며, GCM(Galois/Counter Mode)과 같은 작업 모드와 결합하여 임의 길이 메시지를 인증과 함께 암호화합니다.',
            '스트림 암호는 연속적인 의사 난수 키 스트림을 생성하고 평문과 바이트 단위로 XOR 연산합니다. ChaCha20은 TLS 1.3 및 모바일 장치에서 사용되는 주요 현대 스트림 암호입니다. 역사적으로 RC4(Rivest Cipher 4)는 WEP 및 초기 TLS에서 그 역할을 담당했습니다. 놀랍도록 빠르고 간결했음에도 불구하고 RC4는 초기 키 스트림 편향과 관련 키 취약성으로 인해 RFC 7465에 의해 TLS에서 금지되었습니다. 모든 스트림 암호에서 키 스트림을 재사용하면 파괴적인 "두 번 사용 패드"가 생성되어 공격자가 암호문을 서로 XOR 연산하여 키를 취소할 수 있게 합니다.',
          ],
        },
        {
          heading: '암호 해시 함수 및 HMAC',
          paragraphs: [
            '암호 해시 함수(SHA-256 또는 BLAKE3와 같은)는 임의 크기의 입력을 고정 길이의 다이제스트로 압축합니다. 암호화와 달리 해시는 엄격하게 단방향입니다: 키도 복호화 단계도 없습니다. 안전한 해시 함수는 프리이미지 공격(다이제스트를 입력으로 역전), 세컨드 프리이미지 공격, 충돌 공격(동일한 다이제스트를 가진 두 개의 서로 다른 입력 찾기)에 저항합니다.',
            '공유 비밀 키를 사용하여 메시지를 인증해야 할 경우, 단순한 해싱은 충분하지 않습니다. 공격자가 메시지를 수정하고 해시를 다시 계산할 수 있기 때문입니다. HMAC(해시 기반 메시지 인증 코드)는 암호 해시 함수와 비밀 키를 중첩 구조로 결합하여 무결성과 신뢰성을 모두 보장함으로써 이 문제를 해결합니다.',
          ],
        },
        {
          heading: '인증 암호화 및 현대 모범 사례',
          paragraphs: [
            '역사적으로 많은 보안 위반은 핵심 암호가 깨진 것이 아니라 암호화에 무결성 검증이 부족하여 발생했습니다—이로 인해 패딩 오라클 및 비트 플리핑 공격이 가능해졌습니다. 따라서 현대 엔지니어는 비밀성과 조작 탐지를 단일 검증된 원시형에 결합하는 AEAD(연관 데이터가 있는 인증 암호화) 구성을 기본적으로 사용합니다:',
          ],
          bullets: [
            '대칭 암호화에는 AES-256-GCM 또는 ChaCha20-Poly1305를 사용하세요—ECB 모드, DES 또는 RC4는 사용하지 마세요.',
            '비밀번호 해싱에는 Argon2id, scrypt 또는 bcrypt를 사용하세요—일반 SHA-256 또는 MD5는 사용하지 마세요.',
            'GCM, CTR 또는 스트림 암호에서 동일한 키로 논스 또는 IV를 재사용하지 마세요.',
            '모든 키와 논스는 암호학적으로 안전한 의사 난수 생성기(CSPRNG)에서 생성하세요.',
            '고전 암호(ROT13, 아핀, 비피드, 에니그마 등)는 엄격히 교육용 도구 및 퍼즐로 취급하세요.',
          ],
        },
      ],
    },
    it: {
      metaTitle: 'Guida alla Crittografia — Crittografia Moderna, Cifrari di Flusso e a Blocchi, Hash e HMAC | rot-13.com',
      metaDescription: 'Guida completa alla crittografia moderna: cifrari a blocchi, RC4, funzioni hash, HMAC, crittografia simmetrica e asimmetrica.',
      metaKeywords: 'crittografia, crittografia moderna, cifrario a blocchi, rc4, funzione hash, hmac, crittografia simmetrica, crittografia asimmetrica',
      h1: 'Guida alla Crittografia',
      subtitle: 'La crittografia moderna e i suoi componenti',
      intro:
        'La crittografia è la scienza e la pratica ingegneristica per proteggere informazioni e comunicazioni in presenza di avversari. Mentre i cifrari classici si concentravano quasi esclusivamente sul nascondere messaggi scritti, la crittografia moderna è alla base di home banking, messaggistica privata, navigazione HTTPS, aggiornamenti software, firme digitali e archiviazione cloud. Questa guida illustra gli obiettivi fondamentali della crittografia, confronta sistemi simmetrici e asimmetrici e introduce i componenti essenziali utilizzati nell’ingegneria della sicurezza moderna.',
      ctaText: 'Esplora i cifrari classici e a flusso nel nostro strumento:',
      ctaLinkLabel: 'Apri la Pipeline →',
      sections: [
        {
          heading: 'I Quattro Obiettivi Fondamentali della Crittografia',
          paragraphs: [
            'I protocolli crittografici moderni vengono valutati rispetto a quattro proprietà di sicurezza fondamentali. A seconda dell’applicazione, un sistema può richiedere una, diverse o tutte e quattro le garanzie simultaneamente:',
          ],
          table: {
            headers: ['Obiettivo', 'Definizione', 'Esempio Quotidiano'],
            rows: [
              ['Riservatezza', 'Solo le parti autorizzate con la chiave corretta possono leggere il testo in chiaro.', 'Cifratura del traffico HTTPS con TLS'],
              ['Integrità', 'Qualsiasi corruzione accidentale o manomissione malintenzionata viene rilevata in modo affidabile.', 'Checksum SHA-256 nei download di software'],
              ['Autenticazione', 'La vera identità del mittente o del server viene verificata crittograficamente.', 'Certificati TLS e firme API HMAC'],
              ['Non ripudio', 'Un mittente non può credibilmente negare di aver creato o firmato un messaggio.', 'Firme digitali su commit o contratti firmati'],
            ],
          },
        },
        {
          heading: "Principio di Kerckhoffs: Non Fare Mai Affidamento sulla Segretezza dell'Algoritmo",
          paragraphs: [
            'Un pilastro della sicurezza moderna, formulato da Auguste Kerckhoffs nel 1883, afferma che un crittosistema dovrebbe rimanere sicuro anche se tutto del sistema—eccetto la chiave segreta—è di pubblico dominio. Algoritmi aperti e sottoposti a peer review come AES, ChaCha20, SHA-256 ed Ed25519 sono sopravvissuti a decenni di scrutinio da parte di ricercatori globali. I sistemi proprietari di \'sicurezza attraverso l\'oscurità\' falliscono sistematicamente nel momento in cui vengono sottoposti a ingegneria inversa.',
          ],
        },
        {
          heading: 'Crittografia Simmetrica vs Asimmetrica',
          paragraphs: [
            'La crittografia simmetrica utilizza esattamente la stessa chiave segreta condivisa sia per la cifratura che per la decifratura. Poiché le operazioni simmetriche si basano su matematica bitwise veloce, lookup e addizioni modulari, eccellono nel cifrare gigabyte di file, partizioni di disco e flussi di rete. La principale sfida operativa è la distribuzione delle chiavi: come possono due parti distanti concordare in modo sicuro su un segreto condiviso su una rete non attendibile?',
            'La crittografia asimmetrica (a chiave pubblica) risolve questo problema generando una coppia di chiavi matematicamente collegata: una chiave pubblica che chiunque può ispezionare liberamente, e una chiave privata che non abbandona mai il suo proprietario. Chiunque può cifrare un messaggio o verificare una firma utilizzando la chiave pubblica, ma solo il detentore della chiave privata può decifrare o firmare. In pratica, sistemi come TLS combinano entrambi i mondi—usando lo scambio di chiavi asimmetrico (come X25519) per concordare una chiave di sessione simmetrica di breve durata, quindi cifrando il traffico massivo con cifrari AEAD veloci come AES-GCM o ChaCha20-Poly1305.',
          ],
        },
        {
          heading: 'Cifrari a Blocchi, Cifrari a Flusso e la Lezione di RC4',
          paragraphs: [
            'La cifratura simmetrica si divide in due principali progetti. I cifrari a blocchi—come AES (Advanced Encryption Standard)—elaborano blocchi di dati di dimensione fissa (128 bit alla volta) attraverso molti round di sostituzione e permutazione, abbinati a una modalità di operazione come GCM (Galois/Counter Mode) per cifrare messaggi di lunghezza arbitraria con autenticazione.',
            'I cifrari a flusso generano un flusso di chiave pseudocasuale continuo e lo XORano byte per byte con il testo in chiaro. ChaCha20 è il principale cifrario a flusso moderno utilizzato in TLS 1.3 e dispositivi mobili. Storicamente, RC4 (Rivest Cipher 4) ha ricoperto quel ruolo in WEP e nel primo TLS. Sebbene notevolmente veloce e concisa, RC4 ha sofferto di bias iniziali del flusso di chiave e debolezze di chiave correlata che hanno portato la RFC 7465 a bandirla da TLS. Riutilizzare un flusso di chiave in qualsiasi cifrario a flusso crea un catastrofico "two-time pad", permettendo agli attaccanti di fare XOR dei testi cifrati insieme e annullare la chiave.',
          ],
        },
        {
          heading: 'Funzioni Hash Crittografiche e HMAC',
          paragraphs: [
            'Una funzione hash crittografica (come SHA-256 o BLAKE3) comprime un input di qualsiasi dimensione in un digest di lunghezza fissa. A differenza della cifratura, l’hashing è strettamente unidirezionale: non c’è chiave né passo di decifratura. Le funzioni hash sicure resistono ad attacchi di preimmagine (invertire un digest nell’input), attacchi di seconda preimmagine e attacchi di collisione (trovare due input distinti con lo stesso digest).',
            'Quando hai bisogno di autenticare un messaggio utilizzando una chiave segreta condivisa, l’hashing semplice è insufficiente perché un attaccante potrebbe modificare il messaggio e ricalcolare l’hash. HMAC (Hash-based Message Authentication Code) risolve questo problema combinando una funzione hash crittografica con una chiave segreta in una costruzione annidata, garantendo sia integrità che autenticità.',
          ],
        },
        {
          heading: 'Cifratura Autenticata e Migliori Pratiche Moderne',
          paragraphs: [
            'Storicamente, molte violazioni sono avvenute non perché il cifrario centrale fosse rotto, ma perché la cifratura mancava di verifica di integrità—abilitando attacchi di tipo padding-oracle e bit-flipping. Gli ingegneri moderni pertanto predefiniscono costruzioni AEAD (Authenticated Encryption with Associated Data) che combinano riservatezza e rilevamento delle manomissioni in un singolo primitivo testato:',
          ],
          bullets: [
            'Usa AES-256-GCM o ChaCha20-Poly1305 per la cifratura simmetrica—mai modalità ECB, DES o RC4.',
            'Usa Argon2id, scrypt o bcrypt per l’hashing delle password—mai semplice SHA-256 o MD5.',
            'Non riutilizzare mai un nonce o un IV con la stessa chiave in GCM, CTR o cifrari a flusso.',
            'Genera tutte le chiavi e i nonce da un generatore di numeri pseudocasuali crittograficamente sicuro (CSPRNG).',
            'Tratta i cifrari classici come ROT13, Affine, Bifid ed Enigma strettamente come strumenti educativi e rompicapi.',
          ],
        },
      ],
    },
  },
  encoding: {
    en: {
      metaTitle: 'Encoding Schemes — Base64, Base32, URL Encoding, Unicode & More | rot-13.com',
      metaDescription: 'Informational guide to encoding schemes: Base64, Base32, Ascii85, Unicode code points, URL encoding, Punycode, and integer encoding.',
      metaKeywords: 'encoding, Base64, Base32, Ascii85, Unicode code points, URL encoding, Punycode, encoding guide',
      h1: 'Encoding Schemes',
      subtitle: 'How text and binary data are represented in encoded form',
      intro:
        'Encoding is the process of converting information from one representation into another so that computers, networks, and text protocols can store, transmit, and interpret it reliably. Crucially, encoding is not encryption: anyone who knows the public encoding standard can reverse the data instantaneously with no secret key. This guide explains the distinction between encoding, encryption, and hashing, and walks through the most widely used encoding schemes on the modern web.',
      ctaText: 'Convert between Text, Hex, Base64, Binary, and Decimal:',
      ctaLinkLabel: 'Open the Cipher Pipeline →',
      sections: [
        {
          heading: 'Encoding vs Encryption vs Hashing',
          paragraphs: [
            'Beginners frequently mix up these three terms, yet they serve completely different engineering purposes:',
          ],
          table: {
            headers: ['Concept', 'Goal', 'Key Required?', 'Reversible?', 'Examples'],
            rows: [
              ['Encoding', 'Data compatibility & safe transport', 'No', 'Yes (by anyone)', 'UTF-8, Hex, Base64, URL encoding'],
              ['Encryption', 'Confidentiality against adversaries', 'Yes (secret key)', 'Yes (with key)', 'AES-GCM, ChaCha20, Enigma, Affine'],
              ['Hashing', 'Integrity & fixed-size fingerprints', 'No (HMAC uses key)', 'No (one-way)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Unicode Code Points & UTF-8',
          paragraphs: [
            'Computers do not store letters, punctuation, or emoji directly—they store numbers. Early computing relied on 7-bit ASCII, which represented only 128 English characters and control codes. To support every human writing system in one unified standard, Unicode assigns each character a unique numeric code point written in hexadecimal with a U+ prefix (for example, U+0041 for "A", U+00E9 for "é", and U+65E5 for "日").',
            'UTF-8 is the dominant encoding that turns Unicode code points into raw bytes. It uses 1 byte for standard ASCII characters (keeping older systems compatible), 2 bytes for most European accented letters, 3 bytes for most East Asian scripts, and 4 bytes for emoji and supplementary symbols. Because UTF-8 is self-synchronizing and unambiguous, it powers over 98% of the modern web.',
          ],
        },
        {
          heading: 'Binary, Decimal & Hexadecimal Representations',
          paragraphs: [
            'Every byte consists of 8 bits (values 0 through 255). Writing out long binary strings like "01001000 01101001" is error-prone for humans, so engineers routinely use hexadecimal (base 16). Each hex digit represents exactly 4 bits (a nibble), meaning every byte maps cleanly to two characters from 0–9 and A–F. Decimal (base 10) lists each byte’s numeric value directly, which is helpful for classroom demonstrations and modular arithmetic.',
          ],
        },
        {
          heading: 'Base64, Base32 & Ascii85',
          paragraphs: [
            'Many legacy protocols—such as email (SMTP), JSON APIs, and URLs—were designed around printable text rather than arbitrary binary bytes. Base64 solves this by taking groups of 3 raw bytes (24 bits), splitting them into four 6-bit numbers, and mapping each number to one of 64 printable ASCII characters (A–Z, a–z, 0–9, +, /), using "=" as trailing padding. The tradeoff is a modest ~33% size overhead.',
            'Base32 narrows the alphabet to 32 unambiguous uppercase letters and digits (A–Z, 2–7), making it resilient to case-insensitive filesystems and human transcription (commonly used for TOTP two-factor secrets). Ascii85 (Base85) packs 4 bytes into 5 printable characters, trimming overhead from 33% down to 25% in formats like PDF and Git patches.',
          ],
          table: {
            headers: ['Scheme', 'Alphabet Size', 'Size Overhead', 'Common Use Cases'],
            rows: [
              ['Hexadecimal', '16 (0–9, A–F)', '100% (2×)', 'Debugging, hashes, RC4 ciphertext inspection'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'TOTP secrets, case-insensitive identifiers'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URIs, email attachments, API payloads'],
              ['Ascii85', '85 printable ASCII', '25%', 'PDF streams, compact binary-in-text formats'],
              ['URL Encoding', '%XX percent-escapes', 'Variable', 'Query parameters and non-ASCII URL paths'],
            ],
          },
        },
        {
          heading: 'URL Encoding & Punycode',
          paragraphs: [
            'Uniform Resource Locators (URLs) reserve certain characters (like ?, &, =, /, and #) for structural syntax. Percent-encoding (URL encoding) converts spaces and reserved or non-ASCII bytes into a "%" sign followed by two hexadecimal digits—for instance, turning a space into "%20". Similarly, Punycode (defined by RFC 3492) encodes internationalized domain names containing accented, Cyrillic, Arabic, or CJK characters into ASCII strings prefixed with "xn--", keeping the global Domain Name System compatible with legacy ASCII infrastructure.',
          ],
        },
        {
          heading: 'Why Encoding Matters in Cipher Pipelines',
          paragraphs: [
            'When chaining classical and byte-oriented ciphers such as RC4, ciphertext bytes frequently fall outside printable ASCII. If you try to render those bytes directly as UTF-8 text, invalid sequences turn into replacement characters (), permanently corrupting the output if copied. Switching the Viewer node in rot-13.com to Hex, Base64, Binary, or Decimal preserves every single bit losslessly, letting you inspect, copy, share, and reverse-propagate binary ciphertext cleanly.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Esquemas de Codificación — Base64, Base32, URL Encoding, Unicode y Más | rot-13.com',
      metaDescription: 'Guía informativa completa sobre esquemas de codificación: Base64, Base32, Ascii85, puntos de código Unicode, codificación URL, Punycode y codificación de enteros.',
      metaKeywords: 'codificación, Base64, Base32, Ascii85, puntos de código Unicode, codificación URL, Punycode, guía de codificación',
      h1: 'Esquemas de Codificación',
      subtitle: 'Cómo se representan el texto y los datos binarios en forma codificada',
      intro:
        'La codificación es el proceso de convertir información de una representación a otra para que las computadoras, redes y protocolos de texto puedan almacenar, transmitir e interpretarla de forma fiable. Crucialmente, la codificación no es cifrado: cualquiera que conozca el estándar público de codificación puede revertir los datos al instante sin necesidad de una clave secreta. Esta guía explica la distinción entre codificación, cifrado y hashing, y recorre los esquemas de codificación más utilizados en la web moderna.',
      ctaText: 'Convierte entre Texto, Hex, Base64, Binario y Decimal:',
      ctaLinkLabel: 'Abrir el Pipeline de Cifrado →',
      sections: [
        {
          heading: 'Codificación vs Cifrado vs Hashing',
          paragraphs: [
            'Los principiantes confunden con frecuencia estos tres términos, pero sirven para fines de ingeniería completamente diferentes:',
          ],
          table: {
            headers: ['Concepto', 'Objetivo', '¿Se requiere clave?', '¿Reversible?', 'Ejemplos'],
            rows: [
              ['Codificación', 'Compatibilidad de datos y transporte seguro', 'No', 'Sí (por cualquiera)', 'UTF-8, Hex, Base64, codificación URL'],
              ['Cifrado', 'Confidencialidad contra adversarios', 'Sí (clave secreta)', 'Sí (con clave)', 'AES-GCM, ChaCha20, Enigma, Afín'],
              ['Hashing', 'Integridad y huellas dactilares de tamaño fijo', 'No (HMAC usa clave)', 'No (unidireccional)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Puntos de Código Unicode y UTF-8',
          paragraphs: [
            'Las computadoras no almacenan letras, signos de puntuación o emojis directamente—almacenan números. La computación temprana se basó en ASCII de 7 bits, que representaba solo 128 caracteres ingleses y códigos de control. Para soportar todos los sistemas de escritura humanos en un estándar unificado, Unicode asigna a cada carácter un punto de código numérico único escrito en hexadecimal con el prefijo U+ (por ejemplo, U+0041 para "A", U+00E9 para "é" y U+65E5 para "日").',
            'UTF-8 es la codificación dominante que convierte los puntos de código Unicode en bytes sin formato. Usa 1 byte para caracteres ASCII estándar (manteniendo la compatibilidad con sistemas antiguos), 2 bytes para la mayoría de las letras europeas con acento, 3 bytes para la mayoría de las escrituras del este asiático y 4 bytes para emojis y símbolos suplementarios. Debido a que UTF-8 es auto-sincronizante y sin ambigüedades, impulsa más del 98% de la web moderna.',
          ],
        },
        {
          heading: 'Representaciones Binaria, Decimal y Hexadecimal',
          paragraphs: [
            'Cada byte consiste en 8 bits (valores del 0 al 255). Escribir largas cadenas binarias como "01001000 01101001" es propenso a errores para los humanos, por lo que los ingenieros utilizan habitualmente el hexadecimal (base 16). Cada dígito hexadecimal representa exactamente 4 bits (un nibble), lo que significa que cada byte se asigna limpiamente a dos caracteres del 0–9 y A–F. El decimal (base 10) enumera el valor numérico de cada byte directamente, lo que es útil para demostraciones en el aula y aritmética modular.',
          ],
        },
        {
          heading: 'Base64, Base32 y Ascii85',
          paragraphs: [
            'Muchos protocolos heredados—como el correo electrónico (SMTP), las API de JSON y las URL—estaban diseñados en torno al texto imprimible en lugar de bytes binarios arbitrarios. Base64 resuelve esto tomando grupos de 3 bytes sin formato (24 bits), dividiéndolos en cuatro números de 6 bits y asignando cada número a uno de los 64 caracteres ASCII imprimibles (A–Z, a–z, 0–9, +, /), usando "=" como relleno al final. La compensación es un modesto ~33% de sobrecarga de tamaño.',
            'Base32 reduce el alfabeto a 32 letras mayúsculas y dígitos inequívocos (A–Z, 2–7), lo que lo hace resistente a sistemas de archivos que no distinguen mayúsculas de minúsculas y a la transcripción humana (comúnmente utilizado para secretos TOTP de autenticación de dos factores). Ascii85 (Base85) empaqueta 4 bytes en 5 caracteres imprimibles, reduciendo la sobrecarga del 33% al 25% en formatos como PDF y parches de Git.',
          ],
          table: {
            headers: ['Esquema', 'Tamaño del Alfabeto', 'Sobrecarga de Tamaño', 'Casos de Uso Comunes'],
            rows: [
              ['Hexadecimal', '16 (0–9, A–F)', '100% (2×)', 'Depuración, hashes, inspección de texto cifrado RC4'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'Secretos TOTP, identificadores que no distinguen mayúsculas'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URIs, archivos adjuntos de correo electrónico, cargas de API'],
              ['Ascii85', '85 ASCII imprimibles', '25%', 'Flujos PDF, formatos binario-en-texto compactos'],
              ['Codificación URL', 'Escapes %XX', 'Variable', 'Parámetros de consulta y rutas de URL no ASCII'],
            ],
          },
        },
        {
          heading: 'Codificación URL y Punycode',
          paragraphs: [
            'Los Localizadores de Recursos Uniformes (URL) reservan ciertos caracteres (como ?, &, =, / y #) para la sintaxis estructural. La codificación por porcentaje (codificación URL) convierte espacios y bytes reservados o no ASCII en un signo "%" seguido de dos dígitos hexadecimales—por ejemplo, convirtiendo un espacio en "%20". De manera similar, Punycode (definido por RFC 3492) codifica nombres de dominio internacionalizados que contienen caracteres con acento, cirílicos, árabes o CJK en cadenas ASCII con el prefijo "xn--", manteniendo el Sistema Global de Nombres de Dominio compatible con la infraestructura ASCII heredada.',
          ],
        },
        {
          heading: 'Por Qué la Codificación Importa en los Pipelines de Cifrado',
          paragraphs: [
            'Al encadenar cifrados clásicos y orientados a bytes como RC4, los bytes del texto cifrado con frecuencia caen fuera del ASCII imprimible. Si intentas renderizar esos bytes directamente como texto UTF-8, las secuencias no válidas se convierten en caracteres de reemplazo (), corrompiendo permanentemente la salida si se copia. Cambiar el nodo Visor en rot-13.com a Hex, Base64, Binario o Decimal preserva cada bit sin pérdida, permitiéndote inspeccionar, copiar, compartir y retropropagar el texto cifrado binario limpiamente.',
          ],
        },
      ],
    },
    ja: {
      metaTitle: 'エンコーディング方式 — Base64, Base32, URLエンコード, Unicode など | rot-13.com',
      metaDescription: 'エンコーディング方式の完全解説ガイド: Base64, Base32, Ascii85, Unicodeコードポイント, URLエンコード, Punycode, 整数エンコーディング.',
      metaKeywords: 'エンコーディング, Base64, Base32, Ascii85, Unicodeコードポイント, URLエンコード, Punycode',
      h1: 'エンコーディング方式',
      subtitle: 'テキストとバイナリデータがエンコード形式で表現される仕組み',
      intro:
        'エンコーディングとは、コンピュータ、ネットワーク、テキストプロトコルが情報を信頼して保存・送信・解釈できるよう、ある表現から別の表現へ変換するプロセスです。重要なのは、エンコーディングは暗号化ではないということです。公開のエンコーディング標準を知っていれば、誰でも秘密鍵なしで即座にデータを元に戻せます。このガイドではエンコーディング、暗号化、ハッシュの違いを説明し、現代のウェブで最も広く使用されているエンコーディング方式を解説します。',
      ctaText: 'テキスト、Hex、Base64、バイナリ、10進数の間で変換：',
      ctaLinkLabel: '暗号パイプラインを開く →',
      sections: [
        {
          heading: 'エンコーディング vs 暗号化 vs ハッシュ',
          paragraphs: [
            '初心者はこれら3つの用語を混同しがちですが、それぞれが全く異なるエンジニアリング目的を持っています：',
          ],
          table: {
            headers: ['概念', '目的', 'キーが必要か？', '可逆か？', '例'],
            rows: [
              ['エンコーディング', 'データ互換性と安全な転送', 'いいえ', 'はい（誰でも）', 'UTF-8, Hex, Base64, URLエンコード'],
              ['暗号化', '敵に対する機密性', 'はい（秘密鍵）', 'はい（鍵あり）', 'AES-GCM, ChaCha20, エニグマ, アフィン'],
              ['ハッシュ', '整合性と固定長フィンガープリント', 'いいえ（HMACは鍵を使用）', 'いいえ（一方向）', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Unicode コードポイントと UTF-8',
          paragraphs: [
            'コンピュータは文字や句読点、絵文字を直接保存しません—数値を保存します。初期のコンピューティングでは7ビット ASCIIに依存しており、128文字の英語文字と制御コードのみを表現できました。すべての人間の記述システムを一つの統一規格でサポートするため、Unicodeは各文字にユニークな数値コードポイントを16進数でU+接頭辞付きで割り当てます（例: 「A」はU+0041, 「é」はU+00E9, 「日」はU+65E5）。',
            'UTF-8は支配的なエンコーディングで、Unicodeコードポイントを生バイトに変換します。標準的なASCII文字には1バイトを使用し（古いシステムとの互換性を維持）、ヨーロッパのアクセント付き文字のほとんどには2バイト、東アジアの文字のほとんどには3バイト、絵文字や補助記号には4バイトを使用します。UTF-8は自己同期化かつ曖昧さがなく、現代ウェブの98%以上を支えています。',
          ],
        },
        {
          heading: 'バイナリ、10進数、16進数の表現',
          paragraphs: [
            'バイトは8ビット（0から255の値）で構成されます。人間が「01001000 01101001」のような長いバイナリ文字列を書くのは誤りやすいため、エンジニアは習慣的に16進数（基数16）を使用します。各16進数桁はちょうど4ビット（ナイブル）を表し、すべてのバイトは0–9とA–Fの2文字にきれいにマッピングされます。10進数（基数10）は各バイトの数値を直接リストするため、教室でのデモやモジュラー演算に便利です。',
          ],
        },
        {
          heading: 'Base64, Base32, Ascii85',
          paragraphs: [
            'SMTP（メール）、JSON API、URLなどの多くのレガシープロトコルは、任意のバイナリバイトではなく表示可能テキストを前提として設計されています。Base64は、3バイト（24ビット）の生バイトを取り、それを4つの6ビット数に分割し、各数を64文字の表示可能ASCII文字（A–Z, a–z, 0–9, +, /）のいずれかにマッピングし、末尾パディングに「=」を使用することでこれを解決します。トレードオフは約33%の控えめなサイズオーバーヘッドです。',
            'Base32はアルファベットを32文字の明確な大文字と数字（A–Z, 2–7）に絞り込み、大文字小文字を区別しないファイルシステムや人間による転写に強いものにしています（TOTP 2要素認証の秘密鍵で一般的）。Ascii85（Base85）は4バイトを5文字の表示可能文字にパックし、PDF形式やGitパッチなどでオーバーヘッドを33%から25%に削減します。',
          ],
          table: {
            headers: ['方式', 'アルファベットサイズ', 'サイズオーバーヘッド', '一般的な用途'],
            rows: [
              ['16進数', '16 (0–9, A–F)', '100% (2×)', 'デバッグ, ハッシュ, RC4暗号文の検査'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'TOTPシークレット, 大文字小文字を区別しない識別子'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'データURI, メール添付ファイル, APIペイロード'],
              ['Ascii85', '85 表示可能ASCII', '25%', 'PDFストリーム, コンパクトなバイナリインテキスト形式'],
              ['URLエンコード', '%XX パーセントエスケープ', '可変', 'クエリパラメータと非ASCII URLパス'],
            ],
          },
        },
        {
          heading: 'URLエンコードとPunycode',
          paragraphs: [
            'URL（統一資源位置識別子）は、構文構造用に特定の文字（?, &, =, /, #など）を予約しています。パーセントエンコーディング（URLエンコード）は、スペースや予約済み・非ASCIIバイトを「%」記号とそれに続く2桁の16進数に変換します—例えば、スペースを「%20」に変換します。同様に、Punycode（RFC 3492で定義）は、アクセント付き、キリル文字、アラビア文字、CJK文字を含む国際化ドメイン名を「xn--」でプレフィックスされたASCII文字列にエンコードし、グローバルDNSがレガシーなASCIIインフラと互換性を保てるようにします。',
          ],
        },
        {
          heading: '暗号パイプラインにおけるエンコーディングの重要性',
          paragraphs: [
            'RC4などの古典的およびバイト指向の暗号をチェーンする際、暗号文バイトは頻繁に表示可能ASCIIの範囲外になります。これらのバイトをUTF-8テキストとして直接レンダリングしようとすると、無効なシーケンスが代替文字（）に変わり、コピーすると出力が永久に破損します。rot-13.comのViewerノードをHex, Base64, Binary, Decimalに切り替えると、すべてのビットが無損失で保持され、バイナリ暗号文をクリーンに検査、コピー、共有、逆伝播できます。',
          ],
        },
      ],
    },
    zh: {
      metaTitle: '编码方案 — Base64、Base32、URL 编码、Unicode 与更多 | rot-13.com',
      metaDescription: '关于编码方案的完整科普指南：Base64、Base32、Ascii85、Unicode 码位、URL 编码、Punycode 与整数编码。',
      metaKeywords: '编码方案, Base64, Base32, Ascii85, Unicode 码位, URL 编码, Punycode',
      h1: '编码方案',
      subtitle: '文本与二进制数据如何以编码形式表示',
      intro:
        '编码是将信息从一种表示转换为另一种表示的过程，以便计算机、网络和文本协议能够可靠地存储、传输和解释数据。至关重要的是，编码不是加密：任何知道公开编码标准的人都可以无需密钥即时逆转数据。本指南解释编码、加密和哈希之间的区别，并介绍现代网络中最广泛使用的编码方案。',
      ctaText: '在文本、Hex、Base64、二进制与十进制之间转换：',
      ctaLinkLabel: '打开密码管道 →',
      sections: [
        {
          heading: '编码与加密与哈希的区别',
          paragraphs: [
            '初学者经常混淆这三个术语，但它们服务于完全不同的工程目的：',
          ],
          table: {
            headers: ['概念', '目标', '是否需要密钥', '是否可逆', '示例'],
            rows: [
              ['编码', '数据兼容性与安全传输', '否', '是（任何人都可）', 'UTF-8, Hex, Base64, URL 编码'],
              ['加密', '对抗对手的机密性', '是（密钥）', '是（持有密钥）', 'AES-GCM, ChaCha20, 恩尼格玛, 仿射'],
              ['哈希', '完整性与固定大小指纹', '否（HMAC 使用密钥）', '否（单向）', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Unicode 码位与 UTF-8',
          paragraphs: [
            '计算机不直接存储字母、标点或表情符号—而是存储数字。早期计算依赖于 7 位 ASCII，仅能表示 128 个英文字符和控制码。为在一个统一标准中支持所有人类书写系统，Unicode 为每个字符分配一个以十六进制写成、带 U+ 前缀的唯一数字码位（例如，U+0041 表示 "A"，U+00E9 表示 "é"，U+65E5 表示 "日"）。',
            'UTF-8 是将 Unicode 码位转换为原始字节的主导编码。它对标准 ASCII 字符使用 1 个字节（保持与旧系统兼容），对大多数带重音的欧洲字母使用 2 个字节，对大多数东亚文字使用 3 个字节，对表情符号和补充符号使用 4 个字节。由于 UTF-8 是自同步且无歧义的，它支撑着现代网络超过 98% 的内容。',
          ],
        },
        {
          heading: '二进制、十进制与十六进制表示',
          paragraphs: [
            '每个字节由 8 位（0 到 255 的值）组成。对于人类来说，像 "01001000 01101001" 这样的长二进制字符串容易出错，因此工程师常用十六进制（基数 16）。每个十六进制数字恰好代表 4 位（半字节），意味着每个字节可以清晰地映射到 0–9 和 A–F 的两个字符中。十进制（基数 10）直接列出每个字节的数值，这对课堂演示和模运算很有帮助。',
          ],
        },
        {
          heading: 'Base64、Base32 与 Ascii85',
          paragraphs: [
            '许多传统协议——如电子邮件（SMTP）、JSON API 和 URL——是围绕可打印文本而非任意二进制字节设计的。Base64 通过每次取 3 个原始字节（24 位），将它们分割成四个 6 位数字，并将每个数字映射到 64 个可打印 ASCII 字符（A–Z、a–z、0–9、+、/）中的一个，使用 "=" 作为末尾填充，解决了这一问题。其代价是约 33% 的适度大小开销。',
            'Base32 将字母表缩小为 32 个无歧义的大写字母和数字（A–Z、2–7），使其对不区分大小写的文件系统和人工抄写具有强健性（常用于 TOTP 双因素密钥）。Ascii85（Base85）将 4 个字节打包成 5 个可打印字符，将开销从 33% 减少到 25%，用于 PDF 流和 Git 补丁等格式。',
          ],
          table: {
            headers: ['方案', '字母表大小', '大小开销', '常见用途'],
            rows: [
              ['十六进制', '16 (0–9, A–F)', '100% (2×)', '调试、哈希值、RC4 密文检查'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'TOTP 密钥、不区分大小写的标识符'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URI、电子邮件附件、API 负载'],
              ['Ascii85', '85 个可打印 ASCII', '25%', 'PDF 流、紧凑的二进制内文本格式'],
              ['URL 编码', '%XX 百分号转义', '可变', '查询参数和非 ASCII URL 路径'],
            ],
          },
        },
        {
          heading: 'URL 编码与 Punycode',
          paragraphs: [
            '统一资源定位符（URL）为某些字符（如 ?、&、=、/ 和 #）预留了用于结构语法的含义。百分号编码（URL 编码）将空格以及保留或非 ASCII 字节转换为一个 "%" 符号后跟两个十六进制数字——例如，将空格转换为 "%20"。同样，Punycode（由 RFC 3492 定义）将包含带重音、西里尔文、阿拉伯文或 CJK 字符的国际化域名编码为带 "xn--" 前缀的 ASCII 字符串，使全球域名系统与传统 ASCII 基础设施保持兼容。',
          ],
        },
        {
          heading: '编码在密码管道中的重要性',
          paragraphs: [
            '当串联像 RC4 这样的古典和面向字节的密码时，密文字节经常超出可打印 ASCII 范围。如果尝试将这些字节直接作为 UTF-8 文本呈现，无效序列会变成替换字符（），如果复制，会永久损坏输出。将 rot-13.com 的 Viewer 节点切换到 Hex、Base64、Binary 或 Decimal，可无损保存每个位，让你能够干净地检查、复制、共享和逆向传播二进制密文。',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Schémas d’Encodage — Base64, Base32, Encodage URL, Unicode & Plus | rot-13.com',
      metaDescription: 'Guide complet sur les schémas d’encodage : Base64, Base32, Ascii85, points de code Unicode, encodage URL, Punycode et encodage d’entiers.',
      metaKeywords: 'encodage, Base64, Base32, Ascii85, points de code Unicode, encodage URL, Punycode',
      h1: 'Schémas d’Encodage',
      subtitle: 'Comment le texte et les données binaires sont représentés sous forme encodée',
      intro:
        "L'encodage est le processus de conversion d'une information d'une représentation à une autre afin que les ordinateurs, les réseaux et les protocoles texte puissent la stocker, la transmettre et l'interpréter de manière fiable. Il est crucial de noter que l'encodage n'est pas du chiffrement : quiconque connaît la norme d'encodage publique peut inverser les données instantanément sans clé secrète. Ce guide explique la distinction entre encodage, chiffrement et hachage, et présente les schémas d'encodage les plus utilisés sur le web moderne.",
      ctaText: 'Convertissez entre Texte, Hex, Base64, Binaire et Décimal :',
      ctaLinkLabel: 'Ouvrir le Pipeline →',
      sections: [
        {
          heading: 'Encodage vs Chiffrement vs Hachage',
          paragraphs: [
            'Les débutants confondent fréquemment ces trois termes, pourtant ils servent des objectifs d’ingénierie complètement différents :',
          ],
          table: {
            headers: ['Concept', 'But', 'Clé requise ?', 'Réversible ?', 'Exemples'],
            rows: [
              ['Encodage', 'Compatibilité des données et transport sûr', 'Non', 'Oui (par n\'importe qui)', 'UTF-8, Hex, Base64, encodage URL'],
              ['Chiffrement', 'Confidentialité contre les adversaires', 'Oui (clé secrète)', 'Oui (avec clé)', 'AES-GCM, ChaCha20, Enigma, Affine'],
              ['Hachage', 'Intégrité et empreintes de taille fixe', 'Non (HMAC utilise une clé)', 'Non (sens unique)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Points de code Unicode & UTF-8',
          paragraphs: [
            "Les ordinateurs ne stockent pas directement les lettres, la ponctuation ou les émojis — ils stockent des nombres. L'informatique primitive s'appuyait sur l'ASCII 7 bits, qui ne représentait que 128 caractères anglais et codes de contrôle. Pour prendre en charge tous les systèmes d'écriture humains dans une norme unifiée, Unicode attribue à chaque caractère un point de code numérique unique écrit en hexadécimal avec le préfixe U+ (par exemple, U+0041 pour «A», U+00E9 pour «é» et U+65E5 pour «日»).",
            'UTF-8 est l’encodage dominant qui transforme les points de code Unicode en octets bruts. Il utilise 1 octet pour les caractères ASCII standards (maintenant la compatibilité avec les anciens systèmes), 2 octets pour la plupart des lettres européennes accentuées, 3 octets pour la plupart des écritures d\'Asie de l\'Est et 4 octets pour les émojis et symboles supplémentaires. Comme l\'UTF-8 est auto-synchronisé et sans ambiguïté, il alimente plus de 98 % du web moderne.',
          ],
        },
        {
          heading: 'Représentations Binaire, Décimale & Hexadécimale',
          paragraphs: [
            'Chaque octet se compose de 8 bits (valeurs de 0 à 255). Écrire de longues chaînes binaires comme "01001000 01101001" est sujet aux erreurs pour les humains, donc les ingénieurs utilisent couramment l\'hexadécimal (base 16). Chaque chiffre hexadécimal représente exactement 4 bits (un demi-octet/nibble), ce qui signifie que chaque octet se traduit proprement en deux caractères de 0–9 et A–F. Le décimal (base 10) énumère la valeur numérique de chaque octet directement, ce qui est utile pour les démonstrations en classe et l\'arithmétique modulaire.',
          ],
        },
        {
          heading: 'Base64, Base32 & Ascii85',
          paragraphs: [
            'De nombreux protocoles hérités — tels que l\'e-mail (SMTP), les API JSON et les URLs — ont été conçus autour du texte imprimable plutôt que d\'octets binaires arbitraires. Base64 résout ce problème en prenant des groupes de 3 octets bruts (24 bits), en les divisant en quatre nombres de 6 bits, et en associant chaque nombre à l\'un des 64 caractères ASCII imprimables (A–Z, a–z, 0–9, +, /), en utilisant "=" comme remplissage final. Le compromis est une modeste surcouche de taille d\'environ 33 %.',
            'Base32 réduit l\'alphabet à 32 lettres majuscules et chiffres sans ambiguïté (A–Z, 2–7), ce qui le rend résistant aux systèmes de fichiers ne distinguant pas la casse et à la saisie humaine (couramment utilisé pour les secrets TOTP d\'authentification à deux facteurs). Ascii85 (Base85) regroupe 4 octets en 5 caractères imprimables, réduisant la surcouche de 33 % à 25 % dans des formats comme les PDF et les correctifs Git.',
          ],
          table: {
            headers: ['Schéma', 'Taille de l\'alphabet', 'Surcouche de taille', 'Cas d\'usage courants'],
            rows: [
              ['Hexadécimal', '16 (0–9, A–F)', '100% (2×)', 'Débogage, empreintes, inspection du texte chiffré RC4'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'Secrets TOTP, identificateurs insensibles à la casse'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URI, pièces jointes e-mail, charges API'],
              ['Ascii85', '85 ASCII imprimables', '25%', 'Flux PDF, formats binaire-dans-texte compacts'],
              ['Encodage URL', 'Échappement %XX', 'Variable', 'Paramètres de requête et chemins d\'URL non-ASCII'],
            ],
          },
        },
        {
          heading: 'Encodage URL & Punycode',
          paragraphs: [
            'Les Localisateurs de Ressources Uniformes (URL) réservent certains caractères (comme ?, &, =, / et #) pour la syntaxe structurelle. Le codage par pourcentage (encodage URL) convertit les espaces et les octets réservés ou non-ASCII en un signe "%" suivi de deux chiffres hexadécimaux — par exemple, transformer un espace en "%20". De même, Punycode (défini par la RFC 3492) encode les noms de domaine internationalisés contenant des caractères accentués, cyrilliques, arabes ou CJK en chaînes ASCII préfixées par "xn--", maintenant la compatibilité du système global de noms de domaine avec l\'infrastructure ASCII héritée.',
          ],
        },
        {
          heading: 'Pourquoi l’Encodage est Important dans les Pipelines de Chiffrement',
          paragraphs: [
            'Lors du chaînage de chiffres classiques et orientés octets tels que RC4, les octets de texte chiffré sortent fréquemment de l’ASCII imprimable. Si vous essayez de rendre ces octets directement en texte UTF-8, les séquences invalides se transforment en caractères de remplacement (), corrompant définitivement la sortie si vous la copiez. Passer le nœud Viewer de rot-13.com en Hex, Base64, Binaire ou Décimal préserve chaque bit sans perte, vous permettant d’inspecter, copier, partager et rétropropager le texte chiffré binaire proprement.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Kodierungsverfahren — Base64, Base32, URL-Kodierung, Unicode & Mehr | rot-13.com',
      metaDescription: 'Umfassender Leitfaden zu Kodierungsverfahren: Base64, Base32, Ascii85, Unicode-Codepunkte, URL-Kodierung, Punycode und Ganzzahl-Kodierung.',
      metaKeywords: 'kodierung, Base64, Base32, Ascii85, Unicode-Codepunkte, URL-Kodierung, Punycode',
      h1: 'Kodierungsverfahren',
      subtitle: 'Wie Text und Binärdaten in kodierter Form dargestellt werden',
      intro:
        'Kodierung ist der Prozess, Informationen von einer Darstellung in eine andere zu verwandeln, damit Computer, Netzwerke und Textprotokolle Daten zuverlässig speichern, übertragen und interpretieren können. Wichtig ist: Kodierung ist keine Verschlüsselung. Jeder, der den öffentlichen Kodierungsstandard kennt, kann die Daten sofort ohne geheimen Schlüssel umkehren. Dieser Leitfaden erklärt den Unterschied zwischen Kodierung, Verschlüsselung und Hashing und führt durch die am häufigsten verwendeten Kodierungsverfahren im modernen Web.',
      ctaText: 'Konvertieren Sie zwischen Text, Hex, Base64, Binär und Dezimal:',
      ctaLinkLabel: 'Pipeline öffnen →',
      sections: [
        {
          heading: 'Kodierung vs Verschlüsselung vs Hashing',
          paragraphs: [
            'Anfänger verwechseln diese drei Begriffe häufig, obwohl sie völlig unterschiedliche Ingenieurszwecke erfüllen:',
          ],
          table: {
            headers: ['Konzept', 'Ziel', 'Schlüssel erforderlich?', 'Umkehrbar?', 'Beispiele'],
            rows: [
              ['Kodierung', 'Datenkompatibilität & sicherer Transport', 'Nein', 'Ja (von jedem)', 'UTF-8, Hex, Base64, URL-Kodierung'],
              ['Verschlüsselung', 'Vertraulichkeit gegenüber Gegnern', 'Ja (geheimer Schlüssel)', 'Ja (mit Schlüssel)', 'AES-GCM, ChaCha20, Enigma, Affine'],
              ['Hashing', 'Integrität & festgrößenhafte Fingerabdrücke', 'Nein (HMAC nutzt Schlüssel)', 'Nein (einweg)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Unicode-Codepunkte & UTF-8',
          paragraphs: [
            'Computer speichern keine Buchstaben, Satzzeichen oder Emojis direkt — sie speichern Zahlen. Frühe Computer basierten auf 7-Bit-ASCII, das nur 128 englische Zeichen und Steuerzeichen darstellte. Um alle menschlichen Schriftsysteme in einem einheitlichen Standard zu unterstützen, weist Unicode jedem Zeichen einen eindeutigen numerischen Codepunkt zu, der in hexadezimaler Schreibweise mit dem Präfix U+ angegeben wird (z. B. U+0041 für „A“, U+00E9 für „é“ und U+65E5 für „日“).',
            'UTF-8 ist das dominante Verfahren, das Unicode-Codepunkte in Rohbytes umwandelt. Es verwendet 1 Byte für Standard-ASCII-Zeichen (bleibt mit älteren Systemen kompatibel), 2 Bytes für die meisten europäischen Akzentzeichen, 3 Bytes für die meisten ostasiatischen Schriften und 4 Bytes für Emojis und zusätzliche Symbole. Da UTF-8 selbstsynchronisierend und eindeutig ist, betreibt es über 98 % des modernen Webs.',
          ],
        },
        {
          heading: 'Binäre, Dezimale & Hexadezimale Darstellung',
          paragraphs: [
            'Jedes Byte besteht aus 8 Bits (Werte 0 bis 255). Lange Binärzeichenfolgen wie „01001000 01101001“ für Menschen zu schreiben ist fehleranfällig, deshalb verwenden Ingenieure routinemäßig Hexadezimal (Basis 16). Jede Hex-Ziffer repräsentiert genau 4 Bits (ein Nibble), was bedeutet, dass jedes Byte sauber auf zwei Zeichen von 0–9 und A–F abgebildet wird. Dezimal (Basis 10) listet den numerischen Wert jedes Bytes direkt auf, was für Unterrichtsdemonstrationen und modulare Arithmetik hilfreich ist.',
          ],
        },
        {
          heading: 'Base64, Base32 & Ascii85',
          paragraphs: [
            'Viele alte Protokolle — wie E-Mail (SMTP), JSON-APIs und URLs — wurden um druckbaren Text und nicht um willkürliche Binärbytes herum entwickelt. Base64 löst dieses Problem, indem es Gruppen von 3 Rohbytes (24 Bits) nimmt, diese in vier 6-Bit-Zahlen aufteilt und jede Zahl einem der 64 druckbaren ASCII-Zeichen (A–Z, a–z, 0–9, +, /) zuordnet, wobei „=“ als Endfüllzeichen verwendet wird. Der Nachteil ist eine moderate Größenüberhead von etwa 33 %.',
            'Base32 reduziert das Alphabet auf 32 eindeutige Großbuchstaben und Ziffern (A–Z, 2–7), was es gegenüber dateisystemen ohne Groß-/Kleinschreibung und menschlicher Übertragung robuster macht (häufig für TOTP-Zwei-Faktor-Geheimnisse). Ascii85 (Base85) packt 4 Bytes in 5 druckbare Zeichen und reduziert den Overhead von 33 % auf 25 % in Formaten wie PDF und Git-Patches.',
          ],
          table: {
            headers: ['Verfahren', 'Alphabetgröße', 'Größen-Overhead', 'Gängige Anwendungsfälle'],
            rows: [
              ['Hexadezimal', '16 (0–9, A–F)', '100% (2×)', 'Debugging, Hashes, RC4-Geheimtext-Inspektion'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'TOTP-Geheimnisse, identifiers ohne Groß-/Kleinschreibung'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URIs, E-Mail-Anhänge, API-Nutzlasten'],
              ['Ascii85', '85 druckbare ASCII-Zeichen', '25%', 'PDF-Streams, kompakte Binär-in-Text-Formate'],
              ['URL-Kodierung', '%XX-Maskierung', 'Variabel', 'Abfrageparameter und nicht-ASCII-URL-Pfade'],
            ],
          },
        },
        {
          heading: 'URL-Kodierung & Punycode',
          paragraphs: [
            'Einheitliche Ressourcen-Zeiger (URLs) reservieren bestimmte Zeichen (wie ?, &, =, / und #) für die strukturelle Syntax. Prozentkodierung (URL-Kodierung) wandelt Leerzeichen sowie reservierte oder nicht-ASCII-Bytes in ein Prozentzeichen gefolgt von zwei Hexadezimalziffern um — beispielsweise wird ein Leerzeichen zu „%20“. Ähnlich kodiert Punycode (definiert durch RFC 3492) internationale Domainnamen mit akzentuierten, kyrillischen, arabischen oder CJK-Zeichen in ASCII-Strings mit dem Präfix „xn--“, sodass das globale Domain Name System mit der veralteten ASCII-Infrastruktur kompatibel bleibt.',
          ],
        },
        {
          heading: 'Warum Kodierung in Verschlüsselung-Pipelines wichtig ist',
          paragraphs: [
            'Wenn klassische und byte-orientierte Verschlüsselungen wie RC4 verkettet werden, fallen Geheimtext-Bytes häufig außerhalb des druckbaren ASCII. Wenn Sie versuchen, diese Bytes direkt als UTF-8-Text darzustellen, werden ungültige Sequenzen zu Ersatzzeichen (), wodurch die Ausgabe dauerhaft beschädigt wird, wenn sie kopiert wird. Der Wechsel des Viewer-Knotens in rot-13.com auf Hex, Base64, Binär oder Dezimal bewahrt jedes einzelne Bit verlustfrei, sodass Sie Binär-Geheimtext sauber inspizieren, kopieren, teilen und zurückverbreiten können.',
          ],
        },
      ],
    },
    pt: {
      metaTitle: 'Esquemas de Codificação — Base64, Base32, Codificação de URL, Unicode e Mais | rot-13.com',
      metaDescription: 'Guia completo sobre esquemas de codificação: Base64, Base32, Ascii85, pontos de código Unicode, codificação de URL, Punycode e codificação de inteiros.',
      metaKeywords: 'codificação, Base64, Base32, Ascii85, pontos de código Unicode, codificação de URL, Punycode',
      h1: 'Esquemas de Codificação',
      subtitle: 'Como texto e dados binários são representados em forma codificada',
      intro:
        'Codificação é o processo de converter informações de uma representação para outra para que computadores, redes e protocolos de texto possam armazenar, transmitir e interpretá-las de forma confiável. Crucialmente, codificação não é criptografia: qualquer pessoa que conheça o padrão público de codificação pode reverter os dados instantaneamente sem uma chave secreta. Este guia explica a distinção entre codificação, criptografia e hash, e percorre os esquemas de codificação mais usados na web moderna.',
      ctaText: 'Converta entre Texto, Hex, Base64, Binário e Decimal:',
      ctaLinkLabel: 'Abrir o Pipeline →',
      sections: [
        {
          heading: 'Codificação vs Criptografia vs Hash',
          paragraphs: [
            'Iniciantes frequentemente confundem esses três termos, mas eles servem a propósitos de engenharia completamente diferentes:',
          ],
          table: {
            headers: ['Conceito', 'Objetivo', 'Chave necessária?', 'Reversível?', 'Exemplos'],
            rows: [
              ['Codificação', 'Compatibilidade de dados e transporte seguro', 'Não', 'Sim (por qualquer um)', 'UTF-8, Hex, Base64, codificação de URL'],
              ['Criptografia', 'Confidencialidade contra adversários', 'Sim (chave secreta)', 'Sim (com chave)', 'AES-GCM, ChaCha20, Enigma, Afim'],
              ['Hash', 'Integridade e impressões digitais de tamanho fixo', 'Não (HMAC usa chave)', 'Não (unidirecional)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Pontos de Código Unicode e UTF-8',
          paragraphs: [
            'Computadores não armazenam letras, pontuação ou emojis diretamente — eles armazenam números. A computação inicial dependia do ASCII de 7 bits, que representava apenas 128 caracteres ingleses e códigos de controle. Para suportar todo sistema de escrita humano em um padrão unificado, o Unicode atribui a cada caractere um ponto de código numérico único escrito em hexadecimal com o prefixo U+ (por exemplo, U+0041 para "A", U+00E9 para "é" e U+65E5 para "日").',
            'UTF-8 é a codificação dominante que transforma pontos de código Unicode em bytes brutos. Ele usa 1 byte para caracteres ASCII padrão (mantendo compatibilidade com sistemas antigos), 2 bytes para a maioria das letras europeas acentuadas, 3 bytes para a maioria dos escrituras do leste asiático e 4 bytes para emojis e símbolos suplementares. Como o UTF-8 é auto-sincronizante e inequívoco, ele alimenta mais de 98% da web moderna.',
          ],
        },
        {
          heading: 'Representações Binária, Decimal e Hexadecimal',
          paragraphs: [
            'Cada byte consiste em 8 bits (valores de 0 a 255). Escrever longas strings binárias como "01001000 01101001" é propenso a erros para humanos, então engenheiros usam rotineiramente hexadecimal (base 16). Cada dígito hexadecimal representa exatamente 4 bits (um nibble), o que significa que cada byte mapeia limparmente para dois caracteres de 0–9 e A–F. Decimal (base 10) lista o valor numérico de cada byte diretamente, o que é útil para demonstrações em sala de aula e aritmética modular.',
          ],
        },
        {
          heading: 'Base64, Base32 e Ascii85',
          paragraphs: [
            'Muitos protocolos legados — como e-mail (SMTP), APIs JSON e URLs — foram projetados em torno de texto imprimível em vez de bytes binários arbitrários. O Base64 resolve isso pegando grupos de 3 bytes brutos (24 bits), dividindo-os em quatro números de 6 bits e mapeando cada número para um dos 64 caracteres ASCII imprimíveis (A–Z, a–z, 0–9, +, /), usando "=" como preenchimento final. A compensação é um modesto overhead de tamanho de ~33%.',
            'O Base32 reduz o alfabeto para 32 letras maiúsculas e dígitos inequívocos (A–Z, 2–7), tornando-o resiliente a sistemas de arquivos que não diferenciam maiúsculas de minúsculas e à transcrição humana (comumente usado para segredos TOTP de autenticação de dois fatores). O Ascii85 (Base85) empacota 4 bytes em 5 caracteres imprimíveis, reduzindo o overhead de 33% para 25% em formatos como PDF e patches do Git.',
          ],
          table: {
            headers: ['Esquema', 'Tamanho do Alfabeto', 'Overhead de Tamanho', 'Casos de Uso Comuns'],
            rows: [
              ['Hexadecimal', '16 (0–9, A–F)', '100% (2×)', 'Depuração, hashes, inspeção de texto cifrado RC4'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'Segredos TOTP, identificadores sem diferenciação de maiúsculas'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URIs, anexos de e-mail, cargas de API'],
              ['Ascii85', '85 ASCII imprimíveis', '25%', 'Fluxos PDF, formatos binário-em-texto compactos'],
              ['Codificação de URL', 'Escapes %XX', 'Variável', 'Parâmetros de consulta e caminhos de URL não ASCII'],
            ],
          },
        },
        {
          heading: 'Codificação de URL e Punycode',
          paragraphs: [
            'Localizadores de Recursos Uniformes (URLs) reservam certos caracteres (como ?, &, =, / e #) para sintaxe estrutural. A codificação por porcentagem (codificação de URL) converte espaços e bytes reservados ou não ASCII em um sinal "%" seguido por dois dígitos hexadecimais — por exemplo, transformando um espaço em "%20". Da mesma forma, Punycode (definido pela RFC 3492) codifica nomes de domínio internacionalizados contendo caracteres acentuados, cirílicos, árabes ou CJK em strings ASCII com o prefixo "xn--", mantendo o Sistema Global de Nomes de Domínio compatível com a infraestrutura ASCII herdada.',
          ],
        },
        {
          heading: 'Por Que a Codificação Importa em Pipelines de Cifras',
          paragraphs: [
            'Ao encadear cifras clássicas e orientadas a bytes como RC4, bytes de texto cifrado frequentemente caem fora do ASCII imprimível. Se você tentar renderizar esses bytes diretamente como texto UTF-8, sequências inválidas se tornam caracteres de substituição (), corrompendo permanentemente a saída se copiada. Alterando o nó Viewer no rot-13.com para Hex, Base64, Binário ou Decimal, cada bit é preservado sem perda, permitindo que você inspecione, copie, compartilhe e retropropague texto cifrado binário limpo.',
          ],
        },
      ],
    },
    ko: {
      metaTitle: '인코딩 방식 — Base64, Base32, URL 인코딩, 유니코드 등 | rot-13.com',
      metaDescription: '인코딩 방식에 대한 완전한 안내서: Base64, Base32, Ascii85, 유니코드 코드 포인트, URL 인코딩, Punycode 및 정수 인코딩.',
      metaKeywords: '인코딩, Base64, Base32, Ascii85, 유니코드 코드 포인트, URL 인코딩, Punycode',
      h1: '인코딩 방식',
      subtitle: '텍스트와 이진 데이터가 인코딩 형태로 표현되는 방법',
      intro:
        '인코딩은 컴퓨터, 네트워크, 텍스트 프로토콜이 정보를 안정적으로 저장, 전송, 해석할 수 있도록 한 표현을 다른 표현으로 변환하는 과정입니다. 중요한 점은 인코딩이 암호화가 아니라는 것입니다. 공개 인코딩 표준을 아는 사람은 누구나 비밀 키 없이 즉시 데이터를 역변환할 수 있습니다. 이 가이드는 인코딩, 암호화, 해시의 차이를 설명하며 현대 웹에서 가장 널리 사용되는 인코딩 방식을 다룹니다.',
      ctaText: '텍스트, Hex, Base64, 2진수, 10진수 간 변환해 보기:',
      ctaLinkLabel: '암호 파이프라인 열기 →',
      sections: [
        {
          heading: '인코딩 vs 암호화 vs 해시',
          paragraphs: [
            '초보자들은 이 세 용어를 자주 혼동하지만, 완전히 다른 엔지니어링 목적을 가지고 있습니다:',
          ],
          table: {
            headers: ['개념', '목표', '키 필요 여부', '가역 여부', '예시'],
            rows: [
              ['인코딩', '데이터 호환성 및 안전한 전송', '아니요', '예 (누구나 가능)', 'UTF-8, 16진수, Base64, URL 인코딩'],
              ['암호화', '대항자 기밀성', '예 (비밀 키)', '예 (키 있음)', 'AES-GCM, ChaCha20, 에니그마, 아핀'],
              ['해시', '무결성 및 고정 크기 지문', '아니요 (HMAC은 키 사용)', '아니요 (단방향)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: '유니코드 코드 포인트와 UTF-8',
          paragraphs: [
            '컴퓨터는 문자, 구두점 또는 이모티콘을 직접 저장하지 않습니다 — 숫자를 저장합니다. 초기 컴퓨팅은 7비트 ASCII에 의존했으며, 이는 영어 문자 128개와 제어 코드만 표현할 수 있었습니다. 모든 인류 기록 체계를 하나의 통합 표준으로 지원하기 위해, 유니코드는 각 문자에 고유한 수치 코드 포인트를 16진수로 U+ 접두어와 함께 할당합니다(예: "A"는 U+0041, "é"는 U+00E9, "日"는 U+65E5).',
            'UTF-8은 유니코드 코드 포인트를 원시 바이트로 변환하는 지배적인 인코딩입니다. 표준 ASCII 문자에는 1바이트(구 시스템과의 호환성 유지), 대부분의 유럽 악센트 문자에는 2바이트, 대부분의 동아시아 문자에는 3바이트, 이모티콘 및 보충 기호에는 4바이트를 사용합니다. UTF-8은 자가 동기화 및 명확하므로 현대 웹의 98% 이상을 지원합니다.',
          ],
        },
        {
          heading: '2진수, 10진수 및 16진수 표현',
          paragraphs: [
            '모든 바이트는 8비트(0부터 255까지의 값)로 구성됩니다. 인간이 "01001000 01101001"과 같은 긴 2진수 문자열을 작성하는 것은 오류가 발생하기 쉬우므로, 엔지니어는 습관적으로 16진수(기수 16)를 사용합니다. 각 16진수 자리는 정확히 4비트(니블)를 나타내며, 모든 바이트는 0–9와 A–F의 두 문자로 깔끔하게 매핑됩니다. 10진수(기수 10)는 각 바이트의 수치 값을 직접 나열하며, 교실 시연과 모듈러 산술에 유용합니다.',
          ],
        },
        {
          heading: 'Base64, Base32 및 Ascii85',
          paragraphs: [
            '이메일(SMTP), JSON API, URL과 같은 많은 레거시 프로토콜은 임의 이진 바이트가 아닌 출력 가능한 텍스트를 중심으로 설계되었습니다. Base64는 3개의 원시 바이트(24비트) 그룹을 가져와 4개의 6비트 숫자로 나누고, 각 숫자를 64개의 출력 가능한 ASCII 문자(A–Z, a–z, 0–9, +, /) 중 하나로 매핑하며, trailing padding으로 "="를 사용하여 이 문제를 해결합니다. 트레이드오프는 약 33%의 적당한 크기 오버헤드입니다.',
            'Base32는 알파벳을 32개의 명확한 대문자 및 숫자(A–Z, 2–7)로 좁혀 대소문자 구분 없는 파일 시스템과 인간 전사에 강합니다(TOTP 2단계 인증 비밀번호에 일반적). Ascii85(Base85)는 4바이트를 5개의 출력 가능한 문자로 패킹하여 PDF 및 Git 패치와 같은 형식에서 오버헤드를 33%에서 25%로 줄입니다.',
          ],
          table: {
            headers: ['방식', '문자 집합 크기', '크기 오버헤드', '일반적인 사용 사례'],
            rows: [
              ['16진수 (Hex)', '16 (0–9, A–F)', '100% (2×)', '디버깅, 해시 값, RC4 암호문 검사'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'TOTP 비밀, 대소문자 구분 없는 식별자'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URI, 이메일 첨부 파일, API 페이로드'],
              ['Ascii85', '85 출력 가능한 ASCII', '25%', 'PDF 스트림, 컴팩트한 바이너리-인-텍스트 형식'],
              ['URL 인코딩', '%XX 이스케이프', '가변', '쿼리 매개변수 및 비-ASCII URL 경로'],
            ],
          },
        },
        {
          heading: 'URL 인코딩 및 Punycode',
          paragraphs: [
            '통합 자원 위치자(URL)는 구조적 구문을 위해 특정 문자(?, &, =, /, #)를 예약합니다. 퍼센트 인코딩(URL 인코딩)은 공백 및 예약된 또는 비-ASCII 바이트를 "%" 기호 뒤에 두 개의 16진수 자리로 변환합니다. 예를 들어, 공백을 "%20"으로 변환합니다. 마찬가지로 Punycode(RFC 3492로 정의됨)는 악센트 문자, 키릴 문자, 아랍 문자 또는 CJK 문자를 포함하는 국제화된 도메인 이름을 "xn--" 접두사가 있는 ASCII 문자열로 인코딩하여 글로벌 DNS가 레거시 ASCII 인프라와 호환되도록 유지합니다.',
          ],
        },
        {
          heading: '암호 파이프라인에서 인코딩의 중요성',
          paragraphs: [
            'RC4와 같은 고전 및 바이트 지향 암호를 연결할 때, 암호문 바이트는 자주 출력 가능한 ASCII 범위를 벗어납니다. 이러한 바이트를 UTF-8 텍스트로 직접 렌더링하려고 시도하면, 유효하지 않은 시퀀스가 대체 문자로 변환되어 복사 시 출력이 영구적으로 손상됩니다. rot-13.com의 Viewer 노드를 16진수, Base64, 2진수 또는 10진수로 전환하면 모든 비트가 무손실로 보존되어 이진 암호문을 깨끗하게 검사, 복사, 공유 및 역전파할 수 있습니다.',
          ],
        },
      ],
    },
    it: {
      metaTitle: 'Schemi di Codifica — Base64, Base32, Codifica URL, Unicode & Altro | rot-13.com',
      metaDescription: 'Guida completa agli schemi di codifica: Base64, Base32, Ascii85, punti di codice Unicode, codifica URL, Punycode e codifica di numeri interi.',
      metaKeywords: 'codifica, Base64, Base32, Ascii85, punti di codice Unicode, codifica URL, Punycode',
      h1: 'Schemi di Codifica',
      subtitle: 'Come testo e dati binari sono rappresentati in forma codificata',
      intro:
        'La codifica è il processo di conversione di informazioni da una rappresentazione a un’altra affinché computer, reti e protocolli di testo possano memorizzare, trasmettere e interpretarle in modo affidabile. Crucialmente, la codifica non è cifratura: chiunque conosca lo standard pubblico di codifica può invertire i dati istantaneamente senza chiave segreta. Questa guida spiega la distinzione tra codifica, cifratura e hashing, e illustra gli schemi di codifica più usati sul web moderno.',
      ctaText: 'Converti tra Testo, Hex, Base64, Binario e Decimale:',
      ctaLinkLabel: 'Apri la Pipeline →',
      sections: [
        {
          heading: 'Codifica vs Cifratura vs Hashing',
          paragraphs: [
            'I principianti confondono frequentemente questi tre termini, ma servono a scopi ingegneristici completamente diversi:',
          ],
          table: {
            headers: ['Concetto', 'Obiettivo', 'Chiave richiesta?', 'Reversibile?', 'Esempi'],
            rows: [
              ['Codifica', 'Compatibilità dei dati e trasporto sicuro', 'No', 'Sì (da chiunque)', 'UTF-8, Hex, Base64, codifica URL'],
              ['Cifratura', 'Riservatezza contro avversari', 'Sì (chiave segreta)', 'Sì (con chiave)', 'AES-GCM, ChaCha20, Enigma, Affine'],
              ['Hashing', 'Integrità e impronte di dimensione fissa', 'No (HMAC usa chiave)', 'No (a senso unico)', 'SHA-256, BLAKE3, Argon2id'],
            ],
          },
        },
        {
          heading: 'Punti di Codice Unicode e UTF-8',
          paragraphs: [
            'I computer non memorizzano lettere, punteggiatura o emoji direttamente — memorizzano numeri. La computazione antica si basava su ASCII a 7 bit, che rappresentava solo 128 caratteri inglesi e codici di controllo. Per supportare tutti i sistemi di scrittura umani in uno standard unificato, Unicode assegna a ogni carattere un punto di codice numerico unico scritto in esadecimale con il prefisso U+ (ad esempio, U+0041 per "A", U+00E9 per "é" e U+65E5 per "日").',
            'UTF-8 è l’encodifica dominante che trasforma i punti di codice Unicode in byte grezzi. Usa 1 byte per i caratteri ASCII standard (mantenendo la compatibilità con i sistemi più vecchi), 2 byte per la maggior parte delle lettere europee accentate, 3 byte per la maggior parte delle scritture dell’Asia orientale e 4 byte per emoji e simboli supplementari. Poiché UTF-8 è autosincronizzante e senza ambiguità, alimenta oltre il 98% del web moderno.',
          ],
        },
        {
          heading: 'Rappresentazioni Binaria, Decimale ed Esadecimale',
          paragraphs: [
            'Ogni byte è composto da 8 bit (valori da 0 a 255). Scrivere lunghe stringhe binarie come "01001000 01101001" è soggetto a errori per gli umani, quindi gli ingegneri usano abitualmente l’esadecimale (base 16). Ogni cifra esadecimale rappresenta esattamente 4 bit (un nibble), il che significa che ogni byte si mappa pulitamente su due caratteri da 0–9 e A–F. Il decimale (base 10) elenca il valore numerico di ogni byte direttamente, il che è utile per dimostrazioni in classe e aritmetica modulare.',
          ],
        },
        {
          heading: 'Base64, Base32 ed Ascii85',
          paragraphs: [
            'Molti protocolli legacy — come email (SMTP), API JSON e URL — sono stati progettati attorno a testo stampabile piuttosto che a byte binari arbitrari. Base64 risolve questo prendendo gruppi di 3 byte grezzi (24 bit), suddividendoli in quattro numeri di 6 bit e mappando ciascun numero a uno dei 64 caratteri ASCII stampabili (A–Z, a–z, 0–9, +, /), usando "=" come riempimento finale. Il compromesso è un modesto overhead di dimensioni di circa il 33%.',
            'Base32 restringe l’alfabeto a 32 lettere maiuscole e cifre non ambigue (A–Z, 2–7), rendendolo resistente a file system che non distinguono maiuscole/minuscole e alla trascrizione umana (comunemente usato per i segreti TOTP dell’autenticazione a due fattori). Ascii85 (Base85) impacchetta 4 byte in 5 caratteri stampabili, riducendo l’overhead dal 33% al 25% in formati come PDF e patch di Git.',
          ],
          table: {
            headers: ['Schema', 'Dimensione Alfabeto', 'Overhead di Dimensione', 'Casi d’Uso Comuni'],
            rows: [
              ['Esadecimale', '16 (0–9, A–F)', '100% (2×)', 'Debug, hash, ispezione del testo cifrato RC4'],
              ['Base32', '32 (A–Z, 2–7)', '60%', 'Segreti TOTP, identificatori che non distinguono maiuscole/minuscole'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '33%', 'Data URI, allegati email, carichi API'],
              ['Ascii85', '85 ASCII stampabili', '25%', 'Stream PDF, formati binario-in-testo compatti'],
              ['Codifica URL', 'Escape %XX', 'Variabile', 'Parametri di query e percorsi URL non ASCII'],
            ],
          },
        },
        {
          heading: 'Codifica URL e Punycode',
          paragraphs: [
            'I Localizzatori di Risorse Uniformi (URL) riservano certi caratteri (come ?, &, =, / e #) per la sintassi strutturale. La codifica per percentuale (codifica URL) converte spazi e byte riservati o non-ASCII in un segno "%" seguito da due cifre esadecimali — ad esempio, trasformando uno spazio in "%20". Allo stesso modo, Punycode (definito dalla RFC 3492) codifica i nomi di dominio internazionalizzati contenenti caratteri accentati, cirillici, arabi o CJK in stringhe ASCII con il prefisso "xn--", mantenendo il Sistema Globale dei Nomi di Dominio compatibile con l’infrastruttura ASCII legacy.',
          ],
        },
        {
          heading: 'Perché la Codifica è Importante nelle Pipeline di Cifrari',
          paragraphs: [
            'Quando si concatenano cifrari classici e orientati ai byte come RC4, i byte di testo cifrato spesso cadono al di fuori dell’ASCII stampabile. Se provi a renderizzare questi byte direttamente come testo UTF-8, le sequenze non valide diventano caratteri di sostituzione (), corrompendo definitivamente l’output se copiato. Cambiando il nodo Viewer in rot-13.com a Hex, Base64, Binario o Decimale, ogni singolo bit è preservato senza perdita, permettendoti di ispezionare, copiare, condividere e retropropagare il testo cifrato binario in modo pulito.',
          ],
        },
      ],
    },
  },
  'polybius-square': {
    en: {
      metaTitle: 'Polybius Square Ciphers — Guide, History & Family (Bifid, ADFGX, Tap Code) | rot-13.com',
      metaDescription: 'Informational guide to Polybius square ciphers and related systems including Bifid, ADFGX, Nihilist, Tap code, and Trifid ciphers.',
      metaKeywords: 'Polybius square ciphers, Polybius square, Bifid cipher, ADFGX cipher, Nihilist cipher, Tap code, Trifid cipher',
      h1: 'Polybius Square Ciphers',
      subtitle: 'Guide, history, and the Polybius square cipher family',
      intro:
        'The Polybius square (also known as the Polybius checkerboard) is a classical grid-based substitution system attributed to the ancient Greek historian Polybius in the second century BCE. Originally conceived for long-distance optical signaling using torches, the square replaces every letter of an alphabet with a pair of coordinates indicating its row and column inside a 5×5 grid. Over the next two millennia, that simple two-number trick evolved into an entire family of historically important ciphers—including the Bifid, Trifid, Nihilist, ADFGX/ADFGVX, and Tap code ciphers.',
      ctaText: 'Try the Bifid Polybius square cipher interactively:',
      ctaLinkLabel: 'Open Bifid Cipher Tool →',
      sections: [
        {
          heading: 'How the 5×5 Polybius Square Works',
          paragraphs: [
            'A standard 5×5 Polybius square contains 25 cells, while the modern English alphabet contains 26 letters. By convention, the letters I and J share a single cell so that every remaining letter receives a unique (row, column) pair numbered 1 through 5. Encryption reads row first and column second; decryption looks up each coordinate pair back inside the same grid.',
            'Adding a secret keyword creates a keyed Polybius square: unique letters of the keyword fill the top rows first, followed by the remaining unused letters in alphabetical order. That simple twist multiplies the possible grid layouts to 25! (over 15 septillion permutations), though a standalone Polybius square remains vulnerable to frequency analysis.',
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
          callout: { title: 'Worked Coordinate Example', body: 'Standard Square: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: 'Origins in Ancient Optical Telegraphy',
          paragraphs: [
            'Polybius described a remarkable signaling system designed to transmit arbitrary messages across hills at night. Two stations each held five torches in their left hand (for the row) and five in their right hand (for the column). Holding up two torches on the left and one on the right signaled the Greek letter located at row 2, column 1. By compressing an entire alphabet into just five signal levels, Polybius foreshadowed both modern coordinate encoding and digital telecommunications.',
          ],
        },
        {
          heading: 'The Polybius Square Cipher Family',
          paragraphs: [
            'Because a plain Polybius square doubles message length and leaves single-letter frequencies exposed, later cryptographers used it as a building block inside stronger compound ciphers:',
          ],
          table: {
            headers: ['Cipher', 'Historical Era / Inventor', 'How It Extends the Square'],
            rows: [
              ['Bifid Cipher', 'Félix Delastelle (c. 1901)', 'Separates rows and columns within each Period block, concatenates them, and re-pairs coordinates into new letters.'],
              ['Trifid Cipher', 'Félix Delastelle (c. 1901)', 'Expands the 2D 5×5 square into a 3D 3×3×3 cube (27 cells), producing three coordinates per letter for stronger fractionation.'],
              ['ADFGX / ADFGVX', 'WWI German Army (1918)', 'Labels rows and columns with distinct Morse letters (A, D, F, G, V, X) and adds a keyed columnar transposition.'],
              ['Nihilist Cipher', '19th-Century Russia', 'Converts both plaintext and a repeating keyword to Polybius pairs, then adds the two-digit numbers together.'],
              ['Tap Code', 'Historical / POW Signaling', 'Replaces I/J or C/K and taps row count, pauses, and taps column count through walls or pipes.'],
            ],
          },
        },
        {
          heading: 'Fractionation: Why Splitting Coordinates Matters',
          paragraphs: [
            'The greatest leap in the Polybius family was fractionation, introduced by Delastelle’s Bifid cipher. When you turn a 5-letter block into 5 row digits and 5 column digits, then read pairs across instead of vertically, each resulting ciphertext letter merges one coordinate from two different plaintext letters. That single step breaks the one-to-one fingerprint exploited by basic frequency analysis, turning a simple grid into a genuinely challenging classical cipher.',
          ],
        },
        {
          heading: 'Cryptanalysis & Modern Puzzle Use',
          paragraphs: [
            'Even with fractionation or added transposition, Polybius-family ciphers are historical systems rather than secure modern encryption. ADFGVX was famously cracked by French cryptanalyst Georges Painvin during World War I, and modern computers break Bifid and Nihilist ciphers quickly with hill-climbing and simulated annealing algorithms.',
            'Today, the Polybius square remains a favorite across geocaching puzzles, escape rooms, scouting activities, and introductory cryptography courses because it requires nothing more than pencil, paper, and a 5×5 grid.',
          ],
          bullets: [
            'Notice pairs of digits strictly between 1 and 5? Suspect a standard Polybius square or Tap code.',
            'Notice only the letters A, D, F, G, X (or V)? Suspect an ADFGX/ADFGVX cipher.',
            'Notice even-length streams of two-digit numbers ranging from 22 to 110? Suspect a Nihilist cipher.',
            'Use our interactive Bifid Cipher tool to test custom keywords, periods, and 25-character squares live in your browser.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Cifrados del Cuadrado de Polibio — Guía, Historia y Familia (Bífido, ADFGX, Código de Golpes) | rot-13.com',
      metaDescription: 'Guía informativa completa sobre el cuadrado de Polibio y sistemas relacionados, incluyendo Bífido, Trífido, Nihilista, ADFGX/ADFGVX y el código de golpes.',
      metaKeywords: 'cuadrado de polibio, cifrados del cuadrado de polibio, cifrado bífido, cifrado adfgx, cifrado nihilista, código de golpes, cifrado trífido',
      h1: 'Cifrados del Cuadrado de Polibio',
      subtitle: 'Guía, historia y familia del cuadrado de Polibio',
      intro:
        'El cuadrado de Polibio (también conocido como tablero de Polibio) es un sistema clásico de sustitución basado en una cuadrícula, atribuido al historiador griego antiguo Polibio en el siglo II a.C. Originalmente concebido para señales ópticas de larga distancia utilizando antorchas, el cuadrado reemplaza cada letra del alfabeto por un par de coordenadas que indican su fila y columna dentro de una cuadrícula de 5×5. Durante los siguientes dos milenios, ese simple truco de dos números evolucionó hasta convertirse en toda una familia de cifrados históricamente importantes —incluyendo los cifrados Bífido, Trífido, Nihilista, ADFGX/ADFGVX y el código de golpes.',
      ctaText: 'Prueba el cifrado Bífido del cuadrado de Polibio de forma interactiva:',
      ctaLinkLabel: 'Abrir Cifrado Bífido →',
      sections: [
        {
          heading: 'Cómo funciona el Cuadrado de Polibio 5×5',
          paragraphs: [
            'Un cuadrado de Polibio estándar de 5×5 contiene 25 celdas, mientras que el alfabeto inglés moderno contiene 26 letras. Por convención, las letras I y J comparten una sola celda de modo que cada letra restante recibe un par único (fila, columna) numerado del 1 al 5. El cifrado lee primero la fila y luego la columna; el descifrado busca cada par de coordenadas de vuelta dentro de la misma cuadrícula.',
            'Agregar una palabra clave secreta crea un cuadrado de Polibio con clave: las letras únicas de la palabra clave llenan las filas superiores primero, seguidas de las letras restantes sin usar en orden alfabético. Ese simple giro multiplica los posibles diseños de la cuadrícula a 25! (más de 15 septillón de permutaciones), aunque un cuadrado de Polibio independiente sigue siendo vulnerable al análisis de frecuencias.',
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
          callout: { title: 'Ejemplo de Coordenadas', body: 'Cuadrado estándar: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: 'Orígenes en la Telegrafía Óptica Antigua',
          paragraphs: [
            'Polibio describió un notable sistema de señalización diseñado para transmitir mensajes arbitrarios a través de colinas durante la noche. Dos estaciones sostenían cada una cinco antorchas en su mano izquierda (para la fila) y cinco en su mano derecha (para la columna). Sostener dos antorchas en la izquierda y una en la derecha señalaba la letra griega ubicada en la fila 2, columna 1. Al comprimir todo un alfabeto en solo cinco niveles de señal, Polibio anticipó tanto la codificación por coordenadas moderna como las telecomunicaciones digitales.',
          ],
        },
        {
          heading: 'La Familia de Cifrados del Cuadrado de Polibio',
          paragraphs: [
            'Debido a que un cuadrado de Polibio simple duplica la longitud del mensaje y deja expuestas las frecuencias de una sola letra, los criptógrafos posteriores lo utilizaron como bloque de construcción dentro de cifrados compuestos más fuertes:',
          ],
          table: {
            headers: ['Cifrado', 'Época Histórica / Inventor', 'Cómo Extiende el Cuadrado'],
            rows: [
              ['Cifrado Bífido', 'Félix Delastelle (c. 1901)', 'Separa filas y columnas dentro de cada bloque de Período, las concatena y vuelve a emparejar las coordenadas en nuevas letras.'],
              ['Cifrado Trífido', 'Félix Delastelle (c. 1901)', 'Expande el cuadrado 2D de 5×5 en un cubo 3D de 3×3×3 (27 celdas), produciendo tres coordenadas por letra para un fraccionamiento más fuerte.'],
              ['ADFGX / ADFGVX', 'Ejército Alemán de la Primera Guerra Mundial (1918)', 'Etiqueta filas y columnas con letras Morse distintas (A, D, F, G, V, X) y agrega una transposición columnar con clave.'],
              ['Cifrado Nihilista', 'Rusia del siglo XIX', 'Convierte tanto el texto plano como una palabra clave repetida en pares de Polibio, luego suma los números de dos dígitos.'],
              ['Código de Golpes', 'Señalización Histórica / Prisioneros de Guerra', 'Reemplaza I/J o C/K y toca el conteo de filas, pausa y toca el conteo de columnas a través de paredes o tuberías.'],
            ],
          },
        },
        {
          heading: 'Fraccionamiento: Por Qué Dividir las Coordenadas Importa',
          paragraphs: [
            'El mayor avance en la familia Polibio fue el fraccionamiento, introducido por el cifrado Bífido de Delastelle. Cuando conviertes un bloque de 5 letras en 5 dígitos de fila y 5 dígitos de columna, y luego lees pares horizontalmente en lugar de verticalmente, cada letra resultante del texto cifrado fusiona una coordenada de dos letras diferentes del texto plano. Ese solo paso rompe la huella dactilar uno-a-uno explotada por el análisis de frecuencias básico, convirtiendo una cuadrícula simple en un cifrado clásico genuinamente desafiante.',
          ],
        },
        {
          heading: 'Criptoanálisis y Uso Moderno en Acertijos',
          paragraphs: [
            'Incluso con fraccionamiento o transposición agregada, los cifrados de la familia Polibio son sistemas históricos en lugar de cifrado moderno seguro. ADFGVX fue famosamente descifrado por el criptoanalista francés Georges Painvin durante la Primera Guerra Mundial, y las computadoras modernas rompen los cifrados Bífido y Nihilista rápidamente con algoritmos de ascenso de colinas y recocido simulado.',
            'Hoy en día, el cuadrado de Polibio sigue siendo un favorito en acertijos de geocaching, salas de escape, actividades de scouting y cursos introductorios de criptografía porque no requiere más que lápiz, papel y una cuadrícula de 5×5.',
          ],
          bullets: [
            '¿Notas pares de dígitos estrictamente entre 1 y 5? Sospecha de un cuadrado de Polibio estándar o un Código de Golpes.',
            '¿Notas solo las letras A, D, F, G, X (o V)? Sospecha de un cifrado ADFGX/ADFGVX.',
            '¿Notas flujos de números de dos dígitos de longitud par que van de 22 a 110? Sospecha de un cifrado Nihilista.',
            'Usa nuestra herramienta interactiva de Cifrado Bífido para probar palabras clave, períodos y cuadrados de 25 caracteres en vivo en tu navegador.',
          ],
        },
      ],
    },
    ja: {
      metaTitle: 'ポリュビオスの方陣暗号 — 解説・歴史・関連暗号（ビフィド・ADFGX・タップコード） | rot-13.com',
      metaDescription: 'ポリュビオスの方陣暗号およびビフィド暗号、トライフィド暗号、ニヒリスト暗号、ADFGX/ADFGVX暗号、タップコードを含む関連システムの解説ガイド。',
      metaKeywords: 'ポリュビオスの方陣, ポリュビオスの方陣暗号, ビフィド暗号, ADFGX暗号, ニヒリスト暗号, タップコード, トライフィド暗号',
      h1: 'ポリュビオスの方陣暗号',
      subtitle: 'ポリュビオス方陣暗号の仕組み、歴史、系統',
      intro:
        'ポリュビオスの方陣（ポリュビオスチェッカーボードとも呼ばれる）は、紀元前2世紀の古代ギリシャの歴史家ポリュビオスに帰せられる古典的な格子ベースの置換システムです。もともとは松明を用いた長距離光学信号のために考案され、この方陣はアルファベット内のすべての文字を、5×5グリッド内の行と列を示す座標のペアに置き換えます。その後2000年かけて、このシンプルな2桁のテクニックはビフィド、トライフィド、ニヒリスト、ADFGX/ADFGVX、タップコード暗号を含む歴史的に重要な暗号の一族へと進化しました。',
      ctaText: 'ビフィドポリュビオス方陣暗号を対話形式で試す：',
      ctaLinkLabel: 'ビフィド暗号ツールを開く →',
      sections: [
        {
          heading: '5×5ポリュビオス方陣の仕組み',
          paragraphs: [
            '標準的な5×5ポリュビオス方陣は25マスを含みますが、現代の英語アルファベットは26文字です。慣例により、IとJは1つのマスを共有し、残りの各文字には1から5までの一意な（行, 列）ペアが割り当てられます。暗号化は行を先に、列を後に読み取ります。復号化は同じグリッド内で各座標ペアを検索します。',
            '秘密のキーワードを追加するとキーポリュビオス方陣が作成されます：キーワードのユニークな文字が最初に上部の行を埋め、その後残りの未使用文字がアルファベット順に続きます。その簡単な工夫により、可能なグリッド配置は25!（15セプチリオンを超える順列）に増えますが、単独のポリュビオス方陣は依然として頻度分析に対して脆弱です。',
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
          callout: { title: '座標の具体例', body: '標準方陣: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: '古代光学通信における起源',
          paragraphs: [
            'ポリュビオスは、夜間に丘を越えて任意のメッセージを送信するように設計された驚くべき信号システムを説明しました。2つの駅がそれぞれ左手に5本の松明（行用）と右手に5本の松明（列用）を持ちました。左に2本、右に1本を掲げると、行2、列1にあるギリシャ文字を示しました。アルファベット全体をわずか5つの信号レベルに圧縮することで、ポリュビオスは現代の座標エンコーディングとデジタル通信を先取りしました。',
          ],
        },
        {
          heading: 'ポリュビオス方陣暗号ファミリー',
          paragraphs: [
            '平文のポリュビオス方陣はメッセージ長を2倍にし、単一文字の頻度を露呈するため、後の暗号学者はそれをより強力な複合暗号の構成要素として使用しました：',
          ],
          table: {
            headers: ['暗号', '歴史的時代 / 発明者', '方陣への拡張方法'],
            rows: [
              ['ビフィド暗号', 'フェリックス・ドゥラスデル（c. 1901年）', '各周期ブロック内で行と列を分離し、それらを連結して座標を再ペアリングし新しい文字に変換する。'],
              ['トライフィド暗号', 'フェリックス・ドゥラスデル（c. 1901年）', '2次元の5×5方陣を3次元の3×3×3キューブ（27セル）に拡張し、1文字あたり3つの座標を生成してより強力な分数化を実現する。'],
              ['ADFGX / ADFGVX暗号', 'ドイツ陸軍（第一次世界大戦、1918年）', '行と列に異なるモールス文字（A, D, F, G, V, X）でラベルを付け、キー付き列転置を追加する。'],
              ['ニヒリスト暗号', '19世紀ロシア', '平文と繰り返しキーワードの両方をポリュビオスのペアに変換し、2桁の数字を加算する。'],
              ['タップコード', '歴史的 / 戦争捕虜による信号', 'I/JまたはC/Kを置き換え、行数をタップし、一時停止し、列数をタップして壁やパイプを通して伝える。'],
            ],
          },
        },
        {
          heading: '分数化：座標を分割することが重要な理由',
          paragraphs: [
            'ポリュビオス一族における最大の飛躍は、ドゥラスデルのビフィド暗号によって導入された分数化です。5文字のブロックを5つの行桁と5つの列桁に変換し、それらを垂直ではなく横にペアで読むと、結果の暗号文文字は2つの異なる平文文字からの座標を1つに統合します。この単一のステップにより、基本的な頻度分析が悪用する1対1のフィンガープリントが破られ、シンプルなグリッドが真に挑戦的な古典暗号へと変わります。',
          ],
        },
        {
          heading: '暗号解読と現代パズルでの利用',
          paragraphs: [
            '分数化や追加の転置があっても、ポリュビオス系の暗号は安全な現代暗号ではなく歴史的システムです。ADFGVXは第一次世界大戦中にフランスの暗号解読家ジョルジュ・パンパンによって有名に解読され、現代のコンピュータでは丘登り法や焼きなましアルゴリズムを用いてビフィド暗号やニヒリスト暗号を迅速に解読します。',
            '今日、ポリュビオス方陣はジオキャッシングパズル、脱出ゲーム、スカウト活動、入門暗号学コースで人気であり、必要なのは鉛筆、紙、5×5グリッドだけです。',
          ],
          bullets: [
            '1から5の間の数字ペアに気づきましたか？標準的なポリュビオス方陣またはタップコードを疑ってください。',
            'A, D, F, G, X（またはV）の文字だけに気づきましたか？ADFGX/ADFGVX暗号を疑ってください。',
            '22から110の範囲の偶数長の2桁の数字のストリームに気づきましたか？ニヒリスト暗号を疑ってください。',
            'インタラクティブなビフィド暗号ツールを使用して、カスタムキーワード、期間、25文字の方陣をブラウザ上でライブテストしてください。',
          ],
        },
      ],
    },
    zh: {
      metaTitle: '波利比奥斯方阵密码 — 指南、历史与家族（Bifid、ADFGX、敲击码） | rot-13.com',
      metaDescription: '波利比奥斯方阵密码及其相关系统（包括 Bifid、Trifid、Nihilist、ADFGX/ADFGVX 和 Tap code）的完整科普指南。',
      metaKeywords: '波利比奥斯方阵密码, 波利比奥斯方阵, Bifid 双密码, ADFGX 密码, Nihilist 密码, 敲击码, Trifid 密码',
      h1: '波利比奥斯方阵密码',
      subtitle: '波利比奥斯方阵密码的指南、历史与家族',
      intro:
        '波利比奥斯方阵（也称为波利比奥斯棋盘）是一种归功于公元前二世纪的古希腊历史学家 Polybius 的经典基于网格的替换系统。最初是为了使用火炬进行远距离光学信号传输而构思的，该方阵用指示行和列的坐标对替换字母表中的每个字母。在接下来的两千年里，这一简单的两位数技巧演变成了一整个历史重要的密码家族——包括 Bifid、Trifid、Nihilist、ADFGX/ADFGVX 和 Tap code 密码。',
      ctaText: '尝试基于波利比奥斯方阵的 Bifid 双密码：',
      ctaLinkLabel: '打开 Bifid 双密码 →',
      sections: [
        {
          heading: '5×5 波利比奥斯方阵的工作原理',
          paragraphs: [
            '标准的 5×5 波利比奥斯方阵包含 25 个单元格，而现代英文字母表包含 26 个字母。按照惯例，字母 I 和 J 共享一个单元格，以便其余每个字母都获得唯一的（行，列）对，编号为 1 到 5。加密先读取行再读取列；解密在同一网格中查找每个坐标对。',
            '添加秘密关键字可创建带关键字的波利比奥斯方阵：关键字的唯一字母首先填充顶部行，然后是剩余未使用字母按字母顺序排列。这一简单的变化将可能的网格布局数量乘至 25!（超过 15 个塞普蒂利昂个排列），尽管独立的波利比奥斯方阵仍然容易受到频率分析的攻击。',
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
          callout: { title: '坐标示例', body: '标准方阵: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: '古代光学通信中的起源',
          paragraphs: [
            'Polybius 描述了一个旨在夜间跨越山丘传输任意消息的显著信号系统。两个站点各自左手持五支火炬（用于行），右手持五支火炬（用于列）。举起左手两支火炬和右手一支火炬信号表示位于第 2 行第 1 列的希腊字母。通过将整个字母表压缩到仅五个信号级别，Polybius 预示了现代坐标编码和数字电信。',
          ],
        },
        {
          heading: '波利比奥斯密码家族',
          paragraphs: [
            '由于普通的波利比奥斯方阵会使消息长度翻倍并暴露单字母频率，后来的密码学家将其用作更强复合密码中的构建块：',
          ],
          table: {
            headers: ['密码', '历史时期 / 发明者', '如何扩展方阵'],
            rows: [
              ['Bifid 双密码', 'Félix Delastelle（约 1901 年）', '在每个 Period 块内分离行和列，连接它们，然后重新配对坐标到新字母。'],
              ['Trifid 三密码', 'Félix Delastelle（约 1901 年）', '将 2D 的 5×5 方阵扩展为 3D 的 3×3×3 立方体（27 个单元格），每个字母产生三个坐标，实现更强的分数化。'],
              ['ADFGX / ADFGVX 密码', '德国陆军（一战，1918 年）', '用不同的摩尔斯码字母（A、D、F、G、V、X）标记行和列，并添加带密钥的列换位。'],
              ['Nihilist 密码', '19 世纪俄罗斯', '将明文和重复关键字都转换为波利比奥斯对，然后将两个两位数相加。'],
              ['敲击码 (Tap Code)', '历史性 / 战俘信号', '替换 I/J 或 C/K，通过墙壁或管道敲击行数、暂停，再敲击列数。'],
            ],
          },
        },
        {
          heading: '分数化：为什么拆分坐标很重要',
          paragraphs: [
            '波利比奥斯家族中最大的飞跃是分数化，由 Delastelle 的 Bifid 密码引入。当将 5 个字母的块转换为 5 个行数字和 5 个列数字，然后横向读取对而不是纵向读取时，每个结果密文字母合并来自两个不同明文字母的一个坐标。这一步骤打破了基本频率分析利用的一对一指纹，将一个简单的网格变成真正具有挑战性的古典密码。',
          ],
        },
        {
          heading: '密码分析与现代谜题用途',
          paragraphs: [
            '即使带有分数化或增加的换位，波利比奥斯家族密码也是历史系统而非安全的现代加密。ADFGVX 曾被法国密码分析家 Georges Painvin 在第一次世界大战期间破解，现代计算机通过爬山和模拟退火算法快速破解 Bifid 和 Nihilist 密码。',
            '今天，波利比奥斯方阵仍然是地理寻宝谜题、逃脱房间、童军活动和入门密码学课程的最爱，因为它只需要铅笔、纸和一个 5×5 网格。',
          ],
          bullets: [
            '注意严格介于 1 和 5 之间的数字对？怀疑标准波利比奥斯方阵或敲击码。',
            '注意只有字母 A、D、F、G、X（或 V）？怀疑 ADFGX/ADFGVX 密码。',
            '注意范围从 22 到 110 的偶数长度的两位数流？怀疑 Nihilist 密码。',
            '使用我们的交互式 Bifid 密码工具在浏览器中实时测试自定义关键字、周期和 25 个字符的方阵。',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Chiffres du Carré de Polybe — Guide, Histoire et Famille (Bifide, ADFGX, Code Tap) | rot-13.com',
      metaDescription: 'Guide complet sur le carré de Polybe et ses systèmes dérivés : Bifide, Trifide, Nihiliste, ADFGX/ADFGVX et le code Tap.',
      metaKeywords: 'carré de polybe, chiffres du carré de polybe, chiffre bifide, chiffre adfgx, chiffre nihiliste, code tap, chiffre trifide',
      h1: 'Chiffres du Carré de Polybe',
      subtitle: 'Guide, histoire et famille du carré de Polybe',
      intro:
        'Le carré de Polybe (également appelé damier de Polybe) est un système classique de substitution basé sur une grille, attribué à l’historien grec antique Polybe au deuxième siècle avant notre ère. À l’origine conçu pour la signalisation optique longue distance à l’aide de torches, le carré remplace chaque lettre de l’alphabet par une paire de coordonnées indiquant sa ligne et sa colonne à l’intérieur d’une grille 5×5. Au cours des deux millénaires suivants, ce simple tour à deux chiffres a évolué vers toute une famille de chiffres historiquement importants — notamment les chiffres Bifide, Trifide, Nihiliste, ADFGX/ADFGVX et le code Tap.',
      ctaText: 'Essayez le chiffre Bifide du carré de Polybe de manière interactive :',
      ctaLinkLabel: 'Ouvrir le Chiffre Bifide →',
      sections: [
        {
          heading: 'Comment fonctionne le Carré de Polybe 5×5',
          paragraphs: [
            'Un carré de Polybe standard de 5×5 contient 25 cases, tandis que l’alphabet anglais moderne contient 26 lettres. Par convention, les lettres I et J partagent une seule case de sorte que chaque lettre restante reçoit une paire unique (ligne, colonne) numérotée de 1 à 5. Le chiffrement lit la ligne d’abord puis la colonne ; le déchiffrement recherche chaque paire de coordonnées dans la même grille.',
            'Ajouter un mot-clé secret crée un carré de Polybe à clé : les lettres uniques du mot-clé remplissent d’abord les premières lignes, suivies des lettres restantes non utilisées par ordre alphabétique. Cette simple variation multiplie les mises en page de grille possibles à 25! (plus de 15 septillion de permutations), bien qu’un carré de Polybe autonome reste vulnérable à l’analyse de fréquences.',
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
          callout: { title: 'Exemple de coordonnées', body: 'Carré standard : H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: 'Origines dans la Télégraphie Optique Ancienne',
          paragraphs: [
            'Polybe a décrit un remarquable système de signalisation conçu pour transmettre des messages arbitraires à travers les collines la nuit. Deux stations tenaient chacune cinq torches dans la main gauche (pour la ligne) et cinq dans la main droite (pour la colonne). Lever deux torches à gauche et une à droite signalait la lettre grecque située à la ligne 2, colonne 1. En compressant un alphabet entier en seulement cinq niveaux de signal, Polybe a anticipé à la fois le codage par coordonnées moderne et les télécommunications numériques.',
          ],
        },
        {
          heading: 'La Famille des Chiffres du Carré de Polybe',
          paragraphs: [
            'Puisque un carré de Polybe simple double la longueur du message et expose les fréquences de lettres uniques, les cryptographes ultérieurs l’ont utilisé comme élément de construction à l’intérieur de chiffres composés plus forts :',
          ],
          table: {
            headers: ['Chiffre', 'Époque Historique / Inventeur', 'Comment Il Étend le Carré'],
            rows: [
              ['Chiffre Bifide', 'Félix Delastelle (c. 1901)', 'Sépare les lignes et les colonnes dans chaque bloc de Période, les concatène, et réappaire les coordonnées en nouvelles lettres.'],
              ['Chiffre Trifide', 'Félix Delastelle (c. 1901)', 'Étend le carré 2D 5×5 en un cube 3D 3×3×3 (27 cases), produisant trois coordonnées par lettre pour un fractionnement plus fort.'],
              ['ADFGX / ADFGVX', 'Armée allemande (Première Guerre mondiale, 1918)', 'Étiquette les lignes et colonnes avec des lettres Morse distinctes (A, D, F, G, V, X) et ajoute une transposition columnare avec clé.'],
              ['Chiffre Nihiliste', 'Russie du XIXe siècle', 'Convertit à la fois le texte clair et un mot-clé répété en paires de Polybe, puis additionne les nombres à deux chiffres.'],
              ['Code Tap', 'Signalisation historique / prisonniers de guerre', 'Remplace I/J ou C/K et tapote le nombre de lignes, fait une pause, et tapote le nombre de colonnes à travers des murs ou des tuyaux.'],
            ],
          },
        },
        {
          heading: 'Fractionnement : Pourquoi Séparer les Coordonnées est Important',
          paragraphs: [
            'Le plus grand bond de la famille Polybe fut le fractionnement, introduit par le chiffre Bifide de Delastelle. Lorsque vous transformez un bloc de 5 lettres en 5 chiffres de ligne et 5 chiffres de colonne, puis lisez des paires horizontalement au lieu de verticalement, chaque lettre de texte chiffré résultante fusionne une coordonnée de deux lettres de texte clair différentes. Cette seule étape brise l’empreinte un-à-un exploitée par l’analyse de fréquences basique, transformant une simple grille en un chiffre classique véritablement stimulant.',
          ],
        },
        {
          heading: 'Cryptanalyse et Utilisation Moderne dans les Énigmes',
          paragraphs: [
            "Même avec fractionnement ou transposition ajoutée, les chiffres de la famille Polybe sont des systèmes historiques plutôt qu’un chiffrement moderne sûr. ADFGVX fut célèbre ment cracké par le cryptanalyste français Georges Painvin pendant la Première Guerre mondiale, et les ordinateurs modernes cassent rapidement les chiffres Bifide et Nihiliste avec des algorithmes de hill-climbing et de simulated annealing.",
            'Aujourd’hui, le carré de Polybe reste un favori dans les énigmes de geocaching, les escape rooms, les activités scoutes et les cours d’initiation à la cryptographie car il ne nécessite rien de plus qu’un crayon, du papier et une grille 5×5.',
          ],
          bullets: [
            'Remarquez des paires de chiffres strictement entre 1 et 5 ? Suspectez un carré de Polybe standard ou un code Tap.',
            'Remarquez seulement les lettres A, D, F, G, X (ou V) ? Suspectez un chiffre ADFGX/ADFGVX.',
            'Remarquez des flux de nombres à deux chiffres de longueur paire allant de 22 à 110 ? Suspectez un chiffre Nihiliste.',
            'Utilisez notre outil interactif de Chiffre Bifide pour tester des mots-clés, des périodes et des carrés de 25 caractères en direct dans votre navigateur.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Polybios-Quadrat-Chiffren — Leitfaden, Geschichte & Familie (Bifid, ADFGX, Klopfcode) | rot-13.com',
      metaDescription: 'Umfassender Leitfaden zum Polybios-Quadrat und verwandten Chiffren wie Bifid, Trifid, Nihilisten-Chiffre und Klopfcode.',
      metaKeywords: 'polybios quadrat, polybios quadrat-chiffren, bifid chiffre, adfgx chiffre, nihilisten-chiffre, klopfcode, trifid chiffre',
      h1: 'Polybios-Quadrat-Chiffren',
      subtitle: 'Leitfaden, Geschichte und Familie des Polybios-Quadrats',
      intro:
        'Das Polybios-Quadrat (auch Polybios-Schachbrett genannt) ist ein klassisches rasterbasiertes Substitutionsverfahren, das dem antiken griechischen Historiker Polybios im zweiten Jahrhundert v. Chr. zugeschrieben wird. Ursprünglich für die optische Fernübertragung über weite Strecken mit Fackeln konzipiert, ersetzt das Quadrat jeden Buchstaben eines Alphabets durch ein Koordinatenpaar, das seine Zeile und Spalte in einem 5×5-Raster angibt. Über die nächsten zwei Jahrtausende entwickelte sich dieser einfache Zweier-Trick zu einer ganzen Familie historisch wichtiger Chiffren – darunter die Bifid-, Trifid-, Nihilisten-, ADFGX/ADFGVX- und Klopfcode-Chiffren.',
      ctaText: 'Probieren Sie die interaktive Bifid-Polybios-Quadrat-Chiffre aus:',
      ctaLinkLabel: 'Bifid-Chiffre öffnen →',
      sections: [
        {
          heading: 'Funktionsweise des 5×5-Polybios-Quadrats',
          paragraphs: [
            'Ein standardmäßiges 5×5-Polybios-Quadrat enthält 25 Felder, während das moderne englische Alphabet 26 Buchstaben umfasst. Laut Konvention teilen sich die Buchstaben I und J ein einziges Feld, sodass jeder verbleibende Buchstabe ein eindeutiges (Zeile, Spalte)-Paar von 1 bis 5 erhält. Die Verschlüsselung liest zuerst die Zeile und dann die Spalte; die Entschlüsselung sucht jedes Koordinatenpaar in demselben Raster wieder auf.',
            'Das Hinzufügen eines geheimen Schlüsselworts erzeugt ein Schlüssel-Polybios-Quadrat: Die eindeutigen Buchstaben des Schlüsselworts füllen die oberen Zeilen zuerst, gefolgt von den restlichen ungenutzten Buchstaben in alphabetischer Reihenfolge. Dieser einfache Twist multipliziert die möglichen Rasterlayouts auf 25! (über 15 Septillion Permutationen), obwohl ein eigenständiges Polybios-Quadrat weiterhin anfällig für Häufigkeitsanalyse ist.',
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
          callout: { title: 'Koordinaten-Beispiel', body: 'Standard-Quadrat: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: 'Ursprung in der antiken optischen Telegrafie',
          paragraphs: [
            'Polybios beschrieb ein bemerkenswertes Signalisationssystem, das entwickelt wurde, um beliebige Nachrichten nachts über Hügel hinweg zu übermitteln. Zwei Stationen hielten jeweils fünf Fackeln in der linken Hand (für die Zeile) und fünf in der rechten Hand (für die Spalte). Das Hochhalten von zwei Fackeln links und einer rechts signalisierte den griechischen Buchstaben an Zeile 2, Spalte 1. Indem er ein ganzes Alphabet auf nur fünf Signalniveaus komprimierte, kam Polybios der modernen Koordinatenkodierung und digitalen Telekommunikation voraus.',
          ],
        },
        {
          heading: 'Die Polybios-Quadrat-Chiffren-Familie',
          paragraphs: [
            'Da ein einfaches Polybios-Quadrat die Nachrichtenlänge verdoppelt und Einzelbuchstabenhäufigkeiten freilegt, verwendeten spätere Kryptographen es als Baustein in stärkeren Verbundchiffren:',
          ],
          table: {
            headers: ['Chiffre', 'Historische Epoche / Erfinder', 'Wie Es Das Quadrat Erweitert'],
            rows: [
              ['Bifid-Chiffre', 'Félix Delastelle (ca. 1901)', 'Trennt Zeilen und Spalten innerhalb jedes Perioden-Blocks, verkettet sie und rekombiniert die Koordinaten zu neuen Buchstaben.'],
              ['Trifid-Chiffre', 'Félix Delastelle (ca. 1901)', 'Erweitert das 2D 5×5-Quadrat zu einem 3D 3×3×3-Würfel (27 Felder), was drei Koordinaten pro Buchstaben für stärkere Bruchteilung ergibt.'],
              ['ADFGX / ADFGVX', 'Deutsches Heer des Ersten Weltkriegs (1918)', 'Beschriftet Zeilen und Spalten mit unterschiedlichen Morse-Buchstaben (A, D, F, G, V, X) und fügt eine Schlüsselspaltentransposition hinzu.'],
              ['Nihilisten-Chiffre', 'Russland des 19. Jahrhunderts', 'Wandelt sowohl Klartext als auch ein wiederholtes Schlüsselwort in Polybios-Paare um und addiert dann die zweistelligen Zahlen.'],
              ['Klopfcode (Tap Code)', 'Historische / Kriegsgefangenen-Signalisation', 'Ersetzt I/J oder C/K und klopft die Zeilenzahl, macht eine Pause und klopft die Spaltenzahl durch Wände oder Rohre.'],
            ],
          },
        },
        {
          heading: 'Bruchteilung: Warum Aufteilen von Koordinaten Wichtig Ist',
          paragraphs: [
            'Der größte Fortschritt in der Polybios-Familie war die Bruchteilung, eingeführt durch Delastelles Bifid-Chiffre. Wenn Sie einen 5-Buchstaben-Block in 5 Ziffern der Zeile und 5 Ziffern der Spalte umwandeln, dann Paare quer statt vertikal lesen, verschmilzt jeder resultierende Geheimtext-Buchstabe eine Koordinate von zwei verschiedenen Klartext-Buchstaben. Dieser einzelne Schritt bricht den eins-zu-eins-Fingerabdruck, der von einfacher Häufigkeitsanalyse ausgenutzt wird, und verwandelt ein einfaches Raster in ein wirklich anspruchsvolles klassisches Chiffre.',
          ],
        },
        {
          heading: 'Kryptoanalyse und Moderner Rätselgebrauch',
          paragraphs: [
            'Selbst mit Bruchteilung oder hinzugefügter Transposition sind Polybios-Familien-Chiffren historische Systeme und keine sichere moderne Verschlüsselung. ADFGVX wurde berühmt berühmt vom französischen Kryptoanalytiker Georges Painvin während des Ersten Weltkriegs geknackt, und moderne Computer knacken Bifid- und Nihilisten-Chiffren schnell mit Hill-Climbing- und simulierten Anneling-Algorithmen.',
            'Heute bleibt das Polybios-Quadrat ein Favorit bei Geocaching-Rätseln, Escape-Rooms, Pfadfinder-Aktivitäten und Einführungen in die Kryptographie, da es nichts weiter als Bleistift, Papier und ein 5×5-Raster erfordert.',
          ],
          bullets: [
            'Paare von Ziffern streng zwischen 1 und 5 bemerkt? Verdacht auf ein Standard-Polybios-Quadrat oder Klopfcode.',
            'Nur die Buchstaben A, D, F, G, X (oder V) bemerkt? Verdacht auf einen ADFGX/ADFGVX-Chiffre.',
            'Gerade lange Ströme von zweistelligen Zahlen von 22 bis 110 bemerkt? Verdacht auf einen Nihilisten-Chiffre.',
            'Nutzen Sie unser interaktives Bifid-Chiffre-Tool, um benutzerdefinierte Schlüsselwörter, Perioden und 25-Zeichen-Quadrate live im Browser zu testen.',
          ],
        },
      ],
    },
    pt: {
      metaTitle: 'Cifras do Quadrado de Políbio — Guia, História e Família (Bífida, ADFGX, Código de Batidas) | rot-13.com',
      metaDescription: 'Guia completo sobre o quadrado de Políbio e sistemas derivados, incluindo Bífida, Trífida, Niilista, ADFGX/ADFGVX e Código de Batidas.',
      metaKeywords: 'quadrado de políbio, cifras do quadrado de políbio, cifra bífida, cifra adfgx, cifra niilista, código de batidas, cifra trífida',
      h1: 'Cifras do Quadrado de Políbio',
      subtitle: 'Guia, história e família do quadrado de Políbio',
      intro:
        'O quadrado de Políbio (também conhecido como tabuleiro de Políbio) é um sistema clássico de substituição baseado em grade atribuído ao historiador grego antigo Políbio no século II a.C. Originalmente concebido para sinalização óptica de longa distância usando tochas, o quadrado substitui cada letra do alfabeto por um par de coordenadas que indicam sua linha e coluna dentro de uma grade 5×5. Nos dois milênios seguintes, esse simples truque de dois números evoluiu para toda uma família de cifras historicamente importantes — incluindo as cifras Bífida, Trífida, Niilista, ADFGX/ADFGVX e Código de Batidas.',
      ctaText: 'Experimente a Cifra Bífida do quadrado de Políbio interativamente:',
      ctaLinkLabel: 'Abrir Cifra Bífida →',
      sections: [
        {
          heading: 'Como funciona o Quadrado de Políbio 5×5',
          paragraphs: [
            'Um quadrado de Políbio padrão 5×5 contém 25 células, enquanto o alfabeto inglês moderno contém 26 letras. Por convenção, as letras I e J compartilham uma única célula de modo que cada letra restante receba um par único (linha, coluna) numerado de 1 a 5. A cifragem lê primeiro a linha e depois a coluna; a decifragem procura cada par de coordenadas de volta na mesma grade.',
            'Adicionar uma chave secreta cria um quadrado de Políbio com chave: letras únicas da palavra-chave preenchem as linhas superiores primeiro, seguidas das letras restantes não usadas em ordem alfabética. Esse simples truque multiplica os possíveis layouts de grade para 25! (mais de 15 septilhão de permutações), embora um quadrado de Políbio independente permaneça vulnerável à análise de frequências.',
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
          callout: { title: 'Exemplo de Coordenadas', body: 'Quadrado padrão: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: 'Origens na Sinalização Óptica Antiga',
          paragraphs: [
            'Políbio descreveu um notável sistema de sinalização projetado para transmitir mensagens arbitrárias através de colinas durante a noite. Duas estações seguravam cada uma cinco tochas na mão esquerda (para a linha) e cinco na mão direita (para a coluna). Erguendo duas tochas à esquerda e uma à direita, sinalizava a letra grega localizada na linha 2, coluna 1. Ao comprimir todo um alfabeto em apenas cinco níveis de sinal, Políbio antecipou tanto a codificação por coordenadas moderna quanto as telecomunicações digitais.',
          ],
        },
        {
          heading: 'A Família das Cifras do Quadrado de Políbio',
          paragraphs: [
            'Como um quadrado de Políbio simples dobra o comprimento da mensagem e deixa expostas as frequências de uma única letra, criptógrafos posteriores o usaram como bloco de construção dentro de cifras compostas mais fortes:',
          ],
          table: {
            headers: ['Cifra', 'Época Histórica / Inventor', 'Como Extende o Quadrado'],
            rows: [
              ['Cifra Bífida', 'Félix Delastelle (c. 1901)', 'Separa linhas e colunas dentro de cada bloco de Período, as concatena e as reemparelha em novas letras.'],
              ['Cifra Trífida', 'Félix Delastelle (c. 1901)', 'Expande o quadrado 2D de 5×5 para um cubo 3D de 3×3×3 (27 células), produzindo três coordenadas por letra para um fracionamento mais forte.'],
              ['ADFGX / ADFGVX', 'Exército Alemão da Primeira Guerra Mundial (1918)', 'Rotula linhas e colunas com letras Morse distintas (A, D, F, G, V, X) e adiciona uma transposição columnar com chave.'],
              ['Cifra Niilista', 'Rússia do século XIX', 'Converte tanto o texto plano quanto uma palavra-chave repetida em pares de Políbio, depois soma os números de dois dígitos.'],
              ['Código de Batidas', 'Sinalização Histórica / Prisioneiros de Guerra', 'Substitui I/J ou C/K e bate a contagem de linhas, pausa e bate a contagem de colunas através de paredes ou canos.'],
            ],
          },
        },
        {
          heading: 'Fracionamento: Por Que Dividir Coordenadas Importa',
          paragraphs: [
            'O maior avanço na família Políbio foi o fracionamento, introduzido pela Cifra Bífida de Delastelle. Quando você transforma um bloco de 5 letras em 5 dígitos de linha e 5 dígitos de coluna, e então lê os pares horizontalmente em vez de verticalmente, cada letra resultante do texto cifrado funde uma coordenada de duas letras diferentes do texto puro. Esse único passo quebra a impressão digital um-para-um explorada pela análise de frequências básica, transformando uma grade simples em um cifrado clássico genuinamente desafiador.',
          ],
        },
        {
          heading: 'Criptoanálise e Uso Moderno em Quebra-Cabeças',
          paragraphs: [
            'Mesmo com fracionamento ou transposição adicionada, as cifras da família Políbio são sistemas históricos em vez de criptografia moderna segura. O ADFGVX foi famosamente decifrado pelo criptoanalista francês Georges Painvin durante a Primeira Guerra Mundial, e computadores modernos quebram as cifras Bífida e Niilista rapidamente com algoritmos de subida de encosta e recozimento simulado.',
            'Hoje, o quadrado de Políbio continua sendo um favorito em quebra-cabeças de geocaching, salas de fuga, atividades de escotismo e cursos introdutórios de criptografia porque não requer mais do que lápis, papel e uma grade 5×5.',
          ],
          bullets: [
            'Notou pares de dígitos estritamente entre 1 e 5? Suspeite de um quadrado de Políbio padrão ou Código de Batidas.',
            'Notou apenas as letras A, D, F, G, X (ou V)? Suspeite de uma cifra ADFGX/ADFGVX.',
            'Notou fluxos de pares de números de dois dígitos de comprimento par variando de 22 a 110? Suspeite de uma Cifra Niilista.',
            'Use nossa ferramenta interativa de Cifra Bífida para testar palavras-chave, períodos e quadrados de 25 caracteres ao vivo no seu navegador.',
          ],
        },
      ],
    },
    ko: {
      metaTitle: '폴리비우스 사각형 암호 — 가이드, 역사 및 계열 (비피드, ADFGX, 탭 코드) | rot-13.com',
      metaDescription: '폴리비우스 사각형 암호 및 비피드, 트라이피드, 니힐리스트, ADFGX/ADFGVX, 탭 코드 등 관련 시스템에 대한 완전한 안내서.',
      metaKeywords: '폴리비우스 사각형 암호, 폴리비우스 사각형, 비피드 암호, ADFGX 암호, 니힐리스트 암호, 탭 코드, 트라이피드 암호',
      h1: '폴리비우스 사각형 암호',
      subtitle: '폴리비우스 사각형 암호의 가이드, 역사 및 계열',
      intro:
        '폴리비우스 사각형(폴리비우스 체커보드라고도 함)은 기원전 2세기의 고대 그리스 역사가 폴리비우스에게 귀속되는 고전적인 그리드 기반 치환 시스템입니다. 원래 횃불을 사용한 장거리 광학 신호 전송을 위해 고안된 이 사각형은 알파벳의 모든 문자를 5×5 그리드 내의 행과 열을 나타내는 좌표 쌍으로 대체합니다. 이후 2천 년 동안 이 간단한 두 자리수 트릭은 비피드, 트라이피드, 니힐리스트, ADFGX/ADFGVX, 탭 코드 암호를 포함한 역사적으로 중요한 암호의 전체 계열로 진화했습니다.',
      ctaText: '비피드 폴리비우스 사각형 암호를 대화형으로 시도해 보세요:',
      ctaLinkLabel: '비피드 암호 도구 열기 →',
      sections: [
        {
          heading: '5×5 폴리비우스 사각형의 작동 방식',
          paragraphs: [
            '표준 5×5 폴리비우스 사각형은 25개의 셀을 포함하지만, 현대 영어 알파벳은 26개의 문자를 포함합니다. 관례에 따라 I와 J 문자는 하나의 셀을 공유하므로, 나머지 각 문자는 1부터 5까지의 고유한 (행, 열) 쌍을 받습니다. 암호화는 행을 먼저, 열을 나중에 읽으며, 복호화는 같은 그리드에서 각 좌표 쌍을 찾습니다.',
            '비밀 키워드를 추가하면 키 폴리비우스 사각형이 생성됩니다: 키워드의 고유한 문자가 먼저 상단 행을 채우고, 그 뒤에 사용되지 않은 나머지 문자가 알파벳 순서대로 이어집니다. 이 간단한 트릭으로 가능한 그리드 레이아웃 수는 25!(15셉틸리언 이상의 순열)로 증가하지만, 단독 폴리비우스 사각형은 여전히 빈도 분석에 취약합니다.',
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
          callout: { title: '좌표 예시', body: '표준 사각형: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: '고대 광학 통신에서의 기원',
          paragraphs: [
            '폴리비우스는 밤에 언덕을 넘어 임의의 메시지를 전송하도록 설계된 놀라운 신호 체계를 설명했습니다. 두 정류장은 각각 왼손에 5개의 횃불(행용)과 오른손에 5개의 횃불(열용)을 들고 있었습니다. 왼쪽에 2개, 오른쪽에 1개를 들어 올리면 행 2, 열 1에 있는 그리스 문자를 신호로 보냈습니다. 알파벳 전체를 단 5개의 신호 수준으로 압축함으로써 폴리비우스는 현대 좌표 인코딩과 디지털 통신을 예견했습니다.',
          ],
        },
        {
          heading: '폴리비우스 사각형 암호 계열',
          paragraphs: [
            '단순한 폴리비우스 사각형은 메시지 길이를 두 배로 만들고 단일 문자 빈도를 노출시키므로, 이후의 암호학자들은 이를 더 강한 복합 암호의 구성 요소로 사용했습니다:',
          ],
          table: {
            headers: ['암호', '역사적 시대 / 발명자', '사각형 확장 방식'],
            rows: [
              ['비피드 암호', '펠릭스 들라스텔 (c. 1901)', '각 기간 블록 내에서 행과 열 좌표를 분리한 후 결합하고 좌표를 새 문자로 다시 짝짓습니다.'],
              ['트라이피드 암호', '펠릭스 들라스텔 (c. 1901)', '2차원 5×5 사각형을 3차원 3×3×3 입방체(27개 셀)로 확장하여 문자당 3개의 좌표를 생성하고 더 강한 분수를 만듭니다.'],
              ['ADFGX / ADFGVX', '제1차 세계 대전 독일군 (1918)', '행과 열에 고유한 모스 부호 문자(A, D, F, G, V, X)로 레이블을 붙이고 키워드 열 전치를 추가합니다.'],
              ['니힐리스트 암호', '19세기 러시아', '평문과 반복 키워드를 모두 폴리비우스 쌍으로 변환한 다음 두 자리 숫자를 더합니다.'],
              ['탭 코드', '역사적 / 전쟁 포로 신호', 'I/J 또는 C/K를 대체하고 행 수를 두드리고, 일시 정지한 후 열 수를 두드려 벽이나 파이프를 통해 전송합니다.'],
            ],
          },
        },
        {
          heading: '분수: 좌표를 분할하는 것이 중요한 이유',
          paragraphs: [
            '폴리비우스 계열의 가장 큰 도약은 들라스텔의 비피드 암호에 의해 도입된 분수입니다. 5자 블록을 5개의 행 숫자와 5개의 열 숫자로 변환한 다음, 세로 대신 가로로 쌍을 읽으면 각 결과 암호문 문자는 두 개의 서로 다른 평문 문자의 좌표 하나를 결합합니다. 이 단일 단계는 기본 빈도 분석이 악용하는 1대1 지문을 깨뜨려 단순한 그리드를 진정한 고전 암호로 만듭니다.',
          ],
        },
        {
          heading: '암호 해독 및 현대 퍼즐 사용',
          paragraphs: [
            '분수 또는 추가 전치가 있더라도 폴리비우스 계열 암호는 안전한 현대 암호화가 아닌 역사적 시스템입니다. ADFGVX는 제1차 세계 대전 중 프랑스 암호 해독자 조지스 판뱅에 의해 유명하게 해독되었으며, 현대 컴퓨터는 힐 클라이밍 및 시뮬레이티드 어닐링 알고리즘을 사용하여 비피드 및 니힐리스트 암호를 빠르게 해독합니다.',
            '오늘날 폴리비우스 사각형은 지오캐싱 퍼즐, 탈출 방, 스카우트 활동, 입문 암호학 과정에서 인기가 있으며 연필, 종이, 5×5 그리드만 있으면 됩니다.',
          ],
          bullets: [
            '1과 5 사이의 숫자 쌍이 눈에 띄나요? 표준 폴리비우스 사각형 또는 탭 코드를 의심해 보세요.',
            'A, D, F, G, X(또는 V) 문자만 눈에 띄나요? ADFGX/ADFGVX 암호를 의심해 보세요.',
            '22부터 110까지의 짝수 길이 두 자리 숫자 스트림이 눈에 띄나요? 니힐리스트 암호를 의심해 보세요.',
            '브라우저에서 맞춤 키워드, 기간, 25자 사각형을 라이브로 테스트하려면 인터랙티브 비피드 암호 도구를 사용하세요.',
          ],
        },
      ],
    },
    it: {
      metaTitle: 'Cifrari del Quadrato di Polibio — Guida, Storia e Famiglia (Bifido, ADFGX, Codice Tap) | rot-13.com',
      metaDescription: 'Guida completa al quadrato di Polibio e ai sistemi correlati: Bifido, Trifid, Nichilista, ADFGX/ADFGVX e Tap code.',
      metaKeywords: 'quadrato di polibio, cifrari del quadrato di polibio, cifrario bifido, cifrario adfgx, cifrario nichilista, tap code, cifrario trifid',
      h1: 'Cifrari del Quadrato di Polibio',
      subtitle: 'Guida, storia e famiglia del quadrato di Polibio',
      intro:
        'Il quadrato di Polibio (noto anche come scacchiera di Polibio) è un sistema classico di sostituzione basato su griglia attribuito allo storico greco antico Polibio nel secondo secolo a.C. Originariamente concepito per la segnalazione ottica a lunga distanza usando torce, il quadrato sostituisce ogni lettera dell’alfabeto con una coppia di coordinate che indicano la sua riga e colonna all’interno di una griglia 5×5. Nei successivi due millenni, quel semplice trucco a due numeri si è evoluto in un’intera famiglia di cifrari storicamente importanti — inclusi i cifrari Bifido, Trifid, Nichilista, ADFGX/ADFGVX e Tap code.',
      ctaText: 'Prova il Cifrario Bifido del quadrato di Polibio in modo interattivo:',
      ctaLinkLabel: 'Apri Cifrario Bifido →',
      sections: [
        {
          heading: 'Come funziona il Quadrato di Polibio 5×5',
          paragraphs: [
            'Un quadrato di Polibio standard 5×5 contiene 25 celle, mentre l’alfabeto inglese moderno contiene 26 lettere. Per convenzione, le lettere I e J condividono una singola cella in modo che ogni lettera rimanente riceva una coppia unica (riga, colonna) numerata da 1 a 5. La cifratura legge prima la riga e poi la colonna; la decifratura cerca ogni coppia di coordinate di nuovo nella stessa griglia.',
            'Aggiungere una parola chiave segreta crea un quadrato di Polibio con chiave: le lettere uniche della parola chiave riempiono prima le prime righe, seguite dalle lettere rimanenti non utilizzate in ordine alfabetico. Questo semplice trucco moltiplica i possibili layout della griglia a 25! (oltre 15 settilioni di permutazioni), sebbene un quadrato di Polibio autonomo rimanga vulnerabile all’analisi delle frequenze.',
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
          callout: { title: 'Esempio di Coordinate', body: 'Quadrato standard: H(2,3) E(1,5) L(3,1) L(3,1) O(3,4)  →  23 15 31 31 34' },
        },
        {
          heading: 'Origini nella Telegrafia Ottica Antica',
          paragraphs: [
            'Polibio descrisse un notevole sistema di segnalazione progettato per trasmettere messaggi arbitrari attraverso le colline di notte. Due stazioni tenevano ciascuna cinque torce nella mano sinistra (per la riga) e cinque nella mano destra (per la colonna). Sollevare due torce a sinistra e una a destra segnalava la lettera greca situata alla riga 2, colonna 1. Comprimendo un intero alfabeto in soli cinque livelli di segnale, Polibio anticipò sia la codifica per coordinate moderna che le telecomunicazioni digitali.',
          ],
        },
        {
          heading: 'La Famiglia dei Cifrari del Quadrato di Polibio',
          paragraphs: [
            'Poiché un quadrato di Polibio semplice raddoppia la lunghezza del messaggio ed espone le frequenze di singole lettere, crittografi successivi lo utilizzarono come blocco di costruzione all’interno di cifrari composti più forti:',
          ],
          table: {
            headers: ['Cifrario', 'Epoca Storica / Inventore', 'Come Espande il Quadrato'],
            rows: [
              ['Cifrario Bifido', 'Félix Delastelle (c. 1901)', 'Separa righe e colonne all’interno di ogni blocco di Periodo, le concatena e ricoppia le coordinate in nuove lettere.'],
              ['Cifrario Trifid', 'Félix Delastelle (c. 1901)', 'Espande il quadrato 2D 5×5 in un cubo 3D 3×3×3 (27 celle), producendo tre coordinate per lettera per una frazionamento più forte.'],
              ['ADFGX / ADFGVX', 'Esercito Tedesco della Prima Guerra Mondiale (1918)', 'Etichetta righe e colonne con lettere Morse distinte (A, D, F, G, V, X) e aggiunge una trasposizione colonnare con chiave.'],
              ['Cifrario Nichilista', 'Russia del XIX secolo', 'Converte sia il testo in chiaro che una parola chiave ripetuta in coppie di Polibio, poi somma i numeri a due cifre.'],
              ['Tap Code', 'Segnalazione storica / prigionieri di guerra', 'Sostituisce I/J o C/K e batte il conteggio delle righe, fa una pausa e batte il conteggio delle colonne attraverso muri o tubi.'],
            ],
          },
        },
        {
          heading: 'Frazionamento: Perché Dividere le Coordinate è Importante',
          paragraphs: [
            'Il più grande balzo nella famiglia Polibio fu il frazionamento, introdotto dal Cifrario Bifido di Delastelle. Quando trasformi un blocco di 5 lettere in 5 cifre di riga e 5 cifre di colonna, quindi leggi le coppie orizzontalmente invece che verticalmente, ogni lettera di testo cifrato risultante fonde una coordinata di due diverse lettere di testo in chiaro. Questo singolo passo rompe l’impronta digitale uno-a-uno sfruttata dall’analisi delle frequenze di base, trasformando una semplice griglia in un cifrario classico genuinamente impegnativo.',
          ],
        },
        {
          heading: 'Criptoanalisi e Uso Moderno negli Enigmi',
          paragraphs: [
            'Anche con frazionamento o trasposizione aggiunta, i cifrari della famiglia Polibio sono sistemi storici piuttosto che cifratura moderna sicura. L’ADFGVX fu famosamente decifrato dal crittoanalista francese Georges Painvin durante la Prima Guerra Mondiale, e i computer moderni rompono rapidamente i cifrari Bifido e Nichilista con algoritmi di hill-climbing e simulated annealing.',
            'Oggi, il quadrato di Polibio rimane un favorito negli enigmi di geocaching, escape room, attività scout e corsi introduttivi di crittografia perché non richiede altro che matita, carta e una griglia 5×5.',
          ],
          bullets: [
            'Noti coppie di cifre strettamente tra 1 e 5? Sospetta un quadrato di Polibio standard o un Tap code.',
            'Noti solo le lettere A, D, F, G, X (o V)? Sospetta un cifrario ADFGX/ADFGVX.',
            'Noti flussi pari di numeri a due cifre che vanno da 22 a 110? Sospetta un Cifrario Nichilista.',
            'Usa il nostro strumento interattivo di Cifrario Bifido per testare parole chiave, periodi e quadrati di 25 caratteri in diretta nel tuo browser.',
          ],
        },
      ],
    },
  },
};
