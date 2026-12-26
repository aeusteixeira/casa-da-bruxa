// ---- terra e clima: cada erva tem o seu tempo, a terra cansa, e o céu avisa antes ----
Object.assign(Q,{hor:null,cob:-1,cli:-1,sin:-1});
MAT.adu=['Adubo curtido','adubo','adubos','Esterco e palha, descansados. A terra agradece devagar.',[['M8 30q2-12 12-12t12 12z','#4a3626'],['M12 30q3-7 8-7t8 7z','#6a4c30'],['M20 18q-1-6-5-7M20 18q1-7 6-8',0,1.6]]];
// [dias até a colheita, melhor estação (0 outono, 1 inverno, 2 primavera, 3 verão), sede (0 seca, 1 média, 2 muita), frio (0 sofre, 1 aguenta, 2 gosta)]
const PLT_n={lavanda:[1.9,3,0,1],camomila:[1.2,2,1,1],alecrim:[1.8,3,0,1],arruda:[1.5,2,0,1],salvia:[1.6,3,0,1],manjericao:[1.0,3,2,0],rosa:[2.4,2,1,1],artemisia:[1.4,0,0,2],hortela:[.9,2,2,1],melissa:[1.1,2,2,0],calendula:[1.3,0,1,1],tomilho:[1.6,3,0,2],louro:[2.2,0,1,1],guine:[1.7,3,1,0],verbena:[1.4,3,1,1],urtiga:[1.0,0,2,2],violeta:[1.6,1,2,2],hiperico:[1.7,3,0,1],dama:[2.0,3,1,0],capim:[1.1,3,1,0],boldo:[1.3,2,1,0],espada:[2.2,3,0,0],aroeira:[2.4,0,0,1],sabugueiro:[1.6,0,1,2],visco:[1.8,1,1,2]}, pltD=c=>PLT_n[c.id]||[1.6,2,1,1];
const EST4=['outono','inverno','primavera','verão'], hrt=c=>{Q.hor??={};const k=c.vas?'v'+c.id:c.id;return Q.hor[k]??=[.6,.85]};
// o dia de cada um: a temperatura anda aos poucos, e o tempo sai dela
const cliT=n=>[16,8,18,26][estD(n)]+(no(n*.31+3,7.3)-.5)*13, CLI={
 sol:['Céu aberto','M12 7a5 5 0 1 0 .1 0zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',.45],
 cal:['Calor forte','M12 7a5 5 0 1 0 .1 0zM12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',.95],
 nub:['Nublado','M6 18a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.500 4.500 0 0 1 0 9z',.25],
 ven:['Vento','M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7',.70],
 chu:['Chuva','M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.500 4.500 0 0 1 0 9zM8 17l-1 4M12 17l-1 4M16 17l-1 4',.15],
 tem:['Temporal','M6 13a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.500 4.500 0 0 1 0 9zM13 13l-4 5h5l-3 5',.1],
 gea:['Geada de madrugada','M12 2v20M3 7l18 10M21 7L3 17M9 3l3 3 3-3M9 21l3-3 3 3',.30]};
const cliD=n=>{n=Math.floor(n);const t=cliT(n),r=chuvaH(n);if(r)return n>3&&t>13&&ha(n*5+1,61)>.62?'tem':'chu';if(n<3)return'sol';if(t<7.5)return'gea';if(t>27)return'cal';const w=no(n*.47+20,9.1);return w>.66?'ven':w<.36?'nub':'sol'};
const cliH=()=>{const n=Math.floor(diaN),t=mix(cliT(n),cliT(n+1),hora/24),k=cliD(n);return Math.round(t+4.5*Math.cos((hora-14.5)/24*TAU)-(chove()?3:0)-(k==='gea'&&hora<8?4:0))};
const secaN=n=>{let k=0;while(k<9&&n-k>=0&&!chuvaH(n-k))k++;return k};
// quanto a planta anda por dia, de 0 a uns 1,5
function andaP_(c){const [,b,s,f]=pltD(c),[u,so]=hrt(c),e=estN(),df=Math.min((e-b+4)%4,(b-e+4)%4),t=cliT(diaN);let k=[1.25,.85,.55][df];if(!c.mato){k*=s===0?(u>.9?.75:u<.06?.6:1):s===1?(u<.25?.4:1):(u<.4?.28:1.1);k*=.55+.5*so}k*=f===0?(t<9?.45:t<13?.75:1):f===2?(t>27?.6:1):(t>30?.75:1);return k}
const diasP=c=>(1-c.cr)*pltD(c)[0]/Math.max(.05,andaP_(c));
let cliA=null;
function cresceD(dt){const k=cliD(diaN),sec=CLI[k][2];for(const c of canteiros){if(c.ven||c.mor)continue;const h=hrt(c);if(c.reg&&!c.rg0)h[0]=1;if(chove()&&!c.mato)h[0]=1;h[0]=Math.max(0,h[0]-dt*sec*(c.vas?1.25:1));if(c.cr_>.9&&c.cr<.2&&!c.mato)h[1]=Math.max(.1,h[1]-.15);h[1]=Math.min(1,h[1]+dt*.035);c.reg=h[0]>.42?1:0;c.rg0=c.reg;if(c.cr<1&&!semE(c))c.cr=Math.min(1,c.cr+dt/pltD(c)[0]*andaP_(c));c.cr_=c.cr}}
// a madrugada cobra de quem não foi coberto
function noiteC(n){const k=cliD(n),cb=Q.cob===n,l=canteiros.filter(c=>!c.mato&&!c.ven&&!c.mor&&!semE(c));if(k==='gea'){const s=l.filter(c=>pltD(c)[3]===0&&c.cr>.15);if(cb)return s.length?'Geou, e a palha segurou. Nada queimou.':'Geou de madrugada. A horta nem sentiu.';for(const c of s)c.cr=Math.max(.1,c.cr*.5);return s.length?`Geou. ${s.map(c=>ERV[c.id].n).slice(0,3).join(', ')} ${s.length>1?'queimaram nas pontas e voltaram':'queimou nas pontas e voltou'} um pouco. A raiz está viva.`:null}
 return null}
function vesP(){// os sinais da véspera: bicho, céu e osso sabem primeiro
 const n=Math.floor(diaN)+1,k=cliD(n),a=cliD(n-1);if(k===a&&k!=='gea')return null;return{gea:'O céu limpou de repente e o ar parou. As galinhas subiram cedo. Esta noite gela: cubra as plantas de calor.',tem:'As formigas estão mudando de casa, e o joelho de alguém doeu. Vem temporal amanhã: cubra a horta.',chu:'Os sapos começaram antes da hora. Amanhã chove, não precisa regar.',cal:'O sol se pôs vermelho e sem nuvem. Amanhã vai ser quente: a terra vai secar depressa.',ven:'As folhas mostraram o lado de baixo. Amanhã venta.'}[k]||null}
MAIS.push(d=>{const t=diaN+hora/24;if(cliA===null||modo==='menu'||son||t<cliA||t-cliA>400){cliA=t;for(const c of canteiros){c.cr_=c.cr;c.rg0=c.reg}return}let dt=t-cliA;if(dt<=0)return;cliA=t;
 for(let r=dt;r>1e-9;r-=.25)cresceD(Math.min(.25,r));if(modo!=='jogo'&&modo!=='pausa')return;
 const n=Math.floor(diaN);if(Q.cli<0)Q.cli=n;if(Q.cli<n&&hora>5.2&&!TMP.on){let tx=null;for(let k=Math.max(Q.cli+1,n-3);k<=n;k++)tx=noiteC(k)||tx;Q.cli=n;if(Q.cob<n)Q.cob=-1;const cm=Q.cdo.ok&&Q.cdo.b.length&&Q.cdo.come>=n-1;if(cm)poeMt('adu',1);for(const c of canteiros)mostraC(c);const sc=secaN(n);if(!tx&&sc>4&&sc%2)tx=`Faz ${sc} dias que não chove. A terra está abrindo, e só a sua mão rega.`;if(tx)setTimeout(()=>avisa(tx,8),dorme?6200:3500);salva()}
 if(Q.sin!==n&&hora>16.8&&hora<21&&modo==='jogo'&&!visita&&!lg_()&&Q.ens>=8&&avisoT<=0){Q.sin=n;const v=vesP();if(v)avisa(v,9)}});
// olhar a terra: nada fica escondido
const umT=u=>u>.8?'encharcada':u>.42?'úmida':u>.15?'quase seca':'seca', soT=s=>s>.8?'gorda':s>.5?'boa':s>.3?'cansada':'esgotada';
function olhaT(c){const [,b,s,f]=pltD(c),[u,so]=hrt(c),q=diasP(c),e=estN();avisa(`${ERV[c.id].n}: gosta ${b===e?'desta estação':`d${b===2?'a':'o'} ${EST4[b]}`} e de terra ${['seca','úmida','molhada'][s]}${f?'':', e sofre com geada'}. A terra está ${umT(u)} e ${soT(so)}. ${c.cr>.97?'Pronta para colher.':q<.6?'Fica pronta ainda hoje.':q<1.5?'Falta mais ou menos um dia.':`Faltam uns ${Math.round(q)} dias.`}`,9,c.id)}
ACL.push(l=>{if(lg_()||son||eu.p.z<4.6&&Math.abs(eu.p.x)<4.6)return;let m=null,mq=.75;for(const c of canteiros){if(c.mato||c.ven||c.mor||semE(c)||c.arv&&!c.vas)continue;const q=c.arv?dxz(c.p)-.25:dCant(c);if(q<mq){mq=q;m=c}}if(!m)return;const h=hrt(m);if(m.cr<.98&&h[1]<.55&&temMt('adu'))l.push([mq-.05,{e:m.id,t:`Adubar ${ERV[m.id].n.toLowerCase()}`,ic:matI('adu'),f:()=>{pagaMt({adu:1});h[1]=1;colhe=1;if(ac)som1('folha');magia(m.p.clone().setY(.4),'#8a6a44',14,.4);avisa('A terra escureceu e ficou fofa. Vai render por muitas colheitas.',4);salva()}}]);
 const n=Math.floor(diaN)+1,k=cliD(n);if((k==='gea'||k==='tem')&&hora>14&&Q.cob!==n)l.push([mq-.12,{t:'Cobrir a horta com palha',ic:IC8(IC.casa,'#8a7440'),f:()=>{Q.cob=n;colhe=1.2;if(ac)rui(900,2,.12,.5);magia(V(-5.5,.6,10.3),'#d8c070',50,3);avisa(k==='gea'?'Palha por cima de tudo. O frio que passe por cima.':'Palha por cima e pedra nas pontas. Que venha a água.',5);salva()}}]);
 if(m.cr<.98&&m.reg)l.push([mq+.02,{e:m.id,t:`Olhar a terra: ${ERV[m.id].n.toLowerCase()}`,f:()=>olhaT(m)}])});
// palha sobre os canteiros, na noite em que foi posta
const palG=new T3.Group();mundo.add(palG);let palK='';MAIS.push(()=>{const v=Q.cob>=0&&lg_()===0;palG.visible=v;if(!v)return;const L=canteiros.filter(c=>!c.mato&&!c.arv&&!c.ven),k=L.map(c=>c.p.x.toFixed(1)+c.p.z.toFixed(1)).join();if(k===palK)return;palK=k;palG.clear();comS(5901,()=>{const l=[];for(const c of L)for(let i=0;i<46;i++)l.push([cxR(R(.5,1.1),.02,.03),varia(pick(['#c8ac60','#b89a50','#d8c078']),.08),M4(c.p.x+R(-.8,.8),R(.50,.66),c.p.z+R(-.6,.6),1,1,1,R(-.2,.2),R(0,3),R(-.2,.2))]);grM(l,mFl,palG)})});
// o tempo no canto da tela, e o que ele faz com a luz e o ar
{const s=document.createElement('span');s.id='cliX';$('cabD').insertBefore(s,$('cofX'));document.head.insertAdjacentHTML('beforeend','<style>#cliX{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:38px;font-weight:700;font-size:15px;line-height:1.05;color:#f0e2c0}#cliX svg{width:24px;height:24px;fill:none;stroke:#f0d9a0;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}</style>')}
let cliK='',raiT=9,raiF=0,venT_=0;
MAIS.push(d=>{const n=Math.floor(diaN),k0=cliD(n),k=(k0==='chu'||k0==='tem')&&!chove()?'nub':k0==='gea'&&hora>9?'sol':k0,g=cliH(),s=k+g;if(s!==cliK){cliK=s;$('cliX').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${CLI[k][1]}"/></svg>${g}°`;$('cliX').title=`${CLI[k][0]}, ${g} graus`}
 if(lg_()||son||fora_()||CENA.on||modo==='menu')return;if(k==='nub')sol.intensity*=.72;if(k==='cal')sol.intensity*=1.12;
 if(k0==='tem'&&chove()){if((raiT-=d)<0){raiT=7+Math.random()*14;raiF=.22;if(ac)setTimeout(()=>{rui(70,1,.5,2.2,'lowpass',.05);rui(130,1,.25,1.2,'lowpass',.02)},500+Math.random()*1400)}if(raiF>0){raiF-=d;sol.intensity+=2.2*Math.max(0,raiF/.22)*(Math.sin(tempo*60)>-.3?1:.3)}}
 if((k==='ven'||k0==='tem'&&chove())&&(venT_-=d)<0){venT_=.22;const a=eu.p;magia(V(a.x-6+Math.random()*12,.6+Math.random()*1.8,a.z-5+Math.random()*9),['#a8763a','#8a5a2a','#b89a50'][Math.random()*3|0],1,.8);if(ac&&!dentroC()&&Math.random()<.10)rui(320,1,.09,1.6,'bandpass',.4)}});
