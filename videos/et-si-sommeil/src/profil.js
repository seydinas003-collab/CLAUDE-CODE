// node profil.js <dossier> : photo de profil + bannières YouTube EN/DE
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const o=process.argv[2],b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>init('en'));
const save=async(n,f,a)=>fs.writeFileSync(`${o}/${n}.png`,Buffer.from((await p.evaluate(f,a)).split(',')[1],'base64'));
await save('photo-profil',()=>{const v=document.querySelector('canvas');v.width=v.height=1080;T=.4;boil=3;rays(540,560,'#ffb52e','#ffa011',16,.5);
 line([[525,900],[525,1200]],46);
 at(515,610,1,-.05,()=>{head(0,0,300,{open:1.22,bags:1,red:1,pr:.3,px:.12,mouth:'wave',brow:-.6,bup:-14,sway:-.3});for(const q of[-1,1]){line([[q*117-52,52],[q*117-46,-92]],16,INK,1);line([[q*117-52,52],[q*117-46,-92]],9,'#e9c48a',1);ell(q*117-46,-96,14,18,'#e8453c',6)}});return v.toDataURL()});
for(const[l,tag,nom='IFFYSTIX']of[['fr','ET SI…? IFFY TESTE POUR TOI.','ET SI STIX'],['en','WHAT IF…? IFFY TRIES IT FIRST.'],['de','WAS WÄRE, WENN…? IFFY TESTET ES.']])await save('banniere-youtube-'+l,([tag,nom])=>{const v=document.querySelector('canvas');v.width=2560;v.height=1440;T=.4;boil=3;
 c.save();c.scale(1.9,1);rays(674,720,'#ffb52e','#ffa011',18,.5);c.restore();
 // zone sûre : x 507-2053, y 508-931
 fit(nom,1280,655,235,860,'#fff',INK,.15);fit(tag,1280,848,92,900,'#ffe14d',INK,.2);
 man({x:675,y:812,s:.62,hl:[-120,-240],hr:[120,-250],fl:[-60,170],fr:[60,170]},{bags:1,red:1,open:1.1,pr:.24,mouth:'shout',mo:.4,brow:-.8});
 man({x:1885,y:812,s:.62,hl:[-60,30],hr:[60,30],fl:[-45,180],fr:[45,180]},{bags:1,red:1,lid:.5,pr:.24,mouth:'drool',mo:.4,brow:.2});
 for(const[x,y,r,f,k]of[[250,380,90,'#ff5470',.2],[2320,330,80,'#5b8def',.5],[330,1130,70,'#46c7b4',.1],[2250,1120,95,'#ff5470',.4],[1280,230,70,'#5b8def',.3],[1280,1240,75,'#46c7b4',.6]])star(x,y,r,f,k);
 return v.toDataURL()},[tag,nom]);
await b.close()})();
