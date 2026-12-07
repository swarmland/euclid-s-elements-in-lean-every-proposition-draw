const testChordArcs = require("./chord-arcs.cjs");

testChordArcs(28, "In equal circles equal straight lines cut off equal circumferences, the greater equal to the greater and the less to the less.")
  .catch(error => {console.error(error);process.exitCode = 1;});
