const testSecantPower = require("./secant-power.cjs");

testSecantPower(37, true, "If a point be taken outside a circle and from the point there fall on the circle two straight lines, if one of them cut the circle, and the other fall on it, and if further the rectangle contained by the whole of the straight line which cuts the circle and the straight line intercepted on it outside between the point and the convex circumference be equal to the square on the straight line which falls on the circle, the straight line which falls on it will touch the circle.")
  .catch(error => {console.error(error);process.exitCode = 1;});
