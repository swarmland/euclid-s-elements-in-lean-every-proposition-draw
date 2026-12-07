import Euclid.BookI.Prop27

namespace Euclid.BookI

open InnerProductGeometry

/-- I.28: corresponding angles equal, or same-side interior angles
supplementary, imply nonintersection of the two complete lines. -/
theorem prop28 (t u v : Plane) (ht : t ≠ 0) (hu : u ≠ 0) (hv : v ≠ 0)
    (htrans : ∀ k : ℝ, t ≠ k • u)
    (hside : (planeOrientation.oangle t u).sign = (planeOrientation.oangle (-t) v).sign)
    (h : angle (-t) (-u) = angle (-t) v ∨ angle t (-u) + angle (-t) v = Real.pi) :
    ∀ r s : ℝ, r • u ≠ t + s • v := by
  apply prop27 t u v ht hu hv htrans hside
  rcases h with he | hs
  · simpa only [angle_neg_neg] using he
  · rw [angle_neg_right] at hs
    linarith

end Euclid.BookI
