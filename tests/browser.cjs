const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/bearing-interval-press/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function receipt(page,min,overlap,meeting,recommendation,left,right,offset,target){for(let [id,v] of Object.entries({min,overlap,meeting,recommendation}))await text(page,id,v);await text(page,'applied',left+' / '+right+' / '+offset+' / '+target);for(let [id,v] of Object.entries({left,right,offset,target}))assert.equal(await page.locator('#'+id).inputValue(),String(v));assert.equal(await page.locator('#marks rect[data-side]').count(),14)}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});const page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(let name of ['', 'archive.html','studio.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true)}
 await page.goto(url+'lab.html');await page.locator('#marks rect').first().waitFor();await receipt(page,1,0,7,6,'crown','gate',6,1);
 let right=page.locator('#marks rect[data-side=right][data-row="1"]');assert.equal(await right.getAttribute('x'),'170');
 await page.locator('#offset').focus();await page.keyboard.press('Home');await text(page,'offset-value',3);await text(page,'min',1);assert.equal(await right.getAttribute('x'),'170');
 if(width<=390)await page.locator('#apply').tap();else await page.locator('#apply').click();await receipt(page,-2,5,1,6,'crown','gate',3,1);assert.equal(await right.getAttribute('x'),'104');assert.equal(await page.locator('#marks .overlap').count(),3);
 await page.locator('#row').focus();await page.keyboard.press('ArrowRight');await text(page,'inspection','Row 2: left [0, 6), right [4, 9), clearance -2, overlap 2');assert.equal(await page.locator('#inspection-line').getAttribute('y'),'29');
 await page.locator('#target').focus();await page.keyboard.press('End');await text(page,'suggested',9);await page.locator('#suggest').click();await text(page,'offset-value',9);await text(page,'overlap',5);await page.locator('#apply').click();await receipt(page,4,0,7,9,'crown','gate',9,4);assert.equal(await page.locator('#marks .overlap').count(),0);
 await page.locator('#undo').click();await receipt(page,-2,5,1,6,'crown','gate',3,1);
 await page.locator('#left').selectOption({value:'fork'});await page.locator('#right').selectOption({value:'step'});await page.locator('#target').focus();await page.keyboard.press('ArrowRight');await page.locator('#apply').click();await receipt(page,-1,2,1,6,'fork','step',3,2);
 await page.locator('#reset').click();await receipt(page,1,0,7,6,'crown','gate',6,1);await text(page,'history',0);assert.equal(await page.locator('#undo').isDisabled(),true);assert.equal(await page.locator('#row').inputValue(),'0');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
