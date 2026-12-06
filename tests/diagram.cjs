const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch();
try {
const context=await browser.newContext({viewport:{width:1120,height:670},recordVideo:{dir:'artifacts/demo',size:{width:1120,height:670}}});
const page=await context.newPage(), errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.goto('http://127.0.0.1:8186/');
assert.equal(await page.locator('blockquote').textContent(),'On a given finite straight line to construct an equilateral triangle.');
assert.match(await (await page.request.get(new URL(await page.getByText('Read the Lean proof').getAttribute('href'),page.url()).href)).text(),/theorem prop01/);
const sliders=page.getByRole('slider');
async function check(){
const result=await page.evaluate(()=>{
 const pts=[...document.querySelector('#points').children].map(g=>{const m=g.transform.baseVal.getItem(0).matrix;return [m.e,m.f]});
 const dist=(a,b)=>Math.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]);
 return {sides:[dist(0,1),dist(1,2),dist(2,0)],radii:['ca','cb'].map(id=>+document.getElementById(id).getAttribute('r')),area:(pts[1][1]-pts[0][1])*(pts[2][0]-pts[0][0])-(pts[1][0]-pts[0][0])*(pts[2][1]-pts[0][1])};
});
assert.ok(result.area>0);
for(const d of [...result.sides,...result.radii])assert.ok(Math.abs(d-result.sides[0])<1e-4);
console.log('PASS',JSON.stringify(result));
}
await check();await page.waitForTimeout(600);
for(const [i,frac] of [[1,.85],[2,.2],[0,.78],[3,.12]]){
 const box=await sliders.nth(i).boundingBox();
 await page.mouse.click(box.x+box.width*frac,box.y+box.height/2);
 await check();await page.waitForTimeout(600);
}
for(let i=0;i<4;i++)await sliders.nth(i).press('Home');
assert.match(await page.locator('output').textContent(),/endpoints coincide/);
await sliders.nth(2).press('End');await check();
await page.screenshot({path:'artifacts/desktop.png'});
await page.setViewportSize({width:375,height:750});
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
assert.deepEqual(errors,[]);
console.log('PASS Heath text, Lean link, both endpoints, coincidence, recovery, mobile width and console.');
await context.close();
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
