import Euclid.BookI.Prop27
import Mathlib.Geometry.Euclidean.Angle.Sphere

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance prop23PlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
local instance prop23PlaneOrientation : Module.Oriented ℝ Plane (Fin 2) := ⟨planeOrientation⟩

/-- The closed cap of a disk on the side of the chord containing the given boundary point. -/
def circleSegment (o a b p : Plane) (r : ℝ) : Set Plane :=
  closedBall o r ∩ { x | (line[ℝ,a,b]).WSameSide p x }

/-- Similar segments on the same chord and side have the same circle and the same cap. -/
theorem prop23 {o₁ o₂ a p q b : Plane} {r₁ r₂ : ℝ}
    (ha : dist a o₁ = r₁) (hp : dist p o₁ = r₁) (hb : dist b o₁ = r₁)
    (ha' : dist a o₂ = r₂) (hq : dist q o₂ = r₂) (hb' : dist b o₂ = r₂)
    (hab : a ≠ b) (hside : (line[ℝ,a,b]).SSameSide p q)
    (hangle : ∠ a p b = ∠ a q b) :
    o₁ = o₂ ∧ r₁ = r₂ ∧ circleSegment o₁ a b p r₁ = circleSegment o₂ a b q r₂ := by
  have hla := left_mem_affineSpan_pair ℝ a b
  have hlb := right_mem_affineSpan_pair ℝ a b
  have hpa : p ≠ a := fun h => hside.left_notMem (h ▸ hla)
  have hpb : p ≠ b := fun h => hside.left_notMem (h ▸ hlb)
  have hqa : q ≠ a := fun h => hside.right_notMem (h ▸ hla)
  have hqb : q ≠ b := fun h => hside.right_notMem (h ▸ hlb)
  have he : ∡ a p b = ∡ a q b :=
    oangle_eq_of_angle_eq_of_sign_eq hangle (hside.oangle_sign_eq hla hlb).symm
  let s₁ : Sphere Plane := ⟨o₁,r₁⟩
  let s₂ : Sphere Plane := ⟨o₂,r₂⟩
  have h₁ := Sphere.inv_tan_div_two_smul_rotation_pi_div_two_vadd_midpoint_eq_center
    (show a ∈ s₁ from ha) (show p ∈ s₁ from hp) (show b ∈ s₁ from hb) hpa.symm hab hpb
  have h₂ := Sphere.inv_tan_div_two_smul_rotation_pi_div_two_vadd_midpoint_eq_center
    (show a ∈ s₂ from ha') (show q ∈ s₂ from hq) (show b ∈ s₂ from hb') hqa.symm hab hqb
  rw [he] at h₁
  have hh : o₁ = o₂ := h₁.symm.trans h₂
  subst o₂
  have hr : r₁ = r₂ := ha.symm.trans ha'
  rw [← hr]
  refine ⟨rfl,rfl,?_⟩
  ext x
  change (x ∈ closedBall o₁ r₁ ∧ (line[ℝ,a,b]).WSameSide p x) ↔
    (x ∈ closedBall o₁ r₁ ∧ (line[ℝ,a,b]).WSameSide q x)
  exact and_congr_right fun _ =>
    ⟨hside.symm.trans_wSameSide, hside.trans_wSameSide⟩

end

end Euclid.BookIII
