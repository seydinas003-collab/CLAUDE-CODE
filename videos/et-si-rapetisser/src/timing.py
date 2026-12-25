"""Mots minutés (relevés Fish Audio) -> timing.js. Une phrase par ligne : repère: mot@début[#repère] ... =fin"""
import json,pathlib
S={'fr':"""hook: Et@0 si@.16 tu@.32 rapetissais@.48#h1 de@1.04 moitié@1.12#h2 chaque@1.6 jour_?@1.84#h3 =2.5
d1: Jour@2.72 1@3.04 =3.45
kid: Tu@3.68 fais@3.76 la@3.84 taille@4 d'un@4.16 petit@4.32 enfant@4.72 =5.25
cute: Plutôt@5.36 mignon_!@5.76 =6.25
d4: Jour@6.64 4@6.88 =7.45
phone: Tu@7.6 es@7.72 plus@7.76 petit@8 que@8.32 ton@8.4 téléphone@8.56 =9.3
cat: Et@9.52 ton@9.6 chat...@9.76 =10.45
hungry: a@10.56 faim@10.72 =11.15
d7: Jour@11.6 7@11.84 =12.35
fight: Tu@12.56 te@12.64 bats@12.8 avec@13.04 une@13.2 fourmi@13.28 pour@13.76 une@13.92 miette@14 =14.65
lose: Tu@15.36 perds_!@15.44 =16.1
d10: Jour@16.48 10@16.72 =17.25
drop: Une@17.44 seule@17.6 goutte@17.92 d'eau@18.24 devient@18.4 un@18.72 piège@18.8#trap mortel_!@19.2 =20
d14: Jour@20.32 14@20.64 =21.25
hair: Tu@21.44 es@21.6 aussi@21.68 grand@22 qu'un@22.24 cheveu@22.4 est@22.96 épais@23.12 =23.6
monster: Et@23.9 ce@23.98 monstre_?@24.14 =24.75
mite: C'est@24.86 un@25.18 acarien@25.34 =25.9
bed: Il@26.14 vit@26.3 dans@26.54 ton@26.62 lit_!@26.86 =27.3
d21: Jour@27.58 21@27.9 =28.6
bact: Les@28.78 bactéries@28.94 te@29.5 regardent@29.58#look droit@29.98 dans@30.38 les@30.54 yeux@30.78 =31.1
d24: Jour@31.42 24@31.66 =32.45
virus: Tu@32.62 pourrais@32.7 serrer@32.94#shake la@33.34 main@33.42 d'un@33.58 virus@33.74 =34.4
dont: Évite_!@34.7 =35.35
d34: Jour@35.66 34@35.9 =36.65
atom: Tu@36.86 fais@36.94 la@37.1 taille@37.18 d'un@37.5 seul@37.66 atome@37.98 =38.6
nobody: Personne@39.34 ne@39.82 te@39.9 retrouvera@40.06 jamais@40.54 =41.1
cta: Alors@41.34 abonne-toi@41.58#sub tant@42.06 que@42.3 tu@42.38 peux@42.54 encore@42.62 atteindre@42.94 le@43.26 bouton@43.34 =43.8
deep: Parce@44.06 qu'au@44.22 fond@44.38 de@44.6 cet@44.62 atome,@44.86 =45.3
loop: quelqu'un@45.42 se@45.74 demande...@45.9 =46.5""",
'en':"""hook: What@0 if@.24 you@.4 shrank@.48 by@.88 half@.96#h1 every@1.52 single@1.92#h2 day?@2.24#h3 =2.9
d1: Day@3.36 1@3.52 =4.1
kid: You're@4.32 the@4.4 size@4.48 of@4.8 a@4.86 toddler@4.88 =5.6
cute: Kind@5.84 of@6 cute!@6.08 =6.7
d4: Day@7.12 4@7.28 =7.9
phone: You're@8.08 smaller@8.16 than@8.64 your@8.8 own@8.96 phone@9.12 =9.75
cat: And@10 your@10.08 cat...@10.16 =10.85
hungry: looks@11.04 hungry@11.28 =12
d7: Day@12.48 7@12.64 =13.2
fight: You@13.36 fight@13.44 an@13.76 ant@13.92 for@14.16 one@14.32 crumb@14.72 =15.4
lose: You@16 lose!@16.16 =16.9
d10: Day@17.28 10@17.44 =17.95
drop: A@18.08 single@18.16 drop@18.56 of@18.88 water@19.04 is@19.36 now@19.52 a@19.68 death@19.92#trap trap!@20.16 =20.8
d14: Day@21.12 14@21.2 =22
hair: You're@22.16 as@22.32 tall@22.4 as@22.8 a@22.88 hair@22.96 is@23.28 thick@23.44 =24.05
monster: And@24.25 this@24.41 monster?@24.57 =25.3
mite: It's@25.45 a@25.61 dust@25.77 mite@26.09 =26.55
bed: It@26.65 lives@26.73 in@27.05 your@27.13 bed!@27.21 =27.9
d21: Day@28.25 21@28.41 =29.3
bact: Bacteria@29.53 look@30.09#look you@30.33 straight@30.41 in@30.89 the@30.97 eye@31.13 =31.65
d24: Day@31.85 24@32.01 =32.95
virus: You@33.05 could@33.13 shake@33.29#shake hands@33.61 with@33.93 a@34.01 virus@34.09 =34.9
dont: Please@35.05 don't!@35.37 =35.95
d34: Day@36.25 34@36.41 =37.35
atom: You@37.53 are@37.69 the@37.77 size@37.85 of@38.25 one@38.33 single@38.73 atom@39.21 =39.9
nobody: Nobody@40.57 will@40.97 ever@41.21 find@41.45 you@41.77 =42.15
cta: So@42.25 subscribe@42.41#sub while@42.97 you@43.05 can@43.13 still@43.29 reach@43.53 the@43.85 button@43.93 =44.5
deep: Because@44.65 deep@44.89 inside@45.13 that@45.61 atom,@45.77 =46.2
loop: someone@46.25 is@46.65 asking...@46.73 =47.4""",
'de':"""hook: Was@0 wäre,@.4 wenn@.64 du@.8 jeden@.88 Tag@1.28 um@1.52 die@1.6 Hälfte@1.76#h1 schrumpfst?@2.16#h2 =2.9
d1: Tag@3.2 1@3.52 =3.95
kid: Du@4.08 bist@4.16 so@4.32 groß@4.48 wie@4.8 ein@4.88 Kleinkind@4.96 =5.8
cute: Irgendwie@5.92 süß!@6.24 =6.85
d4: Tag@7.2 4@7.44 =7.95
phone: Du@8.08 bist@8.16 kleiner@8.4 als@8.88 dein@9.04 Handy@9.12 =9.7
cat: Und@9.84 deine@10 Katze...@10.16 =10.8
hungry: hat@10.88 Hunger@11.12 =11.6
d7: Tag@12 7@12.24 =12.75
fight: Du@12.88 kämpfst@12.96 mit@13.44 einer@13.52 Ameise@13.76 um@14.32 einen@14.4 Krümel@14.64 =15.35
lose: Du@16 verlierst!@16.08 =16.9
d10: Tag@17.28 10@17.52 =18.05
drop: Ein@18.16 einziger@18.4 Wassertropfen@18.96 ist@19.52 jetzt@19.76 eine@20.08 Todesfalle!@20.24#trap =21.2
d14: Tag@21.6 14@21.84 =22.5
hair: Du@22.64 bist@22.72 so@22.96 groß,@23.04 wie@23.52 ein@23.68 Haar@23.76 dick@24.16 ist@24.4 =24.9
monster: Und@25.09 dieses@25.33 Monster?@25.65 =26.3
mite: Eine@26.45 Hausstaubmilbe@26.69 =27.75
bed: Sie@27.89 wohnt@28.13 in@28.29 deinem@28.45 Bett!@28.69 =29.2
d21: Tag@29.57 21@29.89 =30.9
bact: Bakterien@31.01 schauen@31.73#look dir@32.05 direkt@32.13 in@32.61 die@32.77 Augen@32.93 =33.5
d24: Tag@33.81 24@34.05 =35
virus: Du@35.17 könntest@35.33 einem@35.65 Virus@35.97 die@36.29 Hand@36.45#shake geben@36.69 =37.2
dont: Lass@37.33 es@37.57 lieber!@37.73 =38.2
d34: Tag@38.53 34@38.77 =39.75
atom: Du@39.89 bist@39.97 so@40.21 groß@40.29 wie@40.77 ein@40.85 einziges@41.01 Atom@41.49 =42.2
nobody: Niemand@42.77 wird@43.25 dich@43.41 je@43.49 finden@43.73 =44.35
cta: Also@44.53 abonniere,@44.77#sub solange@45.25 du@45.57 den@45.73 Knopf@45.89 noch@46.13 erreichst@46.29 =46.95
deep: Denn@47.09 tief@47.33 in@47.65 diesem@47.73 Atom@47.97 =48.35
loop: fragt@48.37 sich@48.69 jemand...@48.85 =49.35"""}
DUR={'fr':46.5,'en':47.4,'de':49.35};out={}
for lang,txt in S.items():
    b={};caps=[]
    for l in txt.splitlines():
        k,r=l.split(': ',1);*w,e=r.split(' ');cur=[];q=[]
        for x in w:
            m,_,z=x.rpartition('@');z,_,key=z.partition('#');q.append((m.replace('_',' '),float(z)))
            if key:b[key]=float(z)
        b[k]=q[0][1];st=[a for _,a in q]+[float(e[1:])];assert st==sorted(st),(lang,k)
        for i,(x,_) in enumerate(q):
            if cur and (len(' '.join(c[0] for c in cur)+' '+x)>15 or len(cur)>=3):caps.append(cur);cur=[]
            cur.append([x,st[i],st[i+1]])
        caps.append(cur)
    b.setdefault('h3',2.45);out[lang]={'b':b,'caps':caps,'dur':DUR[lang]}
(pathlib.Path(__file__).parent/'timing.js').write_text('const TIMING='+json.dumps(out,ensure_ascii=False)+';')
