(function(){
var T=Object.assign({seatN:'North',seatE:'East',seatS:'South',seatW:'West',lN:'N',lE:'E',lS:'S',lW:'W',
 vNone:'None vulnerable',vNS:'NS vulnerable',vEW:'EW vulnerable',vBoth:'Both vulnerable',board:'Board',dealer:'dealer',
 hideAu:'Hide auction',showAu:'Show auction',noAuA:'Auction not available',noAuT:'No auction available',
 hideEx:'Hide bid explanations',showEx:'Show bid explanations',noEx:'No explanations available',
 fsLabel:'Show diagram full screen',fsTitle:'Full screen',auction:'Auction',bidExpl:'Bid explanations',pass:'Pass',vulLc:'vulnerable',
 example:'Example',vulnerable:'Vulnerable',nonVul:'Non-vulnerable',fsDlg:'Diagram, full screen',fsClose:'Close full screen',
 settings:'Settings',siteSettings:'Site settings',settingsH:'Settings',reset:'Reset to default',handDiagram:'Hand diagram',
 v1:'1 \u00b7 Suit rows',v2:'2 \u00b7 Vertical card boxes',v3:'3 \u00b7 Horizontal cards',v4:'4 \u00b7 Overlapping cards',v5:'5 \u00b7 Fan (single hand only)',
 dealSize:'Deal diagram size',oneSize:'Single hand size',cardColour:'Card colour',hint25:'(variants 2\u20135)',cLight:'Light',cTint:'Tinted',cDark:'Dark',
 suitOrder:'Suit order',hint345:'(variants 3, 4 and 5)',orderNote:'In variants 4 and 5 a void re-orders the suits so that black and red alternate.',
 frames:'Hands in the deal diagram',f1:'F1 \u00b7 Free (no frame)',f4:'F4 \u00b7 Boxes, vulnerability edge',vulTable:'Vulnerability on the table',
 vShow:'Shown (red / green)',vHide:'Not shown (neutral)',theme:'Page theme',tAuto:'Auto',tLight:'Light',tDark:'Dark'},window.MLT_I18N||{});
var VT={none:T.vNone,NS:T.vNS,EW:T.vEW,both:T.vBoth};function SL(s){return T['l'+s]}
var DEF={v:'4',size:'s',card:'light',order:'shcd',theme:'auto',vul:'show',dsz:125,frame:'none'};
var KEY='mlt-settings',roots=[].slice.call(document.querySelectorAll('[data-mlt-root]')),root=roots[0],st=Object.assign({},DEF);
try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in sv)if(k in DEF)st[k]=sv[k]}catch(e){}
var G={s:'♠︎',h:'♥︎',d:'♦︎',c:'♣︎'},SU=['s','h','d','c'];
function sy(k){return '<span class="mlt-s mlt-s--'+k+'">'+G[k]+'</span>'}
function parse(s){var p=s.split('/'),o={};SU.forEach(function(k,i){o[k]=(p[i]||'-')==='-'?[]:p[i].replace(/10/g,'T').split('').map(function(c){return c==='T'?'10':c})});return o}
function voidOrder(base,d){
 var ex=base.split('').filter(function(k){return d[k].length});if(ex.length===4||ex.length<2)return base;
 var bl=ex.filter(function(k){return k==='s'||k==='c'}),rd=ex.filter(function(k){return k==='h'||k==='d'});
 if(Math.abs(bl.length-rd.length)>1)return ex.join('');
 var A,B;if(bl.length>rd.length){A=bl;B=rd}else if(rd.length>bl.length){A=rd;B=bl}else{var f=(ex[0]==='s'||ex[0]==='c');A=f?bl:rd;B=f?rd:bl}
 var o=[];for(var i=0;i<A.length;i++){o.push(A[i]);if(B[i])o.push(B[i])}return o.join('')}
function face(k,v){return '<span class="hc hc--'+k+'" data-k="'+k+'"><span class="hc-i"><span class="hc-ii"><span class="hc-v">'+v+'</span><span class="hc-s">'+sy(k)+'</span></span></span></span>'}
function render(el){
 var d=parse(el.getAttribute('data-hand')),v=el.getAttribute('data-force-v')||st.v,o='';if(v==='5'&&el.closest('.mlt-deal'))v='4';if(el.hasAttribute('data-vlimit')&&v>'2')v='1';el.setAttribute('data-v',v);
 if(v==='1'||v==='2'){
  SU.forEach(function(k){var cs=d[k];
   var c=v==='1'?(cs.length?'<span class="hd-cs">'+cs.join(' ')+'</span>':'<span class="hd-void">–</span>'):(cs.length?cs.map(function(x){return '<span class="hd-c">'+x+'</span>'}).join(''):'<span class="hd-void">–</span>');
   o+='<div class="hd-row hd-row--'+k+'"><span class="hd-sym hd-sym--'+k+'">'+sy(k)+'</span>'+c+'</div>'});
  o='<div class="hd '+(v==='1'?'hd1':'hd3')+'">'+o+'</div>'}
 else if(v==='3'){st.order.split('').forEach(function(k){o+='<span class="hs-g">'+(d[k].length?d[k].map(function(x){return '<span class="mlt-card mlt-card--'+k+' mlt-cardbox"><span class="mlt-cv">'+x+'</span><span class="mlt-cs">'+sy(k)+'</span></span>'}).join(''):'<span class="hs-void">–</span>')+'</span>'});o='<div class="hs">'+o+'</div>'}
 else{var ord=voidOrder(st.order,d),cs=[];ord.split('').forEach(function(k){d[k].forEach(function(x){cs.push([k,x])})});
  var n=cs.length;o=cs.map(function(c,i){var h=face(c[0],c[1]);return v==='5'?h.replace('class="hc ','style="--r:'+((i-(n-1)/2)*3).toFixed(1)+';z-index:'+i+'" class="hc '):h}).join('');
  o='<div class="'+(v==='4'?'ho':'hf')+'">'+o+'</div>'}
 var lab=el.getAttribute('data-label');el.innerHTML=(lab?'<div class="mlt-hand__lab">'+lab+'</div>':'')+o}
function apply(){
 var th=st.theme==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):st.theme;
 roots.forEach(function(r){r.setAttribute('data-mlt-theme',r.getAttribute('data-force-theme')||th);r.setAttribute('data-mlt-size',st.size);r.setAttribute('data-mlt-card',st.card);r.setAttribute('data-mlt-order',st.order);r.setAttribute('data-mlt-hand',st.v);r.setAttribute('data-mlt-vul',st.vul);r.setAttribute('data-mlt-box','light');r.setAttribute('data-mlt-pass','word')});
 deals();document.querySelectorAll('.mlt-hand').forEach(render);afterDeals();sync();
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}

var SEATS={N:T.seatN,E:T.seatE,S:T.seatS,W:T.seatW},HS={s:1,m:1.125,l:1.4},HS3={s:1.125,m:1.4,l:1.75},STN={s:1.8,m:2.2,l:2.8};
function need(n,el,fpx){var v=st.v;if(v==='5'&&n===2)v='4';if(n===4&&v>'2')v='1';var hs=fpx||HS[st.size]*16;if(v==='4')return (12*STN[st.size]+3.6)*(fpx||16);if(v==='5')return (12*STN[st.size]+5.4)*(fpx||16);return (n===2?{1:23,2:28,3:25}:{1:11,2:13,3:20})[v]*hs+((el&&el.getAttribute('data-frame')&&el.getAttribute('data-frame')!=='none')?40:0)}
function dealHands(el){var o={},ord=[];(el.getAttribute('data-deal')||'').split(';').forEach(function(p){p=p.trim();if(!p)return;var s=p.charAt(0);o[s]=p.slice(2);ord.push(s)});return {o:o,ord:ord}}
function renderDeal(el){
 var dh=dealHands(el),n=dh.ord.length,dealer=el.getAttribute('data-dealer'),vul=el.getAttribute('data-vul')||'none',bd=el.getAttribute('data-board');
 function cl(s){var v=(vul==='both'||(vul==='NS'&&(s==='N'||s==='S'))||(vul==='EW'&&(s==='E'||s==='W')))?' is-vul':'';return v}
 var vt=VT[vul]||'';
 var info='<div class="dl-info"><div class="dl-kt" role="img" aria-label="'+T.board+' '+(bd||'')+(dealer?', '+T.dealer+' '+SEATS[dealer]:'')+', '+vt+'"><div class="dl-kt-t"><span><b>'+(bd||'')+'</b><span class="dl-kt-m">'+''+vt+'</span></span></div>'+['N','E','S','W'].map(function(s){return '<span class="dl-kt-e dl-kt-e--'+s+(cl(s).indexOf('is-vul')>-1?' is-vul':'')+'"></span>'}).join('')+['N','W','E','S'].map(function(s){return '<span class="dl-s dl-s--'+s+cl(s)+'">'+SL(s)+'</span>'}).join('')+'</div><div class="dl-meta">'+''+vt+'</div></div>';
 var hands=['N','E','S','W'].filter(function(s){return dh.o[s]}).map(function(s){return '<div class="dl-h dl-h--'+s+(cl(s).indexOf('is-vul')>-1?' is-vul':'')+'"><div class="mlt-hand"'+(n===4?' data-vlimit="2"':'')+' data-hand="'+dh.o[s]+'" data-label="'+SEATS[s]+'"></div></div>'}).join('');
 var aTxt=el.getAttribute('data-auction');if(dealer&&(!aTxt||!aTxt.trim()))aTxt='?';var notes=el.getAttribute('data-notes'),hasN=!!(notes&&notes.replace(/\|/g,'').trim()),exs=el.getAttribute('data-ex')||'hide';
 var vt2=VT[vul]||'';
 var extra='';
 if(n===4){extra='<div class="dl-id"><b>'+T.board+' '+(bd||'')+'</b>'+'<span>'+vt2+'</span></div><div class="dl-tk"></div>'+auction(aTxt,dealer,null,vul,notes)}
 var hasA=!!aTxt,au=el.getAttribute('data-au')||'show',fsm=el.hasAttribute('data-fs');
 var tb='<div class="dl-tb">'+(n===4?'<button type="button" class="dl-btn dl-btn--au" aria-pressed="'+(hasA&&au==='show')+'"'+(hasA?'':' disabled')+' aria-label="'+(hasA?(au==='show'?T.hideAu:T.showAu):T.noAuA)+'" title="'+(hasA?(au==='show'?T.hideAu:T.showAu):T.noAuT)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg></button>':'')+(n===4?exBtn(hasN&&hasA&&au==='show',exs):'')+(fsm?'':'<button type="button" class="dl-btn dl-btn--fs" aria-label="'+T.fsLabel+'" title="'+T.fsTitle+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5M10.5 8v5M8 10.5h5"/></svg></button>')+'</div>';
 extra+=tb;
 el.setAttribute('data-n',n);if(n===2){var hl=hands.split('</div></div>').filter(Boolean).map(function(x){return x+'</div></div>'});el.innerHTML=hl[0]+info+hl[1]+tb}else el.innerHTML=info+hands+extra}
function exBtn(on,exs){return '<button type="button" class="dl-btn dl-btn--ex" aria-pressed="'+(exs==="show")+'"'+(on?'':' disabled')+' aria-label="'+(exs==='show'?T.hideEx:T.showEx)+'" title="'+(on?(exs==='show'?T.hideEx:T.showEx):T.noEx)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/></svg></button>'}
var GL={s:'\u2660\uFE0E',h:'\u2665\uFE0E',d:'\u2666\uFE0E',c:'\u2663\uFE0E'};
function bidHtml(t){var m=/^([1-7])([shdcn])$/i.exec(t);if(m){var k=m[2].toLowerCase(),n=m[1];var x=k==='n'?n+'<span class="mlt-nt">NT</span>':(n==='1'?'<span class="mlt-d1">1</span>':n)+'<span class="mlt-s mlt-s--'+k+'">'+GL[k]+'</span>';return '<span class="mlt-bid mlt-bid--'+k+'">'+x+'</span>'}
 var u=t.toUpperCase();if(u==='P')return '<span class="mlt-bid mlt-bid--pass"><span class="au-pt">'+T.pass+'</span></span>';if(u==='X')return '<span class="mlt-bid mlt-bid--dbl">X</span>';if(u==='XX')return '<span class="mlt-bid mlt-bid--redbl">XX</span>';if(u==='?')return '<span class="mlt-bid mlt-bid--off">?</span>';return t}
function auction(a,dealer,me,vul,notes,btn){if(!a)return '<div class="dl-auw"></div>';var seats=['W','N','E','S'],ord=['N','E','S','W'],off=seats.indexOf(dealer||'N');
 var h=seats.map(function(s){var v=vul==='both'||(vul==='NS'&&(s==='N'||s==='S'))||(vul==='EW'&&(s==='E'||s==='W'));return '<th class="mlt-table__c'+(s===me?' is-me':'')+'" scope="col"'+(v?' aria-label="'+SEATS[s]+', '+T.vulLc+'"':'')+'>'+(v?'<span class="au-vs">'+SL(s)+'</span>':SL(s))+'</th>'}).join('');
 var toks=a.trim().split(/\s+/),ts=[];for(var i=0;i<off;i++)ts.push('');toks.forEach(function(t){ts.push(t)});
 var rows='';for(var r=0;r<ts.length;r+=4){var row='';for(var c=0;c<4;c++){var t=ts[r+c];row+='<td class="mlt-table__c">'+(t?bidHtml(t):'')+'</td>'}rows+='<tr>'+row+'</tr>'}
 var ex='',nt=notes?notes.split('|'):[];toks.forEach(function(t,i){var m=(nt[i]||'').trim();if(m)ex+='<div class="dl-ex-r">'+bidHtml(t)+'<span class="dl-ex-m">'+m+'</span></div>'});
 return '<div class="dl-auw"><div class="dl-auh">'+(btn||'')+'<div class="dl-au"><table class="mlt-table"><caption class="au-cap">'+T.auction+'</caption><thead><tr>'+h+'</tr></thead><tbody>'+rows+'</tbody></table></div></div>'+(ex?'<div class="dl-ex" role="list" aria-label="'+T.bidExpl+'">'+ex+'</div>':'')+'</div>'}
function layDeal(el){
 var n=+el.getAttribute('data-n'),fsm=el.hasAttribute('data-fs'),host=fsm?el.parentNode:null,base=16*st.dsz/100,f;
 if(n===4){
  el.setAttribute('data-layout','compass');
  var aw=fsm?host.clientWidth-32:Math.max(200,el.clientWidth-8);
  el.style.setProperty('--df',(fsm?16:base)+'px');
  var fs=fsm?16:base,q=function(s){var h=el.querySelector(s);return h?h.getBoundingClientRect().width/fs:0};
  function meas(){var eq=el.getAttribute('data-frame')==='edge';if(eq){el.removeAttribute('data-eq');el.style.removeProperty('--hwv');el.style.removeProperty('--hhv');var hw=0,hh=0;['N','E','S','W'].forEach(function(s){var h=el.querySelector('.dl-h--'+s);if(h){var r=h.getBoundingClientRect();hw=Math.max(hw,r.width/fs);hh=Math.max(hh,r.height/fs)}});el.style.setProperty('--hwv',hw.toFixed(3)+'em');el.style.setProperty('--hhv',hh.toFixed(3)+'em');el.setAttribute('data-eq','1');var sw0=Math.max(hw,q('.dl-id'),q('.dl-auw'),q('.dl-tb')),cw0=Math.max(q('.dl-info'),hw);return {sw:sw0,K:2*sw0+cw0}}var sw=Math.max(q('.dl-h--W'),q('.dl-h--E'),q('.dl-id'),q('.dl-auw'),q('.dl-tb')),cw=Math.max(q('.dl-info'),q('.dl-h--N'),q('.dl-h--S'));return {sw:sw,K:2*sw+cw}}
  el.removeAttribute('data-au-pos');el.style.removeProperty('--aul');el.style.removeProperty('--aut');
  el.setAttribute('data-au-lay','side');var mm=meas();
  if(el.getAttribute('data-ex')==='show'&&el.getAttribute('data-au')!=='hide'){var okS=fsm?aw>=560:mm.K*base*.78<=aw;if(!okS){el.setAttribute('data-au-lay','below');mm=meas()}}
  var sw=mm.sw,K=mm.K;f=Math.min(fsm?220:base,aw/K);
  var aE=el.querySelector('.dl-auw'),left=false,lay0=el.getAttribute('data-au-lay');
  if(!fsm&&aE&&el.getAttribute('data-au')!=='hide'){
   el.setAttribute('data-au-pos','left');el.setAttribute('data-au-lay','below');
   var q2=function(s){var h=el.querySelector(s);return h?h.getBoundingClientRect().width/fs:0};
   var sw2=Math.max(q2('.dl-h--W'),q2('.dl-h--E'),q2('.dl-id'),q2('.dl-tb')),cw2=Math.max(q2('.dl-info'),q2('.dl-h--N'),q2('.dl-h--S')),K2=2*sw2+cw2,f2=Math.min(base,aw/K2),aw2=q2('.dl-auw')*f2;
   if((aw-K2*f2)/2>=aw2+14){left=true;sw=sw2;K=K2;f=f2}else{el.removeAttribute('data-au-pos');el.setAttribute('data-au-lay',lay0)}
  }
  el.style.setProperty('--sw',sw.toFixed(2)+'em');el.style.setProperty('--df',f.toFixed(2)+'px');
  for(var it=0;it<3&&!fsm;it++){var L=1e9,R=-1e9;[].slice.call(el.children).forEach(function(c){if(left&&c===aE)return;var r=c.getBoundingClientRect();if(r.width){L=Math.min(L,r.left);R=Math.max(R,r.right)}});var wd=R-L;if(wd>aw+1){f*=aw/wd*.995;el.style.setProperty('--df',f.toFixed(2)+'px')}else break}
  if(left){var er=el.getBoundingClientRect(),L2=1e9,T2=1e9;[].slice.call(el.children).forEach(function(c){if(c===aE)return;var r=c.getBoundingClientRect();if(r.width){L2=Math.min(L2,r.left);T2=Math.min(T2,r.top)}});el.style.setProperty('--aul',Math.round(L2-er.left-aE.getBoundingClientRect().width-14)+'px');el.style.setProperty('--aut',Math.round(T2-er.top)+'px')}
  if(fsm){var h=el.getBoundingClientRect().height,ah=host.clientHeight-32;if(h>ah){f*=ah/h;el.style.setProperty('--df',f.toFixed(2)+'px')}}
  return}
 var v2=st.v==='5'?'4':st.v,fac=v2==='3'?HS3[st.size]:(v2==='4'?1:HS[st.size]);f=fsm?16:Math.min(16*fac*st.dsz/100,Math.max(8,(el.clientWidth-8)/9.2));el.style.setProperty('--df',f+'px');var nd=need(n,el,f);el.style.setProperty('--need',Math.round(nd)+'px');el.setAttribute('data-layout','stack');
 if(fsm){var aw2=host.clientWidth-32,ah2=host.clientHeight-32,h2=el.getBoundingClientRect().height;f=Math.min(220,aw2/(nd/16),ah2/(h2/16));el.style.setProperty('--df',f.toFixed(2)+'px');el.style.setProperty('--need',Math.round(need(n,el,f))+'px')}}
function oneInfo(el){
 var ex=el.getAttribute('data-example')||'',vul=el.getAttribute('data-vul'),seat=el.getAttribute('data-seat')||'S';
 if(!ex)return '';
 function isv(s){return vul==='both'||(vul==='NS'&&(s==='N'||s==='S'))||(vul==='EW'&&(s==='E'||s==='W'))}
 var me=isv(seat);return '<div class="one-id">'+(ex?'<b>'+T.example+' '+ex+'</b>':'')+(vul?'<span class="dl-chip'+(me?' is-vul':'')+'">'+(me?T.vulnerable:T.nonVul)+'</span>':'')+'</div>'}
function renderOne(el){
 var au=el.getAttribute('data-auction'),seat=el.getAttribute('data-seat'),dl=el.getAttribute('data-dealer'),notes=el.getAttribute('data-notes'),hasN=!!(notes&&notes.replace(/\|/g,'').trim());if(dl&&(!au||!au.trim()))au='?';var exs=el.getAttribute('data-ex')||'hide',lab=el.getAttribute('data-label')||(seat?SEATS[seat]:'');
 el.innerHTML='<div class="one-side">'+oneInfo(el)+'</div><div class="one-main">'+(au?auction(au,dl||'N',seat||'S',el.getAttribute('data-vul'),notes,hasN?exBtn(true,exs):''):'')+'<div class="mlt-hand" data-hand="'+el.getAttribute('data-hand')+'"'+(lab?' data-label="'+lab+'"':'')+'></div></div>'}
function needOne(){var v=st.v,hs=HS[st.size]*16,h3=HS3[st.size]*16;if(v==='4')return (12*STN[st.size]+3.6)*16;if(v==='5')return (12*STN[st.size]+5.4)*16;return {1:11*hs,2:14*hs,3:25*h3}[v]}
function layOne(el){var mn=el.querySelector('.one-main');el.setAttribute('data-au-lay','side');var aw0=el.querySelector('.dl-auw');if(mn&&aw0&&aw0.getBoundingClientRect().width>mn.clientWidth+1)el.setAttribute('data-au-lay','below');var nd=Math.round(needOne());el.style.setProperty('--hneed',nd+'px');var s=el.querySelector('.one-id'),sw=s?s.getBoundingClientRect().width:0;el.setAttribute('data-layout',(!sw||el.clientWidth>=nd+2*(sw+20))?'side':'stack')}
function openFs(src){
 var rt=src.closest('[data-mlt-root]')||root,ov=document.createElement('div'),x=document.createElement('button'),d=document.createElement('div');
 ov.className='mlt-fs';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',T.fsDlg);
 x.type='button';x.className='mlt-fs-x';x.setAttribute('aria-label',T.fsClose);x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 d.className='mlt-deal';['data-board','data-dealer','data-vul','data-deal','data-auction','data-au','data-notes','data-ex'].forEach(function(a){if(src.hasAttribute(a))d.setAttribute(a,src.getAttribute(a))});d.setAttribute('data-fs','1');
 ov.appendChild(x);ov.appendChild(d);rt.appendChild(ov);document.body.style.overflow='hidden';
 function lay(){renderDeal(d);d.querySelectorAll('.mlt-hand').forEach(render);layDeal(d)}
 lay();x.focus();
 function close(){window.removeEventListener('resize',lay);document.removeEventListener('keydown',key,true);ov.remove();document.body.style.overflow='';var b=src.querySelector('.dl-btn--fs');b&&b.focus()}
 function key(e){if(e.key==='Escape'){e.stopPropagation();close()}}
 x.onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close()});window.addEventListener('resize',lay);document.addEventListener('keydown',key,true);
 d.addEventListener('click',function(e){var b=e.target.closest('.dl-btn--au,.dl-btn--ex');if(!b||b.disabled)return;var k=b.classList.contains('dl-btn--au')?'data-au':'data-ex',cur=d.getAttribute(k)||(k==='data-au'?'show':'hide');d.setAttribute(k,cur==='show'?'hide':'show');lay()})}
document.addEventListener('click',function(e){var b=e.target.closest('.dl-btn');if(!b||b.disabled)return;var el=b.closest('.mlt-deal,.mlt-one');if(!el||el.hasAttribute('data-fs'))return;
 if(b.classList.contains('dl-btn--fs')){openFs(el);return}
 var k=b.classList.contains('dl-btn--au')?'data-au':'data-ex',cur=el.getAttribute(k)||(k==='data-au'?'show':'hide');el.setAttribute(k,cur==='show'?'hide':'show');
 if(el.classList.contains('mlt-one')){renderOne(el);el.querySelectorAll('.mlt-hand').forEach(render);layOne(el)}else{renderDeal(el);el.querySelectorAll('.mlt-hand').forEach(render);layDeal(el)}});
var ro=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){e.target.classList.contains('mlt-one')?layOne(e.target):layDeal(e.target)})}):null;
function deals(){document.querySelectorAll('.mlt-deal').forEach(function(el){el.setAttribute('data-frame',st.frame);renderDeal(el)});document.querySelectorAll('.mlt-one').forEach(renderOne)}
function afterDeals(){document.querySelectorAll('.mlt-one').forEach(function(el){layOne(el);if(ro&&!el.__ro){ro.observe(el);el.__ro=1}});document.querySelectorAll('.mlt-deal').forEach(function(el){layDeal(el);if(ro&&!el.__ro){ro.observe(el);el.__ro=1}})}
var panel,btn;
function seg(id,key,items,cls){return '<div class="mlt-seg '+(cls||'')+'" data-key="'+key+'" role="group" aria-labelledby="'+id+'">'+items.map(function(i){return '<button type="button" data-val="'+i[0]+'" aria-pressed="false">'+i[1]+'</button>'}).join('')+'</div>'}
function sync(){if(!panel)return;var z=panel.querySelector('#mlt-dsz');z.value=st.dsz;panel.querySelector('#mlt-dsz-o').textContent=st.dsz+'%';panel.querySelectorAll('.mlt-seg').forEach(function(g){var k=g.getAttribute('data-key');g.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-val')===st[k])})});
 var c=panel.querySelector('[data-key=card]');c.querySelectorAll('button').forEach(function(b){b.disabled=st.v==='1'});
 panel.querySelector('[data-key=order]').querySelectorAll('button').forEach(function(b){b.disabled=!(st.v==='3'||st.v==='4'||st.v==='5')})}
function build(){
 btn=document.createElement('button');btn.type='button';btn.className='mlt-set-btn';btn.setAttribute('aria-label',T.settings);btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','mlt-set');
 btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06A2 2 0 1 1 7.08 4.14l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg>';
 panel=document.createElement('div');panel.className='mlt-set';panel.id='mlt-set';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',T.siteSettings);
 panel.innerHTML='<h2>'+T.settingsH+' <button type="button" class="reset">'+T.reset+'</button></h2>'
 +'<h3 id="s-v">'+T.handDiagram+'</h3>'+seg('s-v','v',[['1',T.v1],['2',T.v2],['3',T.v3],['4',T.v4],['5',T.v5]],'mlt-seg--v')
 +'<h3 id="s-z">'+T.dealSize+' <output id="mlt-dsz-o"></output></h3><input type="range" id="mlt-dsz" min="60" max="200" step="5" aria-labelledby="s-z">'
 +'<h3 id="s-s">'+T.oneSize+'</h3>'+seg('s-s','size',[['s','S'],['m','M'],['l','L']])
 +'<h3 id="s-c">'+T.cardColour+' <span class="hint">'+T.hint25+'</span></h3>'+seg('s-c','card',[['light',T.cLight],['tint',T.cTint],['dark',T.cDark]])
 +'<h3 id="s-o">'+T.suitOrder+' <span class="hint">'+T.hint345+'</span></h3>'+'<p class="hint" style="margin:0 0 6px;font-size:.75rem;color:var(--mlt-ink-soft)">'+T.orderNote+'</p>'+seg('s-o','order',[['shcd','\u2660 \u2665 \u2663 \u2666'],['shdc','\u2660 \u2665 \u2666 \u2663']])
 +'<h3 id="s-f">'+T.frames+'</h3>'+seg('s-f','frame',[['none',T.f1],['edge',T.f4]])+'<h3 id="s-u">'+T.vulTable+'</h3>'+seg('s-u','vul',[['show',T.vShow],['hide',T.vHide]])
 +'<h3 id="s-t">'+T.theme+'</h3>'+seg('s-t','theme',[['auto',T.tAuto],['light',T.tLight],['dark',T.tDark]]);
 root.appendChild(btn);root.appendChild(panel);
 panel.addEventListener('input',function(e){if(e.target.id==='mlt-dsz'){st.dsz=+e.target.value;apply()}});
 panel.addEventListener('click',function(e){var b=e.target.closest('button[data-val]');if(b&&!b.disabled){st[b.parentNode.getAttribute('data-key')]=b.getAttribute('data-val');apply()}if(e.target.classList.contains('reset')){st=Object.assign({},DEF);apply()}});
 function tog(o){panel.hidden=!o;btn.setAttribute('aria-expanded',o)}
 btn.onclick=function(){tog(panel.hidden)};
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){tog(false);btn.focus()}});
 document.addEventListener('click',function(e){if(!panel.hidden&&!panel.contains(e.target)&&!btn.contains(e.target))tog(false)});
 matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(st.theme==='auto')apply()})}
build();apply();window.mltSettings={get:function(){return st},set:function(o){Object.assign(st,o);apply()}};
})();
