// 韓語 40 音互動學習筆記 — 主應用程式邏輯
(function () {
  const SOUNDS = window.KOREA_SOUNDS || [];
  const WORDS = window.KOREA_STARTER_WORDS || [];
  const TIPS = window.KOREA_BEGINNER_TIPS || [];

  // Unicode 韓文音節合成順序表 (19 初聲 × 21 中聲)
  const INITIALS = [
    { char: 'ㄱ', rom: 'g' },  { char: 'ㄲ', rom: 'kk' }, { char: 'ㄴ', rom: 'n' },
    { char: 'ㄷ', rom: 'd' },  { char: 'ㄸ', rom: 'tt' }, { char: 'ㄹ', rom: 'r' },
    { char: 'ㅁ', rom: 'm' },  { char: 'ㅂ', rom: 'b' },  { char: 'ㅃ', rom: 'pp' },
    { char: 'ㅅ', rom: 's' },  { char: 'ㅆ', rom: 'ss' }, { char: 'ㅇ', rom: '' },
    { char: 'ㅈ', rom: 'j' },  { char: 'ㅉ', rom: 'jj' }, { char: 'ㅊ', rom: 'ch' },
    { char: 'ㅋ', rom: 'k' },  { char: 'ㅌ', rom: 't' },  { char: 'ㅍ', rom: 'p' },
    { char: 'ㅎ', rom: 'h' }
  ];

  const MEDIALS = [
    { char: 'ㅏ', rom: 'a',   layout: 'lr'  }, { char: 'ㅐ', rom: 'ae',  layout: 'lr'  },
    { char: 'ㅑ', rom: 'ya',  layout: 'lr'  }, { char: 'ㅒ', rom: 'yae', layout: 'lr'  },
    { char: 'ㅓ', rom: 'eo',  layout: 'lr'  }, { char: 'ㅔ', rom: 'e',   layout: 'lr'  },
    { char: 'ㅕ', rom: 'yeo', layout: 'lr'  }, { char: 'ㅖ', rom: 'ye',  layout: 'lr'  },
    { char: 'ㅗ', rom: 'o',   layout: 'tb'  }, { char: 'ㅘ', rom: 'wa',  layout: 'mix' },
    { char: 'ㅙ', rom: 'wae', layout: 'mix' }, { char: 'ㅚ', rom: 'oe',  layout: 'mix' },
    { char: 'ㅛ', rom: 'yo',  layout: 'tb'  }, { char: 'ㅜ', rom: 'u',   layout: 'tb'  },
    { char: 'ㅝ', rom: 'wo',  layout: 'mix' }, { char: 'ㅞ', rom: 'we',  layout: 'mix' },
    { char: 'ㅟ', rom: 'wi',  layout: 'mix' }, { char: 'ㅠ', rom: 'yu',  layout: 'tb'  },
    { char: 'ㅡ', rom: 'eu',  layout: 'tb'  }, { char: 'ㅢ', rom: 'ui',  layout: 'mix' },
    { char: 'ㅣ', rom: 'i',   layout: 'lr'  }
  ];

  // 介面顯示順（依照 40 音教學順）
  const PICKER_C_ORDER = ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ','ㄲ','ㄸ','ㅃ','ㅆ','ㅉ'];
  const PICKER_V_ORDER = ['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ','ㅐ','ㅒ','ㅔ','ㅖ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ','ㅢ'];
  // 40 音拼音總表母音順序（完全對應使用者提供之「韓文字母拼音總表」）
  const MATRIX_V_BASIC = ['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ'];
  const MATRIX_V_COMPOUND = ['ㅐ','ㅔ','ㅒ','ㅖ','ㅘ','ㅙ','ㅚ','ㅢ','ㅝ','ㅞ','ㅟ'];
  const MATRIX_V_ALL = MATRIX_V_BASIC.concat(MATRIX_V_COMPOUND);

  const STORAGE_KEY = 'korea40_mastered_v1';

  const state = {
    activeTab: 'chart',
    soundFilter: 'all',
    wordTheme: 'all',
    selectedSoundId: 'v_a',
    showMnemonicArt: true,
    mastered: loadMastered(),
    combinerC: 'ㄱ',
    combinerV: 'ㅏ',
    // 399 字拼音總表狀態
    matrixFilter: 'all',
    matrixShowRoman: false,
    matrixActiveC: 'ㄱ',
    matrixActiveV: 'ㅏ',
    matrixRowPlaying: false
  };

  let rowPlayTimer = null;
  let rowPlaySession = 0;

  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch (e) {}
    return new Set();
  }

  function saveMastered() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.mastered)));
    } catch (e) {}
    const el = document.getElementById('masteredCount');
    if (el) el.textContent = state.mastered.size;
  }

  function getSoundById(id) {
    return SOUNDS.find(s => s.id === id) || SOUNDS[0];
  }

  function formatInlineBold(text) {
    return String(text || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function composeHangul(cChar, vChar) {
    const cIdx = INITIALS.findIndex(x => x.char === cChar);
    const vIdx = MEDIALS.findIndex(x => x.char === vChar);
    if (cIdx < 0 || vIdx < 0) return { char: '가', rom: 'ga', layout: 'lr' };
    const code = 0xAC00 + (cIdx * 21 + vIdx) * 28;
    const cRom = INITIALS[cIdx].rom;
    const vObj = MEDIALS[vIdx];
    // Special palatalization hint: ㅅ + i/y sounds like sh
    let rom = cRom + vObj.rom;
    if (cChar === 'ㅅ' && ['i','ya','yeo','yo','yu','yae','ye','wi'].includes(vObj.rom)) {
      rom = 'sh' + vObj.rom;
    }
    return {
      char: String.fromCharCode(code),
      rom,
      layout: vObj.layout
    };
  }

  // ==================== 1. 渲染 40 音互動表 ====================
  function renderSoundChart() {
    const container = document.getElementById('soundChartContainer');
    const groups = [
      { key: 'basic_vowel',      cls: 'group-bv', title: '基本母音', sub: '10 個核心母音・多一劃加 y', count: 10 },
      { key: 'compound_vowel',   cls: 'group-cv', title: '複合母音', sub: '11 個組合母音・兩音快速滑動', count: 11 },
      { key: 'basic_consonant',  cls: 'group-bc', title: '基本子音', sub: '9 個平音／鼻音 ＋ 5 個強送氣音', count: 14 },
      { key: 'double_consonant', cls: 'group-dc', title: '雙子音（緊音）', sub: '5 個用力憋氣、不送氣緊音', count: 5 }
    ];

    const visibleGroups = state.soundFilter === 'all'
      ? groups
      : groups.filter(g => g.key === state.soundFilter);

    container.innerHTML = visibleGroups.map(g => {
      const items = SOUNDS.filter(s => s.category === g.key);
      return `
        <div class="chart-group ${g.cls}">
          <div class="chart-group-header">
            <div class="chart-group-title">
              <span>${g.title}</span>
              <span class="group-tag">${g.count} 音</span>
            </div>
            <span class="chart-group-sub">${g.sub}</span>
          </div>
          <div class="sound-grid">
            ${items.map(s => {
              const isSelected = s.id === state.selectedSoundId;
              const isMastered = state.mastered.has(s.id);
              const aspBadge = s.subType === 'aspirated'
                ? `<span class="tile-badge tile-badge-asp" title="強送氣音">氣</span>`
                : '';
              const checkMark = isMastered
                ? `<span class="tile-mastered-check" title="已熟記">✓</span>`
                : '';
              return `
                <button class="sound-tile tile-${s.category} ${isSelected ? 'selected' : ''}"
                        data-sound-id="${s.id}" aria-label="${s.char} ${s.roman}">
                  ${aspBadge}
                  ${checkMark}
                  <span class="tile-char">${s.char}</span>
                  <span class="tile-roman">${s.roman}</span>
                  <span class="tile-zhuyin">${s.zhuyin}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== 2. 渲染音節詳情卡片 ====================
  function renderDetailPanel() {
    const panel = document.getElementById('soundDetailPanel');
    const s = getSoundById(state.selectedSoundId);
    const isMastered = state.mastered.has(s.id);

    const heroClassMap = {
      basic_vowel: 'hero-bv',
      compound_vowel: 'hero-cv',
      basic_consonant: 'hero-bc',
      double_consonant: 'hero-dc'
    };

    const isConsonant = s.artType === 'consonant';
    const playLabel = isConsonant
      ? `🔊 聽發音（搭 ㅏ 唸 ${s.syllable}）`
      : `🔊 播放標準發音（${s.syllable}）`;

    const nameBtnHtml = isConsonant && s.nameAudio
      ? `<button class="play-secondary-btn" id="playNameBtn" title="聽該子音的韓文正式字母名稱">
           🏷️ 字母名「<span class="kr">${s.name}</span>」
         </button>`
      : '';

    const contrastHtml = (s.confusionGroup || []).map(cid => {
      const cs = getSoundById(cid);
      const isCur = cid === s.id;
      return `
        <button class="contrast-chip ${isCur ? 'current' : ''}" data-contrast-id="${cs.id}">
          <span class="kr">${cs.char}</span>
          <span>${cs.roman}</span>
        </button>
      `;
    }).join('');

    const examplesHtml = (s.examples || []).map(ex => `
      <button class="mini-word-btn" data-word-audio="${ex.audio}" data-word-text="${ex.word}">
        <div>
          <span class="mini-word-kr">${ex.word}</span>
          <span class="mini-word-sub">${ex.meaning} · ${ex.roman}</span>
        </div>
        <span>🔊</span>
      </button>
    `).join('');

    panel.innerHTML = `
      <div class="detail-top">
        <div class="detail-hero">
          <div class="hero-char-box ${heroClassMap[s.category]}">${s.char}</div>
          <div class="hero-meta">
            <span class="cat-chip">${s.categoryLabel}</span>
            <div class="hero-pron">
              <span class="hero-roman">${s.roman}</span>
              <span class="hero-zhuyin">${s.zhuyin}</span>
            </div>
            <div class="hero-subname">
              ${isConsonant ? `字母名稱：<strong class="kr">${s.name}</strong>` : `獨立拼讀：<strong class="kr">${s.syllable}</strong>（加靜音 ㅇ）`}
            </div>
          </div>
        </div>
        <div class="detail-top-actions">
          <button class="master-btn ${isMastered ? 'is-mastered' : ''}" id="toggleMasterBtn">
            ${isMastered ? '✓ 已熟記' : '○ 標記熟記'}
          </button>
          <button class="drawer-close-btn" id="closeDrawerBtn" aria-label="關閉面板">✕</button>
        </div>
      </div>

      <div class="audio-actions-row">
        <button class="play-primary-btn" id="playDetailSoundBtn">${playLabel}</button>
        ${nameBtnHtml}
      </div>

      <!-- 發音嘴型／口腔圖示 -->
      <div class="detail-block">
        <div class="block-heading">
          <h4>👄 發音圖示：${s.artTitle}</h4>
        </div>
        ${window.renderArticulationSVG(s)}
        <div class="info-caption">${s.artTip}</div>
      </div>

      <!-- 圖像快速記憶法 -->
      <div class="detail-block">
        <div class="block-heading">
          <h4>🧠 快速記憶法：${s.mnemonicKeyword}</h4>
          <button class="toggle-art-btn" id="toggleMnemonicArtBtn">
            ${state.showMnemonicArt ? '隱藏插畫看純字' : '顯示圖像聯想'}
          </button>
        </div>
        ${window.renderMnemonicSVG(s, state.showMnemonicArt)}
        <div class="info-caption"><strong>口訣聯想：</strong>${formatInlineBold(s.mnemonicStory)}</div>
        <div class="formula-pill">✨ 結構規律：${s.mnemonicFormula}</div>
      </div>

      <!-- 易混淆音即時對比 -->
      <div class="detail-block">
        <div class="block-heading">
          <h4>🎧 易混淆音即時對比（點擊交替聽）</h4>
        </div>
        <div class="contrast-row">${contrastHtml}</div>
      </div>

      <!-- 相關簡單單字 -->
      <div class="detail-block">
        <div class="block-heading">
          <h4>📝 馬上唸出簡單單字</h4>
        </div>
        <div class="mini-examples">${examplesHtml}</div>
      </div>
    `;
  }

  function openMobileDrawer() {
    if (window.innerWidth <= 1024) {
      document.getElementById('detailDrawer').classList.add('open');
    }
  }

  function closeMobileDrawer() {
    document.getElementById('detailDrawer').classList.remove('open');
  }

  // ==================== 2.5 渲染 40 音拼音總表 (19×21 = 399 字) ====================
  function getMatrixVowels() {
    if (state.matrixFilter === 'basic') return MATRIX_V_BASIC;
    if (state.matrixFilter === 'compound') return MATRIX_V_COMPOUND;
    return MATRIX_V_ALL;
  }

  function stopRowPlayback() {
    rowPlaySession++;
    if (rowPlayTimer) {
      clearTimeout(rowPlayTimer);
      rowPlayTimer = null;
    }
    state.matrixRowPlaying = false;
    window.KoreaAudio.stopAll();
    renderMatrixNowBar();
  }

  function startRowPlayback(cChar) {
    stopRowPlayback();
    const vowels = getMatrixVowels();
    const mySession = ++rowPlaySession;
    state.matrixRowPlaying = true;
    state.matrixActiveC = cChar;
    let idx = 0;

    function step() {
      if (mySession !== rowPlaySession) return;
      if (idx >= vowels.length) {
        state.matrixRowPlaying = false;
        renderMatrixNowBar();
        return;
      }
      const vChar = vowels[idx];
      state.matrixActiveV = vChar;
      const res = composeHangul(cChar, vChar);
      renderMatrixNowBar();
      highlightMatrixCell(cChar, vChar);

      idx++;
      window.KoreaAudio.playSyllable(res.char, () => {
        if (mySession !== rowPlaySession) return;
        rowPlayTimer = setTimeout(step, 180);
      });
    }

    step();
  }

  function renderMatrixNowBar() {
    const bar = document.getElementById('matrixNowBar');
    if (!bar) return;
    const res = composeHangul(state.matrixActiveC, state.matrixActiveV);
    const colCount = getMatrixVowels().length;
    bar.innerHTML = `
      <div class="matrix-now-left">
        <div class="matrix-now-char">${res.char}</div>
        <div class="matrix-now-info">
          <div class="matrix-now-eq">
            <span class="part-c kr">${state.matrixActiveC}</span>
            <span>＋</span>
            <span class="part-v kr">${state.matrixActiveV}</span>
            <span>＝</span>
            <span class="kr" style="font-size:17px;">${res.char}</span>
            <span style="color:#EA580C;margin-left:4px;">[${res.rom}]</span>
          </div>
          <div class="matrix-now-rom">
            ${state.matrixActiveC === 'ㅇ'
              ? '字首 ㅇ 不發音，直接唸母音 ' + state.matrixActiveV
              : '點擊表格任一字格，或按右側「連讀整列」跟讀 ' + state.matrixActiveC + ' 排全部 ' + colCount + ' 個音節'}
          </div>
        </div>
      </div>
      <div class="matrix-now-actions">
        <button class="play-secondary-btn" id="matrixReplayBtn">🔊 再聽「<span class="kr">${res.char}</span>」</button>
        ${state.matrixRowPlaying
          ? `<button class="play-primary-btn" style="background:#DC2626;min-width:132px;" id="matrixStopRowBtn">⏹ 停止連讀</button>`
          : `<button class="play-primary-btn" style="min-width:148px;" id="matrixPlayRowBtn">▶ 連讀「<span class="kr">${state.matrixActiveC}</span>」整列 (${colCount}字)</button>`
        }
      </div>
    `;
  }

  function highlightMatrixCell(cChar, vChar) {
    const container = document.getElementById('matrixTableContainer');
    if (!container) return;
    container.querySelectorAll('.cell-active').forEach(el => el.classList.remove('cell-active'));
    container.querySelectorAll('.cross-hl').forEach(el => el.classList.remove('cross-hl'));
    container.querySelectorAll('.hdr-active').forEach(el => el.classList.remove('hdr-active'));

    const rowHdr = container.querySelector(`.matrix-hdr-btn[data-mc-hdr="${cChar}"]`);
    const colHdr = container.querySelector(`.matrix-hdr-btn[data-mv-hdr="${vChar}"]`);
    if (rowHdr) rowHdr.classList.add('hdr-active');
    if (colHdr) colHdr.classList.add('hdr-active');

    container.querySelectorAll(`.matrix-cell-btn[data-mc="${cChar}"], .matrix-cell-btn[data-mv="${vChar}"]`).forEach(el => {
      el.classList.add('cross-hl');
    });

    const activeCell = container.querySelector(`.matrix-cell-btn[data-mc="${cChar}"][data-mv="${vChar}"]`);
    if (activeCell) {
      activeCell.classList.add('cell-active');
    }
  }

  function renderMatrixTable() {
    const container = document.getElementById('matrixTableContainer');
    if (!container) return;
    const vowels = getMatrixVowels();
    const isCompact = vowels.length <= 12;

    const headCols = vowels.map(v => {
      const isComp = MATRIX_V_COMPOUND.includes(v);
      const isAct = v === state.matrixActiveV ? 'hdr-active' : '';
      return `
        <th class="matrix-col-th ${isComp ? 'col-compound' : ''}">
          <button class="matrix-hdr-btn ${isAct}" data-mv-hdr="${v}" title="點擊聽母音 ${v}">${v}</button>
        </th>
      `;
    }).join('');

    const bodyRows = PICKER_C_ORDER.map(c => {
      const isDouble = ['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ'].includes(c);
      const isRowAct = c === state.matrixActiveC ? 'hdr-active' : '';
      const cells = vowels.map(v => {
        const res = composeHangul(c, v);
        const isCellAct = c === state.matrixActiveC && v === state.matrixActiveV;
        const isCross = c === state.matrixActiveC || v === state.matrixActiveV;
        return `
          <td>
            <button class="matrix-cell-btn ${isCross ? 'cross-hl' : ''} ${isCellAct ? 'cell-active' : ''}"
                    data-mc="${c}" data-mv="${v}" data-mchar="${res.char}"
                    title="${c} + ${v} = ${res.char} (${res.rom})">
              <span class="m-char">${res.char}</span>
              ${state.matrixShowRoman ? `<span class="m-rom">${res.rom}</span>` : ''}
            </button>
          </td>
        `;
      }).join('');

      return `
        <tr>
          <th class="matrix-row-th ${isDouble ? 'row-double' : ''}">
            <button class="matrix-hdr-btn ${isRowAct}" data-mc-hdr="${c}" title="點擊聽子音 ${c}">${c}</button>
          </th>
          ${cells}
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <table class="matrix-table ${isCompact ? 'compact-cols' : ''}" aria-label="韓文字母拼音總表">
        <thead>
          <tr>
            <th class="matrix-corner">子＼母</th>
            ${headCols}
          </tr>
        </thead>
        <tbody>
          ${bodyRows}
        </tbody>
      </table>
    `;
    renderMatrixNowBar();
  }

  // ==================== 3. 渲染 24 個簡單韓文字 ====================
  function renderStarterWords() {
    const grid = document.getElementById('starterWordsGrid');
    const filtered = state.wordTheme === 'all'
      ? WORDS
      : WORDS.filter(w => w.theme === state.wordTheme);

    grid.innerHTML = filtered.map(w => `
      <article class="word-card">
        <div class="word-card-head">
          <div class="word-main-info">
            <div class="word-emoji">${w.emoji}</div>
            <div>
              <div class="word-kr-title">${w.word}</div>
              <div class="word-meaning-row">
                <span class="word-meaning">${w.meaning}</span>
                <span class="word-roman">${w.roman}</span>
              </div>
            </div>
          </div>
          <button class="word-play-btn" data-word-audio="${w.audio}" data-word-text="${w.word}" title="聽整個單字發音">
            🔊
          </button>
        </div>

        <div class="syllable-blocks">
          ${w.syllables.map(syl => `
            <button class="syllable-box" data-syl-char="${syl.char}" title="點擊聽單一音節 ${syl.char}">
              <div class="syl-char">${syl.char}</div>
              <div class="syl-parts">
                ${syl.parts.map((p, idx) =>
                  `${idx > 0 ? '<span style="color:#A8A29E">+</span>' : ''}<span class="part-${p.t}">${p.v}</span>`
                ).join('')}
              </div>
              <div class="syl-sound">${syl.sound}</div>
            </button>
          `).join('')}
        </div>

        <div class="word-tip">💡 ${w.tip}</div>
      </article>
    `).join('');
  }

  // ==================== 4. 渲染子母音即時拼字機 ====================
  function renderCombiner() {
    const stage = document.getElementById('combinerStage');
    const cContainer = document.getElementById('combinerConsonants');
    const vContainer = document.getElementById('combinerVowels');

    const res = composeHangul(state.combinerC, state.combinerV);
    const layoutTextMap = {
      lr:  '左右結構（直立母音排在子音右邊）',
      tb:  '上下結構（橫平母音排在子音下面）',
      mix: '綜合結構（先下再右包覆組合）'
    };

    stage.innerHTML = `
      <div class="equation-row">
        <div class="eq-chip eq-c">${state.combinerC}</div>
        <span class="eq-op">＋</span>
        <div class="eq-chip eq-v">${state.combinerV}</div>
        <span class="eq-op">＝</span>
      </div>

      <button class="result-tile-btn" id="playCombinedBtn" title="點擊播放拼字發音">
        <span class="result-char">${res.char}</span>
        <span style="font-size:12px;color:#78716C;font-weight:700;">🔊 點擊聽發音</span>
      </button>

      <div class="result-roman">${res.rom}</div>
      <div class="layout-badge">${layoutTextMap[res.layout]}</div>

      <div class="info-caption" style="text-align:left;">
        ${state.combinerC === 'ㅇ'
          ? `<strong>提醒：</strong>字首子音 <strong class="kr">ㅇ</strong> 不發音，所以 <strong class="kr">${res.char}</strong> 直接唸母音 <strong class="kr">${state.combinerV}</strong>（${res.rom}）！`
          : `將子音 <strong class="kr">${state.combinerC}</strong> 與母音 <strong class="kr">${state.combinerV}</strong> 拼成一個方塊音節，合起來唸作 <strong>${res.rom}</strong>。`
        }
      </div>
    `;

    cContainer.innerHTML = PICKER_C_ORDER.map(ch => {
      const obj = INITIALS.find(i => i.char === ch);
      const selected = ch === state.combinerC ? 'selected' : '';
      return `
        <button class="pick-btn pick-c ${selected}" data-pick-c="${ch}">
          <span class="p-char">${ch}</span>
          <span class="p-rom">${obj.rom || '無聲'}</span>
        </button>
      `;
    }).join('');

    vContainer.innerHTML = PICKER_V_ORDER.map(ch => {
      const obj = MEDIALS.find(m => m.char === ch);
      const selected = ch === state.combinerV ? 'selected' : '';
      return `
        <button class="pick-btn pick-v ${selected}" data-pick-v="${ch}">
          <span class="p-char">${ch}</span>
          <span class="p-rom">${obj.rom}</span>
        </button>
      `;
    }).join('');
  }

  // ==================== 5. 渲染初學 5 大重點 ＆ 三兄弟對比 ====================
  function renderBeginnerTips() {
    const grid = document.getElementById('beginnerTipsGrid');
    grid.innerHTML = TIPS.map(t => `
      <article class="tip-card">
        <div class="tip-head">
          <span class="tip-num">${t.num}</span>
          <span class="tip-badge">${t.badge}</span>
        </div>
        <h3>${t.title}</h3>
        <p>${t.summary}</p>
        <div class="tip-demos">
          ${t.demo.map(d => `
            <button class="demo-pill"
                    data-demo-sound="${d.soundId || ''}"
                    data-demo-custom="${d.customSyllable || ''}">
              🔊 <span class="kr">${d.text}</span>
            </button>
          `).join('')}
        </div>
      </article>
    `).join('');

    const trioRows = [
      { label: '舌根音 (g/k)', plain: 'c_g', asp: 'c_k',  tense: 'dc_kk' },
      { label: '舌尖音 (d/t)', plain: 'c_d', asp: 'c_t',  tense: 'dc_tt' },
      { label: '雙唇音 (b/p)', plain: 'c_b', asp: 'c_p',  tense: 'dc_pp' },
      { label: '舌面音 (j/ch)',plain: 'c_j', asp: 'c_ch', tense: 'dc_jj' },
      { label: '摩擦音 (s)',   plain: 'c_s', asp: null,   tense: 'dc_ss' }
    ];

    const table = document.getElementById('trioCompareTable');
    table.innerHTML = `
      <div class="trio-row trio-row-head">
        <div>發音部位</div>
        <div>平音（自然輕柔）</div>
        <div>送氣音（用力吹紙）</div>
        <div>雙子音（緊繃不吹風）</div>
      </div>
      ${trioRows.map(r => {
        const p = getSoundById(r.plain);
        const a = r.asp ? getSoundById(r.asp) : null;
        const t = getSoundById(r.tense);
        return `
          <div class="trio-row">
            <div class="trio-label">${r.label}</div>
            <button class="trio-cell-btn trio-plain" data-trio-id="${p.id}">
              <span class="trio-kr">${p.char} (${p.syllable})</span>
              <span class="trio-sub">${p.roman} 🔊</span>
            </button>
            ${a ? `
              <button class="trio-cell-btn trio-asp" data-trio-id="${a.id}">
                <span class="trio-kr">${a.char} (${a.syllable})</span>
                <span class="trio-sub">${a.roman} 🔊</span>
              </button>
            ` : `<div class="trio-empty">（無對應送氣音）</div>`}
            <button class="trio-cell-btn trio-tense" data-trio-id="${t.id}">
              <span class="trio-kr">${t.char} (${t.syllable})</span>
              <span class="trio-sub">${t.roman} 🔊</span>
            </button>
          </div>
        `;
      }).join('')}
    `;
  }

  // ==================== 事件委派與互動綁定 ====================
  function bindEvents() {
    // 分頁切換
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (state.matrixRowPlaying) stopRowPlayback();
        state.activeTab = tab;
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-section').forEach(sec => {
          sec.classList.toggle('active', sec.id === `tab-${tab}`);
        });
        closeMobileDrawer();
      });
    });

    document.getElementById('brandHome').addEventListener('click', () => {
      document.querySelector('.nav-btn[data-tab="chart"]').click();
    });

    // 語速切換
    document.querySelectorAll('.speed-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const rate = parseFloat(btn.dataset.speed);
        window.KoreaAudio.setSpeed(rate);
        document.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // 40 音分類篩選
    document.getElementById('soundFilterBar').addEventListener('click', e => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      state.soundFilter = btn.dataset.filter;
      document.querySelectorAll('#soundFilterBar .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderSoundChart();
    });

    // 點擊 40 音表單格
    document.getElementById('soundChartContainer').addEventListener('click', e => {
      const tile = e.target.closest('.sound-tile');
      if (!tile) return;
      const id = tile.dataset.soundId;
      state.selectedSoundId = id;
      const sound = getSoundById(id);
      window.KoreaAudio.playFile(sound.audio, sound.syllable);

      renderSoundChart();
      renderDetailPanel();
      openMobileDrawer();

      // Animate clicked tile
      const updatedTile = document.querySelector(`.sound-tile[data-sound-id="${id}"]`);
      if (updatedTile) {
        updatedTile.classList.add('playing');
        setTimeout(() => updatedTile.classList.remove('playing'), 460);
      }
    });

    // 右側詳情面板事件
    document.getElementById('soundDetailPanel').addEventListener('click', e => {
      const s = getSoundById(state.selectedSoundId);

      if (e.target.closest('#playDetailSoundBtn')) {
        window.KoreaAudio.playFile(s.audio, s.syllable);
        return;
      }
      if (e.target.closest('#playNameBtn') && s.nameAudio) {
        window.KoreaAudio.playFile(s.nameAudio, s.name);
        return;
      }
      if (e.target.closest('#toggleMnemonicArtBtn')) {
        state.showMnemonicArt = !state.showMnemonicArt;
        renderDetailPanel();
        return;
      }
      if (e.target.closest('#toggleMasterBtn')) {
        if (state.mastered.has(s.id)) state.mastered.delete(s.id);
        else state.mastered.add(s.id);
        saveMastered();
        renderSoundChart();
        renderDetailPanel();
        return;
      }
      if (e.target.closest('#closeDrawerBtn')) {
        closeMobileDrawer();
        return;
      }

      const contrastBtn = e.target.closest('.contrast-chip');
      if (contrastBtn) {
        const cid = contrastBtn.dataset.contrastId;
        const target = getSoundById(cid);
        state.selectedSoundId = cid;
        window.KoreaAudio.playFile(target.audio, target.syllable);
        renderSoundChart();
        renderDetailPanel();
        return;
      }

      const miniWord = e.target.closest('.mini-word-btn');
      if (miniWord) {
        window.KoreaAudio.playFile(miniWord.dataset.wordAudio, miniWord.dataset.wordText);
        return;
      }
    });

    document.getElementById('drawerBackdrop').addEventListener('click', closeMobileDrawer);

    // 簡單韓文字篩選與點讀
    document.getElementById('wordThemeBar').addEventListener('click', e => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      state.wordTheme = btn.dataset.theme;
      document.querySelectorAll('#wordThemeBar .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderStarterWords();
    });

    document.getElementById('starterWordsGrid').addEventListener('click', e => {
      const wordBtn = e.target.closest('.word-play-btn');
      if (wordBtn) {
        window.KoreaAudio.playFile(wordBtn.dataset.wordAudio, wordBtn.dataset.wordText);
        return;
      }
      const sylBtn = e.target.closest('.syllable-box');
      if (sylBtn) {
        window.KoreaAudio.playSyllable(sylBtn.dataset.sylChar);
        return;
      }
    });

    // 子母音拼字機互動
    document.getElementById('combinerConsonants').addEventListener('click', e => {
      const btn = e.target.closest('.pick-c');
      if (!btn) return;
      state.combinerC = btn.dataset.pickC;
      renderCombiner();
      const res = composeHangul(state.combinerC, state.combinerV);
      window.KoreaAudio.playSyllable(res.char);
    });

    document.getElementById('combinerVowels').addEventListener('click', e => {
      const btn = e.target.closest('.pick-v');
      if (!btn) return;
      state.combinerV = btn.dataset.pickV;
      renderCombiner();
      const res = composeHangul(state.combinerC, state.combinerV);
      window.KoreaAudio.playSyllable(res.char);
    });

    document.getElementById('combinerStage').addEventListener('click', e => {
      if (e.target.closest('#playCombinedBtn')) {
        const res = composeHangul(state.combinerC, state.combinerV);
        window.KoreaAudio.playSyllable(res.char);
      }
    });

    document.getElementById('randomCombineBtn').addEventListener('click', () => {
      state.combinerC = PICKER_C_ORDER[Math.floor(Math.random() * PICKER_C_ORDER.length)];
      state.combinerV = PICKER_V_ORDER[Math.floor(Math.random() * PICKER_V_ORDER.length)];
      renderCombiner();
      const res = composeHangul(state.combinerC, state.combinerV);
      window.KoreaAudio.playSyllable(res.char);
    });

    // 40 音拼音總表互動
    document.getElementById('matrixFilterBar').addEventListener('click', e => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      if (state.matrixRowPlaying) stopRowPlayback();
      state.matrixFilter = btn.dataset.mfilter;
      const vowels = getMatrixVowels();
      if (!vowels.includes(state.matrixActiveV)) state.matrixActiveV = vowels[0];
      document.querySelectorAll('#matrixFilterBar .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderMatrixTable();
    });

    document.getElementById('matrixRomanToggle').addEventListener('click', e => {
      state.matrixShowRoman = !state.matrixShowRoman;
      e.currentTarget.classList.toggle('active', state.matrixShowRoman);
      e.currentTarget.textContent = state.matrixShowRoman ? '隱藏羅馬拼音' : '顯示羅馬拼音';
      renderMatrixTable();
    });

    document.getElementById('matrixTableContainer').addEventListener('click', e => {
      const cell = e.target.closest('.matrix-cell-btn');
      if (cell) {
        if (state.matrixRowPlaying) stopRowPlayback();
        const c = cell.dataset.mc;
        const v = cell.dataset.mv;
        const ch = cell.dataset.mchar;
        state.matrixActiveC = c;
        state.matrixActiveV = v;
        renderMatrixNowBar();
        highlightMatrixCell(c, v);
        window.KoreaAudio.playSyllable(ch);
        return;
      }

      const rowHdr = e.target.closest('.matrix-hdr-btn[data-mc-hdr]');
      if (rowHdr) {
        if (state.matrixRowPlaying) stopRowPlayback();
        const c = rowHdr.dataset.mcHdr;
        state.matrixActiveC = c;
        const sound = SOUNDS.find(s => s.char === c);
        renderMatrixNowBar();
        highlightMatrixCell(c, state.matrixActiveV);
        if (sound) window.KoreaAudio.playFile(sound.audio, sound.syllable);
        return;
      }

      const colHdr = e.target.closest('.matrix-hdr-btn[data-mv-hdr]');
      if (colHdr) {
        if (state.matrixRowPlaying) stopRowPlayback();
        const v = colHdr.dataset.mvHdr;
        state.matrixActiveV = v;
        const sound = SOUNDS.find(s => s.char === v);
        renderMatrixNowBar();
        highlightMatrixCell(state.matrixActiveC, v);
        if (sound) window.KoreaAudio.playFile(sound.audio, sound.syllable);
        return;
      }
    });

    document.getElementById('matrixNowBar').addEventListener('click', e => {
      if (e.target.closest('#matrixReplayBtn')) {
        if (state.matrixRowPlaying) stopRowPlayback();
        const res = composeHangul(state.matrixActiveC, state.matrixActiveV);
        window.KoreaAudio.playSyllable(res.char);
        return;
      }
      if (e.target.closest('#matrixPlayRowBtn')) {
        startRowPlayback(state.matrixActiveC);
        return;
      }
      if (e.target.closest('#matrixStopRowBtn')) {
        stopRowPlayback();
        return;
      }
    });

    // 初學 5 大重點 & 三兄弟點讀
    document.getElementById('beginnerTipsGrid').addEventListener('click', e => {
      const pill = e.target.closest('.demo-pill');
      if (!pill) return;
      const sid = pill.dataset.demoSound;
      const custom = pill.dataset.demoCustom;
      if (sid) {
        const s = getSoundById(sid);
        window.KoreaAudio.playFile(s.audio, s.syllable);
      } else if (custom) {
        window.KoreaAudio.playSyllable(custom);
      }
    });

    document.getElementById('trioCompareTable').addEventListener('click', e => {
      const btn = e.target.closest('.trio-cell-btn');
      if (!btn) return;
      const s = getSoundById(btn.dataset.trioId);
      window.KoreaAudio.playFile(s.audio, s.syllable);
    });
  }

  // 初始化
  saveMastered();
  renderSoundChart();
  renderDetailPanel();
  renderMatrixTable();
  renderStarterWords();
  renderCombiner();
  renderBeginnerTips();
  bindEvents();
})();
