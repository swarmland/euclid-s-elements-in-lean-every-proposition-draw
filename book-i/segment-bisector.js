import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["Length AB",36,96,80],["Direction",-90,90,0],["Horizontal position",72,144,108]],draw);
function draw(){
  const [s,degrees,x]=values(),t=degrees*Math.PI/180;
  function local(u,v){return [x+u*Math.cos(t)-v*Math.sin(t),112+u*Math.sin(t)+v*Math.cos(t)];}
  const a=local(-s/2,0),b=local(s/2,0),c=local(0,-Math.sqrt(3)*s/2),d=local(0,0);
  clear("-22 0 260 182");region([a,b,c]);line(c,d,"#ac5831",2);
  arc(c,a,d,10,"#31675e");arc(c,d,b,13,"#31675e");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d}))point(name,p);
  report("AD = DB = "+s/2+" · AB = "+s);
}
