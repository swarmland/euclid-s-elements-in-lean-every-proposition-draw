import {clear,region,report,sliders,values} from "../book-i/drawing.js";
import {rectangle} from "./rectangles.js";
sliders([["Width",40,75,55],["Middle vertex height",10,70,35]],()=>{
  const [w,h]=values(), shape=[[0,50],[0,10],[w/2,50-h],[w,10],[w,50]];
  const area=w*(40+h)/2,side=Math.sqrt(area);
  clear([-8,-30,w+side+37,100].join(" "));
  region(shape).id="source";
  rectangle(w+12,50-side,side,side,"#edcfb5").id="square";
  report("Polygon area = "+area+"; square side = √"+area+" ≈ "+side.toFixed(3));
});
