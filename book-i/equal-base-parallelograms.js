import {sliders,values} from "./drawing.js";
import {strip} from "./area-strip.js";
const reverse=document.querySelector("#reverse");
reverse.addEventListener("change",draw);
sliders([["Base length",24,56,40],["Position of second base",35,95,70],["Shear of upper side",-40,40,17],["Height",18,56,38]],draw);
function draw(){
  const [w,x,k,h]=values(),a=[-8,-h],b=[0,0],c=[w,0],d=[w-8,-h];
  const f=[x+(reverse.checked?w:0),0],g=[x+(reverse.checked?0:w),0],e=[f[0]+k,-h],j=[g[0]+k,-h];
  strip([a,b,c,d],[e,f,g,j],["ABCD","EFGH"]);
}
