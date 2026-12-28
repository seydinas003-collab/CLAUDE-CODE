import json
# start | text (* = Schlüsselwort); Ende = nächster Start bzw. Pausen
C="""0 *100 gegen 130|1.92 zwei gleiche|2.72 *Autos|3.44 eine Autobahn|4.56 *drei Runden|5.76 und in|6 *Runde 3|6.56 kommt eine|6.96 *Zahl,|7.6 die fast jeder|8.4 *falsch schätzt|9.3|11.68 100\u00a0km Strecke|13.36 der Schnelle|13.76 spart knapp|14.32 *14 Minuten|15.6 Punkt für|16 *130|17|19.36 *Stau voraus!|20.51 eine Sekunde|21.15 vergeht,|21.71 bis dein Fuß|22.27 *bremst|23.15 bei 100|23.87 sind das|24.27 *28 Meter|25.71 bei 130:|26.83 *36 Meter|28.03 im *|28.19 *Blindflug|29.15 Punkt für|29.55 *100|30.2|32.75 beide reagieren|33.55 im selben|33.95 *Moment|34.67 Auto 1|35.23 *steht.|35.87 und Auto 2?|36.91 was schätzt du?|37.8|40.27 an genau|40.83 dieser Stelle|41.71 fährt es|42.11 noch rund|42.59 *90 km/h|43.55 warum?|44.62 der Bremsweg|45.34 wächst im|45.66 *Quadrat|46.62 doppeltes|47.02 Tempo,|47.66 *vierfacher|48.3 Bremsweg|49.26 deine Rettung|49.82 heißt|50.14 *Abstand|50.86 *halber Tacho|52.06 bei 130 also|53.1 *65 Meter|54.62 *14 Minuten|55.42 schneller da|56.3 oder|56.62 *rechtzeitig|57.1 *stehen|57.82 also:|58.54 Team 100|59.34 oder|59.58 Team 130?|60.94 *schreib’s|61.26 in die|61.45 *Kommentare|62.22 und folg|62.7 für mehr|63.1 *Klartext|64.1"""
L=[]
for z in C.replace('im *|','im|').split('|'):
    a,_,s=z.partition(' ');L.append((float(a),s))
o=[]
for (a,s),(b,_) in zip(L,L[1:]):
    if s:o.append([a,min(b,a+1.5),s.lstrip('*'),s.startswith('*')])
json.dump(o,open('cap.json','w'),ensure_ascii=False);print(len(o))
