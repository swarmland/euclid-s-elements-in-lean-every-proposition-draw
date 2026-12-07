const testConstruction=require("./construction.cjs");
const assert=require("node:assert/strict");
testConstruction(14,"If with any straight line, and at a point on it, two straight lines not lying on the same side make the adjacent angles equal to two right angles, the two straight lines will be in a straight line with one another.",async({positions,setSlider,page})=>{
  async function check(straight){
    const {A,B,C,D}=await positions(),cross=(p,q)=>(p[0]-B[0])*(q[1]-B[1])-(p[1]-B[1])*(q[0]-B[0]);
    const dot=(p,q)=>(p[0]-B[0])*(q[0]-B[0])+(p[1]-B[1])*(q[1]-B[1]);
    const angle=(p,q)=>Math.atan2(Math.abs(cross(p,q)),dot(p,q))*180/Math.PI;
    assert.ok(cross(A,C)*cross(A,D)<0);
    assert.equal(Math.abs(angle(C,A)+angle(A,D)-180)<1e-4,straight);
    assert.equal(Math.abs(cross(C,D))<.001 && dot(C,D)<0,straight);
    console.log("PASS opposite sides, angle sum and alignment",angle(C,A)+angle(A,D),straight);
  }
  await check(false);const button=page.getByText("Set the supplement");
  await button.click();await check(true);await setSlider(2,.84);await check(true);
  await setSlider(0,.78);await check(false);await button.click();await check(true);
  await page.getByRole("slider").nth(1).press("ArrowRight");await check(false);
}).catch(e=>{console.error(e);process.exitCode=1;});
