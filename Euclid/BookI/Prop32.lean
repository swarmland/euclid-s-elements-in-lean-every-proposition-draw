import Euclid.BookI.Prop16

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- I.32: the exterior angle equals the sum of the remote angles,
and the interior angles sum to two right angles. -/
theorem prop32 (a b c d : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane))
    (hext : Sbtw ℝ b c d) :
    ∠ a c d = ∠ c a b + ∠ a b c ∧ ∠ a b c + ∠ b c a + ∠ c a b = π := by
  have total := angle_add_angle_add_angle_eq_pi c (ne₁₂_of_not_collinear h).symm
  have supplement := angle_add_angle_eq_pi_of_angle_eq_pi a hext.angle₁₂₃_eq_pi
  rw [angle_comm a c b] at supplement
  exact ⟨by linarith, by linarith⟩

end Euclid.BookI
