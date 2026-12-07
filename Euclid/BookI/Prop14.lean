import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Angle.Oriented.Affine

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- I.14: supplementary angles on opposite sides of BA make CB and BD
parts of a single straight line, with B between the other endpoints. -/
theorem prop14 (a b c d : Plane) (hab : a ≠ b)
    (hside : (line[ℝ,b,a]).SOppSide c d) (hsum : ∠ c b a + ∠ a b d = π) :
    Sbtw ℝ c b d := by
  letI : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
  letI : Module.Oriented ℝ Plane (Fin 2) := ⟨(EuclideanSpace.basisFun (Fin 2) ℝ).toBasis.orientation⟩
  have hb := left_mem_affineSpan_pair ℝ b a
  have ha := right_mem_affineSpan_pair ℝ b a
  have hcb : c ≠ b := fun e => hside.left_notMem (e ▸ hb)
  have hdb : d ≠ b := fun e => hside.right_notMem (e ▸ hb)
  have hs : (∡ a b d).sign = (∡ c b a).sign := calc
    _ = (∡ b d a).sign := (oangle_rotate_sign a b d).symm
    _ = -(∡ b c a).sign := hside.oangle_sign_eq_neg hb ha
    _ = -(∡ a b c).sign := by rw [oangle_rotate_sign a b c]
    _ = _ := oangle_swap₁₃_sign a b c
  have hc : (∡ b c a).sign ≠ 0 := by
    intro hzero
    have hn := oangle_ne_zero_and_ne_pi_iff_affineIndependent.mpr
      (affineIndependent_of_ne_of_mem_of_notMem_of_mem hab.symm hb hside.left_notMem ha)
    exact (Real.Angle.sign_eq_zero_iff.mp hzero).elim hn.1 hn.2
  apply oangle_eq_pi_iff_sbtw.mp
  rw [← oangle_add hcb hab hdb]
  rcases SignType.trichotomy (∡ c b a).sign with hn | hz | hp
  · rw [oangle_eq_neg_angle_of_sign_eq_neg_one hn, oangle_eq_neg_angle_of_sign_eq_neg_one (hs.trans hn)]
    simp only [← neg_add, ← Real.Angle.coe_add, hsum, Real.Angle.neg_coe_pi]
  · exfalso
    apply hc
    rw [oangle_rotate_sign a b c]
    rw [← oangle_swap₁₃_sign a b c] at hz
    simpa using congrArg Neg.neg hz
  · rw [oangle_eq_angle_of_sign_eq_one hp, oangle_eq_angle_of_sign_eq_one (hs.trans hp),
      ← Real.Angle.coe_add, hsum]

end Euclid.BookI
