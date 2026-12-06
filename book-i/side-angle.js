import {angleDegrees,arc,clear,line,point,region,report} from "./drawing.js";

export function showComparison(a,b,c) {
  const xs=[a[0],b[0],c[0]],ys=[a[1],b[1],c[1]];
  clear([Math.min(...xs)-15,Math.min(...ys)-15,Math.max(...xs)-Math.min(...xs)+30,Math.max(...ys)-Math.min(...ys)+30].join(" "));
  region([a,b,c]);
  line(a,b,"#ac5831",3);arc(c,b,a,9,"#ac5831");
  line(a,c,"#31675e",3);arc(b,a,c,12,"#31675e");
  point("A",a);point("B",b);point("C",c);
  const ab=Math.hypot(a[0]-b[0],a[1]-b[1]),ac=Math.hypot(a[0]-c[0],a[1]-c[1]);
  const sign=Math.abs(ab-ac)<1e-9 ? "=" : ab<ac ? "<" : ">";
  report("AB "+ab.toFixed(1)+" "+sign+" AC "+ac.toFixed(1)+" · ∠C "+angleDegrees(a,c,b).toFixed(1)+"° "+sign+" ∠B "+angleDegrees(a,b,c).toFixed(1)+"°");
}
