import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation

namespace Euclid.BookI

open EuclideanGeometry

/-- I.23: copy the given angle onto the ray AB, with A as vertex. -/
theorem prop23 (a b c d e : Plane) (hab : a ≠ b)
    (_hsource : ¬Collinear ℝ ({d,c,e} : Set Plane)) :
    ∃ g : Plane, g ≠ a ∧ ∠ b a g = ∠ d c e := by
  letI : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
  let o := (EuclideanSpace.basisFun (Fin 2) ℝ).toBasis.orientation
  let θ := ∠ d c e
  let v := b-a
  have hv : v ≠ 0 := sub_ne_zero.mpr hab.symm
  let w := o.rotation (θ : Real.Angle) v
  have hw : w ≠ 0 := fun h => hv ((o.rotation (θ : Real.Angle)).map_eq_zero_iff.mp h)
  refine ⟨w+a, by simpa using hw, ?_⟩
  change InnerProductGeometry.angle v ((w+a)-a) = θ
  rw [add_sub_cancel_right]
  apply Real.injOn_cos
  · exact ⟨InnerProductGeometry.angle_nonneg _ _, InnerProductGeometry.angle_le_pi _ _⟩
  · exact ⟨angle_nonneg _ _ _, angle_le_pi _ _ _⟩
  · rw [← o.cos_oangle_eq_cos_angle hv hw]
    rw [show o.oangle v w = (θ : Real.Angle) from o.oangle_rotation_self_right hv _]
    rfl

end Euclid.BookI
