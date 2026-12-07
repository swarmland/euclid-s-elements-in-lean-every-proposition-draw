import {angleDegrees,arc,clear,line,point,report,sliders,values} from "./drawing.js";
sliders([["A along the line",35,110,70],["Height of A",14,62,40],["D along BC",20,133,92],["Inclination",-14,14,8]],draw);
function draw(){
  const [x,height,z,deg]=values(),m=Math.tan(deg*Math.PI/180);
  const at=t=>[t,72+(t-75)*m],a=at(x);a[1]-=height;
  const b=at(8),c=at(149),d=at(z),e=[x-32,a[1]-32*m],f=[x+32,a[1]+32*m];
  clear("-10 -24 182 128");line(b,c);line(e,f);line(a,d,"#ac5831");
  arc(d,a,c,9,"#31675e");arc(a,d,e,9,"#31675e");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f}))point(name,p);
  report("∠ADC "+angleDegrees(a,d,c).toFixed(1)+"° · ∠DAE "+angleDegrees(d,a,e).toFixed(1)+"°");
}
