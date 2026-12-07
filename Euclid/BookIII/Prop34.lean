import Euclid.BookIII.Prop21
import Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric AffineMap Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance prop34PlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩

private theorem chord_rotation (x : Plane) (t : ℝ) :
    planeOrientation.rotation ((2 * t : ℝ) : Real.Angle) x - x =
      (2 * sin t) • planeOrientation.rotation (t : Real.Angle) (planeOrientation.rightAngleRotation x) := by
  have hc : cos (2 * t) = 1 - 2 * sin t ^ 2 := by
    rw [cos_two_mul]
    nlinarith [sin_sq_add_cos_sq t]
  rw [planeOrientation.rotation_apply, planeOrientation.rotation_apply,
    Real.Angle.cos_coe, Real.Angle.sin_coe, Real.Angle.cos_coe, Real.Angle.sin_coe, hc,
    sin_two_mul, planeOrientation.rightAngleRotation_rightAngleRotation]
  module

/-- Construct a segment with a prescribed angle on a given positive-radius circle. -/
theorem prop34 (o : Plane) (r α : ℝ) (hr : 0 < r) (hα : 0 < α ∧ α < π) :
    ∃ a p b : Plane, a ≠ b ∧ dist a o = r ∧ dist p o = r ∧ dist b o = r ∧
      p ∉ line[ℝ,a,b] ∧ ∠ a p b = α ∧
      ∀ q : Plane, dist q o = r → (line[ℝ,a,b]).SSameSide p q → ∠ a q b = α := by
  obtain ⟨x,hx⟩ := exists_norm_eq Plane hr.le
  have hx₀ : x ≠ 0 := norm_pos_iff.mp (hx ▸ hr)
  let j := planeOrientation.rightAngleRotation x
  have hj : j ≠ 0 := by
    intro h
    exact hx₀ (planeOrientation.rightAngleRotation.injective (h.trans (map_zero _).symm))
  let t₁ := (π - α) / 2
  let t₂ := (π + α) / 2
  have ht₁ : 0 < t₁ ∧ t₁ < π := by dsimp [t₁]; constructor <;> linarith [pi_pos,hα.1,hα.2]
  have ht₂ : 0 < t₂ ∧ t₂ < π := by dsimp [t₂]; constructor <;> linarith [pi_pos,hα.1,hα.2]
  let u₁ := planeOrientation.rotation (t₁ : Real.Angle) j
  let u₂ := planeOrientation.rotation (t₂ : Real.Angle) j
  have hu₁ : u₁ ≠ 0 := by simpa [u₁] using hj
  have hu₂ : u₂ ≠ 0 := by simpa [u₂] using hj
  let p := o + x
  let a := o + planeOrientation.rotation ((2 * t₁ : ℝ) : Real.Angle) x
  let b := o + planeOrientation.rotation ((2 * t₂ : ℝ) : Real.Angle) x
  have ha₁ : a - p = (2 * sin t₁) • u₁ := by
    change o + _ - (o + x) = _
    rw [add_sub_add_left_eq_sub]
    exact chord_rotation x t₁
  have hb₁ : b - p = (2 * sin t₂) • u₂ := by
    change o + _ - (o + x) = _
    rw [add_sub_add_left_eq_sub]
    exact chord_rotation x t₂
  have hsin₁ := mul_pos (by norm_num : (0 : ℝ) < 2) (sin_pos_of_pos_of_lt_pi ht₁.1 ht₁.2)
  have hsin₂ := mul_pos (by norm_num : (0 : ℝ) < 2) (sin_pos_of_pos_of_lt_pi ht₂.1 ht₂.2)
  have hout : planeOrientation.oangle u₁ u₂ = (α : Real.Angle) := by
    change planeOrientation.oangle (planeOrientation.rotation (t₁ : Real.Angle) j) u₂ = _
    rw [planeOrientation.oangle_rotation_left hj hu₂]
    have he : planeOrientation.oangle j u₂ = (t₂ : Real.Angle) :=
      planeOrientation.oangle_rotation_self_right hj t₂
    rw [he, ← Real.Angle.coe_sub]
    congr 1
    dsimp [t₁,t₂]
    ring
  have hAngle : ∠ a p b = α := by
    change InnerProductGeometry.angle (a - p) (b - p) = _
    rw [ha₁, hb₁, InnerProductGeometry.angle_smul_left_of_pos _ _ hsin₁,
      InnerProductGeometry.angle_smul_right_of_pos _ _ hsin₂,
      planeOrientation.angle_eq_abs_oangle_toReal hu₁ hu₂, hout,
      Real.Angle.toReal_coe_eq_self_iff.mpr ⟨by linarith [hα.1,pi_pos], hα.2.le⟩,
      abs_of_pos hα.1]
  have hap : a ≠ p := sub_ne_zero.mp (ha₁ ▸ smul_ne_zero hsin₁.ne' hu₁)
  have hbp : b ≠ p := sub_ne_zero.mp (hb₁ ▸ smul_ne_zero hsin₂.ne' hu₂)
  have hab : a ≠ b := by
    intro he
    rw [← he] at hAngle
    exact hα.1.ne' (hAngle.symm.trans (angle_self_of_ne hap))
  have hpSide : p ∉ line[ℝ,a,b] := by
    intro h
    have hcol : Collinear ℝ ({a,p,b} : Set Plane) :=
      collinear_triple_of_mem_affineSpan_pair (left_mem_affineSpan_pair ℝ a b)
        h (right_mem_affineSpan_pair ℝ a b)
    rcases collinear_iff_eq_or_eq_or_angle_eq_zero_or_angle_eq_pi.mp hcol with h | h | h | h
    · exact hap h
    · exact hbp h
    · exact hα.1.ne' (hAngle.symm.trans h)
    · exact hα.2.ne (hAngle.symm.trans h)
  have hp : dist p o = r := by
    rw [dist_eq_norm, show p - o = x from add_sub_cancel_left o x, hx]
  have ha : dist a o = r := by
    rw [dist_eq_norm, show a - o = planeOrientation.rotation ((2 * t₁ : ℝ) : Real.Angle) x
      from add_sub_cancel_left _ _, LinearIsometryEquiv.norm_map, hx]
  have hb : dist b o = r := by
    rw [dist_eq_norm, show b - o = planeOrientation.rotation ((2 * t₂ : ℝ) : Real.Angle) x
      from add_sub_cancel_left _ _, LinearIsometryEquiv.norm_map, hx]
  exact ⟨a,p,b,hab,ha,hp,hb,hpSide,hAngle,fun q hq hside =>
    (prop21 ha hp hq hb hab hside).symm.trans hAngle⟩

end

end Euclid.BookIII
