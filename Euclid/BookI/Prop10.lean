import Euclid.BookI.Prop04

namespace Euclid.BookI

/-- I.10: the midpoint splits a nonzero segment into two equal segments. -/
theorem prop10 (a b : Plane) (hab : a ≠ b) :
    ∃ d : Plane, Sbtw ℝ a d b ∧ dist d a = dist d b := by
  refine ⟨midpoint ℝ a b, sbtw_midpoint_of_ne _ hab, ?_⟩
  rw [dist_midpoint_left, dist_midpoint_right]

end Euclid.BookI
