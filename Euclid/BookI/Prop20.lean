import Euclid.BookI.Prop04
import Mathlib.Analysis.Convex.StrictConvexBetween
import Mathlib.Analysis.InnerProductSpace.Convex

namespace Euclid.BookI

/-- I.20: in a triangle the sum of any two sides exceeds the third. -/
theorem prop20 (a b c : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane)) :
    dist a c < dist a b + dist b c ∧ dist b a < dist b c + dist c a ∧
    dist c b < dist c a + dist a b := by
  have noncol (x y z : Plane) (hs : ({x,y,z} : Set Plane) = {a,b,c}) :
      dist x z < dist x y + dist y z := by
    apply (dist_lt_dist_add_dist_iff (a:=x) (b:=y) (c:=z)).mpr
    intro hb
    exact h (hs ▸ hb.collinear)
  exact ⟨noncol a b c rfl, noncol b c a (by ext x; simp; tauto),
    noncol c a b (by ext x; simp; tauto)⟩

end Euclid.BookI
