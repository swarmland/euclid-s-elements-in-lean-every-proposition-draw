import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Circumcenter

namespace Euclid.BookIV

open Euclid.BookI Affine EuclideanGeometry
open scoped EuclideanGeometry

/-- Inscribe a triangle in a prescribed circle, preserving the given triangle's angles. -/
theorem prop02 (s : Triangle ℝ Plane) (o : Plane) {r : ℝ} (hr : 0 < r) :
    ∃ t : Triangle ℝ Plane, (∀ i, dist (t.points i) o = r) ∧
      ∀ i j k, ∠ (t.points i) (t.points j) (t.points k) =
        ∠ (s.points i) (s.points j) (s.points k) := by
  let ratio := r / s.circumradius
  have hratio : 0 < ratio := div_pos hr s.circumradius_pos
  let scale := AffineEquiv.homothetyUnitsMulHom s.circumcenter (Units.mk0 ratio hratio.ne')
  let shift : AffineEquiv ℝ Plane Plane := AffineEquiv.constVAdd ℝ Plane (o -ᵥ s.circumcenter)
  let f := scale.trans shift
  have hf (p : Plane) : f p = (o -ᵥ s.circumcenter) +ᵥ AffineMap.homothety s.circumcenter ratio p := rfl
  refine ⟨s.map f.toAffineMap f.injective, ?_, ?_⟩
  · intro i
    change dist (f (s.points i)) o = r
    rw [hf]
    conv_lhs => arg 2; rw [← vsub_vadd o s.circumcenter]
    rw [dist_vadd_cancel_left, dist_homothety_center, dist_comm s.circumcenter (s.points i), s.dist_circumcenter_eq_circumradius,
      Real.norm_eq_abs, abs_of_pos hratio]
    exact div_mul_cancel₀ r s.circumradius_pos.ne'
  · intro i j k
    change ∠ (f (s.points i)) (f (s.points j)) (f (s.points k)) = _
    simp only [hf, angle_const_vadd, angle_homothety _ _ _ _ hratio.ne']

end Euclid.BookIV
