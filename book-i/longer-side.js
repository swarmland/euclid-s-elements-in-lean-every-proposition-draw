import {sliders,values} from "./drawing.js";
import {showComparison} from "./side-angle.js";
sliders([["AB",25,90,45],["AC",25,90,60],["Angle at A",25,145,90]],draw);
function draw(){
  const [ab,ac,degrees]=values(),t=degrees*Math.PI/180;
  showComparison([0,0],[ab,0],[ac*Math.cos(t),-ac*Math.sin(t)]);
}
