import {angleDegrees,arc,clear,line,point,report} from "./drawing.js";

export function hinges(u,v,first,second){
  const a=[61,68],d=[184,68];
  function triangle(origin,theta,names){
    const rad=theta*Math.PI/180;
    const end=[origin[0]+u,origin[1]];
    const tip=[origin[0]+v*Math.cos(rad),origin[1]-v*Math.sin(rad)];
    line(origin,end);line(origin,tip);line(end,tip,"#ac5831",3);
    arc(origin,end,tip,9,"#31675e");
    point(names[0],origin);point(names[1],end);point(names[2],tip);
    return [angleDegrees(end,origin,tip),Math.hypot(end[0]-tip[0],end[1]-tip[1])];
  }
  clear("0 0 249 87");
  const [alpha,bc]=triangle(a,first,"ABC"),[delta,ef]=triangle(d,second,"DEF");
  const relation=first===second?" = ":first<second?" < ":" > ";
  report("∠A "+alpha.toFixed(1)+"°"+relation+"∠D "+delta.toFixed(1)+"° · BC "+bc.toFixed(2)+relation+"EF "+ef.toFixed(2));
}
