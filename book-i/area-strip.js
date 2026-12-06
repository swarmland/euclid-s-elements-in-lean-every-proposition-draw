import {clear,line,point,region,report} from "./drawing.js";

// Both boundaries are horizontal; the base and height stay in diagram units.
export function strip(first,second,names){
  const unique=new Map();
  for(const [i,polygon] of [first,second].entries())
    polygon.forEach((p,j)=>unique.set(names[i][j],p));
  const pts=[...unique.values()],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  const left=Math.min(...xs)-15,right=Math.max(...xs)+15,top=Math.min(...ys),bottom=Math.max(...ys);
  clear([left,top-16,right-left,bottom-top+33].join(" "));
  for(const y of [top,bottom])line([left,y],[right,y],"#99a9a2",1);
  for(const [i,polygon] of [first,second].entries()){
    const shape=region(polygon);
    shape.setAttribute("fill",i?"#ce8f61":"#81ad98");shape.setAttribute("fill-opacity",".42");
    shape.setAttribute("stroke",i?"#a3572e":"#31675e");
  }
  for(const [name,p] of unique)point(name,p);
  const area=polygon=>Math.abs(polygon.reduce((sum,p,j)=>{
    const q=polygon[(j+1)%polygon.length];return sum+p[0]*q[1]-p[1]*q[0];
  },0))/2;
  report(names[0]+" area "+area(first).toFixed(1)+" · "+names[1]+" area "+area(second).toFixed(1));
}
