import {sliders,values,clear,report} from "../book-i/drawing.js";
import {rectangle,label} from "./rectangles.js";
sliders([["AC",12,55,34],["CB",12,55,23]],()=>{
  const [x,y]=values(),s=x+y;
  clear([-10,-12,s+20,y+28].join(" "));
  rectangle(0,0,x,y,"#a9cbb7");rectangle(x,0,y,y,"#edcfb5");
  label(0,-3,"A");label(x,-3,"C");label(s,-3,"B");
  report("AB × CB = AC × CB + CB² = "+x*y+" + "+y*y+" = "+s*y);
});
