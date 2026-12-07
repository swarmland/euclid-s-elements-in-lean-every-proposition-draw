const testConstruction=require("./construction.cjs");
const {area}=require("./polygon.cjs");
const {angle,length}=require("./measure.cjs");
const assert=require("node:assert/strict");
testConstruction(47,"In right-angled triangles the square on the side subtending the right angle is equal to the squares on the sides containing the right angle.",async({positions,setSlider})=>{
  const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
  async function check(){
    const {A,B,C,P,Q,R,S,T,U}=await positions(),polys=[[A,B,P,Q],[C,A,R,S],[B,C,T,U]];
    assert.ok(Math.abs(angle(B,A,C)-90)<.001);
    polys.forEach((quad,j)=>{
      const other=[C,B,A][j];assert.ok(cross(quad[0],quad[1],other)*cross(quad[0],quad[1],quad[2])<0);
      for(let i=0;i<4;i++){assert.ok(Math.abs(length(quad[i],quad[(i+1)%4])-length(quad[0],quad[1]))<.001);assert.ok(Math.abs(angle(quad[(i+3)%4],quad[i],quad[(i+1)%4])-90)<.001);}
    });
    const [u,v,w]=polys.map(q=>area(...q));assert.ok(Math.abs(u+v-w)<.002);console.log("PASS exterior square areas",u,v,w);
  }
  await check();await setSlider(0,.05);await setSlider(1,.95);await check();await setSlider(0,.93);await check();
}).catch(e=>{console.error(e);process.exitCode=1;});
