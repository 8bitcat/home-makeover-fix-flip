# Lägger scenerna i ett ark att granska: python tools/ark-bilder.py ut.png bredd kolumner fil...
import sys
from PIL import Image
ut,b,k,*f=sys.argv[1:];b=int(b);k=int(k)
im=[Image.open(x).convert('RGB') for x in f];im=[i.resize((b,i.height*b//i.width),Image.LANCZOS) for i in im];h=max(i.height for i in im)
A=Image.new('RGB',(b*k,h*-(-len(im)//k)),'#222')
for n,i in enumerate(im):A.paste(i,(n%k*b,n//k*h))
A.save(ut)
