import Euclid.BookI.Prop47

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- I.48: if the square on BC equals the squares on BA and AC together,
their included angle BAC is right. -/
theorem prop48 (a b c : Plane)
    (h : squareArea (b-c) = squareArea (b-a) + squareArea (c-a)) : ∠ b a c = π/2 :=
  (square_areas_iff_right a b c).mp h

end Euclid.BookI
