"""Build a tiny original 5x7 display font; no external typeface assets."""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
import base64
from pathlib import Path
rows = {
'A':'01110 11011 10001 11111 10001 10001 10001','B':'11110 10001 10001 11110 10001 10001 11110','C':'01111 11000 10000 10000 10000 11000 01111','D':'11110 10011 10001 10001 10001 10011 11110','E':'11111 10000 10000 11110 10000 10000 11111','F':'11111 10000 10000 11110 10000 10000 10000','G':'01111 11000 10000 10111 10001 11001 01111','H':'10001 10001 10001 11111 10001 10001 10001','I':'11111 00100 00100 00100 00100 00100 11111','J':'00111 00010 00010 00010 00010 10010 01100','K':'10001 10010 10100 11000 10100 10010 10001','L':'10000 10000 10000 10000 10000 10000 11111','M':'10001 11011 10101 10101 10001 10001 10001','N':'10001 11001 11001 10101 10011 10011 10001','O':'01110 11011 10001 10001 10001 11011 01110','P':'11110 10001 10001 11110 10000 10000 10000','Q':'01110 11011 10001 10001 10101 11011 01111','R':'11110 10001 10001 11110 10100 10010 10001','S':'01111 11000 10000 01110 00001 00011 11110','T':'11111 00100 00100 00100 00100 00100 00100','U':'10001 10001 10001 10001 10001 11011 01110','V':'10001 10001 10001 10001 01010 01010 00100','W':'10001 10001 10001 10101 10101 11011 10001','X':'10001 10001 01010 00100 01010 10001 10001','Y':'10001 10001 01010 00100 00100 00100 00100','Z':'11111 00001 00010 00100 01000 10000 11111',
'0':'01110 10001 10011 10101 11001 10001 01110','1':'00100 01100 00100 00100 00100 00100 01110','2':'01110 10001 00001 00010 00100 01000 11111','3':'11110 00001 00001 01110 00001 00001 11110','4':'00010 00110 01010 10010 11111 00010 00010','5':'11111 10000 10000 11110 00001 00001 11110','6':'01110 10000 10000 11110 10001 10001 01110','7':'11111 00001 00010 00100 01000 01000 01000','8':'01110 10001 10001 01110 10001 10001 01110','9':'01110 10001 10001 01111 00001 00001 01110',
'.':'0 0 0 0 0 1 1',':':'0 1 1 0 1 1 0','/':'00001 00001 00010 00100 01000 10000 10000','-':'000 000 000 111 000 000 000','+':'000 010 010 111 010 010 000','!':'1 1 1 1 1 0 1','?':'01110 10001 00001 00110 00100 00000 00100'}
fb=FontBuilder(800,isTTF=True)
order=['.notdef','space']+[f'uni{ord(c):04X}' for c in rows]
glyphs={};metrics={};cm={32:'space'}
for c,pat in rows.items():
 name=f'uni{ord(c):04X}';cm[ord(c)]=name
 if c.isalpha():cm[ord(c.lower())]=name
 p=TTGlyphPen(None); mat=pat.split()
 for y,row in enumerate(mat):
  for x,b in enumerate(row):
   if b=='1':
    X=x*100;Y=(6-y)*100
    p.moveTo((X,Y));p.lineTo((X,Y+100));p.lineTo((X+100,Y+100));p.lineTo((X+100,Y));p.closePath()
 glyphs[name]=p.glyph();metrics[name]=((len(mat[0])+1)*100,0)
for n in ['.notdef','space']:glyphs[n]=TTGlyphPen(None).glyph();metrics[n]=(400,0)
fb.setupGlyphOrder(order);fb.setupCharacterMap(cm);fb.setupGlyf(glyphs);fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=800,descent=-100);fb.setupNameTable({'familyName':'Moonroom Pixel','styleName':'Regular','uniqueFontIdentifier':'MoonroomPixel.1','fullName':'Moonroom Pixel','psName':'Moonroom-Pixel'});fb.setupOS2(sTypoAscender=800,sTypoDescender=-100,usWinAscent=800,usWinDescent=100);fb.setupPost();fb.setupMaxp()
out=Path(__file__).parent/'moonroom-pixel.ttf';fb.save(out)
css=Path(__file__).resolve().parent.parent/'src'/'styles.css'
s=css.read_text()
style="@font-face{font-family:MoonroomPixel;src:url(data:font/ttf;base64,"+base64.b64encode(out.read_bytes()).decode()+") format('truetype');font-display:swap}"
if s.startswith('@font-face{font-family:MoonroomPixel'):s=s.split('\n',1)[1]
css.write_text(style+'\n'+s)
