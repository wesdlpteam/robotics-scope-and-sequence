"""Joins the content, styles, scripts and photos into one file. Run: python build.py"""
import base64, json, pathlib, re
B = pathlib.Path(__file__).resolve().parent
OUT = B.parent.parent / 'Wesley_Robotics_Scope_and_Sequence_P-6_Interactive.html'
SCRIPTS = ('content.js', 'lessons.js', 'sims.js', 'trip.js', 'lesson.js', 'films.js', 'app.js')
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
T = lambda n: (B / n).read_text(encoding='utf8')
img = {p.stem: f"data:image/{'png' if p.suffix == '.png' else 'webp'};base64,{b64(p)}" for p in sorted((B / 'img').iterdir())}
units = json.loads(T('units.json'))
js = 'const IMG=%s;\nconst UNITS=%s;\n' % (json.dumps(img), json.dumps(units, ensure_ascii=False)) + '\n'.join(T(n) for n in SCRIPTS)
# sims.js, trip.js and lesson.js use ic() and $() from app.js, but only once a page opens, so this order is safe
body = T('shell.html').replace('{{FONT}}', b64(B / 'font/nunito-sans-latin.woff2')).replace('{{CSS}}', T('styles.css')).replace('{{JS}}', js.replace('</script', '<\\/script'))
full = '<!doctype html>\n<html lang="en-AU">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">\n' + body.replace('</style>', '</style>\n</head>\n<body>', 1) + '</body>\n</html>\n'
OUT.write_text(full, encoding='utf8')
(B.parent / 'index.html').write_text(full, encoding='utf8')  # the copy GitHub Pages serves
(B / 'page.html').write_text(body, encoding='utf8')  # same page without the wrapper, for sharing online
bad = re.findall(r'.{20}[\u2013\u2014\ufffd\u2018\u2019\u201c\u201d].{20}', ''.join(T(n) for n in (*SCRIPTS, 'shell.html')) + json.dumps(units, ensure_ascii=False))
print(OUT.name, round(OUT.stat().st_size / 1e6, 2), 'MB', '| dashes or broken letters:', bad)
