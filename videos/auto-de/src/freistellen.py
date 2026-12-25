import onnxruntime as o,numpy as np
from PIL import Image,ImageDraw,ImageFilter
im=Image.open('auto.png').convert('RGB');s=o.InferenceSession('biref.onnx',providers=['CPUExecutionProvider'])
x=np.asarray(im.resize((1024,1024),Image.LANCZOS),np.float32)/255;x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype('f4')
y=s.run(None,{s.get_inputs()[0].name:x})[-1].squeeze();y=1/(1+np.exp(-y)) if y.min()<-.01 or y.max()>1.01 else y
a=Image.fromarray((y*255).astype('u1')).resize(im.size,Image.LANCZOS);im.putalpha(a);im.save('cut.png')
bg=Image.new('RGB',im.size,(230,0,120));bg.paste(im,(0,0),im);w=bg.resize((960,540));p=Image.open('auto.png').convert('RGB').crop((1600,660,1880,860)).resize((756,540))
o2=Image.new('RGB',(1716,540));o2.paste(w,(0,0));o2.paste(p,(960,0));o2.save('chk.png')
