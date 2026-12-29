const panel=document.querySelector('#panel')
const profiles={
 Everyone:['users',[0,1,2,3,4,5,6,7]],
 Individuals:['user-round',[0,8,1,2,3,9,6,10]],
 'Small businesses':['store',[0,5,2,1,3,18,15,16]],
 Companies:['building',[1,5,2,3,7,11,17,19]],
 Importers:['ship',[13,14,12,2,3,7,11,19]],
 Motorists:['car-front',[6,10,2,9,0,4,7,8]],
 'Tax agents':['id-card',[18,14,1,4,7,16,17,8]]
}
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('ug-'+k))??f}catch{return f}}
const write=(k,v)=>{try{localStorage.setItem('ug-'+k,JSON.stringify(v))}catch{}}
let persona=read('profile','Everyone')
if(!Object.hasOwn(profiles,persona))persona='Everyone'
const pins=new Set(read('saved',[]))
function homeExtras(){
 $('#quick').insertAdjacentHTML('beforebegin',`<div class="profiles wrap">${Object.entries(profiles).map(([p,[ic]])=>`<button aria-pressed="${persona===p}">${icon(ic)}${p}</button>`).join('')}</div>`)
 document.querySelectorAll('.profiles button').forEach(b=>b.onclick=()=>{
 persona=b.textContent
 write('profile',persona)
 listing(true,'')
 translateNav()
 $('.profiles [aria-pressed=true]').focus({preventScroll:true})
 $('#quick').scrollIntoView({block:'nearest'})
 })
 $('#quick').insertAdjacentHTML('beforeend','<h2 class="spaced">Plan and learn</h2><div class="grid">'+cards([tools[0],tools[1],['graduation-cap','Tax Academy','Short lessons and practice questions.','#learn'],['folder-open','Document centre','Find forms and user guides.','#docs']])+'</div>')
}
function saveCards(rows){
 return rows.map(r=>{
 const id=directory.indexOf(r)
 return id<0?cards([r]):`<div class="tile">${cards([r])}<button class="pin" aria-label="Save ${r[1]}" aria-pressed="${pins.has(id)}" onclick="pin(this,${id})">${icon('bookmark')}</button></div>`
 }).join('')
}
function pin(b,id){
 pins.has(id)?pins.delete(id):pins.add(id)
 write('saved',[...pins])
 b.setAttribute('aria-pressed',pins.has(id))
 if(location.hash==='#saved')saved()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 const id=directory.findIndex(r=>r[3]===a.getAttribute('href'))
 if(id>=0)write('recent',[id,...read('recent',[]).filter(i=>i!==id)].slice(0,4))
})
function saved(){
 page('Saved services','Bookmarks and recent visits stay in this browser.',`<div class="grid">${saveCards([...pins].map(i=>directory[i]))||'<a href="#services">Bookmark a service →</a>'}</div><div class="row spaced"><h2>Recently visited</h2><button id="clear">Clear history</button></div><div class="grid">${cards(read('recent',[]).map(i=>directory[i]))}</div>`)
 $('#clear').onclick=()=>{write('recent',[]);saved()}
}
const other='corporate/other-taxes',personal='individual/taxes-on-personal-income'
const rules={
 PAYE:['Monthly taxable pay','Resident, constant pay. Excludes other deductions. NSSF assumes gross pay equals taxable pay.',personal,x=>[['PAYE',paye(x)],['Employee NSSF',.05*x],['Estimated take-home pay',x-paye(x)-Math.round(.05*x)]]],
 VAT:['Price','Standard 18% supplies only.',other,(x,r)=>[['VAT',x*r],['Price '+(r===.18?'including':'excluding')+' VAT',x+(r===.18?1:-1)*Math.round(x*r)]]],
 'Import duty':['Customs value','Percentage duty only. For vehicles use the official value guide. Excludes excise, VAT, environmental levies and fees.',other,(x,r)=>[['Duty',x*r],['Value plus duty',x+Math.round(x*r)]]],
 Rental:['Annual gross rent','Individual landlord. 12% on gross annual rent above UGX 2,820,000.',personal,x=>[['Annual rental tax',Math.max(0,x-2820000)*.12]]],
 Company:['Annual chargeable income','Standard 30% company rate only. Excludes presumptive tax, special sectors and exemptions.','corporate/taxes-on-corporate-income',x=>[['Company income tax',x*.3]]],
 'Stamp duty':['Instrument value','Selected instruments only. Check classification and exemptions with URA.',other,(x,r)=>[['Stamp duty',x*r]]],
 NSSF:['Monthly gross salary','Standard mandatory contributions on qualifying pay.',other,x=>[['Employee (5%)',x*.05],['Employer (10%)',x*.1],['Combined contribution',Math.round(x*.05)+Math.round(x*.1)]]]
}
const money=x=>'UGX '+Math.round(x).toLocaleString('en-US')
function estimate(type){
 if(!Object.hasOwn(rules,type))type='PAYE'
 const [label,note,path,calc]=rules[type]
 const options={VAT:[['Excluding VAT',.18],['Including VAT',18/118]],'Stamp duty':[['Property transfer · 1.5%',.015],['Property exchange · 2%',.02],['Company formation · 0.5%',.005]]}[type]
 page('Tax calculators','Planning estimates only. Confirm amounts with URA before paying.',`<div class="tabs">${Object.keys(rules).map(k=>`<button aria-pressed="${k===type}">${k}</button>`).join('')}</div>
 <article><h2>${type} estimate</h2><label>${label} (UGX)<input type="number" min="0" max="1000000000000" id="amount" value="1000000"></label>
 ${options?'<label>Basis<select id="rate">'+options.map(([t,v])=>`<option value="${v}">${t}</option>`).join('')+'</select></label>':type==='Import duty'?'<label>Applicable duty rate (%)<input id="rate" type="number" min="0" max="100" step="any"></label><a href="https://ura.go.ug/en/motor-vehicle-value-guide/">URA motor vehicle value guide ↗</a>':''}
 <output aria-live="polite"></output><p>${note}</p><a href="${source+path}">PwC Uganda tax summary ↗</a></article>`)
 view.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>location.hash='tools?type='+encodeURIComponent(b.textContent))
 function compute(){
 const x=$('#amount').valueAsNumber,r=$('#rate'),out=$('output')
 if(!Number.isFinite(x)||!$('#amount').validity.valid||(r&&(!r.value||!r.validity.valid))){out.textContent='Enter a whole UGX amount and a valid rate where required.';return}
 const data=calc(x,r?Number(r.value)/(options?1:100):0)
 out.innerHTML=data.map(([n,v])=>`<div>${n}<h2>${money(v)}</h2><meter min="0" max="${Math.max(1,x,v)}" value="${v}"></meter></div>`).join('')+download(type,[label+' '+money(x),...(r?[options?r.selectedOptions[0].textContent:r.value+'%']:[]),...data.map(([k,v])=>k+' '+money(v)),note,source+path])
 }
 $('article').oninput=compute
 compute()
}
function download(title,lines){
 return `<a download="${title}.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(['Unofficial guide · '+title,...lines].join('\n'))}">Download ${title} ↓</a>`
}
function finance(){
 const records=[['Jan','VAT',480000],['Feb','PAYE',310000],['Mar','VAT',630000],['Apr','PAYE',430000],['May','VAT',520000],['Jun','PAYE',95000]]
 $('.stats').insertAdjacentHTML('afterend',`<article class="finance"><div class="row"><h2>Payments · Jan–Jun</h2><select aria-label="Payment type"><option>All</option><option>VAT</option><option>PAYE</option></select></div><div id="bars"></div><output></output><div id="export"></div><details><summary>Compliance checklist</summary>${['Reconcile receipts','Review filed returns','Settle VAT balance'].map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')}</details><details><summary>Application tracker · TCC-012</summary><progress max="3" value="2"></progress>Received → In review → Decision pending</details></article>`)
 function chart(){
 const rows=records.filter(r=>$('select').value==='All'||r[1]===$('select').value)
 $('#bars').innerHTML=rows.map(([m,t,v])=>`<button style="--bar:${v/6300}%" aria-label="${m} ${t} ${money(v)}"><span>${m}</span></button>`).join('')
 $('output').textContent='Total · '+money(rows.reduce((sum,r)=>sum+r[2],0))
 view.querySelectorAll('#bars button').forEach(b=>b.onclick=()=>$('output').textContent=b.getAttribute('aria-label'))
 $('#export').innerHTML=download('Sample statement',rows.map(r=>r.join(' · ')+' UGX'))
 }
 $('select').onchange=chart
 chart()
}
const lessons=[
 ['Getting a TIN','A Tax Identification Number identifies a taxpayer. Search for your existing TIN before applying. For a new TIN, choose individual or organisation and review the documents URA requests.','Which number identifies a taxpayer?','TIN','PRN',0],
 ['Paying by mobile money','Register the payment with URA and save the payment registration number (PRN). In your provider’s official payments menu choose URA, enter the reference and check the name and amount. Confirm only in the official app or USSD menu. Keep the receipt.','Which reference is used for a payment?','PRN','TIN',2],
 ['Understanding VAT','Value added tax applies to taxable supplies. A standard-rated UGX 100,000 sale before VAT adds UGX 18,000. Some supplies are exempt or zero-rated.','What is the total including standard VAT?','UGX 118,000','UGX 100,000',15],
 ['Filing a return','A return declares information for a tax period. Collect your records, check the period, submit via URA and keep your acknowledgement. A payment alone does not file your return.','Does paying automatically file a return?','No','Yes',1]
]
function learn(){
 page('Tax Academy','Choose a lesson and test your understanding.',lessons.map(([t,d,q,a,b,id],i)=>`<article><small>LESSON 0${i+1}</small><h2>${t}</h2><p>${d}</p><a href="${services[id][3]}">URA guidance ↗</a> ${'speechSynthesis' in window?`<button onclick="speak(${i})">Listen / stop</button>`:''}<h3>${q}</h3><div class="tabs">${(i%2?[b,a]:[a,b]).map(v=>`<button onclick="answer(this,${i})">${v}</button>`).join('')}</div><strong aria-live="polite"></strong></article>`).join('')+'<h2 class="spaced">Glossary</h2>'+['PAYE · Pay As You Earn, income tax withheld by an employer.','EFRIS · Electronic Fiscal Receipting and Invoicing Solution.','NSSF · National Social Security Fund.','VAT · Value added tax.','TIN · Tax Identification Number.','PRN · Payment Registration Number.'].map(t=>'<p>'+t+'</p>').join(''))
}
function answer(b,i){b.parentElement.nextElementSibling.textContent=b.textContent===lessons[i][3]?'Correct!':'Try again. Review the example above.'}
function speak(i){if(speechSynthesis.speaking)return speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(lessons[i][1]))}
function hub(){
 page('Resources','Find guides, documents and support.', '<div class="grid">'+cards([
 ['graduation-cap','Tax Academy','Lessons and glossary','#learn'],['folder-open','Document centre','Forms and downloads','#docs'],tools[1],tools[3],['bookmark','Saved services','Bookmarks and history','#saved'],['building','Find an office','Directions and contact details','#offices'],['book-open','Newsroom','Official news and publications','#news'],['message-circle','Feedback','Suggest an improvement','#feedback'],['library','Before and after','Explore this redesign','#about'],tools[2]])+'</div>')
}
function docs(){
 const files=['manual-registration-forms','manual-motor-vehicle-forms','payment-forms','manual-dts-forms','investors-guides','user-guides','laws-and-acts'].map(k=>['download',k.replaceAll('-',' ').replace('dts','DTS').replace(/^./,x=>x.toUpperCase()),'Open URA downloads','https://ura.go.ug/download-category/'+k+'/'])
 page('Document centre','Search official collections by topic.', '<form role="search">'+icon('search')+'<input aria-label="Find a document" placeholder="Find forms and guides…"></form><div class="grid spaced"></div>')
 $('form').onsubmit=e=>e.preventDefault()
 $('input').oninput=()=>$('.grid').innerHTML=cards(files.filter(r=>r[1].toLowerCase().includes($('input').value.trim().toLowerCase())))||'No collections found.'
 $('input').oninput()
}
function offices(){
 page('Find an office','Confirm opening hours and available services with URA before travelling.',`<article><h2>URA headquarters</h2><p>Plot M193/M194, Nakawa Industrial Area, Kampala</p>${link('https://www.google.com/maps/dir/?api=1&destination=URA+Headquarters+Nakawa+Kampala','Directions')}<label>Find a branch by town<input type="search" placeholder="Enter a town"></label><a id="maps" href="https://www.google.com/maps/search/?api=1&query=URA+office+Uganda">Search Google Maps ↗</a><p>Map results are third-party listings. Call <a href="tel:0800117000">0800 117 000</a> to confirm.</p></article>`)
 $('input').oninput=()=>$('#maps').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Uganda Revenue Authority office '+$('input').value+' Uganda')
}
function news(){page('Newsroom','Follow updates at the source.','<div class="grid">'+cards([['book-open','The Taxman','URA news and stories','https://thetaxman.ura.go.ug/'],['file-check','Revenue reports','Official performance reports','https://ura.go.ug/download-category/revenue-performance-reports/'],['library','Research bulletins','URA research publications','https://ura.go.ug/download-category/research-bulletins/']])+'</div>')}
function feedback(){page('Feedback','Report a usability issue or suggest a feature.',`<article><h2>Help improve this guide</h2><p>Describe the page, what you tried and what you expected. GitHub issues are public. Never post personal details, TINs or payment references.</p>${link('https://github.com/MubiruEltonFelix1/ura-unofficial-site/issues/new','Create a GitHub issue')}<p>For tax account questions, <a href="#help">contact URA directly</a>.</p></article>`)}
function about(){page('Before and after','Independent redesign of Uganda’s tax service directory.',`<article><h2>Finding a service</h2><p>The original URA site groups links by tax area. This guide keeps the official destinations and adds six taxpayer profiles, search suggestions and saved shortcuts.</p><h2>Preparing to file</h2><p>Before opening the official portal, visitors can check documents, explore seven estimates and download reminders. The demo dashboard uses fictional records.</p><h2>What remains to test</h2><p>We have not yet measured task completion times with taxpayers. Compare finding a TIN, calculating VAT and locating a form on both sites.</p>${link('https://ura.go.ug/','Official URA site')} <a href="#feedback">Share feedback</a></article>`)}
function modal(title,body){
 panel.onchange=null
 panel.innerHTML=`<div class="row"><h2>${title}</h2><button aria-label="Close" onclick="panel.close()">${icon('x')}</button></div>${body}`
 panel.showModal()
}
document.querySelector('#ask').onclick=()=>{
 modal('Ask URA','<p>Unofficial topic finder. Questions stay on this device. Leave out account details.</p><form><input aria-label="Question" placeholder="How do I get a TIN?"><button>Find</button></form><div class="tabs"><button>Salary tax</button><button>Get a TIN</button><button>Pay tax</button></div><div id="reply" aria-live="polite"></div>')
 const field=panel.querySelector('input')
 function find(){
 const q=field.value.toLowerCase()
 const match=[[/salary|earn|paye|payroll/,'Use monthly taxable pay for a resident employee. The calculator separates PAYE and NSSF.','#tools',source+personal],[/rent/,'Check the annual individual landlord estimate.','#tools?type=Rental',source+personal],[/vat/,lessons[2][1],'#tools?type=VAT',source+other],[/import|vehicle|car |harrier/,'Check the official customs value first. Enter that value and the applicable duty rate for a partial estimate.','#tools?type=Import%20duty','https://ura.go.ug/en/motor-vehicle-value-guide/'],[/tin|register/,lessons[0][1],'#tin',services[0][3]],[/payment|prn|pay /,lessons[1][1],'#learn',services[2][3]],[/return|filing|file/,lessons[3][1],'#learn',services[1][3]]].find(r=>r[0].test(q))
 $('#reply').innerHTML=match?`<p>${match[1]}</p>${link(match[2],'Open guide or tool')} <a href="${match[3]}">Source ↗</a>`:'<p>Try a topic such as VAT or rental income.</p><a href="#help">Contact URA →</a>'
 }
 panel.querySelector('form').onsubmit=e=>{e.preventDefault();find()}
 panel.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{field.value=b.textContent;find()})
 field.focus()
}
panel.addEventListener('click',e=>{if(e.target.closest('a'))panel.close()})
const languages={English:['Home','Services','Calculators','Tax Academy','Resources','Search'],Luganda:['Awaka','Obuweereza','Okubalirira','Okuyiga emisolo','Ebyokweyambisa','Noonya'],Kiswahili:['Mwanzo','Huduma','Vikokotoo','Elimu ya kodi','Nyenzo','Tafuta']}
function translateNav(){
 const words=languages[read('lang','English')]
 nav.querySelectorAll('a').forEach((a,i)=>a.textContent=words[i])
 if($('.hero form button'))$('.hero form button').textContent=words[5]
}
const modes={dark:'Dark mode',large:'Larger text',contrast:'High contrast',lite:'Low data · hide artwork'}
for(const key in modes)document.documentElement.classList.toggle(key,read(key,false))
document.querySelector('#prefs').onclick=()=>{
 modal('Display',Object.entries(modes).map(([k,v])=>`<label><input type="checkbox" value="${k}" ${read(k,false)?'checked':''}> ${v}</label>`).join('')+'<label>Navigation language<select>'+Object.keys(languages).map(l=>`<option ${read('lang','English')===l?'selected':''}>${l}</option>`).join('')+'</select></label><p>Page content is in English.</p>')
 panel.onchange=e=>{
 const el=e.target
 if(el.tagName==='SELECT'){write('lang',el.value);translateNav()}
 else{write(el.value,el.checked);document.documentElement.classList.toggle(el.value,el.checked)}
 }
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})

