"""Gop trang hoc thanh mot file HTML duy nhat."""
import base64, glob, os, re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
OUT = SITE + 'HocTOEIC550.html'


def b64(path):
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode()


def text(path):
    with open(SITE + path, encoding='utf-8') as f:
        return f.read()


def font(m):
    return 'url(data:font/woff2;base64,' + b64(SITE + 'css/' + m[1]) + ')'


html = text('index.html')
css = re.sub(r'url\([\'"]?(font/[^)\'"]+)[\'"]?\)', font, text('css/style.css'))
assert 'url(font' not in css
link = '<link rel="stylesheet" href="css/style.css">'
assert link in html
html = html.replace(link, '<style>' + css + '</style>')

pairs = ['"%s":"%s"' % (os.path.basename(p)[:-5], b64(p)) for p in sorted(glob.glob(SITE + 'img/*.webp'))]
IMGS = 'window.ONEFILE=true;window.IMGB={' + ','.join(pairs) + '};\n'

def js(path):
    s = text(path)
    assert '</script' not in s.lower(), path
    return s


boot = '<script src="js/boot.js"></script>'
assert boot in html
FILES = ('data/test1.js', 'data/test2.js', 'data/test3.js', 'js/core.js', 'js/study.js', 'js/exam.js', 'js/pages.js')
html = html.replace(boot, '\n'.join('<script src="%s"></script>' % f for f in FILES))
for p in re.findall(r'<script src="([^"]+)"></script>', html):
    body = (IMGS if p == 'js/core.js' else '') + js(p)
    html = html.replace('<script src="%s"></script>' % p, '<script>\n' + body + '\n</script>')

audio = ''.join('<script type="text/plain" id="aud%d">%s</script>\n' % (t, b64(SITE + 'audio/test%d.mp3' % t)) for t in (1, 2, 3))
i = html.rindex('</body>')
html = html[:i] + audio + html[i:]
with open(OUT, 'w', encoding='utf-8') as f:
    f.write(html)
print(round(os.path.getsize(OUT) / 1e6, 1), 'MB')
