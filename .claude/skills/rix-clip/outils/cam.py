# trajectoire camera par plan : translation, zoom, rotation, image par image
import cv2,numpy as np,sys,json
i=sys.argv[1];c=cv2.VideoCapture(f'ref/v{i}.mp4');p=None;R=[];n=0
while True:
    ok,f=c.read()
    if not ok:break
    g=cv2.cvtColor(cv2.resize(f,(270,480),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
    if p is not None:
        d=float(cv2.absdiff(g,p).mean());m=np.full(p.shape,255,np.uint8);m[320:360,40:230]=0
        pts=cv2.goodFeaturesToTrack(p,260,.008,7,mask=m);M=None;r=0
        if pts is not None:
            q,s,_=cv2.calcOpticalFlowPyrLK(p,g,pts,None);a=pts[s==1];b=q[s==1]
            if len(a)>12:
                M,inl=cv2.estimateAffinePartial2D(a.reshape(-1,1,2),b.reshape(-1,1,2),ransacReprojThreshold=1.5);r=float(inl.mean()) if M is not None else 0
        if M is None:R.append([n,d,r,0,0,0,0])
        else:
            t=M@np.array([135,240,1])-np.array([135,240]);R.append([n,d,r,t[0]*4,t[1]*4,(np.hypot(M[0,0],M[1,0])-1)*3000,np.degrees(np.arctan2(M[1,0],M[0,0]))*30])
    p=g;n+=1
R=np.array(R);cuts=[0]
for x in R:
    if x[1]>18 and x[2]<.35 and x[0]-cuts[-1]>6:cuts.append(int(x[0]))
cuts.append(n);out=[]
for a,b in zip(cuts,cuts[1:]):
    s=R[(R[:,0]>a)&(R[:,0]<b)]
    if len(s)<8:continue
    v=np.hypot(s[:,3],s[:,4]);k=len(s)//4 or 1
    Z=float(np.exp(np.sum(np.log1p(s[:,5]/3000))))
    out.append(dict(t0=round(a/30,2),dur=round((b-a)/30,2),pan=round(float(s[:,3].sum())),tilt=round(float(s[:,4].sum())),zoom=round(Z,2),roll=round(float(s[:,6].sum()/30),1),v0=round(float(v[:k].mean()),1),vm=round(float(v[k:-k].mean()),1),v1=round(float(v[-k:].mean()),1),vmax=round(float(v.max()),1),z0=round(float(s[:k,5].mean()),1),zm=round(float(s[k:-k,5].mean()),1),z1=round(float(s[-k:,5].mean()),1)))
json.dump(out,open(f'cam{i}.json','w'))
print('v',i,len(out))
for o in out:print(' '.join(f'{k}={v}' for k,v in o.items()))
