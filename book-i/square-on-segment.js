import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
const flip=document.querySelector("#flip");flip.addEventListener("change",draw);
sliders([["Length AB",22,72,48],["Direction of AB",-165,165,18]],draw);
function draw(){
  const [w,deg]=values(),t=deg*Math.PI/180,s=flip.checked?-1:1;
  const a=[0,0],b=[w*Math.cos(t),-w*Math.sin(t)],d=[s*b[1],-s*b[0]],c=[b[0]+d[0],b[1]+d[1]];
  const pts=[a,b,c,d],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs)-14,y=Math.min(...ys)-16;
  clear([x,y,Math.max(...xs)-x+16,Math.max(...ys)-y+16].join(" "));region(pts);line(a,b,"#ac5831",3);
  pts.forEach((v,i)=>{arc(v,pts[(i+3)%4],pts[(i+1)%4],6,"#31675e");point("ABCD"[i],v);});
  report("Four sides of length "+w+" · four right angles · area "+w*w);
}
