const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(29,"A straight line falling on parallel straight lines makes the alternate angles equal to one another, the exterior angle equal to the interior and opposite angle, and the interior angles on the same side equal to two right angles.",async({page,positions,setSlider})=>{
  for(const [mode,shift] of [["alternate",.2],["corresponding",.85],["interior",.5]]){
    await page.getByRole("combobox").selectOption(mode);await setSlider(1,shift);await setSlider(0,1-shift);
    const {A,B,C,D,E,G,H}=await positions(),second=angle(G,H,D);
    const m=(B[1]-A[1])/(B[0]-A[0]),n=(D[1]-C[1])/(D[0]-C[0]);
    assert.ok(Math.abs(m-n)<1e-5 && Math.abs(H[1]-G[1]-m*(H[0]-G[0]))>1);
    const first=mode==="alternate"?angle(A,G,H):mode==="corresponding"?angle(E,G,B):angle(B,G,H);
    assert.ok(Math.abs(mode==="interior"?first+second-180:first-second)<.001);
    const out=await page.locator("output").textContent();
    assert.ok(out.startsWith({alternate:"∠AGH",corresponding:"∠EGB",interior:"∠BGH"}[mode]));
    console.log("PASS angle relation from distinct parallels",mode,first,second);
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
