# Före/efter-sidan i tornet: python tools/tornsida.py
import os, html
from PIL import Image
U='tools/out/omritning/'; M='D:/GamesProjects/kontrolltorn/app/rapporter/home-makeover-fix-flip-omritning/'; os.makedirs(M+'b',exist_ok=True)
D=[('karta','Kartan',[('start','Första starten'),('karta','Staden mitt i spelet'),('karta-slut','Hela staden')]),
('skrap','Slitna rum',[('skrap-'+h,n) for h,n in [('sjobod','Sjöboden'),('torp','Torpet'),('radhus','Radhuset'),('vaning','Våningen'),('villa','Villan'),('herrgard','Herrgården'),('fyr','Fyren')]]+[('laga','Lagningen'),('mala','Målningen')]),
('klart','Färdiga rum',[('klart-'+h,n) for h,n in [('sjobod','Sjöboden'),('torp','Torpet'),('radhus','Radhuset'),('vaning','Våningen'),('villa','Villan'),('herrgard','Herrgården'),('fyr','Fyren')]]),
('menyer','Menyer och figurer',[('kopare','Köparen'),('huskort','Huset till salu'),('fynd','Dagens husfynd'),('hem','Mitt eget hus'),('bud','Budgivningen'),('niva','Ny nivå'),('verktyg','Verktygsboden'),('stilar','Stilarna'),('stil','En stil'),('album','Albumet'),('hylla','Hyllan'),('kopare-album','Köparna'),('uppdrag','I dag'),('kompisar','Kompisar'),('butik','Butiken'),('erbjudande','Startpaketet'),('meny','Menyn'),('tillbaka','Välkommen tillbaka')]),
('ark','Allt på nära håll',[('ark-'+k,n) for k,n in [('rum','Tapeter, golv och skador'),('karta','Hus, träd och saker'),('mob','Möblerna'),('folk','Figurerna'),('mini','Reparationerna'),('ikon','Ikoner och ramar')]]),
('butik','Appikon och App Store-bilder',[('ikon','Appikonen')]+[('store-%d'%i,'Bild %d'%i) for i in range(1,7)])]
def kalla(n,l):
    f=l=='fore'
    if n.startswith('ark-'): return 'tools/out/ark/'+n[4:]+('-fore' if f else '')+'.png'
    if n=='ikon': return 'tools/out/ikon-fore.png' if f else 'spel/assets/ui/appicon.png'
    if n.startswith('store-'): return ('tools/out/store-fore/sv/' if f else 'app/store/skarmbilder/sv/')+'iphone69-'+n[6:]+'.png'
    return U+n+'-'+l+'.png'
b='';antal=0
for i,r,l in D:
    b+=f'<section id="{i}"><h2>{r} <span>{len(l)} bilder</span></h2>'
    for n,t in l:
        antal+=1; b+=f'<h3>{html.escape(t)}</h3><div class="par{" bred" if i=="ark" else ""}">'
        for s,tx in (('fore','Före'),('efter','Efter')):
            im=Image.open(kalla(n,s)).convert('RGB'); m=1400 if i=='ark' else 780
            if im.width>m: im=im.resize((m,im.height*m//im.width),Image.LANCZOS)
            im.save(f'{M}b/{n}-{s}.jpg',quality=86); b+=f'<figure><img loading="lazy" src="b/{n}-{s}.jpg" width="{im.width}" height="{im.height}" alt="{tx}"><figcaption{" class=e" if s=="efter" else ""}>{tx}</figcaption></figure>'
        b+='</div>'
    b+='</section>'
css='body{margin:0;background:#3a2620;color:#fff8ec;font:16px/1.5 system-ui,sans-serif}header{background:#5a3828;padding:18px 20px;border-bottom:4px solid #f6d050}h1{margin:0 0 4px;font-size:22px}header p{margin:0;color:#ecd8b8;max-width:70ch}nav{position:sticky;top:0;background:#3a2620ee;padding:10px 12px;overflow-x:auto;white-space:nowrap;z-index:2}nav a{color:#f6d050;text-decoration:none;margin-right:16px;font-size:15px}main{max-width:1100px;margin:0 auto;padding:12px}h2{font-size:20px;border-bottom:2px solid #6c4634;padding-bottom:4px}h2 span{font-size:13px;color:#c4a888;font-weight:400}h3{margin:18px 0 6px;font-size:16px}.par{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#4a3026;padding:8px;border-radius:8px}figure{margin:0}img{width:100%;height:auto;border-radius:4px;display:block}figcaption{font-size:13px;color:#c4a888}.e{color:#a8d65a;font-weight:600}@media(max-width:700px){.bred{grid-template-columns:1fr}}'
open(M+'index.html','w',encoding='utf8').write(f'<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Home Makeover: Fix &amp; Flip – omritningen, före och efter</title><style>{css}</style></head><body><header><h1>Home Makeover: Fix &amp; Flip – omritningen</h1><p>{antal} bilder, före till vänster och efter till höger. Kartan, rummen, alla 43 möbler i sju stilar, figurerna, reparationerna, ikonerna, menyerna, appikonen och App Store-bilderna är omritade i Drömgården-stilen. Det går ut som version 1.0.</p></header><nav>'+''.join(f'<a href="#{i}">{r}</a>' for i,r,_ in D)+f'</nav><main>{b}</main></body></html>'); print(antal,'par')
