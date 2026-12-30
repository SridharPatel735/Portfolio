const $=(s,root=document)=>root.querySelector(s), all=(s,root=document)=>[...root.querySelectorAll(s)]
const {sin,cos,PI,abs,round,max,min,sqrt,pow}=Math, tau=2*PI, clamp=(x,l=0,h=1)=>max(l,min(h,x)),idx=(n,m)=>((n%m)+m)%m,seq=(l,f)=>Array.from({length:l},(_,i)=>f(i)).join(''),list=(a,f)=>a.map(f).join(''),num=n=>String(n).padStart(2,'0')
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const art=i=>i<6?`<span aria-hidden="true" class="art" style="--x:${(i%3)*50}%;--y:${i>2?100:0}%"></span>`:''
const nav=(labels=['Projects','Journey','Skills','Contact'])=>`<nav>${list(labels,n=>`<a href="#${n.toLowerCase()}">${n}</a>`)}</nav>`
const chips=v=>`<div class="chips">${list(v.split(', '),x=>`<span>${x}</span>`)}</div>`
const logo=`<svg width="46" height="36" viewBox="0 0 46 36" fill="currentColor" aria-hidden="true"><path d="M17 1H42L36 9H15Q12 9 12 12H27L21 20H2Q1 17 3 13L9 5Q12 1 17 1ZM29 35H4L10 27H31Q34 27 34 24H19L25 16H44Q45 19 43 23L37 31Q34 35 29 35Z"/></svg>`
const closeBtn='<div class="top"><button aria-label="Close" class="dismiss">×</button></div>'
function mount(html){
 document.body.id='home'
 document.body.insertAdjacentHTML('afterbegin',`<main>${html}</main><dialog aria-labelledby="library-title" class="sheet library"></dialog><dialog aria-labelledby="subject" class="sheet detail">${closeBtn}<div id="story"></div></dialog>`)
 document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return
 let d=b.dataset
 if('p'in d)detail(+d.p)
 if(b.matches('.dismiss'))b.closest('dialog').close()})
 all('dialog').forEach(el=>el.addEventListener('click',e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}}))
}
function detail(i){
 let body='',cover='',p=P[i]
 cover=`<div class="cap">${art(i)}</div>`;body=`<div class="mono">${p.meta.replace('Repository ','')}</div><h2 id="subject">${p.name}</h2><p>${p.desc}</p>${p.stack.includes('not listed')?'':chips(p.stack.replaceAll(' · ',', '))}<div><a href="${p.url}" target="_blank" rel="noopener" class="act">View on GitHub</a></div>`
 const dialog=$('.detail');$('#story').innerHTML=cover+'<div class="prose">'+body+'</div>';if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('.dismiss',dialog).focus({preventScroll:true})
}
function drag(el,change,end=()=>{},axis='x'){
 let first,prev,id=null,dist=0
 el.style.touchAction=axis==='x'?'pan-y':'pan-x'
 el.addEventListener('pointerdown',e=>{if(e.button!==0)return;id=e.pointerId;first=prev=axis==='x'?e.clientX:e.clientY;dist=0})
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let p=axis==='x'?e.clientX:e.clientY;dist=max(dist,abs(p-first));if(dist>5){el.setPointerCapture(id);change(p-prev,p-first,e);prev=p}})
 function done(e){if(e.pointerId!==id)return;id=null;if(dist>5)end(prev-first)}
 el.addEventListener('pointerup',done);el.addEventListener('pointercancel',done)
 el.addEventListener('click',e=>{if(dist>5&&e.detail){e.stopPropagation();e.preventDefault();dist=0}},true)
}
function use(selector,action,init=0){let btns=all(selector),current=init
 const show=i=>{current=idx(i,btns.length);btns.forEach((b,n)=>b.setAttribute('aria-pressed',n===current));action(current)}
 btns.forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(init)
 return {show,next:(d=1)=>show(current+d),get index(){return current}}
}
function gradient(c,a,b,x,y,colors){let g=c.createLinearGradient(a,b,x,y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function tickLabels(n=81){return seq(n,i=>`<i style="--h:${i%10===0?100:i%5===0?68:38}%"></i>`)}
