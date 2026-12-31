# Aligne les mots du script sur les temps mesures -> build/mots.json (temps globaux)
import json,re,difflib,unicodedata,subprocess,os
os.makedirs('build',exist_ok=True)
R=json.load(open('../voix/minutage-mots.json'))
P=re.split(r'\n## \d\. ',open('../script-fr.md').read().split('## Pour la publication')[0])[1:]
def n(s):
    s=unicodedata.normalize('NFD',s.lower().replace('œ','oe'));return re.sub(r'[^a-z0-9]','',''.join(c for c in s if not unicodedata.combining(c)))
out=[];off=0;parts=[]
for i,(p,r) in enumerate(zip(P,R)):
    txt=' '.join(l[2:] for l in p.split('\n') if l.startswith('> '))
    if i==0: txt=txt.replace("tu tombes sur ça.","tu tombes sur ça : « Cherche personne pour ne rien faire. Dix mille euros par jour. »")
    W=[]
    for w in txt.split():
        if W and not n(w): W[-1]+=' '+w if w!='«' else ''; 
        if n(w): W.append(w)
        elif w=='«': W.append('«')
    M=[];
    for w in W:
        if M and M[-1]=='«': M[-1]='« '+w
        else: M.append(w)
    # fusion des morceaux de transcription (l + 'indice)
    T=[]
    for w,a,b in r:
        if T and not w.startswith(' '): T[-1][0]+=w;T[-1][2]=b
        else: T.append([w,a,b])
    s=difflib.SequenceMatcher(None,[n(x) for x in M],[n(x[0]) for x in T],autojunk=False)
    S=[None]*len(M)
    for o,a,b,u,v in s.get_opcodes():
        if o=='delete': continue
        if o=='insert': continue
        t0=T[u][1];t1=T[v-1][2];L=sum(len(M[k]) for k in range(a,b));c=0
        for k in range(a,b):
            if b-a==v-u: S[k]=[T[u+k-a][1],T[u+k-a][2]]
            else: S[k]=[t0+(t1-t0)*c/L,t0+(t1-t0)*(c+len(M[k]))/L]
            c+=len(M[k])
    for k in range(len(M)):
        if S[k] is None: q=S[k-1][1] if k else 0; S[k]=[q,q+.15]
    out.append([[M[k],round(off+S[k][0],2),round(off+S[k][1],2)] for k in range(len(M))])
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'../voix/partie-{i+1}.mp3']))
    parts.append([round(off,3),round(off+d,3)]); off+=d+(3 if i==6 else 1.2)
json.dump({'mots':out,'parties':parts},open('build/mots.json','w'),ensure_ascii=False)
print(parts); print(out[0])
