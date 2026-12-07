import Euclid.BookIII.Prop23
import Mathlib.Geometry.Euclidean.Projection

namespace Euclid.BookIII

open Euclid.BookI EuclideanGeometry AffineSubspace Metric
open scoped Affine Real RealInnerProductSpace

noncomputable section

local instance prop24PlaneDimension : Fact (Module.finrank ℝ Plane = 2) := ⟨by simp [Plane]⟩

private theorem sides_across_chord {a b p q : Plane} (hab : a ≠ b)
    (hp : p ∉ line[ℝ,a,b]) (hq : q ∉ line[ℝ,a,b]) :
    (line[ℝ,a,b]).SSameSide p q ∨ (line[ℝ,a,b]).SOppSide p q := by
  have ha := left_mem_affineSpan_pair ℝ a b
  have hb := right_mem_affineSpan_pair ℝ a b
  have hi := affineIndependent_of_ne_of_mem_of_notMem_of_mem hab ha hp hb
  have htop := hi.affineSpan_eq_top_iff_card_eq_finrank_add_one.mpr (by simp [Plane])
  have hi' : Set.range ![a,p,b] ⊆ insert p ((line[ℝ,a,b] : AffineSubspace ℝ Plane) : Set Plane) := by
    rintro _ ⟨i,rfl⟩
    fin_cases i
    · exact Set.mem_insert_of_mem _ ha
    · exact Set.mem_insert _ _
    · exact Set.mem_insert_of_mem _ hb
  have hm : q ∈ affineSpan ℝ (insert p ((line[ℝ,a,b] : AffineSubspace ℝ Plane) : Set Plane)) :=
    affineSpan_mono ℝ hi' (htop ▸ mem_top ℝ Plane q)
  obtain ⟨t, x, hx, rfl⟩ := (mem_affineSpan_insert_iff ha p q).mp hm
  rcases lt_trichotomy t 0 with ht | rfl | ht
  · exact Or.inr (sOppSide_smul_vsub_vadd_right hp ha hx ht)
  · exact False.elim (hq (by simpa using hx))
  · exact Or.inl (sSameSide_smul_vsub_vadd_right hp ha hx ht)

private theorem chord_line_map (f : Plane ≃ᵃⁱ[ℝ] Plane) (a b : Plane) :
    (line[ℝ,a,b]).map f.toAffineEquiv.toAffineMap = line[ℝ,f a,f b] := by
  rw [AffineSubspace.map_span]
  change affineSpan ℝ (f '' ({a,b} : Set Plane)) = affineSpan ℝ {f a,f b}
  rw [Set.image_insert_eq, Set.image_singleton]

private theorem map_segment (f : Plane ≃ᵃⁱ[ℝ] Plane) (o a b p : Plane) (r : ℝ) :
    f '' circleSegment o a b p r = circleSegment (f o) (f a) (f b) (f p) r := by
  ext y
  obtain ⟨x, rfl⟩ := f.surjective y
  rw [f.injective.mem_set_image]
  change (x ∈ closedBall o r ∧ (line[ℝ,a,b]).WSameSide p x) ↔
    (f x ∈ closedBall (f o) r ∧ (line[ℝ,f a,f b]).WSameSide (f p) (f x))
  rw [mem_closedBall, mem_closedBall, f.dist_map, ← chord_line_map f a b]
  exact and_congr_right fun _ => (f.toAffineEquiv.wSameSide_map_iff).symm

/-- An affine isometry aligns both the equal chords and the similar closed circle segments. -/
theorem prop24 {o₁ o₂ a b c d p q : Plane} {r₁ r₂ : ℝ}
    (ha : dist a o₁ = r₁) (hp : dist p o₁ = r₁) (hb : dist b o₁ = r₁)
    (hc : dist c o₂ = r₂) (hq : dist q o₂ = r₂) (hd : dist d o₂ = r₂)
    (hcd : c ≠ d) (hchord : dist a b = dist c d)
    (hpSide : p ∉ line[ℝ,a,b]) (hqSide : q ∉ line[ℝ,c,d])
    (hangle : ∠ a p b = ∠ c q d) :
    ∃ f : Plane ≃ᵃⁱ[ℝ] Plane, ({f a, f b} : Set Plane) = {c,d} ∧
      f '' circleSegment o₁ a b p r₁ = circleSegment o₂ c d q r₂ := by
  let e := planeOrientation.rotation (planeOrientation.oangle (b-a) (d-c))
  have he : e (b-a) = d-c :=
    (planeOrientation.rotation_oangle_eq_iff_norm_eq (b-a) (d-c)).2 (by
      simpa only [← dist_eq_norm, dist_comm b a, dist_comm d c] using hchord)
  let f : Plane ≃ᵃⁱ[ℝ] Plane :=
    ((AffineIsometryEquiv.vaddConst ℝ a).symm.trans e.toAffineIsometryEquiv).trans
      (AffineIsometryEquiv.vaddConst ℝ c)
  have hf (x : Plane) : f x = e (x-a) + c := rfl
  have hfa : f a = c := by rw [hf, sub_self, map_zero, zero_add]
  have hfb : f b = d := by rw [hf, he, sub_add_cancel]
  have hfp : f p ∉ line[ℝ,c,d] := by
    rw [← hfa, ← hfb, ← chord_line_map f a b]
    exact fun h => hpSide ((mem_map_iff_mem_of_injective f.injective).1 h)
  have finish (g : Plane ≃ᵃⁱ[ℝ] Plane) (x y : Plane)
      (hga : g a = x) (hgb : g b = y) (hxy : x ≠ y)
      (hx : dist x o₂ = r₂) (hy : dist y o₂ = r₂)
      (hsa : (line[ℝ,x,y]).SSameSide (g p) q)
      (hqa : ∠ a p b = ∠ x q y) :
      g '' circleSegment o₁ a b p r₁ = circleSegment o₂ x y q r₂ := by
    have ha₁ : dist x (g o₁) = r₁ := by rw [← hga, g.dist_map, ha]
    have hb₁ : dist y (g o₁) = r₁ := by rw [← hgb, g.dist_map, hb]
    have hp₁ : dist (g p) (g o₁) = r₁ := (g.dist_map p o₁).trans hp
    have hangle' : ∠ x (g p) y = ∠ x q y := by
      calc
        ∠ x (g p) y = ∠ (g a) (g p) (g b) := by rw [hga, hgb]
        _ = ∠ a p b := g.toAffineIsometry.angle_map _ _ _
        _ = ∠ x q y := hqa
    rw [map_segment, hga, hgb]
    exact (prop23 ha₁ hp₁ hb₁ hx hq hy hxy hsa hangle').2.2
  rcases sides_across_chord hcd hfp hqSide with h | h
  · exact ⟨f, by rw [hfa,hfb], finish f c d hfa hfb hcd hc hd h hangle⟩
  · let m := midpoint ℝ c d
    let reflect := AffineIsometryEquiv.pointReflection ℝ m
    let g := f.trans reflect
    have hm : m ∈ line[ℝ,c,d] := AffineMap.lineMap_mem_affineSpan_pair _ _ _
    have hrp : (line[ℝ,c,d]).SOppSide (f p) (g p) := sOppSide_pointReflection hm hfp
    have hgSide : (line[ℝ,c,d]).SSameSide (g p) q := hrp.symm.trans h
    have hga : g a = d := by
      change reflect (f a) = d
      rw [hfa]
      exact AffineIsometryEquiv.pointReflection_midpoint_left c d
    have hgb : g b = c := by
      change reflect (f b) = c
      rw [hfb]
      exact AffineIsometryEquiv.pointReflection_midpoint_right c d
    have hline : line[ℝ,c,d] = line[ℝ,d,c] := by rw [Set.pair_comm]
    have hset : ({g a,g b} : Set Plane) = {c,d} := by rw [hga,hgb,Set.pair_comm]
    refine ⟨g, hset, ?_⟩
    have hh := finish g d c hga hgb hcd.symm hd hc (hline ▸ hgSide)
      (hangle.trans (angle_comm _ _ _))
    rw [hh, circleSegment, circleSegment, hline]

end

end Euclid.BookIII
