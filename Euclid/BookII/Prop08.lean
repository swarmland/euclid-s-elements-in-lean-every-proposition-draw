import Euclid.BookII.Prop04

namespace Euclid.BookII
open scoped NNReal

/-- II.8: Four rectangles and the remaining square. -/
theorem prop08 (x y : ℝ≥0) :
    4 * rectArea (x+y) y + x^2 = (x+y+y)^2 := by
  unfold rectArea
  ring

end Euclid.BookII
