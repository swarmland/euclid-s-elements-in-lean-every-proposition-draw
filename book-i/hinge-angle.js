import {sliders,values} from "./drawing.js";
import {hinges} from "./hinges.js";
sliders([["AB and DE",18,48,42],["AC and DF",18,48,33],["Angle at A",10,166,105],["Angle at D",10,166,55]],()=>hinges(...values()));
