// Search an additional binary digit of the previous ternary residual.
// Whole-ray comparisons in the established seven-step coordinates.
#include <algorithm>
#include <array>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <vector>
#include <omp.h>
using I=std::int64_t; using W=__int128_t;
constexpr int H[]={0,0,0,1,0,0,1},D[]={0,0,1,-1,0,1,-1};
constexpr int K=36, LIMIT=8;
constexpr I P=3*(I(1)<<34), M=2*P;
void require(bool x){if(!x)throw std::runtime_error("invalid data");}
struct Ray{I a,b;int p;bool operator==(const Ray&x)const{return a==x.a&&b==x.b&&p==x.p;}};
Ray normalized(I c,I d,int ticks){
 I a=6*c,b=6*d;int p=1;
 for(int i=0;i<ticks;++i){
  require(a>0&&a%2==0&&b>0);
  int bit=b%2,m=bit==H[p]?3:1;
  a=m*a/2;b=(m*b+bit)/2;p=(p+1)%7;
 }
 require(a>0&&b>0);return {a,b,p};
}
Ray physical(I c,I d,int ticks){
 I a=6*c,b=6*d-1;int p=1;
 for(int i=0;i<ticks;++i){
  require(a>0&&a%2==0&&b>=H[p]);
  int bit=b%2,m=bit?3:1;
  a=m*a/2;b=(m*b+bit)/2+D[p];p=(p+1)%7;
 }
 require(a>0&&b>=H[p]);return {a,b+1-H[p],p};
}
struct Index{I s,y,r,stride;int l;};
std::vector<Index> index_rows[2];
void init(){
 for(int l:{1,8}){
  I stride=I(1)<<(l-1);
  for(I r=1;r<=stride;++r){
   Ray z=physical(stride,r,l);
   require(z==normalized(stride,r,l)&&z.p==2);
   index_rows[l==1?0:1].push_back({z.a,z.b,r,stride,l});
  }
 }
}
struct Hit{I t=0,c=0,d=0,a=0,b=0;int l=0,p=0;};
Hit solve(I t){
 Ray z=normalized(M,t,K);
 for(const auto& group:index_rows){
  // Short clocks are indexed by all residue representatives. If
  // s divides a and y=b mod s, q=(a/s)v+(b-y)/s gives a partner.
  for(const auto& e:group){
   if(z.a%e.s||z.b<e.y||(z.b-e.y)%e.s)continue;
   W c=W(e.stride)*(z.a/e.s),d=W(e.r)+W(e.stride)*((z.b-e.y)/e.s);
   if(c<=0||c>M||d<=0||d>=t)continue;
   require(physical(M,t,K)==z&&physical(I(c),I(d),e.l)==z&&normalized(I(c),I(d),e.l)==z);
   return {t,I(c),I(d),z.a,z.b,e.l,z.p};
  }
 }
 return {};
}
int main(int argc,char**argv){
 try{
  require(argc==4);init();
  std::ifstream in(argv[1]);require(bool(in));
  std::vector<I> ts;I t;
  while(in>>t){require(t>0&&t<P&&t%128==19);ts.push_back(t);}
  require(in.eof()&&ts.size()==5798843);
  {auto s=ts;std::sort(s.begin(),s.end());require(std::adjacent_find(s.begin(),s.end())==s.end());}
  std::ofstream out(argv[2]),rem(std::string(argv[2])+".remaining");require(bool(out)&&bool(rem));
  constexpr I batch=65536;I nt=I(ts.size()),n=0;std::array<I,K+1> counts{};
  std::vector<std::array<Hit,2>> results(batch);
  int threads=std::stoi(argv[3]);require(threads>=1&&threads<=8);
  for(I s=0;s<nt;s+=batch){
   I end=std::min(s+batch,nt);
   #pragma omp parallel for schedule(static) num_threads(threads)
   for(I i=s;i<end;++i){
    results[i-s][0]=solve(ts[i]);results[i-s][1]=solve(ts[i]+P);
   }
   for(I i=s;i<end;++i)for(int j=0;j<2;++j){
    const auto& h=results[i-s][j];
    if(h.c){++n;++counts[h.l];out<<h.t<<' '<<h.c<<' '<<h.d<<' '<<h.l<<' '<<h.a<<' '<<h.b<<' '<<h.p<<'\n';}
    else rem<<ts[i]+j*P<<'\n';
   }
   if((s/batch)%4==0||end==nt)std::cerr<<"processed "<<2*end<<" accepted "<<n<<'\n';
  }
  out.flush();rem.flush();require(bool(out)&&bool(rem));
  std::cout<<"new "<<n<<" remaining "<<2*nt-n<<" total "<<2*164070469+n<<"/339738624\n";
  for(int l:{1,8})std::cout<<"partner "<<l<<" "<<counts[l]<<'\n';
 }catch(const std::exception&e){std::cerr<<e.what()<<'\n';return 1;}
}
