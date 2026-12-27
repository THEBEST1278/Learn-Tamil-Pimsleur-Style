// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Tamil, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["திறந்திருக்கு", null, "Open"],
    ["இன்னைக்கு மூடியிருக்கு", null, "Closed today"],
    ["வெளிய போற வழி", null, "Exit"],
    ["பாத்ரூம்", null, "Toilet"],
    ["மெடிக்கல் ஷாப்", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Priya introduces herself", kind: "An introduction", lines: [
    ["வணக்கம்! என் பேரு பிரியா.", null, "Hello! My name is Priya."],
    ["நான் சென்னைல இருக்கேன்.", null, "I live in Chennai."],
    ["எனக்கு முப்பது வயசு, நான் டீச்சர்.", null, "I'm thirty, and I'm a teacher."],
    ["எனக்கு கல்யாணம் ஆயிடுச்சு, ரெண்டு குழந்தைங்க இருக்காங்க.", null, "I'm married and I have two children."],
    ["எனக்கு மியூசிக் பிடிக்கும்.", null, "I like music."],
  ], questions: [
    ["How old is Priya?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["வணக்கம்! சாரி, லேட் ஆயிடுச்சு.", null, "Hi! Sorry, I'm late."],
    ["ரொம்ப மழ பெய்யுது.", null, "It's raining a lot."],
    ["நான் பஸ்ல இருக்கேன்.", null, "I'm on the bus."],
    ["பத்து நிமிஷத்துல கஃபேக்கு வரேன்.", null, "I'll be at the café in ten minutes."],
    ["எனக்கு ரொம்ப பசிக்குது! அப்புறம் பாப்போம்!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["மார்க்கெட்டுக்கு போ, ப்ளீஸ்.", null, "Please go to the market."],
    ["நமக்கு பிரெட், பால், முட்ட வேணும்.", null, "We need bread, milk and eggs."],
    ["ஒரு கிலோ தக்காளி வேணும்.", null, "And a kilo of tomatoes."],
    ["மீன் வாங்காத, ரொம்ப விலை.", null, "Don't buy fish: it's too expensive."],
    ["நன்றி! சாயந்திரம் பாப்போம்.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Madurai", kind: "A message", lines: [
    ["வணக்கம்! நான் இப்ப மதுரைல இருக்கேன்.", null, "Hi! I'm in Madurai now."],
    ["இங்க இது தான் முதல் தடவ, ரொம்ப அழகா இருக்கு.", null, "This is my first time here, and it's very beautiful."],
    ["நேத்து நான் மியூசியத்துக்கு போனேன்.", null, "Yesterday I went to the museum."],
    ["சாப்பாடு ரொம்ப நல்லா இருக்கு, விலை கம்மி.", null, "The food is very good, and it's cheap."],
    ["நாளைக்கு மழ வரும், அதனால நான் ஹோட்டல்ல இருப்பேன்.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["உன்ன மிஸ் பண்றேன்!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["வணக்கம் கண்ணா! இன்னைக்கு எப்படி இருக்க?", null, "Hello, my dear! How are you today?"],
    ["உனக்கு காய்ச்சல்னு அம்மா சொன்னாங்க.", null, "Your mum says you have a fever."],
    ["டீ குடி, நல்லா தூங்கு.", null, "Drink tea and sleep a lot."],
    ["நாளைக்கு வேலைக்கு போகாத.", null, "Don't go to work tomorrow."],
    ["உனக்காக ஜெபம் பண்றேன்.", null, "I'm praying for you."],
    ["சீக்கிரம் சரியாயிடும்! கடவுள் உன்ன ஆசீர்வதிக்கட்டும்!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ஒரு நாள் லட்சுமி மார்க்கெட்டுக்கு போனா.", null, "One day Lakshmi went to the market."],
    ["திடீர்னு அவ சொன்னா: \"என் பர்ஸ் எங்க?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["அவளுக்கு ரொம்ப கவலையா இருந்துச்சு.", null, "She was very worried."],
    ["ஒருத்தர் சொன்னாரு: \"இது உங்க பர்ஸா?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ஆமா! நன்றி!\" லட்சுமி சொன்னா.", null, "“Yes! Thank you!” said Lakshmi."],
    ["கடைசியா அவ சந்தோஷமா இருந்தா. \"கடவுளுக்கு நன்றி!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Lakshmi go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
