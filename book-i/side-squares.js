import {angleDegrees,clear,point,region,report} from "./drawing.js";
export function sideSquares(a,b,c){
  function square(p,q,r){
    const dx=q[0]-p[0],dy=q[1]-p[1],side=Math.sign(dx*(r[1]-p[1])-dy*(r[0]-p[0]));
    const shift=[side*dy,-side*dx];
    return [p,q,[q[0]+shift[0],q[1]+shift[1]],[p[0]+shift[0],p[1]+shift[1]]];
  }
  const squares=[square(a,b,c),square(c,a,b),square(b,c,a)],all=squares.flat();
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),x=Math.min(...xs)-14,y=Math.min(...ys)-16;
  clear([x,y,Math.max(...xs)-x+18,Math.max(...ys)-y+18].join(" "));
  for(const [i,q] of squares.entries()){
    region(q).setAttribute("fill",["#dcebe4","#dcebe4","#f2d5bd"][i]);
    point(["P","R","T"][i],q[2]);point(["Q","S","U"][i],q[3]);
  }
  region([a,b,c]).setAttribute("fill","#faf7f0");point("A",a);point("B",b);point("C",c);
  const sq=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2;
  report("BC² "+sq(b,c).toFixed(1)+" · AB² + AC² "+(sq(a,b)+sq(a,c)).toFixed(1)+" · ∠BAC "+angleDegrees(b,a,c).toFixed(1)+"°");
}
