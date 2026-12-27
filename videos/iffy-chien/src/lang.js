// langue choisie par ?l=en|fr|de : textes ecrits dans le decor
export const LG=new URLSearchParams(location.search).get('l')||'en';
export const TX={en:{judge:'JUDGE',exhibit:'EXHIBIT A',law:'LAW'},fr:{judge:'JUGE',exhibit:'PIÈCE N° 1',law:'LOI'},de:{judge:'RICHTER',exhibit:'BEWEIS NR. 1',law:'RECHT'}}[LG];TX.ticket='';
