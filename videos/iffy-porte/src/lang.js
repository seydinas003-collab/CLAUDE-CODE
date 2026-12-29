// langue choisie par ?l=en|fr|de : textes ecrits dans le decor
export const LG=new URLSearchParams(location.search).get('l')||'en';
export const TX={
 en:{portes:'DOORS',prix:'$1000',promo:'LION-PROOF',follow:'FOLLOW',ok:'FOLLOWING'},
 fr:{portes:'PORTES',prix:'1000 $',promo:'ANTI-LION',follow:"S'ABONNER",ok:'ABONNÉ'},
 de:{portes:'TÜREN',prix:'1000 $',promo:'LÖWENSICHER',follow:'FOLGEN',ok:'GEFOLGT'}}[LG];TX.ticket='';
