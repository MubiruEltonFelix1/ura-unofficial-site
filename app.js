const $=s=>document.querySelector(s)
function icon(name){
 return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
}
document.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.textContent))
const input=$('input'), more=$('#more'), nav=$('nav')
function render(mode='quick',scroll=true){
 const q=input.value.trim().toLowerCase()
 const list={quick:services.slice(0,8),all:services,customs:services.slice(12,15),learn:services.slice(15),search:services.filter(([ic,n,d])=>q.split(/\W+/).every(w=>(n+' '+d).toLowerCase().includes(w))) }[mode]
 $('h2').textContent={quick:'Quick services',all:'All services',customs:'Customs',learn:'Resources',search:'Search results ('+list.length+')'}[mode]
 more.innerHTML=(mode==='all'?'Quick services':'View all services')+icon('arrow-right')
 more.onclick=()=>{input.value='';render(mode==='all'?'quick':'all')}
 $('#grid').innerHTML=list.map(([ic,n,d,url])=>`<a class="card" href="${url}"><span>${icon(ic)}</span>${icon('arrow-up-right')}<h3>${n}</h3>${d}</a>`).join('')||'<p>No matching services. Try “payment” or “TIN”, or view all services.</p>'
 if(scroll)$('#services').scrollIntoView()
}
function toggle(open){
 nav.classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').innerHTML=icon(open?'x':'menu')
}
$('#menu').onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
document.querySelectorAll('[data-mode],[data-query]').forEach(b=>b.onclick=()=>{
 input.value=b.dataset.query||''
 render(b.dataset.mode||'search')
})
input.oninput=()=>render(input.value.trim()?'search':'quick',false)
$('form').onsubmit=e=>{e.preventDefault();render(input.value.trim()?'search':'all')}
render('quick',false)
