import Euclid.BookI.Prop35

namespace Euclid.BookI

/-- I.37: triangles on BC whose apexes lie on a common parallel
have equal area, for any signed distance along that parallel. -/
theorem prop37 (a b c d : Plane) (k : ℝ) (hd : d = a+k • (c-b)) :
    triangleArea b c d = triangleArea b c a := by
  have h : d-b = (a-b)+k • (c-b) := by rw [hd]; abel
  simp only [triangleArea, h, prop35]

end Euclid.BookI
