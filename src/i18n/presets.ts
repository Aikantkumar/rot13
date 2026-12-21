import { TOOL_PRESETS, type ToolPreset } from '../store/presets';
import type { Lang } from './ui';

export interface LocalizedPresetFields {
  name: string;
  category: string;
  title: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  explainer: {
    whatItIs: string;
    history: string;
    howItWorks: string;
    securityNote: string;
  };
  settingsNote: string;
}

const PRESET_TRANSLATIONS: Record<Exclude<Lang, 'en'>, Record<string, LocalizedPresetFields>> = {
  es: {
    rot13: {
      name: 'ROT13',
      category: 'Sustitución simple',
      title: 'Codificador y Decodificador ROT 13 — Traductor ROT13 Online Gratis | rot-13.com',
      metaDescription:
        'Codifica y decodifica ROT 13 al instante con nuestro traductor ROT13 online gratuito. Soporta cifrado y descifrado ROT13, ROT5, ROT18 y ROT47 — 100% en tu navegador.',
      keywords:
        'rot 13, rot13, traductor rot13, codificador rot13, decodificador rot13, cifrado rot13 online, rot13 cifrar descifrar, cifrado césar',
      h1: 'Codificador y Decodificador ROT 13 — Traductor ROT13 Online',
      explainer: {
        whatItIs:
          'ROT13 («rotar 13 posiciones») es un cifrado por sustitución que reemplaza cada letra latina por la letra situada 13 posiciones después en el alfabeto.',
        history:
          'Popularizado en los grupos de noticias Usenet a principios de los años 80 (especialmente en net.jokes), ROT13 se usaba para ocultar chistes, soluciones de acertijos y spoilers.',
        howItWorks:
          'Como el alfabeto inglés tiene 26 letras, rotar 13 posiciones es su propio inverso: aplicar ROT13 dos veces devuelve el texto original, conservando mayúsculas y símbolos.',
        securityNote:
          'ROT13 no ofrece ninguna seguridad criptográfica. Es puramente un mecanismo de ofuscación para spoilers, acertijos y fines educativos.',
      },
      settingsNote: 'Variante: ROT13 (Letras A–Z)',
    },
    'enigma-machine': {
      name: 'Máquina Enigma',
      category: 'Máquinas de cifrado',
      title: 'Simulador Máquina Enigma (I, M3, M4) — Codificador y Decodificador Online | rot-13.com',
      metaDescription:
        'Cifra y descifra con la Máquina Enigma online. Simulador auténtico Enigma I, M3 y M4 con rotores, reflector y clavijero — 100% en tu navegador.',
      keywords:
        'máquina enigma, simulador enigma, cifrado enigma online, decodificador enigma, enigma i m3 m4, cifrado de rotores',
      h1: 'Máquina Enigma — Codificador y Decodificador Online',
      explainer: {
        whatItIs:
          'Máquina de cifrado electromecánica de rotores que mezcla las letras mediante un panel de conexiones (clavijero), ruedas cableadas giratorias y un reflector.',
        history:
          'Patentada por Arthur Scherbius en 1918 y descifrada por criptoanalistas polacos y británicos (Marian Rejewski, Alan Turing y Bletchley Park) durante la Segunda Guerra Mundial.',
        howItWorks:
          'Cada pulsación avanza el rotor derecho (activando el paso del rotor central y el doble paso auténtico), dirige la corriente por el clavijero, rotores, reflector y de vuelta. Gracias al reflector, cifrar y descifrar son idénticos.',
        securityNote:
          'Históricamente vulnerada porque el reflector nunca mapea una letra consigo misma y por la reutilización de claves. Úsala para estudio histórico y acertijos.',
      },
      settingsNote: 'Enigma I · Rotores I-II-III · Reflector B · Anillos AAA · Posiciones AAA',
    },
    'affine-cipher': {
      name: 'Cifrado Afín',
      category: 'Sustitución simple',
      title: 'Codificador y Decodificador Cifrado Afín — Herramienta Ax+B Mod 26 | rot-13.com',
      metaDescription:
        'Codificador y decodificador online gratuito del cifrado afín. Cifra y descifra con E(x) = (ax + b) mod 26, inverso modular automático y validación coprima.',
      keywords:
        'cifrado afín, codificador cifrado afín, decodificador cifrado afín, fórmula ax+b mod 26, inverso modular',
      h1: 'Codificador y Decodificador Cifrado Afín — Herramienta Ax+B Mod 26',
      explainer: {
        whatItIs:
          'Un cifrado por sustitución monoalfabética que asigna cada letra x (0–25) mediante la fórmula lineal modular E(x) = (a·x + b) mod 26.',
        history:
          'El cifrado afín generaliza tanto el cifrado César (cuando a = 1) como el cifrado Atbash (cuando a = 25, b = 25).',
        howItWorks:
          'Para garantizar que el descifrado sea único, el multiplicador a debe ser coprimo con 26 (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25). El descifrado multiplica por el inverso modular de a.',
        securityNote:
          'Con solo 12 × 26 = 312 claves posibles, el cifrado afín se rompe fácilmente por fuerza bruta o análisis de frecuencias.',
      },
      settingsNote: 'Multiplicador a = 5, Desplazamiento b = 8',
    },
    'bifid-cipher': {
      name: 'Cifrado Bífido',
      category: 'Cuadrado de Polibio',
      title: 'Codificador y Decodificador Cifrado Bífido — Herramienta Online | rot-13.com',
      metaDescription:
        'Cifra y descifra con el cifrado bífido online. Soporta palabras clave personalizadas, agrupación por período y cuadrado de Polibio 5×5 — 100% en tu navegador.',
      keywords:
        'cifrado bífido, decodificador bífido, codificador bífido, cuadrado de polibio, delastelle, cifrado por fraccionamiento',
      h1: 'Codificador y Decodificador Cifrado Bífido — Herramienta Online',
      explainer: {
        whatItIs:
          'Un cifrado fraccionado de sustitución y transposición que convierte letras en coordenadas de un cuadrado de Polibio 5×5 e intercala filas y columnas.',
        history:
          'Inventado alrededor de 1901 por el criptógrafo francés Félix Delastelle, quien también diseñó los cifrados Trífido y Cuatro Cuadrados.',
        howItWorks:
          'Cada letra se reemplaza por su par (fila, columna). Dentro de cada bloque de Período, se escriben primero todas las filas y luego todas las columnas, reagrupándolas en nuevas coordenadas.',
        securityNote:
          'El fraccionamiento difumina las frecuencias de letras individuales, haciéndolo más fuerte que la sustitución simple, aunque vulnerable al criptoanálisis moderno.',
      },
      settingsNote: 'Cuadrado 5×5 predeterminado (I/J combinadas) · Período 5',
    },
    'bacon-cipher': {
      name: 'Cifrado de Bacon',
      category: 'Sustitución simple',
      title: 'Codificador y Decodificador Cifrado de Bacon — Traductor Online | rot-13.com',
      metaDescription:
        'Codifica y decodifica texto con el cifrado de Bacon online. Soporta variantes de 24 y 26 letras y símbolos A/B o 0/1 — 100% en tu navegador.',
      keywords:
        'cifrado de bacon, decodificador bacon, codificador bacon, cifrado biliteral francis bacon, esteganografía',
      h1: 'Codificador y Decodificador Cifrado de Bacon — Traductor Online',
      explainer: {
        whatItIs:
          'Un cifrado esteganográfico por sustitución que codifica cada letra en un código binario de 5 caracteres usando dos símbolos distintos (A/B o 0/1).',
        history:
          'Creado por Sir Francis Bacon en 1605 para ocultar mensajes secretos dentro de textos impresos normales alternando entre dos tipografías.',
        howItWorks:
          'Cada letra corresponde a su índice de 5 bits (0–25 en la variante de 26 letras, o 0–23 con I=J y U=V en la clásica de 24). Al decodificar se ignoran los espacios.',
        securityNote:
          'El cifrado de Bacon es una codificación sin clave secreta: cualquiera que conozca el mapeo puede decodificarlo de inmediato.',
      },
      settingsNote: 'Variante de 26 letras · Símbolos A / B',
    },
    rc4: {
      name: 'Cifrado de Flujo RC4',
      category: 'Criptografía moderna',
      title: 'Codificador y Decodificador RC4 — Herramienta Stream Cipher Online | rot-13.com',
      metaDescription:
        'Cifra y descifra con el cifrado de flujo RC4 online. Soporta claves en Texto, Hex y Base64, RC4-dropN y salida Hex/Base64 — 100% en tu navegador.',
      keywords:
        'cifrado rc4, rc4 online, decodificador rc4, codificador rc4, rc4 stream cipher, rc4-dropn, rivest cipher 4',
      h1: 'Codificador y Decodificador RC4 — Herramienta Online',
      explainer: {
        whatItIs:
          'RC4 (Rivest Cipher 4) es un cifrado de flujo simétrico orientado a bytes que aplica XOR entre los bytes del texto plano y un flujo de clave pseudoaleatorio.',
        history:
          'Diseñado por Ron Rivest en 1987 para RSA Security y usado ampliamente en WEP, los primeros SSL/TLS y cifrado PDF antes de descubrirse sus debilidades.',
        howItWorks:
          'El algoritmo KSA inicializa una permutación de 256 bytes a partir de una clave de 1–256 bytes, y el PRGA genera el flujo de clave. RC4-dropN descarta los primeros N bytes.',
        securityNote:
          'RC4 está criptográficamente roto (sesgos iniciales y ataques Fluhrer–Mantin–Shamir) y prohibido en TLS moderno. Úsalo solo para aprendizaje.',
      },
      settingsNote: 'Clave: "Key" (Texto) · drop 0 · Salida Hex',
    },
  },
  ja: {
    rot13: {
      name: 'ROT13',
      category: '単一換字式暗号',
      title: 'ROT13 エンコーダー・デコーダー — 無料オンライン ROT13 変換ツール | rot-13.com',
      metaDescription:
        '無料のオンラインROT13変換ツールでROT13を即座に暗号化・復号。ROT13・ROT5・ROT18・ROT47に対応し、すべてブラウザ内で完結します。',
      keywords: 'rot13, rot 13, rot13 変換, rot13 エンコード, rot13 デコード, シーザー暗号, 文字置換暗号',
      h1: 'ROT13 エンコーダー・デコーダー — オンライン変換ツール',
      explainer: {
        whatItIs:
          'ROT13（13文字回転）は、ラテン文字をアルファベット上で13文字後ろの文字に置き換える換字式暗号です。',
        history:
          '1980年代初頭のUsenetニュースグループ（特にnet.jokes）で広まり、ネタバレやパズルの解答を隠すために使われました。',
        howItWorks:
          '英語のアルファベットは26文字あるため、13文字のシフトはそれ自体が逆変換になります。ROT13を2回適用すると元のテキストに戻り、大文字・小文字や記号は保持されます。',
        securityNote:
          'ROT13に暗号学的な安全性はありません。ネタバレ防止、パズル、教育用パイプライン向けの難読化手法です。',
      },
      settingsNote: 'バリエーション: ROT13 (英字 A–Z)',
    },
    'enigma-machine': {
      name: 'エニグマ暗号機',
      category: '暗号機',
      title: 'エニグマ暗号機シミュレーター (I, M3, M4) — オンライン暗号化・復号 | rot-13.com',
      metaDescription:
        'オンラインでエニグマ暗号機を体験。ローター、リフレクター、プラグボードを備えた本格的な Enigma I / M3 / M4 シミュレーター。',
      keywords: 'エニグマ暗号機, enigma シミュレーター, エニグマ 暗号化, エニグマ 復号, ローター暗号',
      h1: 'エニグマ暗号機 — オンライン暗号化・復号ツール',
      explainer: {
        whatItIs:
          'プラグボード、回転する配線済みローター、リフレクターを通して文字を変換する電気機械式ローター暗号機です。',
        history:
          '1918年にアルトゥール・シェルビウスが特許を取得し、第二次世界大戦中にポーランドとイギリスの暗号解読者（マリアン・レイェフスキ、アラン・チューリングら）によって解読されました。',
        howItWorks:
          'キーを押すたびに右端のローターが回転し（中段ローターの桁上がりやダブルステッピングを再現）、プラグボード・ローター・リフレクターを経由して電流が戻ります。リフレクターにより暗号化と復号が同じ操作になります。',
        securityNote:
          'リフレクターが文字を自分自身に変換しない特性や鍵の再利用により歴史的に解読されました。歴史学習やパズル向けです。',
      },
      settingsNote: 'Enigma I · ローター I-II-III · リフレクター B · リング AAA · 位置 AAA',
    },
    'affine-cipher': {
      name: 'アフィン暗号',
      category: '単一換字式暗号',
      title: 'アフィン暗号 エンコーダー・デコーダー — Ax+B Mod 26 ツール | rot-13.com',
      metaDescription:
        '無料のアフィン暗号オンライン変換ツール。E(x) = (ax + b) mod 26 による暗号化・復号、モジュラ逆数の自動計算に対応。',
      keywords: 'アフィン暗号, affine cipher, 暗号化, 復号, モジュラ逆数, 単一換字式暗号',
      h1: 'アフィン暗号 エンコーダー・デコーダー — Ax+B Mod 26',
      explainer: {
        whatItIs:
          '各文字 x (0–25) を線形合同式 E(x) = (a·x + b) mod 26 で写像する単一換字式暗号です。',
        history:
          'アフィン暗号はシーザー暗号（a = 1 の場合）とアトバシュ暗号（a = 25, b = 25 の場合）を一般化したものです。',
        howItWorks:
          '一意に復号できるよう、乗数 a は 26 と互いに素（1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25）である必要があります。復号では a のモジュラ逆数を掛けます。',
        securityNote:
          '鍵空間が 12 × 26 = 312 通りしかないため、総当たり攻撃や頻度分析で容易に解読されます。',
      },
      settingsNote: '乗数 a = 5, シフト b = 8',
    },
    'bifid-cipher': {
      name: 'ビフィド暗号',
      category: 'ポリュビオスの方陣',
      title: 'ビフィド暗号 エンコーダー・デコーダー — オンライン変換ツール | rot-13.com',
      metaDescription:
        'ビフィド暗号をオンラインで暗号化・復号。カスタムキーワード、周期（ピリオド）設定、5×5ポリュビオス方陣に対応。',
      keywords: 'ビフィド暗号, bifid cipher, ポリュビオスの方陣, 分割暗号, ドラステル',
      h1: 'ビフィド暗号 エンコーダー・デコーダー — オンラインツール',
      explainer: {
        whatItIs:
          '文字を5×5ポリュビオス方陣の座標に変換し、行と列の座標を分割・再結合する分換字・転置暗号です。',
        history:
          '1901年頃にフランスの暗号学者フェリックス・ドラステルによって考案されました。',
        howItWorks:
          '各文字を（行, 列）の座標に置き換え、指定した周期ごとにすべての行番号を並べた後にすべての列番号を並べ、新しい座標ペアとして文字に戻します。',
        securityNote:
          '座標の分割により単一文字の出現頻度が拡散されるため単純な換字暗号よりは強力ですが、現代の暗号解読には脆弱です。',
      },
      settingsNote: 'デフォルト 5×5 方陣 (I/J 統合) · 周期 5',
    },
    'bacon-cipher': {
      name: 'ベーコン暗号',
      category: '単一換字式暗号',
      title: 'ベーコン暗号 エンコーダー・デコーダー — オンライン変換ツール | rot-13.com',
      metaDescription:
        'ベーコン暗号をオンラインで変換。24文字・26文字バリアントおよび A/B・0/1 シンボルに対応。',
      keywords: 'ベーコン暗号, bacon cipher, フランシス・ベーコン, ステガノグラフィー, 5ビット暗号',
      h1: 'ベーコン暗号 エンコーダー・デコーダー — オンライン変換ツール',
      explainer: {
        whatItIs:
          '各文字を2種類の記号（A/B または 0/1）からなる5文字の2進コードに符号化するステガノグラフィー的換字暗号です。',
        history:
          '1605年にフランシス・ベーコン卿が考案し、2種類の書体を使い分けることで通常の印刷物の中に秘密のメッセージを隠すために使われました。',
        howItWorks:
          '各文字を5ビットのインデックス（26文字版は0–25、古典的24文字版はI=J・U=Vとして0–23）に対応させます。復号時は空白を無視します。',
        securityNote:
          '鍵を使わない符号化であるため、対応表を知っていれば誰でも即座に復号できます。パズルや学習用としてご利用ください。',
      },
      settingsNote: '26文字バリアント · 記号 A / B',
    },
    rc4: {
      name: 'RC4 ストリーム暗号',
      category: '現代暗号',
      title: 'RC4 暗号 エンコーダー・デコーダー — オンライン RC4 ツール | rot-13.com',
      metaDescription:
        'RC4ストリーム暗号をオンラインで暗号化・復号。Text/Hex/Base64鍵、RC4-dropN、Hex/Base64出力に対応。',
      keywords: 'rc4, rc4 暗号, ストリーム暗号, rc4-dropn, オンライン暗号化',
      h1: 'RC4 暗号 エンコーダー・デコーダー — オンラインツール',
      explainer: {
        whatItIs:
          'RC4（Rivest Cipher 4）は、鍵から生成した擬似乱数鍵ストリームと平文バイトをXOR演算するバイト単位の対称ストリーム暗号です。',
        history:
          '1987年にロナルド・リベストがRSAセキュリティのために設計し、かつてWEPや初期のSSL/TLS、PDF暗号化などで広く使われました。',
        howItWorks:
          'KSA（鍵スケジューリングアルゴリズム）が1〜256バイトの鍵から256バイトの置換表を初期化し、PRGAが鍵ストリームを生成します。RC4-dropNは先頭Nバイトを破棄します。',
        securityNote:
          'RC4は暗号学的に解読されており（初期バイトの偏りやFMS攻撃）、現代のTLSでは禁止されています。学習目的のみでご使用ください。',
      },
      settingsNote: '鍵: "Key" (テキスト) · drop 0 · Hex出力',
    },
  },
  zh: {
    rot13: {
      name: 'ROT13',
      category: '简单替换密码',
      title: 'ROT13 加密与解密器 — 免费在线 ROT13 转换工具 | rot-13.com',
      metaDescription:
        '使用免费在线 ROT13 转换工具即时加密和解密 ROT13。支持 ROT13、ROT5、ROT18 与 ROT47，100% 在浏览器本地运行。',
      keywords: 'rot13, rot 13, rot13 加密, rot13 解密, rot13 在线转换, 凯撒密码, 替换密码',
      h1: 'ROT13 加密与解密器 — 免费在线转换工具',
      explainer: {
        whatItIs:
          'ROT13（旋转 13 位）是一种字母替换密码，将每个拉丁字母替换为字母表中其后第 13 个位置的字母。',
        history:
          '20世纪80年代初在 Usenet 新闻组（尤其是 net.jokes）中流行，用于隐藏笑话包袱、谜题答案和剧透内容。',
        howItWorks:
          '由于英文字母表共有 26 个字母，旋转 13 位恰好互为逆运算：连续应用两次 ROT13 即可还原原文，同时保留大小写与非字母字符。',
        securityNote:
          'ROT13 不具备任何密码学安全性，仅用于剧透隐藏、谜题游戏和教学演示。',
      },
      settingsNote: '变体：ROT13（字母 A–Z）',
    },
    'enigma-machine': {
      name: '恩尼格玛密码机',
      category: '机械密码机',
      title: '恩尼格玛密码机模拟器 (I, M3, M4) — 在线加密解密 | rot-13.com',
      metaDescription:
        '在线使用恩尼格玛密码机进行加密与解密。真实还原 Enigma I、M3 与 M4 的转子、反射器与接线板 — 100% 本地运行。',
      keywords: '恩尼格玛密码机, enigma 模拟器, enigma 加密解密, 转子密码, 二战密码机',
      h1: '恩尼格玛密码机 — 在线加密与解密工具',
      explainer: {
        whatItIs:
          '一种机电式转子密码机，通过接线板、旋转的内部连线转子和反射器对字母进行混淆加密。',
        history:
          '由亚瑟·谢尔比乌斯于 1918 年申请专利，二战期间被波兰与英国密码学家（马里安·雷耶夫斯基、艾伦·图灵及布莱切利园团队）成功破译。',
        howItWorks:
          '每次按键都会推动右侧转子步进（触发中转子进位及真实的双步进机制），电流依次经过接线板、转子、反射器并返回。由于反射器的存在，加密与解密操作完全相同。',
        securityNote:
          '因反射器永远不会将字母映射到自身以及密钥重用等缺陷而在历史上被破译，仅用于历史研究与谜题。',
      },
      settingsNote: 'Enigma I · 转子 I-II-III · 反射器 B · 环设置 AAA · 初始位置 AAA',
    },
    'affine-cipher': {
      name: '仿射密码',
      category: '简单替换密码',
      title: '仿射密码加密与解密器 — 在线 Ax+B Mod 26 工具 | rot-13.com',
      metaDescription:
        '免费在线仿射密码加密与解密工具。支持 E(x) = (ax + b) mod 26、自动模逆解密与互质乘数校验。',
      keywords: '仿射密码, affine cipher, 仿射加密解密, 模逆运算, 单表替换密码',
      h1: '仿射密码加密与解密器 — 在线 Ax+B Mod 26 工具',
      explainer: {
        whatItIs:
          '一种单表替换密码，通过线性模运算公式 E(x) = (a·x + b) mod 26 映射每个字母 x (0–25)。',
        history:
          '仿射密码推广了凯撒密码（a = 1 时）与阿特巴什密码（a = 25, b = 25 时）。',
        howItWorks:
          '为确保解密唯一，乘数 a 必须与 26 互质（1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25）。解密时乘以 a 的模逆元。',
        securityNote:
          '由于仅有 12 × 26 = 312 种可能密钥，仿射密码极易被穷举或频率分析破解。',
      },
      settingsNote: '乘数 a = 5，偏移 b = 8',
    },
    'bifid-cipher': {
      name: '双密码 (Bifid)',
      category: '波利比奥斯方阵',
      title: 'Bifid 双密码加密与解密器 — 在线工具 | rot-13.com',
      metaDescription:
        '在线加密解密 Bifid 双密码。支持自定义关键词、周期分组以及 5×5 波利比奥斯方阵 — 100% 本地运行。',
      keywords: 'bifid 密码, 双密码, 波利比奥斯方阵, 分数化密码, 古典密码',
      h1: 'Bifid 双密码加密与解密器 — 在线工具',
      explainer: {
        whatItIs:
          '一种结合替换与换位的分数化密码，将字母转为 5×5 波利比奥斯方阵坐标并交错重组行与列。',
        history:
          '约 1901 年由法国密码学家费利克斯·德拉斯特尔发明，他还设计了 Trifid 与四方密码。',
        howItWorks:
          '每个字母先替换为 (行, 列) 坐标；在每个周期块内先列出所有行号，再列出所有列号，然后重新两两配对生成密文字母。',
        securityNote:
          '分数化打散了单字母频率，比简单替换密码更强，但在现代密码分析面前仍不安全。',
      },
      settingsNote: '默认 5×5 方阵（合并 I/J）· 周期 5',
    },
    'bacon-cipher': {
      name: '培根密码',
      category: '简单替换密码',
      title: '培根密码加密与解密器 — 在线培根密码转换器 | rot-13.com',
      metaDescription:
        '在线使用培根密码加密和解密文本。支持 24 字母与 26 字母变体以及 A/B、0/1 符号 — 100% 本地运行。',
      keywords: '培根密码, bacon cipher, 弗朗西斯培根密码, 隐写术密码, 5位二进制密码',
      h1: '培根密码加密与解密器 — 在线转换工具',
      explainer: {
        whatItIs:
          '一种隐写替换密码，使用两种不同符号（A/B 或 0/1）将每个字母编码为 5 位二进制序列。',
        history:
          '由弗朗西斯·培根爵士于 1605 年创立，最初用于在普通印刷文本中通过切换两种字体来隐藏秘密信息。',
        howItWorks:
          '每个字母映射到其 5 位索引（26 字母版为 0–25，经典 24 字母版中 I=J、U=V 对应 0–23）。解密时忽略空格并按每 5 个符号一组还原。',
        securityNote:
          '培根密码属于无密钥编码，任何知道映射规则的人都能立即解码，仅适用于谜题与教学。',
      },
      settingsNote: '26 字母变体 · 符号 A / B',
    },
    rc4: {
      name: 'RC4 流密码',
      category: '现代密码学',
      title: 'RC4 密码加密与解密器 — 在线 RC4 流密码工具 | rot-13.com',
      metaDescription:
        '在线使用 RC4 流密码加密与解密。支持文本/Hex/Base64 密钥、RC4-dropN 以及 Hex/Base64 输出 — 100% 浏览器本地运行。',
      keywords: 'rc4, rc4 加密, rc4 解密, rc4 流密码, rc4-dropn, 对称流密码',
      h1: 'RC4 密码加密与解密器 — 在线流密码工具',
      explainer: {
        whatItIs:
          'RC4（Rivest Cipher 4）是一种面向字节的对称流密码，将明文字节与密钥生成的伪随机密钥流进行异或运算。',
        history:
          '由罗纳德·李维斯特于 1987 年为 RSA Security 设计，曾广泛用于 WEP、早期 SSL/TLS 和 PDF 加密。',
        howItWorks:
          '密钥调度算法（KSA）利用 1–256 字节密钥初始化 256 字节置换表，PRGA 生成密钥流并与输入异或。RC4-dropN 会丢弃前 N 个密钥流字节。',
        securityNote:
          'RC4 已被密码学攻破（初始字节偏差与 FMS 攻击）并在现代 TLS 中禁用，仅供学习研究使用。',
      },
      settingsNote: '密钥："Key"（文本）· drop 0 · Hex 输出',
    },
  },
  fr: {
    rot13: {
      name: 'ROT13',
      category: 'Substitution simple',
      title: 'Encodeur & Décodeur ROT 13 — Traducteur ROT13 en Ligne Gratuit | rot-13.com',
      metaDescription:
        'Encodez et décodez en ROT 13 instantanément avec notre traducteur ROT13 en ligne gratuit. Prend en charge ROT13, ROT5, ROT18 et ROT47 — 100% côté client.',
      keywords: 'rot13, rot 13, encodeur rot13, décodeur rot13, traducteur rot13, chiffre de césar',
      h1: 'Encodeur & Décodeur ROT 13 — Traducteur en Ligne',
      explainer: {
        whatItIs:
          'ROT13 (« rotation de 13 places ») est un chiffrement par substitution qui remplace chaque lettre latine par la lettre située 13 positions plus loin dans l’alphabet.',
        history:
          'Popularisé sur les groupes de discussion Usenet au début des années 1980 (notamment net.jokes), ROT13 servait à masquer les chutes de blagues, réponses d’énigmes et spoilers.',
        howItWorks:
          'Comme l’alphabet latin compte 26 lettres, une rotation de 13 est sa propre réciproque : appliquer ROT13 deux fois restitue le texte d’origine tout en préservant la casse et la ponctuation.',
        securityNote:
          'ROT13 n’offre aucune sécurité cryptographique. C’est un simple mécanisme d’obfuscation pour spoilers, énigmes et démonstrations.',
      },
      settingsNote: 'Variante : ROT13 (Lettres A–Z)',
    },
    'enigma-machine': {
      name: 'Machine Enigma',
      category: 'Machines à chiffrer',
      title: 'Simulateur Machine Enigma (I, M3, M4) — Encodeur & Décodeur | rot-13.com',
      metaDescription:
        'Chiffrez et déchiffrez avec la machine Enigma en ligne. Simulateur authentique Enigma I, M3 et M4 avec rotors, réflecteur et tableau de connexions.',
      keywords: 'machine enigma, simulateur enigma, chiffre enigma en ligne, décodeur enigma, rotors',
      h1: 'Machine Enigma — Encodeur & Décodeur en Ligne',
      explainer: {
        whatItIs:
          'Machine à chiffrer électromécanique à rotors qui brouille les lettres via un tableau de connexions, des roues câblées rotatives et un réflecteur.',
        history:
          'Brevetée par Arthur Scherbius en 1918 et cassée par les cryptanalystes polonais et britanniques (Marian Rejewski, Alan Turing, Bletchley Park) durant la Seconde Guerre mondiale.',
        howItWorks:
          'Chaque frappe fait avancer le rotor droit (déclenchant le passage du rotor central et le double-pas), dirige le courant à travers le tableau, les rotors, le réflecteur et retour. Le réflecteur rend chiffrement et déchiffrement identiques.',
        securityNote:
          'Historiquement cassée car le réflecteur ne chiffre jamais une lettre par elle-même et à cause de la réutilisation des clés.',
      },
      settingsNote: 'Enigma I · Rotors I-II-III · Réflecteur B · Bagues AAA · Positions AAA',
    },
    'affine-cipher': {
      name: 'Chiffre Affine',
      category: 'Substitution simple',
      title: 'Encodeur & Décodeur Chiffre Affine — Outil Ax+B Mod 26 | rot-13.com',
      metaDescription:
        'Encodeur et décodeur en ligne gratuit pour le chiffre affine. Chiffrez et déchiffrez avec E(x) = (ax + b) mod 26 et inverse modulaire automatique.',
      keywords: 'chiffre affine, encodeur affine, décodeur affine, inverse modulaire, substitution',
      h1: 'Encodeur & Décodeur Chiffre Affine — Ax+B Mod 26',
      explainer: {
        whatItIs:
          'Chiffrement par substitution monoalphabétique appliquant la fonction affine modulaire E(x) = (a·x + b) mod 26 à chaque lettre x (0–25).',
        history:
          'Le chiffre affine généralise le chiffre de César (a = 1) et le chiffre Atbash (a = 25, b = 25).',
        howItWorks:
          'Pour garantir un déchiffrement unique, le multiplicateur a doit être premier avec 26 (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25). Le déchiffrement utilise l’inverse modulaire de a.',
        securityNote:
          'Avec seulement 12 × 26 = 312 clés possibles, le chiffre affine est facilement cassé par force brute ou analyse fréquentielle.',
      },
      settingsNote: 'Multiplicateur a = 5, Décalage b = 8',
    },
    'bifid-cipher': {
      name: 'Chiffre Bifide',
      category: 'Carré de Polybe',
      title: 'Encodeur & Décodeur Chiffre Bifide — Outil en Ligne | rot-13.com',
      metaDescription:
        'Chiffrez et déchiffrez avec le chiffre bifide en ligne. Mots-clés personnalisés, période configurable et carré de Polybe 5×5.',
      keywords: 'chiffre bifide, décodeur bifide, carré de polybe, delastelle, fractionnement',
      h1: 'Encodeur & Décodeur Chiffre Bifide — Outil en Ligne',
      explainer: {
        whatItIs:
          'Chiffre fractionnaire combinant substitution par carré de Polybe 5×5 et transposition des coordonnées de lignes et colonnes.',
        history:
          'Inventé vers 1901 par le cryptographe français Félix Delastelle, créateur également du Trifide et du chiffre des quatre carrés.',
        howItWorks:
          'Chaque lettre est remplacée par sa paire (ligne, colonne). Sur chaque bloc de période, toutes les lignes sont écrites puis toutes les colonnes, avant d’être regroupées par paires.',
        securityNote:
          'Le fractionnement diffuse les fréquences des lettres individuelles, le rendant plus robuste qu’une substitution simple mais vulnérable à la cryptanalyse moderne.',
      },
      settingsNote: 'Carré 5×5 par défaut (I/J fusionnés) · Période 5',
    },
    'bacon-cipher': {
      name: 'Chiffre de Bacon',
      category: 'Substitution simple',
      title: 'Encodeur & Décodeur Chiffre de Bacon — Traducteur en Ligne | rot-13.com',
      metaDescription:
        'Encodez et décodez avec le chiffre de Bacon en ligne. Prend en charge les variantes 24 et 26 lettres et les symboles A/B ou 0/1.',
      keywords: 'chiffre de bacon, francis bacon, stéganographie, code binaire 5 bits',
      h1: 'Encodeur & Décodeur Chiffre de Bacon — Traducteur en Ligne',
      explainer: {
        whatItIs:
          'Chiffre stéganographique qui encode chaque lettre en un code binaire à 5 caractères composé de deux symboles (A/B ou 0/1).',
        history:
          'Créé par Sir Francis Bacon en 1605 pour dissimuler des messages secrets dans des textes imprimés en alternant deux polices.',
        howItWorks:
          'Chaque lettre correspond à son index sur 5 bits (0–25 en 26 lettres, ou 0–23 avec I=J et U=V en 24 lettres). Le décodage ignore les espaces.',
        securityNote:
          'Le chiffre de Bacon est un encodage sans clé secrète : toute personne connaissant la table peut le décoder immédiatement.',
      },
      settingsNote: 'Variante 26 lettres · Symboles A / B',
    },
    rc4: {
      name: 'Chiffrement par Flot RC4',
      category: 'Cryptographie moderne',
      title: 'Encodeur & Décodeur RC4 — Outil Stream Cipher en Ligne | rot-13.com',
      metaDescription:
        'Chiffrez et déchiffrez avec le chiffrement par flot RC4 en ligne. Clés Texte, Hex et Base64, RC4-dropN et sortie Hex/Base64.',
      keywords: 'rc4, chiffrement rc4, rc4 en ligne, stream cipher, rc4-dropn, rivest cipher 4',
      h1: 'Encodeur & Décodeur RC4 — Outil en Ligne',
      explainer: {
        whatItIs:
          'RC4 (Rivest Cipher 4) est un chiffrement par flot symétrique orienté octets qui applique un XOR entre le texte clair et une suite chiffrante pseudo-aléatoire.',
        history:
          'Conçu par Ron Rivest en 1987 pour RSA Security et largement utilisé dans WEP, les premiers SSL/TLS et les PDF.',
        howItWorks:
          'L’algorithme KSA initialise une permutation de 256 octets à partir d’une clé de 1 à 256 octets, et le PRGA génère le flot. RC4-dropN écarte les N premiers octets.',
        securityNote:
          'RC4 est cryptographiquement cassé (biais initiaux et attaques FMS) et interdit dans TLS moderne. Usage éducatif uniquement.',
      },
      settingsNote: 'Clé : « Key » (Texte) · drop 0 · Sortie Hex',
    },
  },
  de: {
    rot13: {
      name: 'ROT13',
      category: 'Einfache Substitution',
      title: 'ROT13 Encoder & Decoder — Kostenloser Online ROT13 Übersetzer | rot-13.com',
      metaDescription:
        'ROT13 sofort online kodieren und dekodieren. Unterstützt ROT13, ROT5, ROT18 und ROT47 — 100% clientseitig im Browser.',
      keywords: 'rot13, rot 13, rot13 encoder, rot13 decoder, rot13 übersetzer, caesar-chiffre',
      h1: 'ROT13 Encoder & Decoder — Kostenloser Online-Übersetzer',
      explainer: {
        whatItIs:
          'ROT13 („um 13 Stellen rotieren“) ist eine Substitutionschiffre, die jeden lateinischen Buchstaben durch den um 13 Positionen versetzten Buchstaben ersetzt.',
        history:
          'In den frühen 1980er-Jahren im Usenet (insbesondere net.jokes) populär geworden, um Pointen, Rätsellösungen und Spoiler zu verbergen.',
        howItWorks:
          'Da das lateinische Alphabet 26 Buchstaben hat, ist eine Rotation um 13 selbstinvers: Zweimaliges Anwenden liefert den Originaltext, Groß-/Kleinschreibung bleibt erhalten.',
        securityNote:
          'ROT13 bietet keinerlei kryptografische Sicherheit und dient ausschließlich zur Verschleierung von Spoilern, Rätseln und Lernzwecken.',
      },
      settingsNote: 'Variante: ROT13 (Buchstaben A–Z)',
    },
    'enigma-machine': {
      name: 'Enigma-Maschine',
      category: 'Chiffriermaschinen',
      title: 'Enigma-Maschine Simulator (I, M3, M4) — Online Encoder & Decoder | rot-13.com',
      metaDescription:
        'Online mit der Enigma-Maschine verschlüsseln und entschlüsseln. Authentischer Enigma I, M3 und M4 Simulator mit Walzen, Umkehrwalze und Steckerbrett.',
      keywords: 'enigma maschine, enigma simulator, enigma verschlüsseln, rotor-chiffre',
      h1: 'Enigma-Maschine — Online Encoder & Decoder',
      explainer: {
        whatItIs:
          'Eine elektromechanische Rotor-Chiffriermaschine, die Buchstaben über Steckerbrett, rotierende Verdrahtungswalzen und eine Umkehrwalze verschlüsselt.',
        history:
          '1918 von Arthur Scherbius patentiert und im Zweiten Weltkrieg von polnischen und britischen Kryptoanalytikern (Marian Rejewski, Alan Turing, Bletchley Park) gebrochen.',
        howItWorks:
          'Jeder Tastendruck dreht die rechte Walze weiter (inklusive authentischem Doppelschritt), leitet den Strom durch Steckerbrett, Walzen, Umkehrwalze und zurück.',
        securityNote:
          'Historisch gebrochen, da kein Buchstabe auf sich selbst abgebildet wird und Schlüssel wiederverwendet wurden. Nur für historische Studien und Rätsel.',
      },
      settingsNote: 'Enigma I · Walzen I-II-III · Umkehrwalze B · Ringe AAA · Positionen AAA',
    },
    'affine-cipher': {
      name: 'Affine Chiffre',
      category: 'Einfache Substitution',
      title: 'Affine Chiffre Encoder & Decoder — Online Ax+B Mod 26 Tool | rot-13.com',
      metaDescription:
        'Kostenloser Online-Encoder und -Decoder für die Affine Chiffre. E(x) = (ax + b) mod 26 mit automatischer modularer Inversen.',
      keywords: 'affine chiffre, affine encoder, affine decoder, modulares inverses',
      h1: 'Affine Chiffre Encoder & Decoder — Ax+B Mod 26',
      explainer: {
        whatItIs:
          'Eine monoalphabetische Substitutionschiffre, die jeden Buchstaben x (0–25) über E(x) = (a·x + b) mod 26 abbildet.',
        history:
          'Die Affine Chiffre verallgemeinert sowohl die Caesar-Chiffre (a = 1) als auch die Atbash-Chiffre (a = 25, b = 25).',
        howItWorks:
          'Für eine eindeutige Entschlüsselung muss a teilerfremd zu 26 sein (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25). Zum Entschlüsseln wird mit dem modularen Inversen von a multipliziert.',
        securityNote:
          'Mit nur 12 × 26 = 312 möglichen Schlüsseln ist die Affine Chiffre leicht durch Brute-Force oder Häufigkeitsanalyse knackbar.',
      },
      settingsNote: 'Multiplikator a = 5, Verschiebung b = 8',
    },
    'bifid-cipher': {
      name: 'Bifid-Chiffre',
      category: 'Polybios-Quadrat',
      title: 'Bifid-Chiffre Encoder & Decoder — Kostenloses Online-Tool | rot-13.com',
      metaDescription:
        'Bifid-Chiffre online ver- und entschlüsseln. Mit eigenem Schlüsselwort, Periodengruppierung und 5×5 Polybios-Quadrat.',
      keywords: 'bifid chiffre, polybios quadrat, delastelle, fraktionierungschiffre',
      h1: 'Bifid-Chiffre Encoder & Decoder — Online-Tool',
      explainer: {
        whatItIs:
          'Eine fraktionierende Substitutions- und Transpositionschiffre, die Buchstaben in 5×5-Polybios-Koordinaten umwandelt und Zeilen sowie Spalten neu kombiniert.',
        history:
          'Um 1901 vom französischen Kryptographen Félix Delastelle erfunden.',
        howItWorks:
          'Jeder Buchstabe wird durch sein (Zeile, Spalte)-Paar ersetzt. Innerhalb jeder Periode werden erst alle Zeilen-, dann alle Spaltennummern notiert und paarweise neu ausgelesen.',
        securityNote:
          'Fraktionierung verwischt Einzelbuchstaben-Häufigkeiten, ist aber gegen moderne Kryptoanalyse nicht sicher.',
      },
      settingsNote: 'Standard 5×5 Quadrat (I/J kombiniert) · Periode 5',
    },
    'bacon-cipher': {
      name: 'Bacon-Chiffre',
      category: 'Einfache Substitution',
      title: 'Bacon-Chiffre Encoder & Decoder — Online-Übersetzer | rot-13.com',
      metaDescription:
        'Text online mit der Bacon-Chiffre kodieren und dekodieren. Unterstützt 24- und 26-Buchstaben-Varianten sowie A/B- und 0/1-Symbole.',
      keywords: 'bacon chiffre, francis bacon, steganographie, 5-bit-code',
      h1: 'Bacon-Chiffre Encoder & Decoder — Online-Übersetzer',
      explainer: {
        whatItIs:
          'Eine steganographische Substitutionschiffre, die jeden Buchstaben mit zwei Symbolen (A/B oder 0/1) als 5-stelligen Binärcode darstellt.',
        history:
          '1605 von Sir Francis Bacon entwickelt, um geheime Botschaften durch zwei verschiedene Schriftarten im Drucktext zu verbergen.',
        howItWorks:
          'Jeder Buchstabe entspricht seinem 5-Bit-Index (0–25 bei 26 Buchstaben, 0–23 bei 24 Buchstaben mit I=J und U=V). Beim Dekodieren werden Leerzeichen ignoriert.',
        securityNote:
          'Die Bacon-Chiffre besitzt keinen geheimen Schlüssel – jeder, der die Zuordnung kennt, kann sie sofort dekodieren.',
      },
      settingsNote: '26-Buchstaben-Variante · Symbole A / B',
    },
    rc4: {
      name: 'RC4-Stromchiffre',
      category: 'Moderne Kryptographie',
      title: 'RC4 Encoder & Decoder — Online RC4-Stromchiffre-Tool | rot-13.com',
      metaDescription:
        'Mit der RC4-Stromchiffre online ver- und entschlüsseln. Unterstützt Text-, Hex- und Base64-Schlüssel, RC4-dropN und Hex/Base64-Ausgabe.',
      keywords: 'rc4, rc4 stromchiffre, rc4 encoder, rc4 decoder, rc4-dropn',
      h1: 'RC4 Encoder & Decoder — Online-Stromchiffre-Tool',
      explainer: {
        whatItIs:
          'RC4 (Rivest Cipher 4) ist eine byteorientierte symmetrische Stromchiffre, die Klartextbytes mit einem pseudozufälligen Schlüsselstrom per XOR verknüpft.',
        history:
          '1987 von Ron Rivest für RSA Security entworfen und früher in WEP, frühem SSL/TLS und PDF-Verschlüsselung eingesetzt.',
        howItWorks:
          'Der Key-Scheduling-Algorithmus (KSA) initialisiert eine 256-Byte-Permutation aus einem 1–256-Byte-Schlüssel; der PRGA erzeugt den Schlüsselstrom. RC4-dropN verwirft die ersten N Bytes.',
        securityNote:
          'RC4 ist kryptographisch gebrochen und in modernem TLS verboten. Ausschließlich zu Lernzwecken verwenden.',
      },
      settingsNote: 'Schlüssel: „Key“ (Text) · drop 0 · Hex-Ausgabe',
    },
  },
  pt: {
    rot13: {
      name: 'ROT13',
      category: 'Substituição simples',
      title: 'Codificador e Decodificador ROT 13 — Tradutor ROT13 Online Grátis | rot-13.com',
      metaDescription:
        'Codifique e decodifique ROT 13 instantaneamente com nosso tradutor ROT13 online gratuito. Suporta ROT13, ROT5, ROT18 e ROT47 — 100% no seu navegador.',
      keywords: 'rot13, rot 13, tradutor rot13, codificador rot13, decodificador rot13, cifra de césar',
      h1: 'Codificador e Decodificador ROT 13 — Tradutor Online',
      explainer: {
        whatItIs:
          'ROT13 («rotacionar 13 posições») é uma cifra de substituição que troca cada letra latina pela letra 13 posições à frente no alfabeto.',
        history:
          'Popularizada nos grupos de notícias da Usenet no início dos anos 1980 (como net.jokes) para ocultar spoilers, piadas e respostas de enigmas.',
        howItWorks:
          'Como o alfabeto tem 26 letras, rotacionar 13 posições é seu próprio inverso: aplicar ROT13 duas vezes restaura o texto original, preservando maiúsculas e pontuação.',
        securityNote:
          'ROT13 não oferece nenhuma segurança criptográfica. É apenas uma técnica de ofuscação para spoilers, quebra-cabeças e fins educativos.',
      },
      settingsNote: 'Variante: ROT13 (Letras A–Z)',
    },
    'enigma-machine': {
      name: 'Máquina Enigma',
      category: 'Máquinas de cifra',
      title: 'Simulador Máquina Enigma (I, M3, M4) — Codificador e Decodificador | rot-13.com',
      metaDescription:
        'Cifre e decifre com a Máquina Enigma online. Simulador autêntico Enigma I, M3 e M4 com rotores, refletor e painel de conexões.',
      keywords: 'máquina enigma, simulador enigma, cifra enigma online, decodificador enigma',
      h1: 'Máquina Enigma — Codificador e Decodificador Online',
      explainer: {
        whatItIs:
          'Máquina de cifra eletromecânica de rotores que embaralha letras através de um painel de conexões, rodas giratórias e um refletor.',
        history:
          'Patenteada por Arthur Scherbius em 1918 e quebrada por criptoanalistas poloneses e britânicos (Marian Rejewski, Alan Turing e Bletchley Park) na Segunda Guerra Mundial.',
        howItWorks:
          'Cada tecla avança o rotor direito (acionando o giro do rotor central e o duplo passo autêntico), passando pelo painel, rotores, refletor e voltando.',
        securityNote:
          'Historicamente quebrada porque o refletor nunca mapeia uma letra para si mesma e pela reutilização de chaves.',
      },
      settingsNote: 'Enigma I · Rotores I-II-III · Refletor B · Anéis AAA · Posições AAA',
    },
    'affine-cipher': {
      name: 'Cifra Afim',
      category: 'Substituição simples',
      title: 'Codificador e Decodificador Cifra Afim — Ferramenta Ax+B Mod 26 | rot-13.com',
      metaDescription:
        'Codificador e decodificador online gratuito da Cifra Afim. Cifre e decifre com E(x) = (ax + b) mod 26 e inverso modular automático.',
      keywords: 'cifra afim, codificador cifra afim, decodificador cifra afim, inverso modular',
      h1: 'Codificador e Decodificador Cifra Afim — Ax+B Mod 26',
      explainer: {
        whatItIs:
          'Cifra de substituição monoalfabética que mapeia cada letra x (0–25) pela fórmula linear modular E(x) = (a·x + b) mod 26.',
        history:
          'A Cifra Afim generaliza tanto a Cifra de César (a = 1) quanto a Cifra Atbash (a = 25, b = 25).',
        howItWorks:
          'Para garantir decifração única, o multiplicador a deve ser coprimo de 26 (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25). A decifração multiplica pelo inverso modular de a.',
        securityNote:
          'Com apenas 12 × 26 = 312 chaves possíveis, a Cifra Afim é facilmente quebrada por força bruta ou análise de frequência.',
      },
      settingsNote: 'Multiplicador a = 5, Deslocamento b = 8',
    },
    'bifid-cipher': {
      name: 'Cifra Bífida',
      category: 'Quadrado de Políbio',
      title: 'Codificador e Decodificador Cifra Bífida — Ferramenta Online | rot-13.com',
      metaDescription:
        'Cifre e decifre com a Cifra Bífida online. Suporta palavras-chave personalizadas, período configurável e quadrado de Políbio 5×5.',
      keywords: 'cifra bífida, quadrado de políbio, delastelle, cifra de fracionamento',
      h1: 'Codificador e Decodificador Cifra Bífida — Ferramenta Online',
      explainer: {
        whatItIs:
          'Cifra fracionada de substituição e transposição que converte letras em coordenadas de um quadrado de Políbio 5×5 e intercala linhas e colunas.',
        history:
          'Inventada por volta de 1901 pelo criptógrafo francês Félix Delastelle.',
        howItWorks:
          'Cada letra é substituída por seu par (linha, coluna). Em cada bloco de Período, todas as linhas são escritas seguidas de todas as colunas e reagrupadas.',
        securityNote:
          'O fracionamento difunde frequências individuais de letras, mas ainda é vulnerável à criptoanálise moderna.',
      },
      settingsNote: 'Quadrado 5×5 padrão (I/J unidos) · Período 5',
    },
    'bacon-cipher': {
      name: 'Cifra de Bacon',
      category: 'Substituição simples',
      title: 'Codificador e Decodificador Cifra de Bacon — Tradutor Online | rot-13.com',
      metaDescription:
        'Codifique e decodifique texto com a Cifra de Bacon online. Suporta variantes de 24 e 26 letras e símbolos A/B ou 0/1.',
      keywords: 'cifra de bacon, francis bacon, esteganografia, cifra binária 5 bits',
      h1: 'Codificador e Decodificador Cifra de Bacon — Tradutor Online',
      explainer: {
        whatItIs:
          'Cifra esteganográfica que codifica cada letra em um código binário de 5 caracteres usando dois símbolos (A/B ou 0/1).',
        history:
          'Criada por Sir Francis Bacon em 1605 para ocultar mensagens secretas em textos impressos alternando duas fontes tipográficas.',
        howItWorks:
          'Cada letra corresponde ao seu índice de 5 bits (0–25 na variante de 26 letras, ou 0–23 com I=J e U=V na clássica de 24). Espaços são ignorados ao decodificar.',
        securityNote:
          'A Cifra de Bacon é uma codificação sem chave secreta: qualquer pessoa que conheça a tabela pode decodificá-la.',
      },
      settingsNote: 'Variante de 26 letras · Símbolos A / B',
    },
    rc4: {
      name: 'Cifra de Fluxo RC4',
      category: 'Criptografia moderna',
      title: 'Codificador e Decodificador RC4 — Ferramenta Stream Cipher Online | rot-13.com',
      metaDescription:
        'Cifre e decifre com a cifra de fluxo RC4 online. Chaves em Texto, Hex e Base64, RC4-dropN e saída Hex/Base64.',
      keywords: 'rc4, cifra rc4, rc4 online, stream cipher, rc4-dropn, rivest cipher 4',
      h1: 'Codificador e Decodificador RC4 — Ferramenta Online',
      explainer: {
        whatItIs:
          'RC4 (Rivest Cipher 4) é uma cifra de fluxo simétrica orientada a bytes que aplica XOR entre o texto plano e um fluxo pseudoaleatório.',
        history:
          'Projetada por Ron Rivest em 1987 para a RSA Security e usada amplamente em WEP, SSL/TLS inicial e PDFs.',
        howItWorks:
          'O KSA inicializa uma permutação de 256 bytes a partir de uma chave de 1–256 bytes, e o PRGA gera o fluxo. RC4-dropN descarta os N primeiros bytes.',
        securityNote:
          'RC4 está criptograficamente quebrado e proibido no TLS moderno. Use apenas para aprendizado.',
      },
      settingsNote: 'Chave: "Key" (Texto) · drop 0 · Saída Hex',
    },
  },
  ko: {
    rot13: {
      name: 'ROT13',
      category: '단순 치환 암호',
      title: 'ROT13 인코더 & 디코더 — 무료 온라인 ROT13 변환기 | rot-13.com',
      metaDescription:
        '무료 온라인 ROT13 변환기로 ROT13을 즉시 암호화 및 복호화하세요. ROT13, ROT5, ROT18, ROT47 지원 — 100% 브라우저 로컬 실행.',
      keywords: 'rot13, rot 13, rot13 변환기, rot13 인코더, rot13 디코더, 카이사르 암호',
      h1: 'ROT13 인코더 & 디코더 — 무료 온라인 변환기',
      explainer: {
        whatItIs:
          'ROT13(13자리 회전)은 각 라틴 알파벳을 알파벳 순서상 13자리 뒤의 글자로 바꾸는 치환 암호입니다.',
        history:
          '1980년대 초 유즈넷 뉴스그룹(특히 net.jokes)에서 스포일러, 농담의 결말, 퍼즐 정답을 가리기 위해 널리 쓰였습니다.',
        howItWorks:
          '영어 알파벳은 26자이므로 13자리 회전은 자기 자신이 역연산입니다. ROT13을 두 번 적용하면 원래 텍스트로 돌아오며 대소문자와 기호는 유지됩니다.',
        securityNote:
          'ROT13은 암호학적 보안성이 전혀 없습니다. 스포일러 가리기, 퍼즐, 학습용으로만 사용하세요.',
      },
      settingsNote: '변형: ROT13 (영문자 A–Z)',
    },
    'enigma-machine': {
      name: '에니그마 기계',
      category: '암호 기계',
      title: '에니그마 기계 시뮬레이터 (I, M3, M4) — 온라인 인코더 & 디코더 | rot-13.com',
      metaDescription:
        '온라인에서 에니그마 기계로 암호화 및 복호화하세요. 로터, 반사판, 플러그보드를 갖춘 정통 Enigma I, M3, M4 시뮬레이터.',
      keywords: '에니그마 기계, enigma 시뮬레이터, 에니그마 암호화, 로터 암호',
      h1: '에니그마 기계 — 온라인 인코더 & 디코더',
      explainer: {
        whatItIs:
          '플러그보드, 회전하는 배선 로터, 반사판을 통해 문자를 뒤섞는 전기기계식 로터 암호 장치입니다.',
        history:
          '1918년 아르투어 셰르비우스가 특허를 출원했고 제2차 세계대전 중 폴란드와 영국의 암호 해독가(마리안 레예프스키, 앨런 튜링, 블레츨리 파크)에 의해 해독되었습니다.',
        howItWorks:
          '키를 누를 때마다 오른쪽 로터가 회전하고(중간 로터 이월 및 이중 스텝 재현) 전류가 플러그보드, 로터, 반사판을 거쳐 되돌아옵니다. 반사판 덕분에 암호화와 복호화가 동일합니다.',
        securityNote:
          '반사판이 문자를 자기 자신으로 매핑하지 않는 특성과 키 재사용으로 인해 역사적으로 해독되었습니다.',
      },
      settingsNote: 'Enigma I · 로터 I-II-III · 반사판 B · 링 AAA · 위치 AAA',
    },
    'affine-cipher': {
      name: '아핀 암호',
      category: '단순 치환 암호',
      title: '아핀 암호 인코더 & 디코더 — 온라인 Ax+B Mod 26 도구 | rot-13.com',
      metaDescription:
        '무료 온라인 아핀 암호 인코더 및 디코더. E(x) = (ax + b) mod 26 및 자동 모듈러 역원 복호화를 지원합니다.',
      keywords: '아핀 암호, affine cipher, 모듈러 역원, 단일 치환 암호',
      h1: '아핀 암호 인코더 & 디코더 — Ax+B Mod 26',
      explainer: {
        whatItIs:
          '선형 합동식 E(x) = (a·x + b) mod 26을 사용하여 각 문자 x(0–25)를 매핑하는 단일 알파벳 치환 암호입니다.',
        history:
          '아핀 암호는 카이사르 암호(a = 1)와 아트바시 암호(a = 25, b = 25)를 일반화한 것입니다.',
        howItWorks:
          '유일한 복호화를 위해 승수 a는 26과 서로소(1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25)여야 하며, 복호화 시 a의 모듈러 역원을 곱합니다.',
        securityNote:
          '가능한 키가 12 × 26 = 312개뿐이므로 전수 조사나 빈도 분석으로 쉽게 해독됩니다.',
      },
      settingsNote: '승수 a = 5, 이동 b = 8',
    },
    'bifid-cipher': {
      name: '비피드 암호',
      category: '폴리비우스 사각형',
      title: '비피드 암호 인코더 & 디코더 — 무료 온라인 도구 | rot-13.com',
      metaDescription:
        '온라인에서 비피드 암호를 암호화 및 복호화하세요. 사용자 지정 키워드, 주기 그룹화, 5×5 폴리비우스 사각형을 지원합니다.',
      keywords: '비피드 암호, bifid cipher, 폴리비우스 사각형, 델라스텔',
      h1: '비피드 암호 인코더 & 디코더 — 온라인 도구',
      explainer: {
        whatItIs:
          '문자를 5×5 폴리비우스 사각형 좌표로 바꾼 뒤 행과 열 좌표를 분할·재결합하는 분획 치환·전치 암호입니다.',
        history:
          '1901년경 프랑스 암호학자 펠릭스 델라스텔이 발명했습니다.',
        howItWorks:
          '각 문자를 (행, 열) 쌍으로 바꾼 후, 주기 블록마다 모든 행 번호를 나열하고 모든 열 번호를 나열한 뒤 다시 쌍으로 묶어 문자로 변환합니다.',
        securityNote:
          '분획화로 단일 문자 빈도를 분산시키지만 현대 암호 해독에는 취약합니다.',
      },
      settingsNote: '기본 5×5 사각형 (I/J 통합) · 주기 5',
    },
    'bacon-cipher': {
      name: '베이컨 암호',
      category: '단순 치환 암호',
      title: '베이컨 암호 인코더 & 디코더 — 온라인 변환기 | rot-13.com',
      metaDescription:
        '온라인에서 베이컨 암호로 텍스트를 인코딩 및 디코딩하세요. 24자/26자 변형과 A/B, 0/1 기호를 지원합니다.',
      keywords: '베이컨 암호, bacon cipher, 프랜시스 베이컨, 스테가노그래피, 5비트 암호',
      h1: '베이컨 암호 인코더 & 디코더 — 온라인 변환기',
      explainer: {
        whatItIs:
          '두 가지 기호(A/B 또는 0/1)를 사용하여 각 문자를 5자리 이진 코드로 부호화하는 스테가노그래피 치환 암호입니다.',
        history:
          '1605년 프랜시스 베이컨 경이 두 가지 서체를 번갈아 사용해 일반 인쇄물 속에 비밀 메시지를 숨기기 위해 고안했습니다.',
        howItWorks:
          '각 문자를 5비트 인덱스(26자 버전은 0–25, 고전 24자 버전은 I=J, U=V로 0–23)에 매핑합니다. 디코딩 시 공백은 무시됩니다.',
        securityNote:
          '비밀 키가 없는 부호화이므로 매핑 규칙을 아는 누구나 즉시 해독할 수 있습니다.',
      },
      settingsNote: '26자 변형 · 기호 A / B',
    },
    rc4: {
      name: 'RC4 스트림 암호',
      category: '현대 암호학',
      title: 'RC4 암호 인코더 & 디코더 — 온라인 RC4 도구 | rot-13.com',
      metaDescription:
        '온라인에서 RC4 스트림 암호로 암호화 및 복호화하세요. Text/Hex/Base64 키, RC4-dropN, Hex/Base64 출력을 지원합니다.',
      keywords: 'rc4, rc4 암호, 스트림 암호, rc4-dropn, 대칭 스트림 암호',
      h1: 'RC4 암호 인코더 & 디코더 — 온라인 도구',
      explainer: {
        whatItIs:
          'RC4(Rivest Cipher 4)는 키에서 생성된 의사난수 키 스트림과 평문 바이트를 XOR 연산하는 바이트 단위 대칭 스트림 암호입니다.',
        history:
          '1987년 로널드 라이베스트가 RSA Security를 위해 설계했으며 과거 WEP, 초기 SSL/TLS, PDF 암호화에 널리 사용되었습니다.',
        howItWorks:
          'KSA가 1–256바이트 키로 256바이트 순열을 초기화하고 PRGA가 키 스트림을 출력합니다. RC4-dropN은 초기 N바이트를 버립니다.',
        securityNote:
          'RC4는 암호학적으로 해독되었으며 현대 TLS에서 금지되었습니다. 학습용으로만 사용하세요.',
      },
      settingsNote: '키: "Key" (텍스트) · drop 0 · Hex 출력',
    },
  },
  it: {
    rot13: {
      name: 'ROT13',
      category: 'Sostituzione semplice',
      title: 'Codificatore e Decodificatore ROT 13 — Traduttore ROT13 Online Gratis | rot-13.com',
      metaDescription:
        'Codifica e decodifica ROT 13 all’istante con il nostro traduttore ROT13 online gratuito. Supporta ROT13, ROT5, ROT18 e ROT47 — 100% lato client.',
      keywords: 'rot13, rot 13, traduttore rot13, codificatore rot13, decodificatore rot13, cifrario di cesare',
      h1: 'Codificatore e Decodificatore ROT 13 — Traduttore Online',
      explainer: {
        whatItIs:
          'ROT13 («ruota di 13 posizioni») è un cifrario a sostituzione che sostituisce ogni lettera latina con la lettera situata 13 posizioni più avanti nell’alfabeto.',
        history:
          'Reso popolare sui newsgroup Usenet nei primi anni ’80 (in particolare net.jokes) per nascondere battute, soluzioni di enigmi e spoiler.',
        howItWorks:
          'Poiché l’alfabeto inglese ha 26 lettere, ruotare di 13 è l’inverso di sé stesso: applicare ROT13 due volte restituisce il testo originale, preservando maiuscole e punteggiatura.',
        securityNote:
          'ROT13 non offre alcuna sicurezza crittografica. Serve esclusivamente per offuscare spoiler, enigmi ed esercizi didattici.',
      },
      settingsNote: 'Variante: ROT13 (Lettere A–Z)',
    },
    'enigma-machine': {
      name: 'Macchina Enigma',
      category: 'Macchine cifranti',
      title: 'Simulatore Macchina Enigma (I, M3, M4) — Codificatore & Decodificatore | rot-13.com',
      metaDescription:
        'Cifra e decifra con la Macchina Enigma online. Simulatore autentico Enigma I, M3 e M4 con rotori, riflettore e pannello a prese.',
      keywords: 'macchina enigma, simulatore enigma, cifrario enigma online, decodificatore enigma',
      h1: 'Macchina Enigma — Codificatore e Decodificatore Online',
      explainer: {
        whatItIs:
          'Macchina cifrante elettromeccanica a rotori che mescola le lettere attraverso un pannello a prese, ruote cablate rotanti e un riflettore.',
        history:
          'Brevettata da Arthur Scherbius nel 1918 e violata dai crittoanalisti polacchi e britannici (Marian Rejewski, Alan Turing, Bletchley Park) durante la Seconda Guerra Mondiale.',
        howItWorks:
          'Ogni pressione fa avanzare il rotore destro (attivando il passo centrale e il doppio passo autentico), instradando la corrente attraverso prese, rotori, riflettore e ritorno.',
        securityNote:
          'Storicamente violata perché il riflettore non mappa mai una lettera su sé stessa e per il riutilizzo delle chiavi.',
      },
      settingsNote: 'Enigma I · Rotori I-II-III · Riflettore B · Anelli AAA · Posizioni AAA',
    },
    'affine-cipher': {
      name: 'Cifrario Affine',
      category: 'Sostituzione semplice',
      title: 'Codificatore e Decodificatore Cifrario Affine — Ax+B Mod 26 | rot-13.com',
      metaDescription:
        'Codificatore e decodificatore online gratuito per il cifrario affine. Cifra e decifra con E(x) = (ax + b) mod 26 e inverso modulare automatico.',
      keywords: 'cifrario affine, codificatore affine, decodificatore affine, inverso modulare',
      h1: 'Codificatore e Decodificatore Cifrario Affine — Ax+B Mod 26',
      explainer: {
        whatItIs:
          'Cifrario a sostituzione monoalfabetica che trasforma ogni lettera x (0–25) tramite la formula lineare modulare E(x) = (a·x + b) mod 26.',
        history:
          'Il cifrario affine generalizza sia il cifrario di Cesare (a = 1) sia il cifrario Atbash (a = 25, b = 25).',
        howItWorks:
          'Per garantire una decifratura univoca, il moltiplicatore a deve essere coprimo con 26 (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25). La decifratura moltiplica per l’inverso modulare di a.',
        securityNote:
          'Con sole 12 × 26 = 312 chiavi possibili, il cifrario affine è facilmente violabile con forza bruta o analisi delle frequenze.',
      },
      settingsNote: 'Moltiplicatore a = 5, Scorrimento b = 8',
    },
    'bifid-cipher': {
      name: 'Cifrario Bifido',
      category: 'Quadrato di Polibio',
      title: 'Codificatore e Decodificatore Cifrario Bifido — Strumento Online | rot-13.com',
      metaDescription:
        'Cifra e decifra con il cifrario bifido online. Parole chiave personalizzate, periodo configurabile e quadrato di Polibio 5×5.',
      keywords: 'cifrario bifido, quadrato di polibio, delastelle, cifrario a frazionamento',
      h1: 'Codificatore e Decodificatore Cifrario Bifido — Strumento Online',
      explainer: {
        whatItIs:
          'Cifrario a frazionamento che trasforma le lettere in coordinate di un quadrato di Polibio 5×5 e intercala righe e colonne.',
        history:
          'Inventato intorno al 1901 dal crittografo francese Félix Delastelle.',
        howItWorks:
          'Ogni lettera viene sostituita dalla sua coppia (riga, colonna). In ogni blocco di Periodo si scrivono prima tutte le righe e poi tutte le colonne, riabbinandole in nuove coordinate.',
        securityNote:
          'Il frazionamento diffonde le frequenze delle singole lettere, ma resta vulnerabile alla crittoanalisi moderna.',
      },
      settingsNote: 'Quadrato 5×5 predefinito (I/J uniti) · Periodo 5',
    },
    'bacon-cipher': {
      name: 'Cifrario di Bacone',
      category: 'Sostituzione semplice',
      title: 'Codificatore e Decodificatore Cifrario di Bacone — Traduttore Online | rot-13.com',
      metaDescription:
        'Codifica e decodifica testo con il cifrario di Bacone online. Supporta varianti a 24 e 26 lettere e simboli A/B o 0/1.',
      keywords: 'cifrario di bacone, francis bacon, steganografia, codice binario 5 bit',
      h1: 'Codificatore e Decodificatore Cifrario di Bacone — Traduttore Online',
      explainer: {
        whatItIs:
          'Cifrario steganografico a sostituzione che codifica ogni lettera in un codice binario di 5 caratteri usando due simboli distinti (A/B o 0/1).',
        history:
          'Creato da Sir Francis Bacon nel 1605 per nascondere messaggi segreti in testi stampati alternando due caratteri tipografici.',
        howItWorks:
          'Ogni lettera corrisponde al suo indice a 5 bit (0–25 nella variante a 26 lettere, 0–23 con I=J e U=V in quella classica a 24). Gli spazi vengono ignorati in decodifica.',
        securityNote:
          'Il cifrario di Bacone è una codifica priva di chiave segreta: chiunque conosca la tabella può decodificarlo subito.',
      },
      settingsNote: 'Variante 26 lettere · Simboli A / B',
    },
    rc4: {
      name: 'Cifrario a Flusso RC4',
      category: 'Crittografia moderna',
      title: 'Codificatore e Decodificatore RC4 — Strumento Stream Cipher Online | rot-13.com',
      metaDescription:
        'Cifra e decifra con il cifrario a flusso RC4 online. Chiavi Testo, Hex e Base64, RC4-dropN e output Hex/Base64.',
      keywords: 'rc4, cifrario rc4, rc4 online, stream cipher, rc4-dropn, rivest cipher 4',
      h1: 'Codificatore e Decodificatore RC4 — Strumento Online',
      explainer: {
        whatItIs:
          'RC4 (Rivest Cipher 4) è un cifrario a flusso simmetrico orientato ai byte che esegue lo XOR tra il testo in chiaro e un flusso pseudocasuale.',
        history:
          'Progettato da Ron Rivest nel 1987 per RSA Security e ampiamente usato in WEP, primi SSL/TLS e PDF.',
        howItWorks:
          'L’algoritmo KSA inizializza una permutazione di 256 byte da una chiave di 1–256 byte, e il PRGA genera il flusso. RC4-dropN scarta i primi N byte.',
        securityNote:
          'RC4 è crittograficamente violato e vietato nel TLS moderno. Solo per scopi didattici.',
      },
      settingsNote: 'Chiave: "Key" (Testo) · drop 0 · Output Hex',
    },
  },
};

export function getLocalizedPresets(lang: Lang): ToolPreset[] {
  if (lang === 'en') return TOOL_PRESETS;
  const dict = PRESET_TRANSLATIONS[lang];
  return TOOL_PRESETS.map((preset) => {
    const tr = dict?.[preset.slug];
    if (!tr) return preset;
    return {
      ...preset,
      name: tr.name,
      category: tr.category,
      title: tr.title,
      metaDescription: tr.metaDescription,
      keywords: tr.keywords,
      h1: tr.h1,
      explainer: tr.explainer,
      workedExample: {
        ...preset.workedExample,
        settingsNote: tr.settingsNote,
      },
    };
  });
}

export function getLocalizedPresetBySlug(
  slug: string,
  lang: Lang,
): {
  preset: ToolPreset;
  directionOverride?: 'encode' | 'decode';
  routeSlug: string;
} | null {
  const presets = getLocalizedPresets(lang);
  for (const preset of presets) {
    if (slug === preset.slug) {
      return { preset, routeSlug: slug };
    }
    if (slug === `${preset.slug}-encoder`) {
      return { preset, directionOverride: 'encode', routeSlug: slug };
    }
    if (slug === `${preset.slug}-decoder`) {
      return { preset, directionOverride: 'decode', routeSlug: slug };
    }
  }
  return null;
}
