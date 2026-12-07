const testChordDistances = require("./chord-distances.cjs");

testChordDistances(14, false, "In a circle equal straight lines are equally distant from the centre, and those which are equally distant from the centre are equal to one another.")
  .catch(error => {console.error(error);process.exitCode = 1;});
