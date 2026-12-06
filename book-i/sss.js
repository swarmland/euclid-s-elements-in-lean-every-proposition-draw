import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
const reflect=document.querySelector("#reflect");
reflect.addEventListener("change",draw);
sliders([["AB and DE",15,90,45],["AC and DF",15,90,60],["BC and EF",15,90,75]],draw);
function draw() {
  const [u,v,s]=values();
  const valid=Math.abs(u-v)<s && s<u+v;
  clear("0 0 430 220");
  const x=(s*s+u*u-v*v)/(2*s),h=Math.sqrt(Math.max(0,u*u-x*x));
  function triangle(names,center,sign) {
    const b=[center-s/2,110],c=[center+s/2,110];
    if (valid) {
      const a=[b[0]+x,b[1]+sign*h];
      region([a,b,c]);arc(a,b,c,8,"#ac5831");point(names[0],a);
    } else line(b,c);
    point(names[1],b);point(names[2],c);
  }
  triangle("ABC",107,-1);triangle("DEF",323,reflect.checked?1:-1);
  if (!valid) {
    report(s===u+v || s===Math.abs(u-v) ? "These lengths give a straight line." : "These lengths cannot form a triangle.");
    return;
  }
  const angle=Math.atan2(s*h,u*u-s*x)*180/Math.PI;
  report("∠BAC = ∠EDF ≈ "+angle.toFixed(1)+"°");
}
