import type { Lang } from './ui';

interface EncoderText {
  name?: string;
  category?: string;
  description?: string;
  explainer?: string;
  securityNotice?: string;
  fields?: Record<string, string>;
  options?: Record<string, Record<string, string>>;
}

const ENCODER_TEXTS: Partial<Record<Lang, Record<string, EncoderText>>> = {
  es: {
    rot13: {
      name: 'ROT13',
      category: 'Sustitución simple',
      description: 'Rota letras latinas, dígitos o caracteres ASCII un número fijo de posiciones.',
      fields: { variant: 'Variante' },
      options: {
        variant: {
          rot13: 'ROT13 (Letras A–Z)',
          rot5: 'ROT5 (Dígitos 0–9)',
          rot18: 'ROT18 (Letras + Dígitos)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: 'Máquina Enigma',
      category: 'Máquinas de cifrado',
      description: 'Cifrado electromecánico de rotores con doble paso, reflectores y clavijero.',
      fields: {
        model: 'Modelo',
        rotor4: '4.º Rotor (M4)',
        rotor1: 'Rotor izquierdo',
        rotor2: 'Rotor central',
        rotor3: 'Rotor derecho',
        reflector: 'Reflector',
        pos4: 'Pos. inicial 4.º (M4)',
        pos1: 'Pos. inicial izq.',
        pos2: 'Pos. inicial cen.',
        pos3: 'Pos. inicial der.',
        ring4: '4.º Anillo (M4)',
        ring1: 'Anillo izq.',
        ring2: 'Anillo cen.',
        ring3: 'Anillo der.',
        plugboard: 'Pares clavijero (máx. 10)',
        foreignChars: 'Caracteres ajenos',
        caseMode: 'Mayúsculas/minúsculas',
      },
      options: {
        foreignChars: { keep: 'Mantener', ignore: 'Ignorar' },
        caseMode: { maintain: 'Conservar', uppercase: 'Mayúsculas' },
      },
    },
    'affine-cipher': {
      name: 'Cifrado Afín',
      category: 'Sustitución simple',
      description: 'Sustitución monoalfabética E(x) = (a·x + b) mod 26.',
      fields: { a: 'Multiplicador (a)', b: 'Desplazamiento (b)' },
    },
    'bifid-cipher': {
      name: 'Cifrado Bífido',
      category: 'Cuadrado de Polibio',
      description: 'Cifrado de cuadrado de Polibio fraccionado que divide y recombina coordenadas.',
      fields: {
        keyword: 'Palabra clave',
        period: 'Período (0 = mensaje completo)',
        alphabet: 'Alfabeto Polibio (25 car.)',
        nonLetters: 'No letras',
      },
      options: { nonLetters: { keep: 'Mantener en su sitio', ignore: 'Ignorar' } },
    },
    'bacon-cipher': {
      name: 'Cifrado de Bacon',
      category: 'Sustitución simple',
      description: 'Codifica cada letra en un código binario de 5 caracteres usando dos símbolos.',
      fields: { variant: 'Variante de alfabeto', symbolMode: 'Símbolos (A / B)' },
      options: { variant: { '26': '26 letras', '24': '24 letras (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: 'Criptografía moderna',
      description: 'Cifrado de flujo simétrico (con descarte opcional RC4-dropN).',
      securityNotice: 'RC4 está criptográficamente roto; úsalo solo para aprender.',
      fields: { key: 'Clave', keyFormat: 'Formato de clave', drop: 'Descartar N bytes (RC4-drop)' },
      options: { keyFormat: { text: 'Texto', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: 'Texto a Hex',
      category: 'Codificación',
      description: 'Convierte texto UTF-8 o bytes a representación hexadecimal.',
      fields: { uppercase: 'Hex en mayúsculas', spaced: 'Separado por espacios' },
    },
    'text-to-base64': {
      name: 'Texto a Base64',
      category: 'Codificación',
      description: 'Codifica texto UTF-8 o bytes en Base64.',
    },
    'bytes-inspector': {
      name: 'Inspector de Bytes',
      category: 'Codificación',
      description: 'Inspector transparente que muestra longitud en bytes y vista previa hex.',
    },
  },
  ja: {
    rot13: {
      name: 'ROT13',
      category: '単一換字式暗号',
      description: 'ラテン文字・数字・ASCII文字を一定数シフトします。',
      fields: { variant: 'バリエーション' },
      options: {
        variant: {
          rot13: 'ROT13 (英字 A–Z)',
          rot5: 'ROT5 (数字 0–9)',
          rot18: 'ROT18 (英字 + 数字)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: 'エニグマ暗号機',
      category: '暗号機',
      description: 'ダブルステッピング、リフレクター、プラグボードを備えたローター暗号機。',
      fields: {
        model: 'モデル',
        rotor4: '第4ローター (M4)',
        rotor1: '左ローター',
        rotor2: '中ローター',
        rotor3: '右ローター',
        reflector: 'リフレクター',
        pos4: '第4開始位置 (M4)',
        pos1: '左開始位置',
        pos2: '中開始位置',
        pos3: '右開始位置',
        ring4: '第4リング (M4)',
        ring1: '左リング',
        ring2: '中リング',
        ring3: '右リング',
        plugboard: 'プラグボード (最大10組)',
        foreignChars: '対象外文字',
        caseMode: '大文字・小文字',
      },
      options: {
        foreignChars: { keep: 'そのまま残す', ignore: '無視する' },
        caseMode: { maintain: '維持', uppercase: '大文字化' },
      },
    },
    'affine-cipher': {
      name: 'アフィン暗号',
      category: '単一換字式暗号',
      description: '単一換字式暗号 E(x) = (a·x + b) mod 26。',
      fields: { a: '乗数 (a)', b: 'シフト (b)' },
    },
    'bifid-cipher': {
      name: 'ビフィド暗号',
      category: 'ポリュビオスの方陣',
      description: '座標を分割・再結合するポリュビオス方陣暗号。',
      fields: {
        keyword: 'キーワード',
        period: '周期 (0 = 全文)',
        alphabet: 'ポリュビオス文字表 (25文字)',
        nonLetters: '非英字',
      },
      options: { nonLetters: { keep: 'そのまま残す', ignore: '無視する' } },
    },
    'bacon-cipher': {
      name: 'ベーコン暗号',
      category: '単一換字式暗号',
      description: '2種類の記号で各文字を5文字の2進コードに変換します。',
      fields: { variant: 'アルファベット種別', symbolMode: '記号 (A / B)' },
      options: { variant: { '26': '26文字', '24': '24文字 (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: '現代暗号',
      description: '対称ストリーム暗号（RC4-dropN 対応）。',
      securityNotice: 'RC4は暗号学的に脆弱です。学習目的のみでご使用ください。',
      fields: { key: '鍵', keyFormat: '鍵形式', drop: '先頭Nバイト破棄 (RC4-drop)' },
      options: { keyFormat: { text: 'テキスト', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: 'テキスト → Hex',
      category: 'エンコーディング',
      description: 'UTF-8テキストやバイト列を16進数に変換します。',
      fields: { uppercase: '大文字Hex', spaced: 'スペース区切り' },
    },
    'text-to-base64': {
      name: 'テキスト → Base64',
      category: 'エンコーディング',
      description: 'UTF-8テキストやバイト列をBase64にエンコードします。',
    },
    'bytes-inspector': {
      name: 'バイトインスペクター',
      category: 'エンコーディング',
      description: 'バイト長とHexプレビューを表示するパススルー検査ツール。',
    },
  },
  zh: {
    rot13: {
      name: 'ROT13',
      category: '简单替换密码',
      description: '按固定偏移量旋转拉丁字母、数字或 ASCII 字符。',
      fields: { variant: '变体' },
      options: {
        variant: {
          rot13: 'ROT13 (字母 A–Z)',
          rot5: 'ROT5 (数字 0–9)',
          rot18: 'ROT18 (字母 + 数字)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: '恩尼格玛密码机',
      category: '机械密码机',
      description: '支持双步进、反射器和接线板的机电式转子密码机。',
      fields: {
        model: '型号',
        rotor4: '第4转子 (M4)',
        rotor1: '左转子',
        rotor2: '中转子',
        rotor3: '右转子',
        reflector: '反射器',
        pos4: '第4初始位置 (M4)',
        pos1: '左初始位置',
        pos2: '中初始位置',
        pos3: '右初始位置',
        ring4: '第4环设置 (M4)',
        ring1: '左环设置',
        ring2: '中环设置',
        ring3: '右环设置',
        plugboard: '接线板配对 (最多10组)',
        foreignChars: '非字母字符',
        caseMode: '大小写',
      },
      options: {
        foreignChars: { keep: '原样保留', ignore: '忽略' },
        caseMode: { maintain: '保持原样', uppercase: '转为大写' },
      },
    },
    'affine-cipher': {
      name: '仿射密码',
      category: '简单替换密码',
      description: '单表替换密码 E(x) = (a·x + b) mod 26。',
      fields: { a: '乘数 (a)', b: '偏移 (b)' },
    },
    'bifid-cipher': {
      name: 'Bifid 双密码',
      category: '波利比奥斯方阵',
      description: '拆分并重组坐标的分数化波利比奥斯方阵密码。',
      fields: {
        keyword: '关键词',
        period: '周期 (0 = 全文)',
        alphabet: '波利比奥斯字母表 (25字符)',
        nonLetters: '非字母',
      },
      options: { nonLetters: { keep: '原位保留', ignore: '忽略' } },
    },
    'bacon-cipher': {
      name: '培根密码',
      category: '简单替换密码',
      description: '使用两种符号将每个字母编码为 5 位二进制代码。',
      fields: { variant: '字母表变体', symbolMode: '符号 (A / B)' },
      options: { variant: { '26': '26字母', '24': '24字母 (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: '现代密码学',
      description: '对称流密码（支持 RC4-dropN 丢弃初始字节）。',
      securityNotice: 'RC4 已被密码学攻破，仅供学习使用。',
      fields: { key: '密钥', keyFormat: '密钥格式', drop: '丢弃前 N 字节 (RC4-drop)' },
      options: { keyFormat: { text: '文本', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: '文本转 Hex',
      category: '编码',
      description: '将 UTF-8 文本或字节转换为十六进制表示。',
      fields: { uppercase: '大写 Hex', spaced: '空格分隔' },
    },
    'text-to-base64': {
      name: '文本转 Base64',
      category: '编码',
      description: '将 UTF-8 文本或字节编码为 Base64。',
    },
    'bytes-inspector': {
      name: '字节检查器',
      category: '编码',
      description: '显示字节长度和十六进制预览的透传检查器。',
    },
  },
  fr: {
    rot13: {
      name: 'ROT13',
      category: 'Substitution simple',
      description: 'Décale les lettres latines, chiffres ou caractères ASCII d’un pas fixe.',
      fields: { variant: 'Variante' },
      options: {
        variant: {
          rot13: 'ROT13 (Lettres A–Z)',
          rot5: 'ROT5 (Chiffres 0–9)',
          rot18: 'ROT18 (Lettres + Chiffres)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: 'Machine Enigma',
      category: 'Machines à chiffrer',
      description: 'Chiffreur électromécanique à rotors avec double-pas, réflecteurs et tableau de connexions.',
      fields: {
        model: 'Modèle',
        rotor4: '4e Rotor (M4)',
        rotor1: 'Rotor gauche',
        rotor2: 'Rotor central',
        rotor3: 'Rotor droit',
        reflector: 'Réflecteur',
        pos4: 'Pos. initiale 4e (M4)',
        pos1: 'Pos. initiale gauche',
        pos2: 'Pos. initiale centre',
        pos3: 'Pos. initiale droite',
        ring4: '4e Bague (M4)',
        ring1: 'Bague gauche',
        ring2: 'Bague centrale',
        ring3: 'Bague droite',
        plugboard: 'Fiches (max 10 paires)',
        foreignChars: 'Caractères étrangers',
        caseMode: 'Casse',
      },
      options: {
        foreignChars: { keep: 'Conserver', ignore: 'Ignorer' },
        caseMode: { maintain: 'Maintenir', uppercase: 'Majuscules' },
      },
    },
    'affine-cipher': {
      name: 'Chiffre Affine',
      category: 'Substitution simple',
      description: 'Substitution monoalphabétique E(x) = (a·x + b) mod 26.',
      fields: { a: 'Multiplicateur (a)', b: 'Décalage (b)' },
    },
    'bifid-cipher': {
      name: 'Chiffre Bifide',
      category: 'Carré de Polybe',
      description: 'Chiffre du carré de Polybe fractionnant et recombinant les coordonnées.',
      fields: {
        keyword: 'Mot-clé',
        period: 'Période (0 = tout le message)',
        alphabet: 'Alphabet Polybe (25 car.)',
        nonLetters: 'Non-lettres',
      },
      options: { nonLetters: { keep: 'Conserver sur place', ignore: 'Ignorer' } },
    },
    'bacon-cipher': {
      name: 'Chiffre de Bacon',
      category: 'Substitution simple',
      description: 'Encode chaque lettre en un code binaire à 5 caractères avec deux symboles.',
      fields: { variant: 'Variante d’alphabet', symbolMode: 'Symboles (A / B)' },
      options: { variant: { '26': '26 lettres', '24': '24 lettres (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: 'Cryptographie moderne',
      description: 'Chiffrement par flot symétrique (avec option RC4-dropN).',
      securityNotice: 'RC4 est cryptographiquement cassé, à utiliser uniquement pour apprendre.',
      fields: { key: 'Clé', keyFormat: 'Format de clé', drop: 'Ignorer N octets (RC4-drop)' },
      options: { keyFormat: { text: 'Texte', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: 'Texte vers Hex',
      category: 'Encodage',
      description: 'Convertit du texte UTF-8 ou des octets en hexadécimal.',
      fields: { uppercase: 'Hex majuscules', spaced: 'Séparé par espaces' },
    },
    'text-to-base64': {
      name: 'Texte vers Base64',
      category: 'Encodage',
      description: 'Encode du texte UTF-8 ou des octets en Base64.',
    },
    'bytes-inspector': {
      name: 'Inspecteur d’Octets',
      category: 'Encodage',
      description: 'Inspecteur transparent affichant la taille en octets et l’aperçu hex.',
    },
  },
  de: {
    rot13: {
      name: 'ROT13',
      category: 'Einfache Substitution',
      description: 'Rotiert lateinische Buchstaben, Ziffern oder ASCII-Zeichen um einen festen Versatz.',
      fields: { variant: 'Variante' },
      options: {
        variant: {
          rot13: 'ROT13 (Buchstaben A–Z)',
          rot5: 'ROT5 (Ziffern 0–9)',
          rot18: 'ROT18 (Buchstaben + Ziffern)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: 'Enigma-Maschine',
      category: 'Chiffriermaschinen',
      description: 'Elektromechanische Rotor-Chiffre mit Doppelschritt, Umkehrwalzen und Steckerbrett.',
      fields: {
        model: 'Modell',
        rotor4: '4. Walze (M4)',
        rotor1: 'Linke Walze',
        rotor2: 'Mittlere Walze',
        rotor3: 'Rechte Walze',
        reflector: 'Umkehrwalze',
        pos4: '4. Startpos. (M4)',
        pos1: 'Linke Startpos.',
        pos2: 'Mittlere Startpos.',
        pos3: 'Rechte Startpos.',
        ring4: '4. Ring (M4)',
        ring1: 'Linker Ring',
        ring2: 'Mittlerer Ring',
        ring3: 'Rechter Ring',
        plugboard: 'Steckerpaare (max. 10)',
        foreignChars: 'Fremdzeichen',
        caseMode: 'Groß-/Kleinschreibung',
      },
      options: {
        foreignChars: { keep: 'Beibehalten', ignore: 'Ignorieren' },
        caseMode: { maintain: 'Beibehalten', uppercase: 'Großbuchstaben' },
      },
    },
    'affine-cipher': {
      name: 'Affine Chiffre',
      category: 'Einfache Substitution',
      description: 'Monoalphabetische Substitution E(x) = (a·x + b) mod 26.',
      fields: { a: 'Multiplikator (a)', b: 'Verschiebung (b)' },
    },
    'bifid-cipher': {
      name: 'Bifid-Chiffre',
      category: 'Polybios-Quadrat',
      description: 'Fraktionierende Polybios-Quadrat-Chiffre.',
      fields: {
        keyword: 'Schlüsselwort',
        period: 'Periode (0 = ganze Nachricht)',
        alphabet: 'Polybios-Alphabet (25 Zeichen)',
        nonLetters: 'Nicht-Buchstaben',
      },
      options: { nonLetters: { keep: 'Beibehalten', ignore: 'Ignorieren' } },
    },
    'bacon-cipher': {
      name: 'Bacon-Chiffre',
      category: 'Einfache Substitution',
      description: 'Kodiert jeden Buchstaben als 5-stelligen Binärcode mit zwei Symbolen.',
      fields: { variant: 'Alphabet-Variante', symbolMode: 'Symbole (A / B)' },
      options: { variant: { '26': '26 Buchstaben', '24': '24 Buchstaben (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: 'Moderne Kryptographie',
      description: 'Symmetrische Stromchiffre (mit optionalem RC4-dropN).',
      securityNotice: 'RC4 ist kryptographisch gebrochen, nur zu Lernzwecken verwenden.',
      fields: { key: 'Schlüssel', keyFormat: 'Schlüsselformat', drop: 'N Bytes verwerfen (RC4-drop)' },
      options: { keyFormat: { text: 'Text', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: 'Text zu Hex',
      category: 'Kodierung',
      description: 'Konvertiert UTF-8-Text oder Bytes in Hexadezimaldarstellung.',
      fields: { uppercase: 'Großbuchstaben-Hex', spaced: 'Mit Leerzeichen' },
    },
    'text-to-base64': {
      name: 'Text zu Base64',
      category: 'Kodierung',
      description: 'Kodiert UTF-8-Text oder Bytes als Base64.',
    },
    'bytes-inspector': {
      name: 'Byte-Inspektor',
      category: 'Kodierung',
      description: 'Zeigt Bytelänge und Hex-Vorschau an.',
    },
  },
  pt: {
    rot13: {
      name: 'ROT13',
      category: 'Substituição simples',
      description: 'Rotaciona letras latinas, dígitos ou caracteres ASCII por um deslocamento fixo.',
      fields: { variant: 'Variante' },
      options: {
        variant: {
          rot13: 'ROT13 (Letras A–Z)',
          rot5: 'ROT5 (Dígitos 0–9)',
          rot18: 'ROT18 (Letras + Dígitos)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: 'Máquina Enigma',
      category: 'Máquinas de cifra',
      description: 'Cifra eletromecânica de rotores com passo duplo, refletores e painel de conexões.',
      fields: {
        model: 'Modelo',
        rotor4: '4.º Rotor (M4)',
        rotor1: 'Rotor esquerdo',
        rotor2: 'Rotor central',
        rotor3: 'Rotor direito',
        reflector: 'Refletor',
        pos4: 'Pos. inicial 4.º (M4)',
        pos1: 'Pos. inicial esq.',
        pos2: 'Pos. inicial cen.',
        pos3: 'Pos. inicial dir.',
        ring4: '4.º Anel (M4)',
        ring1: 'Anel esq.',
        ring2: 'Anel cen.',
        ring3: 'Anel dir.',
        plugboard: 'Pares do painel (máx. 10)',
        foreignChars: 'Caracteres estrangeiros',
        caseMode: 'Maiúsculas/minúsculas',
      },
      options: {
        foreignChars: { keep: 'Manter como está', ignore: 'Ignorar' },
        caseMode: { maintain: 'Manter', uppercase: 'Maiúsculas' },
      },
    },
    'affine-cipher': {
      name: 'Cifra Afim',
      category: 'Substituição simples',
      description: 'Substituição monoalfabética E(x) = (a·x + b) mod 26.',
      fields: { a: 'Multiplicador (a)', b: 'Deslocamento (b)' },
    },
    'bifid-cipher': {
      name: 'Cifra Bífida',
      category: 'Quadrado de Políbio',
      description: 'Cifra de quadrado de Políbio fracionada que divide e recombina coordenadas.',
      fields: {
        keyword: 'Palavra-chave',
        period: 'Período (0 = mensagem inteira)',
        alphabet: 'Alfabeto Políbio (25 car.)',
        nonLetters: 'Não-letras',
      },
      options: { nonLetters: { keep: 'Manter no lugar', ignore: 'Ignorar' } },
    },
    'bacon-cipher': {
      name: 'Cifra de Bacon',
      category: 'Substituição simples',
      description: 'Codifica cada letra em um código binário de 5 caracteres com dois símbolos.',
      fields: { variant: 'Variante de alfabeto', symbolMode: 'Símbolos (A / B)' },
      options: { variant: { '26': '26 letras', '24': '24 letras (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: 'Criptografia moderna',
      description: 'Cifra de fluxo simétrica (com descarte opcional RC4-dropN).',
      securityNotice: 'RC4 está criptograficamente quebrado; use apenas para aprendizado.',
      fields: { key: 'Chave', keyFormat: 'Formato da chave', drop: 'Descartar N bytes (RC4-drop)' },
      options: { keyFormat: { text: 'Texto', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: 'Texto para Hex',
      category: 'Codificação',
      description: 'Converte texto UTF-8 ou bytes em representação hexadecimal.',
      fields: { uppercase: 'Hex em maiúsculas', spaced: 'Separado por espaços' },
    },
    'text-to-base64': {
      name: 'Texto para Base64',
      category: 'Codificação',
      description: 'Codifica texto UTF-8 ou bytes em Base64.',
    },
    'bytes-inspector': {
      name: 'Inspetor de Bytes',
      category: 'Codificação',
      description: 'Inspetor transparente que exibe tamanho em bytes e prévia hex.',
    },
  },
  ko: {
    rot13: {
      name: 'ROT13',
      category: '단순 치환 암호',
      description: '라틴 문자, 숫자 또는 ASCII 문자를 고정된 간격만큼 회전합니다.',
      fields: { variant: '변형' },
      options: {
        variant: {
          rot13: 'ROT13 (문자 A–Z)',
          rot5: 'ROT5 (숫자 0–9)',
          rot18: 'ROT18 (문자 + 숫자)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: '에니그마 기계',
      category: '암호 기계',
      description: '더블 스텝, 반사판, 플러그보드를 갖춘 전기기계식 로터 암호기.',
      fields: {
        model: '모델',
        rotor4: '4번 로터 (M4)',
        rotor1: '왼쪽 로터',
        rotor2: '가운데 로터',
        rotor3: '오른쪽 로터',
        reflector: '반사판',
        pos4: '4번 시작 위치 (M4)',
        pos1: '왼쪽 시작 위치',
        pos2: '가운데 시작 위치',
        pos3: '오른쪽 시작 위치',
        ring4: '4번 링 (M4)',
        ring1: '왼쪽 링',
        ring2: '가운데 링',
        ring3: '오른쪽 링',
        plugboard: '플러그보드 쌍 (최대 10)',
        foreignChars: '외래 문자',
        caseMode: '대소문자',
      },
      options: {
        foreignChars: { keep: '그대로 유지', ignore: '무시' },
        caseMode: { maintain: '유지', uppercase: '대문자' },
      },
    },
    'affine-cipher': {
      name: '아핀 암호',
      category: '단순 치환 암호',
      description: '단일 알파벳 치환 E(x) = (a·x + b) mod 26.',
      fields: { a: '승수 (a)', b: '이동 (b)' },
    },
    'bifid-cipher': {
      name: '비피드 암호',
      category: '폴리비우스 사각형',
      description: '좌표를 분리하고 재결합하는 분획 폴리비우스 사각형 암호.',
      fields: {
        keyword: '키워드',
        period: '주기 (0 = 전체 메시지)',
        alphabet: '폴리비우스 알파벳 (25자)',
        nonLetters: '비문자',
      },
      options: { nonLetters: { keep: '제자리에 유지', ignore: '무시' } },
    },
    'bacon-cipher': {
      name: '베이컨 암호',
      category: '단순 치환 암호',
      description: '두 기호를 사용하여 각 문자를 5자리 이진 코드로 인코딩합니다.',
      fields: { variant: '알파벳 변형', symbolMode: '기호 (A / B)' },
      options: { variant: { '26': '26자', '24': '24자 (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: '현대 암호학',
      description: '대칭 스트림 암호 (선택적 RC4-dropN 지원).',
      securityNotice: 'RC4는 암호학적으로 해독되었습니다. 학습용으로만 사용하세요.',
      fields: { key: '키', keyFormat: '키 형식', drop: 'N바이트 버리기 (RC4-drop)' },
      options: { keyFormat: { text: '텍스트', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: '텍스트 → Hex',
      category: '인코딩',
      description: 'UTF-8 텍스트 또는 바이트를 16진수로 변환합니다.',
      fields: { uppercase: '대문자 Hex', spaced: '공백 구분' },
    },
    'text-to-base64': {
      name: '텍스트 → Base64',
      category: '인코딩',
      description: 'UTF-8 텍스트 또는 바이트를 Base64로 인코딩합니다.',
    },
    'bytes-inspector': {
      name: '바이트 검사기',
      category: '인코딩',
      description: '바이트 길이와 16진수 미리보기를 보여주는 검사기.',
    },
  },
  it: {
    rot13: {
      name: 'ROT13',
      category: 'Sostituzione semplice',
      description: 'Ruota lettere latine, cifre o caratteri ASCII di un offset fisso.',
      fields: { variant: 'Variante' },
      options: {
        variant: {
          rot13: 'ROT13 (Lettere A–Z)',
          rot5: 'ROT5 (Cifre 0–9)',
          rot18: 'ROT18 (Lettere + Cifre)',
          rot47: 'ROT47 (ASCII 33–126)',
        },
      },
    },
    'enigma-machine': {
      name: 'Macchina Enigma',
      category: 'Macchine cifranti',
      description: 'Cifrario elettromeccanico a rotori con doppio passo, riflettori e pannello a prese.',
      fields: {
        model: 'Modello',
        rotor4: '4° Rotore (M4)',
        rotor1: 'Rotore sinistro',
        rotor2: 'Rotore centrale',
        rotor3: 'Rotore destro',
        reflector: 'Riflettore',
        pos4: 'Pos. iniziale 4° (M4)',
        pos1: 'Pos. iniziale sin.',
        pos2: 'Pos. iniziale cen.',
        pos3: 'Pos. iniziale des.',
        ring4: '4° Anello (M4)',
        ring1: 'Anello sin.',
        ring2: 'Anello cen.',
        ring3: 'Anello des.',
        plugboard: 'Coppie prese (max 10)',
        foreignChars: 'Caratteri estranei',
        caseMode: 'Maiuscole/minuscole',
      },
      options: {
        foreignChars: { keep: 'Mantieni', ignore: 'Ignora' },
        caseMode: { maintain: 'Mantieni', uppercase: 'Maiuscole' },
      },
    },
    'affine-cipher': {
      name: 'Cifrario Affine',
      category: 'Sostituzione semplice',
      description: 'Sostituzione monoalfabetica E(x) = (a·x + b) mod 26.',
      fields: { a: 'Moltiplicatore (a)', b: 'Scorrimento (b)' },
    },
    'bifid-cipher': {
      name: 'Cifrario Bifido',
      category: 'Quadrato di Polibio',
      description: 'Cifrario del quadrato di Polibio a frazionamento che separa e ricombina le coordinate.',
      fields: {
        keyword: 'Parola chiave',
        period: 'Periodo (0 = intero messaggio)',
        alphabet: 'Alfabeto Polibio (25 car.)',
        nonLetters: 'Non-lettere',
      },
      options: { nonLetters: { keep: 'Mantieni al posto', ignore: 'Ignora' } },
    },
    'bacon-cipher': {
      name: 'Cifrario di Bacone',
      category: 'Sostituzione semplice',
      description: 'Codifica ogni lettera in un codice binario a 5 caratteri con due simboli.',
      fields: { variant: 'Variante alfabeto', symbolMode: 'Simboli (A / B)' },
      options: { variant: { '26': '26 lettere', '24': '24 lettere (I=J, U=V)' } },
    },
    rc4: {
      name: 'RC4',
      category: 'Crittografia moderna',
      description: 'Cifrario a flusso simmetrico (con scarto opzionale RC4-dropN).',
      securityNotice: 'RC4 è crittograficamente violato, usare solo per studio.',
      fields: { key: 'Chiave', keyFormat: 'Formato chiave', drop: 'Scarta N byte (RC4-drop)' },
      options: { keyFormat: { text: 'Testo', hex: 'Hex', base64: 'Base64' } },
    },
    'text-to-hex': {
      name: 'Testo in Hex',
      category: 'Codifica',
      description: 'Converte testo UTF-8 o byte in rappresentazione esadecimale.',
      fields: { uppercase: 'Hex maiuscolo', spaced: 'Separato da spazi' },
    },
    'text-to-base64': {
      name: 'Testo in Base64',
      category: 'Codifica',
      description: 'Codifica testo UTF-8 o byte in Base64.',
    },
    'bytes-inspector': {
      name: 'Ispettore Byte',
      category: 'Codifica',
      description: 'Ispettore passante che mostra lunghezza in byte e anteprima hex.',
    },
  },
};

export function getLocalizedEncoderMeta<
  T extends {
    id: string;
    name: string;
    category: string;
    description: string;
    explainer: string;
    securityNotice?: string;
  },
>(lang: Lang, meta: T): T {
  if (lang === 'en') return meta;
  const tr = ENCODER_TEXTS[lang]?.[meta.id];
  if (!tr) return meta;
  return {
    ...meta,
    name: tr.name ?? meta.name,
    category: tr.category ?? meta.category,
    description: tr.description ?? meta.description,
    explainer: tr.explainer ?? meta.explainer,
    securityNotice: tr.securityNotice ?? meta.securityNotice,
  };
}

export function getLocalizedFieldLabel(
  lang: Lang,
  encoderId: string,
  fieldKey: string,
  fallback: string,
): string {
  if (lang === 'en') return fallback;
  return ENCODER_TEXTS[lang]?.[encoderId]?.fields?.[fieldKey] ?? fallback;
}

export function getLocalizedOptionLabel(
  lang: Lang,
  encoderId: string,
  fieldKey: string,
  optionValue: string,
  fallback: string,
): string {
  if (lang === 'en') return fallback;
  return ENCODER_TEXTS[lang]?.[encoderId]?.options?.[fieldKey]?.[optionValue] ?? fallback;
}

export function getLocalizedCategory(lang: Lang, category: string): string {
  if (lang === 'en') return category;
  const map = ENCODER_TEXTS[lang];
  if (!map) return category;
  for (const entry of Object.values(map)) {
    // match English category if needed via known mapping
  }
  const catMap: Record<Exclude<Lang, 'en'>, Record<string, string>> = {
    es: {
      'Simple substitution': 'Sustitución simple',
      'Cipher machines': 'Máquinas de cifrado',
      'Polybius square': 'Cuadrado de Polibio',
      'Modern cryptography': 'Criptografía moderna',
      Encoding: 'Codificación',
    },
    ja: {
      'Simple substitution': '単一換字式暗号',
      'Cipher machines': '暗号機',
      'Polybius square': 'ポリュビオスの方陣',
      'Modern cryptography': '現代暗号',
      Encoding: 'エンコーディング',
    },
    zh: {
      'Simple substitution': '简单替换密码',
      'Cipher machines': '机械密码机',
      'Polybius square': '波利比奥斯方阵',
      'Modern cryptography': '现代密码学',
      Encoding: '编码',
    },
    fr: {
      'Simple substitution': 'Substitution simple',
      'Cipher machines': 'Machines à chiffrer',
      'Polybius square': 'Carré de Polybe',
      'Modern cryptography': 'Cryptographie moderne',
      Encoding: 'Encodage',
    },
    de: {
      'Simple substitution': 'Einfache Substitution',
      'Cipher machines': 'Chiffriermaschinen',
      'Polybius square': 'Polybios-Quadrat',
      'Modern cryptography': 'Moderne Kryptographie',
      Encoding: 'Kodierung',
    },
    pt: {
      'Simple substitution': 'Substituição simples',
      'Cipher machines': 'Máquinas de cifra',
      'Polybius square': 'Quadrado de Políbio',
      'Modern cryptography': 'Criptografia moderna',
      Encoding: 'Codificação',
    },
    ko: {
      'Simple substitution': '단순 치환 암호',
      'Cipher machines': '암호 기계',
      'Polybius square': '폴리비우스 사각형',
      'Modern cryptography': '현대 암호학',
      Encoding: '인코딩',
    },
    it: {
      'Simple substitution': 'Sostituzione semplice',
      'Cipher machines': 'Macchine cifranti',
      'Polybius square': 'Quadrato di Polibio',
      'Modern cryptography': 'Crittografia moderna',
      Encoding: 'Codifica',
    },
  };
  return catMap[lang]?.[category] ?? category;
}
