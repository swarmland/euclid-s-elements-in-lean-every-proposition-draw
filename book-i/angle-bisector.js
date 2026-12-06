import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["Angle BAC",10,170,60],["AD and AE",24,70,49],["Rotate",-55,55,0]],draw);
function draw() {
  const [angle,r,rotation]=values(),half=angle*Math.PI/360,turn=rotation*Math.PI/180;
  const on=(length,offset)=>[length*Math.cos(turn+offset),-length*Math.sin(turn+offset)];
  const a=[0,0],b=on(92,half),c=on(92,-half),d=on(r,half),e=on(r,-half);
  const f=on(r*(Math.cos(half)+Math.sqrt(3)*Math.sin(half)),0);
  const xs=[a,b,c,d,e,f].map(p=>p[0]),ys=[a,b,c,d,e,f].map(p=>p[1]);
  clear([Math.min(...xs)-14,Math.min(...ys)-14,Math.max(...xs)-Math.min(...xs)+28,Math.max(...ys)-Math.min(...ys)+28].join(" "));
  region([d,e,f]);line(a,b);line(a,c);line(a,f,"#ac5831",2);
  arc(a,b,f,12,"#31675e");arc(a,f,c,15,"#31675e");
  for (const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f})) point(name,p);
  report("∠BAF = ∠FAC = "+angle/2+"°");
}
