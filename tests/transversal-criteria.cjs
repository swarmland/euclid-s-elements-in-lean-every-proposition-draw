const testConstruction=require("./construction.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(28,"If a straight line falling on two straight lines make the exterior angle equal to the interior and opposite angle on the same side, or the interior angles on the same side equal to two right angles, the straight lines will be parallel to one another.",async({page,positions,setSlider})=>{
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.001);
  for(const mode of ["corresponding","interior"]){
    await page.getByRole("combobox").selectOption(mode);
    await setSlider(0,mode==="interior"?.14:.85);await setSlider(1,.2);
    const {A,B,C,D,E,G,H}=await positions();
    close((B[1]-A[1])/(B[0]-A[0]),(D[1]-C[1])/(D[0]-C[0]));
    const second=angle(G,H,D),out=await page.locator("output").textContent();
    if(mode==="interior"){close(angle(B,G,H)+second,180);assert.match(out,/Sum 180/);}
    else{close(angle(E,G,B),second);assert.match(out,/Equal angles/);}
    console.log("PASS parallel criterion",mode,second);
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
