// Independent forward-residue census for the (1,0,-1) forcing.
// Output: G odd_count formulas min_offset max_offset; R odd_count residue count.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <limits>
#include <vector>

using I = std::int64_t;
constexpr I S = I{1} << 24;
constexpr int O = 8;
constexpr std::array<I, 3> word{1, 0, -1};

void require(bool condition) {
    if (!condition) {
        std::cerr << "census invariant failed\n";
        std::exit(1);
    }
}
I mod(I x, I d) { return (x % d + d) % d; }

int main() {
    std::array<I, O+1> d{}, inv{}, formulas{}, lo{}, hi{};
    std::array<std::vector<I>, O+1> counts;
    d[0] = 1;
    for (int o = 0; o <= O; ++o) {
        if (o) d[o] = 3*d[o-1];
        counts[o].resize(3*d[o]);
        lo[o] = std::numeric_limits<I>::max();
        hi[o] = std::numeric_limits<I>::min();
        // At d=1 the unique residue is zero.
        while (mod(S*inv[o], d[o]) != mod(1, d[o])) ++inv[o];
    }
    for (I r = 0; r < S; ++r) {
        I y = r;
        int o = 0;
        for (int j = 0; j < 24; ++j) {
            require(y >= (j%3 != 0));
            const I odd = y % 2;
            o += static_cast<int>(odd);
            y = (odd ? (3*y+1)/2 : y/2) + word[j%3];
        }
        require(y >= 0);
        if (o > O) continue;
        // Bound the retained rows before multiplying: signed operations fit.
        require(y < (I{1} << 29));
        const I c = d[o]*r - S*y;
        require(34*(S-d[o])+c > 0 && c+d[o] <= S);
        ++formulas[o];
        lo[o] = std::min(lo[o], c);
        hi[o] = std::max(hi[o], c);
        const I parent_class = mod(-c*inv[o], d[o]);
        for (I t = 0; t < 3; ++t) {
            const I p = parent_class+t*d[o];
            const I n = S*p+c;
            require(n%d[o] == 0);
            if (p%3 && (n/d[o])%3) ++counts[o][p];
        }
    }
    I choose = 1;
    for (int o = 0; o <= O; ++o) {
        require(formulas[o] == choose);
        std::cout << "G " << o << ' ' << formulas[o] << ' ' << lo[o]
                  << ' ' << hi[o] << '\n';
        for (I r = 1; r < 3*d[o]; ++r)
            if (r%3) std::cout << "R " << o << ' ' << r << ' ' << counts[o][r] << '\n';
        choose = choose*(24-o)/(o+1);
    }
}
