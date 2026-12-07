/* Lapisan interaksi (UI saja): notifikasi, indikator loading, validasi form, efek sentuh, penanda navigasi.
   Tidak mengubah data, login, atau API. Menghormati prefers-reduced-motion. */
(function(){
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s){return document.querySelector(s)},last=null,pw={},pd={},nx=null;
  var UI=window.UI={
    last:function(){return last&&last.isConnected?last:null},
    toast:function(text,type,ms){var box=$('#toasts');if(!box)return;while(box.children.length>=3)box.firstChild.remove();
      var t=document.createElement('div');t.className='toast '+(type||'ok');t.setAttribute('role',type==='err'?'alert':'status');
      t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(type==='err'?'<path d="M12 8v5M12 16.5v.5"/>':'<path d="M7.5 12.5l3 3L16.5 9"/>')+'<circle cx="12" cy="12" r="9"/></svg><span></span>';
      t.lastChild.textContent=text;box.appendChild(t);
      var kill=function(){if(!t.isConnected)return;t.classList.add('out');setTimeout(function(){t.remove()},R?0:250)};t.onclick=kill;setTimeout(kill,ms||(type==='err'?7000:3200))},
    busy:function(on,btn){document.body.classList.toggle('busy',!!on);if(btn){btn.classList.toggle('loading',!!on);btn.disabled=!!on;btn.setAttribute('aria-busy',on?'true':'false')}},
    flag:function(el,msg){if(!el)return;el.classList.add('bad');el.setAttribute('aria-invalid','true');var f=el.nextElementSibling;
      if(!f||!f.classList.contains('fe')){f=document.createElement('small');f.className='fe';f.setAttribute('role','alert');el.after(f)}
      f.textContent=msg;if(!R){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}},
    unflag:function(el){el.classList.remove('bad','shake');el.removeAttribute('aria-invalid');var f=el.nextElementSibling;if(f&&f.classList.contains('fe'))f.remove()},
    describe:function(p){try{var t=p.url.pathname.split('/').pop(),m=p.method,n=Array.isArray(p.body)?p.body.length:1;
      if(t==='members')return 'Data anggota diperbarui';var nm=t==='deposits'?'Setoran':'Pengeluaran';
      if(m==='POST')return n>1?'Data contoh dimuat ('+n+' transaksi)':nm+' berhasil dicatat';if(m==='PATCH')return nm+' berhasil diperbarui';
      if(m==='DELETE')return /id=eq\./.test(p.url.search)?nm+' dihapus':'Semua '+nm.toLowerCase()+' dikosongkan'}catch(e){}return 'Berhasil disimpan'},
    /* dipanggil setiap selesai render */
    after:function(fresh){var app=document.getElementById('app');if(!app)return;var tab=window.__lt;
      app.querySelectorAll('.card').forEach(function(c,i){c.style.setProperty('--i',Math.min(i,8))});
      if(fresh){pw={};pd={}}
      app.querySelectorAll('[data-w]').forEach(function(e,i){var k=tab+i;if(!fresh&&pw[k])e.style.width=pw[k];pw[k]=e.dataset.w});
      app.querySelectorAll('[data-d]').forEach(function(e,i){var k=tab+i;if(!fresh&&pd[k])e.style.strokeDasharray=pd[k];pd[k]=e.dataset.d});
      void app.offsetWidth;UI.nav()},
    nav:function(){var n=$('#nav'),on=n&&n.querySelector('button.on');if(!on)return;var el=document.createElement('i');el.className='ind';
      var set=function(){el.style.width=on.offsetWidth+'px';el.style.height=on.offsetHeight+'px';el.style.transform='translate('+on.offsetLeft+'px,'+on.offsetTop+'px)'};
      if(nx&&!R){el.style.transition='none';el.style.width=nx.w+'px';el.style.height=nx.h+'px';el.style.transform='translate('+nx.x+'px,'+nx.y+'px)';n.appendChild(el);void el.offsetWidth;el.style.transition='';set()}
      else{el.style.transition='none';set();n.appendChild(el);void el.offsetWidth;el.style.transition=''}
      nx={x:on.offsetLeft,y:on.offsetTop,w:on.offsetWidth,h:on.offsetHeight}}
  };
  var glow=function(c,e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn');if(b)last=b},true);
  document.addEventListener('input',function(e){var t=e.target;if(t.classList&&t.classList.contains('bad'))UI.unflag(t)},true);
  document.addEventListener('change',function(e){var t=e.target;if(t.classList&&t.classList.contains('bad'))UI.unflag(t)},true);
  document.addEventListener('pointerdown',function(e){if(R)return;var b=e.target.closest('.btn,.lk,nav button,.seg button');
    if(b){var r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2;s.className='rip';
      s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';b.appendChild(s);
      if(e.pointerType!=='mouse'&&navigator.vibrate&&b.matches('nav button'))navigator.vibrate(8)}
    var c=e.target.closest('.card');if(c&&e.pointerType!=='mouse'){glow(c,e);c.classList.remove('tap');void c.offsetWidth;c.classList.add('tap')}},{passive:true});
  document.addEventListener('animationend',function(e){if(e.animationName==='rip')e.target.remove();else if(e.animationName==='tap')e.target.classList.remove('tap')});
  var raf=0,ev,card;addEventListener('pointermove',function(e){if(R||e.pointerType!=='mouse')return;var c=e.target.closest&&e.target.closest('.card');if(!c)return;ev=e;card=c;
    if(!raf)raf=requestAnimationFrame(function(){raf=0;glow(card,ev)})},{passive:true});
  addEventListener('resize',function(){var n=$('#nav'),on=n&&n.querySelector('button.on'),el=n&&n.querySelector('.ind');if(!on||!el)return;el.style.transition='none';
    el.style.width=on.offsetWidth+'px';el.style.height=on.offsetHeight+'px';el.style.transform='translate('+on.offsetLeft+'px,'+on.offsetTop+'px)';nx={x:on.offsetLeft,y:on.offsetTop,w:on.offsetWidth,h:on.offsetHeight};void el.offsetWidth;el.style.transition=''});
  /* validasi kolom anggota (nama kosong / target tidak valid) sebelum disimpan */
  document.addEventListener('change',function(e){var t=e.target;if(!t.closest||!t.closest('#app')||!t.matches('.mem .r input'))return;
    var isName=t.type!=='number',v=t.value.trim(),bad=isName?(v===''?'Nama anggota tidak boleh kosong':''):((v===''||isNaN(+v)||+v<0)?'Target harus berupa angka 0 atau lebih':'');
    if(bad){e.stopImmediatePropagation();t.value=t.defaultValue;UI.flag(t,bad);UI.toast(bad,'err')}},true);
})();
