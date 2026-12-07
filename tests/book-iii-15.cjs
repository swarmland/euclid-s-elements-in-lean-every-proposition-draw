const testChordDistances = require("./chord-distances.cjs");

testChordDistances(15, true, "Of straight lines in a circle the diameter is greatest, and of the rest the nearer to the centre is always greater than the more remote.")
  .catch(error => {console.error(error);process.exitCode = 1;});
