import Euclid.BookIII.Prop16

namespace Euclid.BookIII

open Euclid.BookI Metric Real
open scoped RealInnerProductSpace

/-- The radius to the unique boundary point of a tangent is perpendicular to its line. -/
theorem prop18 {o p v : Plane} {r : ℝ} (hp : dist p o = r) (hv : v ≠ 0)
    (hunique : ∀ t : ℝ, dist (p + t • v) o = r → t = 0) :
    ⟪p - o, v⟫ = 0 := by
  have hr : 0 ≤ r := hp ▸ dist_nonneg
  have hn : ‖v‖ ^ 2 ≠ 0 := pow_ne_zero _ (norm_pos_iff.mpr hv).ne'
  let t := -(2 * ⟪p - o, v⟫) / ‖v‖ ^ 2
  have hboundary : dist (p + t • v) o = r := by
    apply (sq_eq_sq₀ dist_nonneg hr).mp
    rw [ray_distance_sq, hp]
    have he : t * ‖v‖ ^ 2 = -(2 * ⟪p - o, v⟫) := div_mul_cancel₀ _ hn
    linear_combination t * he
  have ht := hunique t hboundary
  change -(2 * ⟪p - o, v⟫) / ‖v‖ ^ 2 = 0 at ht
  have hh := (div_eq_zero_iff.mp ht).resolve_right hn
  linarith

end Euclid.BookIII
