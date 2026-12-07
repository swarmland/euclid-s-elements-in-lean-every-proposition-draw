import {arc,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Angle CBA",10,170,40],["Angle ABD",10,170,115],["Rotate BA",-90,90,0]],draw);
document.getElementById("supplement").addEventListener("click",()=>{
  document.querySelectorAll("fieldset input")[1].value=180-values()[0];
  draw();
});
function draw(){
  const [first,second,rotate]=values(),b=[0,0];
  const at=(r,deg)=>[r*Math.cos((deg+rotate)*Math.PI/180),-r*Math.sin((deg+rotate)*Math.PI/180)];
  const a=at(68,0),c=at(53,first),d=at(59,-second);
  clear("-80 -78 160 156");line(b,a);line(b,c,"#ac5831");line(b,d,"#31675e");
  arc(b,c,a,15,"#ac5831");arc(b,a,d,20,"#31675e");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d}))point(name,p);
  report(first+"° + "+second+"° = "+(first+second)+"°"+(first+second===180?" · C, B and D form a straight line":""));
}
