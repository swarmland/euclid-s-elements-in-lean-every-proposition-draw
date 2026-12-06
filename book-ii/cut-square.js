import {sliders,values,clear,report} from "../book-i/drawing.js";
import {rectangle,label} from "./rectangles.js";
sliders([["AC",12,55,27],["CB",12,55,38]],()=>{
  const [x,y]=values(),s=x+y;
  clear([-10,-12,s+20,s+28].join(" "));
  rectangle(0,0,x,s,"#a9cbb7");rectangle(x,0,y,s,"#edcfb5");
  label(0,-3,"A");label(x,-3,"C");label(s,-3,"B");
  report("AB × AC + AB × CB = "+s*x+" + "+s*y+" = "+s*s+" = AB²");
});
