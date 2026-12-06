const bookII=require("./book-ii-page.cjs"),assert=require("node:assert/strict");
bookII(4,async page=>{
  const sliders=page.getByRole("slider");
  async function check(){
    const [x,y]=await sliders.evaluateAll(es=>es.map(e=>+e.value));
    const boxes=await page.locator("svg rect").evaluateAll(es=>es.map(e=>["x","y","width","height"].map(k=>+e.getAttribute(k))));
    assert.deepEqual(boxes,[[0,0,x,x],[x,0,y,x],[0,x,x,y],[x,x,y,y]]);
    assert.equal(boxes.reduce((sum,b)=>sum+b[2]*b[3],0),(x+y)**2);
  }
  await check();await sliders.first().press("Home");await sliders.last().press("Home");await check();
  await sliders.last().press("End");await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
