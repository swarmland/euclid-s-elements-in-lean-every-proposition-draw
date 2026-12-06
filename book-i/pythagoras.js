import {sliders,values} from "./drawing.js";
import {sideSquares} from "./side-squares.js";
sliders([["Leg AB",20,72,48],["Leg AC",20,72,36]],()=>{
  const [u,v]=values();
  sideSquares([0,0],[u,0],[0,-v]);
});
