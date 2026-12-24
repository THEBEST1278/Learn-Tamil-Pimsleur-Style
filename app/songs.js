// Songs for the Song tab. Only words that are free to use: a chant written for this app, two nursery
// rhymes, a poem of Subramania Bharati (died 1921), the first couplet of the Tirukkural, and two verses of
// Psalm 23 in the old Tamil Bible. (A modern song needs its writer's permission; one without it can still be
// "words only", with sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Tamil), en (meaning), gloss: [English, Tamil] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'long',
    title: 'குறில், நெடில்',
    titleEn: 'The short and long chant',
    artist: 'A chant · written for this app',
    source: '',
    video: '',
    about: 'Every Tamil vowel comes short or long, and the length makes the word: kal, a stone; kāl, a leg. Hold the long one twice as long, and clap once for a short one, twice for a long one.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'கல், கால்', en: 'a stone, a leg', gloss: [['a stone', 'கல்'], ['a leg', 'கால்']] },
        { th: 'பல், பால்', en: 'a tooth, milk', gloss: [['a tooth', 'பல்'], ['milk', 'பால்']] },
        { th: 'விடு, வீடு', en: 'let go, a house', gloss: [['let go', 'விடு'], ['a house', 'வீடு']] },
        { th: 'குடு, கூடு', en: 'give, a nest', gloss: [['give', 'குடு'], ['a nest', 'கூடு']] },
        { th: 'குறில், நெடில்!', en: 'short, long!', gloss: [['short', 'குறில்'], ['long', 'நெடில்']] },
      ] },
    ],
    words: [
      { id: 'song-stone', en: 'a stone', th: 'கல்' },
      { id: 'song-leg', en: 'a leg', th: 'கால்' },
      { id: 'song-tooth', en: 'a tooth', th: 'பல்' },
    ],
    more: [
      { id: 'song-milk', en: 'milk', th: 'பால்' },
      { id: 'song-nest', en: 'a nest', th: 'கூடு' },
    ],
  },
  {
    id: 'nila',
    title: 'நிலா நிலா ஓடி வா',
    titleEn: 'Moon, moon, come running',
    artist: 'A nursery rhyme · traditional',
    source: '',
    video: '',
    about: 'The first rhyme of most Tamil children, sung on a mother\'s hip while she points at the moon to get one more mouthful of rice in.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'நிலா நிலா ஓடி வா', en: 'moon, moon, come running', gloss: [['moon', 'நிலா'], ['moon', 'நிலா'], ['come', 'வா'], ['running', 'ஓடி']] },
        { th: 'நில்லாமல் ஓடி வா', en: 'come running without stopping', gloss: [['come', 'வா'], ['running', 'ஓடி'], ['without stopping', 'நில்லாமல்']] },
        { th: 'மலை மேலே ஏறி வா', en: 'come climbing over the hill', gloss: [['come', 'வா'], ['climbing', 'ஏறி'], ['over', 'மேலே'], ['the hill', 'மலை']] },
        { th: 'மல்லிகைப் பூ கொண்டு வா', en: 'bring jasmine flowers', gloss: [['bring', 'கொண்டு வா'], ['jasmine', 'மல்லிகைப்'], ['flowers', 'பூ']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'the moon', th: 'நிலா' },
      { id: 'song-hill', en: 'a hill, a mountain', th: 'மலை' },
      { id: 'song-flower', en: 'a flower', th: 'பூ' },
    ],
    more: [
      { id: 'song-jasmine', en: 'jasmine', th: 'மல்லிகை' },
      { id: 'song-bring', en: 'bring (it)!', th: 'கொண்டு வா' },
    ],
  },
  {
    id: 'kai',
    title: 'கை வீசம்மா கை வீசு',
    titleEn: 'Swing your arms',
    artist: 'A nursery rhyme · traditional',
    source: '',
    video: '',
    about: 'A walking rhyme for a small child, one line for each swing of the arms: to the shop, for a sweet, to be eaten slowly.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'கை வீசம்மா கை வீசு', en: 'swing your arms, little one, swing your arms', gloss: [['swing', 'வீசம்மா'], ['your arms', 'கை'], ['swing', 'வீசு'], ['your arms', 'கை']] },
        { th: 'கடைக்குப் போகலாம் கை வீசு', en: 'let\'s go to the shop, swing your arms', gloss: [['let\'s go', 'போகலாம்'], ['to the shop', 'கடைக்குப்'], ['swing', 'வீசு'], ['your arms', 'கை']] },
        { th: 'மிட்டாய் வாங்கலாம் கை வீசு', en: 'let\'s buy a sweet, swing your arms', gloss: [['let\'s buy', 'வாங்கலாம்'], ['a sweet', 'மிட்டாய்'], ['swing', 'வீசு'], ['your arms', 'கை']] },
        { th: 'மெதுவாய் தின்னலாம் கை வீசு', en: 'let\'s eat it slowly, swing your arms', gloss: [['let\'s eat it', 'தின்னலாம்'], ['slowly', 'மெதுவாய்'], ['swing', 'வீசு'], ['your arms', 'கை']] },
      ] },
    ],
    words: [
      { id: 'song-hand', en: 'a hand, an arm', th: 'கை' },
      { id: 'song-shop', en: 'a shop', th: 'கடை' },
      { id: 'song-sweet', en: 'a sweet, a toffee', th: 'மிட்டாய்' },
    ],
    more: [
      { id: 'song-lets-buy', en: 'let\'s buy (it)', th: 'வாங்கலாம்' },
    ],
  },
  {
    id: 'papa',
    title: 'ஓடி விளையாடு பாப்பா',
    titleEn: 'Run and play, little one',
    artist: 'Subramania Bharati · 1915',
    source: '',
    video: '',
    about: 'Bharati, the great poet of modern Tamil, wrote it for his little daughter. Every school child knows these lines: run, play together, and never be unkind to another child.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'ஓடி விளையாடு பாப்பா', en: 'run and play, little one', gloss: [['run', 'ஓடி'], ['play', 'விளையாடு'], ['little one', 'பாப்பா']] },
        { th: 'நீ ஓய்ந்திருக்கல் ஆகாது பாப்பா', en: 'you must not sit idle, little one', gloss: [['you', 'நீ'], ['must not', 'ஆகாது'], ['sit idle', 'ஓய்ந்திருக்கல்'], ['little one', 'பாப்பா']] },
        { th: 'கூடி விளையாடு பாப்பா', en: 'play together, little one', gloss: [['play', 'விளையாடு'], ['together', 'கூடி'], ['little one', 'பாப்பா']] },
        { th: 'ஒரு குழந்தையை வையாதே பாப்பா', en: 'do not scold another child, little one', gloss: [['do not scold', 'வையாதே'], ['child', 'குழந்தையை'], ['little one', 'பாப்பா']] },
      ] },
    ],
    words: [
      { id: 'song-play', en: 'play! (to a child or a friend)', th: 'விளையாடு' },
      { id: 'song-papa', en: 'little one, a small child', th: 'பாப்பா' },
      { id: 'song-run', en: 'run! (to a child or a friend)', th: 'ஓடு' },
    ],
    more: [
      { id: 'song-together', en: 'gathered together', th: 'கூடி' },
    ],
  },
  {
    id: 'kural',
    title: 'திருக்குறள் ஒன்று',
    titleEn: 'The first Kural',
    artist: 'Tiruvalluvar · about 1,500 years old',
    source: '',
    video: '',
    about: 'The Tirukkural is 1,330 couplets on how to live, and Tamils quote it as others quote scripture. This is the first. Its Tamil is old, and Tamil children still learn it by heart.',
    sections: [
      { name: 'The couplet', lines: [
        { th: 'அகர முதல எழுத்தெல்லாம்', en: 'all letters begin with the letter A', gloss: [['all letters', 'எழுத்தெல்லாம்'], ['begin with', 'முதல'], ['the letter A', 'அகர']] },
        { th: 'ஆதி பகவன் முதற்றே உலகு', en: 'the world begins with God, the first', gloss: [['the world', 'உலகு'], ['begins with', 'முதற்றே'], ['God', 'பகவன்'], ['the first', 'ஆதி']] },
      ] },
    ],
    words: [
      { id: 'song-letter', en: 'a letter (of the alphabet)', th: 'எழுத்து' },
      { id: 'song-world', en: 'the world', th: 'உலகு' },
      { id: 'song-first', en: 'the beginning (old, poetic)', th: 'ஆதி' },
    ],
    more: [

    ],
  },
  {
    id: 'psalm',
    title: 'சங்கீதம் இருபத்து மூன்று',
    titleEn: 'Psalm 23',
    artist: 'The Tamil Bible · old version',
    source: '',
    video: '',
    about: 'The Lord is my shepherd, in the old Tamil Bible read in most Tamil churches. Its Tamil is the formal written kind, with every ending in full. Read slowly, and let each phrase rest.',
    sections: [
      { name: 'Verses 1 and 2', lines: [
        { th: 'கர்த்தர் என் மேய்ப்பராயிருக்கிறார்', en: 'the Lord is my shepherd', gloss: [['the Lord', 'கர்த்தர்'], ['is shepherd', 'மேய்ப்பராயிருக்கிறார்'], ['my', 'என்']] },
        { th: 'நான் தாழ்ச்சியடையேன்', en: 'I shall not want', gloss: [['I', 'நான்'], ['shall not want', 'தாழ்ச்சியடையேன்']] },
        { th: 'அவர் என்னைப் புல்லுள்ள இடங்களில் மேய்த்து', en: 'he feeds me in places of green grass', gloss: [['he', 'அவர்'], ['feeds', 'மேய்த்து'], ['me', 'என்னைப்'], ['in places', 'இடங்களில்'], ['green grass', 'புல்லுள்ள']] },
        { th: 'அமர்ந்த தண்ணீர்கள் அண்டையில் என்னைக் கொண்டுபோய் விடுகிறார்', en: 'he leads me beside the still waters', gloss: [['he leads', 'கொண்டுபோய் விடுகிறார்'], ['me', 'என்னைக்'], ['beside', 'அண்டையில்'], ['the still', 'அமர்ந்த'], ['waters', 'தண்ணீர்கள்']] },
      ] },
    ],
    words: [
      { id: 'song-the-lord', en: 'the Lord (in the Bible)', th: 'கர்த்தர்' },
      { id: 'song-shepherd', en: 'a shepherd', th: 'மேய்ப்பர்' },
      { id: 'song-grass', en: 'grass', th: 'புல்' },
    ],
    more: [
      { id: 'song-water-written', en: 'water (as written, and in the Bible)', th: 'தண்ணீர்' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
