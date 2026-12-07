const bookII=require("./book-ii-page.cjs"),assert=require("node:assert/strict");
bookII(1,async page=>{
  const controls=page.getByRole("slider");
  async function check(){
    const [n,cut,h]=await controls.evaluateAll(els=>els.map(e=>+e.value));
    const boxes=await page.locator("svg rect").evaluateAll(els=>els.map(e=>["x","width","height"].map(k=>+e.getAttribute(k))));
    assert.equal(boxes.length,n);assert.equal(boxes[0][1],cut);
    let end=0,area=0;
    for(const [x,w,height] of boxes){assert.ok(Math.abs(x-end)<1e-8 && w>0);assert.equal(height,h);end+=w;area+=height*w;}
    assert.ok(Math.abs(end-120)<1e-8 && Math.abs(area-120*h)<1e-8);
  }
  await check();await controls.nth(0).press("End");await controls.nth(1).press("Home");await check();await controls.nth(2).press("End");await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
