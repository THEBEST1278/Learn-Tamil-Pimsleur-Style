// The Tamil script, for the Letters tab. It is written left to right: 12 vowels, 18 consonants, and a few
// letters for borrowed words. Each consonant letter carries the vowel a (க is ka); any other vowel after a
// consonant is a sign around it: கா kā, கி ki, கு ku, கெ ke. A vowel at the start of a word has its own letter
// (அ, ஆ, இ…). A dot on top, புள்ளி, takes the vowel away: க் k. Tamil has no joined letters.
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Tamil voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'curl', 'extra' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels1', title: 'Letters 1 · a, i, u, short and long',
        items: [
          S('vowel', 'அ', 'அ', 'a', 'அ is a, the quick a of about. Every consonant letter already carries it, so after a consonant it has no sign: க ka', ex('அம்மா', 'mum')),
          S('vowel', 'ஆ ா', 'ஆ', 'ā', 'ஆ is ā, as in father, held twice as long as அ. After a consonant it is the sign ா: கா kā', ex('ஆமா', 'yes')),
          S('vowel', 'இ ி', 'இ', 'i', 'இ is i, as in bit. Its sign ி curls over the consonant: கி ki', ex('இங்க', 'here')),
          S('vowel', 'ஈ ீ', 'ஈ', 'ī', 'ஈ is ī, as in machine, held long. Its sign ீ adds a loop: கீ kī', ex('வீடு', 'a house')),
          S('vowel', 'உ ு', 'உ', 'u', 'உ is u, as in put. Its sign changes shape with each letter: கு ku, து tu, பு pu. At the end of a word it is a light sound with the lips hardly rounded', ex('உப்பு', 'salt')),
          S('vowel', 'ஊ ூ', 'ஊ', 'ū', 'ஊ is ū, as in moon, held long. Its sign changes with the letter too: கூ kū, தூ tū', ex('ஊரு', 'a town, a home town')),
        ],
      },
      {
        key: 'vowels2', title: 'Letters 2 · e, ai, o, au',
        items: [
          S('vowel', 'எ ெ', 'எ', 'e', 'எ is e, as in pet. Its sign ெ is written before the consonant but said after it: கெ ke', ex('என்ன', 'what')),
          S('vowel', 'ஏ ே', 'ஏ', 'ē', 'ஏ is ē, the e of they without the glide, held long. Its sign ே also goes before: கே kē', ex('ஏன்', 'why')),
          S('vowel', 'ஐ ை', 'ஐ', 'ai', 'ஐ is ai, as in aisle. Its sign ை goes before the consonant: கை kai, a hand', ex('வேலை', 'work')),
          S('vowel', 'ஒ ொ', 'ஒ', 'o', 'ஒ is o, as in more but short. Its sign ொ goes on both sides of the consonant: கொ ko', ex('ஒரு', 'a, one')),
          S('vowel', 'ஓ ோ', 'ஓ', 'ō', 'ஓ is ō, as in go, held long. Its sign ோ goes on both sides: கோ kō', ex('கோயில்', 'a temple')),
          S('vowel', 'ஔ ௌ', 'ஔ', 'au', 'ஔ is au, as in cow. It is rare: you meet it mostly in the alphabet song', ex('ஔவையார்', 'Avvaiyar, a poet of old')),
        ],
      },
      {
        key: 'cons1', title: 'Letters 3 · First consonants',
        items: [
          S('cons', 'க', 'க', 'k, g', 'க is k at the start of a word and when doubled, and g between vowels: one letter, two sounds', ex('காசு', 'money')),
          S('cons', 'ச', 'ச', 's, ch', 'ச is s at the start of a word, and ch when doubled: சரி sari, all right; பச்சை pacchai, green', ex('சரி', 'OK, all right')),
          S('cons', 'த', 'த', 't, d', 'த is t with the tongue on the back of the top teeth, and d between vowels', ex('தண்ணி', 'water')),
          S('cons', 'ந', 'ந', 'n', 'ந is n. This one starts words', ex('நன்றி', 'thank you')),
          S('cons', 'ப', 'ப', 'p, b', 'ப is p at the start of a word and when doubled, and b between vowels and after m: தம்பி tambi', ex('பால்', 'milk')),
          S('cons', 'ம', 'ம', 'm', 'ம is m', ex('மழ', 'rain')),
          S('cons', 'ன', 'ன', 'n', 'ன is n too, in the middle and at the end of words', ex('நான்', 'I')),
        ],
      },
      {
        key: 'cons2', title: 'Letters 4 · More consonants',
        items: [
          S('cons', 'ய', 'ய', 'y', 'ய is y, as in yes', ex('யாரு', 'who')),
          S('cons', 'ர', 'ர', 'r', 'ர is a light r, a single tap of the tongue', ex('ரசம்', 'rasam, peppery soup')),
          S('cons', 'ல', 'ல', 'l', 'ல is l, as in leaf', ex('நல்லா', 'well')),
          S('cons', 'வ', 'வ', 'v', 'வ is v, said softly, between v and w', ex('வணக்கம்', 'hello')),
          S('cons', 'ற', 'ற', 'r', 'ற is r, in everyday speech much like ர. Doubled, ற்ற, it is tt, and after ன it is dr: நன்றி nandri, thank you', ex('ஆறு', 'six; a river')),
          S('cons', 'ங', 'ங', 'ng', 'ங is ng. You meet it almost only before க: இங்க inga, here', ex('எங்க', 'where')),
          S('cons', 'ஞ', 'ஞ', 'ny', 'ஞ is ny, as in canyon. Before ச it makes nj: அஞ்சு anju, five', ex('மஞ்சள்', 'yellow; turmeric')),
        ],
      },
      {
        key: 'curl', title: 'Letters 5 · Tongue curled back',
        items: [
          S('curl', 'ட', 'ட', 'T, D', 'ட is a t with the tongue curled back to the roof of the mouth, and D between vowels. The guide writes it with a capital', ex('வீடு', 'a house')),
          S('curl', 'ண', 'ண', 'N', 'ண is n with the tongue curled back. The guide writes it N', ex('அண்ணா', 'elder brother')),
          S('curl', 'ள', 'ள', 'L', 'ள is l with the tongue curled back. The guide writes it L', ex('உள்ள', 'inside')),
          S('curl', 'ழ', 'ழ', 'zh', 'ழ is the famous one. Curl the tongue back as if for an r, and let it touch nothing. The guide writes it zh, but there is no z in it', ex('தமிழ்', 'Tamil')),
        ],
      },
      {
        key: 'extra', title: 'Letters 6 · The dot, and borrowed letters',
        items: [
          S('mark', '்', 'புள்ளி', 'no a', 'The dot on top, புள்ளி, takes the a away: க is ka, க் is k. Two of the same letter with a dot between are one long sound: அம்மா, not ama', ex('அக்கா', 'elder sister')),
          S('extra', 'ஜ', 'ஜ', 'j', 'ஜ is j, as in jam. It came with words from Sanskrit and English', ex('ராஜா', 'a king')),
          S('extra', 'ஷ', 'ஷ', 'sh', 'ஷ is sh, in borrowed words', ex('கஷ்டம்', 'difficulty')),
          S('extra', 'ஸ', 'ஸ', 's', 'ஸ is always s, in borrowed words', ex('பஸ்', 'a bus')),
          S('extra', 'ஹ', 'ஹ', 'h', 'ஹ is h, in borrowed words', ex('ஹலோ', 'hello, on the phone')),
          S('extra', 'ஃ', 'அக்கு', 'f', 'ஃ, three dots, turns the ப after it into f, the way Tamil writes the f of English', ex('ஃபோன்', 'a phone')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
