// langue choisie par ?l=en|fr|de : textes ecrits dans le decor
export const LG=new URLSearchParams(location.search).get('l')||'en';
export const TX={
 en:{meubles:'FURNITURE',promo:'BIG SALE',loyer:'RENT',mois:'per month',d:['$','900',''],zero:'$0',lit:'$499',can:'$799',moi:'$49',vendu:'SOLD',follow:'FOLLOW',ok:'FOLLOWING'},
 fr:{meubles:'MEUBLES',promo:'GRANDES SOLDES',loyer:'LOYER',mois:'par mois',d:['','900',' $'],zero:'0 $',lit:'499 $',can:'799 $',moi:'49 $',vendu:'VENDU',follow:"S'ABONNER",ok:'ABONNÉ'},
 de:{meubles:'MÖBELHAUS',promo:'GROSSER SALE',loyer:'MIETE',mois:'im Monat',d:['','900',' $'],zero:'0 $',lit:'499 $',can:'799 $',moi:'49 $',vendu:'VERKAUFT',follow:'FOLGEN',ok:'GEFOLGT'}}[LG];TX.ticket='';
