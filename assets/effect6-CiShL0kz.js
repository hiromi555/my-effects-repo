import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as M,S as D,W as G,e as H,R as V,b as X,P as R,M as q,f as O,d as Z,T as J,B as z,a as _,g as L,h as K,F as m,i as N,j as Q}from"./three.module-BS1B3NZB.js";import{g as $}from"./index-DDlvirwQ.js";var ee=`attribute float aIntensity;
attribute float aAngle;
uniform vec2 uResolution;
uniform sampler2D uTexture;
uniform sampler2D uCanvasTexture;
varying vec3 vColor;
void main() {
    vec3 newPosition = position;
    float i = texture(uCanvasTexture, uv).r ;
    i = smoothstep(0.1, 1.0, i);
    i *= 0.2 * aIntensity;
    vec3 pos = vec3(
        cos(aAngle)*0.5,
        sin(aAngle)*0.5,
        1.0
    );
    pos = normalize(pos);
    pos *= i;
    newPosition += pos;

    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;

    vec4 textureColor = texture(uTexture, uv);
    float intensity =  length(textureColor.rgb);
    intensity *= 0.33;

    vColor = textureColor.rgb;
    gl_PointSize = 0.002 * intensity * uResolution.y;
    gl_PointSize *= (1.0 / -viewPosition.z);
    if(gl_PointSize < 0.3) {
        gl_Position = vec4(9999.9, 9999.9, 9999.9, 1.0);
    }
}`,te=`varying vec3 vColor;
void main(){
    vec2 uv = gl_PointCoord;
    float d = length(uv - vec2(0.5));
    if(d > 0.5)
        discard;
    gl_FragColor = vec4(vColor, 1.0);
   #include <colorspace_fragment>
}`,ne=`uniform float uSize;
uniform vec2 uResolution;
uniform float uProgress;

float remap(float x, float a, float b, float c, float d){
  return c + (x - a) * (d - c) / (b - a);
}
attribute float aScale;
attribute float aTimeMultiplier;
varying vec3 vColor;
varying float vProg;
void main(){
    float progress = uProgress * aTimeMultiplier;
    vec3 newPosition = position;
    float progress1 = remap(progress, 0.0, 0.6, 0.0, 1.0);
    progress1 = clamp(progress1,0.0,1.0);
    newPosition *= progress1;

    float progress2 = remap(progress, 0.9, 1.0, 0.0, 1.0);
    progress2 = 1.0 - clamp(progress2,0.0,1.0);
    vProg = progress2;

    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;
    gl_PointSize = uSize * aScale* uResolution.y ;
    gl_PointSize *= 1.0 / - viewPosition.z;

     
    if(gl_PointSize < 1.0) {
        gl_Position = vec4(9999.9, 9999.9, 9999.9, 1.0);
    }

    vColor = color;
}`,oe=`varying vec3 vColor;
varying float vProg;
void main(){
    vec2 uv = gl_PointCoord-0.5;
    float d = length(uv);
    if(d > 0.5)
        discard;
    gl_FragColor = vec4(vColor, vProg);
    #include <colorspace_fragment>
}`;const ie="/my-effects-repo/assets/f-jYUW-ObP.png",i=document.createElement("canvas");i.width=256;i.height=256;const l=i.getContext("2d"),re=document.querySelector(".myeffect-webgl"),e={width:window.innerWidth,height:window.innerHeight,pixelRatio:Math.min(window.devicePixelRatio,2)};e.resolution=new M(e.width*e.pixelRatio,e.height*e.pixelRatio);const d=new D,a=new G({canvas:re,alpha:!0});a.setSize(e.width,e.height);a.setPixelRatio(e.pixelRatio);a.setClearColor(0,.5);const r=new H(75,e.width/e.height,.1,100);r.position.set(0,0,1);d.add(r);const A=new V,h=new M(9999,9999),v=new M,f=t=>{const n=t.clientX??t.touches?.[0]?.clientX,o=t.clientY??t.touches?.[0]?.clientY;n!==void 0&&(h.x=n/window.innerWidth*2-1,h.y=-(o/window.innerHeight)*2+1)},P=()=>{h.set(9999,9999)};window.addEventListener("pointerdown",f);window.addEventListener("pointermove",f);window.addEventListener("pointerup",P);window.addEventListener("pointercancel",P);window.addEventListener("pointerleave",P);window.addEventListener("touchstart",f,{passive:!0});window.addEventListener("touchmove",f,{passive:!0});window.addEventListener("touchend",P);const b=new X(new R(1,1),new q({side:O}));b.visible=!1;d.add(b);const T=new Z(i),se=new J,ae=se.load(ie),s=new R(1,1,1024,1024);s.setIndex(null);s.deleteAttribute("normal");const F=new Float32Array(s.attributes.position.count),j=new Float32Array(s.attributes.position.count);for(let t=0;t<s.attributes.position.count;t++)F[t]=Math.random(),j[t]=Math.random()*Math.PI*2;s.setAttribute("aIntensity",new z(F,1));s.setAttribute("aAngle",new z(j,1));const le=new _({vertexShader:ee,fragmentShader:te,uniforms:{uResolution:{value:e.resolution},uTexture:{value:ae},uCanvasTexture:{value:T}}}),ce=new L(s,le);d.add(ce);const u=new K,c=500,p=new Float32Array(c*3),w=new Float32Array(c*3),E=new Float32Array(c),W=new Float32Array(c),x=.65,de=(1+Math.sqrt(5))/2;for(let t=0;t<c;t++){const n=2*Math.PI*t/de,o=Math.acos(1-2*(t+.5)/c),U=x*Math.sin(o)*Math.cos(n),Y=x*Math.cos(o),k=x*Math.sin(o)*Math.sin(n);p[t*3]=U,p[t*3+1]=Y,p[t*3+2]=k,w[t*3]=.7+Math.random()*.2,w[t*3+1]=Math.random()*.5,w[t*3+2]=.5+Math.random()*.5,E[t]=Math.random(),W[t]=1+Math.random()}u.setAttribute("position",new m(p,3));u.setAttribute("color",new m(w,3));u.setAttribute("aScale",new m(E,1));u.setAttribute("aTimeMultiplier",new m(W,1));const g=new _({uniforms:{uSize:{value:.016},uResolution:{value:e.resolution},uProgress:{value:0}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:N,vertexShader:ne,fragmentShader:oe}),ue=e.resolution.y>e.resolution.x?.2:.5,C=e.width>900?1:1.5;let y=0;$.to(g.uniforms.uProgress,{value:1,duration:5,ease:"linear",onUpdate:()=>{const n=g.uniforms.uProgress.value;if(y+=.01,r.position.x=C*Math.cos(y),r.position.z=C*Math.sin(y),n>=.9){const o=(n-.9)/.1;r.position.set(0,0,1-ue*o)}r.lookAt(new Q(0,0,0))},onComplete:()=>{d.remove(B),u.dispose(),g.dispose()}});const B=new L(u,g);d.add(B);function I(){e.width=window.innerWidth,e.height=window.innerHeight,e.pixelRatio=Math.min(window.devicePixelRatio,2),e.resolution.set(e.width*e.pixelRatio,e.height*e.pixelRatio),r.aspect=e.width/e.height,r.updateProjectionMatrix(),a.setSize(e.width,e.height),a.setPixelRatio(e.pixelRatio)}let S=0;const ve=30,pe=1e3/ve,we=t=>{if(t-S>=pe){S=t,A.setFromCamera(h,r);const n=A.intersectObject(b);if(document.body.classList.toggle("myeffect-pointer",n.length>0),T.needsUpdate=!0,a.render(d,r),l.globalAlpha=.05,l.fillStyle="black",l.fillRect(0,0,i.width,i.height),n.length>0){const o=n[0].uv;v.x=o.x*i.width,v.y=(1-o.y)*i.height,l.globalAlpha=1,l.fillStyle="white",l.fillRect(v.x,v.y,i.width/5,i.height/5)}}},ge=()=>{a.setAnimationLoop(we)};ge();I();window.addEventListener("resize",I);
