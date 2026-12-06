import Euclid.BookI.Prop37

namespace Euclid.BookI

/-- I.41: a parallelogram with adjacent edges BC and BA has twice the area
of triangle BCE when E lies on the parallel through A. -/
theorem prop41 (a b c e : Plane) (k : ℝ) (he : e = a+k • (c-b)) :
    parallelogramArea (c-b) (a-b) = 2 * triangleArea b c e := by
  rw [prop37 a b c e k he, triangleArea]
  ring

end Euclid.BookI
