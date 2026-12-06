import Euclid.BookI.Prop04

namespace Euclid.BookI

open EuclideanGeometry
open scoped Congruent

/-- I.26: two corresponding angles and any corresponding side determine all
three side lengths and the remaining angle. -/
theorem prop26 (a b c d e f : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane))
    (hb : ∠ a b c = ∠ d e f) (hc : ∠ b c a = ∠ e f d)
    (hs : dist b c = dist e f ∨ dist c a = dist f d ∨ dist a b = dist d e) :
    dist a b = dist d e ∧ dist b c = dist e f ∧ dist c a = dist f d ∧
    ∠ b a c = ∠ e d f := by
  have congr : ![a,b,c] ≅ ![d,e,f] := by
    rcases hs with hbc | hca | hab
    · exact angle_side_angle h hb hbc hc
    · exact angle_angle_side h hb hc hca
    · have h' : ¬Collinear ℝ ({a,c,b} : Set Plane) := by rwa [Set.pair_comm]
      have rev : ![a,c,b] ≅ ![d,f,e] := angle_angle_side h' (by simpa only [angle_comm a c b, angle_comm d f e] using hc)
        (by simpa only [angle_comm c b a, angle_comm f e d] using hb)
        (by simpa only [dist_comm b a, dist_comm e d] using hab)
      exact angle_side_angle h hb (rev.dist_eq 2 1) hc
  exact ⟨congr.dist_eq 0 1, congr.dist_eq 1 2, congr.dist_eq 2 0, angle_eq_of_congruent congr 1 0 2⟩

end Euclid.BookI
