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
        'A cipher is a method for transforming information so that its meaning is hidden from anyone who does not know the method or the key. This guide explains the major families of classical ciphers and how they work.',
      ctaText: 'Want to try encoding or decoding text yourself?',
      ctaLinkLabel: 'Open the Cipher Pipeline →',
      sections: [
        {
          heading: 'What Is a Cipher?',
          paragraphs: [
            'A cipher takes readable plaintext and converts it into obscured ciphertext using a fixed algorithm and often a secret key. To recover the original message, the recipient applies the reverse process, known as decryption.',
          ],
          table: {
            headers: ['Family', 'What It Does', 'Examples'],
            rows: [
              ['Substitution', 'Replaces each letter or symbol with another while keeping letter order.', 'Caesar, Affine, ROT13, Vigenère, Bacon, A1Z26'],
              ['Transposition', 'Keeps the same letters but rearranges their positions.', 'Rail fence, route cipher, columnar transposition'],
            ],
          },
        },
        {
          heading: 'Caesar Cipher & ROT13',
          paragraphs: [
            'The Caesar cipher shifts each letter by a fixed number of positions down the alphabet. ROT13 is a special case with a shift of 13 — because the Latin alphabet has 26 letters, applying ROT13 twice returns the original text.',
          ],
          callout: { title: 'Example (Shift of 3)', body: 'HELLO → KHOOR (each letter moves 3 positions forward).' },
        },
        {
          heading: 'Affine, Vigenère & Bacon Ciphers',
          paragraphs: [
            'The Affine cipher maps each letter x via E(x) = (a·x + b) mod 26, where a must be coprime with 26. The Vigenère cipher uses a repeating keyword to apply multiple Caesar shifts, resisting simple frequency analysis.',
            'Bacon’s cipher (1605) encodes each letter as a 5-bit sequence of two symbols (A/B or 0/1), allowing secret messages to be hidden inside normal text.',
          ],
        },
        {
          heading: 'Rotor Machines: The Enigma',
          paragraphs: [
            'The Enigma machine combined a plugboard, rotating wired wheels (rotors), and a reflector so that the same letter encrypted differently on every keypress. Allied cryptanalysts at Bletchley Park broke Enigma during World War II.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Guía de Cifrados — Tipos, Historia y Funcionamiento | rot-13.com',
      metaDescription:
        'Guía informativa sobre cifrados clásicos: César, Afín, Vigenère, Enigma, ROT13, Bacon y transposición.',
      metaKeywords: 'cifrados, tipos de cifrados, cifrado césar, cifrado afín, vigenere, máquina enigma, rot13, cifrado bacon',
      h1: 'Guía de Cifrados',
      subtitle: 'Tipos, historia y funcionamiento de los cifrados clásicos',
      intro:
        'Un cifrado es un método para transformar información de modo que su significado quede oculto a quien no conozca el método o la clave. Esta guía explica las principales familias de cifrados clásicos.',
      ctaText: '¿Quieres probar a cifrar o descifrar texto tú mismo?',
      ctaLinkLabel: 'Abrir el Pipeline de Cifrado →',
      sections: [
        {
          heading: '¿Qué es un cifrado?',
          paragraphs: [
            'Un cifrado toma texto plano legible y lo convierte en texto cifrado mediante un algoritmo y, a menudo, una clave secreta. El proceso inverso se denomina descifrado.',
          ],
          table: {
            headers: ['Familia', 'Qué hace', 'Ejemplos'],
            rows: [
              ['Sustitución', 'Reemplaza cada letra o símbolo manteniendo el orden original.', 'César, Afín, ROT13, Vigenère, Bacon, A1Z26'],
              ['Transposición', 'Conserva las letras pero reorganiza sus posiciones.', 'Rail fence, cifrado de ruta, transposición por columnas'],
            ],
          },
        },
        {
          heading: 'Cifrado César y ROT13',
          paragraphs: [
            'El cifrado César desplaza cada letra un número fijo de posiciones. ROT13 es el caso especial con desplazamiento 13: al tener 26 letras, aplicarlo dos veces devuelve el texto original.',
          ],
          callout: { title: 'Ejemplo (Desplazamiento 3)', body: 'HELLO → KHOOR (cada letra avanza 3 posiciones).' },
        },
        {
          heading: 'Cifrados Afín, Vigenère y Bacon',
          paragraphs: [
            'El cifrado Afín usa la fórmula E(x) = (a·x + b) mod 26, donde a debe ser coprimo con 26. Vigenère utiliza una palabra clave repetida para aplicar múltiples desplazamientos César.',
            'El cifrado de Bacon (1605) codifica cada letra en secuencias de 5 bits usando dos símbolos (A/B o 0/1) para ocultar mensajes.',
          ],
        },
        {
          heading: 'Máquinas de rotores: Enigma',
          paragraphs: [
            'La máquina Enigma combinaba un clavijero, rotores giratorios y un reflector para cambiar la sustitución en cada pulsación.',
          ],
        },
      ],
    },
    ja: {
      metaTitle: '暗号ガイド — 古典暗号の種類・歴史・仕組み | rot-13.com',
      metaDescription: 'シーザー暗号、アフィン暗号、ヴィジュネル暗号、エニグマ、ROT13、ベーコン暗号、転置式暗号の解説ガイド。',
      metaKeywords: '暗号, 暗号の種類, シーザー暗号, アフィン暗号, エニグマ, rot13, ベーコン暗号',
      h1: '暗号ガイド',
      subtitle: '古典暗号の種類、歴史、そして仕組み',
      intro:
        '暗号とは、方法や鍵を知らない人から意味を隠すために情報を変換する手法です。このページでは主要な古典暗号の系統と仕組みを解説します。',
      ctaText: '実際に暗号化・復号を試してみませんか？',
      ctaLinkLabel: '暗号パイプラインを開く →',
      sections: [
        {
          heading: '暗号とは何か？',
          paragraphs: [
            '暗号は読み取り可能な平文を、アルゴリズムと（多くの場合）秘密鍵を用いて暗号文に変換します。元の文に戻す操作を復号と呼びます。',
          ],
          table: {
            headers: ['系統', '仕組み', '代表例'],
            rows: [
              ['換字式暗号', '文字の位置は変えず、別の文字や記号に置き換える。', 'シーザー、アフィン、ROT13、ヴィジュネル、ベーコン'],
              ['転置式暗号', '文字自体は変えず、並び順を規則に従って入れ替える。', 'レールフェンス暗号、経路暗号、列転置'],
            ],
          },
        },
        {
          heading: 'シーザー暗号と ROT13',
          paragraphs: [
            'シーザー暗号は各文字を一定数シフトします。ROT13はシフト数13の特別な例で、2回適用すると元のテキストに戻ります。',
          ],
          callout: { title: '例（3文字シフト）', body: 'HELLO → KHOOR（各文字を3つ後ろへ移動）' },
        },
        {
          heading: 'アフィン暗号・ヴィジュネル暗号・ベーコン暗号',
          paragraphs: [
            'アフィン暗号は E(x) = (a·x + b) mod 26 を用います。ヴィジュネル暗号はキーワードを使って複数のシフトを組み合わせます。',
            'ベーコン暗号（1605年）は2種類の記号（A/B または 0/1）の5ビット符号で文字を表現し、メッセージを隠します。',
          ],
        },
        {
          heading: 'ローター暗号機：エニグマ',
          paragraphs: [
            'エニグマはプラグボード、回転するローター、リフレクターを組み合わせ、打鍵ごとに異なる換字を行うことで高い複雑性を実現しました。',
          ],
        },
      ],
    },
    zh: {
      metaTitle: '密码指南 — 古典密码的类型、历史与原理 | rot-13.com',
      metaDescription: '全面介绍凯撒密码、仿射密码、维吉尼亚密码、恩尼格玛密码机、ROT13、培根密码与栅栏密码的科普指南。',
      metaKeywords: '密码指南, 密码类型, 凯撒密码, 仿射密码, 维吉尼亚密码, 恩尼格玛密码机, rot13, 培根密码',
      h1: '密码指南',
      subtitle: '古典密码的类型、历史与工作原理',
      intro:
        '密码是一种对信息进行变换的方法，使不知道方法或密钥的人无法理解其含义。本指南介绍主要古典密码家族及其原理。',
      ctaText: '想亲自体验加密与解密吗？',
      ctaLinkLabel: '打开密码管道 →',
      sections: [
        {
          heading: '什么是密码？',
          paragraphs: [
            '密码使用固定算法和密钥将可读的明文转换为密文；接收方通过逆向过程（解密）恢复原文。',
          ],
          table: {
            headers: ['家族', '原理', '代表密码'],
            rows: [
              ['替换密码', '保持字符顺序不变，将每个字母替换为其他字母或符号。', '凯撒、仿射、ROT13、维吉尼亚、培根、A1Z26'],
              ['换位密码', '保留原有字母，但按特定规则重新排列其位置。', '栅栏密码、路径密码、列换位密码'],
            ],
          },
        },
        {
          heading: '凯撒密码与 ROT13',
          paragraphs: [
            '凯撒密码将每个字母在字母表中固定移动若干位。ROT13 是偏移量为 13 的特例，由于拉丁字母表有 26 个字母，应用两次 ROT13 即可还原原文。',
          ],
          callout: { title: '示例（偏移 3 位）', body: 'HELLO → KHOOR（每个字母向后移动 3 位）' },
        },
        {
          heading: '仿射、维吉尼亚与培根密码',
          paragraphs: [
            '仿射密码使用 E(x) = (a·x + b) mod 26；维吉尼亚密码借助重复关键词实现多表替换。培根密码（1605年）将每个字母编码为 5 位二进制符号（A/B 或 0/1）。',
          ],
        },
        {
          heading: '转子密码机：恩尼格玛',
          paragraphs: [
            '恩尼格玛密码机结合接线板、旋转转子与反射器，使每次按键都产生不同的替换映射，在二战期间被盟军密码学家破译。',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Guide des Chiffres — Types, Histoire & Fonctionnement | rot-13.com',
      metaDescription: 'Guide complet sur les chiffres classiques : César, Affine, Vigenère, Enigma, ROT13, Bacon et transposition.',
      metaKeywords: 'chiffres, types de chiffres, chiffre de césar, chiffre affine, vigenère, machine enigma, rot13, chiffre de bacon',
      h1: 'Guide des Chiffres',
      subtitle: 'Types, histoire et fonctionnement des chiffres classiques',
      intro:
        'Un chiffre est une méthode transformant une information afin d’en masquer le sens à quiconque ne possède pas la méthode ou la clé.',
      ctaText: 'Envie de chiffrer ou déchiffrer du texte vous-même ?',
      ctaLinkLabel: 'Ouvrir le Pipeline →',
      sections: [
        {
          heading: 'Qu’est-ce qu’un chiffre ?',
          paragraphs: [
            'Un chiffre convertit un texte clair en texte chiffré via un algorithme et une clé. Le déchiffrement effectue l’opération inverse.',
          ],
          table: {
            headers: ['Famille', 'Principe', 'Exemples'],
            rows: [
              ['Substitution', 'Remplace chaque lettre ou symbole en conservant l’ordre.', 'César, Affine, ROT13, Vigenère, Bacon'],
              ['Transposition', 'Conserve les lettres mais réorganise leurs positions.', 'Rail fence, chiffre par colonnes'],
            ],
          },
        },
        {
          heading: 'Chiffre de César & ROT13',
          paragraphs: [
            'Le chiffre de César décale chaque lettre d’un pas fixe. ROT13 correspond à un décalage de 13 : appliqué deux fois, il restitue le message original.',
          ],
          callout: { title: 'Exemple (Décalage de 3)', body: 'HELLO → KHOOR (chaque lettre avance de 3 rangs).' },
        },
        {
          heading: 'Chiffres Affine, Vigenère & Bacon',
          paragraphs: [
            'Le chiffre Affine applique E(x) = (a·x + b) mod 26. Vigenère utilise un mot-clé répété. Le chiffre de Bacon (1605) encode chaque lettre sur 5 bits (A/B ou 0/1).',
          ],
        },
        {
          heading: 'Machines à rotors : Enigma',
          paragraphs: [
            'Enigma combinait tableau de connexions, rotors mobiles et réflecteur pour modifier le chiffrement à chaque frappe.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Chiffren-Leitfaden — Arten, Geschichte & Funktionsweise | rot-13.com',
      metaDescription: 'Umfassender Leitfaden zu klassischen Chiffren: Caesar, Affine, Vigenère, Enigma, ROT13, Bacon und Transposition.',
      metaKeywords: 'chiffren, arten von chiffren, caesar chiffre, affine chiffre, vigenere, enigma, rot13, bacon chiffre',
      h1: 'Chiffren-Leitfaden',
      subtitle: 'Arten, Geschichte und Funktionsweise klassischer Chiffren',
      intro:
        'Eine Chiffre ist ein Verfahren zur Umwandlung von Informationen, sodass deren Bedeutung ohne Kenntnis des Schlüssels verborgen bleibt.',
      ctaText: 'Möchten Sie Texte selbst kodieren oder dekodieren?',
      ctaLinkLabel: 'Chiffrier-Pipeline öffnen →',
      sections: [
        {
          heading: 'Was ist eine Chiffre?',
          paragraphs: [
            'Eine Chiffre wandelt lesbaren Klartext mithilfe eines Algorithmus und meist eines Schlüssels in Geheimtext um.',
          ],
          table: {
            headers: ['Familie', 'Wirkungsweise', 'Beispiele'],
            rows: [
              ['Substitution', 'Ersetzt jedes Zeichen bei gleicher Reihenfolge.', 'Caesar, Affine, ROT13, Vigenère, Bacon'],
              ['Transposition', 'Behält die Zeichen bei, ändert aber ihre Position.', 'Gartenzaun-Chiffre, Spaltentransposition'],
            ],
          },
        },
        {
          heading: 'Caesar-Chiffre & ROT13',
          paragraphs: [
            'Die Caesar-Chiffre verschiebt jeden Buchstaben um eine feste Anzahl Stellen. ROT13 nutzt eine Verschiebung von 13 und ist selbstinvers.',
          ],
          callout: { title: 'Beispiel (Verschiebung 3)', body: 'HELLO → KHOOR (jeder Buchstabe rückt 3 Stellen vor).' },
        },
        {
          heading: 'Affine, Vigenère & Bacon',
          paragraphs: [
            'Die Affine Chiffre nutzt E(x) = (a·x + b) mod 26. Vigenère verwendet ein Schlüsselwort. Die Bacon-Chiffre (1605) kodiert Buchstaben als 5-Bit-Symbole (A/B oder 0/1).',
          ],
        },
        {
          heading: 'Rotormaschinen: Enigma',
          paragraphs: [
            'Die Enigma kombinierte Steckerbrett, rotierende Walzen und Umkehrwalze, sodass jeder Tastendruck anders verschlüsselt wurde.',
          ],
        },
      ],
    },
    pt: {
      metaTitle: 'Guia de Cifras — Tipos, História e Funcionamento | rot-13.com',
      metaDescription: 'Guia informativo sobre cifras clássicas: César, Afim, Vigenère, Enigma, ROT13, Bacon e transposição.',
      metaKeywords: 'cifras, tipos de cifras, cifra de césar, cifra afim, vigenere, máquina enigma, rot13, cifra de bacon',
      h1: 'Guia de Cifras',
      subtitle: 'Tipos, história e funcionamento das cifras clássicas',
      intro:
        'Uma cifra é um método para transformar informações de forma que seu significado fique oculto para quem não conhece o método ou a chave.',
      ctaText: 'Quer testar codificar ou decodificar texto agora?',
      ctaLinkLabel: 'Abrir o Pipeline →',
      sections: [
        {
          heading: 'O que é uma cifra?',
          paragraphs: [
            'Uma cifra converte texto plano legível em texto cifrado usando um algoritmo e, muitas vezes, uma chave secreta.',
          ],
          table: {
            headers: ['Família', 'O que faz', 'Exemplos'],
            rows: [
              ['Substituição', 'Troca cada letra ou símbolo mantendo a ordem.', 'César, Afim, ROT13, Vigenère, Bacon'],
              ['Transposição', 'Mantém as letras, mas reorganiza suas posições.', 'Rail fence, transposição colunar'],
            ],
          },
        },
        {
          heading: 'Cifra de César e ROT13',
          paragraphs: [
            'A Cifra de César desloca cada letra por um número fixo de posições. ROT13 usa deslocamento 13 e é seu próprio inverso.',
          ],
          callout: { title: 'Exemplo (Deslocamento 3)', body: 'HELLO → KHOOR (cada letra avança 3 posições).' },
        },
        {
          heading: 'Cifras Afim, Vigenère e Bacon',
          paragraphs: [
            'A Cifra Afim usa E(x) = (a·x + b) mod 26. Vigenère usa uma palavra-chave repetida. A Cifra de Bacon (1605) codifica letras em 5 bits (A/B ou 0/1).',
          ],
        },
        {
          heading: 'Máquinas de rotores: Enigma',
          paragraphs: [
            'A Enigma combinava painel de conexões, rotores giratórios e refletor para variar a substituição a cada tecla.',
          ],
        },
      ],
    },
    ko: {
      metaTitle: '암호 가이드 — 고전 암호의 종류, 역사 및 원리 | rot-13.com',
      metaDescription: '카이사르, 아핀, 비제네르, 에니그마, ROT13, 베이컨, 전치 암호에 대한 종합 안내서.',
      metaKeywords: '암호, 암호 종류, 카이사르 암호, 아핀 암호, 에니그마, rot13, 베이컨 암호',
      h1: '암호 가이드',
      subtitle: '고전 암호의 종류, 역사 및 작동 원리',
      intro:
        '암호는 방법이나 키를 알지 못하는 사람에게 정보의 의미를 숨기기 위해 데이터를 변환하는 기법입니다.',
      ctaText: '직접 텍스트를 암호화하거나 복호화해 보고 싶으신가요?',
      ctaLinkLabel: '암호 파이프라인 열기 →',
      sections: [
        {
          heading: '암호란 무엇인가?',
          paragraphs: [
            '암호는 읽을 수 있는 평문을 알고리즘과 비밀 키를 사용해 암호문으로 변환합니다. 원래대로 되돌리는 과정을 복호화라고 합니다.',
          ],
          table: {
            headers: ['계열', '작동 방식', '예시'],
            rows: [
              ['치환 암호', '글자 순서는 유지하고 각 글자를 다른 글자나 기호로 바꿈.', '카이사르, 아핀, ROT13, 비제네르, 베이컨'],
              ['전치 암호', '글자는 그대로 두고 위치만 규칙에 따라 재배열함.', '레일 펜스, 열 전치 암호'],
            ],
          },
        },
        {
          heading: '카이사르 암호와 ROT13',
          paragraphs: [
            '카이사르 암호는 각 글자를 일정 간격 이동시킵니다. ROT13은 13칸 이동하는 특수한 경우로, 두 번 적용하면 원문이 됩니다.',
          ],
          callout: { title: '예시 (3칸 이동)', body: 'HELLO → KHOOR (각 글자가 3칸씩 이동)' },
        },
        {
          heading: '아핀, 비제네르 & 베이컨 암호',
          paragraphs: [
            '아핀 암호는 E(x) = (a·x + b) mod 26 공식을 사용합니다. 베이컨 암호(1605)는 각 글자를 5비트 기호(A/B 또는 0/1)로 변환합니다.',
          ],
        },
        {
          heading: '로터 기계: 에니그마',
          paragraphs: [
            '에니그마는 플러그보드, 회전 로터, 반사판을 결합하여 키를 누를 때마다 다른 치환이 일어나도록 설계되었습니다.',
          ],
        },
      ],
    },
    it: {
      metaTitle: 'Guida ai Cifrari — Tipi, Storia e Funzionamento | rot-13.com',
      metaDescription: 'Guida informativa ai cifrari classici: Cesare, Affine, Vigenère, Enigma, ROT13, Bacone e trasposizione.',
      metaKeywords: 'cifrari, tipi di cifrari, cifrario di cesare, cifrario affine, vigenere, macchina enigma, rot13, cifrario di bacone',
      h1: 'Guida ai Cifrari',
      subtitle: 'Tipi, storia e funzionamento dei cifrari classici',
      intro:
        'Un cifrario è un metodo per trasformare le informazioni in modo da nasconderne il significato a chi non conosce il metodo o la chiave.',
      ctaText: 'Vuoi provare a codificare o decodificare del testo?',
      ctaLinkLabel: 'Apri la Pipeline →',
      sections: [
        {
          heading: 'Cos’è un cifrario?',
          paragraphs: [
            'Un cifrario trasforma il testo in chiaro in testo cifrato tramite un algoritmo e spesso una chiave segreta.',
          ],
          table: {
            headers: ['Famiglia', 'Cosa fa', 'Esempi'],
            rows: [
              ['Sostituzione', 'Sostituisce ogni lettera mantenendo l’ordine.', 'Cesare, Affine, ROT13, Vigenère, Bacone'],
              ['Trasposizione', 'Mantiene le lettere ma ne riordina le posizioni.', 'Rail fence, trasposizione colonnare'],
            ],
          },
        },
        {
          heading: 'Cifrario di Cesare e ROT13',
          paragraphs: [
            'Il cifrario di Cesare sposta ogni lettera di un numero fisso di posizioni. ROT13 usa uno scorrimento di 13 ed è l’inverso di sé stesso.',
          ],
          callout: { title: 'Esempio (Scorrimento 3)', body: 'HELLO → KHOOR (ogni lettera avanza di 3 posizioni).' },
        },
        {
          heading: 'Cifrari Affine, Vigenère e Bacone',
          paragraphs: [
            'Il cifrario Affine usa E(x) = (a·x + b) mod 26. Vigenère usa una parola chiave ripetuta. Il cifrario di Bacone (1605) codifica le lettere in 5 bit (A/B o 0/1).',
          ],
        },
        {
          heading: 'Macchine a rotori: Enigma',
          paragraphs: [
            'Enigma combinava pannello a prese, rotori mobili e riflettore per cambiare sostituzione a ogni pressione.',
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
      intro: 'Cryptography is the practice and study of techniques for securing information in the presence of adversaries: confidentiality, integrity, authentication, and non-repudiation.',
      ctaText: 'Explore classical and stream ciphers in our interactive tool:',
      ctaLinkLabel: 'Open the Cipher Pipeline →',
      sections: [
        {
          heading: 'Goals of Cryptography',
          paragraphs: ['Modern cryptography protects data at rest and in transit through four core properties:'],
          table: {
            headers: ['Goal', 'Meaning'],
            rows: [
              ['Confidentiality', 'Only authorized parties can read the information.'],
              ['Integrity', 'Any unauthorized modification is detectable.'],
              ['Authentication', 'The identity of the sender or origin is verified.'],
              ['Non-repudiation', 'The sender cannot later deny having sent the message.'],
            ],
          },
        },
        {
          heading: 'Symmetric vs Asymmetric Cryptography',
          paragraphs: [
            'Symmetric cryptography uses one shared secret key for both encryption and decryption (fast, ideal for bulk data). Asymmetric cryptography uses a public/private key pair to solve key exchange and digital signatures.',
          ],
        },
        {
          heading: 'Block Ciphers, Stream Ciphers & RC4',
          paragraphs: [
            'Block ciphers (like AES) encrypt fixed-size blocks of bits. Stream ciphers (like RC4 or ChaCha20) generate a pseudorandom keystream XORed byte-by-byte with plaintext. Note that RC4 is now deprecated due to keystream biases.',
          ],
        },
        {
          heading: 'Hash Functions & HMAC',
          paragraphs: [
            'Cryptographic hash functions (like SHA-256) map arbitrary data to a fixed-size digest in a one-way manner. HMAC combines a hash function with a secret key to verify both integrity and authenticity.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Guía de Criptografía — Criptografía Moderna, Flujo, Bloques y Hash | rot-13.com',
      metaDescription: 'Guía sobre criptografía moderna: cifrados de bloque, RC4, funciones hash, HMAC y cifrado simétrico y asimétrico.',
      metaKeywords: 'criptografía, criptografía moderna, cifrado de flujo, rc4, hash, hmac, cifrado simétrico',
      h1: 'Guía de Criptografía',
      subtitle: 'La criptografía moderna y sus bloques fundamentales',
      intro: 'La criptografía es el estudio de técnicas para proteger la información frente a adversarios garantizando confidencialidad, integridad y autenticidad.',
      ctaText: 'Explora cifrados clásicos y de flujo en nuestra herramienta:',
      ctaLinkLabel: 'Abrir el Pipeline de Cifrado →',
      sections: [
        {
          heading: 'Objetivos de la criptografía',
          paragraphs: ['La criptografía moderna se apoya en cuatro pilares:'],
          table: {
            headers: ['Objetivo', 'Significado'],
            rows: [
              ['Confidencialidad', 'Solo partes autorizadas pueden leer la información.'],
              ['Integridad', 'Cualquier alteración no autorizada es detectable.'],
              ['Autenticación', 'Se confirma la identidad del remitente.'],
              ['No repudio', 'El remitente no puede negar haber enviado el mensaje.'],
            ],
          },
        },
        {
          heading: 'Criptografía simétrica vs asimétrica',
          paragraphs: [
            'La simétrica usa la misma clave secreta para cifrar y descifrar. La asimétrica usa un par de claves pública y privada.',
          ],
        },
        {
          heading: 'Cifrados de bloque, flujo y RC4',
          paragraphs: [
            'Los cifrados de bloque procesan bloques fijos (p. ej. AES); los de flujo como RC4 combinan el texto con un flujo pseudoaleatorio mediante XOR.',
          ],
        },
        {
          heading: 'Funciones hash y HMAC',
          paragraphs: [
            'Una función hash (como SHA-256) genera un resumen unidireccional. HMAC añade una clave secreta para autenticar mensajes.',
          ],
        },
      ],
    },
    ja: {
      metaTitle: '暗号技術ガイド — 現代暗号・ブロック暗号・ハッシュ・HMAC | rot-13.com',
      metaDescription: '現代暗号の解説ガイド：ブロック暗号、RC4ストリーム暗号、ハッシュ関数、HMAC、共通鍵と公開鍵暗号。',
      metaKeywords: '暗号技術, 現代暗号, ブロック暗号, rc4, ハッシュ関数, hmac, 共通鍵暗号, 公開鍵暗号',
      h1: '暗号技術ガイド',
      subtitle: '現代暗号とその構成要素',
      intro: '暗号技術（クリプトグラフィ）は、機密性・完全性・認証・否認防止を実現し、攻撃者から情報を守るための技術体系です。',
      ctaText: 'インタラクティブな暗号パイプラインで体験してみましょう：',
      ctaLinkLabel: '暗号パイプラインを開く →',
      sections: [
        {
          heading: '暗号技術の目的',
          paragraphs: ['現代暗号は次の4つの基本目標を満たすように設計されます：'],
          table: {
            headers: ['目標', '意味'],
            rows: [
              ['機密性', '権限のある当事者のみが情報を読めること。'],
              ['完全性', '不正な改ざんが検知できること。'],
              ['認証', '送信者や発信元の身元を確認できること。'],
              ['否認防止', '送信者が後から送信事実を否定できないこと。'],
            ],
          },
        },
        {
          heading: '共通鍵暗号と公開鍵暗号',
          paragraphs: ['共通鍵暗号は暗号化と復号に同じ秘密鍵を使い高速です。公開鍵暗号は公開鍵と秘密鍵のペアを使い、鍵配送やデジタル署名に用いられます。'],
        },
        {
          heading: 'ブロック暗号・ストリーム暗号と RC4',
          paragraphs: ['ブロック暗号（AESなど）は固定長ブロック単位で処理し、ストリーム暗号（RC4など）は擬似乱数鍵ストリームとXOR演算します。'],
        },
        {
          heading: 'ハッシュ関数と HMAC',
          paragraphs: ['暗号学的ハッシュ関数（SHA-256など）は任意長データから固定長の要約を生成します。HMACは秘密鍵を組み合わせてメッセージ認証を行います。'],
        },
      ],
    },
    zh: {
      metaTitle: '密码学指南 — 现代密码学、分组密码、流密码、哈希与 HMAC | rot-13.com',
      metaDescription: '现代密码学科普指南：分组密码、RC4 流密码、哈希函数、HMAC、对称与非对称加密。',
      metaKeywords: '密码学, 现代密码学, 分组密码, rc4, 哈希函数, hmac, 对称加密, 非对称加密',
      h1: '密码学指南',
      subtitle: '现代密码学及其核心组件',
      intro: '密码学研究如何在存在对手的环境中保护信息，实现机密性、完整性、认证与不可否认性。',
      ctaText: '在交互式工具中体验古典与流密码：',
      ctaLinkLabel: '打开密码管道 →',
      sections: [
        {
          heading: '密码学的核心目标',
          paragraphs: ['现代密码学主要解决以下四个安全目标：'],
          table: {
            headers: ['目标', '含义'],
            rows: [
              ['机密性', '只有授权方才能读取信息。'],
              ['完整性', '任何未经授权的篡改都可被检测到。'],
              ['认证', '确认发送方或信息来源的身份。'],
              ['不可否认性', '发送方事后无法否认发送过该消息。'],
            ],
          },
        },
        {
          heading: '对称密码与非对称密码',
          paragraphs: ['对称密码使用相同的密钥进行加解密，速度快；非对称密码使用公钥与私钥对，解决密钥分发与数字签名问题。'],
        },
        {
          heading: '分组密码、流密码与 RC4',
          paragraphs: ['分组密码（如 AES）按固定长度数据块加密；流密码（如 RC4）逐字节将明文与伪随机密钥流异或。'],
        },
        {
          heading: '哈希函数与 HMAC',
          paragraphs: ['密码学哈希函数（如 SHA-256）将任意数据单向映射为定长摘要；HMAC 结合密钥与哈希验证消息完整性与真实性。'],
        },
      ],
    },
    fr: {
      metaTitle: 'Guide de Cryptographie — Cryptographie Moderne, RC4, Hash & HMAC | rot-13.com',
      metaDescription: 'Guide de la cryptographie moderne : chiffres par blocs, RC4, fonctions de hachage, HMAC, symétrique et asymétrique.',
      metaKeywords: 'cryptographie, cryptographie moderne, rc4, fonction de hachage, hmac, chiffrement symétrique',
      h1: 'Guide de Cryptographie',
      subtitle: 'La cryptographie moderne et ses briques de base',
      intro: 'La cryptographie regroupe les techniques permettant de sécuriser l’information face à des adversaires.',
      ctaText: 'Testez les chiffres classiques et par flot dans notre outil :',
      ctaLinkLabel: 'Ouvrir le Pipeline →',
      sections: [
        {
          heading: 'Objectifs de la cryptographie',
          paragraphs: ['La cryptographie moderne repose sur quatre propriétés clés :'],
          table: {
            headers: ['Objectif', 'Signification'],
            rows: [
              ['Confidentialité', 'Seules les parties autorisées peuvent lire les données.'],
              ['Intégrité', 'Toute modification non autorisée est détectable.'],
              ['Authentification', 'L’identité de l’expéditeur est vérifiée.'],
              ['Non-répudiation', 'L’expéditeur ne peut nier l’envoi du message.'],
            ],
          },
        },
        {
          heading: 'Symétrique vs Asymétrique',
          paragraphs: ['Le chiffrement symétrique utilise une clé secrète partagée ; l’asymétrique utilise une paire clé publique / clé privée.'],
        },
        {
          heading: 'Chiffres par blocs, par flot & RC4',
          paragraphs: ['Les chiffres par blocs (AES) traitent des blocs fixes ; les chiffres par flot (RC4) appliquent un XOR octet par octet.'],
        },
        {
          heading: 'Fonctions de hachage & HMAC',
          paragraphs: ['Une fonction de hachage (SHA-256) produit une empreinte à sens unique. HMAC ajoute une clé secrète pour authentifier les messages.'],
        },
      ],
    },
    de: {
      metaTitle: 'Kryptographie-Leitfaden — Moderne Kryptographie, RC4, Hash & HMAC | rot-13.com',
      metaDescription: 'Leitfaden zur modernen Kryptographie: Blockchiffren, RC4-Stromchiffre, Hashfunktionen, HMAC, symmetrische und asymmetrische Verfahren.',
      metaKeywords: 'kryptographie, moderne kryptographie, blockchiffre, rc4, hashfunktion, hmac',
      h1: 'Kryptographie-Leitfaden',
      subtitle: 'Moderne Kryptographie und ihre Bausteine',
      intro: 'Kryptographie befasst sich mit Verfahren zum Schutz von Informationen vor unbefugtem Zugriff und Manipulation.',
      ctaText: 'Probieren Sie klassische und Stromchiffren direkt aus:',
      ctaLinkLabel: 'Pipeline öffnen →',
      sections: [
        {
          heading: 'Ziele der Kryptographie',
          paragraphs: ['Moderne Kryptographie verfolgt vier Kernziele:'],
          table: {
            headers: ['Ziel', 'Bedeutung'],
            rows: [
              ['Vertraulichkeit', 'Nur autorisierte Parteien können die Daten lesen.'],
              ['Integrität', 'Unbefugte Änderungen werden erkannt.'],
              ['Authentizität', 'Die Identität des Absenders wird bestätigt.'],
              ['Nichtabstreitbarkeit', 'Der Absender kann den Versand nicht abstreiten.'],
            ],
          },
        },
        {
          heading: 'Symmetrische vs. asymmetrische Kryptographie',
          paragraphs: ['Symmetrische Verfahren nutzen denselben geheimen Schlüssel; asymmetrische Verfahren arbeiten mit einem öffentlichen und privaten Schlüsselpaar.'],
        },
        {
          heading: 'Blockchiffren, Stromchiffren & RC4',
          paragraphs: ['Blockchiffren (z. B. AES) verarbeiten feste Blöcke; Stromchiffren wie RC4 verknüpfen Bytes per XOR mit einem Schlüsselstrom.'],
        },
        {
          heading: 'Hashfunktionen & HMAC',
          paragraphs: ['Kryptographische Hashfunktionen (z. B. SHA-256) erzeugen eine Einweg-Prüfsumme. HMAC kombiniert Hashes mit einem geheimen Schlüssel.'],
        },
      ],
    },
    pt: {
      metaTitle: 'Guia de Criptografia — Criptografia Moderna, RC4, Hash e HMAC | rot-13.com',
      metaDescription: 'Guia sobre criptografia moderna: cifras de bloco, RC4, funções hash, HMAC e criptografia simétrica e assimétrica.',
      metaKeywords: 'criptografia, criptografia moderna, cifra de bloco, rc4, hash, hmac',
      h1: 'Guia de Criptografia',
      subtitle: 'Criptografia moderna e seus blocos fundamentais',
      intro: 'A criptografia é o estudo de técnicas para proteger informações contra adversários.',
      ctaText: 'Explore cifras clássicas e de fluxo na nossa ferramenta:',
      ctaLinkLabel: 'Abrir o Pipeline →',
      sections: [
        {
          heading: 'Objetivos da criptografia',
          paragraphs: ['A criptografia moderna garante quatro propriedades essenciais:'],
          table: {
            headers: ['Objetivo', 'Significado'],
            rows: [
              ['Confidencialidade', 'Apenas partes autorizadas podem ler os dados.'],
              ['Integridade', 'Qualquer alteração não autorizada é detectável.'],
              ['Autenticação', 'A identidade do remetente é confirmada.'],
              ['Não repúdio', 'O remetente não pode negar ter enviado a mensagem.'],
            ],
          },
        },
        {
          heading: 'Criptografia simétrica vs assimétrica',
          paragraphs: ['A simétrica usa uma única chave secreta compartilhada; a assimétrica usa um par de chaves pública e privada.'],
        },
        {
          heading: 'Cifras de bloco, fluxo e RC4',
          paragraphs: ['Cifras de bloco (AES) processam blocos fixos; cifras de fluxo (RC4) combinam bytes via XOR com um fluxo pseudoaleatório.'],
        },
        {
          heading: 'Funções hash e HMAC',
          paragraphs: ['Funções hash (SHA-256) criam resumos unidirecionais. HMAC combina hash com chave secreta para autenticação.'],
        },
      ],
    },
    ko: {
      metaTitle: '암호학 가이드 — 현대 암호학, 블록 암호, 해시 & HMAC | rot-13.com',
      metaDescription: '현대 암호학 안내서: 블록 암호, RC4 스트림 암호, 해시 함수, HMAC, 대칭 및 비대칭 암호화.',
      metaKeywords: '암호학, 현대 암호학, 블록 암호, rc4, 해시 함수, hmac, 대칭 암호화',
      h1: '암호학 가이드',
      subtitle: '현대 암호학과 핵심 구성 요소',
      intro: '암호학은 공격자가 존재하는 환경에서 기밀성, 무결성, 인증, 부인 방지를 통해 정보를 안전하게 보호하는 학문입니다.',
      ctaText: '인터랙티브 도구에서 고전 및 스트림 암호를 체험해 보세요:',
      ctaLinkLabel: '암호 파이프라인 열기 →',
      sections: [
        {
          heading: '암호학의 목표',
          paragraphs: ['현대 암호학은 네 가지 핵심 보안 목표를 다룹니다:'],
          table: {
            headers: ['목표', '의미'],
            rows: [
              ['기밀성', '인가된 당사자만 정보를 읽을 수 있음.'],
              ['무결성', '무단 변조 여부를 탐지할 수 있음.'],
              ['인증', '송신자 또는 출처의 신원을 확인함.'],
              ['부인 방지', '송신자가 전송 사실을 나중에 부인할 수 없음.'],
            ],
          },
        },
        {
          heading: '대칭 암호와 비대칭 암호',
          paragraphs: ['대칭 암호는 동일한 비밀 키를 사용하여 빠르며, 비대칭 암호는 공개 키와 개인 키 쌍을 사용하여 키 교환 및 전자서명을 해결합니다.'],
        },
        {
          heading: '블록 암호, 스트림 암호 및 RC4',
          paragraphs: ['블록 암호(AES 등)는 고정 크기 블록 단위로, 스트림 암호(RC4 등)는 바이트 단위로 키 스트림과 XOR 연산을 수행합니다.'],
        },
        {
          heading: '해시 함수와 HMAC',
          paragraphs: ['암호학적 해시 함수(SHA-256 등)는 단방향 요약 값을 생성하며, HMAC은 비밀 키를 결합해 메시지 무결성과 인증을 제공합니다.'],
        },
      ],
    },
    it: {
      metaTitle: 'Guida alla Crittografia — Crittografia Moderna, RC4, Hash & HMAC | rot-13.com',
      metaDescription: 'Guida alla crittografia moderna: cifrari a blocchi, RC4, funzioni hash, HMAC, crittografia simmetrica e asimmetrica.',
      metaKeywords: 'crittografia, crittografia moderna, cifrario a blocchi, rc4, hash, hmac',
      h1: 'Guida alla Crittografia',
      subtitle: 'La crittografia moderna e i suoi componenti',
      intro: 'La crittografia studia le tecniche per proteggere le informazioni in presenza di avversari.',
      ctaText: 'Esplora i cifrari classici e a flusso nel nostro strumento:',
      ctaLinkLabel: 'Apri la Pipeline →',
      sections: [
        {
          heading: 'Obiettivi della crittografia',
          paragraphs: ['La crittografia moderna si fonda su quattro proprietà principali:'],
          table: {
            headers: ['Obiettivo', 'Significato'],
            rows: [
              ['Confidenzialità', 'Solo le parti autorizzate possono leggere i dati.'],
              ['Integrità', 'Qualsiasi modifica non autorizzata è rilevabile.'],
              ['Autenticazione', 'L’identità del mittente è verificata.'],
              ['Non ripudio', 'Il mittente non può negare l’invio del messaggio.'],
            ],
          },
        },
        {
          heading: 'Crittografia simmetrica vs asimmetrica',
          paragraphs: ['La simmetrica usa un’unica chiave segreta condivisa; l’asimmetrica usa una coppia di chiavi pubblica e privata.'],
        },
        {
          heading: 'Cifrari a blocchi, a flusso e RC4',
          paragraphs: ['I cifrari a blocchi (AES) elaborano blocchi fissi; i cifrari a flusso (RC4) combinano i byte tramite XOR con un flusso pseudocasuale.'],
        },
        {
          heading: 'Funzioni hash e HMAC',
          paragraphs: ['Le funzioni hash (SHA-256) generano impronte unidirezionali; HMAC combina un hash con una chiave segreta per l’autenticazione.'],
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
      intro: 'Encoding converts information from one format to another so it can be stored or transmitted reliably. Unlike encryption, encoding does not aim to keep data secret.',
      ctaText: 'Convert between Text, Hex, Base64, Binary, and Decimal:',
      ctaLinkLabel: 'Open the Cipher Pipeline →',
      sections: [
        {
          heading: 'What Is Encoding?',
          paragraphs: ['Computers store numbers rather than letters. Encoding defines a reversible mapping between characters or binary bytes and a target representation such as UTF-8, Hex, or Base64.'],
        },
        {
          heading: 'Unicode Code Points & UTF-8',
          paragraphs: ['Unicode assigns every character a unique code point (e.g. U+0041 for "A"). UTF-8 encodes those code points into 1 to 4 bytes while staying backward-compatible with ASCII.'],
        },
        {
          heading: 'Base64, Base32 & Hex',
          paragraphs: ['Base64 represents arbitrary binary bytes using 64 printable ASCII characters (3 bytes become 4 characters). Hexadecimal represents each byte as two 0–F digits.'],
          table: {
            headers: ['Scheme', 'Alphabet Size', 'Use Case'],
            rows: [
              ['Hexadecimal', '16 (0–9, A–F)', 'Debugging, hashes, raw byte inspection'],
              ['Base32', '32 (A–Z, 2–7)', 'Case-insensitive tokens, TOTP secrets'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'Email attachments, data URIs, API payloads'],
              ['URL Encoding', '%XX percent-escapes', 'Safe query parameters and paths in URLs'],
            ],
          },
        },
      ],
    },
    es: {
      metaTitle: 'Esquemas de Codificación — Base64, Base32, URL, Unicode y Más | rot-13.com',
      metaDescription: 'Guía sobre esquemas de codificación: Base64, Base32, Hex, Unicode, UTF-8 y codificación URL.',
      metaKeywords: 'codificación, Base64, Base32, Unicode, UTF-8, codificación URL',
      h1: 'Esquemas de Codificación',
      subtitle: 'Cómo se representan textos y datos binarios',
      intro: 'La codificación convierte información de un formato a otro para almacenarla o transmitirla sin ambigüedad. A diferencia del cifrado, no busca ocultar el contenido.',
      ctaText: 'Convierte entre Texto, Hex, Base64, Binario y Decimal:',
      ctaLinkLabel: 'Abrir el Pipeline →',
      sections: [
        { heading: '¿Qué es la codificación?', paragraphs: ['Las computadoras almacenan números, no letras. Un esquema de codificación define una correspondencia reversible entre caracteres o bytes y una representación destino.'] },
        { heading: 'Unicode y UTF-8', paragraphs: ['Unicode asigna a cada carácter un punto de código único (p. ej. U+0041). UTF-8 los codifica en 1 a 4 bytes manteniendo compatibilidad con ASCII.'] },
        {
          heading: 'Base64, Base32 y Hexadecimal',
          paragraphs: ['Base64 representa datos binarios usando 64 caracteres imprimibles; Hexadecimal usa dos dígitos (0–F) por byte.'],
          table: {
            headers: ['Esquema', 'Alfabeto', 'Uso habitual'],
            rows: [
              ['Hexadecimal', '16 (0–9, A–F)', 'Depuración, hashes, inspección de bytes'],
              ['Base32', '32 (A–Z, 2–7)', 'Tokens sin distinción de mayúsculas, TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'Adjuntos, data URIs, APIs'],
              ['Codificación URL', 'Escapes %XX', 'Parámetros y rutas seguras en URLs'],
            ],
          },
        },
      ],
    },
    ja: {
      metaTitle: 'エンコーディング方式 — Base64・Base32・URLエンコード・Unicode | rot-13.com',
      metaDescription: 'Base64、Base32、Hex、Unicode、UTF-8、URLエンコードなどのデータ表現方式を解説。',
      metaKeywords: 'エンコーディング, Base64, Base32, Unicode, UTF-8, URLエンコード',
      h1: 'エンコーディング方式',
      subtitle: 'テキストやバイナリデータの表現方法ガイド',
      intro: 'エンコーディングは、データを確実に保存・送信できるよう別の形式に変換する仕組みです。暗号化とは異なり、意味を隠すことが目的ではありません。',
      ctaText: 'テキスト・16進数・Base64・2進数・10進数を相互変換：',
      ctaLinkLabel: 'パイプラインを開く →',
      sections: [
        { heading: 'エンコーディングとは？', paragraphs: ['コンピュータは文字ではなく数値を扱います。エンコーディングは文字やバイト列を可逆的に数値や記号へ変換する規則です。'] },
        { heading: 'Unicode コードポイントと UTF-8', paragraphs: ['Unicodeはすべての文字に一意の番号（U+0041など）を割り当て、UTF-8はそれを1〜4バイトのバイト列に符号化します。'] },
        {
          heading: 'Base64・Base32・16進数',
          paragraphs: ['Base64は任意のバイナリデータを64種類の印字可能ASCII文字で表現します。'],
          table: {
            headers: ['方式', '文字数', '主な用途'],
            rows: [
              ['16進数 (Hex)', '16 (0–9, A–F)', 'デバッグ、ハッシュ値、バイト確認'],
              ['Base32', '32 (A–Z, 2–7)', '大文字小文字を区別しないトークン、TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'メール添付、Data URI、API通信'],
              ['URLエンコード', '%XX 形式', 'URLのクエリやパスの安全な表現'],
            ],
          },
        },
      ],
    },
    zh: {
      metaTitle: '编码方案 — Base64、Base32、URL 编码、Unicode 与 UTF-8 | rot-13.com',
      metaDescription: '编码方案科普指南：Base64、Base32、十六进制、Unicode 码位、UTF-8 与 URL 编码。',
      metaKeywords: '编码方案, Base64, Base32, Unicode, UTF-8, URL 编码',
      h1: '编码方案',
      subtitle: '文本与二进制数据的编码表示方式',
      intro: '编码是将信息从一种格式转换为另一种格式以便存储或传输的过程。与加密不同，编码并不用于隐藏信息内容。',
      ctaText: '在工具中即时转换文本、Hex、Base64、二进制与十进制：',
      ctaLinkLabel: '打开密码管道 →',
      sections: [
        { heading: '什么是编码？', paragraphs: ['计算机底层只存储数字。编码定义了字符或二进制字节与目标表示（如 UTF-8、Hex、Base64）之间的可逆映射规则。'] },
        { heading: 'Unicode 码位与 UTF-8', paragraphs: ['Unicode 为每个字符分配唯一码位（如 U+0041），UTF-8 将码位编码为 1 到 4 个字节并兼容 ASCII。'] },
        {
          heading: 'Base64、Base32 与十六进制',
          paragraphs: ['Base64 使用 64 个可打印 ASCII 字符表示任意二进制字节；十六进制使用两个 0–F 字符表示一个字节。'],
          table: {
            headers: ['方案', '字符集大小', '常见用途'],
            rows: [
              ['十六进制 (Hex)', '16 (0–9, A–F)', '调试、哈希值展示、字节检查'],
              ['Base32', '32 (A–Z, 2–7)', '不区分大小写的令牌、TOTP 密钥'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '邮件附件、Data URI、API 数据'],
              ['URL 编码', '%XX 百分号转义', '安全的 URL 路径与查询参数'],
            ],
          },
        },
      ],
    },
    fr: {
      metaTitle: 'Schémas d’Encodage — Base64, Base32, URL, Unicode | rot-13.com',
      metaDescription: 'Guide des schémas d’encodage : Base64, Base32, Hex, Unicode, UTF-8 et encodage URL.',
      metaKeywords: 'encodage, Base64, Base32, Unicode, UTF-8, encodage URL',
      h1: 'Schémas d’Encodage',
      subtitle: 'Comment textes et données binaires sont représentés',
      intro: 'L’encodage convertit des données d’un format à un autre pour le stockage ou la transmission, sans chercher à les rendre secrètes.',
      ctaText: 'Convertissez entre Texte, Hex, Base64, Binaire et Décimal :',
      ctaLinkLabel: 'Ouvrir le Pipeline →',
      sections: [
        { heading: 'Qu’est-ce que l’encodage ?', paragraphs: ['Les ordinateurs manipulent des nombres. L’encodage établit une correspondance réversible entre caractères ou octets et un format cible.'] },
        { heading: 'Unicode & UTF-8', paragraphs: ['Unicode attribue un point de code unique à chaque caractère (ex. U+0041), et UTF-8 le code sur 1 à 4 octets.'] },
        {
          heading: 'Base64, Base32 & Hexadécimal',
          paragraphs: ['Base64 représente des octets binaires avec 64 caractères ASCII imprimables.'],
          table: {
            headers: ['Schéma', 'Alphabet', 'Usage'],
            rows: [
              ['Hexadécimal', '16 (0–9, A–F)', 'Débogage, empreintes, octets bruts'],
              ['Base32', '32 (A–Z, 2–7)', 'Jetons insensibles à la casse, TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'Pièces jointes, Data URI, API'],
              ['Encodage URL', 'Échappement %XX', 'Paramètres et chemins d’URL'],
            ],
          },
        },
      ],
    },
    de: {
      metaTitle: 'Kodierungsverfahren — Base64, Base32, URL-Kodierung, Unicode | rot-13.com',
      metaDescription: 'Leitfaden zu Kodierungsverfahren: Base64, Base32, Hex, Unicode, UTF-8 und URL-Kodierung.',
      metaKeywords: 'kodierung, Base64, Base32, Unicode, UTF-8, URL-Kodierung',
      h1: 'Kodierungsverfahren',
      subtitle: 'Wie Text und Binärdaten dargestellt werden',
      intro: 'Kodierung wandelt Daten von einem Format in ein anderes um, um sie zuverlässig zu speichern oder zu übertragen – nicht zur Geheimhaltung.',
      ctaText: 'Konvertieren Sie zwischen Text, Hex, Base64, Binär und Dezimal:',
      ctaLinkLabel: 'Pipeline öffnen →',
      sections: [
        { heading: 'Was ist Kodierung?', paragraphs: ['Computer speichern Zahlen. Eine Kodierung definiert eine umkehrbare Zuordnung zwischen Zeichen oder Bytes und einer Zieldarstellung.'] },
        { heading: 'Unicode & UTF-8', paragraphs: ['Unicode weist jedem Zeichen einen Codepunkt zu (z. B. U+0041); UTF-8 kodiert diesen in 1 bis 4 Bytes.'] },
        {
          heading: 'Base64, Base32 & Hexadezimal',
          paragraphs: ['Base64 stellt beliebige Binärdaten mit 64 druckbaren ASCII-Zeichen dar.'],
          table: {
            headers: ['Verfahren', 'Alphabet', 'Anwendung'],
            rows: [
              ['Hexadezimal', '16 (0–9, A–F)', 'Debugging, Hashes, Byte-Analyse'],
              ['Base32', '32 (A–Z, 2–7)', 'Tokens ohne Groß-/Kleinschreibung, TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'Anhänge, Data-URIs, APIs'],
              ['URL-Kodierung', '%XX-Maskierung', 'Sichere URL-Pfade und Parameter'],
            ],
          },
        },
      ],
    },
    pt: {
      metaTitle: 'Esquemas de Codificação — Base64, Base32, URL, Unicode | rot-13.com',
      metaDescription: 'Guia sobre esquemas de codificação: Base64, Base32, Hex, Unicode, UTF-8 e codificação de URL.',
      metaKeywords: 'codificação, Base64, Base32, Unicode, UTF-8, codificação URL',
      h1: 'Esquemas de Codificação',
      subtitle: 'Como textos e dados binários são representados',
      intro: 'A codificação converte dados de um formato para outro para armazenamento ou transmissão, sem objetivo de sigilo.',
      ctaText: 'Converta entre Texto, Hex, Base64, Binário e Decimal:',
      ctaLinkLabel: 'Abrir o Pipeline →',
      sections: [
        { heading: 'O que é codificação?', paragraphs: ['Computadores armazenam números. A codificação define um mapeamento reversível entre caracteres ou bytes e um formato alvo.'] },
        { heading: 'Unicode e UTF-8', paragraphs: ['Unicode atribui um ponto de código único a cada caractere (ex. U+0041), e UTF-8 o codifica em 1 a 4 bytes.'] },
        {
          heading: 'Base64, Base32 e Hexadecimal',
          paragraphs: ['Base64 representa bytes binários usando 64 caracteres ASCII imprimíveis.'],
          table: {
            headers: ['Esquema', 'Alfabeto', 'Uso'],
            rows: [
              ['Hexadecimal', '16 (0–9, A–F)', 'Depuração, hashes, inspeção de bytes'],
              ['Base32', '32 (A–Z, 2–7)', 'Tokens e segredos TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'Anexos, Data URIs, APIs'],
              ['Codificação URL', 'Escapes %XX', 'Parâmetros e caminhos seguros em URLs'],
            ],
          },
        },
      ],
    },
    ko: {
      metaTitle: '인코딩 방식 — Base64, Base32, URL 인코딩, 유니코드 | rot-13.com',
      metaDescription: '인코딩 방식 안내서: Base64, Base32, 16진수, 유니코드 코드 포인트, UTF-8 및 URL 인코딩.',
      metaKeywords: '인코딩, Base64, Base32, 유니코드, UTF-8, URL 인코딩',
      h1: '인코딩 방식',
      subtitle: '텍스트와 이진 데이터가 부호화되는 방법',
      intro: '인코딩은 데이터를 안정적으로 저장하거나 전송하기 위해 한 형식에서 다른 형식으로 변환하는 과정입니다.',
      ctaText: '텍스트, Hex, Base64, 2진수, 10진수 간 변환해 보기:',
      ctaLinkLabel: '파이프라인 열기 →',
      sections: [
        { heading: '인코딩이란?', paragraphs: ['컴퓨터는 문자가 아닌 숫자를 저장합니다. 인코딩은 문자나 바이트를 목표 표현으로 가역적으로 매핑하는 규칙입니다.'] },
        { heading: '유니코드와 UTF-8', paragraphs: ['유니코드는 모든 문자에 고유 코드 포인트(예: U+0041)를 부여하며 UTF-8은 이를 1~4바이트로 인코딩합니다.'] },
        {
          heading: 'Base64, Base32 및 16진수',
          paragraphs: ['Base64는 임의의 이진 바이트를 64개의 출력 가능한 ASCII 문자로 표현합니다.'],
          table: {
            headers: ['방식', '문자 집합', '용도'],
            rows: [
              ['16진수 (Hex)', '16 (0–9, A–F)', '디버깅, 해시 값, 바이트 검사'],
              ['Base32', '32 (A–Z, 2–7)', '대소문자 구분 없는 토큰, TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', '이메일 첨부, Data URI, API'],
              ['URL 인코딩', '%XX 이스케이프', '안전한 URL 경로 및 쿼리'],
            ],
          },
        },
      ],
    },
    it: {
      metaTitle: 'Schemi di Codifica — Base64, Base32, URL, Unicode | rot-13.com',
      metaDescription: 'Guida agli schemi di codifica: Base64, Base32, Hex, Unicode, UTF-8 e codifica URL.',
      metaKeywords: 'codifica, Base64, Base32, Unicode, UTF-8, codifica URL',
      h1: 'Schemi di Codifica',
      subtitle: 'Come vengono rappresentati testi e dati binari',
      intro: 'La codifica converte i dati da un formato a un altro per memorizzarli o trasmetterli in modo affidabile.',
      ctaText: 'Converti tra Testo, Hex, Base64, Binario e Decimale:',
      ctaLinkLabel: 'Apri la Pipeline →',
      sections: [
        { heading: 'Cos’è la codifica?', paragraphs: ['I computer memorizzano numeri. La codifica definisce una mappatura reversibile tra caratteri o byte e una rappresentazione target.'] },
        { heading: 'Unicode e UTF-8', paragraphs: ['Unicode assegna a ogni carattere un code point univoco (es. U+0041) e UTF-8 lo codifica in 1–4 byte.'] },
        {
          heading: 'Base64, Base32 ed Esadecimale',
          paragraphs: ['Base64 rappresenta dati binari con 64 caratteri ASCII stampabili.'],
          table: {
            headers: ['Schema', 'Alfabeto', 'Uso'],
            rows: [
              ['Esadecimale', '16 (0–9, A–F)', 'Debug, hash, ispezione byte'],
              ['Base32', '32 (A–Z, 2–7)', 'Token e segreti TOTP'],
              ['Base64', '64 (A–Z, a–z, 0–9, +/)', 'Allegati, Data URI, API'],
              ['Codifica URL', 'Sequenze %XX', 'Parametri e percorsi URL sicuri'],
            ],
          },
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
      intro: 'The Polybius square replaces each letter of the alphabet with a pair of digits indicating its row and column in a 5×5 grid, forming the basis of Bifid, ADFGX, Nihilist, and Tap code.',
      ctaText: 'Try the Bifid Polybius square cipher interactively:',
      ctaLinkLabel: 'Open Bifid Cipher Tool →',
      sections: [
        {
          heading: 'What Is a Polybius Square?',
          paragraphs: ['A 5×5 grid holds 25 cells (typically merging I and J). Each letter maps to its (row, column) coordinate, turning text into pairs of digits 1–5.'],
          callout: { title: 'Example', body: 'Row 2, Column 1 → "21" (F in the standard square). I and J share one cell.' },
        },
        {
          heading: 'The Polybius Cipher Family',
          paragraphs: ['Several famous historical ciphers build directly on the Polybius square:'],
          table: {
            headers: ['Cipher', 'Key Idea'],
            rows: [
              ['Bifid Cipher', 'Separates row and column coordinates within a period and recombines them (Félix Delastelle, 1901).'],
              ['ADFGX / ADFGVX', 'Uses letters A, D, F, G, X as coordinates followed by columnar transposition (WWI Germany).'],
              ['Nihilist Cipher', 'Adds a numeric keyword to Polybius coordinates.'],
              ['Tap Code', 'Communicates row/column pairs via taps or flashes (used by prisoners).'],
            ],
          },
        },
      ],
    },
    es: {
      metaTitle: 'Cifrados de Cuadrado de Polibio — Guía e Historia (Bífido, ADFGX) | rot-13.com',
      metaDescription: 'Guía sobre el cuadrado de Polibio y su familia de cifrados: Bífido, ADFGX, Nihilista y Tap code.',
      metaKeywords: 'cuadrado de polibio, cifrado bífido, adfgx, tap code, cifrado nihilista',
      h1: 'Cifrados de Cuadrado de Polibio',
      subtitle: 'Guía, historia y familia del cuadrado de Polibio',
      intro: 'El cuadrado de Polibio reemplaza cada letra por un par de dígitos (fila y columna) en una cuadrícula 5×5, dando origen a cifrados como Bífido, ADFGX y Tap code.',
      ctaText: 'Prueba el cifrado Bífido de cuadrado de Polibio:',
      ctaLinkLabel: 'Abrir Cifrado Bífido →',
      sections: [
        { heading: '¿Qué es un cuadrado de Polibio?', paragraphs: ['Una cuadrícula 5×5 tiene 25 celdas (normalmente uniendo I y J). Cada letra se convierte en su par (fila, columna).'], callout: { title: 'Ejemplo', body: 'Fila 2, Columna 1 → «21» (F en el cuadrado estándar).' } },
        {
          heading: 'Familia de cifrados de Polibio',
          paragraphs: ['Varios cifrados históricos parten de esta cuadrícula:'],
          table: {
            headers: ['Cifrado', 'Idea principal'],
            rows: [
              ['Cifrado Bífido', 'Separa filas y columnas por período y las recombina (Delastelle, 1901).'],
              ['ADFGX / ADFGVX', 'Usa las letras A, D, F, G, X como coordenadas más transposición.'],
              ['Cifrado Nihilista', 'Suma una clave numérica a las coordenadas de Polibio.'],
              ['Tap Code', 'Transmite fila y columna mediante golpes.'],
            ],
          },
        },
      ],
    },
    ja: {
      metaTitle: 'ポリュビオスの方陣暗号 — 解説・歴史・関連暗号（ビフィド・ADFGX） | rot-13.com',
      metaDescription: 'ポリュビオスの方陣暗号と、ビフィド暗号、ADFGX、ニヒリスト暗号、タップコードなどの系統を解説。',
      metaKeywords: 'ポリュビオスの方陣, ビフィド暗号, ADFGX, タップコード',
      h1: 'ポリュビオスの方陣暗号',
      subtitle: '仕組み、歴史、そして方陣暗号の系統',
      intro: 'ポリュビオスの方陣は、アルファベットを5×5の格子に並べて行と列の数字ペアに置き換える古典暗号で、ビフィド暗号やADFGX暗号の基礎となっています。',
      ctaText: 'ビフィド暗号ツールを実際に試す：',
      ctaLinkLabel: 'ビフィド暗号を開く →',
      sections: [
        { heading: 'ポリュビオスの方陣とは？', paragraphs: ['5×5の25マスに文字を配置し（通常IとJを統合）、各文字を（行, 列）の座標で表します。'], callout: { title: '例', body: '2行1列 → 「21」（標準方陣では F）。' } },
        {
          heading: 'ポリュビオス系暗号ファミリー',
          paragraphs: ['この方陣を応用した代表的な暗号には以下があります：'],
          table: {
            headers: ['暗号', '特徴'],
            rows: [
              ['ビフィド暗号', '周期ごとに行番号と列番号を分けて再結合する（ドラステル、1901年）。'],
              ['ADFGX / ADFGVX', '座標に A, D, F, G, X を用い、さらに転置を行う。'],
              ['ニヒリスト暗号', '座標にキーワードの数値を加算する。'],
              ['タップコード', '叩く回数で行と列を伝える暗号。'],
            ],
          },
        },
      ],
    },
    zh: {
      metaTitle: '波利比奥斯方阵密码 — 指南、历史与家族（Bifid、ADFGX） | rot-13.com',
      metaDescription: '波利比奥斯方阵密码科普指南，涵盖 Bifid 双密码、ADFGX、虚无主义密码与敲击码。',
      metaKeywords: '波利比奥斯方阵, bifid 密码, adfgx, 敲击码',
      h1: '波利比奥斯方阵密码',
      subtitle: '指南、历史与方阵密码家族',
      intro: '波利比奥斯方阵将字母排列在 5×5 网格中，用行号与列号组成的数字对替换每个字母，是 Bifid、ADFGX 等多种密码的基础。',
      ctaText: '立即体验基于波利比奥斯方阵的 Bifid 双密码：',
      ctaLinkLabel: '打开 Bifid 双密码 →',
      sections: [
        { heading: '什么是波利比奥斯方阵？', paragraphs: ['5×5 网格共有 25 个格位（通常合并 I 和 J），每个字母映射为（行，列）坐标。'], callout: { title: '示例', body: '第 2 行第 1 列 → “21”（标准方阵中的 F）。' } },
        {
          heading: '波利比奥斯密码家族',
          paragraphs: ['多种历史著名密码均基于此方阵构建：'],
          table: {
            headers: ['密码', '核心思想'],
            rows: [
              ['Bifid 双密码', '按周期分离行与列坐标再重新配对（德拉斯特尔，1901）。'],
              ['ADFGX / ADFGVX', '以 A, D, F, G, X 作为坐标并结合列换位。'],
              ['虚无主义密码', '将关键词数值加到方阵坐标上。'],
              ['敲击码 (Tap Code)', '通过敲击次数传递行与列坐标。'],
            ],
          },
        },
      ],
    },
    fr: {
      metaTitle: 'Chiffres du Carré de Polybe — Guide & Famille (Bifide, ADFGX) | rot-13.com',
      metaDescription: 'Guide sur le carré de Polybe et ses dérivés : Bifide, ADFGX, Nihiliste et Tap code.',
      metaKeywords: 'carré de polybe, chiffre bifide, adfgx, tap code',
      h1: 'Chiffres du Carré de Polybe',
      subtitle: 'Guide, histoire et famille du carré de Polybe',
      intro: 'Le carré de Polybe remplace chaque lettre par ses coordonnées (ligne, colonne) dans une grille 5×5, servant de base au Bifide et à l’ADFGX.',
      ctaText: 'Essayez le chiffre Bifide de manière interactive :',
      ctaLinkLabel: 'Ouvrir le Chiffre Bifide →',
      sections: [
        { heading: 'Qu’est-ce qu’un carré de Polybe ?', paragraphs: ['Une grille 5×5 contient 25 cases (I et J fusionnés). Chaque lettre devient une paire de chiffres.'], callout: { title: 'Exemple', body: 'Ligne 2, Colonne 1 → « 21 » (F dans le carré standard).' } },
        {
          heading: 'La famille du carré de Polybe',
          paragraphs: ['Plusieurs chiffres célèbres reposent sur cette grille :'],
          table: {
            headers: ['Chiffre', 'Principe'],
            rows: [
              ['Chiffre Bifide', 'Sépare lignes et colonnes par période puis les recombine (Delastelle, 1901).'],
              ['ADFGX / ADFGVX', 'Utilise A, D, F, G, X comme coordonnées puis une transposition.'],
              ['Chiffre Nihiliste', 'Ajoute une clé numérique aux coordonnées.'],
              ['Tap Code', 'Transmet les coordonnées par coups frappés.'],
            ],
          },
        },
      ],
    },
    de: {
      metaTitle: 'Polybios-Quadrat-Chiffren — Leitfaden & Familie (Bifid, ADFGX) | rot-13.com',
      metaDescription: 'Leitfaden zum Polybios-Quadrat und verwandten Chiffren wie Bifid, ADFGX, Nihilisten-Chiffre und Klopfcode.',
      metaKeywords: 'polybios quadrat, bifid chiffre, adfgx, klopfcode',
      h1: 'Polybios-Quadrat-Chiffren',
      subtitle: 'Leitfaden, Geschichte und Familie des Polybios-Quadrats',
      intro: 'Das Polybios-Quadrat ersetzt jeden Buchstaben durch sein (Zeile, Spalte)-Koordinatenpaar in einem 5×5-Raster.',
      ctaText: 'Testen Sie die Bifid-Chiffre interaktiv:',
      ctaLinkLabel: 'Bifid-Chiffre öffnen →',
      sections: [
        { heading: 'Was ist ein Polybios-Quadrat?', paragraphs: ['Ein 5×5-Raster hat 25 Felder (I und J zusammengefasst). Jeder Buchstabe wird als Ziffernpaar kodiert.'], callout: { title: 'Beispiel', body: 'Zeile 2, Spalte 1 → „21“ (F im Standardquadrat).' } },
        {
          heading: 'Die Polybios-Familie',
          paragraphs: ['Mehrere historische Chiffren bauen auf diesem Prinzip auf:'],
          table: {
            headers: ['Chiffre', 'Kernidee'],
            rows: [
              ['Bifid-Chiffre', 'Trennt Zeilen und Spalten pro Periode und kombiniert sie neu.'],
              ['ADFGX / ADFGVX', 'Verwendet A, D, F, G, X als Koordinaten mit Spaltentransposition.'],
              ['Nihilisten-Chiffre', 'Addiert ein numerisches Schlüsselwort zu den Koordinaten.'],
              ['Klopfcode (Tap Code)', 'Überträgt Koordinaten durch Klopfzeichen.'],
            ],
          },
        },
      ],
    },
    pt: {
      metaTitle: 'Cifras do Quadrado de Políbio — Guia e Família (Bífida, ADFGX) | rot-13.com',
      metaDescription: 'Guia sobre o quadrado de Políbio e cifras derivadas: Bífida, ADFGX, Niilista e Tap code.',
      metaKeywords: 'quadrado de políbio, cifra bífida, adfgx, tap code',
      h1: 'Cifras do Quadrado de Políbio',
      subtitle: 'Guia, história e família do quadrado de Políbio',
      intro: 'O quadrado de Políbio substitui cada letra por um par de dígitos (linha e coluna) em uma grade 5×5, base das cifras Bífida e ADFGX.',
      ctaText: 'Experimente a Cifra Bífida interativamente:',
      ctaLinkLabel: 'Abrir Cifra Bífida →',
      sections: [
        { heading: 'O que é um quadrado de Políbio?', paragraphs: ['Uma grade 5×5 possui 25 células (unindo I e J). Cada letra vira um par (linha, coluna).'], callout: { title: 'Exemplo', body: 'Linha 2, Coluna 1 → «21» (F no quadrado padrão).' } },
        {
          heading: 'Família do quadrado de Políbio',
          paragraphs: ['Diversas cifras históricas derivam desta grade:'],
          table: {
            headers: ['Cifra', 'Ideia principal'],
            rows: [
              ['Cifra Bífida', 'Separa linhas e colunas por período e as recombina (Delastelle, 1901).'],
              ['ADFGX / ADFGVX', 'Usa A, D, F, G, X como coordenadas seguidas de transposição.'],
              ['Cifra Niilista', 'Soma uma chave numérica às coordenadas.'],
              ['Tap Code', 'Comunica coordenadas por batidas.'],
            ],
          },
        },
      ],
    },
    ko: {
      metaTitle: '폴리비우스 사각형 암호 — 가이드, 역사 및 계열 (비피드, ADFGX) | rot-13.com',
      metaDescription: '폴리비우스 사각형 암호와 비피드, ADFGX, 니힐리스트, 탭 코드 등 관련 암호 체계 안내.',
      metaKeywords: '폴리비우스 사각형, 비피드 암호, adfgx, 탭 코드',
      h1: '폴리비우스 사각형 암호',
      subtitle: '가이드, 역사 및 폴리비우스 사각형 암호 계열',
      intro: '폴리비우스 사각형은 5×5 격자에서 각 글자를 행과 열 숫자 쌍으로 치환하는 고전 암호로, 비피드와 ADFGX의 기반입니다.',
      ctaText: '비피드 암호 도구를 직접 사용해 보세요:',
      ctaLinkLabel: '비피드 암호 열기 →',
      sections: [
        { heading: '폴리비우스 사각형이란?', paragraphs: ['5×5 격자는 25칸으로 이루어지며(보통 I와 J를 통합), 각 글자를 (행, 열) 좌표로 변환합니다.'], callout: { title: '예시', body: '2행 1열 → "21" (표준 사각형의 F).' } },
        {
          heading: '폴리비우스 암호 계열',
          paragraphs: ['이 격자를 기반으로 여러 역사적 암호가 탄생했습니다:'],
          table: {
            headers: ['암호', '핵심 아이디어'],
            rows: [
              ['비피드 암호', '주기별로 행과 열 좌표를 분리한 뒤 재결합함 (델라스텔, 1901).'],
              ['ADFGX / ADFGVX', 'A, D, F, G, X 문자를 좌표로 사용하고 열 전치를 결합함.'],
              ['니힐리스트 암호', '좌표에 숫자 키워드를 더함.'],
              ['탭 코드', '두드리는 횟수로 행과 열을 전달함.'],
            ],
          },
        },
      ],
    },
    it: {
      metaTitle: 'Cifrari del Quadrato di Polibio — Guida e Famiglia (Bifido, ADFGX) | rot-13.com',
      metaDescription: 'Guida al quadrato di Polibio e ai cifrari correlati: Bifido, ADFGX, Nichilista e Tap code.',
      metaKeywords: 'quadrato di polibio, cifrario bifido, adfgx, tap code',
      h1: 'Cifrari del Quadrato di Polibio',
      subtitle: 'Guida, storia e famiglia del quadrato di Polibio',
      intro: 'Il quadrato di Polibio sostituisce ogni lettera con una coppia di cifre (riga e colonna) in una griglia 5×5, alla base di Bifido e ADFGX.',
      ctaText: 'Prova il Cifrario Bifido in modo interattivo:',
      ctaLinkLabel: 'Apri Cifrario Bifido →',
      sections: [
        { heading: 'Cos’è il quadrato di Polibio?', paragraphs: ['Una griglia 5×5 ha 25 celle (unendo I e J). Ogni lettera corrisponde alla sua coppia (riga, colonna).'], callout: { title: 'Esempio', body: 'Riga 2, Colonna 1 → «21» (F nel quadrato standard).' } },
        {
          heading: 'La famiglia del quadrato di Polibio',
          paragraphs: ['Diversi cifrari storici derivano da questa griglia:'],
          table: {
            headers: ['Cifrario', 'Idea chiave'],
            rows: [
              ['Cifrario Bifido', 'Separa righe e colonne per periodo e le ricombina (Delastelle, 1901).'],
              ['ADFGX / ADFGVX', 'Usa A, D, F, G, X come coordinate più trasposizione.'],
              ['Cifrario Nichilista', 'Somma una chiave numerica alle coordinate.'],
              ['Tap Code', 'Comunica le coordinate tramite colpi.'],
            ],
          },
        },
      ],
    },
  },
};
