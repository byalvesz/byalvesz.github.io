const $=s=>document.querySelector(s),screenCanvas=$('#screen'),ctx=screenCanvas.getContext('2d',{alpha:false});
let surface=document.createElement('canvas'),gl=surface.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true});
const {sin,cos,PI,pow,abs,min,max}=Math,tau=2*PI,clamp=(x,l=0,h=1)=>max(l,min(h,x)),mix=(a,b,t)=>a+(b-a)*t;
function ease(a,b,t){let x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
let seed=463;function rng(){seed=seed*16807%2147483647;return seed/2147483647}
let dust=Array.from({length:320},()=>[rng(),rng(),rng(),rng()*tau,rng()]);

