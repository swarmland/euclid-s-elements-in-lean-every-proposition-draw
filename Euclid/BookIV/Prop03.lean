import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Incenter

namespace Euclid.BookIV

open Euclid.BookI Affine AffineSubspace EuclideanGeometry
open scoped EuclideanGeometry

/-- Circumscribe a triangle about a prescribed circle with the angles of the given triangle.
Each supporting line has a unique contact, in the interior of its side. -/
theorem prop03 (s : Triangle ℝ Plane) (o : Plane) {r : ℝ} (hr : 0 < r) :
    ∃ t : Triangle ℝ Plane, o ∈ t.interior ∧
      (∀ i j k, ∠ (t.points i) (t.points j) (t.points k) =
        ∠ (s.points i) (s.points j) (s.points k)) ∧
      ∀ i, ∃ p ∈ (t.faceOpposite i).interior, dist p o = r ∧
        ∀ q ∈ affineSpan ℝ (Set.range (t.faceOpposite i).points), dist q o = r → q = p := by
  let ratio := r / s.inradius
  have hratio : 0 < ratio := div_pos hr s.inradius_pos
  let scale := AffineEquiv.homothetyUnitsMulHom s.incenter (Units.mk0 ratio hratio.ne')
  let shift : AffineEquiv ℝ Plane Plane := AffineEquiv.constVAdd ℝ Plane (o -ᵥ s.incenter)
  let f := scale.trans shift
  have hf (p : Plane) : f p = (o -ᵥ s.incenter) +ᵥ AffineMap.homothety s.incenter ratio p := rfl
  have hfcenter : f s.incenter = o := by simp [hf]
  have hf_dist (p : Plane) : dist (f p) o = ratio * dist p s.incenter := by
    rw [hf]
    conv_lhs => arg 2; rw [← vsub_vadd o s.incenter]
    rw [dist_vadd_cancel_left, dist_homothety_center, Real.norm_eq_abs, abs_of_pos hratio, dist_comm s.incenter p]
  have hf_interior {n : ℕ} (u : Simplex ℝ Plane n) {p : Plane} (hp : p ∈ u.interior) :
      f p ∈ (u.map f.toAffineMap f.injective).interior := by
    obtain ⟨w, hsum, hw, rfl⟩ := hp
    refine ⟨w, hsum, hw, ?_⟩
    exact (Finset.univ.map_affineCombination u.points w hsum f.toAffineMap).symm
  let t := s.map f.toAffineMap f.injective
  refine ⟨t, hfcenter ▸ hf_interior s s.incenter_mem_interior, ?_, ?_⟩
  · intro i j k
    change ∠ (f (s.points i)) (f (s.points j)) (f (s.points k)) = _
    simp only [hf, angle_const_vadd, angle_homothety _ _ _ _ hratio.ne']
  · intro i
    let p := s.touchpoint ∅ i
    have hp : p ∈ s.insphere := s.touchpoint_mem_insphere i
    have hpd : dist p s.incenter = s.inradius := by simpa [mem_sphere] using hp
    refine ⟨f p, ?_, by rw [hf_dist, hpd]; exact div_mul_cancel₀ r s.inradius_pos.ne', ?_⟩
    · exact hf_interior (s.faceOpposite i) (s.touchpoint_empty_mem_interior_faceOpposite i)
    · intro q hq hqd
      have hspan : affineSpan ℝ (Set.range (t.faceOpposite i).points) =
          (affineSpan ℝ (Set.range (s.faceOpposite i).points)).map f.toAffineMap := by
        rw [map_span, ← Set.range_comp]
        rfl
      rw [hspan] at hq
      obtain ⟨q₀, hq₀, rfl⟩ := mem_map.mp hq
      have hqr : q₀ ∈ s.insphere := by
        have hh : ratio * dist q₀ s.incenter = ratio * s.inradius := by
          change dist (f q₀) o = r at hqd
          rw [hf_dist] at hqd
          rw [hqd, div_mul_cancel₀ r s.inradius_pos.ne']
        simpa [mem_sphere] using mul_left_cancel₀ hratio.ne' hh
      exact congrArg f ((s.isTangentAt_insphere_touchpoint i).eq_of_mem_of_mem hqr hq₀)

end Euclid.BookIV
