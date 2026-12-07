const testTangency = require("./tangency-line.cjs");

testTangency(11, true, "If two circles touch one another internally, and their centres be taken, the straight line joining their centres, if it be also produced, will fall on the point of contact of the circles.")
  .catch(error => {console.error(error);process.exitCode = 1;});
