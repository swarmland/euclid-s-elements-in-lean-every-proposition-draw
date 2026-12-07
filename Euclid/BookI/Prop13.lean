import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- I.13: the adjacent angles of a linear pair sum to two right angles. -/
theorem prop13 (a b c d : Plane) (hline : Sbtw ℝ c b d) (_ray : a ≠ b) :
    ∠ c b a + ∠ a b d = π ∧
    (∠ c b a = ∠ a b d → ∠ c b a = π/2 ∧ ∠ a b d = π/2) := by
  have hs := angle_add_angle_eq_pi_of_angle_eq_pi a hline.angle₁₂₃_eq_pi
  rw [angle_comm a b c] at hs
  refine ⟨hs, fun he => ⟨?_, ?_⟩⟩ <;> linarith

end Euclid.BookI
