# Learn Tamil by Ear

*கேட்டு கேட்டு தமிழ் கத்துக்கோங்க*

A free, audio-first course in **spoken Tamil**, the everyday language of Tamil Nadu, learned **by listening and
speaking, with no reading required at the start**. Books and the news use a formal Tamil that nobody speaks at
home; this course teaches what people say, spelled the way they say it (*இருக்கு*, not *இருக்கிறது*). **Every
phrase comes with a pronunciation guide in English letters**: *வணக்கம்* is *vaNakkam*, *நன்றி* *nandri*. Long
vowels have a line (*ā*, *ī*), capitals are said with the tongue curled back (*T*, *D*, *N*, *L*), and *zh* is
the famous last sound of *தமிழ்*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Tamil.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Tamil script, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Long or short and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Tamil script by `app/lang.js`, so there is nothing to keep in
  step by hand. It knows the rules a beginner can't see: one letter is *k* at the start of a word and *g*
  between vowels (*காசு* *kāsu*, *அழகு* *azhagu*), *த* is *t* or *d*, *ப* is *p* or *b*. A table (`SAID`) holds
  words from English and Sanskrit that are said otherwise (*பஸ்* *bas*).
- **Long and short vowels** matter: *kal* is a stone, *kāl* a leg. **Letters › Long and short** shows which
  syllable is long, pairs one length apart, and the sounds that surprise a beginner; **Listen › Long or short**
  trains the ear for it.
- **Letters** ([app/letters.js](app/letters.js)): 36 cards in 6 groups: the vowels with their signs, the
  consonants, the curled-back ones, the dot and the letters for borrowed words. **Read** shows phrases you know
  by ear in Tamil letters.
- **Listen › Tricky sounds:** 12 pairs one sound apart: *l*, *L* or *zh* (*வலி* / *வழி*), *t n* or *T N*
  (*பத்து* / *பட்டு*), single or double (*எடு* / *எட்டு*), short or long (*விடு* / *வீடு*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Tamil → English) and *How do you say…?* (English → Tamil).
- **Polite and friendly.** With people you don't know, *நீங்க* and the ending *-ங்க*; with friends and children,
  *நீ*. Each meaning says which one a phrase is.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): *கிழமை*, a day of the week, in the days named for the sun,
  moon and planets; *-காரர்*, the one who has it or does it; numbers built from *பத்து*, ten.
- **Songs:** a short-and-long vowel chant, the nursery rhymes *நிலா நிலா ஓடி வா* and *கை வீசம்மா கை வீசு*,
  Bharati's *ஓடி விளையாடு பாப்பா* (1915), the first couplet of the Tirukkural, and Psalm 23:1–2 in the old Tamil Bible.

### The voices

Microsoft's Tamil neural voices, Valluvar (called Kumar here) and Pallavi (Priya), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 519 phrases, 36 conversations, 144 new sentences for
  listening, 6 songs, 36 letter cards, 12 sound pairs, 32 word stories and 8 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Tamil the engine needs: voices, pronunciation guide, vowel length
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          The Tamil script, for the Letters tab
app/tones.js            the long-and-short chart, pairs, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/hi.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'I want tea', 'எனக்கு டீ வேணும்.', 'Literally: to me, tea is wanted.'),
I('my-name', 'my name is {Kumar|Priya}', 'என் பேரு {குமார்|பிரியா}.'),   // the man's voice | the woman's voice
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
