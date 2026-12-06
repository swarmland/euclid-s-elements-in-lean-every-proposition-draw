import Euclid.BookII.Prop01

namespace Euclid.BookII
open scoped NNReal

/-- II.3: one component of the whole-by-part rectangle is a square. -/
theorem prop03 (x y : ℝ≥0) :
    rectArea y (x+y) = rectArea y x + y^2 := by
  simp [rectArea, mul_add, pow_two]

end Euclid.BookII
