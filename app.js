const $=s=>document.querySelector(s)
function icon(name){
 return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
}
const view=$('#view'), nav=$('nav')
function hydrate(root){
 root.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.textContent))
}
hydrate(document)
function toggle(open){
 nav.classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').innerHTML=icon(open?'x':'menu')
}
$('#menu').onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.onkeydown=e=>{if(e.key==='Escape'){toggle(false);$('.suggestions')?.remove()}}
document.onclick=e=>{if(!e.target.closest('.hero'))$('.suggestions')?.remove()}
function page(title,summary,body){
 view.innerHTML=`<section class="intro"><div class="wrap"><a href="#home">Home</a> / ${title}<h1>${title}</h1><p>${summary}</p></div></section><section class="wrap content">${body}</section>`
}
function link(url,label){
 return `<a class="login" href="${url}">${label} ${icon(url.startsWith('#')?'arrow-right':'arrow-up-right')}</a>`
}
const tools=[
 ['calculator','Tax calculators','Estimate PAYE, VAT and import duty.','#tools'],
 ['calendar-days','Tax calendar','Plan your monthly tax tasks.','#calendar'],
 ['layout-dashboard','Demo dashboard','Explore a sample taxpayer account.','#dashboard'],
 ['headphones','Help centre','Find answers and contact URA.','#help']
]
function cards(rows){
 return rows.map(([ic,n,d,url])=>`<a class="card" href="${url}"><span>${icon(ic)}</span>${icon(url.startsWith('#')?'arrow-right':'arrow-up-right')}<h3>${n}</h3>${d}</a>`).join('')
}
const directory=services.map((row,i)=>i?row:['id-card','Get a TIN','Follow the registration guide for a Tax Identification Number','#tin'])
const groups={'All':directory,'Individuals':[0,1,2,3,4,6,7,8,9,10,11,15,16,18],'Businesses':[0,1,2,3,4,5,7,8,9,10,11,16,17,18,19],'Customs':[12,13,14],'Resources':[15,16,17,18,19]}
function listing(home,query){
 if(home){
 view.replaceChildren($('#home').content.cloneNode(true))
 $('#quick').insertAdjacentHTML('beforebegin','<div class="shortcuts"><div class="wrap">'+tools.map(([ic,n,d,url])=>`<a href="${url}">${icon(ic)}${n}${icon('chevron-right')}</a>`).join('')+'</div></div>')
 hydrate(view)
 }else page('All services','Explore 20 services. External links take you to the official URA website.',
 `<form role="search">${icon('search')}<input type="search" placeholder="Search services…" aria-label="Search services"><button>Search</button></form><div class="tabs">${Object.keys(groups).map(g=>'<button>'+g+'</button>').join('')}</div><p id="count" aria-live="polite"></p><div id="grid"></div>`)
 const input=$('input'),grid=$('#grid')
 let group='All'
 input.value=query
 function update(){
 const q=input.value.trim().toLowerCase()
 let rows=group==='All'?directory:groups[group].map(i=>directory[i])
 if(home&&!q)rows=rows.slice(0,8)
 if(q)rows=rows.concat(group==='All'?tools:[]).filter(([,n,d])=>q.split(/\s+/).every(w=>(n+' '+d).toLowerCase().includes(w)))
 if(home){
 $('#quick h2').textContent=q?'Results ('+rows.length+')':'Quick services'
 $('.popular').hidden=!!q
 $('.suggestions')?.remove()
 if(q)$('form').insertAdjacentHTML('afterend','<div class="suggestions">'+(rows.slice(0,4).map(([ic,n,d,url])=>`<a href="${url}">${icon(ic)}${n}</a>`).join('')||'<p>No matches. Try “payment” or “TIN”.</p>')+'</div>')
 }
 else $('#count').textContent=rows.length+' results'
 grid.innerHTML=cards(rows)||'<div>No matches. <button id="reset">Clear filters</button></div>'
 if($('#reset'))$('#reset').onclick=()=>{group='All';input.value='';update();input.focus()}
 view.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',group===b.textContent))
 }
 input.oninput=update
 $('form').onsubmit=e=>{e.preventDefault();if(home)location.hash='services?q='+encodeURIComponent(input.value);else grid.scrollIntoView()}
 view.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>location.hash='services?q='+encodeURIComponent(b.dataset.query))
 view.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{group=b.textContent;update()})
 update()
}
function tin(){
 let step=0,kind=0
 const types=['Individual','Organisation']
 function show(){
 const checklist=kind?['Business registration details','Representative and director details','Business address and contact details']:['Identification document','Active phone number and email','Residential address and work details']
 page('Get a TIN','Preparation guide only. Enter personal details on ura.go.ug.',
 `<article><b>Step ${step+1} of 3</b><progress max="3" value="${step+1}"></progress>
 ${step===0?`<h2>Who is applying?</h2>${types.map((t,i)=>`<label><input type="radio" name="kind" value="${i}" ${kind===i?'checked':''}> ${t}</label>`).join('')}`:step===1?`<h2>What to prepare</h2><p>Use this optional checklist. Requirements vary by applicant.</p>${checklist.map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')}`:`<h2>${types[kind]} registration</h2><p>Review the official requirements, complete the form and save your reference number to track the application. Nothing has been submitted here.</p>${link(services[0][3]+'tin-registration-'+(kind?'non-':'')+'individual/','Continue to URA')}`}
 <div class="actions">${step?'<button id="back">← Back</button>':'<a href="'+services[8][3]+'">Find an existing TIN ↗</a>'}${step<2?'<button class="login" id="next">Continue →</button>':''}</div></article>`)
 if($('#next'))$('#next').onclick=()=>{if(!step)kind=Number($('input:checked').value);step++;show()}
 if($('#back'))$('#back').onclick=()=>{step--;show()}
 }
 show()
}
const source='https://taxsummaries.pwc.com/uganda/'
function paye(x){
 return Math.round((Math.max(0,x-335000)*20+Math.max(0,x-410000)*5+Math.max(0,x-485000)*5+Math.max(0,x-10000000)*10)/100)
}
function calculator(type){
 const vat=type==='VAT',duty=type==='Import duty'
 page('Tax calculators','Estimates in Ugandan shillings. Confirm the amount with URA before paying.',
 `<div class="tabs">${['PAYE','VAT','Import duty'].map(t=>`<button aria-pressed="${t===type}">${t}</button>`).join('')}</div>
 <article><h2>${type} estimate</h2><label>${vat?'Price':duty?'Customs value':'Monthly taxable pay'} (UGX)<input id="amount" type="number" min="0" max="1000000000000" value="1000000"></label>
 ${vat?'<label>Price basis<select><option>Excluding VAT</option><option>Including VAT</option></select></label>':duty?'<label>Applicable duty rate (%)<input type="number" id="rate" min="0" max="100" step="any" placeholder="Enter rate"></label>':''}
 <output aria-live="polite"></output><p>${duty?'For percentage duties only. Excludes VAT, excise and other charges.':vat?'Standard rate of 18% only. Excludes exempt and zero-rated supplies.':'Resident employee with constant monthly taxable pay. Annual bands divided by 12. Excludes NSSF and other deductions.'}</p>
 <a href="${duty?services[13][3]:source+(vat?'corporate/other-taxes':'individual/taxes-on-personal-income')}">${duty?'URA customs valuation':'PwC Uganda rates · October 2026'} ↗</a></article>`)
 view.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>calculator(b.textContent))
 function compute(){
 const x=$('#amount').valueAsNumber,r=duty?$('#rate').valueAsNumber:0,out=$('output')
 if(!Number.isFinite(x+r)||!$('#amount').validity.valid||r<0||r>100){out.textContent='Enter a valid amount and any required rate (0–100%).';return}
 const inc=vat&&$('select').selectedIndex===1
 const tax=vat?Math.round(x*18/(inc?118:100)):duty?Math.round(x*r/100):paye(x)
 const money=n=>'UGX '+n.toLocaleString('en-US')
 out.innerHTML=type+'<h2>'+money(tax)+'</h2>'+(duty?'Customs value plus duty':vat?(inc?'Price excluding VAT':'Price including VAT'):'Pay after PAYE')+' · '+money(x+((vat&&!inc)||duty?tax:-tax))
 }
 $('article').oninput=compute
 compute()
}
function calendar(offset=0){
 const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Kampala'}))
 const date=new Date(now.getFullYear(),now.getMonth()+offset,1)
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,8)
 const day=n=>stamp(new Date(Date.UTC(date.getFullYear(),date.getMonth(),n)))
 const title=date.toLocaleDateString('en-GB',{month:'long',year:'numeric'})
 const tasks=[[1,'Reconcile invoices','Check the previous month’s receipts against your EFRIS records.'],[7,'Review payroll','Check PAYE deductions and prepare your return if you employ staff.'],[14,'Review VAT filing','If registered, check the previous month’s VAT return and payment before the 15th.']]
 page('Tax calendar','Suggested planning dates. Verify your actual filing and payment deadlines with URA.',
 `<article><div class="row"><button aria-label="Previous month">${icon('chevron-left')}</button><h2>${title}</h2><button aria-label="Next month">${icon('chevron-right')}</button></div>
 ${tasks.map(([n,t,d])=>{
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Unofficial Uganda tax planner//EN','BEGIN:VEVENT','UID:'+day(n)+'@tax-planner.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),'DTSTART;VALUE=DATE:'+day(n),'DTEND;VALUE=DATE:'+day(n+1),'SUMMARY:'+t,'END:VEVENT','END:VCALENDAR',''].join('\r\n')
 return `<div class="event"><b>${String(n).padStart(2,'0')}</b><div><h3>${t}</h3><p>${d}</p><a href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" download="reminder-${day(n)}.ics">Add to calendar ↓</a></div></div>`
 }).join('')}<a href="${source}corporate/other-taxes">VAT filing guidance ↗</a></article>`)
 view.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>calendar(offset+(i?1:-1)))
}
function dashboard(){
 page('Taxpayer dashboard','Demo account · All amounts and records are fictional.',
 `<div class="stats"><article>Outstanding VAT<h2>UGX 180,000</h2><a href="${services[2][3]}">Payment guide ↗</a></article><article>Returns filed<h2>12</h2><a href="${services[1][3]}">Filing guide ↗</a></article><article>Pending applications<h2>1</h2><a href="${services[4][3]}">Track with URA ↗</a></article></div>
 <article><h2>Account activity</h2>
 <details open><summary>Tax clearance · In review</summary><p>Sample request TCC-012 is waiting for review. No certificate has been issued.</p></details>
 <details><summary>VAT return · Submitted</summary><p>Sample return 012 shows UGX 180,000 due. Payment pending.</p></details>
 <details><summary>PAYE payment · Completed</summary><p>Sample receipt 011 · UGX 95,000 paid.</p></details>
 <div class="actions"><a href="#calendar">Tax calendar →</a>${link('https://ura.go.ug/en/etax-login/','Official eTax login')}</div></article>`)
}
function help(){
 page('Help centre','Find answers or speak to URA directly.',
 `<article><h2>Common questions</h2>${[
 ['How do I get a TIN?','A Tax Identification Number identifies you as a taxpayer. Check whether you already have one before registering.','#tin','Open the guide'],
 ['How do I pay my taxes?','Generate a payment registration number (PRN) through URA. Confirm the taxpayer, amount and reference before paying through an approved channel.',services[2][3],'Payment instructions'],
 ['Where can I check my application?','Have the reference number from your submission ready.',services[4][3],'Track on URA'],
 ['What is EFRIS?','The Electronic Fiscal Receipting and Invoicing Solution helps businesses issue and manage electronic invoices and receipts.',services[5][3],'Explore EFRIS'],
 ['Can I sign in here?','This independent site never requests credentials. Use the official eTax portal for your account.','https://ura.go.ug/en/etax-login/','Official eTax login']
 ].map(([q,a,url,t])=>`<details><summary>${q}</summary><p>${a}</p><a href="${url}">${t} →</a></details>`).join('')}
 <div class="actions"><a href="tel:0800117000">Call 0800 117 000</a><a href="mailto:services@ura.go.ug">services@ura.go.ug</a></div></article>`)
}
function route(){
 const [key,params]=location.hash.slice(1).split('?')
 const routes={home:()=>listing(true,''),services:()=>listing(false,new URLSearchParams(params).get('q')||''),tin,tools:()=>calculator('PAYE'),dashboard,help,calendar}
 const name=Object.hasOwn(routes,key)?key:'home'
 toggle(false)
 routes[name]()
 nav.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+name?'page':'false'))
 document.title=$('h1').innerText.replace(/\s+/g,' ')+' | Unofficial URA guide'
 $('main').focus({preventScroll:true})
 window.scrollTo(0,0)
}
window.onhashchange=route
route()
