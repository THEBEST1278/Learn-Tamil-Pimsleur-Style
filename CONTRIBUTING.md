# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Spoken Tamil:** the everyday Tamil of Tamil Nadu, with the English words people really use (*டீ*, *பஸ்*,
  *ரூம்*), not the formal Tamil of books. With people you don't know, the polite *நீங்க*; with friends, *நீ*. Say in
  the meaning which one a phrase is: `(politely)` or `(to a friend)`.
- **Spelling:** as people say it and as they write to friends: *இருக்கு*, *வேணும்*, *மூணு*. Write *f* as ஃப. Write
  numbers as words.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A word said otherwise than
  the rules give goes in its `SAID` table (`'பஸ்': 'bas'`).
- **Names:** the only words that change with the learner's voice: `{குமார்|பிரியா}`.
- **Notes:** a note can have Tamil in it, in [square brackets]; the Tamil voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
