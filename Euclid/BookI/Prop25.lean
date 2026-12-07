import Euclid.BookI.Prop24

namespace Euclid.BookI

open EuclideanGeometry

/-- I.25: the larger base faces the larger included angle when the arms agree. -/
theorem prop25 (a b c d e f : Plane) (hb : b ≠ a) (hc : c ≠ a)
    (hab : dist b a = dist e d) (hac : dist c a = dist f d)
    (hbase : dist e f < dist b c) : ∠ e d f < ∠ b a c :=
  (hinge_comparison a b c d e f hb hc hab hac).mp hbase

end Euclid.BookI
