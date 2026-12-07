import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Angle.Unoriented.Projection

namespace Euclid.BookI

open EuclideanGeometry
open scoped Real

/-- I.12: from an external point drop a nonzero perpendicular to the entire line. -/
theorem prop12 (a b c : Plane) (_hab : a ≠ b) (hc : c ∉ line[ℝ,a,b]) :
    ∃ h ∈ line[ℝ,a,b], h ≠ c ∧ ∀ p ∈ line[ℝ,a,b], p ≠ h → ∠ c h p = π/2 := by
  let s := line[ℝ,a,b]
  letI : Nonempty s := ⟨a, left_mem_affineSpan_pair ℝ a b⟩
  let h : Plane := orthogonalProjection s c
  have hm : h ∈ s := orthogonalProjection_mem c
  refine ⟨h, hm, ?_, ?_⟩
  · exact fun he => hc (he ▸ hm)
  · intro p hp _
    exact angle_self_orthogonalProjection c hp

end Euclid.BookI
