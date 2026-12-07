const testAlternateAngles = require("./alternate-segment-angles.cjs");

testAlternateAngles(32, "If a straight line touch a circle, and from the point of contact there be drawn across, in the circle, a straight line cutting the circle, the angles which it makes with the tangent will be equal to the angles in the alternate segments of the circle.")
  .catch(error => {console.error(error);process.exitCode = 1;});
