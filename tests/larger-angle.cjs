const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(19,"In any triangle the greater angle is subtended by the greater side.",async({page,positions,setSlider})=>{
  const inputs=page.getByRole("slider");
  async function check(){
    const {A,B,C}=await positions(),b=angle(A,B,C),c=angle(A,C,B),ab=length(A,B),ac=length(A,C);
    assert.ok(Math.abs(b-Number(await inputs.nth(0).inputValue()))<1e-4 && Math.abs(c-Number(await inputs.nth(1).inputValue()))<1e-4);
    const sign=(x,y)=>Math.abs(x-y)<1e-4?0:Math.sign(x-y);
    assert.equal(sign(b,c),sign(ac,ab));console.log("PASS opposite sides from angle inputs",b,c,ac,ab);return sign(b,c);
  }
  assert.equal(await check(),1);await setSlider(1,.61);assert.equal(await check(),-1);
  await setSlider(2,.86);assert.equal(await check(),-1);
  for(const i of [0,1])await inputs.nth(i).press("Home");assert.equal(await check(),0);
  for(const i of [0,1])await inputs.nth(i).press("End");
  assert.match(await page.locator("output").textContent(),/less than 180/);
  assert.equal(await page.locator("#point-A").count(),0);
  await inputs.nth(1).press("Home");assert.equal(await check(),1);
}).catch(e=>{console.error(e);process.exitCode=1;});
