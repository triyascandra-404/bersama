/* Cosmic Chaos: kejutan visual (astronaut, UFO, planet, alien, komet, koin) + interaksi kartu/ikon/tombol.
   Murni animasi: tidak mengubah data, login, atau API. Jarang muncul, tidak menangkap sentuhan, mati saat prefers-reduced-motion. */
(function(){
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches,M=innerWidth<640,rnd=function(a,b){return a+Math.random()*(b-a)},pick=function(a){return a[Math.random()*a.length|0]};
  var C=window.Chaos={rate:1,ev:{}};
  if(R){C.fire=C.coins=C.after=C.celebrate=function(){};return}
  var layer=document.createElement('div');layer.id='chaos';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
  var S={
    astro:'<svg viewBox="0 0 48 48"><rect x="17" y="39" width="6" height="8" rx="3" fill="#D9DDF5"/><rect x="25" y="39" width="6" height="8" rx="3" fill="#D9DDF5"/><rect x="8" y="27" width="7" height="12" rx="3.5" fill="#A99BFF"/><rect x="14" y="25" width="20" height="17" rx="7" fill="#F5F7FF"/><rect x="33" y="27" width="7" height="11" rx="3.5" fill="#D9DDF5"/><rect x="20" y="30" width="8" height="5" rx="2" fill="#69D9FF"/><circle cx="24" cy="16" r="12" fill="#F5F7FF"/><ellipse cx="24" cy="16.5" rx="8" ry="6.5" fill="#273D78"/><ellipse cx="21" cy="14" rx="2.6" ry="1.6" fill="#69D9FF" opacity=".85"/></svg>',
    ufo:'<svg viewBox="0 0 64 40"><path d="M20 20a12 11 0 0 1 24 0z" fill="#69D9FF" opacity=".85"/><circle cx="32" cy="14" r="4" fill="#69E6B5"/><ellipse cx="32" cy="24" rx="29" ry="9" fill="#A99BFF"/><ellipse cx="32" cy="22" rx="29" ry="5.5" fill="#39246B" opacity=".55"/><circle cx="14" cy="26" r="2.2" fill="#69E6B5"/><circle cx="32" cy="29" r="2.2" fill="#F5F7FF"/><circle cx="50" cy="26" r="2.2" fill="#69D9FF"/></svg>',
    alien:'<svg viewBox="0 0 48 52"><path d="M24 3v6" stroke="#69E6B5" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="3" r="2.6" fill="#A99BFF"/><ellipse cx="24" cy="29" rx="14" ry="17" fill="#69E6B5"/><g class="ey"><ellipse cx="17.5" cy="27" rx="4" ry="5.6" fill="#080B1A" transform="rotate(-18 17.5 27)"/><ellipse cx="30.5" cy="27" rx="4" ry="5.6" fill="#080B1A" transform="rotate(18 30.5 27)"/><circle cx="16.5" cy="25" r="1.3" fill="#F5F7FF"/><circle cx="29.5" cy="25" r="1.3" fill="#F5F7FF"/></g><path d="M20 38q4 3 8 0" stroke="#080B1A" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    planet:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="14" fill="#A99BFF"/><circle cx="19" cy="19" r="3.5" fill="#39246B" opacity=".3"/><circle cx="29" cy="29" r="4.5" fill="#39246B" opacity=".25"/><ellipse cx="24" cy="26" rx="22" ry="5.5" fill="none" stroke="#69D9FF" stroke-width="2.2" transform="rotate(-18 24 26)" opacity=".9"/></svg>',
    coin:'<svg class="flip" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#69E6B5"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#F5F7FF" stroke-width="1.6" opacity=".75"/><rect x="10.8" y="8" width="2.4" height="8" rx="1.2" fill="#F5F7FF" opacity=".8"/></svg>',
    star:'<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#F5F7FF"/></svg>',
    rocket:'<svg viewBox="0 0 34 20"><path class="fl" d="M6 10L-2 6l2.4 4-2.4 4z" fill="#FFC98A"/><path d="M5 10Q14 0 30 10Q14 20 5 10z" fill="#F5F7FF"/><circle cx="19" cy="10" r="2.8" fill="#69D9FF"/><path d="M8 5l-3-4 7 3zM8 15l-3 4 7-3z" fill="#A99BFF"/></svg>'};
  var tr=function(x,y,r,sx,sy){return 'translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(r||0)+'deg) scale('+(sx||1)+','+(sy||1)+')'};
  var spawn=function(svg,s,cls,h){var d=document.createElement('div');d.className='cx '+(cls||'');d.style.width=s+'px';d.style.height=(h||s)+'px';d.innerHTML=svg;layer.appendChild(d);return d};
  var run=function(d,fr,dur,o){var a=d.animate(fr,Object.assign({duration:dur,fill:'both'},o||{}));a.playbackRate=C.rate;a.onfinish=a.oncancel=function(){d.remove()};return a};
  var later=function(ms,f){setTimeout(f,ms/C.rate)};
  var EZ={a:'cubic-bezier(.55,0,1,.45)',d:'cubic-bezier(0,.55,.45,1)',io:'ease-in-out'};
  var groundY=function(s){return innerHeight-(M?118:52)-s};
  /* koin jatuh memantul */
  var coinDrop=function(x,y){var s=18,g=groundY(s),d=spawn(S.coin,s);
    run(d,[{transform:tr(x,y),offset:0,easing:EZ.a},{transform:tr(x,g,0,1.25,.75),offset:.5,easing:EZ.d},{transform:tr(x+8,g-54),offset:.62,easing:EZ.a},{transform:tr(x+16,g,0,1.2,.8),offset:.74,easing:EZ.d},{transform:tr(x+20,g-20),offset:.82,easing:EZ.a},{transform:tr(x+24,g),offset:.9},{transform:tr(x+24,g),opacity:0,offset:1}],1800)};
  /* ---- kejutan acak ---- */
  C.ev.astro=function(){var s=M?46:58,w=innerWidth,h=innerHeight,dir=pick([1,-1]),y0=rnd(.15,.35)*h,xf=function(f){return dir>0?f*w-s/2:(1-f)*w-s/2},y=function(f){return y0+Math.sin(f*5)*18+f*h*.12},d=spawn(S.astro,s,'ev');
    var F=[[0,-.1,-20,1,1,EZ.io],[.35,.3,15,1,1,EZ.io],[.5,.46,-10,1,1,EZ.io],[.58,.5,22,1,1,EZ.io],[.64,.5,-22,1,1,EZ.io],[.7,.47,0,1.22,.8,EZ.io],[.76,.56,0,.8,1.28,'cubic-bezier(.6,0,1,.6)'],[1,1.15,dir*720,1.6,.55,'linear']];
    run(d,F.map(function(k){return{offset:k[0],transform:tr(xf(k[1]),y(k[1]),k[2],k[3],k[4]),easing:k[5]}}),M?6500:7500)};
  C.ev.ufo=function(){var s=M?58:74,w=innerWidth,h=innerHeight,dir=pick([1,-1]),y0=rnd(.12,.26)*h,xf=function(f){return dir>0?f*w-s/2:(1-f)*w-s/2},d=spawn(S.ufo,s,'ev',s*.62);
    var F=[[0,-.15,0,1,1],[.2,.28,-8,1,1],[.28,.3,10,1,1],[.36,.18,-12,1,1],[.46,.2,0,1,1],[.55,.7,14,1.25,.85],[.62,.72,0,.85,1.2],[.7,.74,-6,1,1],[1,1.2,20,1.4,.7]];
    run(d,F.map(function(k,i){return{offset:k[0],transform:tr(xf(k[1]),y0+Math.sin(i*1.7)*10,k[2],k[3],k[4]),easing:EZ.io}}),M?6200:7000);
    later((M?6200:7000)*.62,function(){coinDrop(xf(.72)+s/2-9,y0+s*.5)})};
  C.ev.planet=function(){var s=M?44:56,w=innerWidth,h=innerHeight,g=groundY(s),dir=pick([1,-1]),xf=function(o){var f=.1+o*1.1;return dir>0?f*w-s/2:(1-f)*w-s/2},d=spawn(S.planet,s,'ev');
    var P=[[0,-s,1,1,EZ.a],[.17,g,1.35,.68,EZ.d],[.29,g-h*.34,.9,1.1,EZ.a],[.41,g,1.3,.72,EZ.d],[.49,g-h*.19,.95,1.05,EZ.a],[.57,g,1.2,.8,EZ.d],[.62,g-h*.08,1,1,EZ.a],[.67,g,1.1,.9,'linear'],[1,g,1,1,'linear']];
    run(d,P.map(function(k,i){return{offset:k[0],transform:tr(xf(k[0]),k[1],k[0]*dir*900,k[2],k[3]),easing:k[4]}}),M?5200:6000)};
  C.ev.comet=function(){var w=innerWidth,h=innerHeight,a=rnd(24,40)*Math.PI/180,L=Math.hypot(w,h)*1.25,sx=w*rnd(.65,1),sy=-20,dx=-Math.cos(a),dy=Math.sin(a),rot=180-a*180/Math.PI,d=spawn('','', 'ev wild');
    d.style.width='120px';d.style.height='3px';var p=[[0,0,1],[.3,.1,1],[.4,.55,2.4],[.62,.6,.8],[.7,.66,1],[1,1.05,3]];
    run(d,p.map(function(k){return{offset:k[0],transform:tr(sx+dx*L*k[1],sy+dy*L*k[1],rot,k[2],1),easing:k[0]==.3?'cubic-bezier(.9,0,1,.3)':EZ.io}}),M?4200:4800)};
  C.ev.alien=function(){var s=M?54:66,vis=M?26:38,w=innerWidth,h=innerHeight,left=Math.random()<.5,y=rnd(.3,.62)*h,hid=left?-s:w,sh=left?-s+vis:w-vis,k=left?1:-1,d=spawn(S.alien,s,'ev alien',s*1.08);
    var F=[[0,hid,0],[.16,sh+k*10,k*14],[.24,sh,k*8],[.46,sh,k*-6],[.58,sh,k*14],[.72,sh,k*-4],[.8,sh-k*8,k*10],[1,hid,k*20]];
    run(d,F.map(function(f,i){return{offset:f[0],transform:tr(f[1],y,f[2],i==2?.9:1,i==2?1.1:1),easing:i>6?'cubic-bezier(.6,0,1,.6)':EZ.io}}),2700)};
  C.ev.shower=function(){var n=M?5:8,w=innerWidth,h=innerHeight;for(var i=0;i<n;i++)(function(i){var t=pick(['coin','coin','star','rocket','coin']),s=t=='rocket'?28:rnd(14,22),x=rnd(.05,.9)*w,sw=rnd(-40,40),dur=rnd(4200,6500),d=spawn(S[t],s,'ev',t=='rocket'?s*.6:s);d.style.opacity=0;
      later(rnd(0,1400),function(){run(d,[{transform:tr(x,h+30,rnd(-30,30)),opacity:0,offset:0},{opacity:.95,offset:.12},{transform:tr(x+sw,h*.55,rnd(-200,200),1.1,.9),offset:.55,opacity:.95},{transform:tr(x-sw,-40,rnd(-400,400)),opacity:0,offset:1}],dur,{easing:'ease-out'})})})(i)};
  /* ---- pemicu ---- */
  var bag=[],last='',active=function(){return layer.querySelector('.ev')},typing=function(){var a=document.activeElement;return a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)};
  var calm=function(){return !document.hidden&&!active()&&!typing()&&!document.body.classList.contains('busy')&&!(typeof tab!=='undefined'&&tab==='setor')&&getComputedStyle(document.getElementById('login')||document.body).display!=='flex'};
  C.fire=function(name,force){if(!force&&!calm())return false;if(!name){if(!bag.length)bag=['astro','ufo','planet','comet','alien','shower','sunop'].sort(function(){return Math.random()-.5});name=bag.pop();if(name==last)name=bag.pop()||'astro'}
    last=name;(C.ev[name]||C.ev.astro)();return name};
  C.calm=calm;
  var tick=function(){setTimeout(function(){C.fire();tick()},rnd(M?32000:20000,M?68000:46000)/C.rate)};
  setTimeout(function(){C.fire();tick()},rnd(7000,12000));
  /* ---- ledakan koin ---- */
  var pt={x:innerWidth/2,y:innerHeight-120};
  document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('.btn'))pt={x:e.clientX,y:e.clientY}},true);
  C.coins=function(up,x,y){var n=M?7:10,ox=x==null?pt.x:x,oy=y==null?pt.y:y;
    for(var i=0;i<n;i++)(function(){var d=spawn(S.coin,rnd(14,20)),vx=rnd(-130,130),vy=up===false?rnd(40,120):-rnd(240,400),g=900,T=rnd(1.0,1.5),fr=[];
      for(var k=0;k<=8;k++){var t=T*k/8;fr.push({transform:tr(ox+vx*t,oy+vy*t+.5*g*t*t,t*rnd(100,260)),opacity:k>6?1-(k-6)/2:1,offset:k/8})}run(d,fr,T*1000,{easing:'linear'})})()};
  /* ---- perayaan target ---- */
  C.celebrate=function(){var bar=document.querySelector('.bar.big'),r=bar?bar.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/3,width:0,height:0},vis=r.top>40&&r.top<innerHeight-120,ox=vis?r.left+r.width-10:innerWidth/2,oy=vis?r.top+r.height/2:innerHeight*.58,n=M?18:30,cols=['#69D9FF','#A99BFF','#69E6B5','#F5F7FF'];
    for(var i=0;i<n;i++)(function(i){var typ=i%3,d=typ==0?spawn(S.coin,16):typ==1?spawn(S.star,14):spawn('',8,'',12),ang=rnd(-Math.PI*.95,-Math.PI*.05),v=rnd(260,560),vx=Math.cos(ang)*v,vy=Math.sin(ang)*v,g=950,T=rnd(1.5,2.3),fr=[];
      if(typ==2)d.style.background=pick(cols);d.style.borderRadius='2px';
      for(var k=0;k<=10;k++){var t=T*k/10;fr.push({transform:tr(ox+vx*t,oy+vy*t+.5*g*t*t,t*rnd(200,500)),opacity:k>7?1-(k-7)/3:1,offset:k/10})}run(d,fr,T*1000,{easing:'linear'})})(i);
    var gl=document.createElement('div');gl.className='cx glow';layer.appendChild(gl);run(gl,[{opacity:0},{opacity:.55,offset:.25},{opacity:0}],1700);
    document.querySelectorAll('.stat.pos').forEach(function(c){c.classList.remove('jelly');void c.offsetWidth;c.classList.add('jelly')});
    var rd=document.querySelector('.rider');if(rd)rd.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-22px) rotate(-20deg)',offset:.35},{transform:'translateY(0) rotate(360deg)'}],{duration:900/C.rate,easing:'ease-out'});
    later(700,function(){C.ev.astro()});later(1800,function(){C.ev.ufo()})};
  /* ---- hook setelah render (dari ui.js) ---- */
  var goal=false;try{goal=sessionStorage.getItem('tb_goal')==='1'}catch(e){}
  var ICN=['hop','spin','wob','swing'];
  C.after=function(fresh){
    document.querySelectorAll('.bar.big>i').forEach(function(i){if(i.querySelector('.rider'))return;var r=document.createElement('span');r.className='rider go';r.setAttribute('aria-hidden','true');r.innerHTML=S.rocket;i.appendChild(r);setTimeout(function(){r.classList.remove('go')},1800)});
    if(fresh){var btns=document.querySelectorAll('#nav button'),on=document.querySelector('#nav button.on'),ic=on&&on.querySelector('svg');if(ic){ic.classList.add('ic-'+ICN[[].indexOf.call(btns,on)%4]);setTimeout(function(){ic.classList.remove('ic-hop','ic-spin','ic-wob','ic-swing')},900)}}
    var done=false;try{done=typeof pct==='function'&&typeof tab!=='undefined'&&tab==='home'&&pct()>=1&&T()>0}catch(e){}
    if(done&&!goal){goal=true;try{sessionStorage.setItem('tb_goal','1')}catch(e){}setTimeout(C.celebrate,900)}
    if(!done&&typeof tab!=='undefined'&&tab==='home'&&goal){goal=false;try{sessionStorage.removeItem('tb_goal')}catch(e){}}};
  /* ---- interaksi: kartu, logo, toast ---- */
  document.addEventListener('pointerdown',function(e){var c=e.target.closest&&e.target.closest('.card');
    if(c&&!c.closest('#login')&&!e.target.closest('input,select,textarea,button,label,.li,table,a')){c.classList.remove('jelly');void c.offsetWidth;c.classList.add('jelly')}
    if(e.target.closest&&e.target.closest('.logo')){var l=e.target.closest('.logo');l.classList.remove('jelly');void l.offsetWidth;l.classList.add('jelly');C.fire(null,false)}},{passive:true});
  document.addEventListener('animationend',function(e){if(e.animationName==='jelly')e.target.classList.remove('jelly')});
  var hook=function(){if(!window.UI||window.UI.__c)return;window.UI.__c=1;var t=UI.toast,af=UI.after;UI.after=function(f){af.apply(this,arguments);try{C.after(f)}catch(e){}};
    UI.toast=function(x,ty,ms){t.apply(this,arguments);if(ty==='err'||!/berhasil dicatat/.test(x))return;try{C.coins(!/^Pengeluaran/.test(x))}catch(e){}}};
  hook();
})();
     
