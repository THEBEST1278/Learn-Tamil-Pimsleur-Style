# Checking the Tamil: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Tamil Nadu actually say it this way?** The course teaches everyday spoken Tamil, spelled as
   it is said: *நீங்க* with strangers, *நீ* with friends, and the English words people really use. If people would
   say it differently, change it.
2. **The spelling.** Spoken Tamil has no official spelling. Is each word written the way most people would write
   it to a friend?
3. **The pronunciation guide** under each phrase (*நன்றி* → *nandri*). It is made by rules in
   [app/lang.js](../app/lang.js): if a word comes out wrong (usually a *b* that should be a *p*, or a *d* that
   should be a *t*), add it to the `SAID` table there.
4. **The English meaning** and the short notes the narrator reads.
5. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js) and **the sounds** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js): please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `nice-to-meet` | உங்கள பாத்ததுல சந்தோஷம்: natural when meeting someone? |
| `excuse-me` | கொஞ்சம் கேளுங்க to stop a stranger: or would people say ஹலோ, or எக்ஸ்கியூஸ் மி? |
| `less` | கொஞ்சம் கொறச்சிக்கோங்க: natural for bargaining? Or கொஞ்சம் கம்மி பண்ணுங்க? |
| `keep-change` | சில்லறைய வெச்சுக்கோங்க: natural to a shopkeeper or an auto driver? |
| `cold-water` | ஜில்லுன்னு தண்ணி, and ஜில்லு for cold food and drink: right? |
| `tired` | டயர்டா இருக்கு: or களைப்பா இருக்கு? |
| `sad` | கஷ்டமா இருக்கு for feeling sad: or வருத்தமா இருக்கு? |
| `love-you` | நான் உன்ன காதலிக்கிறேன்: what people say, or only in films? |
| `maybe-tomorrow` | நாளைக்கு வந்தாலும் வருவேன்: natural for "maybe I'll come tomorrow"? |
| `cant-be` | சான்ஸே இல்ல for both "impossible" and "wonderful": right? |
| `god`, `pray` | The faith unit: கடவுள், ஜெபம், பிரார்த்தனை, கர்த்தர். Is it fair to everyone, and is it what Tamil Christians say? |
| the family | The words for older and younger brothers and sisters, மாமா and அத்தை: right, and used as the notes say? |
| `long` (song) | குறில், நெடில்: a chant written for this course. Natural? |
| `nila`, `kai` (songs) | The nursery rhymes: the words as children sing them? There are several versions. |
| `papa` (song) | Bharati's words, as schools print them? |
| `psalm` | Psalm 23:1–2 in the old Tamil Bible was written from memory: please check it against a printed Bible. |
| the guide | *ā ī ū ē ō* for long vowels, capitals for the curled-back sounds, *zh* for ழ: is that how you would teach it? |
| the voices | Do Valluvar and Pallavi say the spoken spellings (*பாத்தேன்*, *வெச்சுக்கோங்க*) naturally? |
