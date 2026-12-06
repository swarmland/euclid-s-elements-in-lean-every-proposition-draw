import {angleDegrees,arc,clear,line,point,report,sliders,values} from "./drawing.js";
const lock=document.querySelector("#match");
lock.addEventListener("change",draw);
sliders([["Inclination",-32,32,12],["Position of F",68,98,90],["Unmatched angle offset",12,32,24]],draw);
function draw(){
  const [inclination,x,offset]=values(),matched=lock.checked;
  const e=[80,44],f=[x,100];
  const slope=deg=>Math.tan(deg*Math.PI/180),m=slope(inclination),n=matched?m:slope(inclination+offset);
  const on=(p,k,dx)=>[p[0]+dx,p[1]+k*dx];
  const a=on(e,m,-38),b=on(e,m,38),c=on(f,n,-38),d=on(f,n,38);
  const crossing=matched?null:[(f[1]-e[1]+m*e[0]-n*f[0])/(m-n),0];
  if(crossing)crossing[1]=e[1]+m*(crossing[0]-e[0]);
  const pts=[a,b,c,d,e,f,...(crossing?[crossing]:[])];
  const left=Math.min(...pts.map(p=>p[0]))-14,right=Math.max(...pts.map(p=>p[0]))+17;
  const ends=[on(e,m,left-e[0]),on(e,m,right-e[0]),on(f,n,left-f[0]),on(f,n,right-f[0])];
  const ys=pts.map(p=>p[1]),top=Math.min(...ys)-20,bottom=Math.max(...ys)+18;
  clear([left,top,right-left,bottom-top].join(" "));
  line(ends[0],ends[1]);line(ends[2],ends[3]);line(e,f,"#ac5831");
  arc(e,a,f,10,"#ac5831");arc(f,e,d,10,"#ac5831");
  for(const [name,p] of Object.entries({A:a,B:b,C:c,D:d,E:e,F:f}))point(name,p);
  if(crossing)point("G",crossing);
  report("∠AEF "+angleDegrees(a,e,f).toFixed(1)+"° · ∠EFD "+angleDegrees(e,f,d).toFixed(1)+"° · "+(matched?"Parallel lines":"Extended lines meet at G"));
}
