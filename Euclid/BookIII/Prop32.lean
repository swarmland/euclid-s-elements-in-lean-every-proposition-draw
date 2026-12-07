import Euclid.BookIII.Prop31
import Euclid.BookIII.Prop16

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

/-- A tangent and chord form the angles standing in the alternate segments. -/
theorem prop32 {r : ℝ} (a : InscribedArc r) (hr : 0 < r) :
    let tangent := a.tangentDirection
    (∀ t : ℝ, dist (a.start + t • tangent) a.center = r ↔ t = 0) ∧
    InnerProductGeometry.angle tangent (a.finish - a.start) = a.inscribedAngle ∧
    InnerProductGeometry.angle (-tangent) (a.finish - a.start) = π - a.inscribedAngle := by
  dsimp only
  have hx : a.start - a.center ≠ 0 := norm_pos_iff.mp (by
    simpa only [← dist_eq_norm, a.start_radius] using hr)
  have hj : planeOrientation.rightAngleRotation (a.start - a.center) ≠ 0 := by
    intro h
    apply hx
    exact planeOrientation.rightAngleRotation.injective (h.trans (map_zero _).symm)
  have ht : a.tangentDirection ≠ 0 := by
    unfold InscribedArc.tangentDirection
    split
    · exact hj
    · exact neg_ne_zero.mpr hj
  refine ⟨fun t => ⟨?_, ?_⟩, a.tangentDirection_angle hr, ?_⟩
  · intro h
    by_contra hne
    exact (tangent_ray_distance a.start_radius ht hne a.tangentDirection_perp).ne h.symm
  · rintro rfl
    simpa using a.start_radius
  · rw [InnerProductGeometry.angle_neg_left, a.tangentDirection_angle hr]

end

end Euclid.BookIII
