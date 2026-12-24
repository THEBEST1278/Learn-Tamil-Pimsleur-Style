// The language this app teaches. Everything the engine (app.js) needs to know about Tamil is here.
//
// The pronunciation guide is made here from the Tamil script, so there is nothing to keep in step by hand:
//   a i u e o are short, ā ī ū ē ō long, held about twice as long; ai as in aisle, au as in cow;
//   a capital is said with the tongue curled back: T, D, N, L; zh is ழ, an r-like sound with the tongue
//   curled back and touching nothing; t and d touch the back of the top teeth;
//   a doubled letter is held: tt, kk, mm.
// Tamil writes one letter for k and g, for t and d, for p and b, for T and D, for s, ch and j. Which one
// is said depends on the place: k at the start of a word and when doubled (க்க), g between vowels and
// after a nasal (இங்க inga). Words from English and Sanskrit break the rules; they are in SAID.
(function () {
  const PULLI = '\u0BCD', AYTHAM = '\u0B83';
  // [start of a word or doubled, between vowels, after a nasal, before or after another hard letter]
  const STOP = {
    'க': ['k', 'g', 'g', 'k'], 'ச': ['s', 's', 'j', 'ch'], 'ட': ['T', 'D', 'D', 'T'],
    'த': ['t', 'd', 'd', 't'], 'ப': ['p', 'b', 'b', 'p'], 'ற': ['r', 'r', 'dr', 'r'],
  };
  const DOUBLE = { 'ச': 'ch', 'ற': 't' };       // ச்ச is chch, written cch; ற்ற is tt
  const CONS = {
    'ங': 'ng', 'ஞ': 'ny', 'ண': 'N', 'ந': 'n', 'ம': 'm', 'ன': 'n', 'ய': 'y', 'ர': 'r', 'ல': 'l', 'வ': 'v',
    'ழ': 'zh', 'ள': 'L', 'ஜ': 'j', 'ஷ': 'sh', 'ஸ': 's', 'ஹ': 'h', 'ஶ': 'sh',
  };
  const NASAL = new Set(['ங', 'ஞ', 'ண', 'ந', 'ம', 'ன']);
  const HISS = new Set(['ஸ', 'ஷ', 'ஹ']);
  const VOWEL = { 'அ': 'a', 'ஆ': 'ā', 'இ': 'i', 'ஈ': 'ī', 'உ': 'u', 'ஊ': 'ū', 'எ': 'e', 'ஏ': 'ē', 'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'ō', 'ஔ': 'au' };
  const MATRA = { 'ா': 'ā', 'ி': 'i', 'ீ': 'ī', 'ு': 'u', 'ூ': 'ū', 'ெ': 'e', 'ே': 'ē', 'ை': 'ai', 'ொ': 'o', 'ோ': 'ō', 'ௌ': 'au' };
  const LONG = new Set(['ā', 'ī', 'ū', 'ē', 'ō']);
  // Words not said the way the rules say: the first letters of a word (key), and how they are said. The
  // longest key that starts the word counts; the rest of the word follows the rules.
  const SAID = {
    'பஸ்': 'bas', 'பில்': 'bil', 'பில்டர்': 'filTar', 'பேங்க்': 'bēnk', 'பேங்கு': 'bēnku',
    'பீச்': 'bīch', 'பீச்சு': 'bīchchu', 'பைபிள்': 'baibiL', 'புக்': 'buk', 'புக்கா': 'bukkā',
    'பாத்ரூம்': 'bātrūm', 'பாஸ்': 'bās', 'பாஸ்போர்ட்': 'pāspōrT', 'பாஸ்வேர்டு': 'pāswarDu', 'பிஸியா': 'bisiyā',
    'பெஸ்ட்': 'besT', 'பிளான்': 'plān', 'பிளாட்பாரம்': 'plāTpāram', 'பிரியா': 'priyā', 'பார்சல்': 'pārsal',
    'பர்ஸ்': 'pars', 'பிரார்த்தனை': 'prārttanai', 'பிரச்சனை': 'prachchanai', 'பகவன்': 'bagavan', 'குட்': 'guD',
    'கார்டு': 'kārDu', 'காபி': 'kāpi', 'காபியா': 'kāpiyā', 'காபியும்': 'kāpiyum', 'கம்ப்யூட்டர்': 'kampyūTTar',
    'கிரிக்கெட்': 'krikkeT', 'கிளைமேட்': 'klaimēT', 'டாக்டர்': 'DākTar', 'டாக்டர': 'DākTara', 'டாலர்': 'Dālar',
    'டயர்டா': 'TayarDā', 'டி': 'Ti', 'சான்ஸ்': 'chāns', 'சான்ஸே': 'chānsē', 'சார்ஜ்': 'chārj',
    'சர்ச்': 'charch', 'சர்ச்சு': 'charchchu', 'சாக்லேட்': 'chāklēT', 'சென்னை': 'chennai', 'தேங்க்ஸ்': 'thēnks',
    'தினமும்': 'dinamum', 'தீபாவளி': 'dībāvaLi', 'தீபம்': 'dībam', 'தேவன்': 'dēvan', 'தேவாலயம்': 'dēvālayam',
    'ஃபிளைட்': 'flaiT', 'ஃப்ரெண்ட்': 'frenD', 'ட்ரெயின்': 'Trein', 'ஆட்டோ': 'ōTTō', 'ஆஃபீஸ்': 'āfīs',
    'ஆஃபீஸ்ல': 'āfīsla', 'ஏடிஎம்': 'ēTiem', 'இயேசு': 'yēsu', 'ஹோட்டல்': 'hōTTal', 'ஹோட்டல்ல': 'hōTTalla',
    'ஸ்டூடன்ட்': 'sTūDanT', 'ஸ்டூடன்ட்டா': 'sTūDanTā', 'ஆம்புலன்ஸ': 'āmbulansa', 'வெஜிடேரியன்': 'vejiTēriyan', 'வைஃபை': 'vaifai',
    'லைட்ட': 'laiTTa', 'மீட்டிங்': 'mīTTing', 'மார்க்கெட்': 'mārkeT', 'மார்க்கெட்டு': 'mārkeTTu', 'மெடிக்கல்': 'meDikkal',
    'மியூசிக்': 'myūsik', 'மியூசியம்': 'myūsiyam', 'போலீஸ்': 'pōlīs', 'போலீஸ': 'pōlīsa', 'ரோடு': 'rōDu',
    'ஐடியா': 'aiDiyā', 'ஐடியாவே': 'aiDiyāvē', 'லாட்ஜ்': 'lāj', 'சிக்னல்': 'signal', 'அட்ரஸு': 'aDrasu',
    'திவ்யா': 'divyā',
  };
  const SAID_KEYS = Object.keys(SAID).sort((a, b) => b.length - a.length);
  const NFC = s => s.normalize('NFC');
  const isCons = c => c in CONS || c in STOP;

  // A word as a list of sounds: consonants and vowels, each with the Tamil it comes from.
  //   { t: 'C', r: 'k', src, base } · { t: 'V', r: 'a', inherent, src }
  function segments(w) {
    const ch = [...NFC(w)], out = [];
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        const prev = out[out.length - 1];                         // the sound before
        const bare = ch[i + 1] === PULLI;                         // no vowel after it
        const next = bare ? ch[i + 2] : null;
        let r = CONS[c], src = c;
        if (STOP[c]) {
          const [start, mid, nasal, hard] = STOP[c];
          if (bare && next === c || prev && prev.t === 'C' && prev.base === c) r = DOUBLE[c] || start;
          else if (!prev || prev.t === '-') r = start;
          else if (prev.r === '') { r = c === 'ப' ? 'f' : c === 'க' ? 'h' : hard; src = prev.src + src; out.pop(); }
          else if (prev.t === 'V') r = bare ? hard : mid;
          else if (NASAL.has(prev.base)) r = bare ? hard : c === 'ற' && prev.base !== 'ன' ? 'r' : nasal;
          else if (STOP[prev.base] || HISS.has(prev.base)) r = hard;
          else r = mid;
        } else if (c === 'ங' && next === 'க') r = 'n';
        else if (c === 'ஞ' && bare) r = 'n';
        out.push({ t: 'C', r, src: bare ? src + PULLI : src, base: c });
        if (bare) i++;
        else if (ch[i + 1] in MATRA) { out.push({ t: 'V', r: MATRA[ch[i + 1]], src: ch[i + 1] }); i++; }
        else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === AYTHAM) out.push({ t: 'C', r: '', src: c, base: c });
      else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    out.forEach((s, i) => { if (s.base === 'ச' && s.r === 'ch' && out[i + 1]?.base === 'ச') s.r = 'c'; });  // cch
    out.forEach(s => { if (s.t === 'C' && s.r === '') s.r = 'h'; });
    return out;
  }

  // One word in the guide's letters.
  function word(w) {
    const key = NFC(w);
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const k = SAID_KEYS.find(k => key.startsWith(k) && !/^[\u0BBE-\u0BCD]/.test(key.slice(k.length)));
    const all = segments(key);
    if (!k) return all.map(s => s.r).join('');
    // the rest, said by the rules, with its place in the whole word
    let n = 0, at = 0;
    while (at < all.length && (n < k.length || !all[at].src)) n += all[at++].src.length;
    return SAID[k] + all.slice(at).map(s => s.r).join('');
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Tamil, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const vi = seg.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    seg.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null || i === nextV - 1) groups[k].push(s); else groups[k - 1].push(s);
    });
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => s.src).join(''), text: g.map(s => s.r).join(''), long: LONG.has(v.r) };
    });
  }

  const LETTER = '\u0B82-\u0BE3';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'ta',
    bcp47: 'ta-IN',
    name: 'Tamil',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Valluvar and Pallavi, until native
    // recordings replace them).
    speakers: { male: 'Kumar', female: 'Priya' },
    testPhrase: 'வணக்கம்! எப்படி இருக்கீங்க?',
    // Anything that is not part of a word: Tamil letters and signs are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => NFC(s).replace(/[\s.,!?…'"“”:;()—–-]/g, ''),
    syncUrl: 'https://learn-tamil-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (ஆ ா: the letter and its vowel sign).
    part(it, text) {
      const t = [...NFC(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFC(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFC(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) for (let j = 0; j < f.length; j++) marks[i + j] = true;
      }
      return marks;
    },

    // The Letters tab: the Tamil script.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', cons: 'letter', curl: 'letter', extra: 'letter', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Tamil letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFC(text).replace(WORD, word).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Tamil has no capitals).
    wordKey(text, from, to) {
      return NFC(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // What you say about yourself in Tamil is the same for a man and a woman; the forms are kept for names
    // ({m|f} the speaker's, {>m|f} the listener's).
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
