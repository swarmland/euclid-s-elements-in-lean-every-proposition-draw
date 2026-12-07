const bookII=require("./book-ii-page.cjs");
const assert=require("node:assert/strict");
module.exports=(n,expected)=>bookII(n,async page=>{
  const sliders=page.getByRole("slider");
  async function check(){
    const args=await sliders.evaluateAll(es=>es.map(e=>+e.value));
    const [left,right]=expected(...args);
    const area=row=>row.reduce((a,[w,h])=>a+w*h,0);
    for(const [side,want] of [["left",left],["right",right]]){
      const got=await page.locator('rect[data-side="'+side+'"]').evaluateAll(es=>es.map(e=>[+e.getAttribute("width"),+e.getAttribute("height")]));
      assert.deepEqual(got,want);
    }
    assert.equal(area(left),area(right));console.log("PASS II."+n,args,area(left));
  }
  await check();await sliders.first().press("Home");await sliders.last().press("End");await check();
  await sliders.first().press("End");await sliders.last().press("Home");await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
