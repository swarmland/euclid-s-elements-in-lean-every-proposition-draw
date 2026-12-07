import Euclid.BookIII.Prop20

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Metric
open scoped Affine Real

noncomputable section

/-- The boundary data for the arc between the endpoints that avoids the vertex. -/
structure InscribedArc (r : ℝ) where
  center : Plane
  start : Plane
  vertex : Plane
  finish : Plane
  start_radius : dist start center = r
  vertex_radius : dist vertex center = r
  finish_radius : dist finish center = r
  start_ne_vertex : start ≠ vertex
  vertex_ne_finish : vertex ≠ finish
  start_ne_finish : start ≠ finish

namespace InscribedArc

local instance arcPlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩
local instance arcPlaneOrientation : Module.Oriented ℝ Plane (Fin 2) := ⟨planeOrientation⟩

/-- The ordinary angle standing on an arc. -/
def inscribedAngle {r : ℝ} (a : InscribedArc r) : ℝ := ∠ a.start a.vertex a.finish

/-- The positive central sweep along the corresponding arc. -/
def sweep {r : ℝ} (a : InscribedArc r) : ℝ :=
  let turn := ∡ a.start a.center a.finish
  positiveSweep (if (∡ a.start a.vertex a.finish).sign = 1 then turn else -turn)

/-- Arc length is the circle radius times the central sweep in radians. -/
def length {r : ℝ} (a : InscribedArc r) : ℝ := r * a.sweep

/-- The intercepted sweep is twice the ordinary inscribed angle. -/
theorem sweep_eq_double {r : ℝ} (a : InscribedArc r) :
    a.sweep = 2 * a.inscribedAngle :=
  (prop20 a.start_radius a.vertex_radius a.finish_radius
    a.start_ne_vertex a.vertex_ne_finish a.start_ne_finish).2

end InscribedArc

/-- Equal central or inscribed angles cut equal arc lengths in equal circles. -/
theorem prop26 {r : ℝ} (a b : InscribedArc r)
    (h : a.sweep = b.sweep ∨ a.inscribedAngle = b.inscribedAngle) :
    a.length = b.length := by
  rcases h with h | h
  · rw [InscribedArc.length, InscribedArc.length, h]
  · rw [InscribedArc.length, InscribedArc.length, a.sweep_eq_double, b.sweep_eq_double, h]

end

end Euclid.BookIII
