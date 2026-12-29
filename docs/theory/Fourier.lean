import Mask
import Mathlib.RingTheory.Polynomial.Cyclotomic.Roots

noncomputable section
open Polynomial Finset
namespace Mask
open scoped Classical
variable {p d w r : ℕ} {f : Vec} {z : ℂ}

def poly (n : ℕ) (f : Vec) : ℚ[X] :=
  ∑ i ∈ range n, C (f i : ℚ) * X^i

def amp (n : ℕ) (f : Vec) (z : ℂ) : ℂ :=
  ∑ i ∈ range n, (f i : ℂ) * z^i

def modes (n : ℕ) (f : Vec) : ℕ :=
  ((nthRootsFinset n (1 : ℂ)).filter (fun z => amp n f z ≠ 0)).card

lemma poly_coeff (n i : ℕ) (hi : i<n) :
    (poly n f).coeff i = (f i : ℚ) := by
  simp [poly, finset_sum_coeff, hi]

lemma eval_poly (n : ℕ) : aeval z (poly n f) = amp n f z := by
  simp [poly, amp]

lemma top_flat (hp : p.Prime) (hz : IsPrimitiveRoot z (p^(d+1)))
    (he : amp (p^(d+1)) f z = 0) : flat p d f := by
  haveI : Fact p.Prime := ⟨hp⟩
  have hn : 0 < p^(d+1) := pow_pos hp.pos _
  haveI : NeZero ((p^(d+1) : ℕ) : ℚ) := ⟨by exact_mod_cast hn.ne'⟩
  have hd : cyclotomic (p^(d+1)) ℚ ∣ poly (p^(d+1)) f := by
    rw [hz.minpoly_eq_cyclotomic_of_irreducible (cyclotomic.irreducible_rat hn)]
    apply minpoly.dvd
    rwa [eval_poly]
  obtain ⟨g,hg⟩ := hd
  have hdeg : g.natDegree < p^d := by
    by_cases h : g=0
    · rw [h,natDegree_zero]; exact pow_pos hp.pos _
    have hh : (poly (p^(d+1)) f).natDegree < p^(d+1) := by
      suffices (poly (p^(d+1)) f).natDegree ≤ p^(d+1)-1 by omega
      apply natDegree_le_iff_coeff_eq_zero.mpr
      intro i hi
      simp [poly, finset_sum_coeff, show ¬ i<p^(d+1) by omega]
    rw [hg,natDegree_mul (cyclotomic_ne_zero _ _) h,natDegree_cyclotomic,
      Nat.totient_prime_pow_succ hp, Nat.mul_sub, mul_one,pow_succ] at hh
    omega
  have E : (X^p^d-1)*poly (p^(d+1)) f = (X^p^(d+1)-1)*g := by
    rw [hg,←mul_assoc,mul_comm (X^p^d-1),cyclotomic_prime_pow_mul_X_pow_sub_one]
  intro i hi j hj
  induction j with
  | zero => simp
  | succ j ih =>
    let k := i+p^d*(j+1)
    have hk : k<p^(d+1) := by
      have h := Nat.mul_le_mul_left (p^d) hj
      rw [pow_succ]
      unfold k
      rw [Nat.mul_succ] at h
      omega
    have eq : k = i+p^d*j+p^d := by unfold k; rw [Nat.mul_succ, Nat.add_assoc]
    have e := congrArg (fun t : ℚ[X] => t.coeff k) E
    simp only [sub_mul,one_mul,coeff_sub,coeff_X_pow_mul',if_pos (show p^d≤k by omega),
      if_neg (not_le.mpr hk),coeff_eq_zero_of_natDegree_lt (show g.natDegree<k by omega),
      poly_coeff _ _ hk,poly_coeff _ _ (show i+p^d*j<p^(d+1) by omega),
      show k-p^d=i+p^d*j by omega,sub_zero,sub_eq_zero] at e
    exact (show f k = f (i+p^d*j) by exact_mod_cast e.symm).trans (ih (by omega))

lemma chunks (g : ℕ → ℂ) (m k : ℕ) :
    ∑ i ∈ range (m*k), g i =
    ∑ i ∈ range m, ∑ j ∈ range k, g (i+m*j) := by
  induction k with
  | zero => simp
  | succ k ih =>
    rw [Nat.mul_succ, sum_range_add, ih]
    simp only [sum_range_succ, sum_add_distrib, Nat.add_comm (m*k)]

lemma amp_flat (h : flat p d f) (z : ℂ) :
    amp (p^(d+1)) f z = amp (p^d) f z * ∑ j ∈ range p, (z^(p^d))^j := by
  unfold amp
  rw [pow_succ,chunks,sum_mul]
  apply sum_congr rfl
  intro i hi
  rw [mul_sum]
  apply sum_congr rfl
  intro j hj
  rw [h i (mem_range.mp hi) j (mem_range.mp hj), pow_add,pow_mul,mul_assoc]

lemma total_cast (g : Vec) (k : ℕ) :
    (total g k : ℂ) = ∑ i ∈ range k, (g i : ℂ) := by
  induction k with
  | zero => simp [total]
  | succ k ih => rw [total,Nat.cast_add,ih,sum_range_succ]

lemma amp_col (hz : z^(p^d)=1) :
    amp (p^(d+1)) f z = amp (p^d) (col p d f) z := by
  unfold amp
  rw [pow_succ,chunks]
  apply sum_congr rfl
  intro i _
  simp only [col,total_cast,sum_mul,pow_add,pow_mul,hz,one_pow,mul_one]

lemma top_zero (hp : p.Prime) (hz : IsPrimitiveRoot z (p^(d+1)))
    (h : flat p d f) : amp (p^(d+1)) f z = 0 := by
  have hne := hz.pow_ne_one_of_pos_of_lt (pow_pos hp.pos d).ne'
    (Nat.pow_lt_pow_right hp.one_lt (by omega : d<d+1))
  have e := geom_sum_mul (z^(p^d)) p
  rw [← pow_mul, ← pow_succ,hz.pow_eq_one,sub_self] at e
  rw [amp_flat h,(mul_eq_zero.mp e).resolve_right (sub_ne_zero.mpr hne),mul_zero]

def rootsN (n : ℕ) := nthRootsFinset n (1 : ℂ)
lemma nr (n : ℕ) (hn : 0<n) : (rootsN n).card=n :=
  (Complex.isPrimitiveRoot_exp n hn.ne').card_nthRootsFinset

lemma apart (hp : p.Prime) (d : ℕ) :
    Disjoint (rootsN (p^d)) (primitiveRoots (p^(d+1)) ℂ) := by
  rw [Finset.disjoint_left]
  intro z hz h
  exact (isPrimitiveRoot_of_mem_primitiveRoots h).pow_ne_one_of_pos_of_lt
    (pow_pos hp.pos d).ne' (Nat.pow_lt_pow_right hp.one_lt (by omega : d<d+1))
    ((mem_nthRootsFinset (pow_pos hp.pos d) _).mp hz)

lemma partitionRoots (hp : p.Prime) (d : ℕ) :
    rootsN (p^(d+1)) = rootsN (p^d) ∪ primitiveRoots (p^(d+1)) ℂ := by
  symm
  apply Finset.eq_of_subset_of_card_le
  · intro z hz
    apply (mem_nthRootsFinset (pow_pos hp.pos (d+1)) _).mpr
    rcases mem_union.mp hz with h|h
    · rw [pow_succ,pow_mul,(mem_nthRootsFinset (pow_pos hp.pos d) _).mp h,one_pow]
    · exact (isPrimitiveRoot_of_mem_primitiveRoots h).pow_eq_one
  · rw [card_union_of_disjoint (apart hp d),nr _ (pow_pos hp.pos _),
      nr _ (pow_pos hp.pos _),Complex.card_primitiveRoots,Nat.totient_prime_pow_succ hp,
      Nat.mul_sub,mul_one,pow_succ]
    omega

theorem spectral (hp : p.Prime) (h : Profile p d f w r) (hw : 0<w) :
    modes (p^d) f = r := by
  induction h with
  | base f =>
    have he : nthRootsFinset 1 (1 : ℂ) = {1} := by
      ext z
      rw [mem_nthRootsFinset (by decide : 0<1)]
      simp
    simp [modes,he,amp,hw.ne']
  | @rep d f w r hf _ ih =>
    change ((rootsN (p^(d+1))).filter _).card = _
    rw [partitionRoots hp,filter_union]
    have l : (rootsN (p^d)).filter (fun z => amp (p^(d+1)) f z ≠ 0) =
        (rootsN (p^d)).filter (fun z => amp (p^d) f z ≠ 0) := by
      apply filter_congr
      intro z hz
      rw [amp_flat hf,(mem_nthRootsFinset (pow_pos hp.pos d) _).mp hz]
      simp [hp.ne_zero]
    have u : (primitiveRoots (p^(d+1)) ℂ).filter (fun z => amp (p^(d+1)) f z ≠ 0) = ∅ := by
      apply filter_eq_empty_iff.mpr
      intro z hz
      exact not_not.mpr (top_zero hp (isPrimitiveRoot_of_mem_primitiveRoots hz) hf)
    rw [l,u,union_empty]
    exact ih (Nat.pos_of_mul_pos_left hw)
  | @split d f w r hf _ ih =>
    change ((rootsN (p^(d+1))).filter _).card = _
    rw [partitionRoots hp,filter_union]
    have l : (rootsN (p^d)).filter (fun z => amp (p^(d+1)) f z ≠ 0) =
        (rootsN (p^d)).filter (fun z => amp (p^d) (col p d f) z ≠ 0) := by
      apply filter_congr
      intro z hz
      rw [amp_col ((mem_nthRootsFinset (pow_pos hp.pos d) _).mp hz)]
    have u : (primitiveRoots (p^(d+1)) ℂ).filter (fun z => amp (p^(d+1)) f z ≠ 0) =
        primitiveRoots (p^(d+1)) ℂ := by
      apply filter_true_of_mem
      intro z hz e
      exact hf (top_flat hp (isPrimitiveRoot_of_mem_primitiveRoots hz) e)
    rw [l,u,card_union_of_disjoint ((apart hp d).mono_left (filter_subset _ _)),
      Complex.card_primitiveRoots,Nat.totient_prime_pow_succ hp,Nat.mul_sub,mul_one,pow_succ]
    change modes (p^d) (col p d f) + _ = _
    rw [ih hw,add_comm]

-- No tiling of the full word by copies of a shorter block.
def Primitive (n : ℕ) (f : Vec) : Prop :=
  ∀ m : ℕ, m ∣ n → m < n → ¬ ∀ i, i<n → f i = f (i%m)

lemma primitive_iff (hp : p.Prime) :
    Primitive (p^(d+1)) f ↔ ¬flat p d f := by
  constructor
  · intro h hf
    apply h (p^d) (pow_dvd_pow p (by omega))
      (Nat.pow_lt_pow_right hp.one_lt (by omega))
    intro i hi
    rw [pow_succ] at hi
    have H := hf (i%p^d) (Nat.mod_lt _ (pow_pos hp.pos _)) (i/p^d)
      (Nat.div_lt_of_lt_mul hi)
    rw [Nat.mod_add_div] at H
    exact H
  · intro h m hm hlt he
    obtain ⟨k,hk,rfl⟩ := (Nat.dvd_prime_pow hp).mp hm
    have hk' : k ≤ d := by
      by_contra! e
      have : k=d+1 := by omega
      rw [this] at hlt
      omega
    apply h
    intro i hi j hj
    have H := Nat.mul_le_mul_left (p^d) hj
    rw [Nat.mul_succ] at H
    have H1 : i+p^d*j < p^(d+1) := by rw [pow_succ]; omega
    have H2 := he _ H1
    have E : (i+p^d*j)%p^k = i%p^k := by
      obtain ⟨t,ht⟩ := pow_dvd_pow p hk'
      rw [ht,mul_assoc,Nat.add_mul_mod_self_left]
    rw [E,← he i (by omega)] at H2
    exact H2

theorem fourier_minimum (hp : p.Prime) (a v t : ℕ) (ht : 0<t)
    (hu : t < p^a*p) (hn : ¬ p ∣ t) :
    let N := p^(a+v+1)
    let W := p^v*t
    let M := N-p^(a+v)+p^a
    (∃ x : Vec, (∀ i, x i ≤ 1) ∧ Primitive N x ∧ total x N = W ∧ modes N x = M) ∧
    (∀ y : Vec, (∀ i, i<N → y i ≤ 1) → Primitive N y → total y N = W → M ≤ modes N y) := by
  dsimp
  have hw := Nat.mul_pos (pow_pos hp.pos v) ht
  obtain ⟨⟨x,hx,hf,hm,H⟩,lo⟩ := exactMinimum hp.one_lt a v t ht hu hn
  refine ⟨⟨x,hx,(primitive_iff hp).mpr hf,hm,spectral hp H hw⟩,?_⟩
  intro y _ hy he
  obtain ⟨w,r,hr⟩ := existsProfile p (a+v+1) y
  have e := (mass hr).symm.trans he
  subst w
  rw [spectral hp hr hw]
  exact lo y r ((primitive_iff hp).mp hy) hr

#print axioms Mask.fourier_minimum
end Mask

namespace Mask
open scoped Classical
variable {n w : ℕ} {f : Vec}

def orders (n : ℕ) (f : Vec) : Finset ℕ :=
  n.divisors.filter (fun d => poly n f %ₘ cyclotomic d ℚ ≠ 0)

theorem orders_spec {d : ℕ} (hd : d ∈ n.divisors) {z : ℂ}
    (hz : IsPrimitiveRoot z d) :
    d ∈ orders n f ↔ amp n f z ≠ 0 := by
  have h := Nat.pos_of_mem_divisors hd
  haveI : NeZero (d : ℚ) := ⟨by exact_mod_cast h.ne'⟩
  rw [orders,mem_filter,and_iff_right hd,Ne,modByMonic_eq_zero_iff_dvd (cyclotomic.monic d ℚ),
    hz.minpoly_eq_cyclotomic_of_irreducible (cyclotomic.irreducible_rat h),
    minpoly.dvd_iff,eval_poly]

theorem mode_count (n : ℕ) (f : Vec) :
    modes n f = ∑ d ∈ orders n f, Nat.totient d := by
  have H : ((nthRootsFinset n (1 : ℂ)).filter (fun z => amp n f z ≠ 0)) =
      (orders n f).biUnion (fun d => primitiveRoots d ℂ) := by
    rw [IsPrimitiveRoot.nthRoots_one_eq_biUnion_primitiveRoots]
    ext z
    rw [mem_filter,mem_biUnion,mem_biUnion]
    constructor
    · rintro ⟨⟨d,hd,hz⟩,h⟩
      exact ⟨d,(orders_spec hd (isPrimitiveRoot_of_mem_primitiveRoots hz)).mpr h,hz⟩
    · rintro ⟨d,hd,hz⟩
      have hh := (mem_filter.mp hd).1
      exact ⟨⟨d,hh,hz⟩,(orders_spec hh (isPrimitiveRoot_of_mem_primitiveRoots hz)).mp hd⟩
  unfold modes
  rw [H, card_biUnion]
  · simp_rw [Complex.card_primitiveRoots]
  · intro i _ j _ hij
    exact IsPrimitiveRoot.disjoint hij

def bitWord (A : Finset ℕ) : Vec := fun i => if i ∈ A then 1 else 0
def candidates (n w : ℕ) :=
  ((range n).powersetCard w).filter (fun A => Primitive n (bitWord A))

lemma candidates_nonempty (hw : 0<w) (hn : w<n) : (candidates n w).Nonempty := by
  refine ⟨range w,mem_filter.mpr ⟨mem_powersetCard.mpr ⟨range_mono (by omega),card_range _⟩,?_⟩⟩
  intro m hm hmn he
  have hm0 := Nat.pos_of_dvd_of_pos hm (by omega : 0<n)
  by_cases h : w ≤ m
  · have H := he m hmn
    simp [bitWord, Nat.not_lt.mpr h,hw] at H
  · have H := he w hn
    have hh := Nat.lt_trans (Nat.mod_lt w hm0) (by omega : m<w)
    simp [bitWord,hh] at H

def feasible (n w : ℕ) : Finset (Finset ℕ) :=
  n.divisors.powerset.filter fun S => ∃ A ∈ candidates n w, orders n (bitWord A) ⊆ S

def cost (S : Finset ℕ) : ℕ := ∑ d ∈ S, Nat.totient d

lemma exact_candidate {A : Finset ℕ} (ha : A ∈ candidates n w) :
    orders n (bitWord A) ∈ feasible n w :=
  mem_filter.mpr ⟨mem_powerset.mpr (filter_subset _ _), A, ha, Finset.Subset.refl _⟩

lemma has_cost (hw : 0<w) (hn : w<n) : (feasible n w).Nonempty := by
  obtain ⟨A,hA⟩ := candidates_nonempty hw hn
  exact ⟨_,exact_candidate hA⟩

-- Form a minimum using only finite sets and rational polynomial remainders.
def optimum (hw : 0<w) (hn : w<n) := (feasible n w).inf' (has_cost hw hn) cost

theorem all_lengths (hw : 0<w) (hn : w<n) :
    (∃ A ∈ candidates n w, modes n (bitWord A) = optimum hw hn) ∧
    (∀ A ∈ candidates n w, optimum hw hn ≤ modes n (bitWord A)) := by
  have lo : ∀ A ∈ candidates n w, optimum hw hn ≤ modes n (bitWord A) := by
    intro A ha
    rw [mode_count]
    exact inf'_le cost (exact_candidate ha)
  refine ⟨?_,lo⟩
  obtain ⟨S,hS,e⟩ := exists_mem_eq_inf' (has_cost hw hn) cost
  obtain ⟨A,ha,hsub⟩ := (mem_filter.mp hS).2
  refine ⟨A,ha,Nat.le_antisymm ?_ (lo A ha)⟩
  rw [mode_count,optimum,e]
  exact sum_le_sum_of_subset hsub

#print axioms Mask.all_lengths
end Mask

namespace Mask
open scoped Classical
variable {n : ℕ} {f : Vec} {z : ℂ} {S : Finset ℕ}
def wave (n : ℕ) (g : ℕ → ℂ) (z : ℂ) := ∑ i ∈ range n, g i * z^i
def cyc (n : ℕ) (f : Vec) (i : ℕ) : ℂ := f (i%n)

lemma wave_zero (hn : 0<n) (g : ℕ → ℂ) (h : ∀ z ∈ rootsN n, wave n g z = 0) :
    ∀ j<n, g j=0 := by
  let P : ℂ[X] := ∑ i ∈ range n, C (g i) * X^i
  have hP : P=0 := by
    apply eq_zero_of_natDegree_lt_card_of_eval_eq_zero' P (rootsN n)
    · intro z hz
      simpa [P,eval_finset_sum,wave] using h z hz
    · rw [nr n hn]
      suffices P.natDegree ≤ n-1 by omega
      apply natDegree_le_iff_coeff_eq_zero.mpr
      intro i hi
      simp [P,finset_sum_coeff, show ¬i<n by omega]
  intro j hj
  have hh := congrArg (fun q : ℂ[X] => q.coeff j) hP
  simpa [P,finset_sum_coeff,hj] using hh

lemma wave_shift (hn : 0<n) (hz : z^n=1) (g : ℕ → ℂ) (hg : ∀ i, g (i+n)=g i) :
    ∀ k, wave n (fun i => g (i+k)) z = z⁻¹^k * wave n g z := by
  have h0 : z ≠ 0 := by intro e; simp [e,zero_pow hn.ne'] at hz
  intro k
  induction k with
  | zero => simp
  | succ k ih =>
    rw [pow_succ',mul_assoc,←ih,eq_inv_mul_iff_mul_eq₀ h0]
    unfold wave
    rw [mul_sum]
    have e := sum_range_succ' (fun i => g (i+k)*z^i) n
    rw [sum_range_succ, Nat.add_comm n k,hg k,hz,pow_zero,mul_one,mul_one,zero_add] at e
    rw [add_right_cancel e]
    apply sum_congr rfl
    intro i _
    rw [Nat.add_right_comm i 1 k, Nat.add_assoc, pow_succ']
    exact mul_left_comm _ _ _

lemma cyc_wave (n : ℕ) (f : Vec) (z : ℂ) : wave n (cyc n f) z = amp n f z := by
  apply sum_congr rfl
  intro i hi
  simp [cyc,Nat.mod_eq_of_lt (mem_range.mp hi)]

def Q (S : Finset ℕ) : ℂ[X] := ∏ d ∈ S, cyclotomic d ℂ
def action (P : ℂ[X]) (g : ℕ → ℂ) (j : ℕ) :=
  ∑ k ∈ range (P.natDegree+1), P.coeff k * g (j+k)

lemma wave_action (hn : 0<n) (hz : z^n=1) (P : ℂ[X]) :
    wave n (action P (cyc n f)) z = P.eval z⁻¹ * amp n f z := by
  rw [eval_eq_sum_range, sum_mul]
  unfold wave action
  simp_rw [sum_mul]
  rw [sum_comm]
  apply sum_congr rfl
  intro k _
  simp_rw [mul_assoc]
  rw [← mul_sum]
  have hh := wave_shift hn hz (cyc n f) (fun i => by simp [cyc]) k
  rw [cyc_wave] at hh
  exact congrArg (fun b => P.coeff k * b) hh

lemma root_Q (hs : S ⊆ n.divisors) {d : ℕ} (hz : IsPrimitiveRoot z d) :
    (Q S).eval z⁻¹ = 0 ↔ d ∈ S := by
  rw [Q, eval_prod,prod_eq_zero_iff]
  constructor
  · rintro ⟨b,hb,he⟩
    have h := Nat.pos_of_mem_divisors (hs hb)
    haveI : NeZero (b : ℂ) := ⟨by exact_mod_cast h.ne'⟩
    have hu : IsPrimitiveRoot z⁻¹ b := isRoot_cyclotomic_iff.mp he
    exact (hu.unique hz.inv) ▸ hb
  · intro hd
    have h := Nat.pos_of_mem_divisors (hs hd)
    haveI : NeZero (d : ℂ) := ⟨by exact_mod_cast h.ne'⟩
    exact ⟨d,hd,isRoot_cyclotomic_iff.mpr hz.inv⟩

theorem recurrence_iff (hn : 0<n) (hs : S ⊆ n.divisors) :
    (∀ j<n, action (Q S) (cyc n f) j=0) ↔ orders n f ⊆ S := by
  constructor
  · intro h d hd
    have hd' := (mem_filter.mp hd).1
    have hz := Complex.isPrimitiveRoot_exp d (Nat.pos_of_mem_divisors hd').ne'
    have he := hz.pow_eq_one
    obtain ⟨k,hk⟩ := (Nat.mem_divisors.mp hd').1
    have he' := he
    replace he' : (Complex.exp (2 * Real.pi * Complex.I / d)) ^ n = 1 := by
      rw [hk,pow_mul,he,one_pow]
    apply (root_Q hs hz).mp
    apply (mul_eq_zero.mp _).resolve_right ((orders_spec hd' hz).mp hd)
    rw [←wave_action hn he']
    exact sum_eq_zero (fun i hi => by rw [h i (mem_range.mp hi),zero_mul])
  · intro h
    apply wave_zero hn
    intro z hz
    rw [wave_action hn ((mem_nthRootsFinset hn _).mp hz)]
    unfold rootsN at hz
    rw [IsPrimitiveRoot.nthRoots_one_eq_biUnion_primitiveRoots] at hz
    obtain ⟨d,hd,hu⟩ := mem_biUnion.mp hz
    have hr := isPrimitiveRoot_of_mem_primitiveRoots hu
    by_cases he : amp n f z = 0
    · rw [he,mul_zero]
    · rw [(root_Q hs hr).mpr (h ((orders_spec hd hr).mpr he)),zero_mul]
end Mask
#print axioms Mask.recurrence_iff
