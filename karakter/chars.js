/* Easter egg: tiga karakter dari gambar asli (Astronaut David, Sunop, Alien). Hanya animasi (transform/opacity).
   Muncul acak & jarang, tidak menangkap sentuhan, tidak muncul saat mengisi form/transaksi, mati saat prefers-reduced-motion. */
(function(){
  var C=window.Chaos;if(!C||!C.ev)return;
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches,sd=navigator.connection&&navigator.connection.saveData;if(R||sd)return;
  var layer=document.getElementById('chaos');if(!layer)return;
  var M=innerWidth<640,rnd=function(a,b){return a+Math.random()*(b-a)},pick=function(a){return a[Math.random()*a.length|0]};
  var SRC={astro:'img/char-astro.png',sun:'img/char-sunop.png',alien:'img/char-alien.png'},RT={astro:457/560,sun:328/308,alien:433/560},FB={astro:C.ev.astro,alien:C.ev.alien};
  var tr=function(x,y,r,sx,sy){return 'translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(r||0)+'deg) scale('+(sx==null?1:sx)+','+(sy==null?1:sy)+')'};
  var last=0,gap=function(){return Date.now()-last>15000/Math.max(1,C.rate)},busy=function(){return layer.querySelector('.ev')||(C.calm&&!C.calm())};
  var cardBusy=function(){var a=document.activeElement;return document.hidden||(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName))||document.body.classList.contains('busy')||layer.querySelector('.chr')};   /* klik kartu: hanya ditolak jika ada karakter lain / sedang mengetik */
  setTimeout(function(){for(var k in SRC){var i=new Image();i.src=SRC[k]}},3500);   /* prakirim ringan setelah halaman siap */
  var run=function(d,fr,dur,o){var a=d.animate(fr,Object.assign({duration:dur,fill:'both'},o||{}));a.playbackRate=C.rate;a.onfinish=a.oncancel=function(){d.remove()};return a};
  var later=function(ms,f){setTimeout(f,ms/C.rate)};
  var make=function(kind,w,cls,inner){var d=document.createElement('div');d.className='cx ev chr '+(cls||'');d.style.width=w+'px';d.style.height=(w/RT[kind])+'px';
    if(inner)d.insertAdjacentHTML('beforeend',inner);var im=new Image();im.alt='';im.decoding='async';im.draggable=false;im.className='ch-img';im.src=SRC[kind];
    var bad=function(){d.remove();if(FB[kind])FB[kind]()};
    im.onerror=function(){if(!im.dataset.r){im.dataset.r=1;var n=SRC[kind],q=n.lastIndexOf('/')+1;im.src=n.slice(0,q)+n.charAt(q).toUpperCase()+n.slice(q+1);return}bad()};
    im.onload=function(){try{var c=document.createElement('canvas');c.width=c.height=1;var x=c.getContext('2d');x.drawImage(im,0,0,1,1,0,0,1,1);var p=x.getImageData(0,0,1,1).data;if(p[3]>200&&p[0]>245&&p[1]>245&&p[2]>245)bad()}catch(e){}};   /* tolak gambar berlatar putih (belum dipotong) */d.appendChild(im);layer.appendChild(d);return d};
  var STAR='<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#FFE08A"/></svg>';
  var sparks=function(x,y,n){for(var i=0;i<n;i++){var d=document.createElement('div'),s=rnd(10,18),a=rnd(0,6.283),v=rnd(50,120);d.className='cx';d.style.width=d.style.height=s+'px';d.innerHTML=STAR;layer.appendChild(d);
    run(d,[{transform:tr(x,y,0,.2,.2),opacity:1},{transform:tr(x+Math.cos(a)*v,y+Math.sin(a)*v,rnd(-180,180),1,1),opacity:1,offset:.5},{transform:tr(x+Math.cos(a)*v*1.5,y+Math.sin(a)*v*1.5+20,rnd(-360,360),.3,.3),opacity:0}],rnd(800,1200),{easing:'ease-out'})}};
  /* ===== Astronaut David: terbang melayang ===== */
  C.ev.astro=function(){if(!gap())return;last=Date.now();var w=M?64:86,W=innerWidth,H=innerHeight,dir=pick([1,-1]),y0=rnd(.12,.55)*H,dy=rnd(-.18,.18)*H,d=make('astro',w,'mask-b'),fr=[];
    for(var i=0;i<=9;i++){var f=i/9;fr.push({offset:f,transform:tr(dir>0?-w+(W+2*w)*f:W+w-(W+2*w)*f,y0+dy*f+Math.sin(f*9.4)*16,Math.sin(f*7.8)*14+dir*f*20),easing:'ease-in-out'})}
    run(d,fr,M?11000:13000)};
  /* ===== Astronaut David: muncul dari bawah kartu saat diklik ===== */
  C.card=C.card||{};
  C.card.astro=function(el){if(cardBusy())return;last=Date.now();var r=el.getBoundingClientRect(),w=M?72:92,h=w/RT.astro,x=Math.min(innerWidth-w-4,Math.max(4,r.right-w*1.05)),yb=r.bottom,d=make('astro',w,'mask-b');
    var P=[[0,0,yb-h*.2,0,.2,0],[.16,2,yb-h*.95,-10,1.12,1],[.26,0,yb-h*.82,6,1,1],[.42,10,yb-h*.97,-9,1,1],[.56,-8,yb-h*.85,9,1,1],[.7,0,yb-h*.93,-4,1,1],[1,0,yb-h*.15,14,.2,0]];
    run(d,P.map(function(p,i){return{offset:p[0],transform:tr(x+p[1],p[2],p[3],p[4]*(i==1?1.05:1),p[4]*(i==1?.92:1)),opacity:p[5],easing:i==1?'cubic-bezier(.34,1.56,.64,1)':'ease-in-out'}}),4600)};
  /* ===== Sunop: matahari berputar dengan aura bintang ===== */
  var makeSun=function(w){var o='<div class="aura"></div><div class="rays"></div><div class="orbit">',R2=w*.85;for(var k=0;k<7;k++)o+='<i style="transform:rotate('+k*51+'deg) translateX('+(R2+(k%2)*w*.12).toFixed(0)+'px)"></i>';
    return make('sun',w,'sun','<style></style>'.slice(0,0)+o+'</div>')};
  var posSun=function(d,w,fr,dur){return run(d,fr,dur)};
  C.ev.sunop=function(){if(!gap())return;last=Date.now();var w=M?84:112,W=innerWidth,H=innerHeight,h=w/RT.sun,d=makeSun(w),side=pick(['l','r','b']),sx=side=='l'?-w*1.6:side=='r'?W+w*.6:rnd(.1,.8)*W,sy=side=='b'?H+h:rnd(.2,.7)*H,P=[[sx,sy]],N=5;
    for(var i=0;i<N;i++)P.push([rnd(.05,.85)*W,rnd(.1,.72)*H]);P.push(pick([[-w*1.8,rnd(.1,.6)*H],[W+w*.8,rnd(.1,.6)*H],[rnd(.1,.8)*W,-h*1.8]]));
    var fr=[],T=P.length-1;P.forEach(function(p,i){var o=i/T;fr.push({offset:o,transform:tr(p[0],p[1],0,1,1),easing:'ease-in-out'});
      if(i==3){fr[fr.length-1].transform=tr(p[0],p[1],0,1.22,.8);fr.push({offset:o+.025,transform:tr(p[0],p[1]-50,0,.86,1.2),easing:'ease-out'});fr.push({offset:o+.05,transform:tr(p[0]+30,p[1]+6,0,1.15,.85),easing:'ease-in-out'})}});
    run(d,fr,M?13000:15000)};
  C.card.sunop=function(el){if(cardBusy())return;last=Date.now();var r=el.getBoundingClientRect(),w=M?92:120,h=w/RT.sun,cx=r.left+r.width/2-w/2,yb=r.bottom,d=makeSun(w),J=function(){return rnd(-90,90)},X=function(v){return Math.min(innerWidth-w,Math.max(0,v))};
    var P=[[0,cx,yb,0,.2,0],[.12,cx,yb-h*.8,200,1.18,1],[.3,X(cx+J()),yb-h*1.6-30,560,1,1],[.46,X(cx+J()),yb-h-120,380,.92,1],[.62,X(cx+J()),yb-h*1.9,900,1.12,1],[.78,X(cx+J()),yb-h*1.4,1080,1,1],[1,X(cx+J()*2),-h*1.8,1500,1,.85]];
    run(d,P.map(function(p,i){return{offset:p[0],transform:tr(p[1],p[2],p[3],p[4],p[4]),opacity:p[5],easing:i==0?'cubic-bezier(.34,1.56,.64,1)':'ease-in-out'}}),5600);
    sparks(cx+w/2,yb-h*.6,10);later(2700,function(){sparks(innerWidth/2,yb-h*1.2,8)})};
  /* ===== Alien: mengintip dari tepi layar ===== */
  var peek=function(side){var w=M?84:104,h=w/RT.alien,W=innerWidth,H=innerHeight,m=(W-1080)/2;
    if((side=='t'||side=='b')&&m<w+24)side=pick(['l','r']);
    var d=make('alien',w,'mask-b'),B={l:90,r:270,t:360,b:0}[side],hz=side=='l'||side=='r',vw=hz?h:w,vh=hz?w:h,vis=(hz?vw:vh)*(side=='t'?.9:.5),cy=M?H-96-vh/2:rnd(.3,.62)*H,cx=hz?0:rnd(8,m-w-8)+w/2;
    var pos=function(p){var x,y;if(side=='l'){x=-vw/2-2+(vis+2)*p;y=cy}else if(side=='r'){x=W+vw/2+2-(vis+2)*p;y=cy}else if(side=='t'){x=cx;y=-vh/2-2+(vis+2)*p}else{x=cx;y=H+vh/2+2-(vis+2)*p}return[x-w/2,y-h/2]};
    var F=[[0,0,0,0],[.14,1.2,-6,0],[.2,1,0,0],[.34,1,9,-8],[.44,.35,14,0],[.52,0,0,0],[.62,1.1,-8,0],[.74,1,10,6],[.86,1,4,0],[1,0,0,0]];
    run(d,F.map(function(f,i){var q=pos(f[1]);if(hz)q[1]+=f[3];else q[0]+=f[3];return{offset:f[0],transform:tr(q[0],q[1],side=='t'?B*Math.min(1,f[1])+f[2]:B+f[2]),easing:i==9?'cubic-bezier(.6,0,1,.6)':'ease-in-out'}}),7200)};
  C.ev.alien=function(){if(!gap())return;last=Date.now();peek(pick(M?['l','r']:['l','r','t','b']))};
  if(M)(function loop(){setTimeout(function(){if(gap()&&!busy()){last=Date.now();peek(pick(['l','r']))}loop()},rnd(38000,80000)/C.rate)})();
  /* ===== klik kartu tertentu (tanpa mengubah fungsi kartu) ===== */
  var tgt=function(e){var t=e.target;if(!t.closest||t.closest('input,select,textarea,button,a,label'))return null;
    var m=t.closest('.mem');if(m&&/^david$/i.test(((m.querySelector('.mn b')||{}).textContent||'').trim()))return['astro',m];
    var s=t.closest('.stat');if(s&&/pencapaian/i.test(s.textContent))return['sunop',s];return null};
  var cd={};document.addEventListener('click',function(e){var g=tgt(e);if(!g||Date.now()-(cd[g[0]]||0)<8000/Math.max(1,C.rate))return;cd[g[0]]=Date.now();C.card[g[0]](g[1])});
  C.chars={peek:peek,makeSun:makeSun};
})();
