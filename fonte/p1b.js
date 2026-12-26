// ---- ajustes ----
const FL=.32;
ren.autoClear=false;ren.toneMapping=T3.LinearToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T3.PCFShadowMap;ren.shadowMap.autoUpdate=false;
const mundo=new T3.Scene(), cam=new T3.PerspectiveCamera(28,1,1,140);
const U={uT:{value:0},uDia:{value:1},uPor:{value:0},uFas:{value:.5},uFogo:{value:1},uVela:{value:1},uNeve:{value:0},uOut:{value:0},uPrim:{value:0},uVer:{value:0},tNP:{value:null}};
// o ruído vem pronto numa imagem: uma leitura no lugar de quatro contas por ponto
{const n=128,D=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const s=Math.sin((i-64)*41.3+(j-64)*289.1)*45758.5453,k=((j+64)%n*n+(i+64)%n)*4;D[k]=D[k+1]=D[k+2]=(s-Math.floor(s))*255;D[k+3]=255}const t=new T3.DataTexture(D,n,n);t.wrapS=t.wrapT=T3.RepeatWrapping;t.minFilter=t.magFilter=T3.LinearFilter;t.needsUpdate=true;U.tNP.value=t}
// pinceladas de guache: riscos largos e tortos, bem leves
const PINC=`uniform sampler2D tNP;float nP(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(tNP,(i+f+.5)/128.,0.).r;}
vec3 pinc(vec3 p){vec2 q=vec2(p.x*.8+p.y*.6+p.z*.35,p.z*.8-p.x*.35+p.y*.9);float w=nP(q*.55)*2.4;q+=vec2(cos(w),sin(w))*.5;float a=nP(vec2(q.x*2.2,q.y*13.)),b=nP(vec2(q.x*5.,q.y*31.)+7.),m=nP(q*.42+3.);float k=smoothstep(.30,.72,a)*.62+b*.38;return mix(vec3(.93,.90,.98),vec3(1.055,1.045,.99),k)*mix(vec3(.96,.97,1.03),vec3(1.04,1.02,.96),m);}`;
const GA=`uniform float uT,uDia,uPor,uFas,uFogo,uVela;
float dentro(vec3 p){return smoothstep(4.62,4.5,abs(p.x))*smoothstep(3.62,3.5,abs(p.z))*smoothstep(3.1,2.8,p.y);}`;
