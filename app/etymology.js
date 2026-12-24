// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Tamil is a Dravidian language, no cousin of Hindi, with writing more than 2,000 years old. It builds words
// by adding pieces at the end, and has borrowed from Sanskrit, Portuguese and English: வீடு, a house, and
// காரர், the one who has it, give வீட்டுக்காரர், the man of the house.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Tamil or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Tamil teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'வணக்கம்': { en: 'hello', parts: [['வணங்கு', null, 'to bow, to worship'], ['-அம்', 'am', '(makes a noun)']], note: 'A bow, given with the palms together. The same word is said at the start of a news programme and at a temple door.' },
  'நன்றி': { en: 'thank you', parts: [['நன்று', null, 'good, goodness (old Tamil)']], note: 'From the word for good. Tiruvalluvar, some 1,500 years ago, gave a whole chapter of his verses to gratitude: செய்ந்நன்றி.' },
  'தமிழ்': { en: 'Tamil', parts: [['தமிழ்', null, 'Tamil; also: sweetness']], note: 'One of the oldest languages still spoken: its first poems are about 2,000 years old. It ends in ழ், the sound Tamils are proudest of.' },
  'திங்கக்கிழம': { en: 'Monday', parts: [['திங்கள்', null, 'the moon'], ['கிழமை', null, 'a day of the week']], note: 'Moon-day, like English Monday. The careful form is திங்கட்கிழமை.' },
  'செவ்வாக்கிழம': { en: 'Tuesday', parts: [['செவ்வாய்', null, 'Mars: the red one'], ['கிழமை', null, 'a day of the week']], note: 'Mars-day, as French mardi is. செம், red, is the start of the planet\'s name.' },
  'புதன்கிழம': { en: 'Wednesday', parts: [['புதன்', null, 'Mercury'], ['கிழமை', null, 'a day of the week']], note: 'Mercury-day, as French mercredi is.' },
  'வியாழக்கிழம': { en: 'Thursday', parts: [['வியாழன்', null, 'Jupiter'], ['கிழமை', null, 'a day of the week']], note: 'Jupiter-day, as French jeudi is.' },
  'வெள்ளிக்கிழம': { en: 'Friday', parts: [['வெள்ளி', null, 'Venus; also: silver'], ['கிழமை', null, 'a day of the week']], note: 'Venus-day, as French vendredi is. வெள்ளி, the white one, is silver too.' },
  'சனிக்கிழம': { en: 'Saturday', parts: [['சனி', null, 'Saturn'], ['கிழமை', null, 'a day of the week']], note: 'Saturn-day, like English Saturday.' },
  'ஞாயித்துக்கிழம': { en: 'Sunday', parts: [['ஞாயிறு', null, 'the sun (old Tamil)'], ['கிழமை', null, 'a day of the week']], note: 'Sun-day. In everyday talk the sun is சூரியன்.' },
  'இன்னிக்கு': { en: 'today', parts: [['இன்று', null, 'this day (written Tamil)'], ['-க்கு', 'ku', 'to, for']], note: 'For this day. நாளைக்கு, tomorrow, has the same ending.' },
  'பதினொண்ணு': { en: 'eleven', parts: [['பத்து', null, 'ten'], ['ஒண்ணு', null, 'one']], note: 'Ten and one.' },
  'பன்னெண்டு': { en: 'twelve', parts: [['பத்து', null, 'ten'], ['ரெண்டு', null, 'two']], note: 'Ten and two.' },
  'இருபது': { en: 'twenty', parts: [['இரு', null, 'two'], ['பத்து', null, 'ten']], note: 'Two tens. முப்பது is three tens.' },
  'முப்பது': { en: 'thirty', parts: [['மூணு', null, 'three'], ['பத்து', null, 'ten']], note: 'Three tens.' },
  'சமையலறை': { en: 'a kitchen', parts: [['சமையல்', null, 'cooking'], ['அறை', null, 'a room']], note: 'The cooking room. Most people now say கிச்சன்.' },
  'தயிர்': { en: 'curd, yoghurt', parts: [['தயிர்', null, 'curd']], note: 'South Indian curd is thick yoghurt. தயிர் சாதம், curd rice, cools the mouth at the end of a meal.' },
  'கறி': { en: 'meat; a curry', parts: [['கறி', null, 'a dish eaten with rice']], note: 'English took the word curry from here in the 1600s. In Tamil today it mostly means meat.' },
  'காசு': { en: 'money, a coin', parts: [['காசு', null, 'a coin']], note: 'Portuguese traders took it as caixa, a small coin, and English as cash, the old small coins of India and China.' },
  'மொளகா': { en: 'a chilli', parts: [['மிளகு', null, 'black pepper'], ['காய்', null, 'an unripe fruit']], note: 'The pepper fruit. When the chilli came from the Americas, Tamil named it after its own pepper.' },
  'காய்கறி': { en: 'vegetables', parts: [['காய்', null, 'an unripe fruit, a vegetable'], ['கறி', null, 'a dish eaten with rice']] },
  'தேவாலயம்': { en: 'a church', parts: [['தேவன்', null, 'God, a god'], ['ஆலயம்', null, 'a house, a temple']], note: 'God\'s house. In daily talk, சர்ச்.' },
  'மருந்துக்': { en: 'of medicine', parts: [['மருந்து', null, 'medicine']], note: 'மருந்துக் கடை, a medicine shop. The க் at the end belongs to the next word: it doubles its first letter.' },
  'புத்தாண்டு': { en: 'the New Year', parts: [['புது', null, 'new'], ['ஆண்டு', null, 'a year (written Tamil)']], note: 'The Tamil year begins in the middle of April. In talk a year is வருஷம், from Sanskrit.' },
  'தீபாவளி': { en: 'Deepavali, the festival of lights', parts: [['தீபம்', null, 'a lamp'], ['ஆவளி', null, 'a row']], note: 'A row of lamps, from Sanskrit. In the north the same word has shrunk to Diwali.' },
  'பொங்கல்': { en: 'Pongal, the harvest festival; a rice dish', parts: [['பொங்கு', null, 'to boil over'], ['-அல்', 'al', '(makes a noun)']], note: 'The boiling over. New rice is cooked in the open until it spills, and everyone shouts பொங்கலோ பொங்கல்!' },
  'நல்வரவு': { en: 'welcome (on signs)', parts: [['நல்', null, 'good'], ['வரவு', null, 'a coming']], note: 'A good coming: the very same idea as the English word welcome.' },
  'வீட்டுக்காரர்': { en: 'a husband; the man of the house', parts: [['வீடு', null, 'a house'], ['-காரர்', 'kārar', 'the one who has it']], note: 'The feminine is வீட்டுக்காரம்மா.' },
  'தங்கச்சி': { en: 'a younger sister', parts: [['தங்கை', null, 'a younger sister (written Tamil)']], note: 'Tamil has no single word for sister: அக்கா is older, தங்கச்சி younger.' },
  'முக்கால்': { en: 'three quarters', parts: [['மூணு', null, 'three'], ['கால்', null, 'a quarter']] },
  'வெயில்': { en: 'the heat of the sun', parts: [['வெயில்', null, 'sunlight, the sun\'s heat']], note: 'Tamil jokes that Chennai has three seasons: hot, hotter, hottest.' },
  'காப்பாத்துங்க': { en: 'save (me)!', parts: [['காப்பாத்து', null, 'save, protect'], ['-ங்க', 'nga', 'please; the polite ending']] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: 'கிழமை', en: 'a day of the week', words: [['திங்கக்கிழம', null, 'Monday: moon-day'], ['செவ்வாக்கிழம', null, 'Tuesday: Mars-day'], ['வெள்ளிக்கிழம', null, 'Friday: Venus-day'], ['ஞாயித்துக்கிழம', null, 'Sunday: sun-day']] },
  { root: 'பத்து', en: 'ten', words: [['பதினொண்ணு', null, 'eleven: ten and one'], ['இருபது', null, 'twenty: two tens'], ['முப்பது', null, 'thirty: three tens'], ['அம்பது', null, 'fifty: five tens']] },
  { root: '-காரர்', en: 'the one who has it or does it', words: [['வீட்டுக்காரர்', null, 'a husband: the man of the house'], ['கடைக்காரர்', null, 'a shopkeeper'], ['ஆட்டோக்காரர்', null, 'an auto driver']] },
  { root: 'காய்', en: 'an unripe fruit, a vegetable', words: [['காய்கறி', null, 'vegetables'], ['தேங்காய்', null, 'a coconut'], ['மாங்காய்', null, 'a green mango']] },
  { root: 'கால்', en: 'a quarter', words: [['ஒண்ணே கால்', null, 'one and a quarter'], ['ரெண்டே கால்', null, 'two and a quarter'], ['முக்கால்', null, 'three quarters']] },
  { root: 'அரை', en: 'half', words: [['ஒன்றரை', null, 'one and a half'], ['ரெண்டரை', null, 'two and a half'], ['மூணரை', null, 'three and a half']] },
  { root: 'இ, அ, எ', en: 'near, far, which?', words: [['இங்க', null, 'here'], ['அங்க', null, 'there'], ['எங்க', null, 'where?'], ['இது', null, 'this'], ['அது', null, 'that'], ['எது', null, 'which?']] },
  { root: 'பண்ணு', en: 'do: makes a verb of any English word', words: [['பே பண்ணு', null, 'pay'], ['ஃபோன் பண்ணு', null, 'call'], ['புக் பண்ணு', null, 'book'], ['வெயிட் பண்ணு', null, 'wait']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
