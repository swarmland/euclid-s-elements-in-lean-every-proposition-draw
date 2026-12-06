import Mathlib.Geometry.Euclidean.Congruence
import Mathlib.Analysis.InnerProductSpace.PiL2

namespace Euclid.BookI

open EuclideanGeometry
open scoped Congruent

abbrev Plane := EuclideanSpace ℝ (Fin 2)

/-- I.4: the two given sides and their included angle determine the base,
the entire triangle up to congruence, and the two remaining angles. -/
theorem prop04 (a b c d e f : Plane)
    (hab : dist a b = dist d e) (hac : dist a c = dist d f)
    (ha : ∠ b a c = ∠ e d f) :
    (![b, a, c] ≅ ![e, d, f]) ∧ dist b c = dist e f ∧
    ∠ a b c = ∠ d e f ∧ ∠ a c b = ∠ d f e := by
  have h := side_angle_side ha (by simpa only [dist_comm b a, dist_comm e d] using hab) hac
  exact ⟨h, h.dist_eq 0 2, angle_eq_of_congruent h 1 0 2, angle_eq_of_congruent h 1 2 0⟩

end Euclid.BookI
