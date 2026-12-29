/-
Open Collatz #14, PR #178. Standalone partial formalization, Lean 4.24.0.
Run: lean Mask.lean
AI-assisted proof and checking. This file is outside the integrated Lean inventory.

At length p^d, Profile records the weight and a recursively defined cost.
An identical top block repeated p times drops the top order. Otherwise
the cost adds p^d - p^(d-1) and recurses on column sums. DC counts as one
even on an all-zero input; the minimum theorem requires positive weight.
The theorem uses p > 1, length p^(a+v+1), weight p^v*t with p not dividing t.
It minimizes this cost over masks with nonidentical top blocks.
For prime p the paper identifies that test with primitivity and the cost
with the DFT support of a nonzero mask. Those spectral identifications
are NOT formalized here. In particular this is not a DFT theorem for
composite p. The general-length section proves recurrence lemmas under
explicit hypotheses; the cyclotomic cover and support estimates remain open.
-/
import Std
namespace Mask
abbrev Vec := Nat → Nat
def total (f : Vec) : Nat → Nat
| 0 => 0
| k+1 => total f k + f k

theorem constSum (f : Vec) (n b : Nat) (h : ∀ i, i < n → f i = b) :
    total f n = n*b := by
  induction n with
  | zero => simp [total]
  | succ n ih =>
    rw [total, ih (fun i hi => h i (by omega)), h n (by omega), Nat.succ_mul]

def col (p d : Nat) (f : Vec) : Vec := fun i =>
  total (fun j => f (i+p^d*j)) p
def flat (p d : Nat) (f : Vec) : Prop :=
  ∀ i, i < p^d → ∀ j, j < p → f (i+p^d*j) = f i

-- A profile collapses a repeated block without scaling its support.
-- Otherwise retain the top order and continue on column sums.
inductive Profile (p : Nat) : Nat → Vec → Nat → Nat → Prop where
| base (f : Vec) : Profile p 0 f (f 0) 1
| rep {d f w r} : flat p d f → Profile p d f w r →
    Profile p (d+1) f (p*w) r
| split {d f w r} : ¬flat p d f → Profile p d (col p d f) w r →
    Profile p (d+1) f w (p^(d+1)-p^d+r)

variable {p d w r : Nat} {f : Vec}

theorem existsProfile (p d : Nat) (f : Vec) : ∃ w r, Profile p d f w r := by
  induction d generalizing f with
  | zero => exact ⟨_,_,.base f⟩
  | succ d ih =>
    by_cases h : flat p d f
    · obtain ⟨_,_,a⟩ := ih f
      exact ⟨_,_,.rep h a⟩
    · obtain ⟨_,_,a⟩ := ih (col p d f)
      exact ⟨_,_,.split h a⟩

theorem bounds (hp : 1 < p) (h : Profile p d f w r) :
    r ≤ p^d ∧ ∃ k, k ≤ d ∧ p^k ∣ w ∧ p^(d-k) ≤ r := by
  induction h with
  | base f => exact ⟨by simp,0,by simp⟩
  | @rep d f w r _ _ ih =>
    obtain ⟨hr,k,hk,hw,hl⟩ := ih
    refine ⟨Nat.le_trans hr (Nat.pow_le_pow_right (by omega) (by omega)),k+1,by omega,?_,?_⟩
    · rw [Nat.pow_succ, Nat.mul_comm]
      exact Nat.mul_dvd_mul_left p hw
    · simpa using hl
  | @split d f w r _ _ ih =>
    obtain ⟨hr,k,hk,hw,hl⟩ := ih
    have he := Nat.pow_lt_pow_right hp (show d < d+1 by omega)
    refine ⟨by omega,k,by omega,hw,?_⟩
    rw [show d+1-k = d-k+1 by omega, Nat.pow_succ]
    have h1 := Nat.pow_le_pow_right (n:=p) (by omega) (show d-k ≤ d by omega)
    have h2 := Nat.mul_le_mul_right (p-1) h1
    rw [Nat.mul_sub, Nat.mul_sub, Nat.mul_one, Nat.mul_one] at h2
    rw [Nat.pow_succ] at he ⊢
    omega

theorem lower (hp : 1 < p) (h : Profile p (d+1) f w r) (hf : ¬ flat p d f)
    (v : Nat) (hv : ¬ p^(v+1) ∣ w) :
    p^(d+1)-p^d+p^(d-v) ≤ r := by
  cases h with
  | rep he _ => exact False.elim (hf he)
  | split _ ht =>
    obtain ⟨_,k,_,hk,hl⟩ := bounds hp ht
    have hkv : k ≤ v := by
      apply Classical.byContradiction; intro h
      exact hv (Nat.dvd_trans (Nat.pow_dvd_pow p (by omega : v+1 ≤ k)) hk)
    exact Nat.add_le_add_left (Nat.le_trans (Nat.pow_le_pow_right (by omega) (by omega)) hl) _

theorem sumCong (a b : Vec) (n : Nat) (h : ∀ i, i<n → a i=b i) :
    total a n=total b n := by
  induction n with
  | zero => rfl
  | succ n ih => rw [total,total,ih (fun i hi => h i (by omega)),h n (by omega)]

theorem blocks (a : Vec) (m k : Nat) :
    total a (m*k) = total (fun i => total (fun j => a (i+m*j)) k) m := by
  induction k with
  | zero =>
    simp only [Nat.mul_zero,total]; rw [constSum (fun _ => 0) m 0 (fun _ _ => rfl), Nat.mul_zero]
  | succ k ih =>
    rw [Nat.mul_succ]
    have aux (n : Nat) : total a (m*k+n) =
        total a (m*k) + total (fun i => a (i+m*k)) n := by
      induction n with
      | zero => rfl
      | succ n hn => rw [Nat.add_succ,total,hn]; simp only [total, Nat.add_assoc, Nat.add_comm n]
    rw [aux, ih]
    suffices ∀ n, total (fun i => total (fun j => a (i+m*j)) k) n +
        total (fun i => a (i+m*k)) n =
        total (fun i => total (fun j => a (i+m*j)) (k+1)) n from this m
    intro n
    induction n with
    | zero => rfl
    | succ n hn =>
      simp only [total] at *
      omega

theorem mass (h : Profile p d f w r) : total f (p^d) = w := by
  induction h with
  | base f => simp [total]
  | @rep d f w r hf _ ih =>
    rw [Nat.pow_succ,blocks,← ih]
    suffices ∀ n, n≤p^d → total (col p d f) n = p*total f n from this _ (by omega)
    intro n
    induction n with
    | zero => simp [total]
    | succ n hn =>
      intro he
      have e : col p d f n = p*f n := constSum _ _ _ (hf n (by omega))
      rw [total,total,e,hn (by omega),Nat.mul_add]
  | split _ _ ih => rw [Nat.pow_succ,blocks]; exact ih

theorem below (n t : Nat) :
    total (fun j => if j<t then 1 else 0) n = min n t := by
  induction n with
  | zero => simp [total]
  | succ n ih => rw [total,ih]; split <;> omega

def fill (q b : Nat) : Vec := fun i => q + if i<b then 1 else 0

theorem fillSum (q b n : Nat) :
    total (fill q b) n = n*q + min n b := by
  induction n with
  | zero => simp [total]
  | succ n ih =>
    rw [total,ih,Nat.succ_mul]
    unfold fill
    split <;> omega

theorem repeatBound (hp : 1 < p) (a v : Nat) (g u : Vec)
    (hg : ∀ i, i<p^(a+v) → g i = u (i%p^a)) :
    ∃ R, Profile p (a+v) g (p^v * total u (p^a)) R ∧ R ≤ p^a := by
  induction v with
  | zero =>
    obtain ⟨W,R,H⟩ := existsProfile p a g
    have eq : total g (p^a) = total u (p^a) :=
      sumCong _ _ _ (fun i hi => by rw [hg i hi,Nat.mod_eq_of_lt hi])
    rw [←eq,mass H,Nat.pow_zero,Nat.one_mul]
    exact ⟨R,H,(bounds hp H).1⟩
  | succ v ih =>
    change ∀ i, i < p^(a+v+1) → g i = u (i%p^a) at hg
    have hl := Nat.pow_lt_pow_right hp (show a+v < a+v+1 by omega)
    obtain ⟨R,H,hr⟩ := ih (fun i hi => hg i (by omega))
    refine ⟨R,?_,hr⟩
    rw [Nat.pow_succ p v,Nat.mul_comm (p^v),Nat.mul_assoc]
    apply Profile.rep _ H
    intro i hi j hj
    have hj' := Nat.mul_le_mul_left (p^(a+v)) hj
    rw [Nat.mul_succ] at hj'
    have hi' : i+p^(a+v)*j < p^(a+v+1) := by rw [Nat.pow_succ]; omega
    rw [hg _ hi',hg i (by omega),Nat.pow_add p a v,Nat.mul_assoc,
      Nat.add_mul_mod_self_left]

def mask (P L q b : Nat) : Vec :=
  fun i => if i/P < fill q b (i%L) then 1 else 0

theorem attain (hp : 1 < p) (a v t : Nat) (ht : 0<t) (hu : t < p^a*p) :
    ∃ x : Vec, ∃ R, (∀ i, x i ≤ 1) ∧ ¬flat p (a+v) x ∧
      Profile p (a+v+1) x (p^v*t) R ∧ R ≤ p^(a+v+1)-p^(a+v)+p^a := by
  let L := p^a
  let P := p^(a+v)
  let q := t/L
  let b := t%L
  let x := mask P L q b
  have hL : 0<L := Nat.pow_pos (by omega)
  have hP : 0<P := Nat.pow_pos (by omega)
  have hLP : L≤P := Nat.pow_le_pow_right (by omega) (by omega)
  have hq : q<p := Nat.div_lt_of_lt_mul hu
  have hb : b<L := Nat.mod_lt _ hL
  have hv : L*q+b=t := Nat.div_add_mod _ _
  have he (i j : Nat) (hi : i<P) :
      x (i+P*j) = if j<fill q b (i%L) then 1 else 0 := by
    unfold x mask
    rw [Nat.add_mul_div_left _ _ hP,Nat.div_eq_of_lt hi,Nat.zero_add]
    rw [show P = L*p^v from Nat.pow_add p a v,Nat.mul_assoc,Nat.add_mul_mod_self_left]
  have hf : ¬flat p (a+v) x := by
    intro H
    obtain ⟨i,hi,hi'⟩ : ∃ i, i<L ∧ 0<fill q b i ∧ fill q b i<p := by
      by_cases h : q=0
      · rw [h,Nat.mul_zero] at hv
        exact ⟨0,hL,by unfold fill; split <;> omega⟩
      · exact ⟨b,hb,by simp [fill]; exact ⟨Nat.pos_of_ne_zero h,hq⟩⟩
    have e := H i (by omega) (fill q b i) hi'.2
    rw [he i _ (by omega),Nat.mod_eq_of_lt hi,if_neg (Nat.lt_irrefl _)] at e
    have e0 := he i 0 (by omega)
    rw [Nat.mul_zero,Nat.add_zero,Nat.mod_eq_of_lt hi,if_pos hi'.1] at e0
    omega
  have hc (i : Nat) (hi : i<P) : col p (a+v) x i = fill q b (i%L) := by
    have heq := sumCong (fun j => x (i+P*j))
      (fun j => if j<fill q b (i%L) then 1 else 0) p (fun j _ => he i j hi)
    rw [below,Nat.min_eq_right (by unfold fill; split <;> omega)] at heq
    exact heq
  obtain ⟨R,H,hr⟩ := repeatBound hp a v (col p (a+v) x) (fill q b) hc
  have hsum : total (fill q b) (p^a) = t := by
    rw [fillSum,Nat.min_eq_right (by omega)]; exact hv
  rw [hsum] at H
  exact ⟨x,_,fun i => by unfold x mask; split <;> omega,hf,.split hf H,by omega⟩

theorem exactMinimum (hp : 1 < p) (a v t : Nat) (ht : 0<t)
    (hu : t < p^a*p) (hn : ¬ p ∣ t) :
    let W := p^v*t
    let M := p^(a+v+1)-p^(a+v)+p^a
    (∃ x : Vec, (∀ i, x i ≤ 1) ∧ ¬flat p (a+v) x ∧
      total x (p^(a+v+1)) = W ∧ Profile p (a+v+1) x W M) ∧
    (∀ y R, ¬flat p (a+v) y → Profile p (a+v+1) y W R → M ≤ R) := by
  dsimp
  have hv : ¬p^(v+1) ∣ p^v*t := by
    rw [Nat.pow_succ,Nat.mul_dvd_mul_iff_left (Nat.pow_pos (by omega : 0<p))]
    exact hn
  have lo (y R) (hy : ¬flat p (a+v) y) (H : Profile p (a+v+1) y (p^v*t) R) :
      p^(a+v+1)-p^(a+v)+p^a ≤ R := by
    simpa using lower hp H hy v hv
  obtain ⟨x,R,hx,hf,H,hr⟩ := attain hp a v t ht hu
  have hEq := Nat.le_antisymm hr (lo x R hf H)
  exact ⟨⟨x,hx,hf,mass H,hEq ▸ H⟩,lo⟩

#print axioms Mask.exactMinimum
#print axioms Mask.existsProfile
end Mask

namespace Reconstruction
abbrev Signal := Nat → Int
def dot (q x : Signal) (j : Nat) : Nat → Int
| 0 => 0
| i+1 => dot q x j i + q i * x (j+i)

def Recurs (q : Signal) (r : Nat) (x : Signal) : Prop :=
  ∀ j, x (j+r) = -dot q x j r

theorem unique (q x y : Signal) (r : Nat) (hx : Recurs q r x)
    (hy : Recurs q r y) (h : ∀ i, i<r → x i=y i) : x=y := by
  funext n
  induction n using Nat.strongRecOn with
  | ind n ih =>
    by_cases hn : n<r
    · exact h n hn
    let j := n-r
    have he (k : Nat) (hk : k≤r) : dot q x j k = dot q y j k := by
      induction k with
      | zero => rfl
      | succ k hi =>
        rw [dot,dot,hi (by omega),ih (j+k) (by unfold j; omega)]
    conv => lhs; rw [show n=j+r by unfold j; omega,hx,he r (by omega),←hy]
    rw [show j+r=n by unfold j; omega]

-- Monic shift equations are closed under linear combinations of translates.
def applyPoly (c : Signal) (k : Nat) (x : Signal) : Signal :=
  fun j => dot c x j k

theorem periodic (q c x : Signal) (r k n : Nat) (hx : Recurs q r x)
    (factor : ∀ y : Signal, ∀ j,
      applyPoly c k (fun i => y (i+r)+dot q y i r) j = y (j+n)-y j) :
    ∀ j, x (j+n)=x j := by
  intro j
  suffices x (j+n)-x j=0 by omega
  rw [← factor x j]
  unfold applyPoly
  suffices ∀ l, dot c (fun i => x (i+r)+dot q x i r) j l = 0 from this k
  intro l
  induction l with
  | zero => rfl
  | succ l ih => rw [dot,ih,hx]; simp [show ∀ a : Int, -a+a=0 from fun a => by omega]

-- Transfer minimum from a covering family of annihilators to signals.
theorem minTransfer {I : Type} (q : I → Signal) (degree : I → Nat)
    (allowed : Signal → Prop) (support : Signal → Nat)
    (cover : ∀ x, allowed x → ∃ i, Recurs (q i) (degree i) x ∧ degree i = support x)
    (sound : ∀ i x, allowed x → Recurs (q i) (degree i) x → support x ≤ degree i)
    (i : I) (x : Signal) (hx : allowed x) (hr : Recurs (q i) (degree i) x)
    (least : ∀ j y, allowed y → Recurs (q j) (degree j) y → degree i ≤ degree j) :
    support x = degree i ∧ ∀ y, allowed y → support x ≤ support y := by
  have bound (y) (h : allowed y) : degree i ≤ support y := by
    obtain ⟨j,hj,e⟩ := cover y h
    exact e ▸ least j y h hj
  exact ⟨Nat.le_antisymm (sound i x hx hr) (bound x hx),
    fun y hy => Nat.le_trans (sound i x hx hr) (bound y hy)⟩

#print axioms Reconstruction.unique
#print axioms Reconstruction.periodic
#print axioms Reconstruction.minTransfer
end Reconstruction
