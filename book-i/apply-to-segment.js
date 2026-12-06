import {arc,clear,line,point,region,report,sliders,values} from "./drawing.js";
sliders([["Length AB",24,66,46],["Direction of AB",-45,45,18],["Angle DCE",28,145,71],["Triangle height",18,68,41]],draw);
function draw(){
  const [base,turn,theta,height]=values(),target=42*height/2;
  const along=(p,r,deg)=>[p[0]+r*Math.cos(deg*Math.PI/180),p[1]-r*Math.sin(deg*Math.PI/180)];
  const x=[0,0],y=[42,0],z=[14,-height],c=[80,0],d=along(c,20,0),e=along(c,21,theta);
  const a=[205,0],b=along(a,base,turn),p=along(a,target/(base*Math.sin(theta*Math.PI/180)),turn+theta);
  const q=[p[0]+b[0]-a[0],p[1]+b[1]-a[1]],pts={A:a,B:b,P:p,Q:q,C:c,D:d,E:e,X:x,Y:y,Z:z};
  const vs=Object.values(pts),xs=vs.map(t=>t[0]),ys=vs.map(t=>t[1]),left=Math.min(...xs)-12,top=Math.min(...ys)-16;
  clear([left,top,Math.max(...xs)-left+18,Math.max(...ys)-top+16].join(" "));
  region([x,y,z]);region([a,b,q,p]);line(a,b,"#ac5831",3);
  line(c,d);line(c,e);arc(c,d,e,8,"#31675e");arc(a,b,p,9,"#31675e");
  for(const [name,v] of Object.entries(pts))point(name,v);
  report("AB "+base+" · angle "+theta+"° · each area "+target);
}
