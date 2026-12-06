import Euclid.BookI.Prop01
import Mathlib.Tactic.Linarith

namespace Euclid.BookI

/-- I.7: matching radii from A and B identify an apex uniquely on each open
side of AB. The product of signed determinants is positive on the same side. -/
theorem prop07 (a b c d : Point)
    (ha : length a c = length a d) (hb : length b c = length b d)
    (hside : 0 < determinant a b c * determinant a b d) : c = d := by
  let x := b.1 - a.1
  let y := b.2 - a.2
  let u := c.1 - a.1
  let v := c.2 - a.2
  let w := d.1 - a.1
  let z := d.2 - a.2
  change 0 < (x*v-y*u)*(x*z-y*w) at hside
  have radii (p q r : Point) (h : length p q = length p r) :
      (q.1-p.1)^2+(q.2-p.2)^2 = (r.1-p.1)^2+(r.2-p.2)^2 := by
    have e := congrArg (fun k : ℝ => k^2) h
    simpa [length, Real.sq_sqrt (add_nonneg (sq_nonneg _) (sq_nonneg _))] using e
  have hnorm : u^2+v^2 = w^2+z^2 := radii a c d ha
  have hproj : x*u+y*v = x*w+y*z := by
    dsimp [x,y,u,v,w,z]
    linear_combination (radii a c d ha - radii b c d hb)/2
  have hsquare : (x*v-y*u)^2 = (x*z-y*w)^2 := by
    linear_combination (x^2+y^2)*hnorm - (x*u+y*v+x*w+y*z)*hproj
  have hdet : x*v-y*u = x*z-y*w := by
    rcases sq_eq_sq_iff_eq_or_eq_neg.mp hsquare with h | h
    · exact h
    · rw [h] at hside
      nlinarith [sq_nonneg (x*z-y*w)]
  have hn : x^2+y^2 ≠ 0 := by
    intro h
    have hx : x = 0 := by nlinarith [sq_nonneg y, sq_nonneg x, sq_pos_of_ne_zero (a:=x)]
    have hy : y = 0 := by simpa [hx] using h
    simp [hx,hy] at hside
  have first : (x^2+y^2)*(u-w)=0 := by linear_combination x*hproj - y*hdet
  have second : (x^2+y^2)*(v-z)=0 := by linear_combination y*hproj + x*hdet
  have hu := sub_eq_zero.mp ((mul_eq_zero.mp first).resolve_left hn)
  have hv := sub_eq_zero.mp ((mul_eq_zero.mp second).resolve_left hn)
  exact Prod.ext (sub_left_inj.mp hu) (sub_left_inj.mp hv)

end Euclid.BookI
