import Euclid.BookII.Prop01

namespace Euclid.BookII
open scoped NNReal

/-- II.2: the rectangles on the whole line and its two parts fill its square. -/
theorem prop02 (x y : ℝ≥0) :
    rectArea (x+y) x + rectArea (x+y) y = (x+y)^2 := by
  simpa [rectArea, pow_two] using (prop01 (x+y) [x,y]).symm

end Euclid.BookII
