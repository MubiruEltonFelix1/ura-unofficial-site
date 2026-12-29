const {chromium}=require('playwright-core'),assert=require('node:assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const p=await b.newPage();p.setDefaultTimeout(3500)
p.on('pageerror',e=>{throw e})
for(let width of [1366,390,320,820]){
await p.setViewportSize({width,height:940})
for(let path of ['home','services','tools','calendar','tin','dashboard','help','docs','learn','hub','about','news','offices','saved','feedback']){
await p.goto('http://localhost:8080/#'+path)
await p.waitForTimeout(80)
if(await p.evaluate(()=>document.body.scrollWidth>innerWidth))throw new Error('Overflow '+width+' '+path)

if(path==='home'){await p.click('button:text-is("Importers")');assert.match(await p.innerText('#grid'),/Customs/);await p.click('button:text-is("Everyone")');await p.click('.pin');await p.click('#ask');await p.click('button:text-is("Salary tax")');await p.click('[aria-label=Close]')}
if(path==='tools'){assert.match(await p.innerText('output'),/188,250/);for(const t of ['VAT','NSSF','Rental','Company','Stamp duty','Import duty']){await p.click('button:text-is("'+t+'")');await p.waitForSelector('article h2:text-is("'+t+' estimate")');if(t==='Import duty')await p.fill('#rate','25');assert.match(await p.innerText('output'),/UGX/)}}
}console.log(width,'OK')}
}finally{await b.close()}})()
