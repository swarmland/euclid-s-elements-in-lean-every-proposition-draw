import Euclid.BookII.Prop04

namespace Euclid.BookII
open scoped NNReal

/-- II.10: Squares on an extended bisected line. -/
theorem prop10 (h e : ℝ≥0) :
    (2*h+e)^2 + e^2 = 2*(h^2+(h+e)^2) := by
  ring

end Euclid.BookII
