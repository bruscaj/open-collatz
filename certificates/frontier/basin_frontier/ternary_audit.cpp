// Independent certificate verifier; no inverse search or normalized iteration.
#include <algorithm>
#include <array>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <tuple>
#include <vector>
using I=std::int64_t;
using W=__int128_t;
constexpr I BASE=I(1)<<34, M=3*BASE;
void check(bool x){if(!x)throw std::runtime_error("bad certificate or partition");}
using State=std::tuple<W,W,int>;
State replay(I slope,I start,int ticks){
  constexpr int h[7]={0,0,0,1,0,0,1}, delta[7]={0,0,1,-1,0,1,-1};
  W x=W(6)*slope,y=W(6)*start-1;
  int p=1;
  for(int i=0;i<ticks;++i){
    check(x>0 && x%2==0 && y>=h[p]);
    if(y%2==0){x/=2;y/=2;}
    else{x=(3*x)/2;y=(3*y+1)/2;}
    y+=delta[p]; p=(p+1)%7;
  }
  check(x>0 && y>=h[p]);
  return {x,y+1-h[p],p};
}
int main(int argc,char**argv){
 try{
  check(argc==4);
  std::ifstream parents(argv[1]);check(bool(parents));
  std::vector<I> ts;I t;
  while(parents>>t){check(t>0&&t<BASE&&t%128==19);ts.push_back(t);}
  check(parents.eof()&&ts.size()==2901716);
  std::sort(ts.begin(),ts.end());
  check(std::adjacent_find(ts.begin(),ts.end())==ts.end());
  // One bit per child, keyed by parent residue and ternary digit.
  std::vector<unsigned char> seen(ts.size(),0);
  auto mark=[&](I r){
    check(r>0&&r<M);
    I u=r%BASE,j=r/BASE;
    auto it=std::lower_bound(ts.begin(),ts.end(),u);
    check(it!=ts.end()&&*it==u&&j>=0&&j<3);
    auto& mask=seen[it-ts.begin()];
    check(!(mask&(1<<j)));mask|=1<<j;
  };
  std::ifstream rows(argv[2]);check(bool(rows));
  I c,d,a,b;int l,p,q;
  std::array<I,36> clocks{};I accepted=0,rem=0;
  while(rows>>t){
    check(bool(rows>>c>>d>>l>>a>>b>>p>>q));
    check(0<c&&c<=M&&0<d&&d<t&&l>0&&l<=35&&(35-l)%7==0&&q==0);
    mark(t);
    State end{W(a),W(b),p};
    check(replay(M,t,35)==end&&replay(c,d,l)==end);
    ++accepted;++clocks[l];
  }
  check(rows.eof());
  std::ifstream remaining(argv[3]);check(bool(remaining));
  while(remaining>>t){mark(t);++rem;}
  check(remaining.eof()&&std::all_of(seen.begin(),seen.end(),[](auto x){return x==7;}));
  check(accepted+rem==3*I(ts.size()));
  std::cout<<"AUDIT accepted "<<accepted<<" remaining "<<rem<<" coverage "<<3*53721388+accepted<<"/169869312\n";
  for(int i=1;i<=35;++i)if(clocks[i])std::cout<<"partner "<<i<<" "<<clocks[i]<<"\n";
  std::cout<<"PASS physical affine replay and exact disjoint partition\n";
 }catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 1;}
}
