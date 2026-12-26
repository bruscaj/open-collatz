#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <map>
#include <string>
#include <vector>
using I = int64_t;
I step(I n){return n%2 ? (3*n+1)/2 : n/2;}
int height(uint32_t w,int p,int i){return (w>>(p-1-i%p))&1;}
I run(uint32_t w,int p,int i,I n){
 for(int j=0;j<p;++j){
  int h=height(w,p,i+j),next=height(w,p,i+j+1);
  n=step(n)+next-h;
  if(n<next) std::abort();
 }
 return n;
}
// Return exact greatest supported positive launch upper bound;
// 0 means no valid reset of [1,1].
int capacity(uint32_t w,int p){
 std::vector<I> b(p);
 for(int i=0;i<p;++i){
  b[i]=run(w,p,i,height(w,p,i));
  if(b[i]>2 || run(w,p,i,1)!=b[i])return 0;
 }
 if(std::count(b.begin(),b.end(),0)==0)return 0;
 for(int i=0;i<p;++i)
  if(step(b[i])+height(w,p,i+1)-height(w,p,i)!=b[(i+1)%p])return 0;
 for(int n=2;n<=(1<<p);++n){
  for(int i=0;i<p;++i)if(run(w,p,i,n)!=b[i])return n-1;
 }
 std::abort();
}
std::string str(uint32_t w,int p){std::string s;for(int i=0;i<p;++i)s+=char('0'+height(w,p,i));return s;}
int main(int argc,char**argv){
 int maxp=argc>1?std::stoi(argv[1]):23;
 if(maxp<2||maxp>25)return 1;
 for(int p=2;p<=maxp;++p){
  uint32_t limit=1u<<p,mask=limit-1;int best=-1;uint32_t witness=0;std::map<int,int> hist;int cnt=0;
  for(uint32_t w=1;w<limit/2;++w){ // canonical nonconstant representative must start at 0
   uint32_t rot=w;bool canonical=true;
   for(int i=1;i<p;++i){rot=((rot<<1)&mask)|(rot>>(p-1));if(rot<=w){canonical=false;break;}}
   if(!canonical)continue;
   ++cnt;int v=capacity(w,p);++hist[v];
   if(v>best){best=v;witness=w;}
  }
  std::cout<<p<<" "<<cnt<<" "<<best<<" "<<hist[best]<<" "<<str(witness,p)<<" ";
  for(auto [k,v]:hist)std::cout<<k<<":"<<v<<",";
  std::cout<<std::endl;
 }
}
