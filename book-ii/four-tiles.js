import {sliders,values,clear,report} from "../book-i/drawing.js";
import {rectangle,label} from "./rectangles.js";
sliders([["First part",12,52,35],["Second part",12,52,21]],()=>{
  const [x,y]=values(),s=x+y;clear([-10,-12,s+20,s+28].join(" "));
  rectangle(0,0,x,x,"#edcfb5");rectangle(x,0,y,x,"#a9cbb7");
  rectangle(0,x,x,y,"#a9cbb7");rectangle(x,x,y,y,"#edcfb5");
  label(x/2,x/2,"x²");label(x+y/2,x+y/2,"y²");
  report("Whole square "+s*s+" = "+x*x+" + "+y*y+" + 2 × "+x*y);
});
