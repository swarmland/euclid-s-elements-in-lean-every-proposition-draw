import Euclid.BookII.Prop01
import Euclid.BookI.Prop46

namespace Euclid.BookII
open Euclid.BookI
open scoped RealInnerProductSpace NNReal

/-- The unsigned plane area of any rectangle agrees with the length product. -/
theorem rectangle_area_of_perpendicular (u v : Plane) (hp : ⟪u,v⟫ = 0) :
    parallelogramArea u v = (rectArea ‖u‖₊ ‖v‖₊ : ℝ) := by
  have h := planeOrientation.inner_sq_add_areaForm_sq u v
  rw [hp,zero_pow (by decide : 2 ≠ 0),zero_add] at h
  change |planeOrientation.areaForm u v| = ‖u‖ * ‖v‖
  apply (sq_eq_sq₀ (abs_nonneg _) (mul_nonneg (norm_nonneg _) (norm_nonneg _))).mp
  rw [sq_abs,mul_pow,h]

/-- Every pair of side lengths in Book II is realized by edges in Book I's plane. -/
theorem realize_rectangle (w h : ℝ≥0) :
    ∃ u v : Plane, ‖u‖₊ = w ∧ ‖v‖₊ = h ∧ ⟪u,v⟫ = 0 ∧
      parallelogramArea u v = (rectArea w h : ℝ) := by
  let u : Plane := EuclideanSpace.single 0 (w : ℝ)
  let v : Plane := EuclideanSpace.single 1 (h : ℝ)
  have hw : ‖u‖₊ = w := by
    apply NNReal.eq
    simp [u]
  have hh : ‖v‖₊ = h := by
    apply NNReal.eq
    simp [v]
  have hp : ⟪u,v⟫ = 0 := by simp [u,v,EuclideanSpace.inner_single_left]
  exact ⟨u,v,hw,hh,hp,by rw [rectangle_area_of_perpendicular u v hp,hw,hh]⟩
end Euclid.BookII
