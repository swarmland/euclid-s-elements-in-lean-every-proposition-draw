import Euclid.BookIII.Prop20
import Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance prop30PlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩

/-- Rotate the start radius through half of a chosen positive sweep to bisect its arc. -/
theorem prop30 {o a b : Plane} {r sweep : ℝ}
    (hr : 0 < r) (ha : dist a o = r) (hb : dist b o = r)
    (hpos : 0 < sweep) (hlt : sweep < 2 * π)
    (hArc : planeOrientation.oangle (a - o) (b - o) = (sweep : Real.Angle)) :
    ∃ m : Plane, dist m o = r ∧
      positiveSweep (planeOrientation.oangle (a - o) (m - o)) = sweep / 2 ∧
      positiveSweep (planeOrientation.oangle (m - o) (b - o)) = sweep / 2 := by
  let θ := sweep / 2
  let v := planeOrientation.rotation (θ : Real.Angle) (a - o)
  let m := o + v
  have hm : m - o = v := add_sub_cancel_left o v
  have hva : ‖a - o‖ = r := by simpa only [dist_eq_norm] using ha
  have hvb : ‖b - o‖ = r := by simpa only [dist_eq_norm] using hb
  have hna : a - o ≠ 0 := norm_pos_iff.mp (hva ▸ hr)
  have hnb : b - o ≠ 0 := norm_pos_iff.mp (hvb ▸ hr)
  have hms : dist m o = r := by
    rw [dist_eq_norm, hm, show v = planeOrientation.rotation (θ : Real.Angle) (a - o) from rfl,
      LinearIsometryEquiv.norm_map, hva]
  have hFirst : planeOrientation.oangle (a - o) (m - o) = (θ : Real.Angle) := by
    rw [hm]
    exact planeOrientation.oangle_rotation_self_right hna θ
  have hSecond : planeOrientation.oangle (m - o) (b - o) = (θ : Real.Angle) := by
    rw [hm, show v = planeOrientation.rotation (θ : Real.Angle) (a - o) from rfl,
      planeOrientation.oangle_rotation_left hna hnb, hArc, ← Real.Angle.coe_sub]
    congr 1
    dsimp [θ]
    ring
  have hθ : 0 < θ ∧ θ < π := ⟨by dsimp [θ]; linarith, by dsimp [θ]; linarith⟩
  have h : positiveSweep (θ : Real.Angle) = θ := by
    rw [positiveSweep, Real.Angle.toReal_coe_eq_self_iff.mpr ⟨by linarith [pi_pos], hθ.2.le⟩,
      if_neg hθ.1.not_gt]
  exact ⟨m, hms, hFirst ▸ h, hSecond ▸ h⟩

end

end Euclid.BookIII
