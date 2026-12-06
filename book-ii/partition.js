import {sliders,values,clear,report} from "../book-i/drawing.js";
import {rectangle,label} from "./rectangles.js";
sliders([["Number of segments",2,8,4],["First cut",8,72,30],["Height",18,64,42]],()=>{
  const [count,cut,height]=values(),total=120;
  clear("-6 -12 132 94");
  const widths=[cut,...Array(count-1).fill((total-cut)/(count-1))];
  let x=0;
  for(const [i,w] of widths.entries()){
    rectangle(x,0,w,height,i%2?"#edcfb5":"#a9cbb7");x+=w;
  }
  label(total/2,height+10,"Whole base = "+total);
  report("Strip areas: "+widths.map(w=>(w*height).toFixed(1)).join(" + ")+" · Whole area: "+(total*height));
});
