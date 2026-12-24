// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Tamil, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['வணக்கம்! நல்லா இருக்கீங்களா?', 'Hello! Are you well?'], ['என் பேரு கார்த்திக்.', 'My name is Karthik.'], ['நன்றி, நான் நல்லா இருக்கேன்.', 'Thank you, I\'m fine.'], ['குட் நைட், அம்மா.', 'Good night, mum.']),
  S('getting-by', ['எனக்கு இங்கிலீஷ் தெரியும்.', 'I know English.'], ['எனக்கு தமிழ் தெரியாது.', 'I don\'t know Tamil.'], ['மறுபடியும் மெதுவா சொல்லுங்க.', 'Please say it again slowly.'], ['உங்களுக்கு புரியுதா?', 'Do you understand?']),
  S('numbers', ['எனக்கு இருபது வயசு.', 'I\'m twenty.'], ['எத்தன? அஞ்சா?', 'How many? Five?'], ['மூணும் நாலும் ஏழு.', 'Three and four is seven.'], ['நூத்தி ஒண்ணு.', 'A hundred and one.']),
  S('money', ['இது ரொம்ப விலை கம்மி.', 'This is very cheap.'], ['என்கிட்ட கார்டு இல்ல.', 'I don\'t have a card.'], ['அம்பது ரூபா குடுங்க.', 'Give me fifty rupees, please.'], ['அது எவ்வளவு?', 'How much is that?']),
  S('want-have-can', ['எனக்கு காபி வேண்டாம்.', 'I don\'t want coffee.'], ['உங்களுக்கு டைம் இருக்கா?', 'Do you have time?'], ['நான் இப்போ போகணும்.', 'I have to go now.'], ['எனக்கு டீ பிடிக்கும்.', 'I like tea.']),
  S('question-words', ['அவரு எங்க?', 'Where is he?'], ['அது என்ன?', 'What is that?'], ['ஏன் போறீங்க?', 'Why are you going?'], ['எப்போ வரீங்க?', 'When are you coming?']),
  S('cafe', ['ரெண்டு காபி குடுங்க.', 'Two coffees, please.'], ['காபி ஜில்லுன்னு இருக்கு.', 'The coffee is cold.'], ['சர்க்கர வேண்டாம்.', 'No sugar, please.'], ['டீ ரொம்ப நல்லா இருக்கு.', 'The tea is very good.']),
  S('food', ['நான் சாதம் சாப்பிட மாட்டேன்.', 'I don\'t eat rice.'], ['மீன் ரொம்ப நல்லா இருக்கு.', 'The fish is very good.'], ['இன்னும் கொஞ்சம் சாம்பார் குடுங்க.', 'A little more sambar, please.'], ['எனக்கு இனிப்பு பிடிக்கும்.', 'I like sweets.']),
  S('market', ['தக்காளி எவ்வளவு?', 'How much are the tomatoes?'], ['சிவப்பு கலர் இருக்கா?', 'Do you have it in red?'], ['நான் அத எடுத்துக்கறேன்.', 'I\'ll take that one.'], ['கடை நாளைக்கு திறந்திருக்கா?', 'Is the shop open tomorrow?']),
  S('directions', ['கோயில் பக்கத்துல தான்.', 'The temple is nearby.'], ['ரைட்ல திரும்புங்க, அப்புறம் நேரா போங்க.', 'Turn right, then go straight.'], ['ஸ்டேஷன் ரொம்ப தூரம்.', 'The station is very far.'], ['அங்க இல்ல, இங்க.', 'Not there: here.']),
  S('transport', ['இந்த பஸ் சென்னைக்கு போகுமா?', 'Does this bus go to Chennai?'], ['ட்ரெயின் எப்போ வரும்?', 'When will the train come?'], ['ஆட்டோல பத்து நிமிஷம்.', 'Ten minutes by auto.'], ['அங்க நிறுத்துங்க, அண்ணா.', 'Stop there, please, brother.']),
  S('airport', ['என் ஃபிளைட் நாளைக்கு.', 'My flight is tomorrow.'], ['நான் ஒரு வாரம் இருப்பேன்.', 'I\'ll be here a week.'], ['என் பை எங்க?', 'Where is my bag?'], ['நான் வேலைக்காக வரல.', 'I haven\'t come for work.']),
  S('hotel', ['ரூம் ரொம்ப சின்னது.', 'The room is very small.'], ['சாவி எங்க?', 'Where is the key?'], ['சுடு தண்ணி இருக்கா?', 'Is there hot water?'], ['ரெண்டு ராத்திரிக்கு ரூம் வேணும்.', 'I want a room for two nights.']),
  S('about-you', ['நான் சென்னைல இருக்கேன்.', 'I live in Chennai.'], ['நீங்க ஸ்டூடன்ட்டா?', 'Are you a student?'], ['எனக்கு தமிழ் ரொம்ப பிடிக்கும்.', 'I like Tamil very much.'], ['உங்களுக்கு கல்யாணம் ஆயிடுச்சா?', 'Are you married?']),
  S('family', ['என் அப்பா டாக்டர்.', 'My dad is a doctor.'], ['எனக்கு அக்கா இல்ல.', 'I don\'t have an elder sister.'], ['இது என் தம்பி.', 'This is my younger brother.'], ['பாட்டி எங்க இருக்காங்க?', 'Where is grandma?']),
  S('free-time', ['நான் தினமும் வாக்கிங் போவேன்.', 'I go for a walk every day.'], ['உங்களுக்கு நீச்சல் தெரியுமா?', 'Do you know how to swim?'], ['எனக்கு கிரிக்கெட் பிடிக்காது.', 'I don\'t like cricket.'], ['பாட்டு கேக்கலாமா?', 'Shall we listen to some songs?']),
  S('days', ['இன்னிக்கு வெள்ளிக்கிழம.', 'Today is Friday.'], ['நாளைக்கு லீவு இல்ல.', 'Tomorrow isn\'t a holiday.'], ['நான் காலைல வேலை பண்ணுவேன்.', 'I work in the morning.'], ['நாளன்னைக்கு பாப்போம்.', 'See you the day after tomorrow.']),
  S('telling-time', ['இப்போ ரெண்டு மணி.', 'It\'s two o\'clock now.'], ['ட்ரெயின் நாலரை மணிக்கு.', 'The train is at half past four.'], ['பத்து நிமிஷத்துல வரேன்.', 'I\'m coming in ten minutes.'], ['லேட் ஆயிடுச்சு, போலாம்.', 'It\'s late, let\'s go.']),
  S('weather', ['நேத்து ரொம்ப குளிருச்சு.', 'It was very cold yesterday.'], ['நாளைக்கு மழ வரும்.', 'It will rain tomorrow.'], ['இப்போ வெயில் இல்ல.', 'There\'s no sun now.'], ['எனக்கு மழ பிடிக்கும்.', 'I like the rain.']),
  S('feelings', ['நீங்க டயர்டா இருக்கீங்களா?', 'Are you tired?'], ['இன்னிக்கு நான் பிஸியா இல்ல.', 'I\'m not busy today.'], ['எனக்கு ரொம்ப பயமா இருக்கு.', 'I\'m very scared.'], ['அம்மாவுக்கு தூக்கம் வருது.', 'Mum is sleepy.']),
  S('health', ['வயிறு வலிக்கல.', 'My stomach doesn\'t hurt.'], ['டாக்டர் எங்க இருக்காங்க?', 'Where is the doctor?'], ['ஆஸ்பத்திரிக்கு போகணும்.', 'I have to go to the hospital.'], ['உங்களுக்கு காய்ச்சல் இருக்கா?', 'Do you have a fever?']),
  S('phone', ['என் ஃபோன் நம்பர் எழுதுங்க.', 'Write down my phone number.'], ['அப்புறம் மெசேஜ் அனுப்பறேன்.', 'I\'ll send a message later.'], ['நீங்க பேசறது கேக்கல.', 'I can\'t hear what you\'re saying.'], ['யாரு? கார்த்திக்கா?', 'Who is it? Karthik?']),
  S('city', ['கோயில் எங்க இருக்கு?', 'Where is the temple?'], ['சென்னை ரொம்ப அழகான ஊரு.', 'Chennai is a very beautiful city.'], ['மார்க்கெட் பக்கத்துல தான்.', 'The market is nearby.'], ['இங்க ஃபோட்டோ எடுக்காதீங்க.', 'Please don\'t take photos here.']),
  S('faith', ['அம்மாவுக்கு கடவுள் நம்பிக்கை இருக்கு.', 'Mum believes in God.'], ['நாளைக்கு கிறிஸ்துமஸ்.', 'Tomorrow is Christmas.'], ['இந்த கோயில் ரொம்ப அழகா இருக்கு.', 'This temple is very beautiful.'], ['நாங்க சர்ச்சுக்கு போறோம்.', 'We\'re going to church.']),
  S('reactions', ['நிஜமாவா? சூப்பர்!', 'Really? Super!'], ['அப்படி இல்ல.', 'It\'s not like that.'], ['ஐயோ, என்ன ஆச்சு?', 'Oh no, what happened?'], ['நாளைக்கு இருக்கலாம்.', 'Maybe tomorrow.']),
  S('home', ['கிச்சன் எங்க இருக்கு?', 'Where is the kitchen?'], ['சாப்பாடு ரொம்ப நல்லா இருக்கு.', 'The food is very good.'], ['என் வீடு சின்னது.', 'My house is small.'], ['காபி ரெடி!', 'The coffee is ready!']),
  S('problems', ['என் பை காணும்.', 'My bag is missing.'], ['போலீஸ கூப்பிடுங்க!', 'Call the police!'], ['ஃபோன் வேலை செய்யல.', 'The phone isn\'t working.'], ['இங்க கரண்ட் இல்ல.', 'There\'s no power here.']),
  S('opinions', ['எனக்கு அது பிடிக்கல.', 'I didn\'t like that.'], ['தமிழ் கஷ்டம் இல்ல.', 'Tamil isn\'t difficult.'], ['நீங்க சொல்றது தப்பு.', 'What you say is wrong.'], ['இது ரொம்ப முக்கியம்.', 'This is very important.']),
  S('work', ['எட்டு மணிக்கு வேலை ஆரம்பிக்கும்.', 'Work starts at eight.'], ['இன்னிக்கு வேலை இல்ல.', 'There\'s no work today.'], ['ரெண்டு மணிக்கு மீட்டிங் இருக்கு.', 'There\'s a meeting at two.'], ['என் பாஸ் ரொம்ப நல்லவரு.', 'My boss is very nice.']),
  S('describing', ['இந்த ரூம் ரொம்ப பெரிசு.', 'This room is very big.'], ['என் வண்டி பழசு.', 'My car is old.'], ['தண்ணி ஜில்லுன்னு இருக்கு.', 'The water is cold.'], ['வீடு சுத்தமா இருக்கு.', 'The house is clean.']),
  S('past', ['நேத்து நான் மார்க்கெட்டுக்கு போனேன்.', 'Yesterday I went to the market.'], ['நாங்க மீன் சாப்பிட்டோம்.', 'We ate fish.'], ['நீங்க எங்க இருந்தீங்க?', 'Where were you?'], ['நான் ஒரு புக் படிச்சேன்.', 'I read a book.']),
  S('future', ['நாளைக்கு ஃபோன் பண்றேன்.', 'I\'ll call tomorrow.'], ['சனிக்கிழம நாங்க போவோம்.', 'We\'ll go on Saturday.'], ['நீங்க வர மாட்டீங்களா?', 'Won\'t you come?'], ['அடுத்த வருஷம் சென்னைல இருப்பேன்.', 'Next year I\'ll be in Chennai.']),
  S('doing-now', ['அம்மா என்ன பண்றாங்க?', 'What is mum doing?'], ['நான் பாட்டு கேட்டுட்டு இருக்கேன்.', 'I\'m listening to songs.'], ['குழந்தைங்க விளையாடறாங்க.', 'The children are playing.'], ['அவன் தூங்கிட்டு இருக்கான்.', 'He\'s sleeping.']),
  S('comparing', ['இது அத விட விலை கம்மி.', 'This is cheaper than that.'], ['சென்னை தான் பெரிசு.', 'Chennai is the big one.'], ['அண்ணா என்ன விட உயரம்.', 'My elder brother is taller than me.'], ['ரெண்டும் ஒரே மாதிரி.', 'The two are the same.']),
  S('connectors', ['டயர்டா இருக்கு, ஆனா சந்தோஷமா இருக்கேன்.', 'I\'m tired, but I\'m happy.'], ['மழ பெய்யுது, அதனால வீட்ல இருக்கேன்.', 'It\'s raining, so I\'m at home.'], ['டைம் இருந்தா படம் பாக்கலாம்.', 'If there\'s time, let\'s see a film.'], ['அவங்களும் வராங்க.', 'They\'re coming too.']),
  S('story', ['ஒரு நாள் ஒரு பையன் கடைக்கு போனான்.', 'One day a boy went to the shop.'], ['திடீர்னு கரண்ட் போயிடுச்சு.', 'Suddenly the power went.'], ['கடைசியா எல்லாம் நல்லா இருந்துச்சு.', 'In the end everything was fine.'], ['அப்புறம் அவன் வீட்டுக்கு வந்தான்.', 'Then he came home.']),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
