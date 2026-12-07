const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {angle}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(45,"To construct, in a given rectilineal angle, a parallelogram equal to a given rectilineal figure.",async({page,positions,setSlider})=>{
  for(const shape of ["Convex","Concave"]){
    await page.getByRole("combobox").selectOption(shape);await setSlider(1,shape==="Convex"?.15:.9);await setSlider(0,.8);
    const {A,B,C,D,E,X,Y,Z,W}=await positions(),polygon=[A,B,C,D,E];
    const turns=polygon.map((p,i)=>{const q=polygon[(i+1)%5],r=polygon[(i+2)%5];return Math.sign((q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0]));});
    assert.equal(new Set(turns).size,shape==="Convex"?1:2);
    assert.ok(Math.abs(area(...polygon)-area(X,Y,Z,W))<.005);
    const theta=Number(await page.getByRole("slider").nth(1).inputValue());assert.ok(Math.abs(angle(Y,X,W)-theta)<.001);
    console.log("PASS closed polygon, target angle and constructed area",shape,area(...polygon));
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
