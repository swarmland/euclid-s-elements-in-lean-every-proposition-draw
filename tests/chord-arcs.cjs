const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

module.exports = (number, statement) => testProposition(number, async page => {
  const comparison = page.getByRole("combobox", {name: "Arc pair"});
  const [radius, chord] = await page.getByRole("slider").all();
  async function check(equal) {
    const data = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return [["O", "A", "B", "first"], ["I", "C", "D", "second"]].map(([o, a, b, key]) => ({
        points: [o, a, b].map(read),
        arcs: ["minor", "major"].map(kind => svg.querySelector("#arc-" + key + "-" + kind).getTotalLength())
      }));
    });
    const close = (a, b, tolerance = 1e-7) => assert.ok(Math.abs(a - b) < tolerance, `${a} ≠ ${b}`);
    const [first, second] = data.map(({points: [o, a, b], arcs: [minor, major]}) => {
      const r = length(o, a);
      const w = length(a, b);
      close(length(o, b), r);
      const sweep = 2 * Math.asin(w / (2 * r));
      close(minor, r * sweep, 0.2);
      close(major, r * (2 * Math.PI - sweep), 0.2);
      assert.ok(minor < major);
      return {r, w, minor, major};
    });
    close(first.r, second.r);
    if (equal) {
      close(first.w, second.w);
      close(first.minor, second.minor, 0.06);
      close(first.major, second.major, 0.06);
    } else {
      assert.ok(first.w > second.w && first.minor > second.minor && first.major < second.major);
    }
    return first;
  }

  const initial = await check(true);
  await radius.press("End");
  await chord.press("End");
  assert.ok((await check(true)).w > initial.w);
  await comparison.selectOption("different");
  await check(false);
}, {book: "III", statement});
