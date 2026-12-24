# Wesley College Robotics: Prep to Year 6

Interactive scope and sequence for Junior School teachers, for the new robots arriving in 2027.

Live page: https://wesdlpteam.github.io/robotics-scope-and-sequence/

- `index.html` is the whole guide in one file (photos and font inside). It also works offline: download it and double-click.
- To change wording, edit `build/content.js`, then run `python build/build.py` to rebuild `index.html`.
- To change a lesson plan, edit `build/lessons.js`. Each lesson lists what to have ready, the timed parts (they must add up to 45 minutes) and the line shown on the board. Rebuild the same way.
- `build/lesson.js` makes the lesson pages, the board and the "taught" ticks. `build/trip.js` makes "One trip, seven ways to say it" on the home page.
- `videos/` holds the five short skill films shown on the Skills map. Their captions and written words are in `build/films.js`, their cover pictures in `build/img/film-*.webp`. If you share `index.html` on its own, the films play from the live page.
- `build/sims.js` holds the eight "Try it" robots, `build/app.js` the pages, `build/styles.css` the look.

Robot photos belong to MatataStudio, Sphero, Ozobot, LEGO Education and Robolink. Curriculum wording is quoted from ACARA and the VCAA.
