import Euclid.BookI.Prop27
import Mathlib.Geometry.Euclidean.Angle.Sphere

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance prop21PlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
local instance prop21PlaneOrientation : Module.Oriented ℝ Plane (Fin 2) := ⟨planeOrientation⟩

/-- Vertices on the same open side of a common chord give equal inscribed angles. -/
theorem prop21 {o a p q b : Plane} {r : ℝ}
    (ha : dist a o = r) (hp : dist p o = r) (hq : dist q o = r) (hb : dist b o = r)
    (hab : a ≠ b) (hside : (line[ℝ,a,b]).SSameSide p q) :
    ∠ a p b = ∠ a q b := by
  have hla := left_mem_affineSpan_pair ℝ a b
  have hlb := right_mem_affineSpan_pair ℝ a b
  have hpa : p ≠ a := fun h => hside.left_notMem (h ▸ hla)
  have hpb : p ≠ b := fun h => hside.left_notMem (h ▸ hlb)
  have hqa : q ≠ a := fun h => hside.right_notMem (h ▸ hla)
  have hqb : q ≠ b := fun h => hside.right_notMem (h ▸ hlb)
  have hs := hside.oangle_sign_eq hla hlb
  let s : Sphere Plane := ⟨o,r⟩
  have ha' : a ∈ s := ha
  have hp' : p ∈ s := hp
  have hq' : q ∈ s := hq
  have hb' : b ∈ s := hb
  have he := Sphere.two_zsmul_oangle_eq ha' hp' hq' hb' hpa hpb hqa hqb
  have hn : (∡ a q b).sign ≠ 0 := by
    intro hz
    have hv := oangle_ne_zero_and_ne_pi_iff_affineIndependent.mpr
      (affineIndependent_of_ne_of_mem_of_notMem_of_mem hab hla hside.right_notMem hlb)
    exact (Real.Angle.sign_eq_zero_iff.mp hz).elim hv.1 hv.2
  have hangle : ∡ a p b = ∡ a q b := by
    rcases Real.Angle.two_zsmul_eq_iff.mp he with h | h
    · exact h
    · rw [h, Real.Angle.sign_add_pi] at hs
      exact False.elim (hn (SignType.neg_eq_self_iff.mp hs.symm))
  exact (angle_eq_iff_oangle_eq_of_sign_eq hpa.symm hpb.symm hqa.symm hqb.symm hs.symm).mpr hangle

end

end Euclid.BookIII
