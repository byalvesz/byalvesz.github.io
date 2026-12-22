// ─── gpu ───
// Uma única linha de tempo alimenta a prévia e a exportação.
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 bud;
layout(location=1) in vec3 flower;
layout(location=2) in vec3 ink;
layout(location=3) in vec4 info;
layout(location=4) in vec4 extra;
layout(location=5) in float language;
uniform float time,turn,unit,gust;
uniform bool base;
uniform vec4 camera;
uniform vec2 viewport;
out float body;
out vec4 paint;
out vec2 uv;
mat2 rotate(float a){
 return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec3 spiral(float seed,float t,float r){
 float angle=seed*25.+t*2.7;
 return vec3(r*cos(angle),r*sin(angle),
             r*sin(seed*46.+t));
}
void main(){
 float arrival=info.x,part=info.y,id=info.z,u=info.w;
 float v=extra.x,size=extra.y,seed=extra.z,q=extra.w;
 bool word=language>=0.;
 float flight=word?3.35:1.68;
 float age=time-arrival+flight;
 if(age<=0.){gl_Position=vec4(3,3,0,1);gl_PointSize=1.;return;}
 float settle=smoothstep(0.,flight,age);
 float drift=1.-settle;
 vec3 pos=flower;
 float rest=smoothstep(16.,21.,time);
 float motion=1.-.61*rest;
 float sway=motion*(.038*sin(1.42*time)+.023*sin(.7*time));
 if(part==1.){
  float growth=smoothstep(arrival-1.9,arrival+.68,time);
  pos=mix(bud,flower,growth);
  pos.y+=motion*.036*v*sin(time*1.63+id+u);
  pos.z+=motion*.075*v*cos(time*1.13+id*3.+v);
 }
 if(part==2.){
  float start=7.55+id*.145+.6*sin(id*1.8);
  float bloom=smoothstep(start,start+3.65,time);
  pos=mix(bud,flower,bloom);
  pos*=.53+.47*smoothstep(4.8,10.2,time);
  float wave=motion*sin(1.5*time+id*1.73+u*2.+v);
  pos.y+=v*v*(.035*wave+.013*motion*sin(time*2.3+u*4.+id));
  pos.xz*=1.+.044*wave*v;
  pos.xz=rotate(.24*motion*sin(.48*time)+turn)*pos.xz;
  pos.yz=rotate(.38+.56*smoothstep(7.,14.,time)+.048*motion*sin(time*.91))*pos.yz;
  pos+=vec3(.001,.29,-.065);
 }else{
  pos.xz=rotate(turn)*pos.xz;
 }
 pos.x+=sway*clamp((pos.y+1.59)/1.76,0.,1.);
 float pulse=sin(time*2.3+seed*197.);
 vec3 offset=spiral(seed,time*.72+q,1.1+1.8*q);
 offset.y+=1.2*(seed-.5);
 pos+=drift*offset;
 float escape=0.;
 if(!word && q>.981){
  float cycle=fract(time*(.16+.13*seed)+seed);
  escape=pow(sin(3.14159*cycle),4.)*settle;
  pos+=spiral(seed,time*.51,.75-.43*rest)*escape;
 }
 // Um impulso transitório desloca apenas uma fração das sementes.
 if(gust>0. && q<.105 && part==2.){
  float lift=gust*settle*smoothstep(10.,15.,time)*(.4+.6*seed);
  float a=6.283*seed+time*.73;
  pos+=lift*vec3(.21*cos(a),.12+.16*sin(a),.16*sin(a*.74));
  escape+=lift*.52;
 }
 float depth=clamp(1.+.092*pos.z,.7,1.34);
 vec2 pixel=(pos.xy-camera.xy)*camera.z*depth;
 pixel.y+=camera.w;
 float opacity=smoothstep(0.,.48,age)*(.98-.72*drift);
 vec3 col=ink*(.94+.16*motion*pulse+.1*pos.z);
 col=mix(col,vec3(1.,.69,.39),drift*.44+escape*.35);
 float z=-pos.z*.19;
 if(base)z+=.012;
 if(word){
  vec2 corner=vec2((gl_VertexID&1)==0?0.:1.,gl_VertexID<2?0.:1.);
  uv=(vec2(mod(language,10.),floor(language/10.))+corner)*.1;
  float tilt=.34*u+.16*motion*sin(id+time)+drift*(seed-.9)*3.1;
  float width=(.063+.037*seed+.13*drift+.085*escape)*size*camera.z*depth;
  pixel+=rotate(tilt)*((corner-.5)*vec2(width,-width*.225));
  z-=.012;
  opacity=smoothstep(0.,.6,age)*(.97-.31*drift)*(seed>.88?1.:1.-smoothstep(.015,.25,drift));
  col+=.19;
 }
 gl_Position=vec4(pixel*2./viewport,z,1.);
 body=(part==2.?1.:.52)*smoothstep(.84,1.,settle)*(1.-smoothstep(0.,.2,escape));
 gl_PointSize=clamp(unit*(base?mix(1.,8.5,body):size)*depth,1.,85.);
 if(base&&body<.38)gl_Position.x=3.;
 paint=vec4(col,opacity);
}`;
const fragment=`#version 300 es
precision highp float;
in float body;
in vec4 paint;
in vec2 uv;
uniform sampler2D atlas;
uniform bool typography,base;
out vec4 color;
void main(){
 float a;
 if(typography){a=texture(atlas,uv,-.65).a;}
 else{
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  if(r>1.)discard;
  float k=1.-smoothstep(.12,.92,r);
  vec3 rgb=paint.rgb*(base?.285:1.16);
  color=vec4(rgb,paint.a*(base?1.:k));
  return;
 }
 if(a<.08)discard;
 color=vec4(paint.rgb,paint.a*a);
}`;
let program,cloud,letters;
function setup(){
 program=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  let shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader)
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 function geometry(array,instance){
  let vao=gl.createVertexArray();gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(array),gl.STATIC_DRAW);
  let offset=0;
  [3,3,3,4,4,1].forEach((n,i)=>{
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,72,offset);
   gl.vertexAttribDivisor(i,instance);offset+=n*4
  });
  return vao
 }
 cloud=geometry(points,0);letters=geometry(phrases,1);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.enable(gl.DEPTH_TEST)
}
if(gl)setup();
// Contexto independente para codificar sem redimensionar a cena interativa.
function captureGPU(){return {gl,surface,program,cloud,letters}}
function selectGPU(state){({gl,surface,program,cloud,letters}=state)}
let exportGPU;
function renderReel(c,seconds){
 const visible=captureGPU();
 try{
  if(!exportGPU){
   surface=document.createElement('canvas');
   gl=surface.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
   if(!gl)throw Error('Sem memória gráfica para exportar.');
   setup();exportGPU=captureGPU()
  }else selectGPU(exportGPU);
  render(c,seconds,false)
 }finally{selectGPU(visible)}
}
function drawCloud(w,h,time,scale,x,y,offset,turn,gust){
 if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;gl.viewport(0,0,w,h)}
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const uniform=name=>gl.getUniformLocation(program,name);
 gl.uniform2f(uniform('viewport'),w,h);
 gl.uniform4f(uniform('camera'),x,y,scale,offset);
 gl.uniform1f(uniform('gust'),gust);gl.uniform1f(uniform('turn'),turn);gl.uniform1f(uniform('time'),time);
 gl.uniform1f(uniform('unit'),Math.pow(scale/340,.95)*1.21);
 gl.bindVertexArray(cloud);gl.uniform1i(uniform('typography'),0);
 gl.uniform1i(uniform('base'),1);
 gl.drawArrays(gl.POINTS,0,points.length/18);
 gl.uniform1i(uniform('base'),0);
 gl.drawArrays(gl.POINTS,0,points.length/18);
 gl.bindVertexArray(letters);gl.uniform1i(uniform('typography'),1);
 gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,phrases.length/18)
}






