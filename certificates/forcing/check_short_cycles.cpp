// Exact census of one-lap cycles of primitive mixed height words, p=2..20.
// Bit j of a word is its chronological height h_j (0=U, 1=T).
// Two independently evaluated dynamics, with full canonical fixed-seed comparison.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

using I = std::uint64_t;
using Mark = std::pair<I, bool>;  // normalized phase-zero seed, physical positivity
using Rows = std::vector<std::vector<Mark>>;
constexpr int LIMIT = 20;

void require(bool value, const char* message) {
    if (!value) {
        std::cerr << message << '\n';
        std::exit(1);
    }
}

std::string bits(unsigned w, int p) {
    std::string s;
    for (int j = 0; j < p; ++j) s += ((w >> j) & 1) ? '1' : '0';
    return s;
}

unsigned rotate(unsigned w, int p, int j) {
    return (w >> j) | ((w & ((1u << j)-1)) << (p-j));
}

bool canonical(unsigned w, int p) {
    for (int j = 1; j < p; ++j)
        if (rotate(w, p, j) <= w) return false;
    return true;  // strict least rotation, hence primitive
}

I pow3(int k) {
    I a = 1;
    while (k--) a *= 3;
    return a;
}

// Universal phase-zero bound from the explicit sum of intercept weights.
I analytic_bound(int p) {
    const I S = I{1} << p;
    I H = 0;
    for (int k=0; k<=p && pow3(k)<S; ++k) {
        I b=0;
        for (int j=0; j<p; ++j)
            b += (I{1}<<j)*pow3(std::min(k,p-1-j));
        H=std::max(H,b/(S-pow3(k)));
    }
    return H;
}

// Alternative bound: maximize intercepts by a dynamic recurrence on grow count,
// allowing each intercept bit to be one, even if a chosen word cannot realize it.
I dynamic_bound(int p) {
    std::array<I,LIMIT+1> m{};
    for (int j=0; j<p; ++j) {
        auto next=m;
        for (int k=0; k<=j+1; ++k) {
            I best=0;
            if (k<=j) best=m[k];
            if (k>0) best=std::max(best,3*m[k-1]);
            next[k]=best+(I{1}<<j);
        }
        m=next;
    }
    I H=0;
    const I S=I{1}<<p;
    for (int k=0; k<=p && pow3(k)<S; ++k)
        H=std::max(H,m[k]/(S-pow3(k)));
    return H;
}

// Method A: branch over both normalized maps from every bounded positive root.
// If current z > root*2^remaining, even all shrinking steps cannot close.
void walk(int p,int j,I z,I root,unsigned w,bool pos,
          const std::vector<bool>& keep,Rows& rows) {
    if (j==p) {
        if (z==root && keep[w]) rows[w].emplace_back(root,pos);
        return;
    }
    if (z>root*(I{1}<<(p-j))) return;
    const I u=(z&1)?(z+1)/2:3*z/2;
    const I t=(z&1)?(3*z+1)/2:z/2;
    walk(p,j+1,u,root,w,pos && z>1,keep,rows);
    walk(p,j+1,t,root,w|(1u<<j),pos,keep,rows);
}

// Method B: independently enumerate all height masks and identify the primitive
// rotation representative by explicit repeated rotations. Replay the physical
// shortcut with signed impulses, not the U/T formulas or the DFS pruning.
bool independent_canonical(unsigned w,int p) {
    const unsigned mask=(1u<<p)-1;
    unsigned v=w;
    for (int j=1;j<p;++j) {
        v=((v<<1)&mask)|(v>>(p-1));
        if (v<=w) return false;
    }
    return true;
}

std::vector<Mark> physical(unsigned w,int p,I H) {
    std::array<int,LIMIT> h{},d{};
    for (int j=0;j<p;++j) h[j]=(w>>j)&1;
    for (int j=0;j<p;++j) d[j]=h[(j+1)%p]-h[j];
    require(std::find(h.begin(),h.begin()+p,0)!=h.begin()+p &&
            std::find(h.begin(),h.begin()+p,1)!=h.begin()+p,
            "not mixed");
    int sum=0;
    for (int j=0;j<p;++j) sum+=d[j];
    require(sum==0,"not conservative");
    // The derived nonzero impulses must alternate cyclically.
    int first=0,last=0;
    for (int j=0;j<p;++j) if (d[j]) {
        if (!first) first=d[j]; else require(last!=d[j],"illegal impulses");
        last=d[j];
    }
    require(first && first!=last,"illegal cyclic adjacency");
    std::vector<Mark> rows;
    for (I z=1;z<=H;++z) {
        const std::int64_t start=static_cast<std::int64_t>(z)-1+h[0];
        std::int64_t n=start;
        bool pos=n>0;
        for (int j=0;j<p;++j) {
            n=(n%2==0?n/2:(3*n+1)/2)+d[j];
            require(n>=h[(j+1)%p],"unsafe physical path");
            pos=pos && n>0;
        }
        if (n==start) rows.emplace_back(z,pos);
    }
    return rows;
}

int main() {
    // Expected extrema, taken from the first exact census (p=2..20).
    constexpr int expected[]{1,1,2,6,2,2,8,2,5,3,3,4,3,4,8,4,5,4,5};
    constexpr int expected_strict[]{1,0,1,5,1,2,8,2,3,2,3,4,2,3,7,3,4,3,4};
    std::array<int,9> first{},first_strict{};
    I total_necklaces=0,total_pairs=0,total_strict_pairs=0;
    for (int p=2;p<=LIMIT;++p) {
        const unsigned S=1u<<p;
        const I H=analytic_bound(p);
        require(H==dynamic_bound(p),"bound disagreement");
        std::vector<bool> keep(S,false);
        Rows a(S);
        for (unsigned w=1;w<S-1;++w) keep[w]=canonical(w,p);
        for (I root=1;root<=H;++root) walk(p,0,root,root,0,true,keep,a);
        std::vector<I> hist(1),strict_hist(1);
        int mx=0,strict_mx=0;
        unsigned witness=0,strict_witness=0;
        I necklaces=0;
        for (unsigned w=1;w<S-1;++w) {
            require(keep[w]==independent_canonical(w,p),"rotation disagreement");
            if (!keep[w]) continue;
            const auto b=physical(w,p,H);
            require(a[w]==b,"full fixed-seed/positivity disagreement");
            ++necklaces;
            const int c=static_cast<int>(b.size());
            const int cp=static_cast<int>(std::count_if(b.begin(),b.end(),
                                     [](const Mark& r){return r.second;}));
            total_pairs+=c; total_strict_pairs+=cp;
            if (c>mx) {mx=c;witness=w;}
            if (cp>strict_mx) {strict_mx=cp;strict_witness=w;}
            if (c>=static_cast<int>(hist.size())) hist.resize(c+1);
            if (cp>=static_cast<int>(strict_hist.size())) strict_hist.resize(cp+1);
            ++hist[c]; ++strict_hist[cp];
        }
        // All rotations of a primitive height word are distinct; every
        // nonconstant primitive word occurs in exactly one canonical orbit.
        // Invert 2^p = sum_{d|p} (# binary primitive words of length d).
        std::vector<I> primitive(p+1);
        for (int d=1;d<=p;++d) {
            primitive[d]=I{1}<<d;
            for (int e=1;e<d;++e) if (d%e==0) primitive[d]-=primitive[e];
        }
        const I expected_words=primitive[p];
        require(necklaces*p==expected_words,"incomplete primitive-word census");
        require(mx==expected[p-2] && strict_mx==expected_strict[p-2],"maximum mismatch");
        for (int k=1;k<=8;++k) {
            if (!first[k] && mx>=k) first[k]=p;
            if (!first_strict[k] && strict_mx>=k) first_strict[k]=p;
        }
        total_necklaces+=necklaces;
        std::cout<<"p="<<p<<" bound="<<H<<" necklaces="<<necklaces
                 <<" max="<<mx<<" strict="<<strict_mx
                 <<" h="<<(mx?bits(witness,p):"none")
                 <<" strict_h="<<(strict_mx?bits(strict_witness,p):"none")
                 <<" hist=";
        for (I n:hist) std::cout<<n<<',';
        std::cout<<" strict_hist=";
        for (I n:strict_hist) std::cout<<n<<',';
        std::cout<<" roots=";
        for (auto [z,pos]:a[witness]) std::cout<<z<<(pos?"P":"Z")<<',';
        std::cout<<" strict_roots=";
        for (auto [z,pos]:a[strict_witness]) if (pos) std::cout<<z<<',';
        std::cout<<std::endl;
    }
    require(total_necklaces==111011 && total_pairs==115081 && total_strict_pairs==50906,
            "aggregate mismatch");
    std::cout<<"necklaces="<<total_necklaces<<" cycle_pairs="<<total_pairs
             <<" strict_pairs="<<total_strict_pairs<<"\nfirst_at_least=";
    for(int k=1;k<=8;++k)std::cout<<first[k]<<',';
    std::cout<<"\nfirst_strict_at_least=";
    for(int k=1;k<=8;++k)std::cout<<first_strict[k]<<',';
    std::cout<<'\n';
}
