import Euclid.BookII.Prop04

namespace Euclid.BookII
open scoped NNReal

/-- II.6: Extend a bisected line. -/
theorem prop06 (h e : ℝ≥0) :
    rectArea (2*h+e) e + h^2 = (h+e)^2 := by
  unfold rectArea
  ring

end Euclid.BookII
