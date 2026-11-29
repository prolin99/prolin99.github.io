// 發音嘴型（母音正面）與口腔剖面＋氣流標記（子音側面）SVG 產生器
window.renderArticulationSVG = function (sound) {
  if (sound.artType === 'vowel') {
    return renderVowelMouthSVG(sound.mouthShape);
  }
  return renderConsonantOralSVG(sound.place, sound.airflow);
};

function drawSingleMouth(type, cx, cy, scale) {
  const s = scale || 1;
  const gOpen = `<g transform="translate(${cx},${cy}) scale(${s})">`;
  const gClose = `</g>`;
  // Soft face oval backdrop
  const face = `<ellipse cx="0" cy="0" rx="52" ry="42" fill="#FFF3E8" stroke="#F0D8C4" stroke-width="2"/>`;

  let mouth = '';
  let guide = '';

  switch (type) {
    case 'wide_open': // ㅏ
      mouth = `
        <ellipse cx="0" cy="4" rx="22" ry="20" fill="#B91C1C" stroke="#E06D53" stroke-width="4.5"/>
        <path d="M-15,-5 Q0,-2 15,-5 L15,-9 Q0,-12 -15,-9 Z" fill="#FFFFFF"/>
        <ellipse cx="0" cy="15" rx="13" ry="6" fill="#F87171"/>
      `;
      guide = `
        <path d="M0,-24 L0,-33 M-4,-29 L0,-34 L4,-29" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M0,28 L0,37 M-4,33 L0,38 L4,33" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
      `;
      break;

    case 'vertical_relaxed': // ㅓ
      mouth = `
        <ellipse cx="0" cy="3" rx="16" ry="15" fill="#B91C1C" stroke="#E06D53" stroke-width="4"/>
        <path d="M-11,-5 Q0,-3 11,-5 L11,-8 Q0,-10 -11,-8 Z" fill="#FFFFFF"/>
        <ellipse cx="0" cy="11" rx="9" ry="5" fill="#F87171"/>
      `;
      guide = `
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">自然微張・不嘟嘴</text>
      `;
      break;

    case 'small_round': // ㅗ
      mouth = `
        <circle cx="0" cy="2" r="14" fill="#E06D53"/>
        <circle cx="0" cy="2" r="8.5" fill="#7F1D1D"/>
        <circle cx="0" cy="2" r="20" fill="none" stroke="#E06D53" stroke-width="1.5" stroke-dasharray="4 3"/>
      `;
      guide = `
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">雙唇往前嘟小圓</text>
      `;
      break;

    case 'pucker_tight': // ㅜ
      mouth = `
        <circle cx="0" cy="2" r="13" fill="#E06D53"/>
        <circle cx="0" cy="2" r="5" fill="#7F1D1D"/>
        <path d="M-24,2 L-16,2 M-19,-1 L-15,2 L-19,5" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M24,2 L16,2 M19,-1 L15,2 L19,5" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
      `;
      guide = `
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">噘嘴吹口哨狀</text>
      `;
      break;

    case 'flat_line': // ㅡ
      mouth = `
        <rect x="-25" y="-4" width="50" height="10" rx="5" fill="#991B1B" stroke="#E06D53" stroke-width="3.5"/>
        <line x1="-20" y1="1" x2="20" y2="1" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      `;
      guide = `
        <path d="M-30,1 L-40,1 M-36,-3 L-41,1 L-36,5" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M30,1 L40,1 M36,-3 L41,1 L36,5" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">嘴角拉平一條線</text>
      `;
      break;

    case 'smile_i': // ㅣ
      mouth = `
        <path d="M-26,-2 Q0,-10 26,-2 Q0,16 -26,-2 Z" fill="#991B1B" stroke="#E06D53" stroke-width="3.5"/>
        <path d="M-19,-2 Q0,-6 19,-2 Q0,4 -19,-2 Z" fill="#FFFFFF"/>
      `;
      guide = `
        <path d="M-31,0 L-41,0 M-37,-4 L-42,0 L-37,4" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M31,0 L41,0 M37,-4 L42,0 L37,4" stroke="#E06D53" stroke-width="2" fill="none" stroke-linecap="round"/>
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">兩側拉開微笑</text>
      `;
      break;

    case 'mid_open_ae': // ㅐ
      mouth = `
        <ellipse cx="0" cy="3" rx="23" ry="13" fill="#B91C1C" stroke="#E06D53" stroke-width="4"/>
        <path d="M-17,-3 Q0,-1 17,-3 L17,-6 Q0,-8 -17,-6 Z" fill="#FFFFFF"/>
        <ellipse cx="0" cy="10" rx="13" ry="4.5" fill="#F87171"/>
      `;
      guide = `
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">較大開口「ㄝ」</text>
      `;
      break;

    case 'mid_e': // ㅔ
    default:
      mouth = `
        <ellipse cx="0" cy="3" rx="22" ry="9" fill="#B91C1C" stroke="#E06D53" stroke-width="3.8"/>
        <path d="M-16,-1 Q0,0 16,-1 L16,-4 Q0,-5 -16,-4 Z" fill="#FFFFFF"/>
      `;
      guide = `
        <text x="0" y="34" text-anchor="middle" font-size="10" fill="#9A5B44" font-weight="600">放鬆微笑小開口「ㄝ」</text>
      `;
      break;
  }

  return `${gOpen}${face}${mouth}${guide}${gClose}`;
}

function renderVowelMouthSVG(shape) {
  const glides = {
    glide_i_a:   { from: 'smile_i',       to: 'wide_open',        fromLabel: '이 (i)',  toLabel: '아 (a)' },
    glide_i_eo:  { from: 'smile_i',       to: 'vertical_relaxed', fromLabel: '이 (i)',  toLabel: '어 (eo)' },
    glide_i_o:   { from: 'smile_i',       to: 'small_round',      fromLabel: '이 (i)',  toLabel: '오 (o)' },
    glide_i_u:   { from: 'smile_i',       to: 'pucker_tight',     fromLabel: '이 (i)',  toLabel: '우 (u)' },
    glide_i_e:   { from: 'smile_i',       to: 'mid_e',            fromLabel: '이 (i)',  toLabel: '에 (e)' },
    glide_o_a:   { from: 'small_round',   to: 'wide_open',        fromLabel: '오 (o)',  toLabel: '아 (a)' },
    glide_o_e:   { from: 'small_round',   to: 'mid_e',            fromLabel: '오 (o)',  toLabel: '에 (e)' },
    glide_u_eo:  { from: 'pucker_tight',  to: 'vertical_relaxed', fromLabel: '우 (u)',  toLabel: '어 (eo)' },
    glide_u_i:   { from: 'pucker_tight',  to: 'smile_i',          fromLabel: '우 (u)',  toLabel: '이 (i)' },
    glide_eu_i:  { from: 'flat_line',     to: 'smile_i',          fromLabel: '으 (eu)', toLabel: '이 (i)' }
  };

  if (glides[shape]) {
    const g = glides[shape];
    return `
      <svg viewBox="0 0 260 118" class="art-svg" role="img" aria-label="母音嘴型滑動圖示">
        <rect x="2" y="2" width="256" height="114" rx="16" fill="#FFFDF9" stroke="#F1E5D8" stroke-width="1.5"/>
        ${drawSingleMouth(g.from, 64, 52, 0.8)}
        <text x="64" y="103" text-anchor="middle" font-size="11.5" font-weight="700" fill="#57534E">${g.fromLabel}</text>
        <g class="glide-arrow">
          <line x1="114" y1="52" x2="144" y2="52" stroke="#E06D53" stroke-width="3" stroke-linecap="round"/>
          <polyline points="136,44 146,52 136,60" fill="none" stroke="#E06D53" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="130" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#E06D53">快速滑動</text>
        </g>
        ${drawSingleMouth(g.to, 196, 52, 0.8)}
        <text x="196" y="103" text-anchor="middle" font-size="11.5" font-weight="700" fill="#C2410C">${g.toLabel}</text>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 260 118" class="art-svg" role="img" aria-label="母音嘴型圖示">
      <rect x="2" y="2" width="256" height="114" rx="16" fill="#FFFDF9" stroke="#F1E5D8" stroke-width="1.5"/>
      ${drawSingleMouth(shape, 130, 56, 1.05)}
    </svg>
  `;
}

function renderConsonantOralSVG(place, airflow) {
  // Side profile facing LEFT: lips at x~68, alveolar ridge at x~92, hard palate x~116, velum x~140, throat x~155
  let tonguePath = 'M158,108 Q138,84 114,84 Q92,84 82,88 Q92,102 125,108 Z';
  let contactX = 94, contactY = 58, placeLabel = '舌尖・上齒齦';
  let nasalFlow = '';

  switch (place) {
    case 'bilabial':
    case 'bilabial_nasal':
      tonguePath = 'M158,108 Q138,88 112,88 Q90,88 80,90 Q95,104 128,108 Z';
      contactX = 68; contactY = 74;
      placeLabel = place === 'bilabial_nasal' ? '雙唇閉合＋鼻腔共鳴' : '上下雙唇接觸';
      break;
    case 'alveolar':
    case 'alveolar_nasal':
    case 'alveolar_tap':
    case 'alveolar_fric':
      tonguePath = 'M158,108 Q136,84 112,78 Q94,72 88,58 Q102,86 128,108 Z';
      contactX = 88; contactY = 57;
      if (place === 'alveolar_nasal') placeLabel = '舌尖頂齒齦＋鼻腔共鳴';
      else if (place === 'alveolar_tap') placeLabel = '舌尖輕彈上齒齦';
      else if (place === 'alveolar_fric') placeLabel = '舌尖近齒齦摩擦氣流';
      else placeLabel = '舌尖抵上齒齦';
      break;
    case 'palatal':
      tonguePath = 'M158,108 Q138,80 116,56 Q96,64 84,82 Q102,94 128,108 Z';
      contactX = 114; contactY = 54;
      placeLabel = '舌面中前段抵硬顎';
      break;
    case 'velar':
      tonguePath = 'M158,108 Q148,68 136,56 Q116,74 92,86 Q112,100 132,108 Z';
      contactX = 136; contactY = 55;
      placeLabel = '舌根抵後方軟顎';
      break;
    case 'glottal':
      tonguePath = 'M158,108 Q138,88 112,88 Q90,88 80,90 Q95,104 128,108 Z';
      contactX = 152; contactY = 86;
      placeLabel = '喉嚨直接呼出氣流';
      break;
    case 'glottal_zero':
      tonguePath = 'M158,108 Q138,88 112,88 Q90,88 80,90 Q95,104 128,108 Z';
      contactX = 152; contactY = 86;
      placeLabel = '字首靜音（佔位用）';
      break;
  }

  if (airflow === 'nasal') {
    nasalFlow = `
      <path d="M142,60 Q120,30 76,40" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="4 3"/>
      <polyline points="82,35 74,40 82,45" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linecap="round"/>
      <text x="110" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">鼻腔出氣</text>
    `;
  }

  // Right-side airflow / tension badge panel
  let airflowBadge = '';
  if (airflow === 'aspirated') {
    airflowBadge = `
      <g transform="translate(182, 18)">
        <rect x="0" y="0" width="70" height="82" rx="12" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
        <path d="M14,28 Q26,22 38,28 T58,28" fill="none" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M12,38 Q26,32 40,38 T60,38" fill="none" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M16,48 Q28,42 40,48 T56,48" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
        <text x="35" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">強送氣！</text>
        <text x="35" y="76" text-anchor="middle" font-size="8.5" fill="#991B1B">會吹動紙張</text>
      </g>
    `;
  } else if (airflow === 'tense') {
    airflowBadge = `
      <g transform="translate(182, 18)">
        <rect x="0" y="0" width="70" height="82" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
        <polygon points="35,14 40,26 53,26 42,34 46,47 35,39 24,47 28,34 17,26 30,26" fill="#059669"/>
        <text x="35" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">用力緊音</text>
        <text x="35" y="76" text-anchor="middle" font-size="8.5" fill="#065F46">憋氣不吹風</text>
      </g>
    `;
  } else if (airflow === 'nasal') {
    airflowBadge = `
      <g transform="translate(182, 18)">
        <rect x="0" y="0" width="70" height="82" rx="12" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
        <path d="M22,42 Q35,16 48,42" fill="none" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="35" cy="24" r="4" fill="#3B82F6"/>
        <text x="35" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1D4ED8">柔和鼻音</text>
        <text x="35" y="76" text-anchor="middle" font-size="8.5" fill="#1E40AF">鼻腔共鳴</text>
      </g>
    `;
  } else if (airflow === 'zero') {
    airflowBadge = `
      <g transform="translate(182, 18)">
        <rect x="0" y="0" width="70" height="82" rx="12" fill="#F5F5F4" stroke="#D6D3D1" stroke-width="1.5"/>
        <circle cx="35" cy="33" r="14" fill="none" stroke="#78716C" stroke-width="3" stroke-dasharray="4 3"/>
        <text x="35" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#78716C">0</text>
        <text x="35" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#57534E">字首無聲</text>
        <text x="35" y="76" text-anchor="middle" font-size="8.5" fill="#78716C">僅作佔位</text>
      </g>
    `;
  } else {
    airflowBadge = `
      <g transform="translate(182, 18)">
        <rect x="0" y="0" width="70" height="82" rx="12" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1.5"/>
        <path d="M18,34 Q35,28 52,34" fill="none" stroke="#4F46E5" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M22,44 Q35,40 48,44" fill="none" stroke="#818CF8" stroke-width="2" stroke-linecap="round"/>
        <text x="35" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3730A3">自然平音</text>
        <text x="35" y="76" text-anchor="middle" font-size="8.5" fill="#4338CA">輕柔送氣</text>
      </g>
    `;
  }

  // Airflow puff out of mouth (left side)
  let mouthPuff = '';
  if (airflow === 'aspirated') {
    mouthPuff = `
      <path d="M56,72 L30,66 M56,76 L24,76 M56,80 L30,86" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/>
    `;
  } else if (airflow === 'plain') {
    mouthPuff = `
      <path d="M54,75 L38,75" stroke="#6366F1" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/>
    `;
  }

  return `
    <svg viewBox="0 0 260 128" class="art-svg" role="img" aria-label="子音口腔發音部位剖面圖">
      <rect x="2" y="2" width="256" height="124" rx="16" fill="#FFFDF9" stroke="#E7E5E4" stroke-width="1.5"/>

      <!-- Head & Oral Cavity Side Profile (facing left) -->
      <path d="M74,14 L60,40 L72,44 L67,60 Q62,65 70,68 Q63,74 70,79 L74,93 Q88,103 118,103 L164,103 L164,14 Z"
            fill="#FDECD8" stroke="#D6B598" stroke-width="1.8" stroke-linejoin="round"/>

      <!-- Oral Cavity Dark Interior -->
      <path d="M71,64 Q84,48 114,46 Q144,46 154,68 L154,98 L80,92 Q70,80 71,64 Z" fill="#FFF1F2" stroke="#E5B8B8" stroke-width="1.2"/>

      <!-- Upper Front Tooth -->
      <path d="M77,57 L83,57 L82,66 L77,65 Z" fill="#FFFFFF" stroke="#D6D3D1" stroke-width="1"/>

      <!-- Tongue -->
      <path d="${tonguePath}" fill="#F87171" stroke="#DC2626" stroke-width="1.5" transform="translate(0,-5)"/>

      <!-- Nasal Flow (if nasal) -->
      ${nasalFlow}

      <!-- Contact / Articulation Highlight Dot -->
      ${airflow !== 'zero' ? `
        <circle cx="${contactX}" cy="${contactY - 4}" r="9" fill="#4F46E5" opacity="0.22" class="pulse-dot"/>
        <circle cx="${contactX}" cy="${contactY - 4}" r="4.5" fill="#4F46E5" stroke="#FFFFFF" stroke-width="1.5"/>
      ` : ''}

      <!-- Mouth Airflow Puff -->
      ${mouthPuff}

      <!-- Place Label -->
      <text x="108" y="119" text-anchor="middle" font-size="10" font-weight="700" fill="#44403C">${placeLabel}</text>

      <!-- Airflow / Force Indicator Badge -->
      ${airflowBadge}
    </svg>
  `;
}
