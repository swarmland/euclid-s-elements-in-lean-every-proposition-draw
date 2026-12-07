import Euclid.BookI.Prop04
import Mathlib.Analysis.Normed.Affine.Isometry

namespace Euclid.BookIII

open Euclid.BookI Metric AffineIsometryEquiv

/-- III.6: two positive-radius circles with a unique common point have different centers. -/
theorem prop06 (o p : Plane) (r s : ℝ) (hr : 0 < r ∧ 0 < s)
    (ht : ∃! q : Plane, q ∈ sphere o r ∧ q ∈ sphere p s) : o ≠ p := by
  rintro rfl
  obtain ⟨q, ⟨hq₁,hq₂⟩, hunique⟩ := ht
  let q' := pointReflection ℝ o q
  have hd : dist q' o = dist q o := dist_pointReflection_fixed (𝕜 := ℝ) o q
  have he : q' = q := hunique q' ⟨mem_sphere.mpr (hd.trans (mem_sphere.mp hq₁)),
    mem_sphere.mpr (hd.trans (mem_sphere.mp hq₂))⟩
  have hq : q = o := pointReflection_fixed_iff.mp he
  have positiveRadius := hr.1
  rw [← mem_sphere.mp hq₁, hq, dist_self] at positiveRadius
  exact lt_irrefl 0 positiveRadius

end Euclid.BookIII
