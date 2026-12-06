import {angleDegrees,arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["A along BC",-24,109,29],["Altitude",15,84,55],["Length CD",17,64,41]],draw);
function draw(){
  const [x,h,s]=values(),a=[x,-h],b=[0,0],c=[84,0],d=[84+s,0],e=[84+x*.65,-h*.65];
  clear("-40 -103 218 128");region([a,b,c]);line(c,d);line(c,e,"#31675e");
  arc(c,a,e,11,"#ac5831");arc(a,c,b,9,"#ac5831");arc(c,e,d,16,"#31675e");arc(b,a,c,10,"#31675e");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e}))point(name,p);
  const alpha=angleDegrees(c,a,b),beta=angleDegrees(a,b,c),gamma=angleDegrees(b,c,a);
  report("Exterior "+angleDegrees(a,c,d).toFixed(1)+"° = ∠A + ∠B · ∠A + ∠B + ∠C = "+(alpha+beta+gamma).toFixed(1)+"°");
}
