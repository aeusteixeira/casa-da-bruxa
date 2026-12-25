// ---- ajustes ----
const FL=.32;
ren.autoClear=false;ren.toneMapping=T3.LinearToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T3.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
const mundo=new T3.Scene(), cam=new T3.PerspectiveCamera(28,1,1,140);
const U={uT:{value:0},uDia:{value:1},uPor:{value:0},uFas:{value:.5},uFogo:{value:1},uVela:{value:1},uNeve:{value:0},uOut:{value:0},uPrim:{value:0},uVer:{value:0}};
// pinceladas de guache: riscos largos e tortos, bem leves
const PINC=`float hP(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}float nP(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hP(i),hP(i+vec2(1,0)),f.x),mix(hP(i+vec2(0,1)),hP(i+vec2(1,1)),f.x),f.y);}
vec3 pinc(vec3 p){vec2 q=vec2(p.x*.8+p.y*.6+p.z*.35,p.z*.8-p.x*.35+p.y*.9);float w=nP(q*.55)*2.4;q+=vec2(cos(w),sin(w))*.5;float a=nP(vec2(q.x*2.2,q.y*13.)),b=nP(vec2(q.x*5.,q.y*31.)+7.),m=nP(q*.42+3.);float k=smoothstep(.30,.72,a)*.62+b*.38;return mix(vec3(.93,.90,.98),vec3(1.055,1.045,.99),k)*mix(vec3(.96,.97,1.03),vec3(1.04,1.02,.96),m);}`;
const GA=`uniform float uT,uDia,uPor,uFas,uFogo,uVela;
float dentro(vec3 p){return smoothstep(4.62,4.5,abs(p.x))*smoothstep(3.62,3.5,abs(p.z))*smoothstep(3.1,2.8,p.y);}`;
