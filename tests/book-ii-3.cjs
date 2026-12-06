const bookII=require("./book-ii-page.cjs"),assert=require("node:assert/strict");
bookII(3,async page=>{
  const sliders=page.getByRole("slider");
  async function check(){
    const [x,y]=await sliders.evaluateAll(es=>es.map(e=>+e.value)),s=x+y;
    const boxes=await page.locator("svg rect").evaluateAll(es=>es.map(e=>["x","y","width","height"].map(k=>+e.getAttribute(k))));
    assert.deepEqual(boxes,[[0,0,x,y],[x,0,y,y]]);assert.equal(boxes.reduce((a,p)=>a+p[2]*p[3],0),s*y);
  }
  await check();await sliders.first().press("End");await sliders.last().press("Home");await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
