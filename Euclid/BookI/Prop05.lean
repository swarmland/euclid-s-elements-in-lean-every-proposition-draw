import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- I.5: equal base angles and, on producing both equal sides, equal exterior angles. -/
theorem prop05 (a b c : Plane) (h : dist a b = dist a c) :
    ∠ a b c = ∠ a c b ∧ ∀ d e : Plane, Sbtw ℝ a b d → Sbtw ℝ a c e →
      ∠ c b d = ∠ b c e := by
  have hbase := angle_eq_angle_of_dist_eq h
  refine ⟨hbase, ?_⟩
  intro d e hbd hce
  have hb := angle_add_angle_eq_pi_of_angle_eq_pi c hbd.angle₁₂₃_eq_pi
  have hc := angle_add_angle_eq_pi_of_angle_eq_pi b hce.angle₁₂₃_eq_pi
  rw [angle_comm c b a] at hb
  rw [angle_comm b c a] at hc
  linarith

end Euclid.BookI
