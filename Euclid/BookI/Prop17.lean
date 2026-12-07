import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- I.17: any two of the angles in a nondegenerate triangle sum to less than π. -/
theorem prop17 (a b c : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane)) :
    ∠ a b c + ∠ b c a < π ∧ ∠ b c a + ∠ c a b < π ∧ ∠ c a b + ∠ a b c < π := by
  have hs := angle_add_angle_add_angle_eq_pi c (ne₁₂_of_not_collinear h).symm
  have hb := angle_pos_of_not_collinear h
  have hca : ¬Collinear ℝ ({c,a,b} : Set Plane) := by
    rwa [show ({c,a,b} : Set Plane) = {a,b,c} by ext x; simp; tauto]
  have hbc : ¬Collinear ℝ ({b,c,a} : Set Plane) := by
    rwa [show ({b,c,a} : Set Plane) = {a,b,c} by ext x; simp; tauto]
  have ha := angle_pos_of_not_collinear hca
  have hc := angle_pos_of_not_collinear hbc
  exact ⟨by linarith, by linarith, by linarith⟩

end Euclid.BookI
