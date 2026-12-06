import {arc,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Angle ABD",10,170,90],["Rotate line",-90,90,0]],draw);
function draw(){
  const [angle,rotation]=values(),b=[0,0];
  const at=(r,deg)=>[r*Math.cos((deg+rotation)*Math.PI/180),-r*Math.sin((deg+rotation)*Math.PI/180)];
  const c=at(65,180),d=at(65,0),a=at(56,angle);
  clear("-80 -78 160 156");line(c,d);line(b,a,"#ac5831",2);
  arc(b,c,a,15,"#31675e");arc(b,a,d,21,"#ac5831");
  if(angle===90){
    for(const sign of [-1,1]){
      const p=at(sign*6,0),q=at(6,90),r=[p[0]+q[0],p[1]+q[1]];
      line(p,r);line(r,q);
    }
  }
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d}))point(name,p);
  report((180-angle)+"° + "+angle+"° = 180°"+(angle===90?" · Two right angles":""));
}
