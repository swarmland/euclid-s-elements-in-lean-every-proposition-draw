import Euclid.BookI.Prop45
import Euclid.BookI.Prop46

namespace Euclid.BookII
open Euclid.BookI EuclideanGeometry
open scoped Real

/-- II.14: construct a nondegenerate square of the same area as the figure. -/
theorem prop14 (vertices : List Plane) (hp : 0 < polygonArea vertices) :
    ∃ a b c d : Plane, a ≠ b ∧
      dist b c = dist a b ∧ dist c d = dist a b ∧ dist d a = dist a b ∧
      ∠ d a b = π/2 ∧ ∠ a b c = π/2 ∧ ∠ b c d = π/2 ∧ ∠ c d a = π/2 ∧
      parallelogramArea (b-a) (d-a) = polygonArea vertices := by
  let b : Plane := EuclideanSpace.single 0 (Real.sqrt (polygonArea vertices))
  have hd : dist (0 : Plane) b = Real.sqrt (polygonArea vertices) := by
    simp [b, EuclideanSpace.norm_single, Real.norm_eq_abs, Real.sqrt_nonneg]
  have hn : (0 : Plane) ≠ b := dist_pos.mp (hd.trans_gt (Real.sqrt_pos.mpr hp))
  obtain ⟨c,d,h₁,h₂,h₃,h₄,h₅,h₆,h₇,ha⟩ := prop46 0 b hn
  exact ⟨0,b,c,d,hn,h₁,h₂,h₃,h₄,h₅,h₆,h₇,ha.trans (hd ▸ Real.sq_sqrt hp.le)⟩
end Euclid.BookII
