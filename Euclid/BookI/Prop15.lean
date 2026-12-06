import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- I.15: both pairs of vertical angles at an intersection are equal. -/
theorem prop15 (a b c d e : Plane) (hab : Sbtw ℝ a e b) (hcd : Sbtw ℝ c e d) :
    ∠ a e c = ∠ d e b ∧ ∠ c e b = ∠ a e d := by
  constructor
  · rw [angle_comm d e b]
    exact angle_eq_angle_of_angle_eq_pi_of_angle_eq_pi hab.angle₁₂₃_eq_pi hcd.angle₁₂₃_eq_pi
  · rw [angle_comm a e d]
    exact angle_eq_angle_of_angle_eq_pi_of_angle_eq_pi hcd.angle₁₂₃_eq_pi hab.symm.angle₁₂₃_eq_pi

end Euclid.BookI
