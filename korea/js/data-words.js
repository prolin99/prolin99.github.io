// 24 個精選簡單韓文字（4 大主題：日常、美食、旅遊、問候＆韓劇）＋ 初學必知 5 大重點
window.KOREA_STARTER_WORDS = [
  // 日常生活 (6)
  {
    id: 'w_agi',
    word: '아기',
    meaning: '寶寶',
    roman: 'a-gi',
    theme: 'daily',
    themeLabel: '生活日常',
    emoji: '👶',
    audio: 'audio/words/w_agi.mp3',
    tip: '體會「ㅇ 在字首不發音」的經典單字！아 就是純母音 ㅏ。',
    syllables: [
      { char: '아', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'a' },
      { char: '기', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'gi' }
    ]
  },
  {
    id: 'w_eomeoni',
    word: '어머니',
    meaning: '媽媽（母親）',
    roman: 'eo-meo-ni',
    theme: 'daily',
    themeLabel: '生活日常',
    emoji: '👩',
    audio: 'audio/words/w_eomeoni.mp3',
    tip: '連續練習兩次放鬆不嘟圓的母音 ㅓ，搭配鼻音 ㅁ 與 ㄴ。',
    syllables: [
      { char: '어', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅓ' }], layout: 'lr', sound: 'eo' },
      { char: '머', parts: [{ t: 'c', v: 'ㅁ' }, { t: 'v', v: 'ㅓ' }], layout: 'lr', sound: 'meo' },
      { char: '니', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'ni' }
    ]
  },
  {
    id: 'w_namu',
    word: '나무',
    meaning: '樹木',
    roman: 'na-mu',
    theme: 'daily',
    themeLabel: '生活日常',
    emoji: '🌳',
    audio: 'audio/words/w_namu.mp3',
    tip: '一次學會「左右結構 나」與「上下結構 무」兩種方塊字拼法！',
    syllables: [
      { char: '나', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'na' },
      { char: '무', parts: [{ t: 'c', v: 'ㅁ' }, { t: 'v', v: 'ㅜ' }], layout: 'tb', sound: 'mu' }
    ]
  },
  {
    id: 'w_bada',
    word: '바다',
    meaning: '大海',
    roman: 'ba-da',
    theme: 'daily',
    themeLabel: '生活日常',
    emoji: '🌊',
    audio: 'audio/words/w_bada.mp3',
    tip: '全部搭配最簡單的母音 ㅏ，練習平音 ㅂ 與 ㄷ。',
    syllables: [
      { char: '바', parts: [{ t: 'c', v: 'ㅂ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ba' },
      { char: '다', parts: [{ t: 'c', v: 'ㄷ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'da' }
    ]
  },
  {
    id: 'w_moja',
    word: '모자',
    meaning: '帽子',
    roman: 'mo-ja',
    theme: 'daily',
    themeLabel: '生活日常',
    emoji: '🧢',
    audio: 'audio/words/w_moja.mp3',
    tip: '漢字詞「帽子」諧音超像中文，馬上就能聽懂記住！',
    syllables: [
      { char: '모', parts: [{ t: 'c', v: 'ㅁ' }, { t: 'v', v: 'ㅗ' }], layout: 'tb', sound: 'mo' },
      { char: '자', parts: [{ t: 'c', v: 'ㅈ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ja' }
    ]
  },
  {
    id: 'w_uisa',
    word: '의사',
    meaning: '醫生',
    roman: 'ui-sa',
    theme: 'daily',
    themeLabel: '生活日常',
    emoji: '🩺',
    audio: 'audio/words/w_uisa.mp3',
    tip: '練習複合母音 ㅢ（由 ㅡ 滑向 ㅣ），也是漢字詞「醫師」。',
    syllables: [
      { char: '의', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅢ' }], layout: 'mix', sound: 'ui' },
      { char: '사', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'sa' }
    ]
  },

  // 美食飲品 (6)
  {
    id: 'w_uyu',
    word: '우유',
    meaning: '牛奶',
    roman: 'u-yu',
    theme: 'food',
    themeLabel: '美食飲品',
    emoji: '🥛',
    audio: 'audio/words/w_uyu.mp3',
    tip: '完美對比 ㅜ (u) 與多一劃加 y 的 ㅠ (yu)，超可愛好唸！',
    syllables: [
      { char: '우', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅜ' }], layout: 'tb', sound: 'u' },
      { char: '유', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅠ' }], layout: 'tb', sound: 'yu' }
    ]
  },
  {
    id: 'w_banana',
    word: '바나나',
    meaning: '香蕉',
    roman: 'ba-na-na',
    theme: 'food',
    themeLabel: '美食飲品',
    emoji: '🍌',
    audio: 'audio/words/w_banana.mp3',
    tip: '英文 Banana 的韓文拼法，初學者唸完立刻超有成就感！',
    syllables: [
      { char: '바', parts: [{ t: 'c', v: 'ㅂ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ba' },
      { char: '나', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'na' },
      { char: '나', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'na' }
    ]
  },
  {
    id: 'w_keopi',
    word: '커피',
    meaning: '咖啡',
    roman: 'keo-pi',
    theme: 'food',
    themeLabel: '美食飲品',
    emoji: '☕',
    audio: 'audio/words/w_keopi.mp3',
    tip: '連續練習兩個強送氣音 ㅋ (k) 與 ㅍ (p)，記得用力吹氣！',
    syllables: [
      { char: '커', parts: [{ t: 'c', v: 'ㅋ' }, { t: 'v', v: 'ㅓ' }], layout: 'lr', sound: 'keo' },
      { char: '피', parts: [{ t: 'c', v: 'ㅍ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'pi' }
    ]
  },
  {
    id: 'w_gimchi',
    word: '김치',
    meaning: '泡菜',
    roman: 'gim-chi',
    theme: 'food',
    themeLabel: '美食飲品',
    emoji: '🥬',
    audio: 'audio/words/w_gimchi.mp3',
    tip: '第一個字 김 底部有收尾音 ㅁ（閉唇收音），第二字 치 為送氣音 ㅊ。',
    syllables: [
      { char: '김', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅣ' }, { t: 'f', v: 'ㅁ' }], layout: 'batchim', sound: 'gim' },
      { char: '치', parts: [{ t: 'c', v: 'ㅊ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'chi' }
    ]
  },
  {
    id: 'w_sagwa',
    word: '사과',
    meaning: '蘋果',
    roman: 'sa-gwa',
    theme: 'food',
    themeLabel: '美食飲品',
    emoji: '🍎',
    audio: 'audio/words/w_sagwa.mp3',
    tip: '練習複合母音 ㅘ (ㅗ+ㅏ) 的滑動拼讀；同時也有「道歉」的意思。',
    syllables: [
      { char: '사', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'sa' },
      { char: '과', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅘ' }], layout: 'mix', sound: 'gwa' }
    ]
  },
  {
    id: 'w_goguma',
    word: '고구마',
    meaning: '地瓜',
    roman: 'go-gu-ma',
    theme: 'food',
    themeLabel: '美食飲品',
    emoji: '🍠',
    audio: 'audio/words/w_goguma.mp3',
    tip: '同時練到 ㅗ (o) 與 ㅜ (u) 的嘴型切換，唸起來節奏感十足！',
    syllables: [
      { char: '고', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅗ' }], layout: 'tb', sound: 'go' },
      { char: '구', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅜ' }], layout: 'tb', sound: 'gu' },
      { char: '마', parts: [{ t: 'c', v: 'ㅁ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ma' }
    ]
  },

  // 旅遊必備 (6)
  {
    id: 'w_beoseu',
    word: '버스',
    meaning: '公車（Bus）',
    roman: 'beo-seu',
    theme: 'travel',
    themeLabel: '旅遊必備',
    emoji: '🚌',
    audio: 'audio/words/w_beoseu.mp3',
    tip: '韓國街頭超常見站牌字！同時練習 ㅓ 與扁唇母音 ㅡ。',
    syllables: [
      { char: '버', parts: [{ t: 'c', v: 'ㅂ' }, { t: 'v', v: 'ㅓ' }], layout: 'lr', sound: 'beo' },
      { char: '스', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅡ' }], layout: 'tb', sound: 'seu' }
    ]
  },
  {
    id: 'w_taeksi',
    word: '택시',
    meaning: '計程車（Taxi）',
    roman: 'taek-si',
    theme: 'travel',
    themeLabel: '旅遊必備',
    emoji: '🚕',
    audio: 'audio/words/w_taeksi.mp3',
    tip: '練習送氣音 ㅌ 與複合母音 ㅐ，以及 ㅅ 遇 ㅣ 唸柔和的「ㄒ (shi)」。',
    syllables: [
      { char: '택', parts: [{ t: 'c', v: 'ㅌ' }, { t: 'v', v: 'ㅐ' }, { t: 'f', v: 'ㄱ' }], layout: 'batchim', sound: 'taek' },
      { char: '시', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'si' }
    ]
  },
  {
    id: 'w_jido',
    word: '지도',
    meaning: '地圖',
    roman: 'ji-do',
    theme: 'travel',
    themeLabel: '旅遊必備',
    emoji: '🗺️',
    audio: 'audio/words/w_jido.mp3',
    tip: '漢字詞「地圖」，沒有收尾音，乾淨俐落！',
    syllables: [
      { char: '지', parts: [{ t: 'c', v: 'ㅈ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'ji' },
      { char: '도', parts: [{ t: 'c', v: 'ㄷ' }, { t: 'v', v: 'ㅗ' }], layout: 'tb', sound: 'do' }
    ]
  },
  {
    id: 'w_yeogwon',
    word: '여권',
    meaning: '護照',
    roman: 'yeo-gwon',
    theme: 'travel',
    themeLabel: '旅遊必備',
    emoji: '🛂',
    audio: 'audio/words/w_yeogwon.mp3',
    tip: '去韓國機場必備詞！練習 ㅕ (yeo) 與複合母音 ㅝ (wo)。',
    syllables: [
      { char: '여', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅕ' }], layout: 'lr', sound: 'yeo' },
      { char: '권', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅝ' }, { t: 'f', v: 'ㄴ' }], layout: 'batchim', sound: 'gwon' }
    ]
  },
  {
    id: 'w_kape',
    word: '카페',
    meaning: '咖啡廳（Cafe）',
    roman: 'ka-pe',
    theme: 'travel',
    themeLabel: '旅遊必備',
    emoji: '🍰',
    audio: 'audio/words/w_kape.mp3',
    tip: '走在首爾弘大、聖水洞滿街都是這個招牌，練 ㅋ、ㅍ 與 ㅔ！',
    syllables: [
      { char: '카', parts: [{ t: 'c', v: 'ㅋ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ka' },
      { char: '페', parts: [{ t: 'c', v: 'ㅍ' }, { t: 'v', v: 'ㅔ' }], layout: 'lr', sound: 'pe' }
    ]
  },
  {
    id: 'w_hwajangsil',
    word: '화장실',
    meaning: '洗手間',
    roman: 'hwa-jang-sil',
    theme: 'travel',
    themeLabel: '旅遊必備',
    emoji: '🚻',
    audio: 'audio/words/w_hwajangsil.mp3',
    tip: '旅遊救命詞！第一字 화 是 ㅎ + ㅘ，字尾 ㄹ 發輕柔的 L。',
    syllables: [
      { char: '화', parts: [{ t: 'c', v: 'ㅎ' }, { t: 'v', v: 'ㅘ' }], layout: 'mix', sound: 'hwa' },
      { char: '장', parts: [{ t: 'c', v: 'ㅈ' }, { t: 'v', v: 'ㅏ' }, { t: 'f', v: 'ㅇ' }], layout: 'batchim', sound: 'jang' },
      { char: '실', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅣ' }, { t: 'f', v: 'ㄹ' }], layout: 'batchim', sound: 'sil' }
    ]
  },

  // 問候＆韓劇常用 (6)
  {
    id: 'w_annyeong',
    word: '안녕하세요',
    meaning: '你好（敬語）',
    roman: 'an-nyeong-ha-se-yo',
    theme: 'drama',
    themeLabel: '問候＆韓劇',
    emoji: '👋',
    audio: 'audio/words/w_annyeong.mp3',
    tip: '學韓文必會第一句！注意結尾 요 是 ㅗ 多一豎的 ㅛ (yo)。',
    syllables: [
      { char: '안', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅏ' }, { t: 'f', v: 'ㄴ' }], layout: 'batchim', sound: 'an' },
      { char: '녕', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅕ' }, { t: 'f', v: 'ㅇ' }], layout: 'batchim', sound: 'nyeong' },
      { char: '하', parts: [{ t: 'c', v: 'ㅎ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ha' },
      { char: '세', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅔ' }], layout: 'lr', sound: 'se' },
      { char: '요', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅛ' }], layout: 'tb', sound: 'yo' }
    ]
  },
  {
    id: 'w_gamsa',
    word: '감사합니다',
    meaning: '謝謝（敬語）',
    roman: 'gam-sa-ham-ni-da',
    theme: 'drama',
    themeLabel: '問候＆韓劇',
    emoji: '🙏',
    audio: 'audio/words/w_gamsa.mp3',
    tip: '小秘訣：합 遇到 니 時會發生鼻音化，唸起來像「함니다 (ham-ni-da)」更順口！',
    syllables: [
      { char: '감', parts: [{ t: 'c', v: 'ㄱ' }, { t: 'v', v: 'ㅏ' }, { t: 'f', v: 'ㅁ' }], layout: 'batchim', sound: 'gam' },
      { char: '사', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'sa' },
      { char: '합', parts: [{ t: 'c', v: 'ㅎ' }, { t: 'v', v: 'ㅏ' }, { t: 'f', v: 'ㅂ' }], layout: 'batchim', sound: 'ham' },
      { char: '니', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅣ' }], layout: 'lr', sound: 'ni' },
      { char: '다', parts: [{ t: 'c', v: 'ㄷ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'da' }
    ]
  },
  {
    id: 'w_oppa',
    word: '오빠',
    meaning: '歐巴（女生稱哥哥）',
    roman: 'o-ppa',
    theme: 'drama',
    themeLabel: '問候＆韓劇',
    emoji: '✨',
    audio: 'audio/words/w_oppa.mp3',
    tip: '感受雙子音 ㅃ「抿唇憋氣不吹氣」的最佳教材！',
    syllables: [
      { char: '오', parts: [{ t: 'c', v: 'ㅇ' }, { t: 'v', v: 'ㅗ' }], layout: 'tb', sound: 'o' },
      { char: '빠', parts: [{ t: 'c', v: 'ㅃ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'ppa' }
    ]
  },
  {
    id: 'w_nuna',
    word: '누나',
    meaning: '姊姊（男生稱姊姊）',
    roman: 'nu-na',
    theme: 'drama',
    themeLabel: '問候＆韓劇',
    emoji: '💐',
    audio: 'audio/words/w_nuna.mp3',
    tip: '同一個子音 ㄴ 搭配 ㅜ（上下拼）與 ㅏ（左右拼）的完美範例。',
    syllables: [
      { char: '누', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅜ' }], layout: 'tb', sound: 'nu' },
      { char: '나', parts: [{ t: 'c', v: 'ㄴ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'na' }
    ]
  },
  {
    id: 'w_saranghae',
    word: '사랑해',
    meaning: '我愛你',
    roman: 'sa-rang-hae',
    theme: 'drama',
    themeLabel: '問候＆韓劇',
    emoji: '❤️',
    audio: 'audio/words/w_saranghae.mp3',
    tip: '랑 的字底 ㅇ 在尾音時要發「ng（ㄤ）」鼻音，最後 해 練習 ㅎ + ㅐ！',
    syllables: [
      { char: '사', parts: [{ t: 'c', v: 'ㅅ' }, { t: 'v', v: 'ㅏ' }], layout: 'lr', sound: 'sa' },
      { char: '랑', parts: [{ t: 'c', v: 'ㄹ' }, { t: 'v', v: 'ㅏ' }, { t: 'f', v: 'ㅇ' }], layout: 'batchim', sound: 'rang' },
      { char: '해', parts: [{ t: 'c', v: 'ㅎ' }, { t: 'v', v: 'ㅐ' }], layout: 'lr', sound: 'hae' }
    ]
  },
  {
    id: 'w_daebak',
    word: '대박',
    meaning: '大發／超厲害！',
    roman: 'dae-bak',
    theme: 'drama',
    themeLabel: '問候＆韓劇',
    emoji: '🔥',
    audio: 'audio/words/w_daebak.mp3',
    tip: '韓劇與綜藝節目最常出現的感嘆詞，練 ㄷ + ㅐ 與 ㅂ + ㅏ + ㄱ。',
    syllables: [
      { char: '대', parts: [{ t: 'c', v: 'ㄷ' }, { t: 'v', v: 'ㅐ' }], layout: 'lr', sound: 'dae' },
      { char: '박', parts: [{ t: 'c', v: 'ㅂ' }, { t: 'v', v: 'ㅏ' }, { t: 'f', v: 'ㄱ' }], layout: 'batchim', sound: 'bak' }
    ]
  }
];

// 韓文初學必知 5 大重點（呼應 40 音總整理核心觀念）
window.KOREA_BEGINNER_TIPS = [
  {
    num: '01',
    title: '「ㅇ」在字首是隱形小幫手，完全不發音！',
    badge: '必懂規則',
    summary: '韓文母音不能自己站著，前面一定要配一個子音。當只需要唸母音（如 아, 오, 우）時，就會把「ㅇ」放在左邊或上面佔位，此時 ㅇ＝0 聲音！只有在字底當收尾音（如 랑, 녕）時才發鼻音 ng。',
    demo: [
      { text: 'ㅇ + ㅏ = 아 (a)', soundId: 'v_a' },
      { text: 'ㅇ + ㅜ = 우 (u)', soundId: 'v_u' }
    ]
  },
  {
    num: '02',
    title: '韓文是「方塊積木」：直母音放右邊、橫母音放下面',
    badge: '拼字結構',
    summary: '觀察母音的主軸線就能立刻知道怎麼組字：站直的母音（ㅏ, ㅓ, ㅣ 等）排在子音「右邊」形成左右結構；躺平的母音（ㅗ, ㅜ, ㅡ 等）排在子音「下面」形成上下結構！',
    demo: [
      { text: '左右拼：ㄱ + ㅏ = 가', soundId: 'c_g' },
      { text: '上下拼：ㅁ + ㅗ = 모', customSyllable: '모' }
    ]
  },
  {
    num: '03',
    title: '平音 vs 送氣音 vs 雙子音「三兄弟」衛生紙測試法',
    badge: '發音關鍵',
    summary: '把一張衛生紙放在嘴前練習最有效：平音（ㄱ ㄷ ㅂ ㅈ）氣流微弱；送氣音（ㅋ ㅌ ㅍ ㅊ）要大力吹氣讓衛生紙飄起來；雙子音（ㄲ ㄸ ㅃ ㅉ）用力憋氣彈出，紙張完全不動！',
    demo: [
      { text: '平音 가 (ga)', soundId: 'c_g' },
      { text: '送氣 카 (ka)', soundId: 'c_k' },
      { text: '緊音 까 (kka)', soundId: 'dc_kk' }
    ]
  },
  {
    num: '04',
    title: '多一劃＝加「y」音，記 4 個就瞬間多會 4 個！',
    badge: '速記秘訣',
    summary: '基本母音只要在短劃旁再多加一筆，發音就是在原本的音前面加上滑音 y（ㄧ）：ㅏ(a)→ㅑ(ya)、ㅓ(eo)→ㅕ(yeo)、ㅗ(o)→ㅛ(yo)、ㅜ(u)→ㅠ(yu)，完全不用死背！',
    demo: [
      { text: 'ㅏ → ㅑ (a → ya)', soundId: 'v_ya' },
      { text: 'ㅜ → ㅠ (u → yu)', soundId: 'v_yu' }
    ]
  },
  {
    num: '05',
    title: '容易混淆的發音放輕鬆：ㅐ≈ㅔ，以及 ㅙ≈ㅚ≈ㅞ',
    badge: '避坑指南',
    summary: '現代韓國人日常說話時，ㅐ 與 ㅔ 的發音幾乎一樣（都唸 ㄝ）；而 ㅙ、ㅚ、ㅞ 三兄弟也幾乎都唸「ㄨㄝ (we)」。初學階段先靠常用單字記拼法，發音別給自己太大壓力！',
    demo: [
      { text: 'ㅐ (애) ≈ ㅔ (에)', soundId: 'cv_ae' },
      { text: 'ㅙ ≈ ㅚ ≈ ㅞ (we)', soundId: 'cv_wae' }
    ]
  }
];
