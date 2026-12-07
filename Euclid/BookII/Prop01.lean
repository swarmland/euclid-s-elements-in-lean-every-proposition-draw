import Mathlib.Data.NNReal.Basic
import Mathlib.Algebra.BigOperators.Group.List.Basic

namespace Euclid.BookII

open scoped NNReal

/-- Area of a rectangle with the given nonnegative side lengths. -/
def rectArea (height width : ℝ≥0) : ℝ≥0 := height * width

/-- II.1: a finite partition of one side partitions the area of its rectangle. -/
theorem prop01 (height : ℝ≥0) (parts : List ℝ≥0) :
    rectArea height parts.sum = (parts.map (rectArea height)).sum := by
  induction parts with
  | nil => simp [rectArea]
  | cons width rest ih => simpa [rectArea, mul_add] using congrArg (rectArea height width + ·) ih

end Euclid.BookII
