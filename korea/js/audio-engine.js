// 方案 A 韓語語音引擎：優先播放預生成高品質原生 MP3（含全部 399 音節），搭配 Web Speech API (ko-KR) 備援
window.KoreaAudio = (function () {
  let currentAudio = null;
  let playbackRate = 1.0;
  let audioCache = {};

  function setSpeed(rate) {
    playbackRate = rate;
  }

  function getSpeed() {
    return playbackRate;
  }

  function stopAll() {
    if (currentAudio) {
      try {
        currentAudio.onended = null;
        currentAudio.onerror = null;
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakFallback(koreanText, onDone) {
    if (!('speechSynthesis' in window) || !koreanText) {
      if (onDone) onDone();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(koreanText);
      utter.lang = 'ko-KR';
      utter.rate = playbackRate < 1 ? 0.65 : 0.92;
      const voices = window.speechSynthesis.getVoices();
      const koVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ko'));
      if (koVoice) utter.voice = koVoice;
      if (onDone) {
        utter.onend = onDone;
        utter.onerror = onDone;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn('Web Speech fallback error:', e);
      if (onDone) onDone();
    }
  }

  function playFile(url, fallbackKoreanText, onDone) {
    stopAll();
    if (!url) {
      speakFallback(fallbackKoreanText, onDone);
      return;
    }

    try {
      let audio = audioCache[url];
      if (!audio) {
        audio = new Audio(url);
        audioCache[url] = audio;
      }
      audio.currentTime = 0;
      audio.playbackRate = playbackRate;
      currentAudio = audio;

      if (onDone) {
        audio.onended = () => {
          audio.onended = null;
          onDone();
        };
      } else {
        audio.onended = null;
      }

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          speakFallback(fallbackKoreanText, onDone);
        });
      }
    } catch (e) {
      speakFallback(fallbackKoreanText, onDone);
    }
  }

  // 解析單一無收尾音韓文音節對應的 399 字預錄音檔路徑
  function getSyllableAudioUrl(syllableChar) {
    if (!syllableChar || syllableChar.length !== 1) return null;
    const code = syllableChar.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const offset = code - 0xAC00;
      if (offset % 28 === 0) {
        const pair = Math.floor(offset / 28);
        const cIdx = Math.floor(pair / 21);
        const vIdx = pair % 21;
        return `audio/syllables/${cIdx}_${vIdx}.mp3`;
      }
    }
    return null;
  }

  function playSyllable(syllableChar, onDone) {
    // 1. 優先播放 399 音節專屬預錄 MP3
    const sylUrl = getSyllableAudioUrl(syllableChar);
    if (sylUrl) {
      playFile(sylUrl, syllableChar, onDone);
      return;
    }
    // 2. 檢查 40 音清單
    const matched = (window.KOREA_SOUNDS || []).find(s => s.syllable === syllableChar);
    if (matched && matched.audio) {
      playFile(matched.audio, syllableChar, onDone);
      return;
    }
    // 3. 檢查單字清單
    const matchedWord = (window.KOREA_STARTER_WORDS || []).find(w => w.word === syllableChar);
    if (matchedWord && matchedWord.audio) {
      playFile(matchedWord.audio, syllableChar, onDone);
      return;
    }
    // 4. 備援：瀏覽器 ko-KR 語音
    stopAll();
    speakFallback(syllableChar, onDone);
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function () {
      window.speechSynthesis.getVoices();
    };
  }

  return {
    playFile,
    playSyllable,
    getSyllableAudioUrl,
    setSpeed,
    getSpeed,
    stopAll
  };
})();
