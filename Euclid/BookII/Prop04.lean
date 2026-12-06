import Euclid.BookII.Prop01
import Mathlib.Tactic.Ring

namespace Euclid.BookII
open scoped NNReal

/-- II.4: two squares and two congruent cross rectangles tile the square on the whole. -/
theorem prop04 (x y : ℝ≥0) : (x+y)^2 = x^2 + y^2 + 2 * rectArea x y := by
  unfold rectArea
  ring

end Euclid.BookII
