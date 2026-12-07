const testArcComparison = require("./intercepted-arc-comparison.cjs");

testArcComparison(27, "In equal circles angles standing on equal circumferences are equal to one another, whether they stand at the centres or at the circumferences.")
  .catch(error => {console.error(error);process.exitCode = 1;});
