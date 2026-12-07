const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(17,"In any triangle two angles taken together in any manner are less than two right angles.",async({positions,setSlider,page})=>{
  async function checkAll(){
    const {A,B,C}=await positions(),angles={A:angle(B,A,C),B:angle(A,B,C),C:angle(A,C,B)};
    for(const pair of ["AB","BC","CA"]){
      await page.getByLabel("Angle pair").selectOption(pair);
      const sum=angles[pair[0]]+angles[pair[1]];
      assert.ok(0<sum && sum<180);
      assert.equal(await page.locator("output").textContent(),"∠"+pair[0]+" + ∠"+pair[1]+" = "+sum.toFixed(1)+"° < 180°");
      console.log("PASS angle pair",pair,sum);
    }
  }
  await checkAll();await setSlider(0,.98);await checkAll();await setSlider(1,.16);await checkAll();
}).catch(e=>{console.error(e);process.exitCode=1;});
