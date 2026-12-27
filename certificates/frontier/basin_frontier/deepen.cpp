#include <algorithm>
#include <array>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <set>
#include <stdexcept>
#include <vector>
using I=std::int64_t; using W=__int128_t;
constexpr int H[]={0,0,0,1,0,0,1},D[]={0,0,1,-1,0,1,-1};
constexpr int K=40;
std::array<W,K+1> pow3;
W offset[K+1][K+1]{};
void req(bool x){if(!x)throw std::runtime_error("invalid certificate");}
struct Ray{I a,b;int p;bool operator==(const Ray&x)const{return a==x.a&&b==x.b&&p==x.p;}};
Ray physical(I c,I d,int k) {
 I a=6*c,b=6*d-1; int p=1;
 for(int i=0;i<k;i++){
  req(a>0 && a%2==0 && b>=H[p]);
  int bit=b%2,m=bit?3:1;
  a=m*a/2;b=(m*b+bit)/2+D[p];p=(p+1)%7;
 }
 req(b>=H[p]);return {a,b+1-H[p],p};
}
Ray normalized(I c,I d,int k) {
 I a=6*c,b=6*d;int p=1;
 for(int i=0;i<k;i++){
  req(a>0&&a%2==0&&b>0);
  int bit=b%2,m=bit==H[p]?3:1;
  a=m*a/2;b=(m*b+bit)/2;p=(p+1)%7;
 }
 req(b>0);return {a,b,p};
}
void init(){
 pow3[0]=1;for(int i=1;i<=K;i++)pow3[i]=3*pow3[i-1];
 for(int i=1;i<=K;i++){
  int h=H[i%7];for(int j=0;j<=i;j++){
   W best=-1;
   if(j<i)best=offset[i-1][j]+(W(1-h)<<(i-1));
   if(j>0)best=std::max(best,3*offset[i-1][j-1]+(W(h)<<(i-1)));
   offset[i][j]=best;
  }
 }
}
// Reconstruct one positive intercept, with the required number of
// multiplier-3 ticks. Use 128-bit arithmetic for the pruning inequality.
I inverse(I y,int l,int j,I t){
 if(j<0||j>l||y<=0)return 0;
 if((W(y)<<l)>6*W(t-1)*pow3[j]+offset[l][j])return 0;
 if(l==0)return y%6==0&&y/6<t?y/6:0;
 int h=H[l%7];
 if(j && (2*y-h)%3==0){
  I d=inverse((2*y-h)/3,l-1,j-1,t);
  if(d)return d;
 }
 if(j<l)return inverse(2*y-(1-h),l-1,j,t);
 return 0;
}
struct Hit{I c,d;int l;};
Hit search(I t,I M,int k,Ray z,int first){
 int e=0;I a=z.a;while(a%3==0){a/=3;++e;}req(a==1);
 // 6*c*3^j=2^l*3^e. Integral c implies j<=e-1,
 // and c=2^(l-1)*3^(e-1-j). No depth-zero partner (odd slope).
 for(int l=first;l<=k;l+=7){
  if(l==0)continue;
  for(int j=std::min(l,e-1);j>=0;j--){
   W c=(W(1)<<(l-1))*pow3[e-1-j];
   if(c>M)break;
   I d=inverse(z.b,l,j,t);
   if(d)return {I(c),d,l};
  }
 }
 return {0,0,0};
}
int main(int argc,char**argv){
 try{
  req(argc==4);int limit=std::stoi(argv[3]);req(limit>=32&&limit<=38);
  init();std::ifstream in(argv[1]);req(bool(in));std::vector<I> res;I x;
  while(in>>x)res.push_back(x);
  req(in.eof());
  req(res.size()==468630&&std::set<I>(res.begin(),res.end()).size()==res.size());
  std::ofstream rows(argv[2]);req(bool(rows));
  for(int k=32;k<=limit;k++){
   I M=I(1)<<(k-1);std::vector<I> next;std::array<I,K+1> counts{};
   I total=0;
   for(I t0:res){
    int children=k==32?1:2;
    for(int bit=0;bit<children;bit++){
     I t=t0+bit*(M/2);req(t>0&&t<M&&t%128==19);
     Ray z=physical(M,t,k);
     // At clock 32 the two shortest clocks 4 and 11 were exhausted.
     int first=(k==32)?18:k%7;
     Hit h=search(t,M,k,z,first);
     ++total;
     if(!h.c){next.push_back(t);continue;}
     req(h.c>0&&h.c<=M&&h.d>0&&h.d<t&&(k-h.l)%7==0);
     req(normalized(M,t,k)==z&&physical(h.c,h.d,h.l)==z&&normalized(h.c,h.d,h.l)==z);
     rows<<k<<' '<<t<<' '<<h.c<<' '<<h.d<<' '<<h.l<<' '<<z.a<<' '<<z.b<<' '<<z.p<<'\n';
     ++counts[h.l];
    }
   }
   req(next.size()<=size_t(total));
   I n=0;for(I c:counts)n+=c;req(n+next.size()==size_t(total));
   std::cout<<"clock "<<k<<" new "<<n<<" remaining "<<next.size()<<" by partner";
   for(int l=0;l<=k;l++)if(counts[l])std::cout<<" "<<l<<":"<<counts[l];
   I domain=6912*(M/(I(1)<<21));
   std::cout<<" total "<<domain-next.size()<<"/"<<domain<<std::endl;
   res.swap(next);if(res.empty())break;
  }
  rows.flush();req(bool(rows));std::ofstream out(std::string(argv[2])+".remaining");
  for(I t:res)out<<t<<'\n';
  out.flush();req(bool(out));
 }catch(const std::exception&e){std::cerr<<e.what()<<'\n';return 1;}
}
