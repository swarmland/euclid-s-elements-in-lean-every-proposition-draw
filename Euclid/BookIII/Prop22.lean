import Euclid.BookI.Prop27
import Mathlib.Geometry.Euclidean.Angle.Sphere

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance prop22PlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
local instance prop22PlaneOrientation : Module.Oriented ℝ Plane (Fin 2) := ⟨planeOrientation⟩

private theorem cyclic_pair_sum {o a p q b : Plane} {r : ℝ}
    (ha : dist a o = r) (hp : dist p o = r) (hq : dist q o = r) (hb : dist b o = r)
    (hab : a ≠ b) (hside : (line[ℝ,a,b]).SOppSide p q) :
    ∠ a p b + ∠ a q b = π := by
  have hla := left_mem_affineSpan_pair ℝ a b
  have hlb := right_mem_affineSpan_pair ℝ a b
  have hpa : p ≠ a := fun h => hside.left_notMem (h ▸ hla)
  have hpb : p ≠ b := fun h => hside.left_notMem (h ▸ hlb)
  have hqa : q ≠ a := fun h => hside.right_notMem (h ▸ hla)
  have hqb : q ≠ b := fun h => hside.right_notMem (h ▸ hlb)
  have hs : (∡ a p b).sign = (∡ b q a).sign := by
    rw [oangle_rev a q b, Real.Angle.sign_neg, hside.oangle_sign_eq_neg hla hlb, neg_neg]
  let s : Sphere Plane := ⟨o,r⟩
  have ha' : a ∈ s := ha
  have hp' : p ∈ s := hp
  have hq' : q ∈ s := hq
  have hb' : b ∈ s := hb
  have he := Sphere.two_zsmul_oangle_eq ha' hp' hq' hb' hpa hpb hqa hqb
  have hzero : (2 : ℤ) • (∡ a p b + ∡ b q a) = 0 := by
    rw [smul_add, oangle_rev a q b, smul_neg, ← he, add_neg_cancel]
  have hn : (∡ a p b).sign ≠ 0 := by
    intro hz
    have hv := oangle_ne_zero_and_ne_pi_iff_affineIndependent.mpr
      (affineIndependent_of_ne_of_mem_of_notMem_of_mem hab hla hside.left_notMem hlb)
    exact (Real.Angle.sign_eq_zero_iff.mp hz).elim hv.1 hv.2
  have h := Real.Angle.abs_toReal_add_abs_toReal_eq_pi_of_two_zsmul_add_eq_zero_of_sign_eq hzero hs hn
  rw [angle_eq_abs_oangle_toReal hpa.symm hpb.symm, angle_comm a q b,
    angle_eq_abs_oangle_toReal hqb.symm hqa.symm]
  exact h

/-- Both pairs of opposite interior angles of a cyclic quadrilateral sum to π. -/
theorem prop22 {o a b c d : Plane} {r : ℝ}
    (ha : dist a o = r) (hb : dist b o = r) (hc : dist c o = r) (hd : dist d o = r)
    (hac : a ≠ c) (hbd : b ≠ d)
    (h₁ : (line[ℝ,a,c]).SOppSide b d) (h₂ : (line[ℝ,b,d]).SOppSide a c) :
    ∠ a b c + ∠ a d c = π ∧ ∠ b a d + ∠ b c d = π :=
  ⟨cyclic_pair_sum ha hb hd hc hac h₁, cyclic_pair_sum hb ha hc hd hbd h₂⟩

end

end Euclid.BookIII
