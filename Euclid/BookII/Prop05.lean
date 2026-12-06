import Euclid.BookII.Prop04

namespace Euclid.BookII
open scoped NNReal

/-- II.5: Compare the two cuts of a line. -/
theorem prop05 (x d : ℝ≥0) :
    rectArea x (x+2*d) + d^2 = (x+d)^2 := by
  unfold rectArea
  ring

end Euclid.BookII
