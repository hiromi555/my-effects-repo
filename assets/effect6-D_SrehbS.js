import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as x,S as k,W as D,e as G,R as H,b as V,P as R,M as X,f as q,d as O,T as Z,B as S,a as z,g as _,h as J,F as m,i as K,j as N}from"./three.module-BS1B3NZB.js";import{g as Q}from"./index-DDlvirwQ.js";var $=`attribute float aIntensity;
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
}`,ee=`varying vec3 vColor;
void main(){
    vec2 uv = gl_PointCoord;
    float d = length(uv - vec2(0.5));
    if(d > 0.5)
        discard;
    gl_FragColor = vec4(vColor, 1.0);
   #include <colorspace_fragment>
}`,te=`uniform float uSize;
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
}`,ne=`varying vec3 vColor;
varying float vProg;
void main(){
    vec2 uv = gl_PointCoord-0.5;
    float d = length(uv);
    if(d > 0.5)
        discard;
    gl_FragColor = vec4(vColor, vProg);
    #include <colorspace_fragment>
}`;const oe="/my-effects-repo/assets/f-jYUW-ObP.png",i=document.createElement("canvas");i.width=256;i.height=256;const l=i.getContext("2d"),ie=document.querySelector(".myeffect-webgl"),e={width:window.innerWidth,height:window.innerHeight,pixelRatio:Math.min(window.devicePixelRatio,2)};e.resolution=new x(e.width*e.pixelRatio,e.height*e.pixelRatio);const d=new k,a=new D({canvas:ie,alpha:!0});a.setSize(e.width,e.height);a.setPixelRatio(e.pixelRatio);a.setClearColor(0,.5);const r=new G(75,e.width/e.height,.1,100);r.position.set(0,0,1);d.add(r);const b=new H,w=new x(9999,9999),v=new x,re=t=>{const n=t.clientX??t.touches?.[0]?.clientX,o=t.clientY??t.touches?.[0]?.clientY;n!==void 0&&(w.x=n/window.innerWidth*2-1,w.y=-(o/window.innerHeight)*2+1)},y=()=>{w.set(9999,9999)};window.addEventListener("pointermove",re);window.addEventListener("pointerup",y);window.addEventListener("pointercancel",y);window.addEventListener("pointerleave",y);const M=new V(new R(1,1),new X({side:q}));M.visible=!1;d.add(M);const T=new O(i),se=new Z,ae=se.load(oe),s=new R(1,1,1024,1024);s.setIndex(null);s.deleteAttribute("normal");const F=new Float32Array(s.attributes.position.count),j=new Float32Array(s.attributes.position.count);for(let t=0;t<s.attributes.position.count;t++)F[t]=Math.random(),j[t]=Math.random()*Math.PI*2;s.setAttribute("aIntensity",new S(F,1));s.setAttribute("aAngle",new S(j,1));const le=new z({vertexShader:$,fragmentShader:ee,uniforms:{uResolution:{value:e.resolution},uTexture:{value:ae},uCanvasTexture:{value:T}}}),ce=new _(s,le);d.add(ce);const u=new J,c=500,g=new Float32Array(c*3),p=new Float32Array(c*3),L=new Float32Array(c),W=new Float32Array(c),f=.65,de=(1+Math.sqrt(5))/2;for(let t=0;t<c;t++){const n=2*Math.PI*t/de,o=Math.acos(1-2*(t+.5)/c),I=f*Math.sin(o)*Math.cos(n),U=f*Math.cos(o),Y=f*Math.sin(o)*Math.sin(n);g[t*3]=I,g[t*3+1]=U,g[t*3+2]=Y,p[t*3]=.7+Math.random()*.2,p[t*3+1]=Math.random()*.5,p[t*3+2]=.5+Math.random()*.5,L[t]=Math.random(),W[t]=1+Math.random()}u.setAttribute("position",new m(g,3));u.setAttribute("color",new m(p,3));u.setAttribute("aScale",new m(L,1));u.setAttribute("aTimeMultiplier",new m(W,1));const h=new z({uniforms:{uSize:{value:.016},uResolution:{value:e.resolution},uProgress:{value:0}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:K,vertexShader:te,fragmentShader:ne}),ue=e.resolution.y>e.resolution.x?.2:.5,A=e.width>900?1:1.5;let P=0;Q.to(h.uniforms.uProgress,{value:1,duration:5,ease:"linear",onUpdate:()=>{const n=h.uniforms.uProgress.value;if(P+=.01,r.position.x=A*Math.cos(P),r.position.z=A*Math.sin(P),n>=.9){const o=(n-.9)/.1;r.position.set(0,0,1-ue*o)}r.lookAt(new N(0,0,0))},onComplete:()=>{d.remove(B),u.dispose(),h.dispose()}});const B=new _(u,h);d.add(B);function E(){e.width=window.innerWidth,e.height=window.innerHeight,e.pixelRatio=Math.min(window.devicePixelRatio,2),e.resolution.set(e.width*e.pixelRatio,e.height*e.pixelRatio),r.aspect=e.width/e.height,r.updateProjectionMatrix(),a.setSize(e.width,e.height),a.setPixelRatio(e.pixelRatio)}let C=0;const ve=30,ge=1e3/ve,pe=t=>{if(t-C>=ge){C=t,b.setFromCamera(w,r);const n=b.intersectObject(M);if(document.body.classList.toggle("myeffect-pointer",n.length>0),T.needsUpdate=!0,a.render(d,r),l.globalAlpha=.05,l.fillStyle="black",l.fillRect(0,0,i.width,i.height),n.length>0){const o=n[0].uv;v.x=o.x*i.width,v.y=(1-o.y)*i.height,l.globalAlpha=1,l.fillStyle="white",l.fillRect(v.x,v.y,i.width/5,i.height/5)}}},he=()=>{a.setAnimationLoop(pe)};he();E();window.addEventListener("resize",E);
