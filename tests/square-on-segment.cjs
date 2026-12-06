const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {length,angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(46,"On a given straight line to describe a square.",async({page,positions,setSlider})=>{
  async function check(){
    const {A,B,C,D}=await positions(),pts=[A,B,C,D],w=Number(await page.getByRole("slider").first().inputValue());
    for(let i=0;i<4;i++){assert.ok(Math.abs(length(pts[i],pts[(i+1)%4])-w)<.001);assert.ok(Math.abs(angle(pts[(i+3)%4],pts[i],pts[(i+1)%4])-90)<.001);}
    assert.ok(Math.abs(area(...pts)-w*w)<.003);console.log("PASS four square sides, corners and area",w);
    return Math.sign((B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]));
  }
  const side=await check();await setSlider(0,.9);await setSlider(1,.04);assert.equal(await check(),side);
  await page.getByRole("checkbox").check();assert.equal(await check(),-side);
}).catch(e=>{console.error(e);process.exitCode=1;});
