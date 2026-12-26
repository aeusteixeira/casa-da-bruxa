// ---- o portão do terreno: fechar, abrir, e o "agora não" ----
Object.assign(Q,{tran:0,sel:null,volta:null});
IC.tranc='M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3M12 15v3';PIA.tranc=1.7;
// portão: 0 aberto, 1 fechado, 2 fecha sozinho de noite
const fecD=()=>Q.tran===1, fecN=()=>Q.tran>0, porF=()=>Q.tran===1||Q.tran===2&&noite();
const batendo=()=>visita?.est==='porta'?visita.D.n:nv?.est==='porta'?nv.N.n:'';
// quem ouve o "agora não" dá meia-volta do ponto em que está
function mandaV(){const W=visita;if(!W||!['vem','porta'].includes(W.est))return 0;Q.volta=W.i;W.rota=ROTA.slice(0,Math.max(1,W.k)).reverse();W.k=0;W.t=9;W.fala=0;W.ido=1;W.est='sai';return 1}
function mandaN(){const W=nv;if(!W||!['vem','porta'].includes(W.est))return 0;if(W.N.k==='apr')Q.aprV=Math.max(Q.aprV,hoje_()+1);W.rota=ROTA.slice(4).slice(0,Math.max(1,W.i)).reverse();W.i=0;W.ido=1;W.est='sai';return 1}
const voltaV=()=>{const i=Q.volta;Q.volta=null;return i!=null&&GENTE[i]?i:undefined};
// a folha do portão: abre sozinha para quem é da casa, e leva a runa riscada
const PTY=piso(PORTAO.x,16), folPt=new T3.Group(), runP=new T3.Group(), mRuP=new T3.MeshBasicMaterial({color:'#ffc46a',side:T3.DoubleSide,transparent:true,opacity:.9,depthWrite:false});
const RUP=ptsD(RUNAS.algiz[1],40).map(([x,y,p])=>{const v=V(.90+(x-12)*.036,.62+(12-y)*.036,.062);v.pula=p;return v});
{const l=[];for(let i=0;i<9;i++)l.push([cx3(.17,1.02+.10*Math.sin((i+.5)/9*Math.PI)+.03*(i%2),.05),varia(['#6a4a32','#5c402c','#755338'][i%3],.06),M4(.10+i*.20,.62,0,1,1,1,0,0,.012*((i*7)%3-1))]);for(const y of [.26,.98])l.push([cx3(1.78,.10,.045),'#4a3222',M4(.90,y,-.045)],[cx3(.46,.055,.03),'#2c2a2c',M4(.20,y,.036)],[cil(.045,.045,.14,7),'#2c2a2c',M4(0,y,0)]);l.push([cx3(1.72,.09,.04),'#4a3222',M4(.90,.62,-.048,1,1,1,0,0,.40)],[cx3(.12,.16,.05),'#8a6a2c',M4(1.70,.66,.05)],[new T3.TorusGeometry(.05,.014,5,12),'#4a4648',M4(1.70,.60,.085)]);const m=new T3.Mesh(junta(l),mFlE);m.castShadow=m.receiveShadow=true;folPt.add(m);
 runP.add(fitaR(RUP,V(0,0,1),.055,mRuP),fitaR(RUP.map(v=>{const q=v.clone();q.z=-.075;q.pula=v.pula;return q}),V(0,0,1),.055,mRuP));runP.visible=false;folPt.add(runP);folPt.position.set(PORTAO.x-.90,PTY,16);mundo.add(folPt)}
const FOLA={a:1.65}, gentP=()=>[eu.p,visita?.P.p,nv?.P.p,typeof apB!=='undefined'&&apB?.P.p,typeof AJ!=='undefined'&&AJ.P?.p].filter(Boolean);
const estTr=()=>Q.tran===1?'O portão está fechado: ninguém de fora entra.':Q.tran===2?'O portão fecha sozinho quando escurece, e abre de manhã.':'O portão está aberto. Quem precisa, entra e bate na porta.';
function tranca(v=Q.tran?0:1){Q.tran=+v;if(ac){rui(v?240:420,3,.26,.10,'bandpass',.004);setTimeout(()=>rui(v?170:300,4,.24,.12,'bandpass',.004),130)}if(v===1){const a=mandaV(),b=mandaN();avisa(a||b?'Portão fechado. Quem vinha entendeu, e volta outra hora.':'Portão fechado. Ninguém de fora entra até você abrir.',4)}else if(v===2){mandaN();avisa('O portão agora fecha sozinho quando escurece.',4)}else{proxV=Math.min(proxV,8);avisa('Portão aberto. Quem precisar, pode vir.',4)}salva()}
function agoraNao(){const n=batendo();if(!n)return;mandaV();mandaN();avisa(`“Agora não.” ${n} entende, e volta outra hora.`,4);if(ac)som1('folha');salva()}
// botão de um toque, dentro ou fora
{const b=document.createElement('button');b.id='tranB';b.hidden=true;$('acoes').insertBefore(b,$('cinto'));document.head.insertAdjacentHTML('beforeend','<style>#tranB{display:flex;align-items:center;gap:8px}#tranB[hidden]{display:none}#tranB svg{width:24px;height:24px;flex:none}#tranB path{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}</style>');b.onclick=()=>{b.blur();if(batendo())agoraNao();else tranca()}}
const podeTr=()=>modo==='jogo'&&!TMP.on&&!dorme&&!ensV()&&Q.ens>=8&&!lg_()&&!fora_()&&!VOA.on&&(batendo()&&(dentroC()||dxz(PORTA)<5)||Math.hypot(eu.p.x-PORTAO.x,eu.p.z-16)<3);
addEventListener('keydown',e=>{if(e.code!=='KeyN'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||modo!=='jogo')return;if(podeTr())$('tranB').click();else if(!lg_()&&!fora_()&&Q.ens>=8)dest=LUGS.find(l=>l.id==='egi')});
let trT=0,trK='';MAIS.push(d=>{const f=pq?.egP||porF()&&!gentP().some(p=>Math.hypot(p.x-PORTAO.x,p.z-16)<1.75);FOLA.a=mix(FOLA.a,f?0:1.65,amorte(d,f?3.2:5));folPt.rotation.y=FOLA.a;runP.visible=temE();if(runP.visible)mRuP.opacity=.62+.28*Math.sin(tempo*1.7);if(Q.sel)Q.sel=null;
 if((trT-=d)<0){trT=.2;const v=podeTr(),n=v&&batendo(),k=v?(n?'n':Q.tran?'d':'t'):'';if(k!==trK){trK=k;const b=$('tranB');b.hidden=!k;if(k)b.innerHTML=svD(IC.tranc)+`<span>${{n:'Agora não',d:'Abrir o portão',t:'Fechar o portão'}[k]}<span class="tecla" style="display:inline"> (N)</span></span>`}}});
