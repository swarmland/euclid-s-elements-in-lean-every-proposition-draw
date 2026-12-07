import Euclid.BookI.Prop13

namespace Euclid.BookI

open EuclideanGeometry

/-- I.16: producing BC beyond C gives an exterior angle exceeding each
of the two remote interior angles. -/
theorem prop16 (a b c d : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane))
    (hext : Sbtw ℝ b c d) : ∠ a b c < ∠ a c d ∧ ∠ c a b < ∠ a c d := by
  have hab := ne₁₂_of_not_collinear h
  have hsum := angle_add_angle_add_angle_eq_pi c hab.symm
  have hline := angle_add_angle_eq_pi_of_angle_eq_pi a hext.angle₁₂₃_eq_pi
  rw [angle_comm a c b] at hline
  have hb := angle_pos_of_not_collinear h
  have hacb : ¬Collinear ℝ ({c,a,b} : Set Plane) := by
    rwa [show ({c,a,b} : Set Plane) = {a,b,c} by ext x; simp; tauto]
  have ha := angle_pos_of_not_collinear hacb
  constructor <;> linarith

end Euclid.BookI
