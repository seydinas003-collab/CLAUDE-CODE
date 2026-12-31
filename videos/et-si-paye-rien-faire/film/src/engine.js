import * as THREE from 'three';
import{draw,CAST}from'./puppet.js';
export const W=2560,H=1440;
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const FSQ='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Engine{
 constructor(canvas){const r=this.r=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});r.setPixelRatio(1);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.NoToneMapping;r.autoClear=true;r.setClearColor(0,1);
  const o={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};
  this.rt=new THREE.WebGLRenderTarget(W,H,{...o,depthBuffer:true,samples:4});this.acc=new THREE.WebGLRenderTarget(W,H,{...o,type:THREE.FloatType,depthBuffer:false});
  r.getContext().getExtension('EXT_float_blend');
  this.bl=[];for(let i=0,w=W/4,h=H/4;i<4;i++,w>>=1,h>>=1)this.bl.push([new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:false}),new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:false})]);
  this.cam2=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.qs=new THREE.Scene();this.qs.add(this.q);
  const m=(f,u,x={})=>new THREE.ShaderMaterial({vertexShader:FSQ,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false,...x});
  this.mAdd=m('uniform sampler2D t;uniform float w;void main(){vec4 c=texture2D(t,v);gl_FragColor=vec4(min(c.rgb,vec3(24.)),c.a)*w;}',{t:{value:null},w:{value:1}},{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor,transparent:true});
  this.mBright=m('uniform sampler2D t;void main(){vec4 c=texture2D(t,v);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(min(c.rgb,vec3(9.))*smoothstep(1.15,2.6,l)*c.a,1.);}',{t:{value:null}});
  this.mBlur=m('uniform sampler2D t;uniform vec2 d;void main(){vec3 s=vec3(0.);float W=0.;for(int i=-6;i<=6;i++){float f=float(i),g=exp(-f*f/14.);s+=texture2D(t,v+d*f).rgb*g;W+=g;}gl_FragColor=vec4(s/W,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
  this.mOut=m(`uniform sampler2D t,b0,b1,b2,b3;uniform float exposure,bloom,vig,flash,sat,mono;uniform vec3 lift,gain;
   vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   vec3 enc(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec4 c=texture2D(t,v);float a=clamp(c.a,0.,1.);vec3 g=texture2D(b0,v).rgb*.55+texture2D(b1,v).rgb*.3+texture2D(b2,v).rgb*.25+texture2D(b3,v).rgb*.2;
    vec3 k=mix(c.rgb,tone(c.rgb*exposure*.62),a);k=1.-(1.-k)*(1.-tone(g*bloom)*mix(.45,1.,a));
    float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,mix(1.,sat,a));k=mix(k,k*gain+lift*(1.-k),a);vec2 q=(v-.5)*vec2(.92,1.05);float vg=smoothstep(.28,.86,length(q));k*=1.-vig*vg*mix(.55,1.,a);
    k=enc(clamp(k,0.,1.));k=mix(k,(k-.5)*1.05+.5,a);k=mix(k,vec3(dot(k,vec3(.3,.6,.1)))*vec3(1.05,1.,.92),mono);k=mix(k,vec3(1.,.995,.97),flash);gl_FragColor=vec4(k+(h(v*1000.)-.5)/160.,1.);}`,
   {t:{value:this.acc.texture},...Object.fromEntries([0,1,2,3].map(i=>['b'+i,{value:this.bl[i][0].texture}])),exposure:{value:1},bloom:{value:.5},vig:{value:.42},flash:{value:0},sat:{value:1.1},mono:{value:0},lift:{value:new THREE.Color(.012,.01,.022)},gain:{value:new THREE.Color(1.02,1,.98)}});
 }
 pass(mat,rt,clear=true){this.q.material=mat;this.r.setRenderTarget(rt);this.r.autoClear=clear;this.r.render(this.qs,this.cam2);this.r.autoClear=true;}
 render(scene,cam,N,onSample,fx={}){const r=this.r;if(N>1){r.setRenderTarget(this.acc);r.setClearColor(0,0);r.clear();r.setClearColor(0,1);}
  for(let i=0;i<N;i++){const u=(i+.5)/N,v=((i*.6180339887)%1),jx=N>1?((i*.7548776662+.5)%1)-.5:0,jy=N>1?((i*.5698402910+.5)%1)-.5:0;onSample(i,u,v);cam.setViewOffset(W,H,jx,jy,W,H);cam.updateMatrixWorld();
   r.shadowMap.autoUpdate=true;r.setRenderTarget(this.rt);r.render(scene,cam);if(N>1){this.mAdd.uniforms.t.value=this.rt.texture;this.mAdd.uniforms.w.value=1/N;this.pass(this.mAdd,this.acc,false);}}const src0=N>1?this.acc.texture:this.rt.texture;this.mOut.uniforms.t.value=src0;
  cam.clearViewOffset();this.mBright.uniforms.t.value=src0;this.pass(this.mBright,this.bl[0][1]);let src=this.bl[0][1].texture;
  for(const[a,b]of this.bl){const w=a.width,h=a.height;this.mBlur.uniforms.t.value=src;if(src===b.texture){this.mBlur.uniforms.d.value.set(1.6/w,0);this.pass(this.mBlur,a);this.mBlur.uniforms.t.value=a.texture;this.mBlur.uniforms.d.value.set(0,1.6/h);this.pass(this.mBlur,b);this.mBlur.uniforms.t.value=b.texture;this.mBlur.uniforms.d.value.set(0,0);this.pass(this.mBlur,a);}
   else{this.mBlur.uniforms.d.value.set(1.6/w,0);this.pass(this.mBlur,b);this.mBlur.uniforms.t.value=b.texture;this.mBlur.uniforms.d.value.set(0,1.6/h);this.pass(this.mBlur,a);}src=a.texture;}
  const U=this.mOut.uniforms;U.exposure.value=fx.exposure??1;U.bloom.value=fx.bloom??.5;U.vig.value=fx.vig??.42;U.flash.value=fx.flash??0;U.sat.value=fx.sat??1.1;U.mono.value=fx.mono??0;if(fx.lift)U.lift.value.set(...fx.lift);if(fx.gain)U.gain.value.set(...fx.gain);
  this.pass(this.mOut,null);}
}
// Carte 2D dans le monde 3D : non eclairee (alpha 0 = ignore la courbe de tons), mais projette une vraie ombre.
export class Puppet{
 constructor(who,px=2048){this.who=who;this.c=document.createElement('canvas');this.c.width=this.c.height=px;this.x=this.c.getContext('2d');this.t=new THREE.CanvasTexture(this.c);this.t.colorSpace=THREE.SRGBColorSpace;this.t.anisotropy=8;this.t.generateMipmaps=true;this.t.minFilter=THREE.LinearMipmapLinearFilter;
  this.tint={value:new THREE.Color(1,1,1)};this.sunDir={value:new THREE.Vector3(0,1,0)};this.shade={value:new THREE.Color(.62,.63,.80)};this.gris={value:0};this.opa={value:1};
  const mat=new THREE.MeshLambertMaterial({map:this.t,alphaTest:.03,transparent:true,depthWrite:true,side:THREE.DoubleSide,fog:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});mat.onBeforeCompile=s=>{s.uniforms.tint=this.tint;s.uniforms.gris=this.gris;s.uniforms.opa=this.opa;s.uniforms.sunDir=this.sunDir;s.uniforms.shadeC=this.shade;
   s.vertexShader='uniform vec3 sunDir;\n'+s.vertexShader.replace('#include <shadowmap_vertex>','#include <shadowmap_vertex>\n#if NUM_DIR_LIGHT_SHADOWS > 0\n vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4((modelMatrix*vec4(transformed,1.)).xyz+sunDir*.16,1.);\n#endif');
   s.fragmentShader='uniform vec3 tint,shadeC;uniform float gris,opa;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`#include <opaque_fragment>
   float lit=1.;
   #if NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow dl0=directionalLightShadows[0];lit=getShadow(directionalShadowMap[0],dl0.shadowMapSize,dl0.shadowIntensity,dl0.shadowBias,dl0.shadowRadius,vDirectionalShadowCoord[0]);
   #endif
   vec3 kk=diffuseColor.rgb*tint*mix(shadeC,vec3(1.),lit);kk=mix(kk,vec3(dot(kk,vec3(.3,.59,.11))),gris);gl_FragColor=vec4(kk,smoothstep(.25,.75,diffuseColor.a)*opa);`);};
  const g=new THREE.PlaneGeometry(3,3);g.translate(0,1.36,0);this.m=new THREE.Mesh(g,mat);this.m.castShadow=true;this.m.receiveShadow=true;this.m.visible=false;this.px=px;}
 paint(pose){const x=this.x,s=this.px/300;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,this.px,this.px);x.setTransform(s,0,0,-s,this.px/2,this.px*(286/300));draw(x,this.who,pose);this.t.needsUpdate=true;}
}
