import * as THREE from 'three';import{rng}from'./engine.js';
function grid(r,n){return Float32Array.from({length:n*n},()=>r());}
export function fbm(seed,base=4,oct=5){const r=rng(seed),L=[];for(let o=0;o<oct;o++)L.push([grid(r,base<<o),base<<o]);return(u,v)=>{let s=0,a=.5,t=0;for(const[g,n]of L){const x=(u%1+1)%1*n,y=(v%1+1)%1*n,i=x|0,j=y|0;let f=x-i,k=y-j;f=f*f*(3-2*f);k=k*k*(3-2*k);const i1=(i+1)%n,j1=(j+1)%n;s+=a*((g[j*n+i]*(1-f)+g[j*n+i1]*f)*(1-k)+(g[j1*n+i]*(1-f)+g[j1*n+i1]*f)*k);t+=a;a*=.5;}return s/t;};}
export function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
export function tex(c,rx=1,ry=1,srgb=true){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=16;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;}
export const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
export function px(w,h,f){return cv(w,h,(x)=>{const d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=f(i/w,j/h,i,j),k=(j*w+i)*4;d.data[k]=c[0];d.data[k+1]=c[1];d.data[k+2]=c[2];d.data[k+3]=c[3]??255;}x.putImageData(d,0,0);});}
export const mixc=(a,b,k)=>{k=Math.max(0,Math.min(1,k));return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];};
export function noisy(cA,cB,seed,{size=512,base=6,oct=6,speck=0,con=1.6,sx=1,sy=1}={}){const n=fbm(seed,base,oct),r=rng(seed+5),A=hex(cA),B=hex(cB);return px(size,size,(u,v)=>{let k=(n(u*sx,v*sy)-.5)*con+.5;const c=mixc(A,B,k),s=speck?(r()-.5)*speck:0;return[c[0]+s,c[1]+s,c[2]+s];});}
export function grey(seed,{size=512,base=16,oct=4,con=2}={}){const n=fbm(seed,base,oct);return px(size,size,(u,v)=>{const k=Math.max(0,Math.min(255,((n(u,v)-.5)*con+.5)*255));return[k,k,k];});}
// Planches : retourne [couleur, relief]
export function planks({w=1024,h=1024,n=8,a='#a8713f',b='#7c4d28',gap='#2e1a10',seed=1,vert=false,joints=true,grain=1}){const N=fbm(seed,4,6),r=rng(seed),A=hex(a),B=hex(b),G=hex(gap),off=[...Array(n)].map(()=>[r(),r(),r()]);
 const S=(u,v)=>{if(vert)[u,v]=[v,u];const p=v*n,i=Math.floor(p)%n,f=p-Math.floor(p),o=off[i],g=N(u*1.0+o[0],v*8+o[1]),fine=N(u*3+o[1],v*32);let e=Math.min(f,1-f)*(h/n);if(joints){const ju=((u*2+o[0])%1);e=Math.min(e,Math.min(ju,1-ju)*w/2);}const k=(g-.5)*1.7*grain+(fine-.5)*1.1*grain+.5+(o[2]-.5)*.55;return[k,e,f];};
 return[px(w,h,(u,v)=>{const[k,e,f]=S(u,v);let c=mixc(A,B,k);if(e<2.2)c=G;else if(f<.1)c=mixc(c,[255,235,200],.16);return c;}),px(w>>1,h>>1,(u,v)=>{const[k,e]=S(u,v);const q=e<3?40:150+(k-.5)*9;return[q,q,q];})];}
export const std=(o)=>new THREE.MeshStandardMaterial({roughness:.85,metalness:0,...o});
