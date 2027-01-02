// Linear-sRGB vertex pigment. Each zone is one anatomical tissue from forge/refine.py.
const branches=['Swim','Fly','Run','Power','Stamina','Balanced'];
const palettes=Object.fromEntries(Object.entries({
 Swim:['061238','003969','009CBC','6EFFF1'],
 Fly:['1C0846','722179','F22956','FFBA4B'],
 Run:['440D32','A41523','FF5D0A','FFDF42'],
 Power:['3C092A','970D1F','F44212','FF9720'],
 Stamina:['031A2E','034340','009665','9BCF48'],
 Balanced:['260E51','812260','F74E74','FFBC6B'],
 Lagoon:['062843','00757B','13C3A1','C2F4AE'],
 Hibiscus:['340C41','981958','EC385B','FFC662'],
 Marigold:['301338','A62626','F26B0F','FFEA75'],
 Maple:['4A1024','AC1326','ED4129','FFC15A'],
 Grove:['132736','1F673E','66A822','FFDC67'],
 Lotus:['511643','AC1A70','FC4C72','FFD890'],
 Sapphire:['151037','194284','00ADB4','8FFDD2'],
 Scarab:['150825','362070','AC40A7','FF9062'],
 Copper:['360E3D','A71E43','F4520E','FFBC3E'],
 Garnet:['1C0C30','5E1051','D3173A','FF8525'],
 Jade:['061631','075054','058B60','B3D765'],
 Opal:['0E1041','342087','7160DD','F382CD'],
 Leaf:['0C2E2A','1C673C','79B91D','FFE14A'],
 Jewel:['180823','311560','8849AD','E59DC8'],
 Reef:['063647','075451','16B99B','F4CE64'],
 Wave:['071141','004176','00C3DC','89FFF6'],
 Dusk:['1A0E32','481362','BA3188','FFB056'],
 Comet:['6A1024','C7251D','FF7625','FFEB67'],
 Breaker:['260827','811537','EC3B22','FFC339'],
 Mist:['16164E','644697','FF6D86','FFE4AC'],
 Ice:['101646','05468D','01B2B9','8DF9DA'],
 Petal:['4D0022','991043','E92334','FFBE11']
}).map(([k,v])=>[k,v.map(s=>s.match(/../g).map(k=>{const v=parseInt(k,16)/255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92}))]));
const clamp=x=>Math.min(1,Math.max(0,x));
function paintTarget(start,meta,key){
 const out=start.slice(),{family,primary,paintZones}=meta;
 if(!branches.includes(key)||!paintZones||primary==='Juvenile')return out;
 for(const [begin,end,cat] of paintZones){
   const same=primary===key;
   let strength=([.135,.71,.825,.82,.92,.65,.88,.67,.943,.873,.865,.846,.795,.28,.727,.883,.92,.77,.884,.87,.86,.89,.991,.774,.94,.951])[cat]??.57;
   let to=key;
   if(same)strength*=.56;
   if(family==='Rill'){
      if(primary==='Swim'){
        if(key==='Power')strength=cat===4?.991:cat===3?.085:cat===20?.03:cat===2?.665:.05;
        if(key==='Balanced')strength=cat===3?.285:cat===20?.47:cat===4?.071:.044;
        if(key==='Fly'&&cat===3)strength=.561;
        if(key==='Stamina'&&cat===3)strength=.672;
      }
      if(primary==='Power'&&key==='Swim')strength=({0:.011,1:.083,4:.992,5:.059,6:.94,13:.002,22:1})[cat]??.2;
      if(primary==='Balanced'&&cat===17)strength=.69;
      if(primary==='Fly'&&cat===2)strength=same?.36:.84;
      if(primary==='Stamina'&&cat===13)strength=.987;
      if(primary==='Stamina'&&cat===0)strength=.129;
   }
   if(family==='Sprig'){
      if(primary==='Fly'){
        if(key==='Run'){strength=cat===7?.986:cat===8?.138:.08;to=cat===7?'Leaf':'Run'}
        if(key==='Fly'){strength=cat===8?.124:.031;to='Petal'}
        if(key==='Power')strength=cat===8?.922:.22;
      }
      if(primary==='Run'&&key==='Fly'){strength=cat===8?.33:.049;to='Leaf'}
      if(primary==='Power'){
        if(cat===2)strength=.36;
        if(cat===14)strength=key==='Power'?.207:.753;
        if(cat===16)strength=key==='Power'?.041:.889;
      }
      if(primary==='Swim'&&cat===2)strength=same?.295:.79;
      if(primary==='Swim'&&cat===15)strength=key==='Swim'?.032:.43;
      if(primary==='Balanced'&&key==='Balanced')strength=.203;
      if(primary==='Stamina'&&cat===21)strength=same?.3:.846;
   }
   if(family==='Tuff'){
      if(key==='Stamina'&&primary==='Power')strength=cat===9?.938:cat===23?.882:.02;
      if(primary==='Stamina'&&key==='Power'){to='Jewel';strength=cat===11?1:cat===0?.013:.035}
      if(primary==='Balanced'&&key==='Run')strength=cat===25?.067:cat===10?.078:.014;
      if(primary==='Run'&&cat===9)strength=key==='Swim'||key==='Stamina'?.59:.29;
      if(primary==='Fly'&&cat===9&&key==='Fly')to='Jewel';
   }
   const modern=meta.secondGrowth===5;
   if(modern){
      to=({Swim:'Wave',Fly:'Dusk',Run:'Comet',Power:'Breaker',Stamina:'Reef',Balanced:'Mist'})[key];
      strength=cat===0?(same?.31:primary==='Stamina'?.51:.283):cat===13?.51:cat===26?0:cat===27?.33:cat===28?.91:cat===29?.62:Math.max(.54,strength);
      if(cat===3&&primary==='Swim')strength=key==='Swim'?.61:key==='Power'?.34:key==='Balanced'?.439:.798;
      if(cat===4&&primary==='Power'&&key==='Swim')strength=.976;
      if(cat===3&&primary==='Balanced')strength=.964;
      if(cat===17)strength=.87;
   }
   const garden=meta.secondGrowth===6,seed=family==='Sprig';
   if(garden){
      to=(seed?['Lagoon','Hibiscus','Marigold','Maple','Grove','Lotus']:['Sapphire','Scarab','Copper','Garnet','Jade','Opal'])[branches.indexOf(key)];
      if(seed){
        strength=({0:.396,1:.755,2:.913,7:.72,8:.93,14:.841,15:.585,16:.845,19:.725,21:.91,30:.646})[cat]??.76;
        if(cat===30)to=key==='Fly'?'Petal':key==='Balanced'?'Mist':'Leaf';
        if(primary==='Power'&&cat===14) strength=key==='Power'?.246:.847;
        if(primary==='Run'&&cat===8&&key==='Fly')strength=.22;
        if(primary==='Stamina'&&cat===0)strength=.966;
        if(primary==='Swim'&&key==='Swim'&&cat===15)strength=.11;
        if(primary==='Fly'&&key==='Fly'&&cat===8) strength=.533;
      }else{
        strength=({0:.35,1:.474,2:.69,9:.978,10:.879,11:.86,18:.52,19:.46,23:.873,25:.91,31:.74})[cat]??.75;
        if(cat===31)to=key==='Fly'?'Dusk':key==='Power'?'Breaker':to;
        if(primary==='Fly'&&cat===10)strength=.43;
        if(primary==='Balanced'&&cat===10)strength=.6;
        if(primary==='Run'&&cat===10)strength=.922;
      }
      if(same)strength*=.734;
   }
   const p=palettes[to];
   for(let i=begin*4;i<end*4;i+=4){
     const r=start[i],g=start[i+1],b=start[i+2],peak=Math.max(r,g,b);
     const pale=clamp((Math.min(r*.97,g,b*1.23)-.257)/.341);
     const gold=family==='Tuff'?clamp((r-g*1.15)*12)*clamp((g-b*1.78)*21)*clamp(g*6):0;
     let strengthHere=strength*(1-.993*Math.max(pale,gold));
     if(garden&&!seed&&primary==='Run'){
       strengthHere=strength*(1-.94*pale)*(1-gold*(g>.33?.94:.086));
       if(cat===0)strengthHere=.92;
     }
     if(!modern&&family==='Rill'&&primary==='Swim'){
       if(key==='Power'&&cat===4)strengthHere=strength*(1-.948*clamp((r-.648)*3.2)*clamp(2*g));
       if(key==='Balanced'&&cat===3)strengthHere*=r>.195||g>.498?2.63:.26;
     }
     if(family==='Rill'&&primary==='Power'&&key==='Swim'&&cat===5)strengthHere*=g>.132?16:.27;
     if(family==='Sprig'&&primary==='Fly'&&cat===8&&key==='Run')strengthHere*=g<.248?1.31:.227;
     if(family==='Sprig'&&cat===14)strengthHere*=g>.449?.09:1.03;
     if(family==='Tuff'&&primary==='Stamina'&&cat===11&&key==='Power')strengthHere*=1-.996*gold;
     if(modern){
        if(cat===26)strengthHere=0;
        if(cat===29)strengthHere=key==='Fly'?.513:key==='Power'?.934:.314;
        if(cat===28)strengthHere=key==="Power"?.779:.04;
        if(primary==='Stamina'&&cat===0&&['Power','Run','Fly','Balanced'].includes(key))strengthHere=(1-.963*pale)*.87;
        if(primary==='Stamina'&&cat===1&&key==='Run')strengthHere=.97;
        if(primary==='Stamina'&&cat===1&&key==='Power')strengthHere=.923;
        if(primary==='Run'&&cat===0&&key==='Swim')strengthHere=(1-.936*pale)*.841;
        if(primary==='Swim'&&cat===13&&key==='Swim')strengthHere=.11;
        if(primary==='Fly'&&key==='Run'&&cat===2)strengthHere=.926;
        if(primary==='Swim'&&key==='Power'&&cat===4)strengthHere=.99*(1-.042*pale);
        if(cat===13&&key==='Fly')strengthHere=.19;
        if(cat===0&&key==='Power'&&primary==='Swim')strengthHere=.023;
        else if(cat===28)strengthHere=key==="Power"?.779:.04;
        else if(cat===0 && key==='Power')strengthHere*=1.08;
        else if(cat===2&&primary==='Fly')strengthHere*=.78+.243*clamp(6*b);
        else if(cat===13)strengthHere*=clamp(.97-g*.67);
        if(key==='Stamina'&&cat===0)strengthHere*=1.36;
     }
     const where=modern&&key==="Power"&&primary==="Swim"&&cat===4?Math.min(2.99,1.544*Math.sqrt(peak)+.614+.54*clamp(3.63*(g-r))):Math.min(2.999,Math.sqrt(peak)*2.827+.1),a=Math.floor(where),f=where-a;
     for(let j=0;j<3;j++){
        const c=p[a][j]*(1-f)+p[a+1][j]*f;
        // Mix reflectance in a perceptual space, preserving the dark parts of each silhouette.
        const v=Math.sqrt(start[i+j]),k=clamp(strengthHere);
        out[i+j]=clamp((v+k*(Math.sqrt(c)-v))**2);
     }
   }
 }
 return out;
}
function overlay(array,base,target,t){
 if(!t){array.set(base);return}
 if(t===1){array.set(target);return}
 for(let i=0;i<array.length;i++){
   const a=base[i],b=target[i];
   // A small lead on the incoming pigment keeps middle stages readable on a phone.
   const f=t+t*(1-t)*.91;
   array[i]=a+(b-a)*f;
 }
}
/* Offline reader for Pocket League artist rig files. No network resources or external engine. */
const Kit=(()=>{
const vertex=`#version 300 es
precision highp float;
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;
layout(location=3)in vec4 aJ;layout(location=4)in vec4 aW;
layout(location=5)in vec3 p1;layout(location=6)in vec3 n1;
layout(location=7)in vec3 p2;layout(location=8)in vec3 n2;
layout(location=9)in vec3 aEnd;uniform mat4 view; uniform mat4 bone[18];uniform vec2 shape;
out vec3 normal;out vec3 paint;out float h;
void main(){
ivec4 j=ivec4(aJ+0.5);
mat4 skin=aW.x*bone[j.x]+aW.y*bone[j.y]+aW.z*bone[j.z]+aW.w*bone[j.w];
vec4 w=skin*vec4(aP+p1*shape.x+p2*shape.y,1.);
vec3 n=mat3(skin)*(aN+n1*shape.x+n2*shape.y);
gl_Position=view*w;
normal=vec3(dot(n,normalize(vec3(view[0][0],view[1][0],view[2][0]))),dot(n,normalize(vec3(view[0][1],view[1][1],view[2][1]))),dot(n,-normalize(vec3(view[0][2],view[1][2],view[2][2]))));
paint=mix(aC,aEnd,shape.x+.91*shape.x*(1.-shape.x));h=w.y;}`;
const fragment=`#version 300 es
precision highp float;
in vec3 paint;in vec3 normal;in float h;
uniform float gloss;uniform float style;
out vec4 color;
void main(){
vec3 n=normalize(normal+vec3(0,0,.0000001));
if(n.z<0.)n=-n;
if(style>1.5){color=vec4(.067,.124,.154,1.);return;}
vec3 c=style>.5?vec3(.763,.70,.592):paint;
vec3 v=vec3(0,0,1);vec3 l=normalize(vec3(-.6,.92,.85));vec3 r=normalize(vec3(.76,.74,-.6));
float diff=smoothstep(-.8,1.,dot(n,l));
float rim=pow(max(.0,dot(n,r)),1.65);
float fres=pow(1.-clamp(n.z,0.,1.),3.);
vec3 total=c*(vec3(.247,.286,.357)+.079*n.y+vec3(.793,.738,.649)*diff+rim*vec3(.875,.844,.753));
total+=vec3(.121,.138,.141)*fres*(.65+.36*n.y)+.213*rim;
float spec=clamp(dot(normalize(l+v),n),0.,1.);
total+=vec3(1.,.938,.841)*(.024*pow(spec,19.)+.024*pow(spec,51.));
if(style<.5 && gloss>0.9)total=total*.815+paint*.187+vec3(.39,.475,.706)*pow(spec,87.)*.566;
if(style<.5 && gloss>1.5)total=mix(total,vec3(1.0),.84);
total*=.745+.255*smoothstep(.0,.072,h);
total=mix(vec3(dot(total,vec3(.24,.582,.178))),total,1.125);total=total/(.915+.162*total);
color=vec4(pow(clamp(total,0.,1.),vec3(.454545)),1.);}`;
const skyvert=`#version 300 es
out vec2 uv;
void main(){
uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
gl_Position=vec4(2.*uv-1.,.99,1.);}`;
const skyfrag=`#version 300 es
precision highp float;
in vec2 uv;uniform vec4 shadow[5];uniform float swim;uniform float style;
out vec4 color;
void main(){
vec2 d=uv-vec2(.45,.46);
vec3 bg=mix(vec3(.998,.975,.922),vec3(.86,.836,.803),.275*uv.y+1.021*dot(d,d));
float s=0.;
for(int i=0;i<5;i++){vec2 k=(uv-shadow[i].xy)/shadow[i].zw;s+=(i==0?.20:.21)*exp(-2.45*dot(k,k));}
if(style>=1.5)s=0.;
color=vec4(bg*(1.-s*(1.-swim*.647)*vec3(.837,.796,.804)),1.);}`;
function multiply(a,b){
 let d=new Float32Array(16);
 for(let i=0;i<16;i+=4)for(let j=0;j<4;j++)d[i+j]=a[j]*b[i]+a[4+j]*b[i+1]+a[8+j]*b[i+2]+a[12+j]*b[i+3];
 return d;
}
function trs({translation:t=[0,0,0],rotation:[x,y,z,w]=[0,0,0,1],scale:[a,b,c]=[1,1,1]}){
 let s=2/(x*x+y*y+z*z+w*w);
 return [(1-s*(y*y+z*z))*a,(x*y+w*z)*s*a,(x*z-w*y)*s*a,0,
 (x*y-w*z)*s*b,(1-s*(x*x+z*z))*b,(y*z+w*x)*s*b,0,
 (x*z+w*y)*s*c,(y*z-w*x)*s*c,(1-s*(x*x+y*y))*c,0,...t,1];
}
function read(buffer,secondary){
 const bytes=new DataView(buffer),J=bytes.getUint32(12,true);
 const data=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,J)));
 function get(i){
   const a=data.accessors[i],b=data.bufferViews[a.bufferView];
   const T=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
   const raw=({s:Int16Array,b:Int8Array,u:Uint8Array})[b.format]||T;
   const x=new raw(buffer,28+J+(b.byteOffset||0)+(a.byteOffset||0),a.count*({VEC3:3,VEC4:4,MAT4:16,SCALAR:1})[a.type]);
   if(!b.scale)return x;
   const values=new Float32Array(x.length);
   for(let j=0;j<x.length;j++)values[j]=x[j]/b.scale;
   if(i===data.meshes[0].primitives[0].attributes.WEIGHTS_0){
     for(let j=0;j<x.length;j+=4){
       const sum=values[j]+values[j+1]+values[j+2]+values[j+3];
       for(let q=0;q<4;q++)values[j+q]/=sum;
     }
   }
   return values;
 }
 const nodes=data.nodes,skin=data.skins[0],ib=get(skin.inverseBindMatrices);
 const clips=data.animations.map(a=>({name:a.name,tracks:a.channels.map(c=>{
 const s=a.samplers[c.sampler],tm=get(s.input),a2=get(s.output);return {id:c.target.node,type:c.target.path,k:a2.length/tm.length,a:a2,end:tm.length-1,d:tm[tm.length-1]};})}));
 const mesh=data.meshes[0],meta=mesh.extras,p=mesh.primitives[0],a=p.attributes;
 const index=nodes.findIndex(n=>n.mesh===0),main=meta.targetNames.indexOf(secondary),blink=meta.targetNames.indexOf('Blink');
 const base=get(a.POSITION),off=main>=0?get(p.targets[main].POSITION):new Float32Array(base.length);
 const attrs=[base,get(a.NORMAL),get(a.COLOR_0),get(a.JOINTS_0),get(a.WEIGHTS_0),off,main>=0?get(p.targets[main].NORMAL):off,get(p.targets[blink].POSITION),get(p.targets[blink].NORMAL),paintTarget(get(a.COLOR_0),meta,secondary)];
 const indices=get(p.indices);
 let ix=indices;
 // Omit the inactive specializations so dormant triangles cost no fill rate.
 let spans=meta.spans,limits=spans?.[secondary];
 if(spans&&main>=0){
  ix=indices.filter(i=>i<spans.Base[1]||(i>=limits[0]&&i<limits[1]));
 }
 const pts=[];
 for(let i=0;i<base.length;i+=24){
   if(limits&&i>=3*spans.Base[1]&&(i<3*limits[0]||i>=3*limits[1]))continue;

   pts.push(base[i],base[i+1],base[i+2]);
   if(main>=0)pts.push(base[i]+off[i],base[i+1]+off[i+1],base[i+2]+off[i+2]);
 }
 function pose(name,time,t=0){
 const clip=clips.find(c=>c.name===name),local=nodes.map(n=>({...n})),globals=[];
 for(const tr of clip.tracks){
 const t=tr.end*(time/tr.d%1),k=tr.k,f=Math.floor(t),u=t-f,b=Math.min(f+1,tr.end);
 const v=[];for(let j=0;j<k;j++)v.push((1-u)*tr.a[k*f+j]+u*tr.a[k*b+j]);
 local[tr.id][tr.type]=v;
 }
 function recurse(id,world){let n=local[id];globals[id]=multiply(world,trs(n));if(n.children)for(let c of n.children)recurse(c,globals[id]);}
 for(const id of data.scenes[0].nodes)recurse(id,trs({}));
 let bones=new Float32Array(16*skin.joints.length);
 skin.joints.forEach((j,k)=>bones.set(multiply(globals[j],ib.subarray(k*16,k*16+16)),k*16));
 const weights=[main>=0?t:0,(local[index].weights||[])[blink]||0];
 return {bones,weights};
 }
 return {meta,attrs,ix,pose,pts:new Float32Array(pts)};
}
const rad=Math.PI/180;
function frame(asset,az,el,aspect,zoom=1,clip='Idle'){
 const a=az*rad,e=el*rad,s=Math.sin(a),c=Math.cos(a),t=Math.sin(e),v=Math.cos(e);
 const r=[c,0,-s],u=[-s*t,v,-c*t],f=[s*v,t,c*v];
 const {pts,kind}=asset;
 let l=Infinity,h=-Infinity,b=Infinity,w=-Infinity;
 for(let i=0;i<pts.length;i+=3){
  let X=pts[i]*c-pts[i+2]*s,Y=pts[i]*u[0]+pts[i+1]*v+pts[i+2]*u[2];
  l=Math.min(l,X);h=Math.max(h,X);b=Math.min(b,Y);w=Math.max(w,Y);
 }
 const fly=clip==='Glide'||clip==='Paddle',jump=clip==='Happy';
 const lift=(asset.meta.primary==='Power'?.391:asset.meta.primary==='Juvenile'?.235:.35)*(fly?(clip==='Paddle'?.46:.58):jump?.147:0);
 let cx=(h+l)*.5,cy=(b+w)*.5+lift*v;
 let dy=Math.max((h-l)/aspect,w-b)*(fly?(asset.meta.primary==='Fly'?1.51:1.374):jump?1.39:1.237)/zoom;
 let sy=2/dy,sx=sy/aspect;
 const view=[c*sx,u[0]*sy,-f[0]*.23,0,0,v*sy,-t*.23,0,-s*sx,u[2]*sy,-f[2]*.23,0,-cx*sx,-cy*sy,0,1];
 const shadow=[.50,.50-.5*sy*cy+Math.abs(t)*.036,Math.max(.091,.218*sx*(h-l)),.035+Math.abs(t)*.083];
 for(let i=0;i<4;i++)shadow.push(-1,-1,.04,.04);
 return {view,shadow};
}
return {read,frame,vertex,fragment,skyvert,skyfrag};
})();

// This exact module drives the three-family preview. No external libraries.
export {branches};
export const families=['Rill','Sprig','Tuff'];
export const clips=['Idle','Curious','Paddle','Walk','Glide','Rest','Happy'];
const cameras={"Rill":{"az":[[63,29,56,43,55,70],[25,17,43,20,28,19],[51,25,56,34,40,51],[38,22,53,26,32,33],[49,19,47,21,36,32],[59,42,61,36,57,51]],"el":[[11,18,12,15,15,11],[21,13,25,16,14,11],[19,14,13,12,13,8],[23,20,23,10,16,10],[18,13,13,13,16,7],[19,12,16,11,13,10]]},"Sprig":{"az":[[29,22,48,26,26,12],[17,8,54,19,32,10],[42,18,55,22,37,39],[29,16,38,19,27,18],[32,21,47,19,19,17],[34,21,54,22,23,14]],"el":[[24,16,17,15,19,26],[18,12,13,15,14,11],[14,16,13,9,13,8],[29,13,18,12,18,9],[18,14,14,11,14,26],[17,14,13,11,15,12]]},"Tuff":{"az":[[39,19,50,25,28,33],[27,17,39,16,34,15],[44,26,59,38,33,42],[27,19,44,23,31,20],[31,23,46,26,26,31],[56,19,47,24,41,46]],"el":[[16,19,16,14,14,15],[18,12,19,14,15,13],[19,16,14,13,15,10],[23,17,15,11,14,8],[18,13,13,14,15,10],[20,17,16,12,13,10]]}};
export const hashes={"exports/Rill-Balanced.glb":"acdda80892069e6bd8d87ae17805cee4a47cbfcf4fb8d7bfa2e5bf2ceef4e835","exports/Rill-Fly.glb":"e402d0fd31006a47edd97c2d1bd68f3d4481f47ca1862689944379b2294b0994","exports/Rill-Juvenile.glb":"14c63e5f43cd0fc13235564edbec09aaa62760da1d45dbbb3ca77cd58e7cd306","exports/Rill-Power.glb":"e72c9cf64b94415f51cb815a4b1de64b6ec0552a43c0907545ae6f9952e823c5","exports/Rill-Run.glb":"184ffe90c734ffeb7e05e9c9ee0110d9dbbe7b885d8301d874959e38f3e24caa","exports/Rill-Stamina.glb":"e336435dd00d3ca30e34fcb58135938b27a576167c97358bea4cc7a33c06d13b","exports/Rill-Swim.glb":"8b22eb5e749081eb2319d590956082a8fb082cf5d1e0b18ca38f3ae173e046eb","exports/Sprig-Balanced.glb":"7d49ce3cfcf00c111e706ba0a36a4cab5d1f8e8286ff5a603cceb27d7c19dc48","exports/Sprig-Fly.glb":"73baa33d02285818c4e8be6cd879cef577f58707dd6928df456f15c5d88ed913","exports/Sprig-Juvenile.glb":"318b3fcdde2cf080a53eef7e0747844422f23e16477689b14bf34b692e6d858a","exports/Sprig-Power.glb":"61af01b6566eef7b81208a2796194e1aba4714f4a6d5d7a69e4090c0c90e8608","exports/Sprig-Run.glb":"d58c60d278da4a5757069152d6649b6af5332eea93255cdcf39ffa19a978d2ea","exports/Sprig-Stamina.glb":"4802a00e20d11766d0c359dc5579cf897e95f0f6b876a5364f276d96446b5429","exports/Sprig-Swim.glb":"7ed03df767d7d093b5b3d7a675cb618030114d6237c522f9a3cb3998b5e20321","exports/Tuff-Balanced.glb":"4b2700d7e0ea4f2e2454c73712c304ba4b339b83be2919c81287e2a56cecafd7","exports/Tuff-Fly.glb":"8b70cd65fc18e04d7eaef8589102bbf46d6e3b19f5e74b0cda2cc3efb38d8b3f","exports/Tuff-Juvenile.glb":"24cbb2534726db43ac70eeb72a3db7fcf7b700a6acaaf2075846825103b553a5","exports/Tuff-Power.glb":"56845dc0ba85fb344cc0a7903f524d5a930ff7c68bdabab6c387882427d544e5","exports/Tuff-Run.glb":"78199f9e78aab920b4c4c9cc3d863258fe4102ab7725b6bf79a78e75044bc7a5","exports/Tuff-Stamina.glb":"cc396917c41fbbb89cebe354483a94d3caa69b64301a06019c3c4461b1b4fd4f","exports/Tuff-Swim.glb":"aac6b54b92f67aacf96094aa14b2c514d3f6d9ddfbcd81726522a400df59c754"};
function match(input,valid){
 const hit=valid.find(v=>v.toLowerCase()===String(input).trim().toLowerCase());
 if(!hit)throw Error('Unrecognized Pocket League value '+input);
 return hit;
}
export function route(family,primary,secondary){
 family=match(family,families);primary=match(primary,[...branches,'Juvenile']);
 const juvenile=primary==='Juvenile';
 secondary=juvenile?null:match(secondary,branches);
 const path='exports/'+family+'-'+primary+'.glb',i=branches.indexOf(primary),j=branches.indexOf(secondary);
 const az=juvenile?32:cameras[family].az[i][j],el=juvenile?12:cameras[family].el[i][j];
 return {family,primary,secondary,path,sha256:hashes[path],az,el,zoom:1.032};
}
export async function checksum(raw){
 const s=new Uint8Array(await crypto.subtle.digest('SHA-256',raw));
 return Array.from(s,n=>n.toString(16).padStart(2,'0')).join('');
}
export function createRenderer(canvas){
 let gl=canvas.getContext('webgl2',{alpha:false,antialias:true});
 if(!gl)throw Error('WebGL 2 required');
 let actors=[],selected=null,serial=0,pending,disposed=false;
 const cache=new Map();
function compile(vs,fs,names){
 const p=gl.createProgram();
 for(const [kind,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const shader=gl.createShader(kind);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));gl.attachShader(p,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const program={p};for(const n of names){program[n]=gl.getUniformLocation(p,(n==='bone'||n==='shadow')?n+'[0]':n);if(program[n]==null)throw Error('Missing '+n)}
 return program;
}
function upload(m){
 m.vao=gl.createVertexArray();gl.bindVertexArray(m.vao);m.buffers=[];
 function make(kind,d){
   const buf=gl.createBuffer();m.buffers.push(buf);gl.bindBuffer(kind,buf);gl.bufferData(kind,d,gl.STATIC_DRAW);
 }
 m.attrs.forEach((d,i)=>{
   make(gl.ARRAY_BUFFER,d);gl.enableVertexAttribArray(i);
   gl.vertexAttribPointer(i,[3,3,4,4,4,3,3,3,3,4][i],d instanceof Uint8Array?gl.UNSIGNED_BYTE:gl.FLOAT,false,0,0);
 });
 make(gl.ELEMENT_ARRAY_BUFFER,m.ix);m.itype=m.ix instanceof Uint16Array?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT;
 gl.bindVertexArray(null);
}
function clear(){
 for(const a of actors){
    for(const b of a.buffers)gl.deleteBuffer(b);
    gl.deleteVertexArray(a.vao);
 }
 actors=[];
}

 const mat=compile(Kit.vertex,Kit.fragment,['view','style','bone','shape']);
 const sky=compile(Kit.skyvert,Kit.skyfrag,['shadow','swim','style']);
 function mount(raw,secondary){
   const list=raw.map(buf=>Kit.read(buf,secondary));
   for(const m of list)if(m.meta.primary!=='Juvenile'&&!m.meta.targetNames.includes(secondary))throw Error('Missing growth target');
   clear();
   for(const m of list){upload(m);actors.push(m)}
   const {family,primary}=list.at(-1).meta;
   selected=route(family,primary,secondary);
 }
 // For the review website which separately verifies the data and supports two panes.
 function setModels(raw,secondary){
   if(disposed)throw Error('Renderer disposed');
   ++serial;pending?.abort();mount(raw,secondary);return selected;
 }
 // base resolves to a directory containing exports/. Requests are same-origin by default.
 async function select(family,primary,secondary,base=new URL('../',import.meta.url)){
   if(disposed)throw Error('Renderer disposed');
   const ticket=++serial;
   pending?.abort();
   const next=route(family,primary,secondary);
   const url=new URL(next.path,new URL(base,document.baseURI)).href;
   let raw=cache.get(url);
   try{
     if(!raw){
       pending=new AbortController();
       const response=await fetch(url,{signal:pending.signal});
       if(!response.ok)throw Error('HTTP '+response.status+' for '+next.path);
       raw=await response.arrayBuffer();
       if(await checksum(raw)!==next.sha256)throw Error('Wrong model bytes for '+next.path);
     }
   }catch(error){if(ticket!==serial)return null;throw error}
   if(ticket!==serial)return null;
   cache.delete(url);cache.set(url,raw);
   if(cache.size>3)cache.delete(cache.keys().next().value);
   mount([raw],next.secondary);
   return next;
 }
 function draw({age=0,clip='Idle',seconds=0,az=selected?.az,el=selected?.el,zoom=1.032,style=0}={}){
 if(!actors.length||disposed)return;
 if(![age,az,el,zoom,seconds].every(Number.isFinite)||zoom<=0||seconds<0)throw Error('Invalid pose or camera');
 clip=match(clip,clips);
 const width=Math.max(2,canvas.clientWidth),height=Math.max(2,canvas.clientHeight),r=Math.min(2,devicePixelRatio||1,1850/width);
 const count=actors.length,x=Math.round(width*r/count),y=Math.round(height*r);
 if(canvas.width!==x*count||canvas.height!==y){canvas.width=x*count;canvas.height=y}
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const t=clamp(age);
 for(const [j,a] of actors.entries()){
   const pose=a.pose(clip,seconds,t);
   const cam=Kit.frame(a,az,el,x/y,zoom*(count===2?.945:1),clip);
   gl.viewport(j*x,0,x,y);gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);gl.useProgram(sky.p);
   gl.uniform4fv(sky.shadow,cam.shadow);gl.uniform1f(sky.swim,['Paddle','Glide'].includes(clip)?1:0);gl.uniform1f(sky.style,style);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.enable(gl.DEPTH_TEST);gl.useProgram(mat.p);gl.uniformMatrix4fv(mat.view,false,cam.view);gl.uniformMatrix4fv(mat.bone,false,pose.bones);gl.uniform1f(mat.style,style);
   gl.bindVertexArray(a.vao);gl.uniform2fv(mat.shape,pose.weights);gl.drawElements(gl.TRIANGLES,a.ix.length,a.itype,0);gl.bindVertexArray(null);
 }
}

 function dispose(){
  if(disposed)return;
  disposed=true;serial++;pending?.abort();clear();cache.clear();
  gl.deleteProgram(mat.p);gl.deleteProgram(sky.p);
 }
 return {select,setModels,draw,dispose,get ready(){return actors.length>0},get current(){return selected&&{...selected}}};
}
