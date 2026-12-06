(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('.nav');addEventListener('scroll',()=>nav&&nav.classList.toggle('s',scrollY>8),{passive:true});
const mb=$('.menu-btn'),ln=$('.links');if(mb)mb.onclick=()=>{const o=ln.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
const play=v=>{if(!v.src&&v.dataset.src)v.src=v.dataset.src;const p=v.play();if(p)p.catch(()=>{})};
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)play(v);else if(v.src)v.pause()}),{rootMargin:'200px 0px',threshold:.15});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('video[data-src]').forEach(v=>{if(!reduce)io.observe(v)});
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.1});$$('.reveal').forEach(el=>ro.observe(el));
// filters
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.k;$$('[data-cat]').forEach(c=>{c.hidden=!(k==='all'||c.dataset.cat===k)})});
// lightbox
const lb=$('#lb');
if(lb){const stage=$('.lb-stage',lb);let list=[],i=0,last=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const render=()=>{$$('video',stage).forEach(n=>{n.pause();n.remove()});const it=list[i];const v=document.createElement('video');v.src=it.v;v.poster=it.p||'';v.controls=true;v.playsInline=true;v.autoplay=true;stage.prepend(v);v.play().catch(()=>{});
$('.lb-title',lb).innerHTML=esc(it.t)+'<small>'+esc(it.s||'')+'</small>';$('.lb-cap',lb).innerHTML=it.u?'<a href="'+it.u+'" target="_blank" rel="noopener">View original on Instagram ↗</a>':''};
const open=(l,n)=>{list=l;i=n;last=document.activeElement;lb.hidden=false;document.body.style.overflow='hidden';$$('video').forEach(v=>{if(!stage.contains(v))v.pause()});render();$('.lb-x',lb).focus()};
const close=()=>{$$('video',stage).forEach(v=>{v.pause();v.remove()});lb.hidden=true;document.body.style.overflow='';last&&last.focus()};
$('.lb-x',lb).onclick=close;lb.addEventListener('click',e=>{if(e.target===lb||e.target===stage)close()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight'){i=(i+1)%list.length;render()}if(e.key==='ArrowLeft'){i=(i-1+list.length)%list.length;render()}});
document.addEventListener('click',e=>{const c=e.target.closest('[data-v]');if(!c)return;e.preventDefault();const g=$$('[data-v]',c.closest('[data-group]')||document).filter(x=>!x.closest('[hidden]'));open(g.map(x=>({v:x.dataset.v,p:x.dataset.p,t:x.dataset.t,s:x.dataset.s,u:x.dataset.u})),g.indexOf(c))})}
// inquiry form -> existing email (mailto), unchanged destination
const f=$('#inquiry');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
const subj='Project inquiry'+(d.brand?' — '+d.brand:'');
const body=['Hi Noelani,','',d.description||'','','Opportunity: '+(d.type||''),'Deliverables: '+(d.deliverables||''),'Budget: '+(d.budget||''),'Timeline: '+(d.timeline||''),'Website / social: '+(d.site||''),'','— '+(d.name||''),d.brand||'',d.email||''].join('\n');
location.href='mailto:noelanimendoza23@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);const m=$('#sent');if(m)m.hidden=false});
})();
