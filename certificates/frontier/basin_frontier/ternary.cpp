// Ternary refinement of residual affine rays at source clock 35.
// BASE is the preceding binary modulus; the new modulus is 3*BASE.
// This search uses strict d<t; q is reserved and always zero.
// Compile with g++ -std=c++17 -O3 -Wall -Wextra -Werror -fopenmp.
#include <algorithm>
#include <array>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <vector>
#include <omp.h>
using I=std::int64_t;using W=__int128_t;
constexpr int H[]={0,0,0,1,0,0,1},D[]={0,0,1,-1,0,1,-1};
constexpr int CYCLE[]={1,1,1,1,2,3,2};
constexpr int K=35, CAP=4096, BOUND=8;
constexpr I BASE=I(1)<<34, M=3*BASE;
std::array<W,K+1> pow3;
W offset[K+1][K+1]{};
void need(bool ok){if(!ok)throw std::runtime_error("invalid certificate");}
struct Ray {I a,b;int p;bool operator==(const Ray& x)const{return a==x.a&&b==x.b&&p==x.p;}};
Ray normalized(I c,I d,int ticks){
 I a=6*c,b=6*d;int p=1;
 for(int i=0;i<ticks;i++){
  need(a>0&&a%2==0&&b>0);
  int bit=b%2,m=bit==H[p]?3:1;
  a=m*a/2;b=(m*b+bit)/2;p=(p+1)%7;
 }
 need(b>0);return {a,b,p};
}
Ray physical(I c,I d,int ticks){
 I a=6*c,b=6*d-1;int p=1;
 for(int i=0;i<ticks;i++){
  need(a>0&&a%2==0&&b>=H[p]);
  int bit=b%2,m=bit?3:1;
  a=m*a/2;b=(m*b+bit)/2+D[p];p=(p+1)%7;
 }
 need(b>=H[p]);return {a,b+1-H[p],p};
}
void init(){
 pow3[0]=1;
 for(int i=1;i<=K;i++)pow3[i]=3*pow3[i-1];
 for(int i=1;i<=K;i++){
  int h=H[i%7];
  for(int j=0;j<=i;j++){
   W best=-1;
   if(j<i)best=offset[i-1][j]+(W(1-h)<<(i-1));
   if(j>0)best=std::max(best,3*offset[i-1][j-1]+(W(h)<<(i-1)));
   offset[i][j]=best;
  }
 }
}
// The input bound is inclusive. Use W for intermediates, and reject
// no path except by exact positivity, integrality, grow count or bound.
I inverse(W y,int l,int j,I maxd){
 if(j<0||j>l||y<=0)return 0;
 if((y<<l)>6*W(maxd)*pow3[j]+offset[l][j])return 0;
 if(l==0)return y%6==0&&y/6<=maxd?I(y/6):0;
 int h=H[l%7];
 if(j&&(2*y-h)%3==0){I d=inverse((2*y-h)/3,l-1,j-1,maxd);if(d)return d;}
 if(j<l)return inverse(2*y-(1-h),l-1,j,maxd);
 return 0;
}
// Retained helper from the unsuccessful finite-exception experiment.
// In this ternary pass q is identically zero, so it is never called.
// Return first target hit time, or -1 on cap/overflow guard.
int capture(I t){
 W z=6*W(t);int p=1;
 for(int i=0;i<=CAP;i++){
  if(z==CYCLE[p])return i;
  if(z<=0||z>(W(1)<<120))return -1;
  int bit=int(z%2),m=bit==H[p]?3:1;
  z=(m*z+bit)/2;p=(p+1)%7;
 }
 return -1;
}
struct Result{I c=0,d=0,a=0,b=0;int l=0,p=0,q=0;std::array<int,BOUND> clocks{};};
Result solve(I t){
 Ray z=normalized(M,t,K);
 int e=0;I a=z.a;while(a%3==0){a/=3;++e;}need(a==1);
 for(int l=7;l<=K;l+=7){
  for(int j=std::min(l,e-1);j>=0;j--){
   W c0=(W(1)<<(l-1))*pow3[e-1-j];
   if(c0>M)break; // slopes above the source slope cannot certify descent
   I c=I(c0);
   I d=inverse(z.b,l,j,t-1);
   if(!d)continue;
   int q=0;
   need(q>=0&&q<=BOUND&&d>0&&c>0&&c<=M);
   need(W(c)*q+d<W(M)*q+t);
   if(q)need(W(c)*(q-1)+d>=W(M)*(q-1)+t);
   Result hit;hit.c=c;hit.d=d;hit.a=z.a;hit.b=z.b;hit.l=l;hit.p=z.p;hit.q=q;
   bool ok=true;
   for(int v=0;v<q;v++){
    hit.clocks[v]=capture(t+M*v);
    if(hit.clocks[v]<0){ok=false;break;}
   }
   if(!ok)continue;
   need(physical(M,t,K)==z&&physical(c,d,l)==z&&normalized(c,d,l)==z);
   return hit;
  }
 }
 return {};
}
int main(int argc,char**argv){
 try{
  need(argc==4);init();std::ifstream in(argv[1]);need(bool(in));
  std::vector<I> ts;I t;
  while(in>>t){need(t>0&&t<BASE&&t%128==19);for(int r=0;r<3;r++)ts.push_back(t+r*BASE);}
  need(in.eof()&&ts.size()==8705148);auto sorted=ts;std::sort(sorted.begin(),sorted.end());need(std::adjacent_find(sorted.begin(),sorted.end())==sorted.end());
  std::vector<Result> results(65536);
  int threads=std::stoi(argv[3]);need(threads>=1&&threads<=8);
  // Batches provide deterministic row order and useful progress.
  constexpr I batch=65536;I nt=I(ts.size());
  std::ofstream rows(argv[2]),rem(std::string(argv[2])+".remaining");need(bool(rows)&&bool(rem));
  std::array<I,BOUND+1> counts{};std::array<I,K+1> clocks{};I done=0,accepted=0;
  for(I start=0;start<nt;start+=batch){
   I end=std::min(start+batch,nt);
   #pragma omp parallel for num_threads(threads) schedule(dynamic,64)
   for(I i=start;i<end;i++)results[i-start]=solve(ts[i]);
   for(I i=start;i<end;i++){
    const auto& h=results[i-start];I r=ts[i];
    if(h.c){
     ++accepted;++counts[h.q];++clocks[h.l];
     rows<<r<<' '<<h.c<<' '<<h.d<<' '<<h.l<<' '<<h.a<<' '<<h.b<<' '<<h.p<<' '<<h.q;
     for(int v=0;v<h.q;v++)rows<<' '<<h.clocks[v];
     rows<<'\n';
    }else rem<<r<<'\n';
   }
   done=end;
   if((start/batch)%4==0||done==nt)std::cerr<<"processed "<<done<<" accepted "<<accepted<<'\n';
  }
  rows.flush();rem.flush();need(bool(rows)&&bool(rem));
  std::cout<<"new "<<accepted<<" remaining "<<nt-accepted<<" total "<<3*53721388+accepted<<"/169869312\n";
  for(int q=0;q<=BOUND;q++)std::cout<<"boundary "<<q<<" "<<counts[q]<<'\n';
  for(int l=7;l<=K;l+=7)std::cout<<"partner "<<l<<" "<<clocks[l]<<'\n';
  std::cout<<"PASS both affine replays and strict rank for every emitted row\n";
 }catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 1;}
}
