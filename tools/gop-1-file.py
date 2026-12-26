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
IMGS = 'const IMG={' + ','.join(pairs) + '};const IM=i=>"data:image/webp;base64,"+IMG[i];\n'

OLD_AU = "function auLoad(t){if(auT!==t){AU.src='audio/test'+t+'.mp3';auT=t}}"
NEW_AU = """const ABL={};
function auUrl(t){
 if(ABL[t])return ABL[t];
 const e=document.getElementById('aud'+t);
 if(!e){toast('File nghe đang mở, chờ vài giây rồi bấm lại.');return ''}
 const x=atob(e.textContent.trim()),u=new Uint8Array(x.length);
 for(let i=0;i<x.length;i++)u[i]=x.charCodeAt(i);
 return ABL[t]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))}
function auLoad(t){if(auT!==t){const u=auUrl(t);if(!u)return;AU.src=u;auT=t}}"""


def js(path):
    s = text(path)
    s = re.sub(r'src="img/\$\{([^}]+)\}\.webp"', r'src="${IM(\1)}"', s)
    s = s.replace('src="img/t${r.t}p1-${ns[0]}.webp"', 'src="${IM(`t${r.t}p1-${ns[0]}`)}"')
    if path == 'js/core.js':
        assert OLD_AU in s
        s = s.replace(OLD_AU, NEW_AU)
        s = s.replace('Kiểm tra thư mục audio.', 'Bấm nghe lại nhé.').replace(' trong thư mục audio.', '.')
    for bad in ('img/', 'audio/test'):
        for m in re.finditer(re.escape(bad), s):
            raise SystemExit(path + ' con: ' + s[max(0, m.start() - 80):m.end() + 60])
    assert '</script' not in s.lower(), path
    return s


for p in re.findall(r'<script src="([^"]+)"></script>', html):
    body = (IMGS if p == 'js/core.js' else '') + js(p)
    html = html.replace('<script src="%s"></script>' % p, '<script>\n' + body + '\n</script>')

audio = ''.join('<script type="text/plain" id="aud%d">%s</script>\n' % (t, b64(SITE + 'audio/test%d.mp3' % t)) for t in (1, 2, 3))
i = html.rindex('</body>')
html = html[:i] + audio + html[i:]
with open(OUT, 'w', encoding='utf-8') as f:
    f.write(html)
print(round(os.path.getsize(OUT) / 1e6, 1), 'MB')
