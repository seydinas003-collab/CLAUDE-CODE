"""Baut Tonspur, Satzzeiten und Schnittliste "4" (60 s). python3 minute.py <rohton.wav 44,1k mono> <vo-ordner>"""
import sys,json,wave,pathlib,numpy as np
H=pathlib.Path(__file__).parent;W=pathlib.Path(sys.argv[2]);SR=44100
T=[(0,.8,"Drei Fehler."),(1.12,2.8,"Fast jeder Autofahrer macht sie."),(3.2,5.2,"Und einer kann dich alles kosten."),(5.76,7.68,""),(8,9.12,"Minus fünf Grad."),(9.36,11.2,"Du lässt den Motor im Stand warmlaufen."),(11.52,12.4,"Er wird kaum warm."),(12.72,13.92,"Und es ist verboten."),(14.4,15.6,"80\u00a0€ Strafe."),(16,17.36,"Besser: Scheiben frei."),(17.6,18.24,"Losfahren."),(18.48,19.52,"Niedrige Drehzahl."),(20.08,21.68,""),(22.08,23.84,"Vier Flächen halten dich auf der Straße."),(24.16,25.92,"Jede kaum größer als deine Hand."),(26.15,27.99,"Steck eine 1-Euro-Münze ins Profil."),(28.47,30.23,"Siehst du den ganzen goldenen Rand?"),(30.71,32.07,"Dann brauchst du neue Reifen."),(32.71,34.39,""),(34.79,35.67,"Kein Tempolimit."),(35.99,37.27,"Der Traum von Millionen."),(37.67,39.91,"Doch die Richt- geschwindigkeit ist 130\u00a0km/h."),(40.39,41.75,"Fährst du schneller und es kracht,"),(41.99,42.95,"kannst du mithaften."),(43.43,45.03,"Selbst wenn der andere den Fehler macht."),(45.43,46.15,"Kenn die Regeln."),(46.47,47.19,"Kenn dein Auto."),(47.43,49.35,"Und dann: genieß jede Fahrt."),(49.83,51.19,"Welchen Fehler hast du schon gemacht?")]
GAP={2:1.4,3:1.2,12:1.2,18:1.2,24:1.2};V=.25;ENDE=60.
w=wave.open(sys.argv[1]);assert w.getframerate()==SR and w.getnchannels()==1
x=np.frombuffer(w.readframes(-1),'<i2');out=[np.zeros(int(V*SR),'<i2')];last=0;off=V;C=[]
for i,(a,b,s) in enumerate(T):
    C.append((a+off,b+off,s))
    if i in GAP:
        c=int((b+T[i+1][0])/2*SR);out+=[x[last:c],np.zeros(int(GAP[i]*SR),'<i2')];last=c;off+=GAP[i]
out.append(x[last:]);y=np.concatenate(out);y=np.concatenate([y,np.zeros(max(0,int((ENDE+1)*SR)-len(y)),'<i2')])
o=wave.open(str(W/'v4.wav'),'wb');o.setparams((1,2,SR,0,'NONE',''));o.writeframes(y.tobytes());o.close()
(W/'v4.json').write_text(json.dumps([c for c in C if c[2]],ensure_ascii=False))
S=lambda i:round(C[i][0]-.04,3);M=lambda i,f:round(C[i][0]+f*(C[i][1]-C[i][0]),3);G=lambda i,d=.1:round(C[i][1]+d,3)
F=dict(flash=1);X=lambda x,**k:dict(x=x,**k)
L=[("fos",159.5,S(1),X(.5)),("aston",572.5,M(1,.5),X(.42)),("night",60,S(2),X(.42)),("aston",443.5,M(2,.5),X(.6,tempo=1.4)),("night",155,G(2),X(.45)),("fos",686.5,G(2,.9),X(.55,flash=1)),("mg",868,S(3),X(.6)),
("snowair",2.3,S(3)+1.7,X(.54,flash=1)),("snowcar",10,S(4),X(.5,tempo=6)),("snowair",9.6,S(5),{}),("aston",40.5,M(5,.55),X(.38)),("mg",48,S(6),X(.75)),("snowair",36.5,S(7),{}),("night",101,S(8),X(.55,flash=1)),("snow2",37,S(9),X(.5)),("snowcar",150,S(10),X(.55,tempo=5)),("snowair",13.5,S(11),F),("aston",159,S(12),X(.42)),
("mg",68,S(12)+1.05,X(.5,flash=1)),("mg",126.2,S(12)+2.1,X(.5,push=.12)),("fos",173.5,S(13),X(.75)),("aston",207,M(13,.5),X(.42,tempo=1.5)),("fos",703.5,S(14),X(.4)),("mg",106.5,S(15),X(.85)),("muenze",.55,S(16),dict(push=0,grade="null")),("muenze",4.1,S(17),dict(push=.05,grade="null")),("rain7",3.5,M(17,.6),X(.33,flash=1)),("rain7",.2,S(18),X(.25)),
("kiir",9,S(18)+1,X(.6,flash=1)),("aston",100,S(18)+2,X(.42,tempo=2)),("aston",560,S(19),X(.42,tempo=3)),("aston",266,S(20),X(.42,tempo=2)),("aston",5,M(20,.5),X(.6)),("fos",289.5,S(21),X(.5)),("aston",645,M(21,.5),X(.5,push=.12,flash=1)),("aston",478.8,S(22),X(.62)),("aston",350,M(22,.6),X(.42,tempo=2.5)),("rain7",8.5,S(23),X(.38,flash=1)),("night",128,S(24),X(.4)),("kiir",3.2,M(24,.5),X(.55)),("aston",526.5,G(24),X(.6)),
("aston",17,S(25),X(.5,flash=1)),("mg",732,S(26),X(.5)),("mg",849.5,S(27),X(.3)),("snowair",26.8,M(27,.45),X(.53)),("aston",195,S(28),X(.42,tempo=2)),("night",13,G(28,-.3),X(.42)),("aston",569,ENDE,X(.42,push=.18,flash=1))]
d=json.loads((H/'schnitt.json').read_text())
d["4"]=dict(key="drei fehler alles kaum verboten 80 frei losfahren flächen hand 1euromünze goldenen rand neue reifen tempolimit traum richt geschwindigkeit 130kmh kracht mithaften andere regeln auto genieß fahrt welchen".split(),musik="musik60.wav",oben=[S(15),S(17)],
 titel=[[S(3)+.05,S(4),"FEHLER 1","KALTSTART"],[S(12)+.05,S(13),"FEHLER 2","REIFEN"],[S(18)+.05,S(19),"FEHLER 3","AUTOBAHN"]],
 clips=[dict(src=s+('.mp4' if s=='muenze' else '.webm'),**{'in':i},bis=round(b,3),**o) for s,i,b,o in L],
 sfx=[["zug.wav",0,-19],["wusch.wav",S(2)-.35,-12],["zug.wav",G(2)-.2,-9],["wusch.wav",S(3)-.35,-9],["anlassen.wav",G(3)-.1,-9],["wusch.wav",S(7)-.35,-11],["zug.wav",S(10),-15],["wusch.wav",S(12)-.35,-9],["wusch.wav",S(15)-.35,-12],["wusch.wav",S(17)-.35,-10],["wusch.wav",S(18)-.35,-9],["zug.wav",G(18)-.2,-10],["wusch.wav",S(23)-.9,-10],["zug.wav",G(24)-.1,-11],["zug.wav",G(28)-.3,-12]])
(H/'schnitt.json').write_text(json.dumps(d,indent=1,ensure_ascii=False));print(len(L),'Einstellungen; Sprache endet',round(C[-1][1],2),'| min',round(min(b[2]-a[2] for a,b in zip(L,L[1:])),2))
