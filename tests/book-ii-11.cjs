const bookII=require("./book-ii-page.cjs");
const assert=require("node:assert/strict");
bookII(11,async page=>{
  const slider=page.getByRole("slider");
  for(const key of ["Home","End","ArrowLeft"]){
    await slider.press(key);
    const w=Number(await slider.inputValue());
    const [[width,short],[long,height]]=await page.locator("rect[data-side]").evaluateAll(es=>es.map(e=>[+e.getAttribute("width"),+e.getAttribute("height")]));
    const readout=await page.locator("output").innerText();
    const match=readout.match(/^AB × CB = AC² ≈ (\d+\.\d{2})$/);
    assert.ok(match,readout);
    assert.ok(Math.abs(Number(match[1])-long*height)<=0.005);
    assert.equal(width,w);assert.equal(long,height);assert.ok(0<short && short<long);
    assert.ok(Math.abs(short+long-w)<1e-8 && Math.abs(w*short-long*long)<1e-8);
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
