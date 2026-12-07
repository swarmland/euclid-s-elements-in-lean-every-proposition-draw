import {angleDegrees,arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["E along AC",2,98,48],["D along BE",2,98,62],["Altitude of A",30,95,79]],draw);
function draw(){
  const [t,s,h]=values(),a=[39,-h],b=[0,0],c=[100,0];
  const along=(p,q,f)=>p.map((v,i)=>v+(q[i]-v)*f/100);
  const e=along(a,c,t),d=along(b,e,s);
  clear("-12 -109 125 131");region([a,b,c]);line(d,e,"#92978e",1);line(b,d,"#ac5831",2);line(d,c,"#ac5831",2);
  arc(a,b,c,9,"#31675e");arc(d,b,c,7,"#ac5831");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e}))point(name,p);
  const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
  report("BD + DC ≈ "+(len(b,d)+len(d,c)).toFixed(2)+" · BA + AC ≈ "+(len(b,a)+len(a,c)).toFixed(2)+" · ∠D "+angleDegrees(b,d,c).toFixed(1)+"° · ∠A "+angleDegrees(b,a,c).toFixed(1)+"°");
}
