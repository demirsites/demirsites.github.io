import{n as e,r as t,t as n}from"./index-s18aj3_4.js";import{a as r,i,n as a,r as o,t as s}from"./aurora-C4Z5mcel.js";var c=t(e(),1),l=n(),u=`#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,d=`#version 300 es
precision highp float;
uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;
out vec4 fragColor;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

vec3 ramp(float f) {
  if (f < 0.5) return mix(uColorStops[0], uColorStops[1], f * 2.0);
  return mix(uColorStops[1], uColorStops[2], (f - 0.5) * 2.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 rampColor = ramp(uv.x);
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  vec3 auroraColor = intensity * rampColor;
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`;function f({colorStops:e=[`#3a1a0e`,`#e8632b`,`#6b2a10`],amplitude:t=.9,blend:n=.6,speed:f=.5,still:p=!1}){let m=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let c=m.current;if(!c)return;let l;try{l=new i({alpha:!0,premultipliedAlpha:!0,antialias:!1,dpr:1})}catch{return}let h=l.gl;h.clearColor(0,0,0,0),h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA),h.canvas.style.backgroundColor=`transparent`,h.canvas.setAttribute(`aria-hidden`,`true`);let g=new s(h);g.attributes.uv&&delete g.attributes.uv;let _=new r(h,{vertex:u,fragment:d,uniforms:{uTime:{value:0},uAmplitude:{value:t},uColorStops:{value:e.map(e=>{let t=new a(e);return[t.r,t.g,t.b]})},uResolution:{value:[c.offsetWidth,c.offsetHeight]},uBlend:{value:n}}}),v=new o(h,{geometry:g,program:_});c.appendChild(h.canvas),h.canvas.style.width=`100%`,h.canvas.style.height=`100%`;let y=()=>{let e=c.offsetWidth,t=c.offsetHeight;l.setSize(e,t),_.uniforms.uResolution.value=[e,t],p&&l.render({scene:v})};window.addEventListener(`resize`,y),y();let b=0,x=!0,S=new IntersectionObserver(([e])=>{x=e.isIntersecting,x&&!p&&!b&&(b=requestAnimationFrame(C))});S.observe(c);function C(e){b=0,x&&!document.hidden&&(_.uniforms.uTime.value=e*.001*f,l.render({scene:v}),b=requestAnimationFrame(C))}p?(_.uniforms.uTime.value=3,l.render({scene:v})):b=requestAnimationFrame(C);let w=()=>{!document.hidden&&x&&!p&&!b&&(b=requestAnimationFrame(C))};return document.addEventListener(`visibilitychange`,w),()=>{cancelAnimationFrame(b),S.disconnect(),window.removeEventListener(`resize`,y),document.removeEventListener(`visibilitychange`,w),h.canvas.parentNode===c&&c.removeChild(h.canvas),h.getExtension(`WEBGL_lose_context`)?.loseContext()}},[t,n,f,p]),(0,l.jsx)(`div`,{ref:m,className:`h-full w-full`})}export{f as default};