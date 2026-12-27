// langue choisie par ?l=en|fr|de : textes ecrits dans le decor
export const LG=new URLSearchParams(location.search).get('l')||'en';
export const TX={
 en:{contrat:'CONTRACT',c1:'1. One single bite.',c2:'2. Then you leave.',avis:'REVIEWS',nom:'Mr. Mosquito',txt:['“Delicious blood!','I will be back.”'],resto:'RESTAURANT',menu:["TODAY'S",'SPECIAL'],plat:'the brother',follow:'FOLLOW',ok:'FOLLOWING'},
 fr:{contrat:'CONTRAT',c1:'1. Une seule piqûre.',c2:'2. Et tu pars.',avis:'AVIS',nom:'M. Moustique',txt:['« Sang délicieux !','Je reviendrai. »'],resto:'RESTAURANT',menu:['PLAT','DU JOUR'],plat:'le frère',follow:"S'ABONNER",ok:'ABONNÉ'},
 de:{contrat:'VERTRAG',c1:'1. Nur ein Stich.',c2:'2. Dann gehst du.',avis:'BEWERTUNG',nom:'Frau Mücke',txt:['„Leckeres Blut!','Ich komme wieder.“'],resto:'RESTAURANT',menu:['TAGES-','GERICHT'],plat:'der Bruder',follow:'FOLGEN',ok:'GEFOLGT'}}[LG];TX.ticket='';
