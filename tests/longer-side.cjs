const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(18,"In any triangle the greater side subtends the greater angle.",async({page,positions,setSlider})=>{
  async function check(){
    const {A,B,C}=await positions(),ab=length(A,B),ac=length(A,C),b=angle(A,B,C),c=angle(A,C,B);
    const sign=(x,y)=>Math.abs(x-y)<1e-4 ? "=" : x<y ? "<" : ">";
    assert.equal(sign(ab,ac),sign(c,b));
    assert.ok((await page.locator("output").textContent()).includes(" "+sign(ab,ac)+" "));
    console.log("PASS side and opposite-angle order",ab,ac,c,b);
    return sign(ab,ac);
  }
  assert.equal(await check(),"<");await setSlider(0,.96);assert.equal(await check(),">");
  await setSlider(2,.81);assert.equal(await check(),">");
  for(const i of [0,1])await page.getByRole("slider").nth(i).press("End");
  assert.equal(await check(),"=");
}).catch(e=>{console.error(e);process.exitCode=1;});
