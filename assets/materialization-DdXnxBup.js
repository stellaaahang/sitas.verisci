import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./terminalGrid-BEv6PGTX.js";import{At as c,E as l,I as u,J as ee,L as d,P as te,T as f,W as ne,d as p,i as re,l as ie,m,ot as ae,q as h,r as oe,u as se,v as g,vt as ce}from"./three.module-BLyoPg6G.js";import{MODEL_LIFT as le,asset as ue,cameraBasis as _,clamp as v,mix as y,model as de,ramp as b,rig as fe,studioShadow as pe}from"./stage-BMpDGhbb.js";var x=6;function me(){let e=document.createElement(`canvas`);e.width=888,e.height=168;let t=e.getContext(`2d`);if(!t)throw Error(`Could not create glyph atlas`);t.font=`500 22px "JetBrains Mono", ui-monospace, monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#fff`,a.forEach((e,n)=>t.fillText(e,(n%x+.5)*148,(Math.floor(n/x)+.5)*42));let n=new p(e);return n.flipY=!1,n.generateMipmaps=!1,n.minFilter=d,n}function he(e,t){e.traverse(e=>{if(!(e instanceof h))return;let n=e.material;n.isMeshStandardMaterial&&!n.userData.surfaceSeal&&(n.userData.surfaceSeal=!0,n.onBeforeCompile=e=>{e.uniforms.uReveal=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSeal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSeal=(modelMatrix*vec4(position,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vSeal;
          uniform float uReveal;
          float grain(vec3 p){return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453);}`).replace(`#include <color_fragment>`,`#include <color_fragment>
          float boundary=clamp(0.14+vSeal.y*.38+vSeal.z*.16,0.06,0.84)
                        + grain(floor(vSeal*250.0))*.25;
          if(uReveal<1.0 && boundary>uReveal) discard;
          float crest=(1.0-step(.055,uReveal-boundary))*step(.001,1.0-uReveal);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.48,.40),crest*.46);`)},n.customProgramCacheKey=()=>`sitas-surface-seal`)})}async function ge({scene:a,camera:d},p={}){let[x,ge]=await Promise.all([p.model??de(t.assembly),p.samples??ue(t.samples)]),S=await ge.json(),C=oe.findByName(x.animations,S.clip);if(!C)throw Error(`Assemble_Optimized clip was not found`);let w=new re(x.scene),T=w.clipAction(C);T.play(),T.paused=!0;let E=e=>{T.time=C.duration*v(e),w.update(0)};E(0);for(let[e,t]of Object.entries(S.pose)){let n=x.scene.getObjectByName(e);if(!n||n.position.distanceTo(new c(...t))>1e-6)throw Error(`Point-cloud handoff position mismatch: ${e}`)}let _e=x.scene.clone(!0),D=new ee({color:`#9ebcaf`,transparent:!0,opacity:0,depthWrite:!1});_e.traverse(e=>{e instanceof h&&(e.material=D)});let ve=fe(a,_e),ye=p.root??fe(a,x.scene),O={value:0};he(x.scene,O);let k=p.shadow??pe(a);k.position.z=.44;let A=S.groups.reduce((e,t)=>e+t.surface.length/3,0),j=new l,M=new ae(1,1);j.index=M.index,j.attributes={...M.attributes};let N=new Float32Array(A*3),be=new Float32Array(A*3),xe=new Float32Array(A*3),P=new Float32Array(A*3),F=new Float32Array(A),I=new Float32Array(A*3),L=new Float32Array(A*2),R=new Float32Array(A*2),Se=new f(N,3).setUsage(g),Ce=new f(L,2).setUsage(g);j.setAttribute(`aCenter`,Se),j.setAttribute(`aAppearance`,Ce),j.setAttribute(`aInfo`,new f(I,3)),j.instanceCount=A;for(let e=0;e<A;e++){let t=S.groups[e%S.groups.length],n=Math.floor(e/S.groups.length)*3;for(let r=0;r<3;r++)be[e*3+r]=t.surface[n+r]*10+(r===1?le:0),xe[e*3+r]=t.outline[n+r]*10+(r===1?le:0);R[e*2]=i(e),R[e*2+1]=o(e),F[e]=e%S.groups.length,I[e*3]=r(e),I[e*3+1]=s(e+6e3),I[e*3+2]=s(e+7e3)}let we=me(),Te={value:new m(`#789083`)},Ee={value:0},z={value:0},De=new ce({uniforms:{atlas:{value:we},ink:Te,cloud:Ee,originMotion:z,softOrigin:{value:p.softOrigin===!0}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 aCenter;
      attribute vec3 aInfo;
      attribute vec2 aAppearance;
      uniform float cloud;
      uniform float originMotion;
      uniform bool softOrigin;
      varying vec2 vUv;
      varying vec2 vTile;
      varying vec2 vAlternate;
      varying float vGlyphMix;
      varying float vAlpha;
      varying float vKind;
      vec2 tileFor(float index){return vec2(mod(index,6.0),floor(index/6.0));}
      void main(){
        vUv=uv;
        float digit=aInfo.x;
        vAlternate=vec2(0.0);
        vGlyphMix=0.0;
        if(digit<6.0 && aInfo.z>.91 && originMotion>0.0){
          if(softOrigin){
            float threshold=.13+.38*aInfo.y;
            vAlternate=tileFor(mod(digit+1.0+floor(aInfo.y*4.0),6.0));
            vGlyphMix=smoothstep(threshold,threshold+.28,originMotion);
          }else{
            digit=mod(digit+floor(originMotion*3.0+aInfo.y),6.0);
          }
        }
        vTile=tileFor(digit);
        vAlpha=aAppearance.y;
        if(softOrigin) vAlpha*=1.0+originMotion*.16*(aInfo.y-.5);
        vKind=aInfo.z;
        vec4 mv=modelViewMatrix*vec4(aCenter,1.0);
        vec2 dim=mix(vec2(3.30,1.0),vec2(1.0),cloud);
        mv.xy+=position.xy*dim*aAppearance.x;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform sampler2D atlas;
      uniform vec3 ink;
      uniform float cloud;
      varying vec2 vUv;
      varying vec2 vTile;
      varying vec2 vAlternate;
      varying float vGlyphMix;
      varying float vAlpha;
      varying float vKind;
      void main(){
        vec2 glyph=vec2(vUv.x,1.0-vUv.y);
        float text=texture2D(atlas,(vTile+glyph)/vec2(6.0,4.0)).a;
        if(vGlyphMix>.001){
          float alternate=texture2D(atlas,(vAlternate+glyph)/vec2(6.0,4.0)).a;
          text=mix(text,alternate,vGlyphMix);
        }
        float dotMask=1.0-smoothstep(.18,.47,length(vUv-.5));
        float a=mix(text,dotMask,cloud)*vAlpha;
        if(a<.018) discard;
        gl_FragColor=vec4(mix(ink,ink*1.22,vKind*.44),a);
        #include <colorspace_fragment>
      }`}),B=new h(j,De);B.frustumCulled=!1,a.add(B);let V=new Float32Array(1098),H=new se,U=new ie(V,3).setUsage(g);H.setAttribute(`position`,U);let W=new Float32Array(1098);H.setAttribute(`color`,new ie(W,3).setUsage(g));let G=new te({vertexColors:!0,transparent:!0,opacity:.32,depthWrite:!1}),K=new u(H,G);K.frustumCulled=!1,a.add(K);let q=new c,J=new c,Oe=1,Y=1,X=_(d),Z=p.terminalCenter?new c(...p.terminalCenter):d.userData.focus.clone(),ke=p.terminalCenter?1.01:.993,Ae=new m(`#94a59b`);function Q(e,t,n){return n.copy(Z).addScaledVector(X.right,e*Oe).addScaledVector(X.up,t*Y)}function je(){X=_(d),Y=d.position.distanceTo(Z)*Math.tan(ne.degToRad(d.fov/2)),Oe=Y*d.aspect;for(let e=0;e<A;e++)Q(R[e*2],R[e*2+1],q).toArray(P,e*3)}je();function $(e,t,n,r){let i=e*3,a=I[i+1]*.15+F[e]*.011,o=b(.12+a*.43,.47+a,t),s=b(.48+a*.26,.73+a*.36,t),c=b(.045,.34,t)*.18,l=Math.sin(Math.PI*o)*(.14+I[i+2]*.3),u=Math.sin(Math.PI*2*o)*.025;for(let e=0;e<3;e++){let t=P[i+e],a=y(xe[i+e],be[i+e],s);n[r+e]=y(y(t,Z.getComponent(e),c),a,o)+X.up.getComponent(e)*l+X.back.getComponent(e)*l*.54+X.right.getComponent(e)*u}}return{resize:je,seekAssembly:E,clipSeconds:C.duration,origin(e){z.value=e},residue(e,t){B.visible=!1,K.visible=!0;let n=d.userData.focus,r=_(d),i=d.position.distanceTo(n)*Math.tan(ne.degToRad(d.fov/2)),a=i*d.aspect,o=d.aspect<.8?.46:1;for(let c=0;c<6;c++){let l=c<2,u=l?-1:1,ee=l?.65-c*.16:.48-(c-2)*.31,d=o*(.06+.19*s(c+530))*Math.sqrt(e),te=u*(.89+.08*t+.04*s(c+823));J.copy(n).addScaledVector(r.up,ee*i).addScaledVector(r.right,te*a),J.toArray(V,c*6),J.addScaledVector(r.right,-u*d*a).toArray(V,c*6+3)}H.setDrawRange(0,12),U.needsUpdate=!0,G.opacity=.24*e},theme(e){Te.value.set(n[e].glyph),D.color.set(e===`light`?`#486856`:`#9ebcaf`),Ae.set(n[e].rule);for(let e=0;e<W.length;e+=6){let t=e<120?.78:.67+s(e)*.3,n=Ae.clone().multiplyScalar(t);n.toArray(W,e),n.clone().multiplyScalar(e<120?1:.35).toArray(W,e+3)}H.attributes.color.needsUpdate=!0},update(t,n){let r=Math.max(1,Math.round(A*n));j.instanceCount=r;let i=b(.44,.64,t),a=b(.75,.986,t),o=b(.135,.24,t)*(1-b(.59,.87,t));if(Ee.value=i,B.visible=t<.998,K.visible=t<.91,t>=.998)O.value=1,ye.visible=!0,ve.visible=!1,k.material.opacity=.55;else{for(let e=0;e<r&&B.visible;e++){$(e,t,N,e*3);let n=e<780?.47+I[e*3+2]*.39:0,r=b(.11,.4,t),o=y(.05,.02,b(.09,.47,t));L[e*2]=y(o,.009+.004*I[e*3+1],i);let s=e<780?1:b(.3,.51,t);L[e*2+1]=y(n,.4+I[e*3+2]*.47,r)*(1-a)*s}Se.needsUpdate=!0,Ce.needsUpdate=!0;for(let n=0;n<20;n++){let i=y(ke,.007,b(.09,.46,t)),a=e(n),o=n*13%Math.max(1,r),s=Math.sin(z.value*Math.PI*2)*.01*Math.cos(n*1.2);Q(-i+s,a,q).toArray(V,n*6),Q(i+s,a,q).toArray(V,n*6+3);let c=b(.16,.45,t);if(c>0){$(o,t,N,o*3);for(let e=0;e<3;e++)V[n*6+e]=y(V[n*6+e],N[o*3+e],c),V[n*6+3+e]=y(V[n*6+3+e],N[o*3+e],c)}}for(let e=0;e<163;e++){let n=(e*37+9)%r,i=(e+20)*6;$(n,t,V,i),$(n,v(t-(.019+s(e)*.038)*o),V,i+3)}H.setDrawRange(0,(20+Math.ceil(163*n))*2),U.needsUpdate=!0,G.opacity=.26*(1-b(.65,.91,t)),O.value=b(.62,.96,t),ye.visible=t>=.64,D.opacity=.2*b(.58,.69,t)*(1-b(.75,.89,t)),ve.visible=D.opacity>.005,k.material.opacity=.55*b(.56,.9,t)}},dispose(){we.dispose(),M.dispose(),w.stopAllAction(),w.uncacheRoot(x.scene)}}}export{ge as materialization};