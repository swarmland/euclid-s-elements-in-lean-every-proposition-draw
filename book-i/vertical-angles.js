import {arc,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Crossing angle",12,168,48],["Rotate AB",-90,90,0],["Arm ED",29,76,57]],draw);
function draw(){
  const [angle,turn,arm]=values(),e=[0,0];
  const at=(r,degrees)=>[r*Math.cos((degrees+turn)*Math.PI/180),-r*Math.sin((degrees+turn)*Math.PI/180)];
  const a=at(68,0),b=at(57,180),c=at(62,angle),d=at(arm,angle+180);
  clear("-87 -84 174 168");line(a,b);line(c,d);
  arc(e,a,c,16,"#31675e");arc(e,b,d,16,"#31675e");
  arc(e,c,b,21,"#ac5831");arc(e,d,a,21,"#ac5831");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e}))point(name,p);
  report("∠AEC = ∠DEB = "+angle+"° · ∠CEB = ∠AED = "+(180-angle)+"°");
}
