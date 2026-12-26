// langue choisie par ?l=en|fr|de : textes ecrits dans le decor
export const LG=new URLSearchParams(location.search).get('l')||'en';
export const TX={en:{rent:'FOR RENT',rented:'RENTED',per:'A MONTH',hud:'SMILE!',ticket:'TICKET',fast:'TOO FAST'},fr:{rent:'À LOUER',rented:'LOUÉ',per:'PAR MOIS',hud:'SOURIEZ !',ticket:'AMENDE',fast:'TROP VITE'},de:{rent:'ZU MIETEN',rented:'VERMIETET',per:'IM MONAT',hud:'LÄCHELN!',ticket:'STRAFZETTEL',fast:'ZU SCHNELL'}}[LG];
