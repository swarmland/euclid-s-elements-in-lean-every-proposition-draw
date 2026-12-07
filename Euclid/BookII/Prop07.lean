import Euclid.BookII.Prop04

namespace Euclid.BookII
open scoped NNReal

/-- II.7: The squares on the whole and one part. -/
theorem prop07 (x y : ℝ≥0) :
    (x+y)^2 + y^2 = 2 * rectArea (x+y) y + x^2 := by
  unfold rectArea
  ring

end Euclid.BookII
