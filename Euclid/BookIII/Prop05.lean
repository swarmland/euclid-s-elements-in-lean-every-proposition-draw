import Euclid.BookI.Prop04

namespace Euclid.BookIII

open Euclid.BookI Metric

/-- III.5: distinct crossing circles cannot have coincident centers. -/
theorem prop05 (o p : Plane) (r s : ℝ) (hne : sphere o r ≠ sphere p s)
    (hcross : ∃ a b : Plane, a ≠ b ∧
      a ∈ sphere o r ∧ a ∈ sphere p s ∧ b ∈ sphere o r ∧ b ∈ sphere p s) : o ≠ p := by
  rintro rfl
  obtain ⟨a,_,_,ha,hb,_,_⟩ := hcross
  have hr : r = s := (mem_sphere.mp ha).symm.trans (mem_sphere.mp hb)
  exact hne (by rw [hr])

end Euclid.BookIII
