import Euclid.BookII.Prop04

namespace Euclid.BookII
open scoped NNReal

/-- II.9: Squares on the unequal parts. -/
theorem prop09 (x d : ℝ≥0) :
    x^2 + (x+2*d)^2 = 2*((x+d)^2+d^2) := by
  ring

end Euclid.BookII
