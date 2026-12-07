import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["Triangle base",28,66,48],["Triangle height",15,58,41],["Prescribed angle",24,150,65]],draw);
function draw(){
  const [b,h,theta]=values(),rad=theta*Math.PI/180,a=[10,0],p=[10+b,0],c=[22,-h];
  const target=b*h/2,base=43,alt=target/base,dx=alt/Math.tan(rad);
  const x=[105+Math.max(0,-dx),0],u=[x[0]+base,0],v=[x[0]+20*Math.cos(rad),-20*Math.sin(rad)];
  const w=[x[0]+dx,-alt],z=[u[0]+dx,-alt];
  const top=Math.min(-h,-alt,-20)-15,right=Math.max(z[0],u[0])+18;
  clear([-3,top,right+3,17-top].join(" "));region([a,p,c]);region([x,u,z,w]);
  line(x,v,"#ac5831");arc(x,u,v,9,"#ac5831");
  for(const [name,q] of Object.entries({A:a,B:p,C:c,X:x,U:u,V:v,W:w,Z:z}))point(name,q);
  report("∠UXV = ∠UXW = "+theta+"° · triangle and parallelogram areas "+target.toFixed(1));
}
