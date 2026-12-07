import {arc,clear,point,region,report,sliders,values} from "./drawing.js";
const boundary=document.querySelector("#boundary");boundary.addEventListener("change",draw);
sliders([["Polygon height",18,60,38],["Given angle",30,150,60]],draw);
function draw(){
  const [h,theta]=values(),concave=boundary.value==="Concave";
  const vertices=[[0,0],[45,0],concave?[16,-h*.38]:[53,-h*.6],[32,-h],[2,-h*.85]];
  const sum=vertices.reduce((s,p,i)=>{const q=vertices[(i+1)%vertices.length];return s+p[0]*q[1]-p[1]*q[0];},0);
  const target=Math.abs(sum)/2,alt=target/48,dx=alt/Math.tan(theta*Math.PI/180);
  const x=[100+Math.max(0,-dx),0],y=[x[0]+48,0],w=[x[0]+dx,-alt],z=[w[0]+48,-alt];
  const top=-Math.max(h,alt)-18,right=Math.max(y[0],z[0])+18;
  clear([-14,top,right+14,18-top].join(" "));region(vertices);region([x,y,z,w]);arc(x,y,w,10,"#ac5831");
  vertices.forEach((p,i)=>point("ABCDE"[i],p));
  for(const [name,p] of Object.entries({X:x,Y:y,Z:z,W:w}))point(name,p);
  report(boundary.value+" polygon area "+target.toFixed(1)+" · parallelogram area "+(48*alt).toFixed(1)+" · ∠YXW "+theta+"°");
}
