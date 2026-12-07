import Euclid.BookI.Prop04
import Mathlib.Geometry.Euclidean.Triangle

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry Real
open scoped Affine Real RealInnerProductSpace

noncomputable section

/-- The center and endpoints of a chord in a circle of radius r. -/
structure CircleChord (r : ℝ) where
  center : Plane
  start : Plane
  finish : Plane
  start_radius : dist start center = r
  finish_radius : dist finish center = r

namespace CircleChord

def angle {r : ℝ} (a : CircleChord r) : ℝ := ∠ a.start a.center a.finish

def length {r : ℝ} (a : CircleChord r) : ℝ := dist a.start a.finish

def minorLength {r : ℝ} (a : CircleChord r) : ℝ := r * a.angle

def majorLength {r : ℝ} (a : CircleChord r) : ℝ := r * (2 * π - a.angle)

/-- The chord length satisfies the cosine rule at the center. -/
theorem law_cos {r : ℝ} (a : CircleChord r) :
    a.length ^ 2 = 2 * r ^ 2 * (1 - cos a.angle) := by
  have h := EuclideanGeometry.law_cos a.start a.center a.finish
  rw [a.start_radius, a.finish_radius] at h
  change dist a.start a.finish ^ 2 = _
  unfold angle
  linear_combination h

end CircleChord

/-- Equal chords in equal circles cut off equal minor arcs and equal major arcs. -/
theorem prop28 {r : ℝ} (a b : CircleChord r) (hr : 0 < r)
    (h : a.length = b.length) :
    a.minorLength = b.minorLength ∧ a.majorLength = b.majorLength := by
  have h₁ := a.law_cos
  have h₂ := b.law_cos
  have hcos : cos a.angle = cos b.angle := by
    have hs : (2 * r ^ 2) * (1 - cos a.angle) = (2 * r ^ 2) * (1 - cos b.angle) :=
      h₁.symm.trans (h ▸ h₂)
    have hc := mul_left_cancel₀ (by positivity : 2 * r ^ 2 ≠ 0) hs
    linarith
  have hangle : a.angle = b.angle := strictAntiOn_cos.injOn
    ⟨angle_nonneg _ _ _, angle_le_pi _ _ _⟩
    ⟨angle_nonneg _ _ _, angle_le_pi _ _ _⟩ hcos
  exact ⟨by rw [CircleChord.minorLength, CircleChord.minorLength, hangle],
    by rw [CircleChord.majorLength, CircleChord.majorLength, hangle]⟩

end

end Euclid.BookIII
