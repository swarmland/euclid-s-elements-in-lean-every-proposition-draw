import Euclid.BookIII.Prop28

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

/-- Equality of either minor or major arc lengths forces equality of their chords. -/
theorem prop29 {r : ℝ} (a b : CircleChord r) (hr : 0 < r)
    (h : a.minorLength = b.minorLength ∨ a.majorLength = b.majorLength) :
    a.length = b.length := by
  have hangle : a.angle = b.angle := by
    rcases h with h | h
    · exact mul_left_cancel₀ hr.ne' h
    · have he : 2 * π - a.angle = 2 * π - b.angle := mul_left_cancel₀ hr.ne' h
      linarith
  apply (sq_eq_sq₀ dist_nonneg dist_nonneg).mp
  change a.length ^ 2 = b.length ^ 2
  rw [a.law_cos, b.law_cos, hangle]

end

end Euclid.BookIII
