const testTangency = require("./tangency-line.cjs");

testTangency(12, false, "If two circles touch one another externally, the straight line joining their centres will pass through the point of contact.")
  .catch(error => {console.error(error);process.exitCode = 1;});
