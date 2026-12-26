import Std
import Collatz.Branches

/-! Standalone formalization of the modulo-9 equality classification in issue #123.
    The map agrees with `Collatz.T` in lean/inverse/Collatz/Branches.lean.
    The final declaration proves the proposed equality characterization. -/

namespace Mod9Attempt

def T (n : Nat) : Nat :=
  if n % 2 = 0 then n / 2 else (3 * n + 1) / 2

private theorem T_eq_repo (n : Nat) : T n = Collatz.T n := rfl

def iterate (n : Nat) : Nat → Nat
  | 0 => n
  | j + 1 => T (iterate n j)

/-- The first visit to residue 2 modulo 9 is at exactly step `j`. -/
def IsFirstHit (n j : Nat) : Prop :=
  iterate n j % 9 = 2 ∧ ∀ i < j, iterate n i % 9 ≠ 2

/-- The complete target, proved by `equality_claim` below. -/
def EqualityClaim : Prop :=
  ∀ n : Nat, 0 < n →
    ((∃ j, IsFirstHit n j ∧ j = Nat.log2 n + 3) ↔
      ∃ d m : Nat, 1 ≤ m ∧ n = 2 ^ d * (4 ^ m - 1))

private theorem iterate_succ_start (n j : Nat) :
    iterate (T n) j = iterate n (j + 1) := by
  induction j with
  | zero => rfl
  | succ j ih => simp only [iterate, ih]

private theorem firstHit_unique {n i j : Nat}
    (hi : IsFirstHit n i) (hj : IsFirstHit n j) : i = j := by
  by_cases h : i < j
  · exact False.elim ((hj.2 i h) hi.1)
  by_cases h' : j < i
  · exact False.elim ((hi.2 j h') hj.1)
  omega

private theorem firstHit_succ_iff (n j : Nat) :
    IsFirstHit n (j + 1) ↔ n % 9 ≠ 2 ∧ IsFirstHit (T n) j := by
  constructor
  · intro h
    constructor
    · exact h.2 0 (by omega)
    · constructor
      · simpa only [← iterate_succ_start] using h.1
      · intro i hi
        have hii : i + 1 < j + 1 := by omega
        simpa only [← iterate_succ_start] using h.2 (i + 1) hii
  · intro h
    constructor
    · simpa only [← iterate_succ_start] using h.2.1
    · intro i hi
      cases i with
      | zero => simpa [iterate] using h.1
      | succ i =>
        have hii : i < j := by omega
        simpa only [← iterate_succ_start] using h.2.2 i hii

private theorem even_eight_to_four {n : Nat} (he : n % 2 = 0)
    (hr : n % 9 = 8) : T n % 9 = 4 := by
  simp only [T, he, ↓reduceIte]
  omega

private theorem odd_eight_to_eight {n : Nat} (ho : n % 2 = 1)
    (hr : n % 9 = 8) : T n % 9 = 8 := by
  have he : n % 2 ≠ 0 := by omega
  simp only [T, he, ↓reduceIte]
  omega

private theorem four_to_two {n : Nat} (hr : n % 9 = 4) : T n % 9 = 2 := by
  unfold T
  split <;> omega

private theorem firstHit_even_eight {n : Nat} (he : n % 2 = 0)
    (hr : n % 9 = 8) : IsFirstHit n 2 := by
  apply (firstHit_succ_iff n 1).2
  constructor
  · omega
  apply (firstHit_succ_iff (T n) 0).2
  constructor
  · have h := even_eight_to_four he hr
    omega
  constructor
  · simpa [iterate] using four_to_two (even_eight_to_four he hr)
  · intro i hi
    omega

private theorem firstHit_eight_run (k : Nat) :
    ∀ n q : Nat, 0 < q → q % 2 = 1 → n + 1 = 2 ^ k * q →
      n % 9 = 8 → IsFirstHit n (k + 2) := by
  induction k with
  | zero =>
    intro n q hq hodd heq hr
    have hn : n % 2 = 0 := by omega
    simpa using firstHit_even_eight hn hr
  | succ k ih =>
    intro n q hq hodd heq hr
    have hp : n + 1 = 2 * (2 ^ k * q) := by
      calc
        n + 1 = 2 ^ (k + 1) * q := heq
        _ = 2 * (2 ^ k * q) := by
          simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]
    have ho : n % 2 = 1 := by omega
    have hT : T n + 1 = 2 ^ k * (3 * q) := by
      have hmul : 2 ^ k * (3 * q) = 3 * (2 ^ k * q) := by
        simp [Nat.mul_assoc, Nat.mul_comm, Nat.mul_left_comm]
      have hne : n % 2 ≠ 0 := by omega
      simp only [T, hne, ↓reduceIte]
      rw [hmul]
      omega
    have hq' : 0 < 3 * q := by omega
    have hodd' : (3 * q) % 2 = 1 := by omega
    have hfirst := ih (T n) (3 * q) hq' hodd' hT (odd_eight_to_eight ho hr)
    have hnot : n % 9 ≠ 2 := by omega
    have h := (firstHit_succ_iff n (k + 2)).2 ⟨hnot, hfirst⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h

private theorem exists_two_pow_odd (a : Nat) (ha : 0 < a) :
    ∃ k q : Nat, q % 2 = 1 ∧ a = 2 ^ k * q := by
  induction a using Nat.strongRecOn with
  | ind a ih =>
    by_cases ho : a % 2 = 1
    · exact ⟨0, a, ho, by simp⟩
    · have he : a % 2 = 0 := by omega
      let b := a / 2
      have hb : a = 2 * b := by omega
      have hbpos : 0 < b := by omega
      have hblt : b < a := by omega
      obtain ⟨k, q, hqodd, hrepr⟩ := ih b hblt hbpos
      refine ⟨k + 1, q, hqodd, ?_⟩
      calc
        a = 2 * b := hb
        _ = 2 * (2 ^ k * q) := by rw [hrepr]
        _ = 2 ^ (k + 1) * q := by
          simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]

private theorem firstHit_eight_exists {n : Nat} (hr : n % 9 = 8) :
    ∃ k q : Nat, q % 2 = 1 ∧ n + 1 = 2 ^ k * q ∧
      IsFirstHit n (k + 2) := by
  obtain ⟨k, q, hqodd, hrepr⟩ := exists_two_pow_odd (n + 1) (by omega)
  refine ⟨k, q, hqodd, hrepr, ?_⟩
  exact firstHit_eight_run k n q (by omega) hqodd hrepr hr

private theorem eight_quotient_ge_nine {n k q : Nat}
    (hr : n % 9 = 8) (hq : 0 < q)
    (hrepr : n + 1 = 2 ^ k * q) : 9 ≤ q := by
  have hdvd : 9 ∣ n + 1 := by omega
  have hprod : 9 ∣ 2 ^ k * q := by rw [← hrepr]; exact hdvd
  have hc : Nat.Coprime 9 (2 ^ k) :=
    Nat.Coprime.pow_right k (by decide : Nat.Coprime 9 2)
  have hqdiv : 9 ∣ q := hc.dvd_of_dvd_mul_left hprod
  exact Nat.le_of_dvd hq hqdiv

private theorem eight_run_log_gap {n k q : Nat}
    (hr : n % 9 = 8) (hqodd : q % 2 = 1)
    (hrepr : n + 1 = 2 ^ k * q) : k + 3 ≤ Nat.log2 n := by
  have hqpos : 0 < q := by omega
  have hq : 9 ≤ q := eight_quotient_ge_nine hr hqpos hrepr
  have hmul : 9 * 2 ^ k ≤ 2 ^ k * q := by
    simpa [Nat.mul_comm] using Nat.mul_le_mul_left (2 ^ k) hq
  have hpow : 2 ^ (k + 3) = 8 * 2 ^ k := by
    simp [Nat.pow_add, Nat.mul_comm]
  have hkpos : 0 < 2 ^ k := Nat.two_pow_pos k
  have hbound : 2 ^ (k + 3) ≤ n := by rw [hpow]; omega
  exact (Nat.le_log2 (by omega : n ≠ 0)).2 hbound

private theorem eight_strict {n : Nat} (hr : n % 9 = 8) :
    ∃ j, IsFirstHit n j ∧ j < Nat.log2 n + 3 := by
  obtain ⟨k, q, hqodd, hrepr, hfirst⟩ := firstHit_eight_exists hr
  have hgap := eight_run_log_gap hr hqodd hrepr
  exact ⟨k + 2, hfirst, by omega⟩

private theorem odd_five_to_eight {n : Nat}
    (ho : n % 2 = 1) (hr : n % 9 = 5) : T n % 9 = 8 := by
  have hne : n % 2 ≠ 0 := by omega
  simp only [T, hne, ↓reduceIte]
  omega

private theorem odd_five_strict {n : Nat}
    (ho : n % 2 = 1) (hr : n % 9 = 5) :
    ∃ j, IsFirstHit n j ∧ j < Nat.log2 n + 3 := by
  have hyres : T n % 9 = 8 := odd_five_to_eight ho hr
  obtain ⟨k, q, hqodd, hrepr, hfirst⟩ := firstHit_eight_exists hyres
  have hqpos : 0 < q := by omega
  have hq : 9 ≤ q := eight_quotient_ge_nine hyres hqpos hrepr
  have hne : n % 2 ≠ 0 := by omega
  have hrel : 3 * (n + 1) = 2 * (T n + 1) := by
    simp only [T, hne, ↓reduceIte]
    omega
  have hrel' : 3 * (n + 1) = 2 ^ (k + 1) * q := by
    calc
      3 * (n + 1) = 2 * (T n + 1) := hrel
      _ = 2 * (2 ^ k * q) := by rw [hrepr]
      _ = 2 ^ (k + 1) * q := by
        simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]
  have hmul : 9 * 2 ^ (k + 1) ≤ 2 ^ (k + 1) * q := by
    simpa [Nat.mul_comm] using Nat.mul_le_mul_left (2 ^ (k + 1)) hq
  have hpow : 2 ^ (k + 2) = 4 * 2 ^ k := by
    simp [Nat.pow_add, Nat.mul_comm]
  have hpow' : 2 ^ (k + 1) = 2 * 2 ^ k := by
    simp [Nat.pow_succ, Nat.mul_comm]
  have hkpos : 0 < 2 ^ k := Nat.two_pow_pos k
  have hbound : 2 ^ (k + 2) ≤ n := by rw [hpow]; rw [hpow'] at hmul hrel'; omega
  have hgap : k + 2 ≤ Nat.log2 n :=
    (Nat.le_log2 (by omega : n ≠ 0)).2 hbound
  have hf : IsFirstHit n (k + 3) := by
    have h := (firstHit_succ_iff n (k + 2)).2
      ⟨by omega, hfirst⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
  exact ⟨k + 3, hf, by omega⟩

private theorem odd_direct_two {n : Nat} (ho : n % 2 = 1)
    (hr : n % 9 = 1 ∨ n % 9 = 4 ∨ n % 9 = 7) : T n % 9 = 2 := by
  have hne : n % 2 ≠ 0 := by omega
  simp only [T, hne, ↓reduceIte]
  omega

private theorem odd_direct_strict {n : Nat} (ho : n % 2 = 1)
    (hr : n % 9 = 1 ∨ n % 9 = 4 ∨ n % 9 = 7) :
    ∃ j, IsFirstHit n j ∧ j < Nat.log2 n + 3 := by
  have hpos : 0 < n := by omega
  have hfirst : IsFirstHit n 1 := by
    apply (firstHit_succ_iff n 0).2
    constructor
    · omega
    constructor
    · simpa [iterate] using odd_direct_two ho hr
    · intro i hi
      omega
  by_cases hn : n = 1
  · subst n
    have hlog0 : Nat.log2 1 = 0 := by decide
    exact ⟨1, hfirst, by rw [hlog0]; omega⟩
  · have hn3 : 3 ≤ n := by omega
    have hlog : 1 ≤ Nat.log2 n := by
      have hpow : 2 ^ 1 ≤ n := by omega
      exact (Nat.le_log2 (by omega)).2 hpow
    exact ⟨1, hfirst, by omega⟩

private theorem multiple_three_first_residue {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) :
    (T x) % 9 = 5 := by
  have hne : x % 2 ≠ 0 := by omega
  simp only [T, hne, ↓reduceIte]
  omega

private theorem multiple_three_first_even {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 0) :
    (T (T x)) % 9 = 7 := by
  have h5 : T x % 9 = 5 := multiple_three_first_residue hx h3
  let a := T x
  have ha' : a % 2 = 0 := ha
  have h5' : a % 9 = 5 := h5
  have hdiv : a / 2 % 9 = 7 := by omega
  change T a % 9 = 7
  rw [show T a = a / 2 by simp [T, ha']]
  exact hdiv

private theorem multiple_three_first_odd_hit {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 1) :
    ∃ k q : Nat, q % 2 = 1 ∧ T (T x) + 1 = 2 ^ k * q ∧
      IsFirstHit x (k + 4) := by
  have h5 : T x % 9 = 5 := multiple_three_first_residue hx h3
  have h8 : T (T x) % 9 = 8 := odd_five_to_eight ha h5
  obtain ⟨k, q, hq, hrepr, hfirst⟩ := firstHit_eight_exists h8
  have hfirst' : IsFirstHit (T x) (k + 3) := by
    have h := (firstHit_succ_iff (T x) (k + 2)).2 ⟨by omega, hfirst⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
  have hfirst'' : IsFirstHit x (k + 4) := by
    have h := (firstHit_succ_iff x (k + 3)).2 ⟨by omega, hfirst'⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
  exact ⟨k, q, hq, hrepr, hfirst''⟩

private theorem multiple_three_first_odd_value {x : Nat}
    (hx : x % 2 = 1) (ha : T x % 2 = 1) :
    9 * (x + 1) = 4 * (T (T x) + 1) := by
  have hne : x % 2 ≠ 0 := by omega
  have ha' : T x % 2 ≠ 0 := by omega
  have hfirst : 2 * T x = 3 * x + 1 := by
    simp only [T, hne, ↓reduceIte]
    omega
  have hsecond : 2 * T (T x) = 3 * T x + 1 := by
    change 2 * (if T x % 2 = 0 then T x / 2 else (3 * T x + 1) / 2) = _
    simp only [ha', ↓reduceIte]
    omega
  omega

private theorem multiple_three_first_odd_equality {x k q : Nat}
    (hx : x % 2 = 1) (ha : T x % 2 = 1)
    (hrep : T (T x) + 1 = 2 ^ k * q) :
    x + 1 = 2 ^ (k + 2) ↔ q = 9 := by
  have hval := multiple_three_first_odd_value hx ha
  rw [hrep] at hval
  have hp : 2 ^ (k + 2) = 4 * 2 ^ k := by
    simp [Nat.pow_add, Nat.mul_comm]
  have hpos : 0 < 2 ^ k := Nat.two_pow_pos k
  rw [hp]
  constructor
  · intro heq
    rw [heq] at hval
    have hmul : 2 ^ k * q = 2 ^ k * 9 := by omega
    exact Nat.eq_of_mul_eq_mul_left hpos hmul
  · intro heq
    rw [heq] at hval
    omega

private theorem multiple_three_first_odd_other_strict {x k q : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 1)
    (hqodd : q % 2 = 1) (hrep : T (T x) + 1 = 2 ^ k * q)
    (hne : q ≠ 9) :
    k + 4 < Nat.log2 x + 3 := by
  have h8 : T (T x) % 9 = 8 :=
    odd_five_to_eight ha (multiple_three_first_residue hx h3)
  have hqpos : 0 < q := by omega
  have hqbound : 9 ≤ q := eight_quotient_ge_nine h8 hqpos hrep
  have hprod : 9 ∣ 2 ^ k * q := by
    rw [← hrep]
    omega
  have hc : Nat.Coprime 9 (2 ^ k) :=
    Nat.Coprime.pow_right k (by decide : Nat.Coprime 9 2)
  have hqdiv : 9 ∣ q := hc.dvd_of_dvd_mul_left hprod
  have hqbig : 27 ≤ q := by
    have hmod : q % 9 = 0 := Nat.mod_eq_zero_of_dvd hqdiv
    omega
  have hval := multiple_three_first_odd_value hx ha
  rw [hrep] at hval
  have hmul : 27 * 2 ^ k ≤ 2 ^ k * q := by
    simpa [Nat.mul_comm] using Nat.mul_le_mul_left (2 ^ k) hqbig
  have hp : 0 < 2 ^ k := Nat.two_pow_pos k
  have hbound : 2 ^ (k + 3) ≤ x := by
    have hpow : 2 ^ (k + 3) = 8 * 2 ^ k := by
      simp [Nat.pow_add, Nat.mul_comm]
    rw [hpow]
    omega
  have hlog : k + 3 ≤ Nat.log2 x :=
    (Nat.le_log2 (by omega : x ≠ 0)).2 hbound
  omega

private theorem multiple_three_first_odd_nine_clock {x k : Nat}
    (hx : x % 2 = 1) (ha : T x % 2 = 1)
    (hrep : T (T x) + 1 = 2 ^ k * 9) :
    Nat.log2 x + 3 = k + 4 := by
  have heq : x + 1 = 2 ^ (k + 2) :=
    (multiple_three_first_odd_equality hx ha hrep).2 rfl
  have hp : 2 ^ (k + 2) = 2 * 2 ^ (k + 1) := by
    simp [Nat.pow_succ, Nat.mul_comm]
  have hpos : 0 < 2 ^ (k + 1) := Nat.two_pow_pos _
  have hlow : 2 ^ (k + 1) ≤ x := by omega
  have hhigh : x < 2 ^ (k + 2) := by omega
  have hloglow : k + 1 ≤ Nat.log2 x :=
    (Nat.le_log2 (by omega : x ≠ 0)).2 hlow
  have hloghigh : Nat.log2 x < k + 2 :=
    (Nat.log2_lt (by omega : x ≠ 0)).2 hhigh
  omega

private theorem multiple_three_first_odd_classification {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 1) :
    (∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3) ∨
    (∃ j, IsFirstHit x j ∧ j < Nat.log2 x + 3) := by
  obtain ⟨k, q, hqodd, hrep, hfirst⟩ :=
    multiple_three_first_odd_hit hx h3 ha
  by_cases hq : q = 9
  · left
    refine ⟨k + 4, hfirst, ?_⟩
    have hclock : Nat.log2 x + 3 = k + 4 :=
      multiple_three_first_odd_nine_clock hx ha (by simpa [hq] using hrep)
    omega
  · right
    exact ⟨k + 4, hfirst,
      multiple_three_first_odd_other_strict hx h3 ha hqodd hrep hq⟩

private theorem multiple_three_first_odd_exact_iff_nine {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 1) :
    (∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3) ↔
      ∃ k, T (T x) + 1 = 2 ^ k * 9 := by
  obtain ⟨k, q, hqodd, hrep, hfirst⟩ :=
    multiple_three_first_odd_hit hx h3 ha
  constructor
  · rintro ⟨j, hj, hclock⟩
    have heq : j = k + 4 := firstHit_unique hj hfirst
    by_cases hq : q = 9
    · exact ⟨k, by simpa [hq] using hrep⟩
    · have hstrict :=
        multiple_three_first_odd_other_strict hx h3 ha hqodd hrep hq
      omega
  · rintro ⟨l, hl⟩
    have h8 : T (T x) % 9 = 8 :=
      odd_five_to_eight ha (multiple_three_first_residue hx h3)
    have h8first := firstHit_eight_run l (T (T x)) 9
      (by decide) (by decide) hl h8
    have h5 : T x % 9 = 5 := multiple_three_first_residue hx h3
    have h5first : IsFirstHit (T x) (l + 3) := by
      have h := (firstHit_succ_iff (T x) (l + 2)).2
        ⟨by omega, h8first⟩
      simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
    have hfirstl : IsFirstHit x (l + 4) := by
      have h := (firstHit_succ_iff x (l + 3)).2 ⟨by omega, h5first⟩
      simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
    have hclock := multiple_three_first_odd_nine_clock hx ha hl
    exact ⟨l + 4, hfirstl, by omega⟩

private theorem multiple_three_first_odd_nine_iff_power {x : Nat}
    (hx : x % 2 = 1) (ha : T x % 2 = 1) :
    (∃ k, T (T x) + 1 = 2 ^ k * 9) ↔
      ∃ k, x + 1 = 2 ^ (k + 2) := by
  constructor
  · rintro ⟨k, hk⟩
    exact ⟨k, (multiple_three_first_odd_equality hx ha hk).2 rfl⟩
  · rintro ⟨k, hk⟩
    have hval := multiple_three_first_odd_value hx ha
    rw [hk] at hval
    have hp : 2 ^ (k + 2) = 4 * 2 ^ k := by
      simp [Nat.pow_add, Nat.mul_comm]
    rw [hp] at hval
    refine ⟨k, ?_⟩
    omega

private theorem multiple_three_first_odd_exact_iff_power {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 1) :
    (∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3) ↔
      ∃ k, x + 1 = 2 ^ (k + 2) := by
  exact (multiple_three_first_odd_exact_iff_nine hx h3 ha).trans
    (multiple_three_first_odd_nine_iff_power hx ha)

private theorem four_power_sub_one_gives_two_power {x m : Nat}
    (hm : 1 ≤ m) (hx : x = 4 ^ m - 1) :
    ∃ k, x + 1 = 2 ^ (k + 2) := by
  obtain ⟨k, rfl⟩ := Nat.exists_eq_succ_of_ne_zero (by omega : m ≠ 0)
  refine ⟨2 * k, ?_⟩
  have hp : 4 ^ (k + 1) = 2 ^ (2 * k + 2) := by
    rw [show (4 : Nat) = 2 ^ 2 by decide, ← Nat.pow_mul]
    congr 1
  rw [hx, hp]
  have hpos : 0 < 2 ^ (2 * k + 2) := Nat.two_pow_pos _
  omega

private theorem two_pow_mod_three (e : Nat) :
    2 ^ e % 3 = if e % 2 = 0 then 1 else 2 := by
  induction e with
  | zero => decide
  | succ e ih =>
    have hp : 2 ^ (e + 1) % 3 = (2 * (2 ^ e % 3)) % 3 := by
      rw [Nat.pow_succ]
      omega
    rw [hp, ih]
    by_cases h : e % 2 = 0 <;> simp [h] <;> omega

private theorem two_power_multiple_three_gives_four_power {x k : Nat}
    (h3 : x % 3 = 0) (hx : x + 1 = 2 ^ (k + 2)) :
    ∃ m, 1 ≤ m ∧ x = 4 ^ m - 1 := by
  have hmod : 2 ^ (k + 2) % 3 = 1 := by omega
  have heven : (k + 2) % 2 = 0 := by
    by_cases h : (k + 2) % 2 = 0
    · exact h
    · simp [two_pow_mod_three] at hmod
      omega
  have hk : k % 2 = 0 := by omega
  obtain ⟨m, hm⟩ : 2 ∣ k := (Nat.dvd_iff_mod_eq_zero).2 hk
  refine ⟨m + 1, by omega, ?_⟩
  have hp : 4 ^ (m + 1) = 2 ^ (k + 2) := by
    rw [show (4 : Nat) = 2 ^ 2 by decide, ← Nat.pow_mul]
    congr 1
    omega
  omega

private theorem multiple_three_first_odd_exact_iff_four_power {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) (ha : T x % 2 = 1) :
    (∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3) ↔
      ∃ m, 1 ≤ m ∧ x = 4 ^ m - 1 := by
  rw [multiple_three_first_odd_exact_iff_power hx h3 ha]
  constructor
  · rintro ⟨k, hk⟩
    exact two_power_multiple_three_gives_four_power h3 hk
  · rintro ⟨m, hm, hxm⟩
    exact four_power_sub_one_gives_two_power hm hxm

private theorem four_power_sub_one_first_odd {x m : Nat}
    (hm : 1 ≤ m) (hx : x = 4 ^ m - 1) : T x % 2 = 1 := by
  obtain ⟨k, rfl⟩ := Nat.exists_eq_succ_of_ne_zero (by omega : m ≠ 0)
  have hp : 4 ^ (k + 1) % 4 = 0 := by
    simp [Nat.pow_succ]
  have hp4 : 4 ≤ 4 ^ (k + 1) := by
    rw [Nat.pow_succ]
    have hpos : 0 < 4 ^ k := Nat.pow_pos (by decide)
    omega
  have hxmod : x % 4 = 3 := by omega
  have hxodd : x % 2 = 1 := by omega
  have ht : 2 * T x = 3 * x + 1 := by
    simp only [T, show x % 2 ≠ 0 by omega, ↓reduceIte]
    omega
  omega

private theorem four_power_sub_one_odd_multiple_three {x m : Nat}
    (hm : 1 ≤ m) (hx : x = 4 ^ m - 1) :
    x % 2 = 1 ∧ x % 3 = 0 := by
  obtain ⟨k, rfl⟩ := Nat.exists_eq_succ_of_ne_zero (by omega : m ≠ 0)
  have hp2 : 4 ^ (k + 1) % 2 = 0 := by
    simp [Nat.pow_succ, Nat.mul_mod]
  have hmod3 (e : Nat) : 4 ^ e % 3 = 1 := by
    induction e with
    | zero => decide
    | succ e ih => simp [Nat.pow_succ, Nat.mul_mod, ih]
  have hp3 : 4 ^ (k + 1) % 3 = 1 := hmod3 _
  have hpos : 0 < 4 ^ (k + 1) := Nat.pow_pos (by decide)
  constructor <;> omega

private theorem four_power_sub_one_exact {x m : Nat}
    (hm : 1 ≤ m) (hx : x = 4 ^ m - 1) :
    ∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3 := by
  obtain ⟨hodd, hthree⟩ := four_power_sub_one_odd_multiple_three hm hx
  have ha : T x % 2 = 1 := four_power_sub_one_first_odd hm hx
  exact (multiple_three_first_odd_exact_iff_four_power hodd hthree ha).2
    ⟨m, hm, hx⟩

private theorem multiple_three_second_even {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0)
    (ha : T x % 2 = 0) (hb : T (T x) % 2 = 0) :
    (T (T (T x))) % 9 = 8 := by
  have h7 : T (T x) % 9 = 7 := multiple_three_first_even hx h3 ha
  let b := T (T x)
  have hb' : b % 2 = 0 := hb
  have h7' : b % 9 = 7 := h7
  have hdiv : b / 2 % 9 = 8 := by omega
  change T b % 9 = 8
  rw [show T b = b / 2 by simp [T, hb']]
  exact hdiv

private theorem multiple_three_second_odd_hit {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0)
    (ha : T x % 2 = 0) (hb : T (T x) % 2 = 1) :
    IsFirstHit x 3 := by
  have h5 : T x % 9 = 5 := multiple_three_first_residue hx h3
  have h7 : T (T x) % 9 = 7 := multiple_three_first_even hx h3 ha
  have hhit : IsFirstHit (T (T x)) 1 := by
    apply (firstHit_succ_iff (T (T x)) 0).2
    refine ⟨by omega, ?_⟩
    constructor
    · simpa [iterate] using odd_direct_two hb (Or.inr (Or.inr h7))
    · intro i hi
      omega
  have htwo : IsFirstHit (T x) 2 :=
    (firstHit_succ_iff (T x) 1).2 ⟨by omega, hhit⟩
  exact (firstHit_succ_iff x 2).2 ⟨by omega, htwo⟩

private theorem multiple_three_second_odd_strict {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0)
    (ha : T x % 2 = 0) (hb : T (T x) % 2 = 1) :
    ∃ j, IsFirstHit x j ∧ j < Nat.log2 x + 3 := by
  have hfirst : IsFirstHit x 3 :=
    multiple_three_second_odd_hit hx h3 ha hb
  have hxbound : 2 ≤ x := by omega
  have hlog : 1 ≤ Nat.log2 x :=
    (Nat.le_log2 (by omega : x ≠ 0)).2 (by omega)
  exact ⟨3, hfirst, by omega⟩

private theorem multiple_three_second_even_hit {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0)
    (ha : T x % 2 = 0) (hb : T (T x) % 2 = 0) :
    ∃ k q : Nat, q % 2 = 1 ∧ T (T (T x)) + 1 = 2 ^ k * q ∧
      IsFirstHit x (k + 5) := by
  have h5 : T x % 9 = 5 := multiple_three_first_residue hx h3
  have h7 : T (T x) % 9 = 7 := multiple_three_first_even hx h3 ha
  have h8 : T (T (T x)) % 9 = 8 := multiple_three_second_even hx h3 ha hb
  obtain ⟨k, q, hq, hrepr, hfirst⟩ := firstHit_eight_exists h8
  have htwo : IsFirstHit (T (T x)) (k + 3) := by
    have h := (firstHit_succ_iff (T (T x)) (k + 2)).2 ⟨by omega, hfirst⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
  have hone : IsFirstHit (T x) (k + 4) := by
    have h := (firstHit_succ_iff (T x) (k + 3)).2 ⟨by omega, htwo⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
  have hzero : IsFirstHit x (k + 5) := by
    have h := (firstHit_succ_iff x (k + 4)).2 ⟨by omega, hone⟩
    simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using h
  exact ⟨k, q, hq, hrepr, hzero⟩

private theorem multiple_three_second_value {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0)
    (ha : T x % 2 = 0) (hb : T (T x) % 2 = 0) :
    T (T (T x)) = (3 * x + 1) / 8 := by
  let a := T x
  let b := T a
  have h1 : a = (3 * x + 1) / 2 := by
    dsimp [a, T]
    simp [show x % 2 ≠ 0 from by omega]
  have h2 : b = a / 2 := by
    dsimp [b]
    rw [show T a = a / 2 by simp [T, show a % 2 = 0 from ha]]
  have h3eq : T b = b / 2 := by
    exact (show T b = b / 2 by simp [T, show b % 2 = 0 from hb])
  rw [h3eq, h2, h1]
  omega

private theorem multiple_three_second_even_strict {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0)
    (ha : T x % 2 = 0) (hb : T (T x) % 2 = 0) :
    ∃ j, IsFirstHit x j ∧ j < Nat.log2 x + 3 := by
  obtain ⟨k, q, hqodd, hrepr, hfirst⟩ :=
    multiple_three_second_even_hit hx h3 ha hb
  have h8 : T (T (T x)) % 9 = 8 := multiple_three_second_even hx h3 ha hb
  have hqpos : 0 < q := by omega
  have hq : 9 ≤ q := eight_quotient_ge_nine h8 hqpos hrepr
  have hval := multiple_three_second_value hx h3 ha hb
  have hdiv : 8 * (T (T (T x)) + 1) = 3 * (x + 3) := by
    rw [hval]
    omega
  have hmul : 9 * 2 ^ k ≤ 2 ^ k * q := by
    simpa [Nat.mul_comm] using Nat.mul_le_mul_left (2 ^ k) hq
  have hp : 0 < 2 ^ k := Nat.two_pow_pos k
  have hbound : 2 ^ (k + 4) ≤ x := by
    have hpow : 2 ^ (k + 4) = 16 * 2 ^ k := by
      simp [Nat.pow_add, Nat.mul_comm]
    rw [hpow]
    omega
  have hlog : k + 4 ≤ Nat.log2 x :=
    (Nat.le_log2 (by omega : x ≠ 0)).2 hbound
  exact ⟨k + 5, hfirst, by omega⟩

private theorem T_two_mul (n : Nat) : T (2 * n) = n := by
  simp [T]

private theorem iterate_two_pow (d x : Nat) : iterate (2 ^ d * x) d = x := by
  induction d with
  | zero => simp [iterate]
  | succ d ih =>
    have hp : 2 ^ (d + 1) * x = 2 * (2 ^ d * x) := by
      simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]
    calc
      iterate (2 ^ (d + 1) * x) (d + 1) =
          iterate (T (2 ^ (d + 1) * x)) d := by rw [iterate_succ_start]
      _ = iterate (2 ^ d * x) d := by rw [hp, T_two_mul]
      _ = x := ih

private theorem log2_two_pow_mul (d x : Nat) (hx : x ≠ 0) :
    Nat.log2 (2 ^ d * x) = d + Nat.log2 x := by
  induction d with
  | zero => simp
  | succ d ih =>
    have h : 2 ^ d * x ≠ 0 := Nat.mul_ne_zero (Nat.ne_of_gt (Nat.two_pow_pos d)) hx
    have hp : 2 ^ (d + 1) * x = 2 * (2 ^ d * x) := by
      simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]
    rw [hp, Nat.log2_two_mul h, ih]
    omega

private theorem firstHit_three : IsFirstHit 3 4 := by
  constructor
  · decide
  · intro i hi
    rcases i with _ | i
    · decide
    rcases i with _ | i
    · decide
    rcases i with _ | i
    · decide
    rcases i with _ | i
    · decide
    omega

private theorem equality_three :
    (∃ j, IsFirstHit 3 j ∧ j = Nat.log2 3 + 3) ∧
    (∃ d m : Nat, 1 ≤ m ∧ 3 = 2 ^ d * (4 ^ m - 1)) := by
  constructor
  · refine ⟨4, firstHit_three, ?_⟩
    decide
  · exact ⟨0, 1, by decide, by decide⟩

#print axioms Mod9Attempt.four_power_sub_one_first_odd
#print axioms Mod9Attempt.four_power_sub_one_odd_multiple_three
#print axioms Mod9Attempt.four_power_sub_one_exact
#print axioms Mod9Attempt.multiple_three_first_odd_exact_iff_four_power


/-- Divisibility by three prevents a hit during one preliminary halving. -/
private theorem firstHit_two_mul_iff {x j : Nat} (h3 : x % 3 = 0) :
    IsFirstHit (2 * x) (j + 1) ↔ IsFirstHit x j := by
  have hno : (2 * x) % 9 ≠ 2 := by omega
  simpa only [T_two_mul] using
    (firstHit_succ_iff (2 * x) j).trans (and_iff_right hno)

/-- For a multiple of three, a power-of-two prefix shifts the first-hit clock. -/
private theorem firstHit_two_pow_mul_iff (d x j : Nat) (h3 : x % 3 = 0) :
    IsFirstHit (2 ^ d * x) (d + j) ↔ IsFirstHit x j := by
  induction d with
  | zero => simp
  | succ d ih =>
    have h3d : (2 ^ d * x) % 3 = 0 := by
      simp [Nat.mul_mod, h3]
    have hp : 2 ^ (d + 1) * x = 2 * (2 ^ d * x) := by
      simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]
    rw [hp, show d + 1 + j = (d + j) + 1 by omega]
    exact (firstHit_two_mul_iff h3d).trans ih

private theorem two_pow_four_power_sub_one_exact (d m : Nat) (hm : 1 ≤ m) :
    ∃ j, IsFirstHit (2 ^ d * (4 ^ m - 1)) j ∧
      j = Nat.log2 (2 ^ d * (4 ^ m - 1)) + 3 := by
  let x := 4 ^ m - 1
  have hx : x ≠ 0 := by
    obtain ⟨k, rfl⟩ := Nat.exists_eq_succ_of_ne_zero (by omega : m ≠ 0)
    dsimp [x]
    have hp : 0 < 4 ^ (k + 1) := Nat.pow_pos (by decide)
    omega
  obtain ⟨j, hj, hjclock⟩ := four_power_sub_one_exact hm (rfl : x = 4 ^ m - 1)
  have h3 : x % 3 = 0 :=
    (four_power_sub_one_odd_multiple_three hm (rfl : x = 4 ^ m - 1)).2
  refine ⟨d + j, (firstHit_two_pow_mul_iff d x j h3).2 hj, ?_⟩
  rw [log2_two_pow_mul d x hx]
  omega

/-- Equality among odd multiples of three occurs exactly in the four-power family. -/
private theorem multiple_three_odd_exact_iff_four_power {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 = 0) :
    (∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3) ↔
      ∃ m, 1 ≤ m ∧ x = 4 ^ m - 1 := by
  constructor
  · intro heq
    by_cases ha : T x % 2 = 1
    · exact (multiple_three_first_odd_exact_iff_four_power hx h3 ha).1 heq
    · have ha0 : T x % 2 = 0 := by omega
      by_cases hb : T (T x) % 2 = 1
      · obtain ⟨j, hj, hlt⟩ := multiple_three_second_odd_strict hx h3 ha0 hb
        obtain ⟨k, hk, hkeq⟩ := heq
        have : j = k := firstHit_unique hj hk
        omega
      · have hb0 : T (T x) % 2 = 0 := by omega
        obtain ⟨j, hj, hlt⟩ := multiple_three_second_even_strict hx h3 ha0 hb0
        obtain ⟨k, hk, hkeq⟩ := heq
        have : j = k := firstHit_unique hj hk
        omega
  · rintro ⟨m, hm, hxm⟩
    exact four_power_sub_one_exact hm hxm

#print axioms Mod9Attempt.multiple_three_odd_exact_iff_four_power

/-- An odd number not divisible by three reaches residue two too early. -/
private theorem odd_not_multiple_three_strict {x : Nat}
    (hx : x % 2 = 1) (h3 : x % 3 ≠ 0) :
    ∃ j, IsFirstHit x j ∧ j < Nat.log2 x + 3 := by
  have hr : x % 9 = 1 ∨ x % 9 = 2 ∨ x % 9 = 4 ∨
      x % 9 = 5 ∨ x % 9 = 7 ∨ x % 9 = 8 := by omega
  rcases hr with h1 | h2 | h4 | h5 | h7 | h8
  · exact odd_direct_strict hx (Or.inl h1)
  · exact ⟨0, ⟨by simpa [iterate] using h2, by omega⟩, by omega⟩
  · exact odd_direct_strict hx (Or.inr (Or.inl h4))
  · exact odd_five_strict hx h5
  · exact odd_direct_strict hx (Or.inr (Or.inr h7))
  · exact eight_strict h8

#print axioms Mod9Attempt.odd_not_multiple_three_strict

/-- The equality case among all odd starts is the four-power family. -/
private theorem odd_exact_iff_four_power {x : Nat} (hx : x % 2 = 1) :
    (∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3) ↔
      ∃ m, 1 ≤ m ∧ x = 4 ^ m - 1 := by
  by_cases h3 : x % 3 = 0
  · exact multiple_three_odd_exact_iff_four_power hx h3
  · constructor
    · rintro ⟨j, hj, heq⟩
      obtain ⟨k, hk, hlt⟩ := odd_not_multiple_three_strict hx h3
      have := firstHit_unique hk hj
      omega
    · rintro ⟨m, hm, hxm⟩
      have hdiv := (four_power_sub_one_odd_multiple_three hm hxm).2
      omega

#print axioms Mod9Attempt.odd_exact_iff_four_power

#print axioms Mod9Attempt.two_pow_four_power_sub_one_exact
#print axioms Mod9Attempt.firstHit_two_mul_iff
#print axioms Mod9Attempt.firstHit_two_pow_mul_iff

/-- A first hit after a halving prefix induces a first hit of the odd part. -/
private theorem firstHit_two_pow_mul_backward (d x j : Nat) :
    IsFirstHit (2 ^ d * x) (d + j) → IsFirstHit x j := by
  induction d with
  | zero => simp
  | succ d ih =>
    have hp : 2 ^ (d + 1) * x = 2 * (2 ^ d * x) := by
      simp [Nat.pow_succ, Nat.mul_comm, Nat.mul_left_comm]
    rw [hp, show d + 1 + j = (d + j) + 1 by omega]
    intro h
    exact ih (by simpa only [T_two_mul] using
      ((firstHit_succ_iff (2 * (2 ^ d * x)) (d + j)).1 h).2)

/-- Full equality classification for the standalone shortcut map. -/
theorem equality_claim : EqualityClaim := by
  intro n
  intro hn
  constructor
  · rintro ⟨j, hj, hclock⟩
    obtain ⟨d, x, hxodd, hrepr⟩ := exists_two_pow_odd n hn
    have hxpos : x ≠ 0 := by omega
    have hlog := log2_two_pow_mul d x hxpos
    rw [hrepr, hlog] at hclock
    have hj' : IsFirstHit (2 ^ d * x) (d + (Nat.log2 x + 3)) := by
      rw [hrepr] at hj
      rw [hclock] at hj
      exact hj
    have hxexact : ∃ j, IsFirstHit x j ∧ j = Nat.log2 x + 3 :=
      ⟨Nat.log2 x + 3, firstHit_two_pow_mul_backward d x _ hj', rfl⟩
    obtain ⟨m, hm, hxm⟩ := (odd_exact_iff_four_power hxodd).1 hxexact
    exact ⟨d, m, hm, by rw [hrepr, hxm]⟩
  · rintro ⟨d, m, hm, rfl⟩
    exact two_pow_four_power_sub_one_exact d m hm

#print axioms equality_claim

end Mod9Attempt

#print axioms Mod9Attempt.even_eight_to_four
#print axioms Mod9Attempt.firstHit_unique
#print axioms Mod9Attempt.odd_eight_to_eight
#print axioms Mod9Attempt.four_to_two
#print axioms Mod9Attempt.T_two_mul
#print axioms Mod9Attempt.iterate_succ_start
#print axioms Mod9Attempt.iterate_two_pow
#print axioms Mod9Attempt.log2_two_pow_mul
#print axioms Mod9Attempt.firstHit_three
#print axioms Mod9Attempt.equality_three
#print axioms Mod9Attempt.multiple_three_first_odd_hit
#print axioms Mod9Attempt.multiple_three_second_odd_hit
#print axioms Mod9Attempt.multiple_three_second_even_hit

#print axioms Mod9Attempt.multiple_three_second_even_strict

#print axioms Mod9Attempt.multiple_three_second_odd_strict

#print axioms Mod9Attempt.multiple_three_first_odd_value
#print axioms Mod9Attempt.multiple_three_first_odd_equality
#print axioms Mod9Attempt.multiple_three_first_odd_other_strict

#print axioms Mod9Attempt.multiple_three_first_odd_nine_clock

#print axioms Mod9Attempt.multiple_three_first_odd_classification
#print axioms Mod9Attempt.multiple_three_first_odd_exact_iff_nine
#print axioms Mod9Attempt.multiple_three_first_odd_nine_iff_power
#print axioms Mod9Attempt.multiple_three_first_odd_exact_iff_power
#print axioms Mod9Attempt.four_power_sub_one_gives_two_power
#print axioms Mod9Attempt.two_pow_mod_three
#print axioms Mod9Attempt.two_power_multiple_three_gives_four_power
