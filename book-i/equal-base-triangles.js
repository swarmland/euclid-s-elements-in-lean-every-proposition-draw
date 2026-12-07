import {sliders,values} from "./drawing.js";
import {strip} from "./area-strip.js";
const reverse=document.querySelector("#reverse");
reverse.addEventListener("change",draw);
sliders([["Base length",20,65,43],["Second base position",30,110,72],["Apex D along the parallel",-10,160,105],["Height",15,68,53]],draw);
function draw(){
  const [w,x,y,h]=values(),e=[x,0],f=[x+w,0];
  strip([[8,-h],[0,0],[w,0]],[[y,-h],reverse.checked?f:e,reverse.checked?e:f],["ABC","DEF"]);
}
