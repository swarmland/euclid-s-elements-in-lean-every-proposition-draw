const testChordArcs = require("./chord-arcs.cjs");

testChordArcs(29, "In equal circles equal circumferences are subtended by equal straight lines.")
  .catch(error => {console.error(error);process.exitCode = 1;});
