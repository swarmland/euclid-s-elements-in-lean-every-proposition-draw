import {line,sliders,values} from "./drawing.js";
import {strip} from "./area-strip.js";
const reverse=document.querySelector("#reverse");
reverse.addEventListener("change",draw);
sliders([["Target area",300,1400,920],["Base length",25,62,48],["Offset of EF",65,145,82],["Position of D",64,140,99]],draw);
function draw(){
  const [area,w,x,y]=values(),h=2*area/w,a=[8,-h],d=[y,-h],e=[x,0],f=[x+w,0];
  strip([a,[0,0],[w,0]],[d,reverse.checked?f:e,reverse.checked?e:f],["ABC","DEF"]);
  line(a,d,"#ac5831",2);
}
