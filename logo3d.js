// Logo TM chrome 3D: xoay chậm, bốn mảnh cánh khép mở, phản chiếu tính theo thời gian thực. Kéo để tự xoay.
window.startLogo=(cv,still)=>{
const G=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});if(!G||!window.LOGO)return false;
const L=window.LOGO,D=.085,VS=`attribute vec3 p;attribute vec3 n;attribute float f;uniform mat4 M;uniform mat3 R;uniform vec2 S;varying vec3 vn,vp;varying vec2 uv;varying float vf,pz;uniform vec4 B;uniform mat3 Q;varying vec3 q0,q1,q2;
void main(){vec4 w=M*vec4(p,1.);vp=w.xyz;vn=R*n;q0=R[0];q1=R[1];q2=R[2];vf=f;pz=p.z/.085;uv=(p.xy-B.xy)/(B.zw-B.xy);float z=5.2-w.z;gl_Position=vec4(w.xy*S,(z-5.)*z/4.,z);}`,
FS=`precision highp float;varying vec3 vn,vp,q0,q1,q2;varying vec2 uv;varying float vf,pz;uniform sampler2D T;uniform float t;
vec3 env(vec3 r){float w=.10*sin(r.x*3.2+t*.7)+.05*sin(r.x*7.-t*.9+r.z*4.),y=r.y+w;
 vec3 c=mix(mix(vec3(.80,.82,.88),vec3(.02,.02,.03),smoothstep(0.,-.62,y)),mix(vec3(.015,.017,.024),vec3(.93,.95,1.),smoothstep(.03,.5,y)),smoothstep(-.022,.022,y));
 float a=atan(r.x,r.z);c+=1.1*smoothstep(.13,.0,abs(sin(a*1.5+t*.35))-.02)*smoothstep(-.7,.2,r.y);
 c*=.72+.28*smoothstep(-.2,.9,r.z);
 c+=vec3(1.,.06,.13)*1.35*pow(max(dot(r,normalize(vec3(-.95,-.1+.3*sin(t*.5),.3))),0.),13.);
 c+=vec3(.08,.26,1.)*1.5*pow(max(dot(r,normalize(vec3(.95,.05+.3*cos(t*.43),.3))),0.),13.);
 return c;}
void main(){vec3 n;if(abs(vf)>.5){vec3 m=texture2D(T,vec2(uv.x,1.-uv.y)).xyz*2.0079-1.0079;m.xy+=vec2((uv.x-.5)*.16,(uv.y-.5)*.78);m.z*=sign(vf);n=normalize(q0*m.x+q1*m.y+q2*m.z);}else n=normalize(vn+q2*pz*.6);
 vec3 v=normalize(vec3(0.,0.,5.2)-vp),r=reflect(-v,n);vec3 c=env(r);float fr=pow(1.-max(dot(n,v),0.),4.);c=mix(c*vec3(.93,.95,1.),vec3(1.),fr*.35);
 c=c/(1.+max(c-1.,0.)*.55);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.88)),1.);}`;
const P=G.createProgram();for(const[k,s]of[[G.VERTEX_SHADER,VS],[G.FRAGMENT_SHADER,FS]]){const h=G.createShader(k);G.shaderSource(h,s);G.compileShader(h);if(!G.getShaderParameter(h,G.COMPILE_STATUS)){console.warn(G.getShaderInfoLog(h));return false}G.attachShader(P,h)}
G.linkProgram(P);if(!G.getProgramParameter(P,G.LINK_STATUS)){console.warn(G.getProgramInfoLog(P));return false}G.useProgram(P);
/* Dựng khối: mặt trước, mặt sau, thành bên */
const parts=L.parts.map(q=>{const V=[],put=(x,y,z,n,f)=>V.push(x,y,z,...n,f),v=q.v;
 for(const s of[1,-1])for(let i=0;i<q.t.length;i+=3)for(const j of[0,1,2])put(v[q.t[i+j]*2],v[q.t[i+j]*2+1],s*D,[0,0,s],s);
 let a=0;for(const e of q.e){const n=e-a,at=i=>[v[(a+(i+n)%n)*2],v[(a+(i+n)%n)*2+1]];let area=0;for(let i=0;i<n;i++){const[x,y]=at(i),[X,Y]=at(i+1);area+=x*Y-X*y}const sg=(area>0?1:-1)*(a?-1:1);
  const nr=i=>{const[x,y]=at(i),[X,Y]=at(i+1),l=Math.hypot(X-x,Y-y)||1;return[sg*(Y-y)/l,-sg*(X-x)/l]},mix=(g,h)=>{if(g[0]*h[0]+g[1]*h[1]<.75)return[...g,0];const x=g[0]+h[0],y=g[1]+h[1],l=Math.hypot(x,y);return[x/l,y/l,0]};
  for(let i=0;i<n;i++){const A=at(i),B=at(i+1),g=nr(i),na=mix(g,nr(i-1+n)),nb=mix(g,nr(i+1));put(...A,D,na,0);put(...A,-D,na,0);put(...B,D,nb,0);put(...B,D,nb,0);put(...A,-D,na,0);put(...B,-D,nb,0)}a=e}
 const xs=v.filter((_,i)=>!(i%2)),lo=Math.min(...xs),hi=Math.max(...xs),b=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,b);G.bufferData(G.ARRAY_BUFFER,new Float32Array(V),G.STATIC_DRAW);
 return{b,n:V.length/7,side:hi<-.12?-1:lo>.12?1:0,hinge:hi<-.12?hi:lo,far:Math.abs(lo+hi)/2>.8}});
const U=n=>G.getUniformLocation(P,n),A=['p','n','f'].map(n=>G.getAttribLocation(P,n));A.forEach(i=>G.enableVertexAttribArray(i));G.enable(G.DEPTH_TEST);G.uniform4fv(U('B'),L.box);
const uM=U('M'),uR=U('R'),uS=U('S'),ut=U('t');
let ready=false;const im=new Image();im.onload=()=>{G.bindTexture(G.TEXTURE_2D,G.createTexture());G.texImage2D(G.TEXTURE_2D,0,G.RGB,G.RGB,G.UNSIGNED_BYTE,im);for(const[k,v]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,k,v);ready=true;cv.dataset.on=1;api.draw(0)};im.src=L.normal;
let mx=0,my=0,sx=0,sy=0,drag=0,vel=0,spin=0,px=0,seen=true,last=0,T0=0;
const api={draw(t){if(!ready)return;const r=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=w*r|0||cv.height!=h*r|0){cv.width=w*r;cv.height=h*r}G.viewport(0,0,cv.width,cv.height);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
  sx+=(mx-sx)*.06;sy+=(my-sy)*.06;if(!drag){spin+=vel;vel*=.95;spin*=vel*vel<1e-6?.985:1}
  const c=t/11%1,yaw=2*Math.PI*(c-Math.sin(2*Math.PI*c)/(2*Math.PI)*.86)+spin+sx*.35,pit=.06*Math.sin(t*.6)+sy*.22,fl=still?0:Math.pow(Math.sin(t*Math.PI/5.5),2);
  G.uniform1f(ut,t);const a=w/h,k=Math.min(.74,.66*a);G.uniform2f(uS,k/a*5.2,k*5.2);
  const mul=(X,Y)=>{const o=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)o.push(X[i]*Y[j*3]+X[3+i]*Y[j*3+1]+X[6+i]*Y[j*3+2]);return o},ry=q=>{const c=Math.cos(q),s=Math.sin(q);return[c,0,-s,0,1,0,s,0,c]},rx=q=>{const c=Math.cos(q),s=Math.sin(q);return[1,0,0,0,c,s,0,-s,c]};
  const W=mul(rx(pit),ry(yaw));
  for(const p of parts){const g=p.side*fl*(p.far?1.05:.8),F=ry(g),R=mul(W,F),h=p.hinge,o=p.side?[h-F[0]*h,0,-F[2]*h]:[0,0,0],d=i=>W[i]*o[0]+W[3+i]*o[1]+W[6+i]*o[2];
   G.uniformMatrix3fv(uR,false,R);G.uniformMatrix4fv(uM,false,[R[0],R[1],R[2],0,R[3],R[4],R[5],0,R[6],R[7],R[8],0,d(0),d(1),d(2),1]);
   G.bindBuffer(G.ARRAY_BUFFER,p.b);G.vertexAttribPointer(A[0],3,G.FLOAT,false,28,0);G.vertexAttribPointer(A[1],3,G.FLOAT,false,28,12);G.vertexAttribPointer(A[2],1,G.FLOAT,false,28,24);G.drawArrays(G.TRIANGLES,0,p.n)}}};
addEventListener('pointermove',e=>{if(drag){vel=(e.clientX-px)*.006;spin+=vel;px=e.clientX}else if(e.pointerType=='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}if(still)api.draw(0)},{passive:true});
cv.addEventListener('pointerdown',e=>{drag=1;px=e.clientX;vel=0});for(const x of['pointerup','pointercancel'])addEventListener(x,()=>drag=0);
const eye=new IntersectionObserver(e=>seen=e[0].isIntersecting);eye.observe(cv);
if(still)addEventListener('resize',()=>api.draw(0));else{const f=n=>{if(seen&&!document.hidden){T0+=Math.min(.05,(n-last)/1000);api.draw(T0)}last=n;requestAnimationFrame(f)};requestAnimationFrame(f)}
window.__logo=api;return true};
