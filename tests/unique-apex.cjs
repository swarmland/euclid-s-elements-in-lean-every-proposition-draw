const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(7,"Given two straight lines constructed on a straight line (from its extremities) and meeting in a point, there cannot be constructed on the same straight line (from its extremities), and on the same side of it, two other straight lines meeting in another point and equal to the former two respectively, namely each to that which has the same extremity with it.",
  async ({positions,setSlider,page})=>{
    async function check(){
      const {A,B,C,D}=await positions();
      const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
      const det=p=>(B[0]-A[0])*(p[1]-A[1])-(B[1]-A[1])*(p[0]-A[0]);
      assert.ok(det(C)*det(D)<0);
      assert.ok(Math.abs(len(A,C)-len(A,D))<1e-4 && Math.abs(len(B,C)-len(B,D))<1e-4);
      const radii=await page.locator("svg circle:not([id])").evaluateAll(nodes=>nodes.map(n=>n.r.baseVal.value));
      assert.ok(Math.abs(radii[0]-len(A,C))<1e-4 && Math.abs(radii[1]-len(B,C))<1e-4);
      console.log("PASS radii and signed areas",radii,det(C),det(D));
    }
    await check();
    for(const [i,f] of [[0,.89],[1,.77],[2,.9]]){await setSlider(i,f);await check();}
    const before=await positions();
    await page.getByLabel("Select the opposite side").check();
    const after=await positions();
    assert.deepEqual(after.C,before.D);assert.deepEqual(after.D,before.C);
    await check();await page.waitForTimeout(600);
  }).catch(e=>{console.error(e);process.exitCode=1;});
