# Book I verification

Reviewed proof tree: `c25e8eb487a4c7bcff2ff770e038896cc9f76710`. The build used a fresh HTTPS clone, Lean 4.26.0, the committed Lake manifest, and cached dependency packages. Lake compiled the Euclid modules inside that clone.

**Custom axioms introduced: zero. Euclid-specific axiom system introduced: none.** The propositions use mathlib’s real Cartesian model. Construction statements establish a geometric witness in that model.

The numbered I.33 theorem now proves that the equal joining segments have supporting lines with no common point. The earlier affine result remains available as `prop33_affine`.

## Reproduce

Run in Bash with Elan installed. The cache step obtains dependency compilation products. The build uses the project’s normal entry point.

```bash
set -eu
git clone https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw.git euclid-audit
cd euclid-audit
git checkout --detach c25e8eb487a4c7bcff2ff770e038896cc9f76710
lake exe cache get
lake build
pattern='(^|[^[:alnum:]_])(sorr[y]|admi[t])([^[:alnum:]_]|$)'
if git grep -nIE "$pattern" -- .; then exit 1; else test "$?" = 1; fi
if git grep -nE '^[[:space:]]*(private[[:space:]]+)?(axiom|axioms|constant)[[:space:]]' -- '*.lean'; then
  exit 1
else
  test "$?" = 1
fi
{
  printf 'import Euclid\n'
  for n in $(seq 1 48); do printf '#print axioms Euclid.BookI.prop%02d\n' "$n"; done
  printf '#print axioms Euclid.BookI.prop33_affine\n'
} | lake env lean --stdin
```

The proof-placeholder search covers the full tracked text tree, including documentation, workflows, and tests. The kernel inspection follows dependencies transitively through the imported declarations.

## Observed results

The build exited zero with `Build completed successfully (2471 jobs).` Both tracked-tree searches exited one, with zero matches. The kernel command exited zero and printed all 48 numbered theorems and the I.33 helper below.

```text
'Euclid.BookI.prop01' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop02' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop03' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop04' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop05' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop06' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop07' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop08' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop09' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop10' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop11' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop12' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop13' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop14' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop15' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop16' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop17' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop18' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop19' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop20' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop21' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop22' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop23' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop24' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop25' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop26' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop27' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop28' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop29' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop30' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop31' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop32' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop33' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop34' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop35' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop36' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop37' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop38' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop39' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop40' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop41' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop42' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop43' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop44' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop45' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop46' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop47' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop48' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.prop33_affine' depends on axioms: [propext, Classical.choice, Quot.sound]
```

## Statement review

The table compares each exported theorem with the Heath enunciation on its reader page. Names can be permuted. Construction rows describe the witness required by the type. The area rows use absolute determinants or the unsigned shoelace definition, as indicated.

| I | What the Lean statement requires or proves |
|---:|---|
| 1 | For every nonzero AB, a third point gives all three equal lengths and positive oriented area. |
| 2 | For any start A and nonzero segment BC, AL has length BC. |
| 3 | Strictly between the endpoints of the longer segment, the cut point gives exactly the shorter length. |
| 4 | Two sides and their included angle imply triangle congruence, the third side equality and both remaining angle equalities. |
| 5 | Equal legs imply equal base angles and equal exterior angles for every pair of strict extensions. |
| 6 | Equal angles in a noncollinear triangle imply equality of their opposite sides. |
| 7 | Equal distances from both base endpoints identify the apex uniquely on the same open side. |
| 8 | All three corresponding side equalities imply equality of the angle contained by the selected pair. |
| 9 | Both subangles formed by the constructed ray are half the given angle. |
| 10 | The midpoint witness lies strictly between the endpoints and is equidistant from them. |
| 11 | Through any point on the given line there is a nonzero direction perpendicular to every nonzero direction on that line. |
| 12 | The foot belongs to the given line, and the segment from the external point makes a right angle with it. |
| 13 | The adjacent angles sum to π, and each is π/2 when equal. |
| 14 | Opposite-side adjacent rays making a sum of π form a straight line through the vertex. |
| 15 | Strict intersection gives both vertical-angle equalities. |
| 16 | The exterior angle at a strictly extended side exceeds each of the two remote angles. |
| 17 | All three choices of interior angle pair have sum below π. |
| 18 | A strict side inequality implies the corresponding strict opposite-angle inequality. |
| 19 | The opposite-angle inequality implies the strict side inequality. |
| 20 | All three strict triangle inequalities hold for a noncollinear triangle. |
| 21 | An interior point on a segment from B to the open opposite edge yields both the shorter two-leg path and the larger included angle. The incidence witness encodes strict interior. |
| 22 | The numbered theorem constructs a noncollinear triangle realizing three prescribed positive lengths under all three strict inequalities. `triangle_lengths_satisfy_inequalities` proves necessity in the same coordinate model for the positive-area case. |
| 23 | On the specified ray AB a second nonzero ray makes the given angle. |
| 24 | For matching arms, a larger included angle implies a larger base. |
| 25 | For matching arms, a larger base implies a larger included angle. |
| 26 | Either the included side or either opposite side may be given. The theorem yields all three side equalities and the remaining angle. |
| 27 | Equal alternate angles imply nonintersection over **all real** line parameters. Turn signs select the alternate rays. |
| 28 | Either the corresponding-angle equality or the same-side supplementary condition implies full-line nonintersection. |
| 29 | From full-line nonintersection and the alternate-side condition, obtains both angle equalities and the supplementary sum. |
| 30 | Distinct lines parallel to a common line are parallel and share no point. Distinctness is explicit because affine parallelism allows coincident lines. |
| 31 | Constructs a distinct second point on a parallel through the external point and proves nonintersection. |
| 32 | Both the exterior-angle sum and the sum of all three interior angles are explicit. |
| 33 | For nonzero AB and C outside its support, equal segment length and same-ray direction imply equal connectors, affine parallelism, and the explicit exclusion of every common point of AC and BD. The auxiliary metric lemma also handles coincident supports. |
| 34 | For the general parallelogram generated by two edge vectors, gives both opposite side pairs, both opposite angle pairs and both halves of the area along BC. |
| 35 | Arbitrary real shear preserves area on a common base, encoding any upper side on the opposite parallel. |
| 36 | Equal base norms and a shared strip give equal areas, including reversed base enumeration. Base origins are suppressed by translation invariance. |
| 37 | Two apexes displaced along a parallel give equal triangle areas on the same base. |
| 38 | Allows distinct base origins, equal base lengths in either orientation, and distinct apexes on the upper parallel. |
| 39 | Equal areas and a common-side sign condition imply the apex displacement is a multiple of the common base. This also covers coincident apexes. |
| 40 | The same conclusion holds for equal, separately positioned bases on the common baseline. |
| 41 | The parallelogram is twice the triangle area for any apex displacement along the upper parallel. |
| 42 | On the prescribed rays a nonzero second edge retains the angle and makes the target triangle area. Its two edge vectors determine the parallelogram. |
| 43 | The two off-diagonal complements have equal area. The diagonal division is parameterized by the same fraction in both edge directions. |
| 44 | The given segment stays fixed; the adjacent vertex realizes both a separately prescribed angle and the triangle’s area. |
| 45 | The witness realizes the prescribed angle and the unsigned shoelace area of a finite cyclic boundary. The geometric interpretation assumes a simple polygon in boundary order. The proved area equality is within that shoelace representation. Equivalence with a separately defined polygon measure is outside the theorem’s scope. |
| 46 | Constructs two vertices, certifies three further side lengths against AB, all four right angles, and area AB². |
| 47 | The right-angle hypothesis yields equality of the hypotenuse square area with the sum of the leg-square areas, using the square-area definition from I.46. |
| 48 | Conversely, equality of those square areas implies that the included angle is π/2. |

## I.22 equivalence follow-up

The full equivalence was checked from a fresh clone of `4de59d61af2cdadc620a6ed9eabc0697df8c74a1`. The numbered theorem states that positive lengths are realized by a positive-determinant triangle exactly when all three strict inequalities hold. `construct_triangle_of_lengths` preserves the constructive implication, and `triangle_lengths_satisfy_inequalities` supplies the converse in those same coordinates.

The build completed 2473 jobs. The tracked Lean source scan found zero unfinished-proof markers. The kernel reports:

```text
'Euclid.BookI.prop22' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.construct_triangle_of_lengths' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookI.triangle_lengths_satisfy_inequalities' depends on axioms: [propext, Classical.choice, Quot.sound]
```

## Polygon area and triangle fans

In `c92edd96f7e356fe5b9712fa59e24d159e722913`, `polygonArea_fan` checks that translating every cyclic wedge to any chosen center preserves the absolute signed area sum. When each translated wedge has nonnegative orientation, `polygonArea_eq_triangle_fan` equates the shoelace area used in I.45 and II.14 with the sum of the corresponding `triangleArea` terms.

A fresh build completed 2476 jobs. The project axiom checker accepted all 122 imported Euclid declarations. Both fan theorems reported exactly `[propext, Classical.choice, Quot.sound]`.

## Book II verification

Reviewed edition: `bffc814e60f9cfdca41ceb5163fd6fc8d98ed35c`. A fresh HTTPS clone used Lean 4.26.0, the committed Lake manifest, and cached dependency packages. `lake build` completed 2477 jobs. The axiom checker covered 124 imported Euclid declarations. All 62 numbered Book I and Book II theorems reported the three standard Lean axioms shown below for Book II. The project has zero custom axioms and no separate Euclid axiom system.

The Lean source scan found zero unfinished-proof markers and zero declarations of project axioms. The full tracked text scan at the reviewed edition flagged one ordinary English verb in the earlier I.22 audit prose. The wording has been revised in this report, and the current tracked text scan returns zero hits.

### Reproduce the Book II proof audit

```bash
set -eu
git clone https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw.git euclid-book-ii-audit
cd euclid-book-ii-audit
git checkout --detach bffc814e60f9cfdca41ceb5163fd6fc8d98ed35c
lake exe cache get
lake build
lake env lean tests/CheckAxioms.lean
pattern='(^|[^[:alnum:]_])(sorr[y]|admi[t])([^[:alnum:]_]|$)'
if git grep -nIE "$pattern" -- '*.lean'; then exit 1; else test "$?" = 1; fi
{
  printf 'import Euclid\n'
  for n in $(seq 1 14); do printf '#print axioms Euclid.BookII.prop%02d\n' "$n"; done
} | lake env lean --stdin
```

### Book II kernel output

```text
'Euclid.BookII.prop01' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop02' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop03' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop04' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop05' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop06' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop07' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop08' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop09' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop10' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop11' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop12' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop13' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookII.prop14' depends on axioms: [propext, Classical.choice, Quot.sound]
```

### Statement review

The reader pages link to Heath’s translation for each corresponding proposition. Book II.1–II.10 use nonnegative lengths and the product `rectArea`. The theorem `rectangle_area_of_perpendicular` identifies that product with the unsigned parallelogram area for perpendicular edges, and `realize_rectangle` supplies edges with all requested nonnegative lengths. Book II.11–II.13 use actual points and Euclidean distances. Book II.14 uses the unsigned shoelace representation of a simple polygon in boundary order.

| II | What the Lean statement requires or proves |
|---:|---|
| 1 | Holds for any finite list of parts. A rectangle on the uncut length and the sum of the parts has the total area of the rectangles on the uncut length and each part. |
| 2 | The square on the whole cut line is the sum of the two rectangles, each on the whole line and one part. |
| 3 | The rectangle on the whole line and a selected part is the sum of the cross rectangle and the square on the selected part. |
| 4 | The square on both parts together equals the two part squares plus both copies of their cross rectangle. |
| 5 | For shorter part `x` and midpoint offset `d`, the longer part is `x+2d` and the half is `x+d`. The unequal-part rectangle plus the offset square equals the square on the half. Swapping the parts preserves the product. |
| 6 | For half `h` and extension `e`, the rectangle on the extended whole `2h+e` and the extension, plus the half-square, equals the square on `h+e`. |
| 7 | The square on the whole plus the square on one selected part equals two whole-by-selected-part rectangles plus the square on the other part. |
| 8 | Four whole-by-selected-part rectangles plus the square on the remaining part have the area of the square on the whole plus the selected part. |
| 9 | The squares on the unequal parts sum to twice the combined area of the square on the half and the square on the distance between cuts. With shorter length `x` and offset `d`, the other lengths are `x+2d` and `x+d`. |
| 10 | The squares on the extended whole `2h+e` and the extension `e` sum to twice the combined area of the squares on the original half `h` and the extended half `h+e`. |
| 11 | Any pair of distinct endpoints admits a strictly interior cut. The whole times one part equals the square on the other part. |
| 12 | An obtuse angle at B on nonzero base BC gives an exterior perpendicular foot F beyond B. The square on AC exceeds the squares on AB and BC together by `2·BC·BF`. |
| 13 | Acute angles at both base endpoints give a perpendicular foot F strictly inside BC. The square on AC falls short of the squares on AB and BC together by `2·BC·BF`. This applies in particular to Heath’s acute triangles. |
| 14 | A finite cyclic polygon with positive unsigned shoelace area gives a square whose four vertices, equal sides, and four right angles are certified. Its area equals the polygon’s shoelace area. The geometric interpretation uses a simple polygon in boundary order. |

### Browser and source verification

The exact edition’s Chromium workflow checked the diagrams for II.1 through II.14 and the mobile contents navigation. It includes geometry checks, the Lean proof links, mobile sizing, and console error checks. Each reader page’s linked Heath source also returned HTTP 200, identified the correct Book II proposition, and matched the displayed quotation after spacing normalization and the correction of one source typo. [Chromium transcript](https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw/actions/runs/47773108692/job/146473931754) · [Book II reader pages](https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw/blob/bffc814e60f9cfdca41ceb5163fd6fc8d98ed35c/book-ii/contents.html)

## Book III verification

The numbered proofs were audited from a fresh clone at `a288b73024f13f742b5d1ce2693d9102df34fed4` with Lean 4.26.0 and the pinned dependencies. The audited commit also corrects the four forward links from III.33 through III.36. The verification change corrects the Heath source link for III.13 and adds a browser assertion for that link. The Lean sources are identical to the audited commit.

### Reproduce the proof audit

```bash
git clone https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw.git
cd euclid-s-elements-in-lean-every-proposition-draw
git checkout a288b73024f13f742b5d1ce2693d9102df34fed4
lake exe cache get
lake clean euclid
lake build

git grep -nIE '(^|[^[:alnum:]_])(sorr[y]|admi[t])([^[:alnum:]_]|$)' -- .
git grep -nE '^[[:space:]]*(private[[:space:]]+)?(axiom|axioms|constant)[[:space:]]' -- '*.lean'

{
  printf 'import Euclid\n'
  for n in $(seq 1 37); do
    printf '#print axioms Euclid.BookIII.prop%02d\n' "$n"
  done
} | lake env lean --stdin
lake env lean tests/CheckAxioms.lean
```

Both source scans returned no matches. The build completed all 2,526 jobs. The kernel checker accepted 286 project declarations and reported exactly `propext`, `Classical.choice`, and `Quot.sound`. The formalization introduces no custom axioms or Euclid axiom system.

### Numbered theorem dependencies

```text
'Euclid.BookIII.prop01' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop02' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop03' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop04' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop05' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop06' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop07' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop08' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop09' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop10' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop11' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop12' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop13' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop14' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop15' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop16' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop17' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop18' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop19' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop20' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop21' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop22' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop23' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop24' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop25' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop26' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop27' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop28' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop29' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop30' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop31' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop32' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop33' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop34' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop35' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop36' depends on axioms: [propext, Classical.choice, Quot.sound]
'Euclid.BookIII.prop37' depends on axioms: [propext, Classical.choice, Quot.sound]
```

### Statement review

| Proposition | Lean declaration | Conclusion checked against Heath | Source |
| --- | --- | --- | --- |
| III.1 | `Euclid.BookIII.prop01` | Three noncollinear boundary points determine a unique equidistant center. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.1.html) |
| III.2 | `Euclid.BookIII.prop02` | Every point strictly between distinct chord endpoints lies strictly inside the circle. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.2.html) |
| III.3 | `Euclid.BookIII.prop03` | For a non-diameter chord, a line from the center bisects the chord exactly when it meets it at right angles. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.3.html) |
| III.4 | `Euclid.BookIII.prop04` | Two distinct non-diameter chords cannot both be bisected at their intersection. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.4.html) |
| III.5 | `Euclid.BookIII.prop05` | Distinct crossing circles with two different shared boundary points have different centers. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.5.html) |
| III.6 | `Euclid.BookIII.prop06` | Positive-radius circles with one shared boundary point have different centers, for internal and external contact. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.6.html) |
| III.7 | `Euclid.BookIII.prop07` | A noncentral interior point gives unique near and far diameter extrema, strict order relative to the far endpoint, and exactly two equal off-axis distances on opposite sides. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.7.html) |
| III.8 | `Euclid.BookIII.prop08` | External rays have the near and far contacts ordered by their positive ray parameters. The diameter gives the extrema, both arc orders are strict, and off-axis equal distances occur in reflected pairs. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.8.html) |
| III.9 | `Euclid.BookIII.prop09` | Three distinct boundary points at equal distance from a point force that point to be the circle center. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.9.html) |
| III.10 | `Euclid.BookIII.prop10` | Three different common boundary points would force two circles to have the same center and radius. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.10.html) |
| III.11 | `Euclid.BookIII.prop11` | For distinct nested circles with a shared boundary point, the inner center lies between the outer center and the contact. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.11.html) |
| III.12 | `Euclid.BookIII.prop12` | For circles with disjoint open disks, the shared boundary point lies strictly between the centers. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.12.html) |
| III.13 | `Euclid.BookIII.prop13` | Both internal and external tangency exclude any second distinct contact. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.13.html) |
| III.14 | `Euclid.BookIII.prop14` | Equal chords and equal perpendicular distances from the center are equivalent. The perpendicular foot is the chord midpoint. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.14.html) |
| III.15 | `Euclid.BookIII.prop15` | The diameter attains the maximal chord length, and the closer chord is strictly longer. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.15.html) |
| III.16 | `Euclid.BookIII.prop16` | The perpendicular at a diameter endpoint is strictly exterior away from contact. Every inward ray enters arbitrarily close to contact. Both semicircle and horn-angle comparisons hold for every acute angle. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.16.html) |
| III.17 | `Euclid.BookIII.prop17` | Every exterior point has two constructed contact choices. Each constructed line has a right angle with the contact radius and meets the boundary once. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.17.html) |
| III.18 | `Euclid.BookIII.prop18` | A unique boundary point on a line forces the perpendicularity of its contact radius. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.18.html) |
| III.19 | `Euclid.BookIII.prop19` | Every nonzero normal direction through the contact gives a line containing the center. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.19.html) |
| III.20 | `Euclid.BookIII.prop20` | The ordinary inscribed angle doubles to the positive central sweep of the same intercepted arc. The oriented equality and the real formula cover minor, semicircular and major sweeps. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.20.html) |
| III.21 | `Euclid.BookIII.prop21` | Vertices on the same open side of a common chord give the same ordinary inscribed angle. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.21.html) |
| III.22 | `Euclid.BookIII.prop22` | Both opposite ordinary angle sums of an inscribed quadrilateral are π, with cyclic order expressed by separation across the two diagonals. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.22.html) |
| III.23 | `Euclid.BookIII.prop23` | Equal inscribed angles on the same chord and side force equality of centers, radii and the entire closed segments. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.23.html) |
| III.24 | `Euclid.BookIII.prop24` | Equal chords and equal inscribed angles give an affine isometry taking one entire closed segment and its chord onto the other. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.24.html) |
| III.25 | `Euclid.BookIII.prop25` | The chord endpoints and one noncollinear point on the arc determine the unique circle and recover the chosen closed segment. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.25.html) |
| III.26 | `Euclid.BookIII.prop26` | With equal radii, equality of either the central sweeps or the inscribed angles implies equality of intercepted arc lengths. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.26.html) |
| III.27 | `Euclid.BookIII.prop27` | With positive equal radii, equal intercepted arc lengths imply equality of both central sweeps and ordinary inscribed angles. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.27.html) |
| III.28 | `Euclid.BookIII.prop28` | Equal chords in equal circles give equality of the respective minor arc lengths and of the respective major arc lengths. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.28.html) |
| III.29 | `Euclid.BookIII.prop29` | Equality of either corresponding minor or major arc lengths in equal circles forces equal chord lengths. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.29.html) |
| III.30 | `Euclid.BookIII.prop30` | For either selected positive sweep, rotating the starting radius through half that sweep constructs a boundary midpoint with two equal half-sweeps. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.30.html) |
| III.31 | `Euclid.BookIII.prop31` | The angle in a semicircle is right, in a greater segment acute, and in a lesser segment obtuse. With the tangent direction along the segment as the endpoint direction of the arc, the angle of a greater segment is obtuse and of a lesser segment acute. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.31.html) |
| III.32 | `Euclid.BookIII.prop32` | The chosen tangent ray and chord form the alternate-segment inscribed angle. The opposite tangent ray gives the supplementary angle, and the line has exactly one contact. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.32.html) |
| III.33 | `Euclid.BookIII.prop33` | An isosceles construction on the given chord realizes any nondegenerate target angle, then a circle through the three vertices gives that angle everywhere on the chosen arc. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.33.html) |
| III.34 | `Euclid.BookIII.prop34` | For every given positive-radius circle and nondegenerate angle, two constructed boundary endpoints cut a segment whose ordinary inscribed angle has the requested value throughout. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.34.html) |
| III.35 | `Euclid.BookIII.prop35` | The products of the two portions of two intersecting chords are equal, both given by the radius squared minus the squared distance to the intersection. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.35.html) |
| III.36 | `Euclid.BookIII.prop36` | For an exterior point, the product of the whole secant and its near exterior portion equals the square of its tangent length. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.36.html) |
| III.37 | `Euclid.BookIII.prop37` | Equality of the corresponding exterior secant product to the squared length of a line to a boundary point forces that line to touch the circle only there. | [Heath](https://www.claymath.org/library/historical/euclid/files/elem.3.37.html) |

### Chromium and source verification

Both exact-commit Chromium runs passed all 37 Book III routes, including the geometry, proof links, mobile widths, console checks, and navigation from the preceding page. The audit matched all 37 displayed quotations to Heath after normalizing whitespace, and the corrected III.13 source link now points to the matching proposition. All 36 adjacent page pairs have reciprocal links. [Audited commit browser log](https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw/actions/runs/47792279268/job/146537228626) · [Source-link correction browser log](https://github.com/swarmland/euclid-s-elements-in-lean-every-proposition-draw/actions/runs/47792372768/job/146537529858)

```bash
npm ci --prefix tests
(cd tests && npx playwright install chromium)
python3 -m http.server 8186 --bind 127.0.0.1 &
server=$!
trap 'kill "$server"' EXIT
npm test --prefix tests
```
