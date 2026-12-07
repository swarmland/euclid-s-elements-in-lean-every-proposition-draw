import Euclid.BookIII.Prop26

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Metric
open scoped Affine Real

noncomputable section

/-- Equal arcs in equal circles have equal central sweeps and equal inscribed angles. -/
theorem prop27 {r : ℝ} (a b : InscribedArc r) (hr : 0 < r)
    (h : a.length = b.length) :
    a.sweep = b.sweep ∧ a.inscribedAngle = b.inscribedAngle := by
  have hs := mul_left_cancel₀ hr.ne' h
  refine ⟨hs, ?_⟩
  rw [a.sweep_eq_double, b.sweep_eq_double] at hs
  linarith

end

end Euclid.BookIII
