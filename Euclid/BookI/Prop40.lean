import Euclid.BookI.Prop38
import Euclid.BookI.Prop39

namespace Euclid.BookI

/-- I.40: the equal bases may be separate and oppositely enumerated.
The sign test for both apexes uses the common directed baseline u. -/
theorem prop40 (a b d u : Plane) (r s : ℝ) (hu : u ≠ 0) (hlen : ‖r • u‖ = ‖u‖)
    (he : triangleArea b (b+u) a = triangleArea (b+s • u) ((b+s • u)+r • u) d)
    (hs : 0 < planeOrientation.areaForm u (a-b) * planeOrientation.areaForm u (d-b)) :
    ∃ k : ℝ, d-a = k • u := by
  have transfer := prop38 d b u r s 0 hu hlen
  simp only [zero_smul, add_zero] at transfer
  have res := prop39 a b (b+u) d (by simpa using hu) (he.trans transfer) (by simpa using hs)
  simpa using res

end Euclid.BookI
