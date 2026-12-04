import{c as e}from"./terminalGrid-BEv6PGTX.js";import{S as t,l as n,q as r,u as i}from"./three.module-BLyoPg6G.js";import{asset as a,model as o,ramp as s,rig as c,studioShadow as l}from"./stage-BMpDGhbb.js";var u=[`roughness`,`metalness`,`clearcoat`,`clearcoatRoughness`,`ior`,`specularIntensity`,`anisotropy`,`anisotropyRotation`];function d(e,t){e.current.color.copy(e.srgbStart).lerp(e.srgbEnd,t).convertSRGBToLinear(),e.current.emissive.copy(e.initial.emissive).lerp(e.target.emissive,t);for(let n of u){let r=e.initial[n],i=e.target[n];typeof r==`number`&&typeof i==`number`&&(e.current[n]=r+(i-r)*t)}}function f(e,t,n){e.side=2,e.onBeforeCompile=e=>{e.uniforms.uProgress=t,e.uniforms.uDensity=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

      uniform float uProgress;
      uniform float uDensity;
      attribute vec3 aOrigin;
      attribute vec3 aTravel;
      attribute vec4 aRotation;
      attribute vec3 aFragment;
      varying float vWall;
      varying float vApart;
      float interval(float a,float b,float x){return smoothstep(a,b,x);}
      vec3 spin(vec3 v,vec3 axis,float angle){
        return v*cos(angle)+cross(axis,v)*sin(angle)+axis*dot(axis,v)*(1.0-cos(angle));
      }`).replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        float delay=aFragment.x;
        float apart=interval(.155+delay,.44+delay*.45,uProgress)
                   *(1.0-interval(.56+delay*.38,.91+delay*.30,uProgress))
                   *step(aFragment.y,uDensity);
        vWall=aFragment.z;
        vApart=apart;
        objectNormal=spin(objectNormal,aRotation.xyz,aRotation.w*apart);`).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vec3 off=aTravel*apart;
        off.y += sin(3.14159*apart)*length(aTravel)*.22;
        transformed=aOrigin+spin(position-aOrigin,aRotation.xyz,aRotation.w*apart)+off;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vWall;
varying float vApart;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if(vWall>.5 && vApart<.025) discard;
        diffuseColor.rgb*=mix(1.0,.79,vWall);`)},e.customProgramCacheKey=()=>`sitas-cad-fragments`}function p(e,t,r){let a=r.reduce((e,t)=>e+t.vertices,0),o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*4),d=new Float32Array(a*3),f=[],p=[];for(let n of r.toSorted((e,t)=>e.rank-t.rank))for(let r=n.start;r<n.start+n.vertices;r+=3)(e[r*t+6]>.5?p:f).push({item:n,vertex:r});let m=[{rank:0,count:f.length*3}];for(let{item:e}of p){let t=m[m.length-1];t.rank===e.rank?t.count+=3:m.push({rank:e.rank,count:t.count+3})}let h=0;for(let{item:n,vertex:r}of[...f,...p])for(let i=r;i<r+3;i++,h++){let r=i*t;for(let t=0;t<3;t++)o[h*3+t]=e[r+t],s[h*3+t]=e[r+3+t],c[h*3+t]=n.origin[t],l[h*3+t]=n.float[t]-n.end[t],u[h*4+t]=n.axis[t];u[h*4+3]=n.angle,d[h*3]=n.delay,d[h*3+1]=n.rank,d[h*3+2]=e[r+6]}let g=new i;return g.setAttribute(`position`,new n(o,3)),g.setAttribute(`normal`,new n(s,3)),g.setAttribute(`aOrigin`,new n(c,3)),g.setAttribute(`aTravel`,new n(l,3)),g.setAttribute(`aRotation`,new n(u,4)),g.setAttribute(`aFragment`,new n(d,3)),{geometry:g,ranges:m}}async function m({scene:n},i={}){let[u,m,h,g]=await Promise.all([i.white??o(e.white).then(e=>c(n,e.scene)),i.black??o(e.black).then(e=>c(n,e.scene)),i.metadata??a(e.fragments),i.vertices??a(e.vertices)]),[_,v]=await Promise.all([h.json(),g.arrayBuffer()]),y=new Uint8Array(v,0,2),b=y[0]===31&&y[1]===139?await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():v,x=new Float32Array(b),S=new Map;for(let e of _.chunks){let t=S.get(e.component)??[];t.push(e),S.set(e.component,t)}let C=new t;c(n,C);let w=i.shadow??l(n),T={value:0},E={value:1},D=[],O=[],k=[],A=new Set,j=new Map;u.traverse(e=>{e instanceof r&&j.set(e.name,e)});for(let[e,t]of j){let n=m.getObjectByName(e);if(!(n instanceof r)||Array.isArray(t.material)||Array.isArray(n.material))throw Error(`Material handoff mismatch: ${e}`);let i=t.material.clone(),a=t.material,o=n.material;A.add(a),t.material=i;let s=a.color.clone().convertLinearToSRGB(),c=o.color.clone().convertLinearToSRGB();k.push({initial:a,target:o,current:i,srgbStart:s,srgbEnd:c});let l=S.get(e);if(!l)continue;let u=a.clone();f(u,T,E),k.push({initial:a,target:o,current:u,srgbStart:s,srgbEnd:c});let d=p(x,_.stride,l);O.push(d);let h=new r(d.geometry,u);h.frustumCulled=!1,C.add(h),D.push(t)}if(D.length!==S.size)throw Error(`Fragment geometry does not match the shell model`);let M=-1;return{update(e,t){if(T.value=e,E.value=t,t!==M){for(let{geometry:e,ranges:n}of O){let r=n.findLast(e=>e.rank<=t)??n[0];e.setDrawRange(0,r.count)}M=t}let n=e>=.147,r=e>=.97;u.visible=!r,m.visible=r,C.visible=n&&!r;for(let e of D)e.visible=!n;let a=i.colorProgress?.(e)??s(.32,.76,e);for(let e of k)d(e,a);w.material.opacity=.48+.1*s(.2,.45,e)*(1-s(.66,.93,e))},dispose(){for(let e of A)e.dispose()}}}export{m as fragments};