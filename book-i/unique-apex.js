import {circle,clear,line,point,region,report,sliders,values} from "./drawing.js";
const other=document.querySelector("#other-side");
other.addEventListener("change",draw);
sliders([["Along AB",-20,100,29],["Height",12,68,47],["Rotate AB",-90,90,-12]],draw);
function draw() {
  const [along,height,rotation]=values();
  const t=rotation*Math.PI/180;
  const rotate=(x,y)=>[x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)];
  const a=rotate(0,0),b=rotate(80,0);
  const sign=other.checked ? 1 : -1;
  const c=rotate(along,height*sign),d=rotate(along,-height*sign);
  const r=Math.hypot(along,height),s=Math.hypot(along-80,height);
  const left=Math.min(a[0]-r,b[0]-s)-8,top=Math.min(a[1]-r,b[1]-s)-8;
  clear([left,top,Math.max(a[0]+r,b[0]+s)-left+8,Math.max(a[1]+r,b[1]+s)-top+8].join(" "));
  circle(a,r);circle(b,s);region([a,b,c]);line(a,d,"#a2a39a",1);line(b,d,"#a2a39a",1);
  for (const [name,p] of Object.entries({A:a,B:b,C:c,D:d})) point(name,p);
  report("Selected apex C · AC = AD ≈ "+r.toFixed(2)+" · BC = BD ≈ "+s.toFixed(2));
}
