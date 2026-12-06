import {arc,clear,point,region,report,sliders,values} from "./drawing.js";

sliders([["Base BC",35,95,67],["Base angles",18,70,43],["Rotation",-90,90,5]],draw);
function draw() {
  const [base,angle,rotation]=values();
  const theta=rotation*Math.PI/180;
  const height=base*Math.tan(angle*Math.PI/180)/2;
  function rotate(x,y) {
    return [x*Math.cos(theta)-y*Math.sin(theta),x*Math.sin(theta)+y*Math.cos(theta)];
  }
  const b=rotate(-base/2,0),c=rotate(base/2,0),a=rotate(0,-height);
  const xs=[a[0],b[0],c[0]],ys=[a[1],b[1],c[1]];
  clear([Math.min(...xs)-16,Math.min(...ys)-16,Math.max(...xs)-Math.min(...xs)+32,
    Math.max(...ys)-Math.min(...ys)+32].join(" "));
  region([a,b,c]);
  arc(b,a,c,base/7,"#ac5831");arc(c,b,a,base/7,"#ac5831");
  point("A",a);point("B",b);point("C",c);
  const len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]).toFixed(2);
  report("Base angles "+angle+"° · AB ≈ "+len(a,b)+" · AC ≈ "+len(a,c));
}
