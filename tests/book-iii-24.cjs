const assert = require("node:assert/strict");
const testProposition = require("./book-ii-page.cjs");
const {length} = require("./measure.cjs");

testProposition(24, async page => {
  const placement = page.getByRole("combobox", {name: "Placement"});
  const [height, center, rotation] = await page.getByRole("slider").all();
  async function check(aligned) {
    const {points: [a, b, p, o, c, d, q, i], arcs: [first, second]} = await page.locator("svg").evaluate(svg => {
      const read = name => {
        const dot = svg.querySelector("#point-" + name);
        return [+dot.getAttribute("cx"), +dot.getAttribute("cy")];
      };
      return {points: ["A", "B", "P", "O", "C", "D", "Q", "I"].map(read),
        arcs: ["first", "second"].map(name => svg.querySelector("#arc-" + name).getAttribute("d"))};
    });
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, `${x} ≠ ${y}`);
    const at = (a, p, b) => {
      const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]];
      return Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]);
    };
    close(length(a, b), length(c, d));
    close(at(a, p, b), at(c, q, d));
    close(length(o, a), length(i, c));
    close(length(o, p), length(i, q));
    if (aligned) {
      assert.deepEqual([a, b, o, p], [c, d, i, q]);
      assert.equal(first, second);
    } else {
      assert.notDeepEqual([a, b, o, p], [c, d, i, q]);
      assert.notEqual(first, second);
    }
    return {chord: length(a, b), angle: at(a, p, b), q};
  }
  const initial = await check(false);
  await height.press("End");
  await center.press("End");
  await rotation.press("Home");
  const changed = await check(false);
  assert.ok(changed.chord > initial.chord && changed.angle < initial.angle);
  assert.notDeepEqual(changed.q, initial.q);
  await placement.selectOption("aligned");
  await check(true);
}, {book: "III", statement: "Similar segments of circles on equal straight lines are equal to one another."})
  .catch(error => {console.error(error); process.exitCode = 1;});
