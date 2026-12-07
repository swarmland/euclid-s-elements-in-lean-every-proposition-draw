import {clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["Position C",-65,65,13],["CD and CE",10,32,22],["Direction",-90,90,-7]],draw);
function draw(){
  const [s,r,deg]=values(),angle=deg*Math.PI/180;
  const at=(u,v)=>[u*Math.cos(angle)-v*Math.sin(angle),u*Math.sin(angle)+v*Math.cos(angle)];
  const a=at(-65,0),b=at(65,0),c=at(s,0),d=at(s-r,0),e=at(s+r,0),f=at(s,-Math.sqrt(3)*r);
  clear("-110 -110 220 220");region([d,e,f]);line(at(-100,0),at(100,0));line(c,f,"#ac5831",2);
  for(const sign of [-1,1]){
    line(at(s+sign*5,0),at(s+sign*5,-5),"#31675e",1);
    line(at(s+sign*5,-5),at(s,-5),"#31675e",1);
  }
  for (const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f}))point(name,p);
  report("∠DCF = ∠FCE = 90° · CD = CE = "+r);
}
