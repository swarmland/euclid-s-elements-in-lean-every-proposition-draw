const testConstruction=require("./construction.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(25,"If two triangles have the two sides equal to two sides respectively, but have the base greater than the base, they will also have the one of the angles contained by the equal straight lines greater than the other.",async({page,positions})=>{
  const inputs=page.getByRole("slider");
  async function check(){
    const {A,B,C,D,E,F}=await positions();
    const [bc,ef]=await inputs.evaluateAll(nodes=>nodes.map(n=>+n.value));
    for(const [actual,expected] of [[length(A,B),42],[length(D,E),42],[length(A,C),33],[length(D,F),33],[length(B,C),bc],[length(E,F),ef]])
      assert.ok(Math.abs(actual-expected)<1e-4);
    const difference=angle(B,A,C)-angle(E,D,F);
    assert.equal(Math.abs(difference)<1e-4?0:Math.sign(difference),Math.sign(bc-ef));
    console.log("PASS prescribed bases and angle comparison",bc,ef,difference);
  }
  await check();await inputs.nth(0).press("Home");await inputs.nth(1).press("End");await check();
  await inputs.nth(0).press("End");await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
