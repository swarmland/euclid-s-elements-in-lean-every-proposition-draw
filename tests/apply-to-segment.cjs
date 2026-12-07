const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {angle,length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(44,"To a given straight line to apply, in a given rectilineal angle, a parallelogram equal to a given triangle.",async({page,positions,setSlider})=>{
  async function check(){
    const {A,B,C,D,E,P,Q,X,Y,Z}=await positions();
    const [base,turn,theta]=await page.getByRole("slider").evaluateAll(nodes=>nodes.map(n=>+n.value));
    assert.ok(Math.abs(length(A,B)-base)<.001 && Math.abs(Math.atan2(A[1]-B[1],B[0]-A[0])*180/Math.PI-turn)<.001);
    assert.ok(Math.abs(angle(D,C,E)-theta)<.001 && Math.abs(angle(B,A,P)-theta)<.001);
    assert.ok(Math.abs(area(A,B,Q,P)-area(X,Y,Z))<.003);console.log("PASS fixed segment, angle and area",base,turn,theta);
  }
  await check();await setSlider(0,.1);await setSlider(1,.85);await setSlider(2,.92);await check();
  await setSlider(3,.15);await setSlider(1,.1);await setSlider(2,.06);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
