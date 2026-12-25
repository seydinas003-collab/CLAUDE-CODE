const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.join(__dirname,'profil.html'));
for(const[k,f]of[['bild','profilbild.png'],['banner','banner-youtube.png']])fs.writeFileSync(path.join(__dirname,'../profil',f),Buffer.from((await p.evaluate(k=>draw(k),k)).split(',')[1],'base64'));await b.close()})();
