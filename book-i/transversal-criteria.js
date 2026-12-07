import {sliders,values} from "./drawing.js";
import {transversal} from "./transversal.js";
const pair=document.querySelector("#pair");
const draw=()=>transversal(...values(),pair.value);
pair.addEventListener("change",draw);
sliders([["Line inclination",-30,30,12],["Transversal offset",-18,25,15]],draw);
