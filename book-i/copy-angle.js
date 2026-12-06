import {angleDegrees,arc,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["Source angle",12,165,58],["Direction of AB",-175,175,25],["Length CE",24,48,38]], draw);
function along([x,y],distance,degrees){
  const t=degrees*Math.PI/180;
  return [x+distance*Math.cos(t),y-distance*Math.sin(t)];
}
function draw(){
  const [opening,direction,radius]=values(),c=[60,65],a=[181,65];
  const d=along(c,36,0),e=along(c,radius,opening);
  const b=along(a,52,direction),f=along(a,36,direction),g=along(a,radius,direction+opening);
  clear("0 0 249 136");
  line(a,b);line(c,d);line(c,e);line(d,e,"#ac5831");
  line(a,g);line(f,g,"#ac5831");arc(c,d,e,11,"#31675e");arc(a,f,g,11,"#31675e");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f,G:g}))point(name,p);
  report("∠DCE = "+angleDegrees(d,c,e).toFixed(1)+"° · ∠BAG = "+angleDegrees(b,a,g).toFixed(1)+"°");
}
