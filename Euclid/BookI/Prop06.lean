import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- I.6: in a triangle, equal angles subtend equal sides. -/
theorem prop06 (a b c : Plane) (htri : ¬Collinear ℝ ({b, a, c} : Set Plane))
    (h : ∠ a b c = ∠ a c b) : dist a b = dist a c :=
  dist_eq_of_angle_eq_angle_of_angle_ne_pi h (angle_ne_pi_of_not_collinear htri)

end Euclid.BookI
