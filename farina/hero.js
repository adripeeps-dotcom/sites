{ // Flour: up to ~200k grains sift down, settle into the name, and get blown about by the cursor.
const cv=document.getElementById('dust'),hero=document.getElementById('hero'),gl=cv.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'high-performance'}),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pr=()=>Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/(hero.offsetHeight-innerHeight)));
if(!gl){document.body.classList.add('nogl','lit')}else{
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
const prog=(v,f,tf)=>{const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,v));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,f));['st','hm','sd'].forEach((n,i)=>gl.bindAttribLocation(P,i,n));if(tf)gl.transformFeedbackVaryings(P,['o'],gl.INTERLEAVED_ATTRIBS);gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw gl.getProgramInfoLog(P);const u={};for(let i=0,n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(P,i).name;u[a]=gl.getUniformLocation(P,a)}return{P,u}};
const N=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y)*2.-1.;}`;
const sim=prog(`in vec4 st;in vec2 hm;in vec4 sd;out vec4 o;uniform float T,dt,pg;uniform vec2 R;uniform vec4 m;${N}
void main(){vec2 p=st.xy,v=st.zw;float dl=.15+sd.x*1.9+hm.x/R.x*.7,a=T-dl;
if(a<0.){o=vec4(hm.x+(sd.y-.5)*70.,-10.-sd.z*90.,0.,240.+260.*sd.w);return;}
float f=smoothstep(0.,1.,clamp((pg*1.5-sd.x*.55)/.8,0.,1.));vec2 t=hm+vec2((sd.y-.5)*170.*f,f*R.y*(1.05+.3*sd.z));vec2 d=t-p;
vec2 w=vec2(n(p*.011+vec2(T*.5,0.)),n(p*.011+vec2(7.,-T*.5)));
if(a<3.2&&d.y>10.){v.y=mix(v.y,330.+330.*sd.w,min(1.,dt*4.));v.x+=(d.x*7.-v.x*3.+w.x*150.)*dt;}
else{if(a<3.2&&v.y>150.)v*=.12;float K=mix(5.,20.,sd.z);v+=(d*K-v*2.*sqrt(K))*dt;v+=w*260.*smoothstep(3.,60.,length(d))*(1.-f)*dt;}
vec2 r=p-m.xy;v+=m.zw*exp(-dot(r,r)/5200.)*(.25+sd.w)*dt*7.;o=vec4(p+v*dt,v);}`,'out vec4 c;void main(){c=vec4(0);}',true);
const drw=prog(`in vec4 st;in vec2 hm;in vec4 sd;uniform vec2 R;uniform float dpr;out float k;void main(){vec2 q=st.xy/R*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);gl_PointSize=dpr*(1.05+1.25*sd.y*sd.y+step(.992,sd.w)*1.6);k=.80+.20*sd.z;}`,
`in float k;out vec4 c;void main(){vec2 r=gl_PointCoord-.5;float a=smoothstep(.5,.28,length(r))*.94;c=vec4(vec3(1.,.968,.91)*k,1.)*a;}`);
const fall=prog(`in vec4 sd;uniform vec2 R;uniform float T,dpr,cx,bw,top,al;out float k;${N}void main(){float l=fract(sd.x+T*(.16+.12*sd.y));float y=mix(-20.,top,l*(.55+.45*l));float x=cx+(sd.z-.5)*bw*mix(.10,.42,l)+n(vec2(sd.w*50.,T*.6+y*.006))*14.;vec2 q=vec2(x,y)/R*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);gl_PointSize=dpr*(1.+2.2*sd.w*sd.w);k=al*smoothstep(0.,.1,l)*smoothstep(1.,.93,l)*(.35+.6*sd.y);}`,
`in float k;out vec4 c;void main(){float a=smoothstep(.5,.2,length(gl_PointCoord-.5))*k;c=vec4(1.,.97,.92,1.)*a;}`);
let n=0,A=[],V=[],TF=[],W=0,H=0,dpr=1,T=0,t0=0,sw=0,fv,cur=0;
const build=()=>{W=cv.clientWidth;H=cv.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;const ph=W<800,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});
x.font='600 200px "Bodoni Moda"';x.letterSpacing='4px';const L='Farina',s=200*W*(ph?.88:.70)/x.measureText(L).width;x.font=`600 ${s}px "Bodoni Moda"`;x.letterSpacing=s*.02+'px';const cap=x.measureText('F').actualBoundingBoxAscent;x.fillText(L,(W-x.measureText(L).width)/2,(ph?H*.2:H*.115)+cap);
const D=x.getImageData(0,0,W,H).data,I=[];for(let i=3,j=0;i<D.length;i+=4,j++)if(D[i]>120)I.push(j);n=Math.min(260000,Math.round(I.length*(ph?2.5:1.95)));
const S=new Float32Array(n*4),h=new Float32Array(n*2),d=new Float32Array(n*4),g=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
for(let i=0;i<n;i++){const j=I[Math.random()*I.length|0],o=Math.random()<.045;let a=j%W+Math.random(),b=(j/W|0)+Math.random();if(o){a+=g()*s*.055;b+=Math.abs(g())*s*.05}h[i*2]=a;h[i*2+1]=b;for(let q=0;q<4;q++)d[i*4+q]=Math.random();S[i*4]=a;S[i*4+1]=T>5||calm?b:-50;}
A.concat(V,TF).length&&(A.forEach(b=>gl.deleteBuffer(b)),V.forEach(b=>gl.deleteVertexArray(b)),TF.forEach(b=>gl.deleteTransformFeedback(b)));A=[];V=[];TF=[];
const buf=(a,u)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,u);A.push(b);return b},s0=buf(S,gl.DYNAMIC_COPY),s1=buf(S,gl.DYNAMIC_COPY),bh=buf(h,gl.STATIC_DRAW),bd=buf(d,gl.STATIC_DRAW);
for(const b of[s0,s1]){const a=gl.createVertexArray();gl.bindVertexArray(a);[[b,0,4],[bh,1,2],[bd,2,4]].forEach(([q,l,z])=>{gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,gl.FLOAT,false,0,0)});V.push(a)}
gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);for(const b of[s1,s0]){const f=gl.createTransformFeedback();gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,f);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,b);TF.push(f)}gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);cur=0};
const M={x:-999,y:-999,vx:0,vy:0,t:0};addEventListener('pointermove',e=>{const q=performance.now(),d=Math.max(8,q-M.t),k=v=>Math.max(-2400,Math.min(2400,v));if(d<120){M.vx=k((e.clientX-M.x)/d*1000);M.vy=k((e.clientY-M.y)/d*1000)}M.x=e.clientX;M.y=e.clientY;M.t=q;M.real=q});
const step=q=>{requestAnimationFrame(step);const r=hero.getBoundingClientRect();document.body.classList.toggle('past',r.top<-innerHeight*.55);if(r.bottom<0||!n){t0=q;return}
if(cv.clientWidth!==W||Math.abs(cv.clientHeight-H)>90)build();const dt=Math.min(.033,(q-t0)/1000||.016);t0=q;T+=calm&&T<9?9:dt;const p=pr();document.body.classList.toggle('lit',T>3&&p<.4);
if(!calm&&q-(M.real||0)>5000&&T>5){sw=(sw+dt/7)%1;const g=sw*7;if(g<1.5){M.x=W*(-.1+g*.8);M.y=H*(.27+.07*Math.sin(g*4));M.vx=520;M.vy=-130+260*Math.cos(g*4)}else M.vx=M.vy=0}
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
gl.useProgram(sim.P);gl.uniform1f(sim.u.T,T);gl.uniform1f(sim.u.dt,dt);gl.uniform1f(sim.u.pg,p);gl.uniform2f(sim.u.R,W,H);gl.uniform4f(sim.u.m,M.x,M.y,M.vx,M.vy);M.vx*=.86;M.vy*=.86;
gl.bindVertexArray(V[cur]);gl.enable(gl.RASTERIZER_DISCARD);gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,TF[cur]);gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,n);gl.endTransformFeedback();gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);gl.disable(gl.RASTERIZER_DISCARD);cur^=1;
gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(V[cur]);
const im=document.querySelector('.dish'),iw=im.clientWidth,ih=im.clientHeight,top=im.offsetTop+ih*.68;gl.useProgram(fall.P);gl.uniform2f(fall.u.R,W,H);gl.uniform1f(fall.u.T,T);gl.uniform1f(fall.u.dpr,dpr);gl.uniform1f(fall.u.cx,W/2+iw*.004);gl.uniform1f(fall.u.bw,iw*.36);gl.uniform1f(fall.u.top,top);gl.uniform1f(fall.u.al,Math.min(1,T/2));gl.drawArrays(gl.POINTS,0,Math.min(n,1500));
gl.useProgram(drw.P);gl.uniform2f(drw.u.R,W,H);gl.uniform1f(drw.u.dpr,dpr);gl.drawArrays(gl.POINTS,0,n)};
Promise.all([document.fonts.load('600 100px "Bodoni Moda"','Farina'),document.querySelector('.dish').decode().catch(()=>{})]).then(()=>{build();requestAnimationFrame(step)});
}}
