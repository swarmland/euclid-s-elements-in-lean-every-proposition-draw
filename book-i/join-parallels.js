import {clear,line,point,report,sliders,values} from "./drawing.js";
const crossed=document.querySelector("#crossed");
crossed.addEventListener("change",draw);
sliders([["Segment length",28,80,57],["Shear",-25,35,19],["Separation",18,68,37]],draw);
function draw(){
  const [w,x,h]=values(),a=[0,0],b=[w,0],c=[x,-h],d=[x+w,-h];
  clear("-39 -86 171 110");line(a,b);line(c,d);
  const p=crossed.checked?d:c,q=crossed.checked?c:d;
  line(a,p,"#ac5831");line(b,q,"#31675e");
  for(const [name,v] of Object.entries({A:a,B:b,C:c,D:d}))point(name,v);
  const len=(s,t)=>Math.hypot(t[0]-s[0],t[1]-s[1]).toFixed(1);
  report((crossed.checked?"AD ":"AC ")+len(a,p)+" · "+(crossed.checked?"BC ":"BD ")+len(b,q)+" · "+(crossed.checked?"Crossed endpoints":"Corresponding endpoints"));
}
