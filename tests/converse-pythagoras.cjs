const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(48,"If in a triangle the square on one of the sides be equal to the squares on the remaining two sides of the triangle, the angle contained by the remaining two sides of the triangle is right.",async({page,positions,setSlider})=>{
  async function check(sign){
    const {A,B,C,P,Q,R,S,T,U}=await positions();
    const [u,v,percent]=await page.getByRole("slider").evaluateAll(nodes=>nodes.map(n=>+n.value));
    const delta=area(B,C,T,U)-area(A,B,P,Q)-area(C,A,R,S),alpha=angle(B,A,C);
    assert.ok(Math.abs(delta-2*u*v*percent/100)<.004);
    const order=x=>Math.abs(x)<.001?0:Math.sign(x);
    assert.equal(order(delta),sign);assert.equal(order(alpha-90),sign);
    console.log("PASS inferred angle and square-area difference",alpha,delta);
  }
  await check(0);await setSlider(2,.1);await check(-1);
  await setSlider(1,.86);await setSlider(2,.88);await check(1);
  await page.getByRole("button",{name:"Set equal areas"}).click();await check(0);
}).catch(e=>{console.error(e);process.exitCode=1;});
