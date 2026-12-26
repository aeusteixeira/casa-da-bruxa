// ---- quem aprende também atende a porta, e pode ir embora ----
Object.assign(IC,{aten:'M4 20V8l8-5 8 5v12M9 20v-6h6v6M12 7v.1'});
let ATD=null;const APV={v:0}, atOn=()=>Q.apr&&Q.apr.at!==0&&!(Q.apr.fora>hoje_());
const irAp=(x,z)=>{apB.rt=caminho(x,z,apB.P.p);apB.t=30;apB.tr=0};
// só atende quem o jogador ainda não recebeu; as decisões pesadas ficam para a dona da casa
const podeAt=W=>W&&W.est==='porta'&&W.D.pes===undefined&&!W.lei&&!(Q.esp===W.i)&&W.t>.8&&W.t<8.1;
function entregaAp(W){const D=W.D,n=Q.apr.nv,q=cl(Math.round((n>8?6:n>3?5:4)+Math.random()*1.4-.5)-Q.ins,2,7),r=q>=7?'brilhou':q>=5?'funcionou bem':'ajudou um pouco',N=aP().n;
 magia(W.P.p.clone().add(V(0,1.2,0)),q>=5?'#ffd27a':'#c8b0ff',22);fxMagia(D.i,W.P.p.clone(),.5,4);if(ac)sino([69,72,76]);hist[D.n]=capi(D.n)+1;caderno.unshift({n:D.n,i:D.i,q,r,o:`Feito por ${N}.`});caderno.length=Math.min(caderno.length,40);cartas.push({n:D.n,t:q>=5?D.ob:'Melhorou um pouco. Agradeço por ter me recebido.',lida:0});ajud++;Q.apr.nv+=.25;Q.apr.ats=(Q.apr.ats|0)+1;if(q>=3)W.P.bom=1;
 W.est='sai';W.t=0;W.k=0;W.fala=2;W.rota=[...DENTRO.slice().reverse(),...ROTA.slice().reverse()].slice(1);salva();avisa(`${N} cuidou de ${D.n}: ${INT[D.i].n.toLowerCase()}. ${q>=7?'Ficou melhor do que se esperava.':q>=5?'Funcionou bem.':Q.ins?'Saiu fraco: ninguém dormiu direito nesta casa.':'Ajudou um pouco.'}`,6)}
MAIS.push(d=>{const q=Q.apr;APV.v=0;
 if(q&&q.fora&&q.fora<=hoje_()){q.fora=0;avisa(`${aP().n} voltou, com barro nos sapatos.`,5);salva()}
 const W=visita;
 if(ATD&&(ATD.W!==W||!atOn()||!apB||feito&&ATD.f<4||W?.est==='sai')){if(ATD.W)ATD.W.ap=0;ATD=null;if(apB){apB.rt=[];apB.t=4;apB.g=''}}
 if(!ATD){if(atOn()&&apB?.P.g.visible&&!lg_()&&modo==='jogo'&&!feito&&!prep&&podeAt(W)){ATD={W,f:0,t:0};W.ap=1;irAp(1.7,2.45)}return}
 if(modo!=='jogo'&&modo!=='quin'&&modo!=='livro'&&modo!=='prep')return;
 const B=apB,P=B.P,A=ATD;A.t+=d;B.t=30;const ch=!B.rt.length||A.t>14;
 if(A.f===0){if(W.est!=='porta'){A.f=1;A.t=0}else if(ch){W.est='entra';W.k=0;som1('porta');avisa(`${aP().n} abriu a porta para ${W.D.n}.`,4);A.f=1;A.t=0;irAp(.35,2.0)}}
 else if(A.f===1){if(W.est==='dentro'){W.est='espera';W.t=0;W.fala=3;A.f=2;A.t=0;const [x,z]=livreP(W.P.p.x-.9,W.P.p.z+.35);irAp(x,z)}}
 else if(A.f===2){if(ch){P.yc=mixA(P.yc,Math.atan2(-(W.P.p.x-P.p.x),-(W.P.p.z-P.p.z)),amorte(d,4));B.g='fala';if(A.t>5){A.f=3;A.t=0;irAp(.35,-2.35);B.g='mexe'}}}
 else if(A.f===3){if(ch){A.m=(A.m||0)+d;APV.v=1;B.g=A.m<4?'mexe':'invoca';P.yc=mixA(P.yc,0,amorte(d,4));if(Math.random()<d*5)magia(P.p.clone().add(V(R(-.3,.3),R(.9,1.3),-.45)),INT[W.D.i].c||'#d8b0ff',2,.35);if(A.m>6.5){A.f=4;A.t=0;const [x,z]=livreP(W.P.p.x-.8,W.P.p.z);irAp(x,z);B.g='pega'}}}
 else if(A.f===4&&ch){P.yc=mixA(P.yc,Math.atan2(-(W.P.p.x-P.p.x),-(W.P.p.z-P.p.z)),1);entregaAp(W);ATD=null;B.t=6;B.g='fala'}
});
function mudaAt(){Q.apr.at=Q.apr.at===0?1:0;salva();return Q.apr.at}
function despede(){const A=aP(),q=Q.apr;convL(A.n,'Para de mexer no que estava mexendo.','“Eu atrapalho?”',[op2(IC8(IC.lua),'“Vá descansar uns dias.”','Volta sozinha para casa, e aparece de novo em 5 dias.',()=>{q.fora=hoje_()+5;q.pend=null;pq.vaiA=1;convL(A.n,'Pega só o casaco.','“Cinco dias. Eu conto.” A casa fica quieta.',[]);salva()}),op2(IN('M10 4H5v16h5M9 12h11M16 8l4 4-4 4','#8a3a2a'),'“É hora de ir embora.”','Não volta, e ninguém mais bate pedindo para aprender. Dá para mudar de ideia no menu Hoje.',()=>{Q.apr=null;Q.aprV=1e9;pq.vaiA=1;if(ac)sino([57,60,64]);convL(A.n,'Junta a trouxa sem reclamar.','“O que aprendi aqui, ninguém me tira.” Fecha a porta devagar.',[]);salva()})])}
const opsAp=()=>[op2(IC8(IC.aten),Q.apr.at===0?'Pedir que atenda a porta':'Eu atendo a porta','Hoje: '+(Q.apr.at===0?'você recebe todo mundo.':'recebe as visitas e faz as magias no seu lugar.'),()=>{const v=mudaAt();convL(aP().n,v?'Ajeita o avental.':'Faz que sim.',v?'“Quem bater, eu recebo. Se for coisa pesada, eu chamo você.”':'“Então eu só abro caminho.”',[])}),op2(IN('M10 4H5v16h5M9 12h11M16 8l4 4-4 4','#8a3a2a'),'Mandar embora','Por uns dias, ou de vez.',despede)];
const aprH=()=>{const q=Q.apr,b=(k,t)=>`<button data-apr="${k}">${t}</button>`;if(!q)return Q.aprV>=1e9&&Q.aprF.length<APR.length?`<div class="cofM"><b>Ninguém aprende aqui agora</b><p>Se quiser companhia de novo, deixe a luz da varanda acesa.</p><div class="par" style="grid-template-columns:1fr">${b('chama','Aceitar quem quer aprender')}</div></div>`:'';const n=aP().n;if(q.fora>hoje_())return`<div class="cofM"><b>${n} está fora</b><p>Volta em ${q.fora-hoje_()} ${q.fora-hoje_()>1?'dias':'dia'}.</p><div class="par" style="grid-template-columns:1fr">${b('volta','Chamar de volta')}</div></div>`;
 return`<div class="cofM"><b>${n}: ${aN().toLowerCase()}</b><p>${q.at===0?'Você recebe as visitas.':`Recebe as visitas e faz as magias.${q.ats?` Já cuidou de ${q.ats} ${q.ats>1?'pessoas':'pessoa'}.`:''}`}</p><div class="par">${b('at',q.at===0?'Deixar atender':'Eu atendo')}${b('fora','Dar 5 dias de folga')}</div></div>`};
$('hud').addEventListener('click',e=>{const k=e.target.closest('[data-apr]')?.dataset.apr;if(!k)return;if(k==='at')mudaAt();if(k==='fora'){Q.apr.fora=hoje_()+5;Q.apr.pend=null}if(k==='volta')Q.apr.fora=0;if(k==='chama')Q.aprV=hoje_();salva();uiHoje()});
