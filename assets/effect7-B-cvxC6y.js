import"./modulepreload-polyfill-B5Qt9EMX.js";import{S as L,V as W,e as k,W as B,T as j,k as G,M as E,A as U,a as H,i as I,h as Y,B as P,F as S,g as D,C as V}from"./three.module-BS1B3NZB.js";import{g as X}from"./index-DDlvirwQ.js";import{G as q}from"./GLTFLoader-C6mNuhKw.js";var Z=`uniform vec2 uResolution;
uniform float uSize;
uniform float uProgress;
attribute vec3 aPositionTarget;
attribute vec3 aConePosition;
attribute float aTimeMultiplier;
attribute vec3 color;
varying vec3 vColor;

float remap(float x, float a, float b, float c, float d){
  return c + (x - a) * (d - c) / (b - a);
}
void main(){
    float progress = uProgress*aTimeMultiplier;
    vec3 mixedPosition;

    if(progress < 0.2) {
        float local_1 = remap(progress, 0.0, 0.2, 0.0, 1.0);
        mixedPosition = mix(aConePosition, position, local_1);
    }
    else if(progress < 0.35)  {
        mixedPosition = position;
    }
    else if(progress < 0.5)  {
       float local_2 = remap(progress, 0.0, 0.5, 0.0, 1.0);
        mixedPosition = mix( position, aPositionTarget, local_2);
    }
    else if(progress < 0.85) {
        mixedPosition = aPositionTarget;
    }
    else {
        float local_3 = remap(progress, 0.87, 1.0, 0.0, 1.0);
        mixedPosition = mix(aPositionTarget, aConePosition, local_3);
    }

    vec4 modelPosition = modelMatrix * vec4(mixedPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;

    gl_PointSize = uSize * uResolution.y;
    gl_PointSize *= (1.0 / - viewPosition.z);

    
    if(gl_PointSize < 1.0) {
        gl_Position = vec4(9999.9, 9999.9, 9999.9, 1.0);
    }

    vColor = color;

    if(progress < 0.15) {
        float fadeIn = remap(progress, 0.0, 0.4, 0.0, 1.0);
        gl_PointSize *= fadeIn;
    }
    
    
    
    

}`,J=`varying vec3 vColor;
void main(){
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float alpha = 0.05 / d - 0.05*2.0;
    gl_FragColor = vec4(vColor, alpha);
}`;const K="/my-effects-repo/assets/baked-B-Si6MFP.jpg",N="/my-effects-repo/assets/gost-CcP_lWF4.glb",O="/my-effects-repo/assets/text-DpWascD8.glb",Q=document.querySelector(".myeffect-webgl"),m=new L,e={width:window.innerWidth,height:window.innerHeight,pixelRatio:Math.min(window.devicePixelRatio,2)};e.resolution=new W(e.width*e.pixelRatio,e.height*e.pixelRatio);const p=new k(25,e.width/e.height,.1,1e3);p.position.set(0,0,6);m.add(p);const d=new B({canvas:Q,antialias:!0});d.setSize(e.width,e.height);d.setPixelRatio(e.pixelRatio);d.setClearColor(0,1);const $=new j,M=$.load(K);M.flipY=!1;M.colorSpace=G;const ee=new E({map:M}),y=new q;let i,C,h;y.load(N,n=>{i=n.scene,C=n.animations,h=new U(i),C.forEach(r=>{h.clipAction(r).play()}),i.traverse(r=>{r.isMesh&&(r.material=ee)}),i.position.set(0,0,-20),i.rotation.set(.17,-.25,0)});let x=0,b=0;window.addEventListener("pointermove",n=>{x=n.clientX/window.innerWidth*2-1,b=-(n.clientY/window.innerHeight)*2+1,i&&(i.position.x+=(x*5-i.position.x)*.1,i.position.y+=(b*5-i.position.y)*.1,i.rotation.y+=(x-i.rotation.y)*.1,i.rotation.x+=(-b-i.rotation.x)*.1)});const te=e.resolution.y>e.resolution.x?-5:1,oe=e.width>600?.05:.1;let g=null;y.load(O,n=>{const l=n.scene.children.map(t=>t.geometry.attributes.position.array),a=l.map(t=>t.length/3),o=Math.max(...a),u=new Float32Array(o),s=new Float32Array(o*3);for(let t=0;t<o;t++){const v=Math.random();v<.33?(s[t*3]=Math.random(),s[t*3+1]=.1,s[t*3+2]=.1):v<.66?(s[t*3]=.1,s[t*3+1]=.1,s[t*3+2]=Math.random()):(s[t*3]=1,s[t*3+1]=1,s[t*3+2]=1),u[t]=1+Math.random()}const w=l.map(t=>t.length/3<o?ie(t,o):t),f=new H({vertexShader:Z,fragmentShader:J,uniforms:{uSize:{value:oe},uResolution:{value:e.resolution},uProgress:{value:0}},blending:I,transparent:!0,depthWrite:!1}),c=new Y,z=new P(w[0],3),A=new P(w[1],3),F=new P(w[2],3);c.setAttribute("position",z),c.setAttribute("aPositionTarget",A),c.setAttribute("aConePosition",F),c.setAttribute("aTimeMultiplier",new S(u,1)),c.setAttribute("color",new S(s,3)),g=new D(c,f),g.position.z=te,m.add(g),X.to(f.uniforms.uProgress,{value:1,duration:6,ease:"linear",onUpdate:()=>{const t=f.uniforms.uProgress.value;t>.8&&i&&(i.visible=!1,m.add(i)),i&&t>.8&&(i.visible=!0)},onComplete:()=>{m.remove(g),c.dispose(),f.dispose()}})});function ie(n,r){let l=n.length/3,a=new Float32Array(r*3);for(let o=0;o<l;o++)a[o*3]=n[o*3],a[o*3+1]=n[o*3+1],a[o*3+2]=n[o*3+2];for(let o=l;o<r;o++){let u=Math.floor(Math.random()*l);a[o*3]=n[u*3],a[o*3+1]=n[u*3+1],a[o*3+2]=n[u*3+2]}return a}function T(){e.width=window.innerWidth,e.height=window.innerHeight,e.pixelRatio=Math.min(window.devicePixelRatio,2),e.resolution.set(e.width*e.pixelRatio,e.height*e.pixelRatio),p.aspect=e.width/e.height,p.updateProjectionMatrix(),d.setSize(e.width,e.height),d.setPixelRatio(e.pixelRatio)}const ne=new V;let R=0,_;const se=()=>{const n=ne.getElapsedTime();_=n-R,R=n,h&&h.update(_),d.render(m,p)},ae=()=>{d.setAnimationLoop(se)};ae();T();window.addEventListener("resize",T);
