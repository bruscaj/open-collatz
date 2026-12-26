// Exact synchronized root screen, phases 2 -> 2, up to four laps.
// Builds with C++17. Output rows are optional reproducible certificates.
// No source from the previous root verifier is copied.
#include <array>
#include <cstdint>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
using I = std::int64_t;
struct Ray { I a,b; };
struct Pair { Ray x,y; };
struct Stats {
    I visited=0;
    std::array<I,4> raw{}, fresh{};
    I covered=0, boundary=0;
};
std::array<Stats,4> stats;
std::array<std::array<bool,4>,4> shown{};
std::ofstream rows;
bool write_rows=false;
constexpr I H[]={0,0,0,1,0,0,1};
constexpr I D[]={0,0,1,-1,0,1,-1};
constexpr char WORD[]="UUUTUUT";
void need(bool ok, const char* why) { if(!ok) throw std::runtime_error(why); }

// Substitution v=2w+e makes parity independent of w.
// The normalized coordinate is z = n + 1 - H[p].
Ray normalized(Ray t, int e, int p) {
    I b=t.b+e*t.a;
    if(WORD[p]=='U')
        return b%2 ? Ray{t.a,(b+1)/2} : Ray{3*t.a,3*b/2};
    return b%2 ? Ray{3*t.a,(3*b+1)/2} : Ray{t.a,b/2};
}
// Independent signed-physical recurrence, no normalized word used.
Ray physical(Ray t, int e, int p) {
    I b=t.b+e*t.a;
    return b%2 ? Ray{3*t.a,(3*b+1)/2+D[p]} : Ray{t.a,b/2+D[p]};
}
// Whole-ray tests in normalized coordinates; 1=merge, 2=same,
// 3=reversed. The earlier screen allows m=1; new recursive guards
// exclude m=1 even at w=0, per the stricter requested milestone.
int classify(Pair z,I r,I M,bool strict) {
    const auto [a,b]=z.x; const auto [c,d]=z.y;
    if(a==c && b==d) return 1;
    if(c==27*a && d==27*b-22 && a<=M && b<r && b>=(strict?2:1)) return 2;
    if(a==27*c && b==27*d-22 && c<=M && d<r && d>=(strict?2:1)) return 3;
    return 0;
}
// Physical coordinates: x_phys=z-1 at phase 2; partner is 27*x_phys+4.
// The guard m<n translates to b<r-1.
int classify_physical(Pair z,I r,I M,bool strict) {
    const auto [a,b]=z.x; const auto [c,d]=z.y;
    if(a==c && b==d) return 1;
    if(c==27*a && d==27*b+4 && a<=M && b<r-1 && b>=(strict?1:0)) return 2;
    if(a==27*c && b==27*d+4 && c<=M && d<r-1 && d>=(strict?1:0)) return 3;
    return 0;
}
template<bool Physical> void visit(Pair z,int j,I r,bool covered) {
    I M=I{1}<<j;
    int p=(2+j)%7;
    if (j && j%7==0) {
        int l=j/7-1;
        auto& s=stats[l];
        ++s.visited;
        need(z.x.a>0 && z.y.a>0 && z.x.b>=(Physical?0:1) &&
             z.y.b>=(Physical?0:1),"nonpositive endpoint");
        int k=Physical?classify_physical(z,r,M,j>14):classify(z,r,M,j>14);
        int loose=Physical?classify_physical(z,r,M,false):classify(z,r,M,false);
        if(j>14 && loose && !k) ++s.boundary;
        ++s.raw[k];
        // Preserve exactly the old one-lap guard, even if other types exist.
        if(j==7 && k) {
            need(k==2 && r==120 && z.x.a==27 &&
                 z.x.b==(Physical?25:26),"old seven-tick screen mismatch");
        }
        if(k && !covered) {
            ++s.fresh[k];
            covered=true;
            I b=z.x.b+(Physical?1:0), d=z.y.b+(Physical?1:0);
            if(write_rows)
                rows<<j<<' '<<r<<' '<<k<<' '<<z.x.a<<' '<<b<<' '<<z.y.a<<' '<<d<<'\n';
            if(!shown[l][k]) {
                shown[l][k]=true;
                std::cout<<"example "<<j<<" "<<r<<" "<<k<<" "
                         <<z.x.a<<" "<<b<<" "<<z.y.a<<" "<<d<<"\n";
            }
        }
        if(covered) ++s.covered;
    }
    if(j==28) return;
    for(int e=0;e<2;++e) {
        Pair q;
        if constexpr(Physical) {
            q={physical(z.x,e,p),physical(z.y,e,p)};
            // Safety in physical coordinates for whole rays.
            need(q.x.b>=H[(p+1)%7] && q.y.b>=H[(p+1)%7],"unsafe physical state");
        } else {
            q={normalized(z.x,e,p),normalized(z.y,e,p)};
            need(q.x.b>=1 && q.y.b>=1,"nonpositive normalized state");
        }
        visit<Physical>(q,j+1,r+e*M,covered);
    }
}
int main(int argc,char**argv) {
    try {
        if(argc<2||argc>3) throw std::runtime_error("usage: screen normalized|physical [rows.txt]");
        std::string mode=argv[1];
        if(argc==3) { rows.open(argv[2]); need(bool(rows),"cannot open rows"); write_rows=true; }
        if(mode=="normalized") visit<false>({{1,1},{27,5}},0,1,false);
        else if(mode=="physical") visit<true>({{1,0},{27,4}},0,1,false);
        else throw std::runtime_error("invalid mode");
        if(write_rows) { rows.flush(); need(bool(rows),"rows write failed"); }
        need(stats[0].raw[2]==1 && stats[0].covered==1,"baseline lap one");
        need(stats[1].raw[1]==206 && stats[1].raw[2]+stats[1].raw[3]==38 &&
             stats[1].covered==371,"baseline lap two");
        for(int i=0;i<4;++i) {
            I M=I{1}<<(7*(i+1)); auto s=stats[i];
            need(s.visited==M && s.raw[0]+s.raw[1]+s.raw[2]+s.raw[3]==M,"incomplete partition");
            I prior=i?128*stats[i-1].covered:0;
            need(s.covered==prior+s.fresh[1]+s.fresh[2]+s.fresh[3],"union mismatch");
            std::cout<<"ticks "<<7*(i+1)<<" modulus "<<M
              <<" raw_merge "<<s.raw[1]<<" raw_same "<<s.raw[2]<<" raw_reverse "<<s.raw[3]
              <<" new_merge "<<s.fresh[1]<<" new_same "<<s.fresh[2]<<" new_reverse "<<s.fresh[3]
              <<" covered "<<s.covered<<" remaining "<<M-s.covered
              <<" excluded_m1 "<<s.boundary<<"\n";
        }
        std::cout<<"PASS exact synchronized screen; universal residual remains open\n";
    } catch(const std::exception& e) { std::cerr<<e.what()<<"\n"; return 1; }
}
