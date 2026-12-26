// ---- bonequinhos facetados (de frente para +Z; o grupo de fora gira) ----
const claro=(c,k)=>'#'+cor(c).multiplyScalar(k).getHexString();
function boneco(o){const g=new T3.Group(),c=new T3.Group(),mesh=(l,m=mFl,p=c)=>{const q=new T3.Mesh(junta(l),m);q.castShadow=q.receiveShadow=true;p.add(q);return q},gr=(x,y,z,p=c)=>{const q=new T3.Group();q.position.set(x,y,z);p.add(q);return q};g.add(c);
  const H=o.g===1,P=o.pele,v=o.r1,bo='#3a2a22',OU='#8f7440',v2=claro(v,.82),pe=[],br=[];
  for(const s of [1,-1]){const q=gr(s*(H?.10:.085),H?.42:.36,0),L=H?.42:.36;mesh([[cil(.075,.07,L-.10,6),H?'#38323a':bo,M4(0,-(L-.10)/2,0)],[cil(.085,.09,.14,7),bo,M4(0,-L+.12,0)],[cx3(.15,.09,.23),bo,M4(0,-L+.045,.035)],[cx3(.16,.03,.25),'#221814',M4(0,-L+.015,.035)]],mFl,q);pe.push({s,g:q})}
  const corp=gr(0,0,0),TR=o.tr;if(TR!==undefined&&TR!==(H?1:0))roupa9(o,H,mesh,corp,{v,v2,OU,cp:o.cp||'#2a262c'});else if(H)mesh([[torno([[.27,.34],[.235,.36],[.20,.60],[.235,.86],[.17,.95],[.07,.99],[0,.99]],9),v],[torno([[.275,.33],[.285,.36],[.26,.41]],9),v2],[torno([[.21,.57],[.222,.60],[.212,.65]],9),'#5a3a2c'],[cx3(.08,.08,.03),OU,M4(0,.61,.215)]],mFo,corp);
  else mesh([[torno([[.36,.15],[.30,.30],[.215,.52],[.155,.64],[.195,.80],[.155,.91],[.07,.96],[0,.96]],10),v],[torno([[.372,.14],[.365,.19],[.338,.235]],10),o.cp||OU],[torno([[.163,.60],[.172,.64],[.163,.68]],10),OU],[cx3(.07,.07,.03),claro(OU,.8),M4(0,.64,.165)]],mFo,corp);
  // capinha aberta na frente
  const Y=H?.05:0,cap=(p,k)=>[new T3.LatheGeometry(p.map(q=>new T3.Vector2(q[0]*(H?1.12:1),q[1]+Y)),9,Math.PI*.26,Math.PI*1.48),k];if(o.tc)capa9(o,H,mesh,corp,cap,Y,OU);else mesh([cap([[.30,.52],[.295,.62],[.255,.78],[.185,.89],[.095,.95]],o.cp),cap([[.125,.90],[.14,.95],[.115,.99]],claro(o.cp,1.25)),[ico(.035,0),OU,M4(0,.90+Y,.155)]],mFo,corp);
  for(const s of [1,-1]){const a=gr(s*(H?.245:.205),.845+Y,0),e=gr(0,-.17,0,a);const vs=TR===3?'#a89c84':v;mesh([[ico(.075,1),vs],[cil(.068,.062,.19,6),vs,M4(0,-.09,0)]],mFl,a);mesh([[ico(.063,0),vs],[cil(.058,H||TR===3?.075:.10,.17,7),vs,M4(0,-.075,0)],[cil(H?.08:.105,H?.08:.105,.025,7),OU,M4(0,-.16,0)],[ico(.058,1),P,M4(0,-.20,0,1,1.1,1)]],mFl,e);br.push({s,o:a,e})}
  // cabeça
  const ca=gr(0,.94+Y,0);mesh([[cil(.06,.07,.10,6),P,M4(0,.0,0)],[amassa(ico(.245,2),q=>{const k=sua(.02,-.24,q.y);q.x*=.90-.26*k;q.z*=.98-.05*k;q.y*=q.y<0?1.12:1.0}),P,M4(0,.22,0)],...[-1,1].flatMap(s=>[[ico(.045,1),claro(P,.96),M4(s*.216,.20,.0,.6,1.1,.8)],[cil(.04,.04,.012,7).rotateX(Math.PI/2),'#'+cor(P).lerp(cor('#8a4a40'),.16).getHexString(),M4(s*.110,.140,.205,1,.75,1,.18,s*.60)]]),[cone(.032,.085,4),claro(P,.93),M4(0,.175,.250,1,1,1,-.35)]],mFl,ca);
  const ol=[-1,1].map(s=>{const q=gr(s*.088,.215,.222,ca);q.rotation.y=s*.34;mesh([[ico(.032,1),'#b9b0a2',M4(0,0,-.006,1.15,.62,.40)],[ico(.017,1),o.olho||'#241c18',M4(0,0,.006,1,1.05,.45)]],mBr,q);return q}),bc=gr(0,.108,.232,ca);mesh([[ico(.022,1),'#7c4038',M4(0,0,0,1.25,.55,.4)]],mFl,bc);mesh([-1,1].map(s=>[cx3(.070,.014,.02),claro(o.cab,.8),M4(s*.085,.272,.222,1,1,1,-.25,s*.36,s*.05)]),mFl,ca);
  const K=o.cab,K2=claro(K,1.18),K3=claro(K,.84),ch=o.chap,p=o.pen||0,cap_=amassa(ico(.272,2),q=>{const fr=q.z>.02,t=.115+.035*Math.sin(q.x*26);if(fr&&q.y<t&&Math.abs(q.x)<.235){q.multiplyScalar(.70)}else if(q.y<-.10&&(p===1||p===2||p===5))q.multiplyScalar(.80);else if(q.y<-.16)q.multiplyScalar(.9)});
  if(p===8)mesh([[amassa(ico(.252,2),q=>{q.x*=.93}),claro(P,.985),M4(0,.226,-.006)]],mFl,ca);else if(p===9)mesh([[amassa(ico(.262,2),q=>{if(q.y<.02&&q.z>-.05)q.multiplyScalar(.9);if(q.z>.08&&q.y<.17)q.multiplyScalar(.86);q.x*=.93}),claro(K,.9),M4(0,.232,-.012)]],mFl,ca);else mesh([[cap_,(x,y,z)=>cor(y>.10?K2:K),M4(0,.235,-.012)]],mFl,ca);
  const rab=[];const tufo=(l,x,y,z,k=1)=>{const q=gr(x,y,z,ca);mesh(l,mFl,q);rab.push({q,k})};const mecha_=(w,L,c)=>[torno([[0,-L],[w*.55,-L*.82],[w,-L*.45],[w*.85,-L*.08],[0,.03]],6),c];
  if(p===0)for(const [x,L,z,r] of [[-.19,.50,-.10,.10],[-.09,.62,-.17,.115],[.03,.66,-.185,.12],[.13,.58,-.155,.11],[.205,.47,-.09,.095]])tufo([mecha_(r,L,x>0?K:K2)],x,.22,z,1);
  if(p===0||p===4)for(const s of [-1,1])tufo([mecha_(.055,.34,K2)],s*.225,.20,.075,.5);
  if(p===2)tufo([[ico(.075,1),'#5a2428'],[torno([[0,-.62],[.05,-.52],[.115,-.28],[.085,-.05],[0,.03]],7),K,M4(0,0,-.05,1,1,1,-.22)]],0,.30,-.27,1.3);
  if(p===3)tufo([...Array(6)].map((_,i)=>[ico(.088-i*.007,1),i%2?K:K2,M4((i%2?.018:-.018),-i*.098,-.02,1.05,.85,1)]).concat([[ico(.055,1),'#8f7440',M4(0,-.59,-.02)]]),0,.10,-.245,1.1);
  if(p===4)for(let i=0;i<15;i++){const a=(i%5-2)*.52,y=.20-(i/5|0)*.13;tufo([[ico(.105,1),i%2?K:K2]],Math.sin(a)*.23,y,-Math.cos(a)*.20,.35)}
  if(p===5){tufo(ch?[[ico(.125,1),K2],[torno([[.10,-.02],[.115,0],[.10,.02]],8),'#5a2428',M4(0,0,.06,1,1,1,1.4)]]:[[ico(.135,1),K2],[new T3.TorusGeometry(.09,.02,4,8).rotateX(1.2),'#5a2428',M4(0,-.09,.03)]],0,ch?.10:.51,ch?-.27:-.07,.2)}
  if(p>5)cabelo9(p,{tufo,mecha_,K,K2,K3,ch,ca,mesh,P});if(o.bt)barba9(o.bt,{K,K2,K3,ca,mesh,bc,tufo});if(o.ac)enfeita9(o.ac,{ca,corp,mesh,gr,P,OU,Y,H});
  if(o.barba){const b=o.barba;mesh([[amassa(ico(.20,1),q=>{if(q.y>0)q.y*=.15;q.z*=.55}),K,M4(0,.085,.13,1,.55+b*.55,1)],...[-1,1].map(s=>[ico(.055,0),K3,M4(s*.05,.135,.238,1.2,.5,.6,0,0,s*-.3)])],mFl,ca);bc.position.z=.262}
  if(ch==='capuz'){const cz=new T3.LatheGeometry([[0,.60],[.12,.555],[.27,.44],[.33,.28],[.335,.10],[.30,-.04],[.235,-.14],[.20,-.20]].map(q=>new T3.Vector2(...q)),11,Math.PI*.27,Math.PI*1.46);amassa(cz,v=>{const c=Math.max(0,v.z);v.z+=c*.42*sua(.0,.45,v.y)-.05;v.z-=.10*sua(.40,.60,v.y);v.x*=.95});mesh([[cz,o.cp]],mFo,ca);const mt=(p,a,l,k)=>[new T3.LatheGeometry(p.map(q=>new T3.Vector2(q[0]*(H?1.13:1.01),q[1]+Y)),10,Math.PI*a,Math.PI*l),k];mesh([mt([[.12,.985],[.17,.94],[.235,.88],[.285,.79],[.30,.70]],.20,1.60,o.cp),mt([[.21,.90],[.295,.77],[.335,.60],[.350,.45],[.365,.30],[.385,H?.10:.12]],.60,.80,claro(o.cp,.88))],mFo,corp)}
  else if(ch&&o.mc)chapeu9(o,ca,gr,mesh,OU,ch,p);
  else if(ch){const h=gr(0,.395,-.065,ca);h.rotation.x=-.36;const w=ch==='#c8a058'?'#a0503c':o.cp;mesh([[amassa(new T3.CylinderGeometry(.325,.345,.035,11,1),q=>{q.y+=.03*Math.sin(Math.atan2(q.z,q.x)*2+.6)*(Math.hypot(q.x,q.z)>.1?1:0)}),ch],[cil(.205,.245,.11,9),claro(w,1.25),M4(0,.05,0)],[cil(.15,.215,.18,9),ch,M4(0,.18,-.005)],[cil(.095,.15,.17,8),claro(ch,1.12),M4(.015,.33,-.03,1,1,1,-.22)],[cone(.095,.27,7),ch,M4(.045,.50,-.115,1,1,1,-.62,0,-.30)],[ico(.032,0),OU,M4(.085,.62,-.20)],[cx3(.10,.09,.025),OU,M4(0,.055,.232)],[cx3(.055,.045,.03),ch,M4(0,.055,.234)]],mFo,h)}
  else if(o.enf)mesh([[ico(.05,0),'#7a6a50',M4(.17,.40,.13)],[ico(.035,0),'#6a6a48',M4(.21,.37,.10)]],mFl,ca);
  // proporção de gente: corpo alongado, cabeça pequena
  corp.scale.set(.80,1.42,.80);corp.position.y=-.06;for(const q of pe){q.g.position.y=H?.70:.62;q.g.position.x*=.9;q.g.children[0].scale.set(.86,(H?.70:.62)/(H?.42:.36),.92)}for(const q of br){q.o.position.set(q.s*(H?.205:.168),1.135+Y*1.4,0);q.e.position.y=-.232;for(const m of [q.o.children.find(m=>m.isMesh),q.e.children.find(m=>m.isMesh)])m.scale.set(.80,1.34,.80)}ca.scale.setScalar(.64);ca.position.y=1.285+Y*1.4;if([0,2,3,6,7].includes(p))for(const r of rab)r.q.scale.y=1.5;
  mundo.add(g);return{g,c,ca,pe,br,ol,bc,rab,corp,p:o.p||V(),v:o.v||V(),yc:o.yc||0,pas:0,esc:o.cri?.78:o.alt||1.04,cy:1.285+Y*1.4,S:0,vira:0,H}}
function some(P){P.g.traverse(o=>o.geometry?.dispose());mundo.remove(P.g)}
// mola frouxa: capa e cabelo chegam depois, passam do ponto e voltam
function mole(o,n,al,d){const m=Math.max(1,Math.min(8,Math.ceil(d/.018))),h=Math.min(d/m,.03);let x=o[n]??al,v=o['m'+n]||0;for(let i=0;i<m;i++){v+=((al-x)*58-v*6.2)*h;x+=v*h}o[n]=x;o['m'+n]=v}
function corpo(P,d,{sen=0,ges='',olh=0,f=0}={}){const sp=Math.hypot(P.v.x,P.v.z),an=cl(sp/2.3,0,1.25),k=amorte(d,9),t=tempo;P.S=mix(P.S,sen,amorte(d,6));const S=P.S,J=P.jt,jq=J?(P.jq=mix(P.jq??1,P.bom?0:1,amorte(d,.9))):0,Lc=P.Lc=mix(P.Lc||0,ges==='colhe'?1:J&&!sen?(J.cv||0)*jq:0,k);P.ab=mix(P.ab||0,ges==='colhe'?1:0,amorte(d,6));const ya=P.yc-(P.yA??P.yc);P.yA=P.yc;P.vira=mix(P.vira,cl(Math.atan2(Math.sin(ya),Math.cos(ya))/Math.max(d,.001)*.09,-.5,.5),amorte(d,8));
  P.pas+=d*(3+sp*2.6)*(sp>.15?1:0);P.g.position.copy(P.p);P.g.position.y+=Math.abs(Math.sin(P.pas))*.085*an-S*.34-P.ab*.17+(J?.tr?0:0);if(J?.tr&&jq>.02)P.g.position.x+=.006*J.tr*jq*Math.sin(t*41+f);P.g.rotation.y=P.yc+Math.PI;const rs=.012*Math.sin(t*1.9+f)*(1-an);const am=.05*an*(Math.abs(Math.sin(P.pas))-.55)+(ges==='cava'||ges==='bate'?-.06*Math.sin((gesK.a||0)*Math.PI):0);P.g.scale.set(P.esc*(1-rs*.5-am*.6),P.esc*(1+rs+am),P.esc*(1-rs*.5-am*.6));P.sl=mix(P.sl??sp,sp,amorte(d,4.5));P.c.rotation.set(.11*an+cl((sp-P.sl)*.13,-.22,.24),Math.sin(P.pas)*.13*an,Math.sin(P.pas)*.06*an+P.vira*.20);
  for(const q of P.pe)q.g.rotation.x=mix(q.g.rotation.x,-Math.sin(P.pas)*q.s*.92*an-S*1.35+(q.s>0?-.85:.75)*P.ab,k);
  const nm_=Math.max(1,Math.min(8,Math.ceil(d/.018))),dm_=Math.min(d/nm_,.03),mola=(b,n,al)=>{let x=b[n]??al,v=b['v'+n]||0;for(let i=0;i<nm_;i++){v+=((al-x)*170-v*16.5)*dm_;x+=v*dm_}b[n]=x;b['v'+n]=v},B=(b,rx,rz,ex)=>{mola(b,'rx',rx);mola(b,'rz',rz);mola(b,'ex',ex);b.o.rotation.set(b.rx,0,b.s*b.rz);b.e.rotation.x=b.ex};
  for(const b of P.br){const s=b.s;
   if(ges==='benze')s<0?B(b,-1.95+1.35*(prep?.alt||0),.05+.18*Math.sin((prep?.alt||0)*18),-.35):B(b,-.55,-.10,-.9);
   else if(ges==='mexe')B(b,-1.25+.24*Math.sin(gColh+(s>0?0:.4)),-.16+.20*Math.cos(gColh),-.45);
   else if(ges==='cava')B(b,-.72-.55*Math.sin((gesK.a||0)*Math.PI)+(s>0?.22:0),-.12,-.40);
   else if(ges==='voa')B(b,-1.02,-.20,-.30);
   else if(ges==='costura')B(b,-1.0+.12*Math.sin(gColh+s),-.30,-.55+.2*Math.sin(gColh*1.5+s));
   else if(ges==='bate')s>0?B(b,-1.55,.05,-.6+.45*Math.sin(t*16)):B(b,0,.18,-.2);
   else if(ges==='colhe')B(b,-1.15+.22*Math.sin(t*9+s),-.05,-.3);
   else if(ges==='fala')s>0?B(b,-.75+.24*Math.sin(t*2.6+f),.35,-1.0+.35*Math.sin(t*3.7+f)):B(b,-.25,.22,-.8+.15*Math.sin(t*2.1));
   else if(ges==='invoca'){const k=prep?.inv>0?1:.35;B(b,-1.2-1.35*k+.08*Math.sin(t*2+s),.30+.25*k,-.25)}
   else if(ges==='pega')B(b,-.85+.10*Math.sin(t*1.8+s),-.10,-.7);
   else if(ges==='dor')B(b,-.62,-.22,-1.35);
   else if(ges==='cheira')B(b,-1.05+.05*Math.sin(t*2.2),-.30,-1.62);
   else if(ges==='aquece')B(b,-1.18+.06*Math.sin(t*2.4+s),-.06,-.25+.10*Math.sin(t*3.1+s*2));
   else if(ges==='ajeita'&&s>0)B(b,-2.25+.08*Math.sin(t*5),.10,-1.25);
   else if((ges==='peito'||jq>.3&&!ges&&J.br==='peito'))s>0?B(b,-.55,-.34,-1.60):B(b,Math.sin(P.pas)*s*.5*an,.14,-.2);
   else if(jq>.3&&!ges&&J.br==='testa')s>0?B(b,-1.35,-.26,-1.62):B(b,Math.sin(P.pas)*s*.5*an,.14,-.2);
   else if(jq>.3&&!ges&&J.br==='dor')B(b,-.62+.05*Math.sin(P.pas)*s*an,-.24,-1.40);
   else if(S>.5)B(b,-.6,.05,-.7);
   else B(b,Math.sin(P.pas)*s*1.0*an+.04*Math.sin(t*1.7+f+s),.17+.10*an,-.18-.35*an)}
  for(const b of P.br){const k0=P.corp.rotation.x/.35;b.y0??=b.o.position.y;b.o.position.z=.38*k0;b.o.position.y=b.y0-.08*k0}const cu=ges==='colhe'||ges==='cava'?.50:ges==='cheira'?.34:ges==='invoca'?-.30:ges==='olhaLua'?-.62:ges==='aquece'?.16:ges==='mexe'||ges==='costura'?.22:0;P.corp.rotation.x=.35*Lc;P.ca.position.z=.40*Lc;P.ca.position.y=P.cy-.10*Lc;P.ca.rotation.x=mix(P.ca.rotation.x,cu+(J&&J.ca||0)*jq*(ges==='fala'?.4:1)+.03*Math.sin(t*1.1+f),amorte(d,5));P.ca.rotation.y=mix(P.ca.rotation.y,cl(olh,-.8,.8)+(J?.tras&&ges!=='bate'?1.25*jq*sua(.82,.95,Math.sin(t*.55+f))*(Math.sin(t*.27+f)>0?1:-1):0)+(an<.2&&!ges?.20*Math.sin(t*.42+f):0),amorte(d,4));P.ca.rotation.z=mix(P.ca.rotation.z,ges==='fala'?.07*Math.sin(t*2.2+f):ges==='dor'?.12:0,amorte(d,4));
  const pi=ges==='cheira'||ges==='invoca'||(t+f)%4.1<.13?.12:1;for(const o of P.ol)o.scale.y=pi;P.bc.scale.y=ges==='fala'?1+1.6*Math.abs(Math.sin(t*9+f)*Math.sin(t*3.7)):1;
  mole(P,'rb',-.66*an-cl((sp-P.sl)*.25,-.4,.4),d);mole(P,'rl',P.vira*1.25,d);P.rab.forEach(({q,k},i)=>{q.rotation.x=(-P.rb+.05*Math.sin(t*1.5+i*.6)+.09*an*Math.sin(P.pas*2+i*.5))*k;q.rotation.z=(-P.rl+.04*Math.sin(t*1.2+i))*k})}
