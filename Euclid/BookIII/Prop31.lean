import Euclid.BookIII.Prop26
import Mathlib.Geometry.Euclidean.Angle.Sphere

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance segmentPlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
local instance segmentPlaneOrientation : Module.Oriented ℝ Plane (Fin 2) := ⟨planeOrientation⟩

private theorem directed_chord_angle (orientation : Orientation ℝ Plane (Fin 2))
    {x y : Plane} {α : ℝ} (hx : x ≠ 0) (hn : ‖x‖ = ‖y‖) (hα : 0 < α ∧ α < π)
    (hArc : orientation.oangle x y = ((2 * α : ℝ) : Real.Angle)) :
    InnerProductGeometry.angle (orientation.rightAngleRotation x) (y - x) = α := by
  let j := orientation.rightAngleRotation
  have hj : j x ≠ 0 := by simpa [j] using hx
  have hRot : orientation.rotation ((2 * α : ℝ) : Real.Angle) x = y :=
    hArc ▸ (orientation.rotation_oangle_eq_iff_norm_eq x y).2 hn
  have hcos : cos (2 * α) = 1 - 2 * sin α ^ 2 := by
    rw [cos_two_mul]
    nlinarith [sin_sq_add_cos_sq α]
  have hChord : y - x = (2 * sin α) • orientation.rotation (α : Real.Angle) (j x) := by
    rw [← hRot, orientation.rotation_apply, orientation.rotation_apply,
      Real.Angle.cos_coe, Real.Angle.sin_coe, Real.Angle.cos_coe, Real.Angle.sin_coe,
      hcos, sin_two_mul, show j (j x) = -x from orientation.rightAngleRotation_rightAngleRotation x]
    module
  have hpos : 0 < 2 * sin α := mul_pos (by norm_num) (sin_pos_of_pos_of_lt_pi hα.1 hα.2)
  rw [hChord, InnerProductGeometry.angle_smul_right_of_pos _ _ hpos]
  have hrotNe : orientation.rotation (α : Real.Angle) (j x) ≠ 0 := by simpa using hj
  rw [orientation.angle_eq_abs_oangle_toReal hj hrotNe,
    orientation.oangle_rotation_self_right hj,
    Real.Angle.toReal_coe_eq_self_iff.mpr ⟨by linarith [hα.1, pi_pos], hα.2.le⟩,
    abs_of_pos hα.1]

namespace InscribedArc

/-- The tangent ray pointing along the intercepted arc, opposite the inscribed vertex. -/
def tangentDirection {r : ℝ} (a : InscribedArc r) : Plane :=
  let v := planeOrientation.rightAngleRotation (a.start - a.center)
  if (∡ a.start a.vertex a.finish).sign = 1 then v else -v

private theorem noncollinear {r : ℝ} (a : InscribedArc r) :
    ¬Collinear ℝ ({a.start, a.vertex, a.finish} : Set Plane) := by
  intro h
  let s : Sphere Plane := ⟨a.center,r⟩
  have hmid : Wbtw ℝ a.start a.vertex a.finish :=
    wbtw_of_collinear_of_dist_center_le_radius h (show a.start ∈ s from a.start_radius)
      a.vertex_radius.le (show a.finish ∈ s from a.finish_radius) a.start_ne_finish
  have hs : Sbtw ℝ a.start a.vertex a.finish := ⟨hmid,a.start_ne_vertex.symm,a.vertex_ne_finish⟩
  have hd := hs.dist_lt_max_dist a.center
  rw [a.vertex_radius, a.start_radius, a.finish_radius, max_self] at hd
  exact lt_irrefl _ hd

/-- The intercepted arc’s tangent ray makes the same angle with the chord as the inscribed vertex. -/
theorem tangentDirection_angle {r : ℝ} (a : InscribedArc r) (hr : 0 < r) :
    InnerProductGeometry.angle a.tangentDirection (a.finish - a.start) = a.inscribedAngle := by
  let x := a.start - a.center
  let y := a.finish - a.center
  let α := a.inscribedAngle
  have hx : x ≠ 0 := norm_pos_iff.mp (by simpa only [x, ← dist_eq_norm, a.start_radius] using hr)
  have hnorm : ‖x‖ = ‖y‖ := by
    simp only [x, y, ← dist_eq_norm, a.start_radius, a.finish_radius]
  have hα : 0 < α ∧ α < π :=
    ⟨angle_pos_of_not_collinear a.noncollinear, angle_lt_pi_of_not_collinear a.noncollinear⟩
  have hCentral := (prop20 a.start_radius a.vertex_radius a.finish_radius
    a.start_ne_vertex a.vertex_ne_finish a.start_ne_finish).1
  change planeOrientation.oangle x y = (2 : ℤ) • ∡ a.start a.vertex a.finish at hCentral
  have hNe : (∡ a.start a.vertex a.finish).sign ≠ 0 :=
    fun h => a.noncollinear (oangle_sign_eq_zero_iff_collinear.mp h)
  have hChord : a.finish - a.start = y - x := by dsimp [x,y]; abel
  have hdouble : (2 : ℤ) • (α : Real.Angle) = ((2 * α : ℝ) : Real.Angle) := by
    rw [← Real.Angle.coe_zsmul, zsmul_eq_mul]
    norm_num
  rw [tangentDirection, hChord]
  rcases SignType.trichotomy (∡ a.start a.vertex a.finish).sign with hneg | hzero | hpos
  · rw [if_neg (by rw [hneg]; decide), ← planeOrientation.rightAngleRotation_neg_orientation]
    apply directed_chord_angle (-planeOrientation) hx hnorm hα
    rw [Orientation.oangle_neg_orientation_eq_neg, hCentral,
      oangle_eq_neg_angle_of_sign_eq_neg_one hneg, smul_neg, neg_neg]
    exact hdouble
  · exact False.elim (hNe hzero)
  · rw [if_pos hpos]
    apply directed_chord_angle planeOrientation hx hnorm hα
    rw [hCentral, oangle_eq_angle_of_sign_eq_one hpos]
    exact hdouble

/-- The selected tangent ray is perpendicular to the endpoint radius. -/
theorem tangentDirection_perp {r : ℝ} (a : InscribedArc r) :
    ⟪a.start - a.center, a.tangentDirection⟫ = 0 := by
  have h : ⟪a.start - a.center, planeOrientation.rightAngleRotation (a.start - a.center)⟫ = 0 :=
    (real_inner_comm _ _).trans (planeOrientation.inner_rightAngleRotation_self _)
  unfold tangentDirection
  split
  · exact h
  · rw [inner_neg_right, h, neg_zero]

end InscribedArc

/-- Classify the ordinary angles in segments and the chord-to-arc angles of segments. -/
theorem prop31 {r : ℝ} (a : InscribedArc r) (hr : 0 < r) :
    let capSweep := 2 * π - a.sweep
    let inAngle := a.inscribedAngle
    let ofAngle := InnerProductGeometry.angle (-a.tangentDirection) (a.finish - a.start)
    (inAngle = π / 2 ↔ capSweep = π) ∧
    (inAngle < π / 2 ↔ π < capSweep) ∧
    (π / 2 < inAngle ↔ capSweep < π) ∧
    (π / 2 < ofAngle ↔ π < capSweep) ∧
    (ofAngle < π / 2 ↔ capSweep < π) := by
  dsimp only
  rw [InnerProductGeometry.angle_neg_left, a.tangentDirection_angle hr, a.sweep_eq_double]
  exact ⟨⟨by intro h; linarith, by intro h; linarith⟩,
    ⟨by intro h; linarith, by intro h; linarith⟩,
    ⟨by intro h; linarith, by intro h; linarith⟩,
    ⟨by intro h; linarith, by intro h; linarith⟩,
    ⟨by intro h; linarith, by intro h; linarith⟩⟩

end

end Euclid.BookIII
