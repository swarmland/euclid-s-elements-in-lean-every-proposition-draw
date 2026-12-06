import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry

/-- I.19: the larger of two angles has the longer opposite side. -/
theorem prop19 (a b c : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane))
    (ha : ∠ a c b < ∠ a b c) : dist a b < dist a c :=
  dist_lt_of_angle_lt h ha

end Euclid.BookI
