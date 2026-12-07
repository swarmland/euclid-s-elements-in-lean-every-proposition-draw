import {angleDegrees,arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["A along BC",-24,109,29],["Altitude",15,84,55],["Extend CD",17,64,41]],draw);
function draw(){
  const [x,h,s]=values(),a=[x,-h],b=[0,0],c=[84,0],d=[84+s,0];
  clear("-40 -100 202 125");region([a,b,c]);line(c,d);
  arc(c,a,d,14,"#ac5831");arc(a,b,c,9,"#31675e");arc(b,a,c,11,"#31675e");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d}))point(name,p);
  const fmt=(p,v,q)=>angleDegrees(p,v,q).toFixed(1)+"°";
  report("Exterior "+fmt(a,c,d)+" · At A "+fmt(b,a,c)+" · At B "+fmt(a,b,c));
}
