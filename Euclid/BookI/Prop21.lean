import Euclid.BookI.Prop16
import Euclid.BookI.Prop20
import Mathlib.Geometry.Euclidean.Angle.Unoriented.TriangleInequality

namespace Euclid.BookI

open EuclideanGeometry

/-- I.21: an interior meeting point shortens the two legs and increases their
included angle. The open segments BE, for E in open AC, fill the open triangle. -/
theorem prop21 (a b c d : Plane) (h : ¬Collinear ℝ ({a,b,c} : Set Plane))
    (inside : ∃ e : Plane, Sbtw ℝ a e c ∧ Sbtw ℝ b d e) :
    dist b d + dist d c < dist b a + dist a c ∧ ∠ b a c < ∠ b d c := by
  obtain ⟨e, he, hd⟩ := inside
  have heLine := he.wbtw.collinear
  have hdLine := hd.wbtw.collinear
  have hbae : ¬Collinear ℝ ({b,a,e} : Set Plane) := by
    intro hc
    have hh := (heLine.collinear_insert_iff_of_ne (p₁:=b) (by simp : a ∈ ({a,e,c} : Set Plane))
      (by simp : e ∈ ({a,e,c} : Set Plane)) he.left_ne).2 hc
    exact h (hh.subset (by intro p; simp; tauto))
  have hceb : ¬Collinear ℝ ({c,e,b} : Set Plane) := by
    intro hc
    have hbc : Collinear ℝ ({b,e,c} : Set Plane) := by
      rwa [show ({b,e,c} : Set Plane) = {c,e,b} by ext p; simp; tauto]
    have hh := (heLine.collinear_insert_iff_of_ne (p₁:=b) (by simp : e ∈ ({a,e,c} : Set Plane))
      (by simp : c ∈ ({a,e,c} : Set Plane)) he.ne_right).2 hbc
    exact h (hh.subset (by intro p; simp; tauto))
  have hced : ¬Collinear ℝ ({c,e,d} : Set Plane) := by
    intro hc
    have hh := (hdLine.collinear_insert_iff_of_ne (p₁:=c) (by simp : e ∈ ({b,d,e} : Set Plane))
      (by simp : d ∈ ({b,d,e} : Set Plane)) hd.ne_right.symm).2 hc
    exact hceb (hh.subset (by intro p; simp; tauto))
  constructor
  · have hshort := (prop20 b a e hbae).1
    have htri := dist_triangle d e c
    have hac : dist a e + dist e c = dist a c := dist_add_dist_eq_iff.mpr he.wbtw
    have hbe : dist b d + dist d e = dist b e := dist_add_dist_eq_iff.mpr hd.wbtw
    linarith
  · have same (p x y z : Plane) (hz : ∠ x p y = 0) : ∠ x p z = ∠ y p z := by
      have h1 := angle_le_angle_add_angle p x y z
      have h2 := angle_le_angle_add_angle p y x z
      rw [angle_comm y p x] at h2
      linarith
    have h1 := (prop16 b a e c hbae he).1
    have h2 := (prop16 c e d b hced hd.symm).1
    have ha := same a e c b he.angle₂₁₃_eq_zero
    have hx := same e d b c hd.angle₂₃₁_eq_zero
    rw [angle_comm e a b, angle_comm c a b] at ha
    rw [angle_comm c e d, angle_comm c d b] at h2
    linarith

end Euclid.BookI
