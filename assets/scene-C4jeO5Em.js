import{c as e,t}from"./terminalGrid-BEv6PGTX.js";import{_ as n,a as r,b as i,c as a,d as o,f as s,i as c,l,m as u,n as d,o as f,r as ee,s as p,t as m,v as h,y as g}from"./index-COx0Vl_-.js";import{At as _,E as v,Et as y,G as b,K as x,Ot as S,S as te,T as ne,W as C,c as w,gt as T,jt as E,kt as D,l as re,o as O,ot as ie,q as k,s as ae,vt as A}from"./three.module-BLyoPg6G.js";import{asset as oe,model as se,rig as ce,studioShadow as le}from"./stage-BMpDGhbb.js";import{materialization as ue}from"./materialization-DdXnxBup.js";var j=new S,M=new _,N=new D,P=new D,F=new D,I=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute(`position`),this.normalAttribute=this.geometry.getAttribute(`normal`),this.colorAttribute=this.geometry.getAttribute(`color`),this.uvAttribute=this.geometry.getAttribute(`uv`),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,i=new Float32Array(r);for(let a=0;a<r;a++){let r=1,o=3*a,s=3*a+1,c=3*a+2;e&&(o=e.getX(o),s=e.getX(s),c=e.getX(c)),n&&(r=n.getX(o)+n.getX(s)+n.getX(c)),j.a.fromBufferAttribute(t,o),j.b.fromBufferAttribute(t,s),j.c.fromBufferAttribute(t,c),r*=j.getArea(),i[a]=r}let a=new Float32Array(r),o=0;for(let e=0;e<r;e++)o+=i[e],a[e]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let i=this._sampleFaceIndex();return this._sampleFace(i,e,t,n,r)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=Math.ceil((n+r)/2);if(a===0||t[a-1]<=e&&t[a]>e){i=a;break}e<t[a]?r=a-1:n=a+1}return i}_sampleFace(e,t,n,r,i){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let s=this.indexAttribute,c=e*3,l=e*3+1,u=e*3+2;return s&&(c=s.getX(c),l=s.getX(l),u=s.getX(u)),j.a.fromBufferAttribute(this.positionAttribute,c),j.b.fromBufferAttribute(this.positionAttribute,l),j.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(j.a,a).addScaledVector(j.b,o).addScaledVector(j.c,1-(a+o)),n!==void 0&&(this.normalAttribute===void 0?j.getNormal(n):(j.a.fromBufferAttribute(this.normalAttribute,c),j.b.fromBufferAttribute(this.normalAttribute,l),j.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(j.a,a).addScaledVector(j.b,o).addScaledVector(j.c,1-(a+o)).normalize())),r!==void 0&&this.colorAttribute!==void 0&&(j.a.fromBufferAttribute(this.colorAttribute,c),j.b.fromBufferAttribute(this.colorAttribute,l),j.c.fromBufferAttribute(this.colorAttribute,u),M.set(0,0,0).addScaledVector(j.a,a).addScaledVector(j.b,o).addScaledVector(j.c,1-(a+o)),r.r=M.x,r.g=M.y,r.b=M.z),i!==void 0&&this.uvAttribute!==void 0&&(N.fromBufferAttribute(this.uvAttribute,c),P.fromBufferAttribute(this.uvAttribute,l),F.fromBufferAttribute(this.uvAttribute,u),i.set(0,0).addScaledVector(N,a).addScaledVector(P,o).addScaledVector(F,1-(a+o))),this}},L=.035,R=1.07;function z(e){let t=[];return e.traverse(e=>{e instanceof k&&e.material.isMeshStandardMaterial&&e.geometry.hasAttribute(`position`)&&t.push(e)}),t}var de=`
  float surfaceField(vec3 p, vec2 band) {
    float height = (p.y - band.x) / band.y;
    float noise = sin(p.x*24.0+p.z*19.0) * cos(p.y*21.0-p.x*9.0)
                + .35*sin(dot(p, vec3(59.0, 37.0, 43.0)));
    return clamp(.10 + .77*height + .17*p.x + .07*p.z + .085*noise, 0.0, 1.0);
  }
  float surfaceDither() {
    return fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
  }
`;function fe(e,t){let{x:n,y:r,z:i}=e,a=Math.sin(n*24+i*19)*Math.cos(r*21-n*9)+.35*Math.sin(n*59+r*37+i*43);return C.clamp(.1+.77*((r-t.bottom)/t.height)+.17*n+.07*i+.085*a,0,1)}function B(e,t,n,r){let i={value:r?R:-.07},a={value:-.07},o={value:0},s=new x().copy(e.matrixWorld).invert();for(let e of z(t)){let t=new x().multiplyMatrices(s,e.matrixWorld),r=e.material,c=r.clone(),l=r.onBeforeCompile,u=r.customProgramCacheKey();c.onBeforeCompile=(e,r)=>{l.call(c,e,r),Object.assign(e.uniforms,{uLocalSurface:{value:t},uSurfaceBand:{value:new D(n.bottom,n.height)},uSurfaceReveal:i,uSurfaceRelease:a,uPhotoMix:o}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 uLocalSurface;
varying vec3 vLocalSurface;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLocalSurface=(uLocalSurface*vec4(position,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vLocalSurface;
          uniform vec2 uSurfaceBand;
          uniform float uSurfaceReveal, uSurfaceRelease, uPhotoMix;
          ${de}`).replace(`#include <color_fragment>`,`#include <color_fragment>
          float surfaceRank=surfaceField(vLocalSurface,uSurfaceBand);
          float appear=uSurfaceReveal-surfaceRank;
          float disappear=uSurfaceRelease-surfaceRank;
          float coverage=smoothstep(-${L},${L},appear)*(1.0-smoothstep(-${L},${L},disappear));
          float dither=surfaceDither();
          if(coverage<=dither || dither<uPhotoMix) discard;
          float edge=1.0-smoothstep(.0,.055,min(abs(appear),abs(disappear)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.42,.375),edge*.21);`)},c.customProgramCacheKey=()=>u+`|home-surface`,e.material=c}return{reveal:i,release:a,photo:o}}function V(e,n,r,i,a){let o=new x().copy(e.matrixWorld).invert(),s=a,c=0,l=n.map(e=>{let n=new x().multiplyMatrices(o,e.matrixWorld),r=new I(e).setRandomGenerator(()=>t(s++)).build(),i=r.distribution;return c+=i[i.length-1]*Math.abs(n.determinant())**(2/3),{sampler:r,threshold:c,transform:n,normal:new b().getNormalMatrix(n),color:e.material.color}});if(c<=0)throw Error(`Product surface has no sampleable area`);return Array.from({length:i},(e,n)=>{let o=(n+t(a+n))/i*c,s=l.find(e=>e.threshold>=o)??l[l.length-1],u=new _,d=new _;return s.sampler.sample(u,d),u.applyMatrix4(s.transform),d.applyNormalMatrix(s.normal),{point:u,normal:d,color:s.color,field:fe(u,r)}})}function H(e,t){return Math.floor(e.field*18)-Math.floor(t.field*18)||Math.atan2(e.point.z,e.point.x)-Math.atan2(t.point.z,t.point.x)}function pe(e,n,r,i){n.sort(H),r.sort(H);let a=n.map((e,t)=>t).sort((e,n)=>t(e+i)-t(n+i)),o=new v,s=new w(1,1,1);o.index=s.index,o.setAttribute(`position`,s.attributes.position),o.setAttribute(`normal`,s.attributes.normal);let c=(e,t,n)=>{o.setAttribute(e,new ne(new Float32Array(a.flatMap(n)),t))};c(`aFrom`,3,e=>n[e].point.toArray()),c(`aTo`,3,e=>r[e].point.toArray()),c(`aNormal`,3,e=>n[e].normal.toArray()),c(`aFromColor`,3,e=>n[e].color.toArray()),c(`aToColor`,3,e=>r[e].color.toArray()),c(`aField`,3,e=>[n[e].field,r[e].field,t(i+e)]);let l={uArrival:{value:-1},uRelease:{value:-1},uBuild:{value:-1},uTravel:{value:0},uLightTheme:{value:0}},u=new A({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 aFrom, aTo, aNormal, aFromColor, aToColor, aField;
      uniform float uArrival, uRelease, uBuild, uTravel, uLightTheme;
      varying vec3 vTileColor; varying float vCoverage;
      void main() {
        float seed=aField.z;
        vec3 drift=aNormal*(.048+seed*.125)+vec3((seed-.5)*.10,.04*sin(seed*61.0),.035*cos(seed*37.0));
        vec3 point;
        float scale;
        if(uArrival>=0.0) {
          float delta=uArrival-aField.x;
          float landing=smoothstep(-.27,.045,delta);
          point=aFrom+drift*(1.0-landing);
          vCoverage=smoothstep(-.33,-.105,delta)*(1.0-smoothstep(.015,.145,delta));
          vTileColor=mix(aFromColor,vec3(.15,.17,.155),.58);
          scale=.94;
        } else {
          float loosen=smoothstep(-.087,.105,uRelease-aField.x);
          float land=smoothstep(-.13,.065,uBuild-aField.y);
          float travel=smoothstep(.04+seed*.17,.96,uTravel)*smoothstep(.02,.72,loosen);
          float air=loosen*(1.0-land);
          vec3 arc=drift*(.72+.64*sin(travel*3.14159));
          point=mix(aFrom,aTo,travel)+arc*air;
          vCoverage=smoothstep(0.0,.46,loosen)*(1.0-smoothstep(.27,1.0,land));
          vTileColor=mix(aFromColor,aToColor,travel);
          vTileColor=mix(vTileColor,vec3(.29,.30,.26),.20*sin(travel*3.14159));
          scale=.75+air*.43;
        }
        float angle=seed*6.283+uTravel*2.4;
        mat2 turn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        vec3 shape=position;
        shape.xy=turn*shape.xy;
        float size=(.007+seed*.011)*scale;
        shape*=vec3(1.25,.68,.40)*size;
        float light=.75+.23*abs(dot(normalize(normal),normalize(vec3(-.4,.7,.5))));
        vTileColor=max(vTileColor,vec3(.08,.10,.09))*light;
        vTileColor=mix(vTileColor,vec3(.39,.43,.38),.08+.06*(1.0-uLightTheme));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point+shape,1.0);
      }`,fragmentShader:`
      varying vec3 vTileColor; varying float vCoverage;
      void main(){
        if(vCoverage<.02) discard;
        gl_FragColor=vec4(vTileColor,vCoverage*.89);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new k(o,u);return d.frustumCulled=!1,d.visible=!1,e.add(d),{update(e,t,r,i,a){d.visible=e>=0||t>=0&&r<1.07,l.uArrival.value=e,l.uRelease.value=t,l.uBuild.value=r,l.uTravel.value=i,o.instanceCount=Math.ceil(n.length*a)},theme(e){l.uLightTheme.value=+!!e},dispose(){s.dispose()}}}async function me(){let e=new y,t=await Promise.allSettled([e.loadAsync(i.white.image.src),e.loadAsync(i.ivory.image.src)]),[n,r]=t;if(n.status!==`fulfilled`||r.status!==`fulfilled`){for(let e of t)e.status===`fulfilled`&&e.value.dispose();return null}for(let e of[n.value,r.value])e.colorSpace=T,e.anisotropy=4;return{basic:n.value,pro:r.value}}var U=[0,0,0,0];function W(e,t,n,r,i,a){let[o,s,c,l]=n.crop,u=c-o,d=l-s,f=new re(new Float32Array(12),3),ee=new ie(1,1);ee.setAttribute(`position`,f);let p={value:1},m={value:1},h={value:0},g=new A({uniforms:{uImage:{value:r},uPixels:{value:new D(n.image.width,n.image.height)},uCrop:{value:new E(o,s,c,l)},uSurfaceBand:{value:new D(i.bottom,i.height)},uSurfaceReveal:a.reveal,uSurfaceRelease:a.release,uPhotoMix:a.photo,uTickRect:{value:new E(...n.tick??U)},uSignedRect:{value:new E(...n.signed??U)},uTick:p,uSigned:m,uGlow:h},toneMapped:!1,transparent:!0,vertexShader:`
      varying vec2 vImageUv;
      varying vec3 vLocalSurface;
      void main() {
        vImageUv=uv;
        vLocalSurface=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,fragmentShader:`
      uniform sampler2D uImage;
      uniform vec2 uPixels,uSurfaceBand;
      uniform vec4 uCrop,uTickRect,uSignedRect;
      uniform float uSurfaceReveal,uSurfaceRelease,uPhotoMix,uTick,uSigned,uGlow;
      varying vec2 vImageUv;
      varying vec3 vLocalSurface;
      ${de}
      float insideRect(vec2 p,vec4 r) {
        if(r.z<=r.x) return 0.0;
        return smoothstep(r.x,r.x+2.0,p.x)*(1.0-smoothstep(r.z-2.0,r.z,p.x))
          *smoothstep(r.y,r.y+2.0,p.y)*(1.0-smoothstep(r.w-2.0,r.w,p.y));
      }
      void main() {
        vec2 pixels=mix(uCrop.xy,uCrop.zw,vec2(vImageUv.x,1.0-vImageUv.y));
        vec4 ink=texture2D(uImage,vec2(pixels.x/uPixels.x,1.0-pixels.y/uPixels.y));
        float rank=surfaceField(vLocalSurface,uSurfaceBand);
        float appear=uSurfaceReveal-rank, disappear=uSurfaceRelease-rank;
        float coverage=smoothstep(-${L},${L},appear)*(1.0-smoothstep(-${L},${L},disappear));
        float dither=surfaceDither();
        if(dither>=uPhotoMix || dither>=coverage || ink.a<=.003) discard;
        float atTick=insideRect(pixels,uTickRect), atSigned=insideRect(pixels,uSignedRect);
        float peak=max(ink.r,max(ink.g,ink.b));
        float glyph=smoothstep(.038,.15,peak);
        float hide=max(atTick*(1.0-uTick),atSigned*(1.0-uSigned));
        ink.rgb=mix(ink.rgb,min(ink.rgb,vec3(.015)),hide*glyph);
        ink.rgb+=vec3(.21,.32,.24)*max(atTick,atSigned)*uGlow;
        float edge=1.0-smoothstep(0.0,.055,min(abs(appear),abs(disappear)));
        ink.rgb=mix(ink.rgb,vec3(.36,.42,.375),edge*.21);
        gl_FragColor=vec4(ink.rgb,ink.a);
        #include <colorspace_fragment>
      }`}),v=new k(ee,g);return v.name=`Supplied photograph · ${t.parent?.name??`SITAS`}`,v.frustumCulled=!1,e.add(v),{align(n,r=t){let i=new O,a=new _,o=new D;for(let e of z(r)){let t=e.geometry.attributes.position;for(let r=0;r<t.count;r++)a.fromBufferAttribute(t,r).applyMatrix4(e.matrixWorld).project(n),i.expandByPoint(o.set(a.x,a.y))}let s=i.getCenter(o),c=(i.max.y-i.min.y)/n.aspect*(u/d),l=new ae().setFromObject(r,!0).getCenter(a).project(n).z,ee=new x().copy(e.matrixWorld).invert(),p=s.x-c/2,m=s.x+c/2,[h,g]=[i.min.y,i.max.y];[[p,g],[m,g],[p,h],[m,h]].forEach(([e,t],r)=>{a.set(e,t,l).unproject(n).applyMatrix4(ee),f.setXYZ(r,a.x,a.y,a.z)}),f.needsUpdate=!0},show(e){v.visible=e},illuminate(e,t,n){p.value=e,m.value=t,h.value=n}}}var he=new URL(`/sitas.verisci/assets/basic-home-Dv3TS2HL.glb`,``+import.meta.url).href,ge=2e3,_e=new _(-2.18,1.02,2.43),G=new _().crossVectors(new _(0,1,0),_e).normalize(),K=new _().crossVectors(_e,G).normalize(),ve=14;async function ye(e,t){let n=e.parser.json,r=n.extensions.KHR_materials_variants.variants.findIndex(e=>e.name===t);if(r<0)throw Error(`Missing SITAS material variant: `+t);let i=e.scene.clone(!0),a=z(e.scene),o=z(i);return await Promise.all(a.map(async(t,i)=>{let a=e.parser.associations.get(t);if(a?.meshes==null)return;let s=n.meshes[a.meshes].primitives[a.primitives??0].extensions?.KHR_materials_variants?.mappings.find(e=>e.variants.includes(r));s&&(o[i].material=await e.parser.getDependency(`material`,s.material),e.parser.assignFinalMaterial(o[i]))})),i}function be(e){e.getObjectByProperty(`name`,`Pro_Detached_Optical_Adapter_Ring`)?.removeFromParent()}function xe(e){let t=new O,n=new _,r=new D;for(let i of z(e)){let e=i.geometry.attributes.position;for(let a=0;a<e.count;a++)n.fromBufferAttribute(e,a).applyMatrix4(i.matrixWorld),t.expandByPoint(r.set(n.dot(G),n.dot(K)))}return t}function Se(e,t){let n=xe(e),r=(t.max.y-t.min.y)/(n.max.y-n.min.y),i=t.getCenter(new D).x,a=n.getCenter(new D).x;e.scale.multiplyScalar(r),e.position.multiplyScalar(r).addScaledVector(G,i-a*r).addScaledVector(K,t.min.y-n.min.y*r)}function Ce(e){let t=[],n=[],r=[];for(let i of z(e)){let e=i.name,a=/Green_Signature_Mark/.test(e)?t:/Display_SIGNED/.test(e)?n:void 0;a&&(i.material.transparent=!0,i.material.depthWrite=!1,a.push(i.material)),/Display_Cover_Glass/.test(e)&&r.push(i.material)}if(!t.length||!n.length||!r.length)throw Error(`Missing SITAS Pro screen components`);return e=>{for(let t of r)t.emissive.setRGB(.2,.29,.24),t.emissiveIntensity=l(e,...f.glass)*.06;for(let n of t)n.opacity=l(e,...f.tick);for(let t of n)t.opacity=l(e,...f.signed)}}async function q(t,v){let{scene:y,camera:b,rim:x}=t,S=v===`introduce`,ne=S?0:d;async function w(e){return S?se(e,await(await n(e)).arrayBuffer()):se(e)}let[T,E,re,O]=await Promise.all([w(S?h.assembly:he),w(g),S?n(e.samples).then(e=>new Response(e)):oe(e.samples),me()]),[ie,k]=await Promise.all([ye(T,`Black Edition`),ye(E,`B_GraphiteBody_IvoryCrown`)]),A=new te,j=new te,M=new te;A.name=`White Basic → ivory-body Pro`,j.name=`Black Basic → graphite-body Pro`,y.add(A,j,M);let N=ce(A,T.scene),P=ce(j,ie);be(E.scene),be(k);let F=ce(A,E.scene),I=ce(j,k),L=le(M),de=le(A),fe=le(j),H=await ue({...t,scene:M},{model:T,samples:re,root:N,shadow:L,softOrigin:S,terminalCenter:S?o.exploded:void 0});H.seekAssembly(1),y.updateMatrixWorld(!0);let U=new ae().setFromObject(N,!0),q=U.getCenter(new _),we=xe(N),Te=we.getCenter(new D);q.addScaledVector(G,Te.x-q.dot(G)),q.addScaledVector(K,Te.y-q.dot(K));let J={bottom:U.min.y,height:U.getSize(new _).y};for(let e of[F,I])Se(e,we);for(let e of[de,fe])e.scale.set(.61,.57,1),e.position.set(q.x,U.min.y-.012,q.z);y.updateMatrixWorld(!0);let Ee=/Outer_Housing|Exterior_Cover|Display_Glass|Switch_Face|Switch_Metal_Body|Button_Face|Button_Metal_Body|Flush_Cover_Inserts/,De=pe(A,V(A,z(N).filter(e=>Ee.test(e.name)),J,ge,381),V(A,z(F),J,ge,1169),441),Oe=pe(j,V(j,z(P).filter(e=>Ee.test(e.name)),J,ge,521),V(j,z(I),J,ge,1559),795),Y=B(A,N,J,!0),ke=B(j,P,J,!1),Ae=B(A,F,J,!1),je=B(j,I,J,!1),Me=[Ce(F),Ce(I)],X=O?{white:W(A,N,i.white,O.basic,J,Y),black:W(j,P,i.black,O.basic,J,ke),ivory:W(A,F,i.ivory,O.pro,J,Ae),graphite:W(j,I,i.graphite,O.pro,J,je)}:null;H.seekAssembly(0);let Ne=new _(...o.exploded),Pe=new _(...o.offset),Fe=new _,Ie=new _,Le=new _,Re=new _,ze=new _,Be=new _,Z=-1,Ve=-1,Q=!1;function $(e){let t=!(b.aspect>=1.6&&window.innerHeight<=520)&&(S?b.aspect<=1||window.innerWidth<=700:b.aspect<=1.25||window.innerWidth<=900),n=S&&b.aspect<=.75,r=n?1-l(window.innerHeight,580,760):0,i=n?1.49+.22*r:1.72,a=t?Math.max(i,b.aspect*2.06):Math.max(3.42,b.aspect*2.1),s=a/b.aspect,c=s/(2*Math.tan(C.degToRad(ve/2))),u=l(e,...p.framing),d=n?-.07-.12*r:S?-.135:.12,f=t?s*d:.025;Fe.copy(q).addScaledVector(K,f),Le.copy(Fe).addScaledVector(_e,c/_e.length()),Ie.copy(Ne).addScaledVector(Pe,1.25*Math.max(1,.9/b.aspect)),b.position.copy(Ie).lerp(Le,u),Re.copy(Ne).lerp(Fe,u),b.fov=C.lerp(o.fov,ve,u),b.userData.focus=Re,b.lookAt(Re),b.updateProjectionMatrix(),b.updateMatrixWorld(),ze.copy(G).multiplyScalar(a*(t?-.24:.047)),Be.copy(G).multiplyScalar(a*(t?.24:.292)),A.position.copy(ze).multiplyScalar(u),j.position.copy(Be)}function He(){X&&(H.seekAssembly(1),$(r),y.updateMatrixWorld(!0),X.white.align(b),X.black.align(b),X.ivory.align(b,S?N:F),X.graphite.align(b,S?P:I),H.seekAssembly(Math.max(0,Ve))),$(ne),H.resize?.(),$(Math.max(ne,Z))}return He(),{resize:He,theme(e){Q=e===`light`,H.theme?.(e),De.theme(Q),Oe.theme(Q)},update(e,t,n=t){let i=S?e:m(e);$(i);let o=s(i,...p.assembly);if(o!==Ve&&(H.seekAssembly(o),Ve=o),i<.3)S&&H.origin(Math.sin(Math.PI*s(i,...p.origin))**2),H.update(u(i,a),t);else{if(Z<.3&&H.update(1,t),S){let[e,t,n,r]=p.whiteDetail;(i>=e&&i<=r||Z>=e&&Z<=r)&&H.residue(l(i,e,t)*(1-l(i,n,r)),s(i,e,r))}N.visible=!0}let d=S?ee(i):c(i),h=s(d,...f.black),g=l(d,...f.release),_=l(d,...f.assemble),v=s(d,...f.transfer),y=-.07+(R+.07)*_,b=-.07+(R+.07)*g,te=-.07+(R+.07)*l(d,...f.black),ne=Math.min(y,b-.028),C=_>=1?R:ne;Y.release.value=ke.release.value=b,ke.reveal.value=te,Ae.reveal.value=je.reveal.value=C;let w=i>=r;P.visible=w&&h>0&&g<1,i>=.3&&(N.visible=g<1),F.visible=I.visible=w&&_>0;for(let e of Me)e(d);if(X){Y.photo.value=l(i,r,.525),ke.photo.value=Ae.photo.value=je.photo.value=1,X.white.show(Y.photo.value>0&&N.visible),X.black.show(P.visible),X.ivory.show(F.visible),X.graphite.show(I.visible);let e=l(d,...f.tick),t=l(d,...f.signed),n=l(d,...f.glass)*(1-t)*.055;X.ivory.illuminate(e,t,n),X.graphite.illuminate(e,t,n),N.visible=N.visible&&Y.photo.value<1,P.visible=F.visible=I.visible=!1}let T=w?n:0;De.update(-1,b,C,v,T),Oe.update(h>0&&h<1?h*1.12:-1,b,C,v,T);let E=l(i,.455,.5);S&&(L.position.z=.44*(1-l(i,...p.framing))),de.material.opacity=.46*E,fe.material.opacity=.46*l(d,.16,.3),i>=.3&&(L.material.opacity=.55*(1-E)),x.intensity=(S?Q?1.5:2.2:Q?1.55:2.35)+.18*E,Z=i},dispose(){H.dispose?.(),De.dispose(),Oe.dispose(),O?.basic.dispose(),O?.pro.dispose()}}}function we(e){return q(e,`home`)}function Te(e){return q(e,`introduce`)}export{we as homeScene,Te as introduceScene};