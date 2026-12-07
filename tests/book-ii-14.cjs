const bookII=require("./book-ii-page.cjs");
const assert=require("node:assert/strict");
bookII(14,async page=>{
  const sliders=page.getByRole("slider");
  for(const key of ["Home","End","ArrowLeft"]){
    await sliders.first().press(key);await sliders.last().press(key);
    const numbers=(await page.locator("#source").getAttribute("d")).match(/-?[\d.]+/g).map(Number);
    const p=Array.from({length:numbers.length/2},(_,i)=>numbers.slice(2*i,2*i+2));
    const area=Math.abs(p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-y*u;},0))/2;
    const [w,h]=await page.locator("#square").evaluate(e=>[+e.getAttribute("width"),+e.getAttribute("height")]);
    assert.equal(w,h);assert.ok(area>0 && Math.abs(w*h-area)<1e-8);
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
