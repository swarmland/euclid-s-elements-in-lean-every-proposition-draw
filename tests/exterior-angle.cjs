const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(16,"In any triangle, if one of the sides be produced, the exterior angle is greater than either of the interior and opposite angles.",async({positions,setSlider,page})=>{
  async function check(){
    const {A,B,C,D}=await positions();
    const exterior=angle(A,C,D),a=angle(B,A,C),b=angle(A,B,C);
    assert.ok(Math.abs(angle(B,C,D)-180)<1e-4 && exterior>a && exterior>b);
    assert.ok(Math.abs(exterior-a-b)<1e-4);
    assert.equal(await page.locator("output").textContent(),"Exterior "+exterior.toFixed(1)+"° · At A "+a.toFixed(1)+"° · At B "+b.toFixed(1)+"°");
    console.log("PASS exterior greater than both remote angles",exterior,a,b);
    return exterior;
  }
  await check();for(const [i,f] of [[0,.02],[1,.22],[0,.97]]){await setSlider(i,f);await check();}
  const before=await check();await setSlider(2,.93);assert.ok(Math.abs(before-await check())<1e-5);
}).catch(e=>{console.error(e);process.exitCode=1;});
