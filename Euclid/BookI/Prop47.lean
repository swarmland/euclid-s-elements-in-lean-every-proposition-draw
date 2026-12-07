import Euclid.BookI.Prop46
import Mathlib.Geometry.Euclidean.Angle.Unoriented.RightAngle

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- The square areas supplied by I.46 are the squared distances in the
metric Pythagorean identity. -/
theorem square_areas_iff_right (a b c : Plane) :
    squareArea (b-c) = squareArea (b-a) + squareArea (c-a) ↔ ∠ b a c = π/2 := by
  simpa only [squareArea_eq_norm_sq, sq, dist_eq_norm] using
    dist_sq_eq_dist_sq_add_dist_sq_iff_angle_eq_pi_div_two b a c

/-- I.47: the square on the hypotenuse equals the two leg squares together. -/
theorem prop47 (a b c : Plane) (ha : ∠ b a c = π/2) :
    squareArea (b-c) = squareArea (b-a) + squareArea (c-a) :=
  (square_areas_iff_right a b c).mpr ha

end Euclid.BookI
