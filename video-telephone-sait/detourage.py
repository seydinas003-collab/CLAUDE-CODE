import numpy as np
from PIL import Image, ImageFilter
D='/home/user/CLAUDE-CODE/video-telephone-sait/panda/'
from scipy import ndimage as nd
for i,n in enumerate(['hausse','choc','loupe','pouces','non','abonne']):
    a=np.asarray(Image.open(f'panda{i}.png').convert('RGB')).astype('float32')/255; r,g,b=a[...,0],a[...,1],a[...,2]
    ex=g-np.maximum(r,b); al=1-np.clip((ex-.06)/.62,0,1); al=np.where(ex<.06,1,al)
    rgb=a.copy(); lim=np.maximum(r,b)+.02; rgb[...,1]=np.minimum(g,lim)
    # retire le noir/vert mélangé : on décompose la couleur par l'alpha
    A=np.maximum(al,.15)[...,None]; bg=np.array([0,1,0],'float32'); f=np.clip((a-(1-al[...,None])*bg)/A,0,1); f[...,1]=np.minimum(f[...,1],np.maximum(f[...,0],f[...,2])+.02)
    lab,k=nd.label(al>.3); 
    if k>1: sz=nd.sum(np.ones_like(al),lab,range(1,k+1)); al*=nd.binary_dilation(lab==1+int(np.argmax(sz)),iterations=3)
    P=np.zeros((1144,1124,4),'float32'); P[100:1124,50:1074,:3]=f; P[100:1124,50:1074,3]=al
    # autocollant : contour blanc de 12 px
    m=P[...,3]; d=nd.distance_transform_edt(m<.5); o=np.clip(13-d,0,1)
    out=np.zeros_like(P); out[...,3]=np.maximum(o,m); out[...,:3]=P[...,:3]*m[...,None]+(1-m[...,None])
    Image.fromarray((out*255).round().astype('uint8')).save(D+n+'.png')
