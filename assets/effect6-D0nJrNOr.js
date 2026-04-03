import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as M,S as D,W as G,e as H,R as O,b as V,P as S,M as X,f as q,d as Z,T as J,B as z,a as _,g as T,h as K,F as f,i as N,j as Q}from"./three.module-BS1B3NZB.js";import{g as $}from"./index-DDlvirwQ.js";import{a as ee}from"./scrollObserver-BS9xrVi3.js";var te=`attribute float aIntensity;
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
}`,ne=`varying vec3 vColor;
void main(){
    vec2 uv = gl_PointCoord;
    float d = length(uv - vec2(0.5));
    if(d > 0.5)
        discard;
    gl_FragColor = vec4(vColor, 1.0);
   #include <colorspace_fragment>
}`,oe=`uniform float uSize;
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
}`,ie=`varying vec3 vColor;
varying float vProg;
void main(){
    vec2 uv = gl_PointCoord-0.5;
    float d = length(uv);
    if(d > 0.5)
        discard;
    gl_FragColor = vec4(vColor, vProg);
    #include <colorspace_fragment>
}`;const re="/my-effects-repo/assets/f-jYUW-ObP.png",i=document.createElement("canvas");i.width=256;i.height=256;const l=i.getContext("2d"),se=document.querySelector(".myeffect-webgl"),e={width:window.innerWidth,height:window.innerHeight,pixelRatio:Math.min(window.devicePixelRatio,2)};e.resolution=new M(e.width*e.pixelRatio,e.height*e.pixelRatio);const d=new D,s=new G({canvas:se,alpha:!0});s.setSize(e.width,e.height);s.setPixelRatio(e.pixelRatio);s.setClearColor(0,.5);const r=new H(75,e.width/e.height,.1,100);r.position.set(0,0,1);d.add(r);const A=new O,m=new M(9999,9999),p=new M,ae=t=>{const n=t.clientX??t.touches?.[0]?.clientX,o=t.clientY??t.touches?.[0]?.clientY;n!==void 0&&(m.x=n/window.innerWidth*2-1,m.y=-(o/window.innerHeight)*2+1)},b=()=>{m.set(9999,9999)};window.addEventListener("pointermove",ae);window.addEventListener("pointerup",b);window.addEventListener("pointercancel",b);window.addEventListener("pointerleave",b);const v=new V(new S(1,1),new X({side:q}));v.visible=!1;d.add(v);const L=new Z(i),le=new J,ce=le.load(re),a=new S(1,1,1024,1024);a.setIndex(null);a.deleteAttribute("normal");const F=new Float32Array(a.attributes.position.count),j=new Float32Array(a.attributes.position.count);for(let t=0;t<a.attributes.position.count;t++)F[t]=Math.random(),j[t]=Math.random()*Math.PI*2;a.setAttribute("aIntensity",new z(F,1));a.setAttribute("aAngle",new z(j,1));const de=new _({vertexShader:te,fragmentShader:ne,uniforms:{uResolution:{value:e.resolution},uTexture:{value:ce},uCanvasTexture:{value:L}}}),y=new T(a,de);d.add(y);window.addEventListener("scroll",()=>{const t=window.scrollY;y.position.z=v.position.z=-t/e.height,y.rotation.y=v.rotation.y=-t/e.height});const u=new K,c=500,g=new Float32Array(c*3),h=new Float32Array(c*3),W=new Float32Array(c),E=new Float32Array(c),P=.65,ue=(1+Math.sqrt(5))/2;for(let t=0;t<c;t++){const n=2*Math.PI*t/ue,o=Math.acos(1-2*(t+.5)/c),Y=P*Math.sin(o)*Math.cos(n),U=P*Math.cos(o),k=P*Math.sin(o)*Math.sin(n);g[t*3]=Y,g[t*3+1]=U,g[t*3+2]=k,h[t*3]=.7+Math.random()*.2,h[t*3+1]=Math.random()*.5,h[t*3+2]=.5+Math.random()*.5,W[t]=Math.random(),E[t]=1+Math.random()}u.setAttribute("position",new f(g,3));u.setAttribute("color",new f(h,3));u.setAttribute("aScale",new f(W,1));u.setAttribute("aTimeMultiplier",new f(E,1));const w=new _({uniforms:{uSize:{value:.016},uResolution:{value:e.resolution},uProgress:{value:0}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:N,vertexShader:oe,fragmentShader:ie}),ve=e.resolution.y>e.resolution.x?.2:.5,R=e.width>900?1:1.5;let x=0;$.to(w.uniforms.uProgress,{value:1,duration:5,ease:"linear",onUpdate:()=>{const n=w.uniforms.uProgress.value;if(x+=.01,r.position.x=R*Math.cos(x),r.position.z=R*Math.sin(x),n>=.9){const o=(n-.9)/.1;r.position.set(0,0,1-ve*o)}r.lookAt(new Q(0,0,0))},onComplete:()=>{d.remove(B),u.dispose(),w.dispose()}});const B=new T(u,w);d.add(B);function I(){e.width=window.innerWidth,e.height=window.innerHeight,e.pixelRatio=Math.min(window.devicePixelRatio,2),e.resolution.set(e.width*e.pixelRatio,e.height*e.pixelRatio),r.aspect=e.width/e.height,r.updateProjectionMatrix(),s.setSize(e.width,e.height),s.setPixelRatio(e.pixelRatio)}let C=0;const pe=30,ge=1e3/pe,he=t=>{if(t-C>=ge){C=t,A.setFromCamera(m,r);const n=A.intersectObject(v);if(document.body.classList.toggle("myeffect-pointer",n.length>0),L.needsUpdate=!0,s.render(d,r),l.globalAlpha=.05,l.fillStyle="black",l.fillRect(0,0,i.width,i.height),n.length>0){const o=n[0].uv;p.x=o.x*i.width,p.y=(1-o.y)*i.height,l.globalAlpha=1,l.fillStyle="white",l.fillRect(p.x,p.y,i.width/5,i.height/5)}}},we=()=>{s.setAnimationLoop(he)},me=()=>{s.setAnimationLoop(null)};ee(".myeffect-target-class",we,me);I();window.addEventListener("resize",I);window.history.scrollRestoration="manual";
