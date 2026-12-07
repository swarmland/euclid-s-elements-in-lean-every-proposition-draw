import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Incenter

namespace Euclid.BookIV

open Euclid.BookI Affine AffineSubspace EuclideanGeometry

/-- Inscribe a circle in a given nondegenerate triangle, with a unique tangency
point in the interior of each side. -/
theorem prop04 (s : Triangle ℝ Plane) :
    ∃ o : Plane, ∃ r > (0 : ℝ), o ∈ s.interior ∧
      ∀ i, ∃ p ∈ (s.faceOpposite i).interior, dist p o = r ∧
        ∀ q ∈ affineSpan ℝ (Set.range (s.faceOpposite i).points), dist q o = r → q = p := by
  refine ⟨s.incenter, s.inradius, s.inradius_pos, s.incenter_mem_interior, ?_⟩
  intro i
  have hp := s.touchpoint_mem_insphere i
  refine ⟨s.touchpoint ∅ i, s.touchpoint_empty_mem_interior_faceOpposite i, ?_, ?_⟩
  · simpa [mem_sphere] using hp
  · intro q hq hqd
    exact (s.isTangentAt_insphere_touchpoint i).eq_of_mem_of_mem
      (by simpa [mem_sphere] using hqd) hq

end Euclid.BookIV
