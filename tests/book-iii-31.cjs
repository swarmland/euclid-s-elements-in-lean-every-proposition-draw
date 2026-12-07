const testAlternateAngles = require("./alternate-segment-angles.cjs");

testAlternateAngles(31, "In a circle the angle in the semicircle is right, that in a greater segment less than a right angle, and that in a less segment greater than a right angle; and further the angle of the greater segment is greater than a right angle, and the angle of the less segment less than a right angle.")
  .catch(error => {console.error(error);process.exitCode = 1;});
