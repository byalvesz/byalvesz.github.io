// ─── botanica ───
// Dois estados por semente. Nenhuma superfície sólida é desenhada.
const points=[],phrases=[];
function particle(start,end,ink,arrival,part,id,u,v,size,word=false){
 const a=word?phrases:points;
 a.push(...start,...end,...ink,arrival,part,id,u,v,size,rng(),rng(),word?(a.length/18)%100:-1)
}
function stem(v){
 return [.115*sin(v*5.7)-.10*(1-v)+.063,-1.47+1.76*v,.068*sin(5*v)]
}
for(let i=0;i<4600;i++){
 const v=rng(),a=rng()*tau,r=(.012+.017*v)*(.8+.2*rng());
 let [x,y,z]=stem(v),p=[x+r*cos(a),y,z+r*sin(a)],l=.5+.5*cos(a+2.2);
 particle(p,p,[.08+.53*l*l,.29+.64*l,.23+.39*l],1.85+v*3.35+rng()*.34,0,0,0,v,1.6+rng()*1.4,false)
}
function leaf(base,side,width,rise,depth,index){
 const [x,y,z]=stem(base);
 for(let k=0;k<4300;k++){
  let v=rng(),u=rng()*2-1;
  if(k%11===0)u*=.03;
  if(k%9===0)u=Math.sign(u);
  let b=u*(.16+.009*sin(112*v))*pow(sin(PI*v),.87);
  let vein=abs(u)<.045||abs(u)>.96||cos(37*v-abs(u)*5)>.91;
  let mid=rise*v+.135*sin(PI*v);
  let end=[x+side*(width*v-.54*b),y+mid+b*.88,z+depth*v+.6*b-.13*abs(u)*sin(PI*v)];
  let light=(vein?.8:.18+.45*rng())*(.7+.3*v)+.1*u;
  let ink=[.012+.46*light*light,.12+.71*light,.09+.42*light];
  particle([x,y+.05*v,z],end,ink,2.32+base*3.1+v*1.28+rng()*.75,1,index,u,v,1.25+rng()*1.4,k%64===0)
 }
}
leaf(.31,1,.63,.31,.22,1);leaf(.44,-1,.81,.395,.03,2);
leaf(.565,1,.76,.402,-.09,3);leaf(.62,-1,.44,.36,-.22,4);
function petal(id,layer,angle,radius,height,span,count){
 for(let k=0;k<count;k++){
  let u=2*rng()-1,v=Math.sqrt(rng());
  if(k%6===0)v=1-.019*rng();
  if(k%32===0)u=Math.sign(u)*(.97+.03*rng());
  const edge=u*u,tip=pow(v,5),ruffle=.047*sin(5*u+id)+.021*sin(10*u+id*3)+.011*cos(17*u-id);
  let a=angle+span*u*(.52+.48*sin(v*2.17))+.52*(1-v)+.14*u*u;
  let r=radius*(.035+.685*sin(1.53*v)+.28*tip)*(1-.34*edge)+tip*ruffle*.52;
  let y=height*(1-pow(1-v,1.68))-.253*edge*v+tip*(ruffle-.135*radius)+.064*sin(u*4+id)*v*v;
  let end=[r*sin(a),y,r*cos(a)];
  let b=a+.75*(1-v)+.16*id,rb=(.17+.16*radius)*sin(v*2.48)*(.98-.16*edge);
  let bud=[rb*sin(b),v*(.91+.06*sin(id*5))-.16*edge*v,rb*cos(b)];
  let rim=pow(v,14)+.47*pow(edge,13),lit=.18+.69*v+.13*sin(id*4+u*4);
  let glint=rng()>.982,shade=(.25+.73*rng())*lit;
  let ink=[.17+.92*shade+1.15*rim,.008+.063*shade+.50*rim,.05+.19*shade+.39*rim];
  if(glint)ink=[1,.47+rim*.4,.33+rim*.38];
  let arrival=4.75+(6-layer)*.43+v*1.52+rng()*1.7+.35*sin(id*2.4);
  let word=k%73===1;
  if(word)ink=[1,.52+.31*rng(),.49+.27*rng()];
  particle(bud,end,ink,arrival,2,id,u,v,word?1.3+rng():1.35+rng()*1.65,word)
 }
}
let number=0;
for(let [layer,[n,r,h,span,count]] of [
 [5,1.035,.67,.92,4300],[6,.91,.84,.82,3450],[5,.73,.94,.99,2850],
 [5,.56,1.025,1.01,2170],[4,.38,1.09,1.25,1550],[4,.245,1.115,1.32,990],[3,.125,1.13,1.51,640]
].entries()){
 for(let j=0;j<n;j++){
  let a=j*tau/n+layer*2.39+.23;
  petal(number++,layer,a,r*(1+.052*sin(number*12)),h+.045*cos(number*4),span,count)
 }
}
// Atlas de frases individuais. Cada instância pode viajar sozinha.
const atlas=document.createElement('canvas');atlas.width=3200;atlas.height=720;
const pen=atlas.getContext('2d');pen.textAlign='center';pen.textBaseline='middle';pen.fillStyle='white';
words.forEach(([,s],i)=>{
 pen.font='italic 39px Georgia, "Segoe UI", serif';
 pen.fillText(s,160+i%10*320,34+72*Math.floor(i/10),309)
});




