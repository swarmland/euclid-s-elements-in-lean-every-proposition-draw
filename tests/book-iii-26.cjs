const testArcComparison = require("./intercepted-arc-comparison.cjs");

testArcComparison(26, "In equal circles equal angles stand on equal circumferences, whether they stand at the centres or at the circumferences.")
  .catch(error => {console.error(error);process.exitCode = 1;});
