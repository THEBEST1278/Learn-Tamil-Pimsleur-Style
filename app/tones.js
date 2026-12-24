// Long and short vowels and the tricky sounds of Tamil, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Every Tamil vowel but ai and au comes short (a i u e o) and long (ā ī ū ē ō), and the length is part of
// the word: கல் kal is a stone, கால் kāl a leg. The long ones are held about twice as long. The pages here
// draw a word syllable by syllable with its long vowels raised; a word with exactly one long vowel goes
// into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0B82-\u0BE3]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('சாவி', null, 'a key'), W('பாட்டு', null, 'a song')], 2: [W('அம்மா', null, 'mum'), W('இப்போ', null, 'now')], 3: [] },
      '3 syllables': { 1: [W('வீட்டுக்கு', null, 'to the house'), W('காலைல', null, 'in the morning')], 2: [W('வெங்காயம்', null, 'an onion'), W('வியாழன்', null, 'Jupiter')], 3: [W('மெதுவா', null, 'slowly'), W('சுத்தமா', null, 'cleanly')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'kal', title: 'கல், கால்', note: 'kal, short: a stone. kāl, long: a leg. Hold the long one about twice as long.', words: [W('கல்', null, 'a stone'), W('கால்', null, 'a leg; a quarter')] },
    { key: 'pal', title: 'பல், பால்', note: 'pal, a tooth; pāl, milk.', words: [W('பல்', null, 'a tooth'), W('பால்', null, 'milk')] },
    { key: 'vidu', title: 'விடு, வீடு', note: 'viDu, let go: a short i, as in bit. vīDu, a house: a long ī, as in machine.', words: [W('விடு', null, 'let go, leave'), W('வீடு', null, 'a house')] },
    { key: 'kudu', title: 'குடு, கூடு', note: 'kuDu, give; kūDu, a nest.', words: [W('குடு', null, 'give'), W('கூடு', null, 'a nest')] },
    { key: 'edu', title: 'எடு, ஏடு', note: 'eDu, take; ēDu, a page of an old palm-leaf book.', words: [W('எடு', null, 'take'), W('ஏடு', null, 'a page, a palm leaf')] },
    { key: 'padu', title: 'படு, பாடு', note: 'paDu, lie down; pāDu, sing.', words: [W('படு', null, 'lie down'), W('பாடு', null, 'sing')] },
    { key: 'nadu', title: 'நடு, நாடு', note: 'naDu, the middle; nāDu, a country, as in தமிழ்நாடு, Tamil Nadu.', words: [W('நடு', null, 'the middle'), W('நாடு', null, 'a country')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'voice', title: 'One letter, two sounds', note: 'Tamil writes k and g with one letter, க, and the same goes for t and d (த), T and D (ட), and p and b (ப). At the start of a word or doubled it is hard: காசு kāsu, அக்கா akkā. Between vowels and after n or m it is soft: அது adu, that; அங்க anga, there; தம்பி tambi.',
      words: [W('காசு', null, 'money'), W('அங்க', null, 'there'), W('அது', null, 'that'), W('தம்பி', null, 'younger brother')] },
    { key: 'double', title: 'Hold the doubled letters', note: 'A letter with a dot, followed by the same letter, is one long sound: stay on it before you go on. இல்ல illa, no, is not இலை ilai, a leaf.',
      words: [W('இல்ல', null, 'no, it is not'), W('இலை', null, 'a leaf'), W('பத்து', null, 'ten'), W('அம்மா', null, 'mum')] },
    { key: 'zh', title: 'The famous ழ', note: 'ழ, written zh in the guide, is the last sound of தமிழ் tamizh. Curl the tongue back as if for an American r, and let it touch nothing. Many people in Tamil Nadu say it as ள, L, and are understood.',
      words: [W('தமிழ்', null, 'Tamil'), W('ஏழு', null, 'seven'), W('மழ', null, 'rain'), W('பழம்', null, 'fruit')] },
    { key: 'three-l', title: 'Three kinds of l', note: 'ல l is the l of leaf; ள L is said with the tongue curled back against the roof of the mouth; ழ zh with it curled back and touching nothing.',
      words: [W('புலி', null, 'a tiger'), W('புளி', null, 'tamarind'), W('வலி', null, 'pain'), W('வழி', null, 'a way')] },
    { key: 'curl', title: 'Two kinds of t, d and n', note: 'த and ந touch the back of the top teeth. ட and ண curl the tongue back: the guide writes them as capitals, T, D, N.',
      words: [W('பத்து', null, 'ten'), W('பட்டு', null, 'silk'), W('தண்ணி', null, 'water'), W('வீடு', null, 'a house')] },
    { key: 'u', title: 'The light u at the end', note: 'A u at the end of a word is hardly there: a quick sound with the lips flat. எட்டு eTTu, eight; அஞ்சு anju, five.',
      words: [W('எட்டு', null, 'eight'), W('அஞ்சு', null, 'five'), W('பாட்டு', null, 'a song'), W('அது', null, 'that')] },
    { key: 'am', title: '-ம் at the end goes through the nose', note: 'In everyday speech am at the end of a word is said through the nose, close to French on, and the m is hardly heard: பழம் is almost pazhõ. The computer voices say a clear m, and that is fine too.',
      words: [W('பழம்', null, 'fruit'), W('வேணும்', null, 'want, wanted'), W('படம்', null, 'a film, a picture'), W('ரசம்', null, 'rasam, peppery soup')] },
    { key: 'nr', title: 'ன்ற and ற்ற', note: 'ற after ன is dr: நன்றி nandri, thank you; ஒன்று ondru, one (written). Doubled, ற்ற is tt, and in everyday words it is now written த்த: காத்து kāttu, wind.',
      words: [W('நன்றி', null, 'thank you'), W('ஒன்று', null, 'one (written)'), W('காத்து', null, 'wind'), W('ஆறு', null, 'six; a river')] },
    { key: 'spoken', title: 'Spoken Tamil and written Tamil', note: 'Written Tamil keeps the old, full forms; nobody talks that way. இருக்கிறது, it is, is said இருக்கு; மூன்று, three, is மூணு; வேண்டும், want, is வேணும். This course teaches what people say, spelled as they say it, the way friends write to each other.',
      words: [W('இருக்கு', null, 'there is, it is'), W('மூணு', null, 'three'), W('வேணும்', null, 'want, wanted'), W('ரெண்டு', null, 'two')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kal', kind: 'long', title: 'கல் or கால்', words: [W('கல்', null, 'a stone'), W('கால்', null, 'a leg; a quarter')] },
    { key: 'vidu', kind: 'long', title: 'விடு or வீடு', words: [W('விடு', null, 'let go'), W('வீடு', null, 'a house')] },
    { key: 'puli', kind: 'ell', title: 'புலி or புளி', words: [W('புலி', null, 'a tiger'), W('புளி', null, 'tamarind')] },
    { key: 'vali', kind: 'ell', title: 'வலி or வழி', words: [W('வலி', null, 'pain'), W('வழி', null, 'a way')] },
    { key: 'kili', kind: 'ell', title: 'கிளி or கிழி', words: [W('கிளி', null, 'a parrot'), W('கிழி', null, 'tear (it)')] },
    { key: 'pattu', kind: 'curl', title: 'பத்து or பட்டு', words: [W('பத்து', null, 'ten'), W('பட்டு', null, 'silk')] },
    { key: 'kattu', kind: 'curl', title: 'கத்து or கட்டு', words: [W('கத்து', null, 'shout'), W('கட்டு', null, 'tie')] },
    { key: 'manam', kind: 'curl', title: 'மனம் or மணம்', words: [W('மனம்', null, 'the mind'), W('மணம்', null, 'a scent')] },
    { key: 'pani', kind: 'curl', title: 'பனி or பணி', words: [W('பனி', null, 'dew, mist'), W('பணி', null, 'work, service')] },
    { key: 'ilai', kind: 'double', title: 'இலை or இல்ல', words: [W('இலை', null, 'a leaf'), W('இல்ல', null, 'no, it is not')] },
    { key: 'edu', kind: 'double', title: 'எடு or எட்டு', words: [W('எடு', null, 'take'), W('எட்டு', null, 'eight')] },
    { key: 'padi', kind: 'double', title: 'படி or பட்டி', words: [W('படி', null, 'read, study; a step'), W('பட்டி', null, 'a village, a pen for animals')] },
  ];
  const KINDS = { long: 'short or long', ell: 'l, L or zh', curl: 't n or T N', double: 'single or double' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
