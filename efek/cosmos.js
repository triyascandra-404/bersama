/* Efek latar luar angkasa (bintang, partikel, parallax) + animasi angka.
   Murni dekoratif: tidak menyentuh data, login, atau API. Menghormati prefers-reduced-motion. */
(function(){
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches,M=innerWidth<640,rnd=function(a,b){return a+Math.random()*(b-a)};
  var sp=document.getElementById('space');
  if(sp){
    var cols=['#F5F7FF','#F5F7FF','#69D9FF','#A99BFF'];
    var field=function(n,cls){var el=document.createElement('div'),s=[];el.className='stars '+cls;
      for(var i=0;i<n;i++)s.push(rnd(0,100).toFixed(1)+'vw '+rnd(0,100).toFixed(1)+'vh 0 '+cols[(Math.random()*cols.length)|0]);
      el.style.boxShadow=s.join(',');sp.appendChild(el)};
    field(M?45:90,'s1');field(M?22:50,'s2');field(M?8:20,'s3');
    if(!R){
      for(var i=0,n=M?5:10;i<n;i++){var d=document.createElement('span'),z=rnd(2,4);d.className='dust';
        d.style.cssText='left:'+rnd(0,100).toFixed(1)+'%;width:'+z+'px;height:'+z+'px;animation-duration:'+rnd(22,44).toFixed(0)+'s;animation-delay:-'+rnd(0,40).toFixed(0)+'s;--dx:'+rnd(-40,40).toFixed(0)+'px';
        sp.appendChild(d)}
      var px=0,py=0,t=0,root=document.documentElement.style;
      var up=function(){t=0;root.setProperty('--px',px.toFixed(3));root.setProperty('--py',py.toFixed(3))};
      addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;if(!t)t=requestAnimationFrame(up)},{passive:true});
      addEventListener('scroll',function(){if(!matchMedia('(pointer:coarse)').matches)return;py=Math.min(.5,scrollY/4000);if(!t)t=requestAnimationFrame(up)},{passive:true});
    }
  }
  var prev={},fR=function(n){return 'Rp '+Math.round(n).toLocaleString('id-ID')},fP=function(n){return n.toFixed(1).replace('.',',')+'%'};
  window.Cosmos={count:function(root,fresh){
    root.querySelectorAll('[data-n]').forEach(function(el){
      var k=el.dataset.k||'',to=+el.dataset.n,f=el.dataset.f==='pct'?fP:fR,from=(!fresh&&k in prev)?prev[k]:0;prev[k]=to;
      if(R||from===to){el.textContent=f(to);return}
      var t0=performance.now();el.textContent=f(from);
      var step=function(now){var p=Math.min(1,(now-t0)/700),e=1-Math.pow(1-p,3);el.textContent=f(from+(to-from)*e);if(p<1&&el.isConnected)requestAnimationFrame(step)};
      requestAnimationFrame(step)})}};
})();
