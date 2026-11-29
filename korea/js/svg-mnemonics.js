// 韓語 40 音專屬「圖像聯想快速記憶法」SVG 插畫（支援一鍵疊合／隱藏插畫）
window.renderMnemonicSVG = function (sound, showArt) {
  const art = getMnemonicArt(sound.id, sound.category);
  const artClass = showArt ? 'mnemonic-art visible' : 'mnemonic-art hidden';

  // Color palette by category
  const colors = {
    basic_vowel:      { bg: '#FFF7ED', border: '#FED7AA', letter: '#EA580C' },
    compound_vowel:   { bg: '#FEFCE8', border: '#FDE68A', letter: '#B45309' },
    basic_consonant:  { bg: '#EEF2FF', border: '#C7D2FE', letter: '#3730A3' },
    double_consonant: { bg: '#ECFDF5', border: '#A7F3D0', letter: '#047857' }
  };
  const pal = colors[sound.category] || colors.basic_vowel;

  return `
    <svg viewBox="0 0 220 148" class="mnemonic-svg" role="img" aria-label="${sound.char} 圖像記憶插畫">
      <rect x="2" y="2" width="216" height="144" rx="18" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.8"/>
      <!-- Subtle notebook grid -->
      <line x1="110" y1="14" x2="110" y2="134" stroke="${pal.border}" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/>
      <line x1="20" y1="74" x2="200" y2="74" stroke="${pal.border}" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/>

      <!-- Illustrated Mnemonic Layer -->
      <g class="${artClass}">
        ${art}
      </g>

      <!-- Hangul Character Overlay -->
      <text x="110" y="95" text-anchor="middle" font-family="'Noto Sans KR', sans-serif" font-size="76" font-weight="800"
            fill="${pal.letter}" opacity="${showArt ? '0.88' : '1'}" class="mnemonic-char-overlay">
        ${sound.char}
      </text>
    </svg>
  `;
};

function getMnemonicArt(id) {
  switch (id) {
    // === 10 Basic Vowels ===
    case 'v_a': // ㅏ 站立伸出右手喊「啊！」
      return `
        <circle cx="101" cy="24" r="11" fill="#FDBA74" stroke="#EA580C" stroke-width="2"/>
        <circle cx="105" cy="22" r="1.8" fill="#7C2D12"/>
        <path d="M138,54 Q158,44 166,60 Q158,76 138,66 Z" fill="#FED7AA" stroke="#FB923C" stroke-width="1.8"/>
        <text x="154" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#C2410C">啊!</text>
        <path d="M130,66 L142,66" stroke="#FB923C" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'v_ya': // ㅑ 雙手歡呼「呀！」
      return `
        <circle cx="101" cy="24" r="11" fill="#FDBA74" stroke="#EA580C" stroke-width="2"/>
        <path d="M142,40 L162,32 M142,84 L162,92" stroke="#FB923C" stroke-width="3" stroke-linecap="round"/>
        <text x="172" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#C2410C">呀!</text>
        <polygon points="168,26 171,32 178,33 173,37 174,44 168,40 162,44 163,37 158,33 165,32" fill="#F59E0B"/>
      `;
    case 'v_eo': // ㅓ 肚子向內凹「餓了」
      return `
        <circle cx="120" cy="24" r="11" fill="#FDBA74" stroke="#EA580C" stroke-width="2"/>
        <path d="M44,58 Q60,46 80,58 Q60,72 44,58 Z" fill="#FED7AA" stroke="#FB923C" stroke-width="1.8"/>
        <text x="62" y="62" text-anchor="middle" font-size="11.5" font-weight="800" fill="#C2410C">餓～</text>
        <path d="M84,72 Q76,72 78,66" fill="none" stroke="#EA580C" stroke-width="2" stroke-dasharray="2 2"/>
      `;
    case 'v_yeo': // ㅕ 雙倍餓「喲～」
      return `
        <circle cx="120" cy="24" r="11" fill="#FDBA74" stroke="#EA580C" stroke-width="2"/>
        <rect x="34" y="48" width="44" height="32" rx="10" fill="#FED7AA" stroke="#FB923C" stroke-width="1.8"/>
        <text x="56" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#C2410C">+y 喲!</text>
      `;
    case 'v_o': // ㅗ 太陽升起 / 戴斗笠
      return `
        <circle cx="110" cy="46" r="22" fill="#FDE047" opacity="0.85"/>
        <path d="M110,16 L110,22 M84,26 L88,30 M136,26 L132,30" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
        <path d="M56,92 Q110,82 164,92 L164,104 L56,104 Z" fill="#86EFAC" opacity="0.5"/>
        <text x="174" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#C2410C">日出喔!</text>
      `;
    case 'v_yo': // ㅛ 舉雙手說 Yo!
      return `
        <circle cx="110" cy="46" r="24" fill="#FEF08A" opacity="0.7"/>
        <text x="172" y="54" text-anchor="middle" font-size="15" font-weight="900" fill="#EA580C">YO!</text>
        <text x="48" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#F59E0B">♫</text>
      `;
    case 'v_u': // ㅜ 哭臉流淚 ㅜ_ㅜ
      return `
        <ellipse cx="110" cy="76" rx="54" ry="42" fill="#DBEAFE" opacity="0.75"/>
        <path d="M110,104 Q103,118 110,124 Q117,118 110,104 Z" fill="#3B82F6"/>
        <text x="174" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1D4ED8">嗚嗚ㅜ_ㅜ</text>
      `;
    case 'v_yu': // ㅠ 大哭兩行淚 ㅠㅠ
      return `
        <ellipse cx="110" cy="76" rx="58" ry="44" fill="#DBEAFE" opacity="0.75"/>
        <path d="M98,104 Q92,118 98,124 Q104,118 98,104 Z" fill="#3B82F6"/>
        <path d="M122,104 Q116,118 122,124 Q128,118 122,104 Z" fill="#2563EB"/>
        <text x="176" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1D4ED8">ㅠㅠ 優</text>
      `;
    case 'v_eu': // ㅡ 平坦地平線
      return `
        <rect x="26" y="80" width="168" height="28" rx="8" fill="#BBF7D0" opacity="0.65"/>
        <path d="M40,60 L60,60 M45,56 L40,60 L45,64" stroke="#EA580C" stroke-width="2" fill="none"/>
        <path d="M180,60 L160,60 M175,56 L180,60 L175,64" stroke="#EA580C" stroke-width="2" fill="none"/>
        <text x="110" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#15803D">拉平一條地平線</text>
      `;
    case 'v_i': // ㅣ 數字 1 / 直立柱子
      return `
        <rect x="95" y="28" width="30" height="84" rx="12" fill="#FED7AA" opacity="0.7"/>
        <text x="166" y="76" text-anchor="middle" font-size="22" font-weight="900" fill="#EA580C">= 1</text>
        <text x="166" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#9A3412">直直唸 ㄧ</text>
      `;

    // === 11 Compound Vowels (Formula Visuals) ===
    case 'cv_ae':
      return makeCompoundBadge('ㅏ', 'ㅣ', '像 H 喊「欸」');
    case 'cv_yae':
      return makeCompoundBadge('ㅑ', 'ㅣ', '+y 喊「耶」');
    case 'cv_e':
      return makeCompoundBadge('ㅓ', 'ㅣ', '靠柱子「欸」');
    case 'cv_ye':
      return makeCompoundBadge('ㅕ', 'ㅣ', 'Yes! 예');
    case 'cv_wa':
      return makeCompoundBadge('ㅗ', 'ㅏ', 'o+a → 哇!');
    case 'cv_wae':
      return makeCompoundBadge('ㅗ', 'ㅐ', '為什麼 왜?');
    case 'cv_oe':
      return makeCompoundBadge('ㅗ', 'ㅣ', '三胞胎唸 we');
    case 'cv_wo':
      return makeCompoundBadge('ㅜ', 'ㅓ', 'u+eo → 窩');
    case 'cv_we':
      return makeCompoundBadge('ㅜ', 'ㅔ', 'Wedding 웨');
    case 'cv_wi':
      return makeCompoundBadge('ㅜ', 'ㅣ', 'We 威!');
    case 'cv_ui':
      return makeCompoundBadge('ㅡ', 'ㅣ', '醫生 의사');

    // === 14 Basic Consonants ===
    case 'c_g': // ㄱ 手槍 Gun
      return `
        <rect x="74" y="42" width="66" height="22" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
        <rect x="118" y="56" width="22" height="50" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
        <circle cx="58" cy="53" r="6" fill="#FDE047"/>
        <text x="176" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3">Gun</text>
        <text x="176" y="70" text-anchor="middle" font-size="10.5" fill="#4338CA">手槍 g</text>
      `;
    case 'c_n': // ㄴ 鼻子 Nose
      return `
        <circle cx="116" cy="48" r="7" fill="#1E293B"/>
        <path d="M84,42 L84,96 L142,96" fill="none" stroke="#FDBA74" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
        <text x="174" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3">Nose</text>
        <text x="174" y="80" text-anchor="middle" font-size="10.5" fill="#4338CA">鼻子 n</text>
      `;
    case 'c_d': // ㄷ 門框 Door
      return `
        <rect x="78" y="40" width="64" height="68" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
        <circle cx="132" cy="74" r="4.5" fill="#B45309"/>
        <text x="178" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3">Door</text>
        <text x="178" y="82" text-anchor="middle" font-size="10.5" fill="#4338CA">門框 d</text>
      `;
    case 'c_r': // ㄹ 彎曲跑道 Run
      return `
        <path d="M76,46 L142,46 L142,72 L78,72 L78,98 L146,98" fill="none" stroke="#A5B4FC" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
        <text x="178" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3">Run</text>
        <text x="178" y="80" text-anchor="middle" font-size="10.5" fill="#4338CA">跑道 r/l</text>
      `;
    case 'c_m': // ㅁ 嘴巴 Mouth / 地圖 Map
      return `
        <rect x="74" y="40" width="72" height="64" rx="8" fill="#BBF7D0" stroke="#16A34A" stroke-width="2.2"/>
        <path d="M90,54 L106,84 L126,56" fill="none" stroke="#15803D" stroke-width="2" stroke-dasharray="3 3"/>
        <circle cx="126" cy="56" r="4" fill="#DC2626"/>
        <text x="180" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3">Map</text>
        <text x="180" y="82" text-anchor="middle" font-size="10.5" fill="#4338CA">口/地圖 m</text>
      `;
    case 'c_b': // ㅂ 水桶 Bucket
      return `
        <path d="M84,42 L84,102 L136,102 L136,42" fill="none" stroke="#60A5FA" stroke-width="6"/>
        <rect x="86" y="72" width="48" height="28" fill="#93C5FD" opacity="0.85"/>
        <path d="M84,42 Q110,18 136,42" fill="none" stroke="#3B82F6" stroke-width="3"/>
        <text x="178" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3730A3">Bucket</text>
        <text x="178" y="82" text-anchor="middle" font-size="10.5" fill="#4338CA">水桶 b</text>
      `;
    case 'c_s': // ㅅ 山峰 Summit
      return `
        <polygon points="110,28 58,108 162,108" fill="#A7F3D0" stroke="#059669" stroke-width="2"/>
        <polygon points="110,28 96,52 124,52" fill="#FFFFFF"/>
        <text x="178" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#3730A3">Summit</text>
        <text x="178" y="70" text-anchor="middle" font-size="10.5" fill="#4338CA">山峰 s</text>
      `;
    case 'c_ng': // ㅇ 圓圈 0
      return `
        <circle cx="110" cy="72" r="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="178" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#475569">= 0</text>
        <text x="178" y="80" text-anchor="middle" font-size="10" fill="#64748B">字首無聲</text>
      `;
    case 'c_j': // ㅈ 跳躍 Jump
      return `
        <circle cx="110" cy="30" r="10" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <path d="M62,116 Q110,104 158,116" fill="none" stroke="#818CF8" stroke-width="2.5" stroke-dasharray="4 3"/>
        <text x="178" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3">Jump</text>
        <text x="178" y="80" text-anchor="middle" font-size="10.5" fill="#4338CA">跳躍 j</text>
      `;
    case 'c_ch': // ㅊ 冒煙噴氣 ch
      return `
        <circle cx="110" cy="24" r="8" fill="#FECACA"/>
        <circle cx="122" cy="18" r="6" fill="#FCA5A5"/>
        <path d="M150,52 Q164,46 178,52 M150,62 Q164,56 178,62" fill="none" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
        <text x="176" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">ㅈ+噴氣</text>
      `;
    case 'c_k': // ㅋ 鑰匙 Key / ㅋㅋㅋ
      return `
        <circle cx="62" cy="70" r="16" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>
        <circle cx="62" cy="70" r="5" fill="#EEF2FF"/>
        <path d="M154,54 L178,50 M154,66 L180,66 M154,78 L178,82" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
        <text x="176" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">Key ㄎ</text>
      `;
    case 'c_t': // ㅌ 三層高塔 Tower
      return `
        <rect x="78" y="38" width="64" height="68" rx="6" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2"/>
        <path d="M154,54 L178,50 M154,66 L180,66 M154,78 L178,82" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
        <text x="176" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Tower ㄊ</text>
      `;
    case 'c_p': // ㅍ 圓周率 π (Pi)
      return `
        <rect x="64" y="36" width="92" height="72" rx="14" fill="#FCE7F3" stroke="#EC4899" stroke-width="2" opacity="0.8"/>
        <text x="178" y="64" text-anchor="middle" font-size="22" font-weight="900" fill="#BE185D">π</text>
        <text x="178" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9D174D">Pi ㄆ!</text>
      `;
    case 'c_h': // ㅎ 戴帽子笑哈哈 Happy
      return `
        <circle cx="110" cy="84" r="24" fill="#FEF08A" opacity="0.9"/>
        <path d="M100,82 Q110,94 120,82" fill="none" stroke="#EA580C" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M84,54 L136,54 L126,38 L94,38 Z" fill="#F87171" opacity="0.65"/>
        <text x="178" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Happy</text>
        <text x="178" y="80" text-anchor="middle" font-size="10.5" fill="#991B1B">戴帽哈!</text>
      `;

    // === 5 Double Consonants ===
    case 'dc_kk':
      return makeDoubleBadge('ㄱ', '雙倍緊繃・不吹氣');
    case 'dc_tt':
      return makeDoubleBadge('ㄷ', '草莓 딸기 的 따');
    case 'dc_pp':
      return makeDoubleBadge('ㅂ', '歐巴 오빠 的 빠');
    case 'dc_ss':
      return makeDoubleBadge('ㅅ', '銳利緊密「嘶」');
    case 'dc_jj':
      return makeDoubleBadge('ㅈ', '炸醬麵 짜장면');

    default:
      return '';
  }
}

function makeCompoundBadge(a, b, label) {
  return `
    <rect x="18" y="14" width="66" height="28" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="51" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309">${a} ＋ ${b}</text>
    <rect x="128" y="106" width="80" height="26" rx="13" fill="#FFFBEB" stroke="#FCD34D" stroke-width="1.5"/>
    <text x="168" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">${label}</text>
  `;
}

function makeDoubleBadge(base, label) {
  return `
    <rect x="16" y="14" width="76" height="28" rx="14" fill="#D1FAE5" stroke="#10B981" stroke-width="1.5"/>
    <text x="54" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">${base} ＋ ${base}</text>
    <circle cx="110" cy="74" r="44" fill="none" stroke="#34D399" stroke-width="3" stroke-dasharray="6 4" opacity="0.7"/>
    <rect x="114" y="108" width="96" height="24" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
    <text x="162" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">${label}</text>
  `;
}
