import {sliders,values} from "./drawing.js";
import {sideSquares} from "./side-squares.js";
sliders([["Length AB",23,70,50],["Length AC",23,70,35],["Area difference (% of 2·AB·AC)",-80,80,0]],draw);
document.querySelector("#equal").addEventListener("click",()=>{
  document.querySelectorAll('input[type="range"]')[2].value=0;draw();
});
function draw(){
  const [u,v,percent]=values(),cosine=-percent/100;
  sideSquares([0,0],[u,0],[v*cosine,-v*Math.sqrt(1-cosine*cosine)]);
}
