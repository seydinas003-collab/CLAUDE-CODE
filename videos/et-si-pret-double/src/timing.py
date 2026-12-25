"""Mots minutés (relevés Fish Audio) -> timing.js. Une phrase par ligne : repère[/personnage]: mot@début[#repère] ... =fin"""
import json,pathlib
S={'fr':"""hook: Et@0 si@.16 tu@.4 remboursais@.48 chaque@.96 prêt@1.28#l1 avec@1.6 un@1.84 prêt@1.92 deux@2.16#l2 fois@2.48 plus@2.72 gros_?@2.88 =3.3
d1: Jour@3.52 1@3.84 =4.2
owe: Tu@4.32 dois@4.4 1000_€@4.56 =5.2
borrow: Alors@5.28 tu@5.52 en@5.6 empruntes@5.76 2000@6.24#b2 =6.8
say1/1: C'est@6.88 logique_!@7.2 =7.9
d5: Jour@8 5@8.32 =8.8
sum5: 32_000@8.88 euros@9.52 =9.9
letters: Ta@10 femme@10.16 trouve@10.4 les@10.72 lettres@10.8 =11.2
say2/2: C'est@11.28 quoi,@11.52 ÇA_?!@11.75 =12.4
d10: Jour@12.56 10@12.8 =13.3
sum10: Un@13.44 million@13.6 =14.1
coffee: Le@14.24 banquier@14.32 t'apporte@14.64 le@14.96 café@15.04 =15.6
say3/1: Un@15.76 sucre,@15.92 monsieur_?@16.24 =16.8
d20: Jour@16.96 20@17.2 =17.55
sum20: Un@17.68 milliard_!@17.92 =18.7
fall: Si@18.8 tu@18.96 tombes,@19.12 la@19.52 banque@19.68 tombe@20.08 avec@20.32 toi@20.48 =20.95
say4/1: Monsieur_!@21.12 Mettez@21.68 un@21.92 casque_!@22.08 =22.65
d30: Jour@22.8 30@23.04 =23.5
sum30: Mille@23.6 milliards@24.08 =24.7
judge: Le@24.8 juge@24.96 veut@25.28 t'envoyer@25.36 en@25.76 prison@25.84 =26.4
say5/1: Non,@26.56 pas@27.12 lui_!@27.36 Il@27.6 nous@27.9 doit@28.16 tout_!@28.36 =28.95
d37: Jour@29.1 37@29.42 =30.3
world: Tu@30.46 dois@30.62 plus@30.78 que@31.02 ce@31.18 que@31.26 toute@31.34 la@31.74 planète@31.82 gagne@32.22 en@32.46 un@32.7 an@32.86 =33.15
empty: La@33.34 banque@33.5 n'a@33.82 plus@33.98 rien@34.22 =34.7
except: À@34.86 part@34.94 toi@35.1 =35.6
boss: Alors@35.74 maintenant,@35.98 le@36.46 patron,@36.62 c'est@37.1 toi@37.42 =37.95
cta: Abonne-toi,@38.14#sub ça,@38.78 c'est@39.1 gratuit@39.34 =40
client: Parce@40.14 qu'un@40.3 client@40.38 vient@40.7 d'entrer@40.86 =41.35
reveal: C'est@41.42 le@41.58 banquier_!@41.66 =42.3
loop: Et@42.4 il@42.46 se@42.62 demande...@42.7 =43.2""",
'en':"""hook: What@0 if@.24 you@.4 paid@.48 back@.8 every@1.12 loan@1.44#l1 with@1.84 a@1.92 loan@2 twice@2.32#l2 as@2.8 big?@2.88 =3.5
d1: Day@3.84 1@4.08 =4.5
owe: You@4.64 owe@4.88 $1000@5.04 =6.15
borrow: So@6.24 you@6.4 borrow@6.56 $2000@6.8#b2 =7.75
say1/1: Makes@8 sense@8.24 to@8.48 me!@8.56 =9.1
d5: Day@9.36 5@9.52 =10.2
sum5: 32,000@10.4 dollars@11.6 =12.2
letters: Your@12.32 wife@12.48 finds@12.8 the@13.12 letters@13.2 =13.8
say2/2: What@13.92 is@14.32 THIS?!@14.96 =15.5
d10: Day@15.68 10@15.84 =16.45
sum10: One@16.56 million@17.12 =17.75
coffee: The@17.92 banker@18 brings@18.4 you@18.64 coffee@18.72 =19.35
say3/1: Sugar,@19.52 sir?@19.92 =20.45
d20: Day@20.64 20@20.8 =21.5
sum20: One@21.6 billion!@22.16 =22.8
fall: If@22.96 you@23.12 fall,@23.28 the@23.92 bank@24 falls@24.32 with@24.64 you@24.96 =25.35
say4/1: Sir!@25.44 Put@26 on@26.16 a@26.24 helmet!@26.32 =26.9
d30: Day@27.01 30@27.25 =27.95
sum30: One@28.05 trillion@28.37 =29.2
judge: The@29.41 judge@29.49 wants@29.89 to@30.13 send@30.21 you@30.45 to@30.53 prison@30.61 =31.3
say5/1: No,@31.73 not@31.97 him!@32.45 He@33.09 owes@33.25 us@33.49 everything!@33.89 =34.6
d37: Day@34.77 37@34.93 =35.95
world: You@36.21 owe@36.45 more@36.53 than@36.85 the@37.01 whole@37.09 planet@37.41 makes@37.81 in@38.13 a@38.2 year@38.21 =38.95
empty: The@39.09 bank@39.17 has@39.57 nothing@39.73 left@40.21 =40.8
except: Except@40.93 you@41.25 =41.8
boss: So@42.05 now,@42.21 you're@42.85 the@43.17 boss@43.25 =43.9
cta: Subscribe,@44.05#sub at@44.85 least@45.01 that's@45.17 free@45.41 =45.9
client: Because@46.05 a@46.28 customer@46.29 just@46.77 walked@47.01 in@47.25 =47.65
reveal: It's@47.81 the@47.97 banker!@48.05 =48.7
loop: And@48.85 he's@48.93 asking...@49.17 =49.8""",
'de':"""hook: Was@0 wäre,@.32 wenn@.64 du@.8 jeden@.88 Kredit@1.2#l1 mit@1.6 einem@1.76 doppelt@2#l2 so@2.24 großen@2.4 Kredit@2.72 zurückzahlst?@3.04 =3.9
d1: Tag@4.24 1@4.48 =4.95
owe: Du@5.04 schuldest@5.12 1000_€@5.52 =6.4
borrow: Also@6.56 leihst@6.8 du@7.04 dir@7.12 2000@7.28#b2 =8.15
say1/1: Klingt@8.32 logisch!@8.64 =9.2
d5: Tag@9.6 5@9.84 =10.3
sum5: 32.000@10.4 Euro@11.52 =12
letters: Deine@12.16 Frau@12.32 findet@12.56 die@12.88 Briefe@12.96 =13.5
say2/2: Was@13.76 ist@13.92 DAS@14.16 denn?!@14.48 =15.05
d10: Tag@15.2 10@15.52 =16
sum10: Eine@16.16 Million@16.4 =17.1
coffee: Der@17.2 Banker@17.28 bringt@17.6 dir@17.84 Kaffee@17.92 =18.45
say3/1: Zucker,@18.72 mein@18.96 Herr?@19.12 =19.5
d20: Tag@19.67 20@19.91 =20.55
sum20: Eine@20.63 Milliarde!@20.95 =21.7
fall: Wenn@21.83 du@21.99 fällst,@22.15 fällt@22.63 die@22.87 Bank@22.95 mit@23.19 dir@23.43 =23.8
say4/1: Setzen@23.99 Sie@24.31 einen@24.39 Helm@24.47 auf!@24.71 =25.3
d30: Tag@25.51 30@25.75 =26.35
sum30: Eine@26.47 Billion@26.71 =27.5
judge: Der@27.59 Richter@27.75 will@27.99 dich@28.15 ins@28.23 Gefängnis@28.39 stecken@28.79 =29.35
say5/1: Nein,@29.59 nicht@30.15 ihn!@30.47 Er@30.95 schuldet@31.03 uns@31.43 alles!@31.59 =32.3
d37: Tag@32.46 37@32.7 =33.75
world: Du@33.9 schuldest@33.98 mehr,@34.38 als@34.7 die@34.86 ganze@34.94 Welt@35.34 in@35.58 einem@35.74 Jahr@35.98 verdient@36.14 =36.75
empty: Die@36.94 Bank@37.02 hat@37.26 nichts@37.42 mehr@37.66 =38
except: Außer@38.14 dich@38.46 =38.9
boss: Also@39.02 bist@39.26 du@39.5 jetzt@39.58 der@39.82 Chef@39.9 =40.35
cta: Abonniere,@40.54#sub das@41.18 ist@41.34 wenigstens@41.5 gratis@41.82 =42.45
client: Denn@42.54 gerade@42.62 kommt@42.94 ein@43.18 Kunde@43.26 rein@43.58 =43.9
reveal: Es@43.98 ist@44.06 der@44.22 Banker!@44.38 =44.9
loop: Und@45.02 er@45.18 fragt@45.26 sich...@45.58 =46"""}
DUR={'fr':43.2,'en':49.8,'de':46.0};out={}
for lang,txt in S.items():
    b={};caps=[]
    for l in txt.splitlines():
        k,r=l.split(': ',1);k,_,who=k.partition('/');who=int(who or 0);*w,e=r.split(' ');cur=[];q=[]
        for x in w:
            m,_,z=x.rpartition('@');z,_,key=z.partition('#');q.append((m.replace('_',' '),float(z)))
            if key:b[key]=float(z)
        b[k]=q[0][1];st=[a for _,a in q]+[float(e[1:])];assert st==sorted(st),(lang,k)
        for i,(x,_) in enumerate(q):
            if cur and (len(' '.join(c[0] for c in cur)+' '+x)>15 or len(cur)>=3):caps.append(cur);cur=[]
            cur.append([x,st[i],st[i+1],who])
        caps.append(cur)
    out[lang]={'b':b,'caps':caps,'dur':DUR[lang]}
(pathlib.Path(__file__).parent/'timing.js').write_text('const TIMING='+json.dumps(out,ensure_ascii=False)+';')
