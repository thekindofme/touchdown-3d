import{An as k,G as te,Lt as ce,M as oa,Ot as i,P as a,Q as o,Rn as s,Sn as c,St as l,U as u,V as d,W as f,Wn as p,Wt as S,b as h,c as g,cr as _,gt as v,h as y,ht as b,lr as x,m,o as C,s as w,sr as T,vt as E,z,zn as O}from"./three.core-C3HKBKAl.js";var e=[{id:`hero`,title:`The webcast camera`,t:-3.6,position:[151.16,6.53,93.07],target:[4.51,64.51,6.28],lens:20.25,roll:-.81,fstop:5.6,shutter:.002,exposure:14.05,look:{balance:[.96,1,1.03],color:1.3,contrast:1.25}},{id:`burn`,title:`From beyond the pad's edge`,t:-2.6,position:[33,1.5,90],target:[-13,27,0],lens:25,fstop:8,shutter:.001,exposure:14.4,look:{balance:[.97,1,1.03],color:1.15}},{id:`contact`,title:`Weight on the legs`,t:.4,position:[151.16,6.53,93.07],target:[-4,20,2],lens:52,roll:-.8,fstop:5.6,shutter:.002,exposure:14.05,look:{balance:[.96,1,1.03],color:1.3,contrast:1.25}},{id:`wide`,title:`From the roof of the Vehicle Assembly Building`,t:-2.75,position:[-10603,149,-11057],target:[-55,24,-85],lens:1500,fstop:8,shutter:.001,exposure:14.8,look:{balance:[.86,.98,1.31],shimmer:22}},{id:`unfilmed`,title:`Over the western yard, towards the sea`,t:-1.6,position:[-430,62,95],target:[-95,24,-105],lens:26,fstop:8,shutter:.001,exposure:14.2,look:{balance:[.97,1,1.03],color:1.15}},{id:`after`,title:`Quiet on the apron`,t:40,position:[62,1.7,-66],target:[-30,17,-10],lens:24,fstop:11,shutter:.001,exposure:14.8,look:{balance:[.97,1,1.03],color:1.1}}],A={note:`t relative to each booster own contact; accel upward m/s2, linear between knots; made by tools/fit_motion.py`,gap:2.262,knots:[-60,-56,-52,-48,-44,-40,-37,-34,-32,-30,-27,-24,-21,-18,-15,-12,-10,-8,-6.5,-5,-4,-3,-2,-1,0],boosters:[{id:`lz1`,accel:[33.534,30.6235,27.305,22.4661,16.0983,10.6804,7.1319,5.0312,7.0725,10.8095,12.6672,12.8865,11.6164,9.9647,9.9081,10.7541,10.211,7.8955,5.8928,5.7657,6.1814,5.9997,4.4669,4.5027,4.183],contactSpeed:1.793},{id:`lz2`,accel:[33.534,30.6235,27.305,22.4661,16.0983,10.6805,7.1316,5.031,7.0749,10.8121,12.6598,12.8717,11.6479,10.0312,9.599,10.3785,11.5666,9.8968,5.6774,3.9057,6.3658,7.2316,3.9293,2.193,3.8861],contactSpeed:1.435}]},j=9.81,M=Math.PI/180,ee=.5,t=[[-60,12],[-32,11],[-20,10.5],[-13.4,9.9],[-11.2,8.8],[-9.5,8.4],[-8.5,8.3],[-7.5,7],[-6.6,4.7],[-5.6,3.3],[-5,2.9],[-4.1,1.6],[-3.5,.9],[-2.3,.2],[0,0]],N=27*M,P={lz1:[[-60,3200],[-45,1500],[-32,640],[-20,200],[-13,58],[-10,23],[-8.5,12.5],[-7.15,6.2],[-6.21,3],[-5.28,.8],[-4.4,.4],[-2.5,.2],[0,0]],lz2:[[-60,3150],[-45,1460],[-32,610],[-20,180],[-13,45],[-9.9,16],[-8.5,7.5],[-7.07,3.9],[-5.9,2.4],[-4.5,1.1],[-3,.4],[0,0]]},F=[-8.7,-5.7],I=[.12,.6],L=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),R=(e,t,n)=>{let r=L((n-e)/(t-e));return r*r*(3-2*r)};function ne(e){let t=e.length,n=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]),r=e.map((e,r)=>r===0||r===t-1?0:(n(r-1)+n(r))/2);return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;e[i+1][0]<n;)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a;return(1+2*o)*(1-o)**2*e[i][1]+o*(1-o)**2*a*r[i]+o*o*(3-2*o)*e[i+1][1]+o*o*(o-1)*a*r[i+1]}}var re=ne(t.map(([e,t])=>[e,t*M]));function ie({accel:e,contactSpeed:t}){let n=A.knots,r=n.map(()=>({v:t,h:0})),i=(t,i)=>{let a=(e[t]-e[t-1])/(n[t]-n[t-1]);return{v:r[t].v+e[t]*i-a*i*i/2,h:r[t].h+r[t].v*i+e[t]*i*i/2-a*i**3/6,a:e[t]-a*i}};for(let e=n.length-1;e>0;e--)r[e-1]=i(e,n[e]-n[e-1]);return e=>{if(e>=0)return{h:0,v:0,a:0};let t=Math.max(e,n[0]),r=n.length-1;for(;r>1&&n[r-1]>t;)r--;let a=i(r,n[r]-t);return e<n[0]?{...a,h:a.h+a.v*(n[0]-e)}:a}}var ae={lz1:{x:0,z:0,off:[-4,1.5]},lz2:{x:-197.3,z:-222.4,off:[14.9,-1.7]}},D=A.boosters.map((e,t)=>{let n=ie(e),r=ne(P[e.id]),i=ae[e.id],a=t===0?0:A.gap,o=[Math.sin(N),-Math.cos(N)];return{id:e.id,contact:a,state:function(t){let s=t-a,{h:c,v:l,a:u}=n(s),d=ee*.5/e.contactSpeed,f=s<=0?0:ee*(.5*(1-Math.exp(-s/d))+.5*R(.35,1.4,s)),p=r(s),S=(r(s-.01)-r(s+.01))/.02,h=re(s),g=R(-32.4,-31,s)*(1-R(I[0],I[1],s)),_=Math.min(.6*l*l*10.5*.9/27e3,12);return{s,tilt:h,lean:o,speed:l,position:[i.x+i.off[0]+o[0]*p,2.6+c-f,i.z+i.off[1]+o[1]*p],velocity:[-o[0]*S,s<0?-l:0,-o[1]*S],axis:[Math.sin(h)*o[0],Math.cos(h),Math.sin(h)*o[1]],legs:function(e){let t=L((e-F[0])/(F[1]-F[0]));return R(0,.12,t)*(1-(1-t)**2.2)}(s),throttle:g*L((u+j-_)/28.7,.4,1)}}}}),oe=[0,0,0],se=(e,t,n,r,i)=>({id:e,kind:t,position:n,direction:[0,1,0],velocity:oe,throttle:r,params:i}),n={air:{tempC:23.9,humidity:69},reflectors:[{id:`hangar`,position:[-412,5,3],area:520}]},B=1.83,le=40.7,V={r:1.95,y:1.75},ue=8.9,de=Math.PI/2-.012,et=Math.asin(-(V.y+2.6)/ue),H={r:1.8,y:6.2},tt=ue*.955,nt=Math.PI/2,rt=[45,135,225,315].map(e=>e*Math.PI/180),it=(e,t=96)=>new o(e.map(([e,t])=>new T(e,t)),t);function at(){let e=[];for(let t=0;t<=14;t++){let n=t/14;e.push([.46-.34*n**1.7,n*1.05])}return it([...e,[.13,1.25]],40)}function U(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=new g;for(let[e,r]of[[`position`,3],[`normal`,3],[`uv`,2]]){let i=new Float32Array(t.reduce((t,n)=>t+n.attributes[e].array.length,0)),a=0;for(let n of t)i.set(n.attributes[e].array,a),a+=n.attributes[e].array.length;n.setAttribute(e,new w(i,r))}return n}var ot=451,st=4,W=[-197,-223.2],ct=12742e3,lt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ut=`
  varying vec3 vPlace;
  uniform sampler2D tNear, tSite, tFar, tDetail, tRelief, tMarks;
  uniform vec4 uBurn[2];
  uniform float uTime;
  float hash21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) { return 0.5 * noise2(p) + 0.25 * noise2(p * 2.03 + 7.1) + 0.15 * noise2(p * 4.1 + 3.7) + 0.1 * noise2(p * 8.3 + 1.3); }
  // Scanned surfaces, brightness about 1: x dry grass, y graded earth, z crushed limestone, w worn concrete.
  // Two copies at different turns and sizes take over from each other in patches, so no repeat shows.
  const mat2 TURN = mat2(0.29, -0.957, 0.957, 0.29);
  vec4 bright(vec4 d) { return vec4(d.rgb * 2.0, d.a * 4.0 - 2.0); }
  float patchy(vec2 p, float size) { return smoothstep(0.42, 0.58, noise2(p / size * 0.83 + 0.21 * size)); }
  vec4 scan(vec2 p, float size) { return bright(mix(texture2D(tDetail, p / size), texture2D(tDetail, TURN * p / (size * 1.31) + 0.37), patchy(p, size))); }
  // Which way the limestone leans, for the same two copies.
  vec2 leaning(vec2 p, float size) {
    vec2 a = texture2D(tRelief, p / size).xy * 2.0 - 1.0, b = (texture2D(tRelief, TURN * p / (size * 1.31) + 0.37).xy * 2.0 - 1.0) * TURN;
    return mix(a, b, patchy(p, size));
  }
  float within(float d) { return clamp(0.5 - d / max(fwidth(d), 1e-4), 0.0, 1.0); }
  float band(float r, float a, float b) { return within(max(a - r, r - b)); }
  vec2 markAt(vec2 p) {
    vec2 uv = vec2((p.x + 14.0) / 54.0, (-p.y + 10.0) / 26.0);
    vec2 m = texture2D(tMarks, uv).rg;
    return uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ? vec2(0.0) : m;
  }
  // Slabs poured in strips, none quite the colour of the next.
  float slabs(vec2 p, vec2 size) {
    vec2 c = p / size; c.y += 0.5 * mod(floor(c.x), 2.0);
    vec2 f = abs(fract(c) - 0.5) * size, w = max(fwidth(p), vec2(0.02));
    vec2 joint = smoothstep(size * 0.5 - 0.02 - w, size * 0.5, f) * min(vec2(1.0), 0.03 / w);
    return (0.93 + 0.12 * hash21(floor(c))) * (1.0 - 0.35 * max(joint.x, joint.y));
  }
  // Where an engine has stood over the pad: paint gone and concrete bared in the middle, soot dragged outwards.
  void scorch(inout vec3 c, vec2 p, vec4 burn, vec3 concrete) {
    vec2 q = p - burn.xy; float r = length(q), a = atan(q.y, q.x);
    float ragged = r + 3.2 * (fbm(p * 0.55) - 0.5) + 1.4 * (fbm(p * vec2(2.6, 0.5)) - 0.5);
    float rays = 0.5 + 0.5 * fbm(vec2(a * 9.0, r * 0.06));
    c = mix(c, c * mix(vec3(1.0), vec3(0.32, 0.3, 0.29), rays), burn.z * 0.85 * smoothstep(26.0, 6.0, r + 7.0 * rays));
    c = mix(c, concrete * (0.72 + 0.4 * fbm(p * 1.7)), burn.z * smoothstep(6.4, 3.6, ragged));
  }
  float gWater, gGrass, gBump; vec2 gLean = vec2(0.0);
`,dt=`
  vec2 P = vPlace.xz;
  vec4 nearC = texture2D(tNear, vec2(P.x + 900.0, 900.0 - P.y) / 1800.0);
  vec4 farC = texture2D(tFar, vec2(P.x + 13500.0, 4500.0 - P.y) / 18000.0);
  vec2 inSite = min(P - vec2(-455.1, -330.0), vec2(159.3, 284.4) - P);
  float onSite = smoothstep(0.0, 25.0, min(inSite.x, inSite.y));
  nearC = mix(nearC, texture2D(tSite, vec2(P.x + 455.1, 284.4 - P.y) / 614.4), onSite);
  float edge = smoothstep(790.0, 885.0, max(abs(P.x), abs(P.y)) + 40.0 * (noise2(P * 0.02) - 0.5));
  if (P.x < -13400.0 || P.y < -13400.0) farC = vec4(0.065, 0.066, 0.04, 1.0);
  if (P.y > 4400.0 || P.x > 4400.0) farC = vec4(0.02, 0.05, 0.055, 0.5);
  vec4 base = mix(nearC, farC, edge);
  gWater = clamp((1.0 - base.a) * 2.0, 0.0, 1.0);
  vec3 c = base.rgb;
  // The survey's sea is a patchwork of flights: past the surf it gives way to one colour, greener inshore.
  float shore = dot(P, vec2(0.93, -0.36)) - 300.0;
  if (P.x > -900.0) c = mix(c, mix(vec3(0.045, 0.125, 0.115), vec3(0.022, 0.060, 0.082), smoothstep(150.0, 1500.0, shore)), gWater * smoothstep(60.0, 260.0, shore));
  float dry = smoothstep(0.02, 0.4, (c.r + c.g - 2.0 * c.b) / (c.r + c.g + 0.02));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  gGrass = dry * smoothstep(0.34, 0.2, lum) * (1.0 - gWater);
  vec2 P2 = mat2(0.8, 0.6, -0.6, 0.8) * P;
  vec4 d1 = scan(P, 2.0), d2 = scan(P2, 7.3), d3 = scan(P2, 20.0);
  float shallow = smoothstep(0.30, 0.05, abs(normalize(cameraPosition - vPlace).y)), ragged = fbm(P * 0.22) - 0.5 + 0.35 * (fbm(P * 1.3) - 0.5);
  float tuft = fbm(P * 1.15) * 0.6 + fbm(P2 * 0.31) * 0.4;
  // Seen along the ground, painted patches stretch into streaks: there the standing tufts do the work.
  // The survey itself carries the tufts wherever it is fine enough.
  float grass = mix(1.0, d1.x, 0.85) * mix(1.0, d2.x, 0.6 - 0.3 * shallow) * mix(mix(0.28 + 0.75 * smoothstep(0.25, 0.7, tuft), 0.62 + 0.3 * tuft, onSite), 0.62, 0.8 * shallow);
  float sandy = mix(1.0, d1.z, 0.7) * mix(1.0, d2.z, 0.35) * mix(1.0, d3.y, 0.45);
  float lush = texture2D(tRelief, P2 / 2.7).b * 0.5 + texture2D(tRelief, P / 11.0).b * 0.5;
  gBump = gGrass * grass * 0.035;
  gLean = (1.0 - gGrass) * (1.0 - gWater) * (0.9 * leaning(P, 2.0) + 0.5 * leaning(P2, 7.3));
  // The yard being graded that winter: damp brown earth turned up in bands and tracks.
  float yard = smoothstep(0.0, 14.0, min(min(P.x + 385.0, -175.0 - P.x), min(P.y - 12.0, 158.0 - P.y)) + 9.0 * ragged) * (1.0 - gGrass);
  float turned = smoothstep(0.30, 0.72, fbm(vec2(dot(P, vec2(0.86, 0.5)) * 0.012, dot(P, vec2(-0.5, 0.86)) * 0.05) + 5.0) + 0.25 * ragged);
  c = mix(c, vec3(0.215, 0.175, 0.13) * mix(1.0, d3.y, 0.6), yard * (0.22 + 0.42 * turned));
  c *= mix(vec3(sandy), grass * mix(vec3(1.10, 1.0, 0.86), vec3(0.84, 1.04, 0.74), smoothstep(0.3, 0.7, lush)), gGrass);

  float r1 = length(P); vec2 Q = P - vec2(${W[0]}, ${W[1]}); float r2 = length(Q);
  vec3 pale = vec3(0.47, 0.455, 0.42);
  // LZ-1: compacted apron, dark painted disc, white rim, broken yellow ring.
  if (r1 < 100.0) {
    float wheel = 0.94 + 0.12 * fbm(vec2(r1 * 1.3, atan(P.y, P.x) * 3.0));
    vec3 apron = mix(c / sandy, vec3(0.33, 0.30, 0.245), 0.35) * mix(1.0, d1.z, 0.85) * mix(1.0, d2.z, 0.45) * wheel;
    float loose = smoothstep(44.0, 62.0, r1) * within(r1 - 98.4);
    // Two wheel tracks round the pad, pressed darker and smoother, and older ones crossing at every angle.
    float track = max(band(r1, 71.2, 71.6), band(r1, 73.0, 73.4)) * (0.4 + 0.6 * noise2(P * 0.4)); apron *= 1.0 - 0.22 * track;
    apron *= mix(1.0, scan(P, 34.0).y, 0.40) * vec3(0.90, 0.88, 0.86);
    // Old spills, sand blown into sheets, and turf creeping in over the rim.
    float stain = smoothstep(0.95, 0.6, scan(P2, 47.0).y) * smoothstep(0.42, 0.62, fbm(P * 0.055 + 11.0));
    apron = mix(apron, apron * vec3(0.66, 0.54, 0.44), 0.7 * stain);
    apron = mix(apron, vec3(0.50, 0.455, 0.36), 0.42 * smoothstep(0.5, 0.72, fbm(vec2(dot(P, vec2(0.95, 0.3)) * 0.03, dot(P, vec2(-0.3, 0.95)) * 0.11))));
    // NASA's films: red-brown sand trailed in thin drifts over a flat grey apron, thickest beside the mounds.
    float trail = fbm(vec2(dot(P, vec2(0.80, 0.60)) * 0.045, dot(P, vec2(-0.60, 0.80)) * 0.30) + 17.0) + 0.22 * (d1.y - 1.0) + 0.3 * (d2.y - 1.0);
    float mound = 1e3; for (int i = 0; i < 4; i++) mound = min(mound, length(P - (i == 0 ? vec2(-43.0, -48.0) : i == 1 ? vec2(39.0, -49.0) : i == 2 ? vec2(-47.0, 46.0) : vec2(37.0, 47.0))));
    apron = mix(apron, vec3(0.235, 0.150, 0.092) * mix(1.0, d1.y, 0.6), 0.72 * smoothstep(0.60, 0.78, trail + 0.26 * smoothstep(17.0, 4.0, mound)));
    c = mix(c, apron, within(r1 - 98.0 + 3.4 * ragged));
    gLean = (0.22 + 0.30 * loose) * (0.8 * leaning(P, 2.0) + 0.6 * leaning(P2, 7.3)) * (1.0 - 0.6 * track) * step(43.05, r1);
    float cement = mix(scan(P, 5.0).w, scan(P2, 14.0).w, 0.45);
    float slab = slabs(P, vec2(6.1, 6.1));
    vec3 paint = vec3(0.045, 0.045, 0.052) * (0.8 + 0.5 * fbm(P * 0.35)) * slab * cement;
    float dusty = smoothstep(0.35, 0.75, fbm(P * 0.12 + 3.0)) * 0.10 + 0.10 * smoothstep(0.95, 1.25, cement);
    paint = mix(paint, vec3(0.3, 0.27, 0.22), dusty);
    vec3 white = vec3(0.66, 0.655, 0.63) * mix(0.82, 1.0, fbm(P * 0.9)) * mix(1.0, slab, 0.4);
    float gap = min(abs(P.x), abs(P.y));
    vec3 disc = mix(paint, mix(vec3(0.46, 0.37, 0.16), paint * 3.0, 0.55 * smoothstep(0.4, 0.7, fbm(P * 0.5 + 9.0)) + 0.3 * dusty) * mix(0.8, 1.05, fbm(P * 1.1)), band(r1, 24.0, 26.8) * within(1.25 - gap));
    vec2 m = markAt(P); float worn = smoothstep(0.78, 1.06, 0.7 * cement + 0.6 * fbm(P * 0.75 + 31.0)); // paint scoured by exhaust and tyres
    disc = mix(disc, white, max(m.r, m.g) * mix(0.30, 0.88, worn));
    disc = mix(disc, white, within(max(40.4 + 0.25 * ragged - r1, r1 - 44.0)) * mix(0.45, 0.95, worn));
    // Landings before this one: soot dragged outwards in rays, thin by the rim.
    { float a = atan(P.y, P.x), rays = fbm(vec2(a * 7.0 + 3.0, r1 * 0.05)); disc *= 1.0 - 0.45 * smoothstep(0.35, 0.7, rays) * smoothstep(38.0, 6.0, r1); }
    scorch(disc, P, uBurn[0], pale * slab);
    // Sand lies thinly over the paint, most near the rim, and hides it in places.
    float drift = smoothstep(0.42, 0.7, fbm(P * 0.16 + 21.0) + 0.30 * smoothstep(33.0, 44.0, r1) - 0.08);
    disc = mix(disc, vec3(0.40, 0.36, 0.29), 0.5 * drift);
    c = mix(c, disc, within(r1 - 43.05 + 0.7 * ragged));
    gGrass *= 1.0 - within(r1 - 98.0 + 3.4 * ragged); gBump *= 0.15;
  }
  if (r2 < 72.0) {
    vec3 verge = mix(c, c * 0.55, band(r2, 63.2, 67.5));
    c = mix(verge, vec3(0.38, 0.35, 0.285) * mix(1.0, d1.z, 0.85) * mix(1.0, d3.y, 0.3) * (0.94 + 0.12 * fbm(vec2(r2 * 1.1, 2.0 * atan(Q.y, Q.x)))), within(r2 - 62.8 + 2.4 * ragged));
    float slab = slabs(Q, vec2(6.0, 30.0));
    vec3 disc = vec3(0.60, 0.595, 0.575) * slab * mix(1.0, mix(scan(Q, 5.0).w, scan(P2, 14.0).w, 0.4), 0.6);
    vec2 m = markAt(Q); disc = mix(disc, vec3(0.035, 0.065, 0.24), m.r); disc = mix(disc, vec3(0.30, 0.31, 0.32), m.g);
    disc *= 1.0 - 0.16 * smoothstep(0.48, 0.7, fbm(Q * 0.09 + 4.0)); disc = mix(disc, vec3(0.44, 0.40, 0.32), 0.4 * smoothstep(0.5, 0.75, fbm(Q * 0.18) + 0.2 * smoothstep(34.0, 43.0, r2)));
    scorch(disc, Q, uBurn[1], pale * slab);
    c = mix(c, disc, within(r2 - 43.1));
    gGrass *= 1.0 - within(r2 - 63.2); gLean *= within(43.1 - r2); gBump *= 0.15;
  }
  float foam = smoothstep(0.17, 0.3, lum) * gWater * (1.0 - edge) * smoothstep(260.0, 120.0, shore);
  c = mix(c, mix(c * 0.5, vec3(0.6), foam), gWater);
  diffuseColor.rgb = c;
`,en=`
  if (gWater > 0.02) {
    vec3 toEye = normalize(cameraPosition - vPlace); float low = 1.0 - clamp(toEye.y, 0.0, 1.0);
    float lanes = fbm(vec2(dot(P, vec2(0.36, 0.93)) * 0.0011, dot(P, vec2(0.93, -0.36)) * 0.009)) + 0.4 * fbm(P * 0.012);
    totalEmissiveRadiance += vec3(3.1, 4.0, 5.2) * (0.02 + 1.0 * pow(low, 9.0)) * mix(0.93, 1.07, smoothstep(0.35, 0.95, lanes)) * gWater * (1.0 - foam);
  }
`,tn=`
  float roughnessFactor = mix(0.93, 0.16, gWater * (1.0 - foam));
  if (r1 < 43.0) roughnessFactor = 0.72;
`,nn=`
  vec3 up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  if (gWater > 0.02) {
    // Wind sea: many small trains of waves. Those too small for this pixel turn into roughness instead.
    vec2 slope = vec2(0.0); float foot = length(fwidth(P)), lost = 0.0;
    for (int i = 0; i < 14; i++) {
      float f = float(i), k = 0.35 * pow(1.42, f), dir = 2.6 + 1.9 * (hash21(vec2(f, 4.0)) - 0.5) * 2.0;
      vec2 d = vec2(cos(dir), sin(dir)); float amp = 0.055 * smoothstep(5.0, 1.2, foot * k);
      float s = 0.055 * 0.055 - amp * amp; lost += s * 0.5;
      slope += d * amp * cos(dot(d, P) * k - sqrt(9.81 * k) * uTime + 40.0 * hash21(vec2(f, 9.0)) + 2.0 * noise2(P * k * 0.08 + f));
    }
    slope *= edge > 0.5 ? 1.0 : mix(0.15, 1.0, step(150.0, length(P)) * step(-0.5, P.x * 0.93 + P.y * -0.36 - 230.0));
    normal = normalize(mix(normal, normalize((viewMatrix * vec4(-slope.x, 1.0, -slope.y, 0.0)).xyz), gWater));
    roughnessFactor = mix(roughnessFactor, sqrt(sqrt(pow(0.16, 4.0) + 2.0 * lost)), gWater * (1.0 - foam));
  } else {
    vec3 dpx = dFdx(vViewPosition), dpy = dFdy(vViewPosition);
    float hx = dFdx(gBump), hy = dFdy(gBump);
    vec3 R1 = cross(dpy, normal), R2 = cross(normal, dpx); float det = dot(dpx, R1);
    vec3 grad = sign(det) * (hx * R1 + hy * R2);
    float soft = 1.0 / (1.0 + length(fwidth(P)) * 6.0);
    normal = normalize(abs(det) * normal - grad * soft);
    normal = normalize(normal + (viewMatrix * vec4(gLean.x, 0.0, gLean.y, 0.0)).xyz);
  }
`;async function rn(e,t){let{assets:n}=e,[r,i,a,o,s,c,u]=await Promise.all([n.texture(t.ground,{srgb:!0}),n.texture(t.site,{srgb:!0}),n.texture(t.cape,{srgb:!0}),n.texture(t.detail,{repeat:!0}),n.texture(t.relief,{repeat:!0}),n.texture(t.marks),n.bin(t.height)]),d=function(e){let t=new Int16Array(e);return(e,n)=>{let r=Math.min(449.999,Math.max(0,(e+900)/st)),i=Math.min(449.999,Math.max(0,(n+900)/st)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*ot+a,u=((t[l]*(1-s)+t[l+1]*s)*(1-c)+(t[l+ot]*(1-s)+t[l+ot+1]*s)*c)/100,d=lt(840,900,Math.max(Math.abs(e),Math.abs(n)));return(Math.max(-2.6,u)*(1-d)-(.93*e-.36*n>250?2.6:1.6)*d)*lt(101,116,Math.hypot(e,n))*lt(67,82,Math.hypot(e-W[0],n-W[1]))}}(u),f=Float64Array.from({length:561},(e,t)=>114*Math.sinh(7*(2*t/560-1))),p=new Float32Array(561**2*3),S=new Uint32Array(1881600);for(let e=0,t=0;e<=560;e++)for(let n=0;n<=560;n++){let r=f[n],i=f[e];p[t++]=r,p[t++]=d(r,i)-(r*r+i*i)/ct,p[t++]=i}for(let e=0,t=0;e<560;e++)for(let n=0;n<560;n++){let r=e*561+n,i=r+1,a=r+560+1,o=a+1;S.set([r,a,i,i,a,o],t),t+=6}let h=new g;h.setAttribute(`position`,new w(p,3)),h.setIndex(new w(S,1)),h.computeVertexNormals();let _={tNear:{value:r},tSite:{value:i},tFar:{value:a},tDetail:{value:o},tRelief:{value:s},tMarks:{value:c},uBurn:{value:[new x,new x]},uTime:{value:0}},y=new l({color:0xffffff,roughness:1});y.onBeforeCompile=e=>{Object.assign(e.uniforms,_),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPlace;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPlace = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${ut}`).replace(`#include <map_fragment>`,dt).replace(`#include <emissivemap_fragment>`,en).replace(`#include <roughnessmap_fragment>`,tn).replace(`#include <normal_fragment_maps>`,nn)};let b=new v(h,y);return b.receiveShadow=!0,b.frustumCulled=!1,{object:b,heightAt:d,uniforms:_}}var G=(e,t,n,r=0,i=0,a=0,o=0)=>new C(e,t,n).toNonIndexed().rotateY(o).translate(r,i+t/2,a),K=(e,t,n)=>{let r=new _(...t).sub(new _(...e));return new h(n,n,r.length(),6).toNonIndexed().applyQuaternion(new ce().setFromUnitVectors(new _(0,1,0),r.clone().normalize())).translate(e[0]+r.x/2,e[1]+r.y/2,e[2]+r.z/2)};function an(e,t,n,r){let i=new O([[-e/2,0],[e/2,0],[e/2,n],[0,r],[-e/2,n]].map(e=>new T(...e)));return new oa(i,{depth:t,bevelEnabled:!1}).translate(0,0,-t/2)}function on(e,t,n,r,i){let a=[],o=(r,i)=>{let a=(t+(n-t)*i)/2;return[r&1?a:-a,e*i,r&2?a:-a]},s=[0,1,3,2];for(let e=0;e<i;e++)for(let t=0;t<4;t++){let[n,c]=[s[t],s[(t+1)%4]],l=e/i,u=(e+1)/i;a.push(K(o(n,l),o(n,u),r),K(o(n,u),o(c,u),r*.6),K(o(n,l),o(c,u),r*.5))}return a}var sn=`
  varying vec3 vAt;
  float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
`;function cn(e,t){return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${sn}`).replace(`#include <map_fragment>`,`
      vec3 faceN = normalize(cross(dFdx(vAt), dFdy(vAt)));
      float wall = 1.0 - smoothstep(0.5, 0.9, abs(faceN.y)), along = dot(vAt.xz, normalize(vec2(-faceN.z, faceN.x) + 1e-5)), size = length(fwidth(vAt));
      float ribs = 0.5 + 0.5 * sin(along * ${(6.2832/t).toFixed(3)}), near = smoothstep(${(.6*t).toFixed(3)}, ${(.12*t).toFixed(3)}, size);
      float streaks = n2(vec2(along * 1.9, vAt.y * 0.17)) * 0.6 + n2(vec2(along * 6.1, vAt.y * 0.4)) * 0.4, broad = n2(vAt.xz * 0.23 + vAt.y * 0.1);
      diffuseColor.rgb *= mix(1.0, mix(0.72, 1.06, ribs), near * wall) * (0.80 + 0.32 * broad);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.44, 0.34), 0.65 * smoothstep(0.55, 0.8, streaks) * wall);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.18, 0.15), 0.35 * (1.0 - wall) * smoothstep(0.4, 0.75, n2(vAt.xz * 1.3)));`)},e.customProgramCacheKey=()=>`skin ${t}`,e}var q=[{name:`oak1`,frame:5.845,height:3.407,middle:1.703,radius:2.07,mean:[.0949,.0963,.0374],cover:.157},{name:`oak2`,frame:4.155,height:2.615,middle:1.308,radius:1.471,mean:[.153,.144,.0908],cover:.157},{name:`bush1`,frame:6.53,height:3.239,middle:1.62,radius:2.302,mean:[.128,.1089,.0611],cover:.12},{name:`bush2`,frame:4.422,height:2.587,middle:1.294,radius:1.547,mean:[.1136,.1031,.05],cover:.14},{name:`bare1`,frame:15.618,height:8.003,middle:4.002,radius:5.52,mean:[.2084,.1905,.1701],cover:.102},{name:`bare2`,frame:12.529,height:8.363,middle:4.182,radius:4.436,mean:[.2084,.1905,.1701],cover:.142},{name:`palm`,frame:9.208,height:8.853,middle:4.427,radius:2.104,mean:[.0935,.1078,.0556],cover:.114},{name:`scrub`,frame:6.138,height:2.964,middle:1.482,radius:2.174,mean:[.1472,.1541,.0642],cover:.226},{name:`tuft`,frame:1.921,height:.364,middle:.182,radius:.679,mean:[.1939,.1793,.0917],cover:.066}],J={east:151.15746,up:6.52615,south:93.07276,yaw:-1.03644,pitch:.32798,roll:-.0142,f:719.96968,k1:.01305,noseH:47.33948,dx1:-4.0137,dz1:1.45825,dx2:14.92835,dz2:-1.65925,h68:45.8392,lean:1.0814},ln={about:`What stands in front of the pad in the webcast frame at t = -3.6 (1280 x 720): tops of the brush within 100 m, traced by eye, and one large bare oak placed by its foot and top.`,near:[[-400,640],[0,650],[130,655],[165,660],[200,667],[270,667],[340,675],[465,684],[480,900],[1700,900]],far:[[-400,575],[0,584],[60,592],[96,600],[112,628],[150,650],[1700,665]],oak:{x:44.6,z:85.8,height:10.6,width:23.5,turn:.6}},Y=Object.fromEntries(q.map((e,t)=>[e.name,t])),un=[`oak1`,`bush1`,`bush2`,`bare1`,`bare2`,`scrub`],X=8,dn=`
  attribute vec4 aPlace;  // x, y, z, turn
  attribute vec4 aSize;   // width scale, height scale, kind, shade
  attribute vec3 aTint;
  uniform vec4 uKind[${q.length}]; // frame, middle, height, cover
  uniform vec3 uToSun;
  varying vec2 vTileA, vTileB; varying float vMix, vUpness, vShade; varying vec3 vTint, vRight, vUp, vOut; varying float vLift;
  #ifdef CLOSE
    varying vec3 vClose; uniform float uSlot[${q.length}];
  #endif
  const float ELEVATION[4] = float[4](0.035, 0.384, 0.785, 1.257);
  void standing(out vec3 at) {
    vec4 kind = uKind[int(aSize.z + 0.5)];
    vec3 middle = aPlace.xyz + vec3(0.0, kind.y * aSize.y, 0.0);
    #ifdef SHADOW
      vec3 view = uToSun;
    #else
      vec3 view = normalize(cameraPosition - middle);
    #endif
    float el = asin(clamp(view.y, -0.99, 0.99)), az = atan(view.z, view.x) - aPlace.w;
    float row = 3.0; for (int i = 2; i >= 0; i--) if (el < 0.5 * (ELEVATION[i] + ELEVATION[i + 1])) row = float(i);
    float col = az / 6.2831853 * 12.0, c0 = floor(col); vMix = smoothstep(0.25, 0.75, col - c0);
    float flip = fract(aPlace.w * 71.3) < 0.5 ? -1.0 : 1.0; // half of them mirrored
    vec2 corner = clamp(vec2(position.x * flip, position.y) + 0.5, 0.004, 0.996);
    float base = aSize.z * 4.0 + row;
    vTileA = vec2((mod(c0, 12.0) + corner.x) / 12.0, (base + corner.y) / ${(q.length*4).toFixed(1)});
    vTileB = vec2((mod(c0 + 1.0, 12.0) + corner.x) / 12.0, vTileA.y);
    #ifdef CLOSE
      float slot = uSlot[int(aSize.z + 0.5)], side = mod(floor(col / 2.0 + 0.5), 6.0);
      vClose = vec3((side + corner.x) / 6.0, (slot + corner.y) / 6.0, slot >= 0.0 && row < 0.5 ? 1.0 : 0.0);
      if (vClose.z > 0.5) { vTileA.x = vTileB.x = (side * 2.0 + corner.x) / 12.0; vMix = 0.0; }
    #endif
    vRight = normalize(cross(vec3(0.0, 1.0, 0.0), view)); vUp = cross(view, vRight); vOut = view;
    float tall = mix(aSize.y, aSize.x, abs(view.y));
    at = middle + (vRight * position.x * aSize.x + vUp * position.y * tall) * kind.x;
    #ifdef SHADOW
      at -= uToSun * kind.x * aSize.x * 0.42; // cast from the far side of the crown, so that it does not lie in its own shade
    #endif
    vRight *= flip;
    vUpness = clamp((at.y - aPlace.y) / (kind.z * aSize.y), 0.0, 1.0);
    vTint = aTint; vShade = aSize.w; vLift = aSize.z > 7.5 ? 5.0 : 0.8;
  }
`,er=`
  uniform sampler2D tPlant, tPlantN;
  #ifdef CLOSE
    varying vec3 vClose; uniform sampler2D tClose;
  #endif
  varying vec2 vTileA, vTileB; varying float vMix, vUpness, vShade; varying vec3 vTint, vRight, vUp, vOut; varying float vLift;
  float lot(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.7031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
`;function tr(e,t,n){let{east:r,up:i,south:a,yaw:o,pitch:s,roll:c,f:l,k1:u}=J,d=e-r,f=t-i,p=a-n,S=d*Math.cos(o)-p*Math.sin(o),h=d*Math.sin(o)+p*Math.cos(o),g=h*Math.cos(s)+f*Math.sin(s),_=S/g,v=(f*Math.cos(s)-h*Math.sin(s))/g,y=1+u*(_*_+v*v);return _*=y,v*=y,{x:640+l*(_*Math.cos(c)+v*Math.sin(c)),y:360-l*(v*Math.cos(c)-_*Math.sin(c)),depth:g}}var nr=(e,t)=>{let n=Math.max(1,e.findIndex(([e])=>e>=t)),[[r,i],[a,o]]=[e[n-1],e[n]];return i+(o-i)*(t-r)/(a-r)};function rr(e,t,n,r,i){let a=Math.hypot(e-J.east,n-J.south),o=tr(e,t,n);if(a>190||o.depth<1)return a<12?0:i;let s=J.f*r/o.depth,c=a<100?ln.near:ln.far,l=Math.max(...[-1,0,1].map(e=>nr(c,Math.min(1690,Math.max(-390,o.x+e*s))))),u=Math.max(0,(o.y-l)*o.depth/J.f);return a<100?Math.min(i,u):Math.min(i*1.35,Math.max(u,o.x<110?i:0))}function ir(e){let t=new f;return t.setAttribute(`position`,new a([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),t.setAttribute(`normal`,new a([0,0,1,0,0,1,0,0,1,0,0,1],3)),t.setIndex([0,1,2,2,1,3]),t.setAttribute(`aPlace`,new u(new Float32Array(e.flatMap(e=>e.place)),4)),t.setAttribute(`aSize`,new u(new Float32Array(e.flatMap(e=>e.size)),4)),t.setAttribute(`aTint`,new u(new Float32Array(e.flatMap(e=>e.tint)),3)),t.instanceCount=e.length,t}var ar=[[[`oak1`,.42],[`bush1`,.66],[`oak2`,.8],[`bush2`,.95],[`bare2`,.965],[`palm`,1]],[[`scrub`,.62],[`bush2`,.86],[`oak1`,1]],[[`bare1`,.03],[`bare2`,.08],[`bush1`,.4],[`oak1`,.66],[`bush2`,.82],[`scrub`,1]]];async function or(e,t,n){let[r,i,a,o,s]=await Promise.all([e.assets.texture(t.close),e.assets.texture(t.colour,{srgb:!0}),e.assets.texture(t.normal),e.assets.bin(t.trees),e.assets.bin(t.farTrees)]),u=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},d=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=e=>e*e*(3-2*e),s=(e,t)=>u(e*57+t*131+9e3,40);return(s(n,r)*(1-o(i))+s(n+1,r)*o(i))*(1-o(a))+(s(n,r+1)*(1-o(i))+s(n+1,r+1)*o(i))*o(a)},f=(e,t)=>{let n=.69*e+.72*t,r=.72*e-.69*t;return .55*d(n/420,r/170)+.3*d(n/170+7,r/60)+.15*d(n/60+3,r/14)},p=[],h=[],g=[],_=[];for(let e of[new Float32Array(o),new Float32Array(s)])for(let t=0;t<e.length/X;t++){let[r,i,a,o,c,l,d,S]=e.subarray(t*X,t*X+X),v=tr(r,n(r,i),i),y=v.depth>150&&v.depth<520&&v.x>90&&v.x<384,b=o*(S===0&&(r<-100||r>130)&&!y?r>0?.55:.66:1),x=rr(r,n(r,i),i,a,b);if(x<.7)continue;let m=u(t,1),C=e.buffer===s,w=x<.6*b?`scrub`:C?S<2&&m<1.5*f(r,i)-.32+.4*S?u(t,14)<.5?`bare1`:`bare2`:u(t,14)<(S===2?.3:.06)?`palm`:[`oak1`,`oak2`,`bush1`][Math.floor(3*u(t,15))]:ar[S].find(([,e])=>m<=e)[0],T=Y[w],E=q[T],z=w.startsWith(`bare`)||w===`palm`,O=z?x*1.12/E.height:a*(1.05+.45*u(t,6))/E.radius,k=x*(w===`palm`?1.15:w===`bare2`?1.1:.85+.35*u(t,8))/E.height,A=.2126*c+.7152*l+.0722*d,j=z?[1,1,1].map(e=>e*(.45+.4*u(t,5))):[c,l,d].map((e,n)=>Math.min(1.6,Math.max(.35,.55*e*.075/(A*E.mean[n])+.3))*(.75+.5*u(t,5))),M={place:[r,n(r,i)-(r*r+i*i)/ct-.05,i,u(t,3)*6.283],size:[O,k,T,z?.75:.5],tint:C?j.map((e,n)=>e*(z&&w!==`palm`?[.36,.33,.32][n]:.2)*(.75+.5*u(t,16))):j};(e.buffer===s?_:Math.hypot(r-J.east,i-J.south)<110?p:Math.hypot(r+60,i+60)<330?h:g).push(M)}let y=[[1.75,1.75,.75],[.75,.85,.85],[1.15,1.2,.85],[1.55,1.3,.8],[.95,1.1,1.15]];for(let[e,t]of p.entries()){let n=y[Math.floor(5*u(e,50))],r=.7+.8*u(e,51);t.tint=t.tint.map((e,t)=>e*n[t]*r),t.size[1]*=.72+.28*u(e,52)**.5,t.size[0]*=.8+.2*u(e,53)}let{x:b,z:m,height:C,width:w,turn:T}=ln.oak,O=q[Y.bare1];p.push({place:[b,n(b,m)-.05,m,T],size:[w/(2*O.radius),C/O.height,Y.bare1,.75],tint:[.7,.7,.7]}),p.push({...p.at(-1),place:[b-1.2,n(b,m)-.05,m-1.5,T+2.1],size:[w/(2.5*O.radius),.93*C/O.height,Y.bare2,.75]});let k=[];for(let e=0;e<9e3;e++){let t=e%3?[0,0,99.5,91]:[-197,-223.2,64,58],r=u(e,20)*6.283,i=1-u(e,21)**1.6,a=t[3]+(t[2]-t[3])*i,o=t[0]+a*Math.cos(r),s=t[1]+a*Math.sin(r);if(Math.sin(o*.21+3*Math.sin(s*.13))*Math.sin(s*.27+2*Math.sin(o*.11))<.75-.5*i+.35*u(e,22))continue;let c=.12+.3*u(e,23)**2,l=.7+.6*u(e,24);k.push({place:[o,n(o,s)-.01,s,u(e,25)*6.283],size:[.2*c,.2*c*(.6+.7*u(e,26)),u(e,27)<.6?Y.bush2:Y.scrub,.5],tint:[.9*l,.95*l,.8]})}let[A,j]=await Promise.all([e.assets.bin(t.grassAt),e.assets.bin(t.grassColour)]).then(([e,t])=>[new Int16Array(e),new Uint8Array(t)]),M=[],ee=q[Y.tuft];for(let e=0;e<A.length/2;e++){let t=A[2*e]/50,r=A[2*e+1]/50,i=Math.hypot(t-J.east,r-J.south)<170;for(let a=0;a<(i?3:1);a++){let i=e+a*200003,o=t+(a?1.7*(u(i,10)-.5):0),s=r+(a?1.7*(u(i,11)-.5):0),c=.26+.4*u(i,7)**2,l=.5+1.3*u(i,8)**3,d=u(i,12)**2,f=.6+.5*u(i,9),p=[1.06,1,.95].map((t,n)=>(.45*j[3*e+n]/510/ee.mean[n]+.25)*f*(1-d+d*1.25*t));M.push({place:[o,n(o,s)-.02,s,u(i,3)*6.283],size:[c,l,Y.tuft,.4],tint:p})}}r.format=c;let te={tClose:{value:r},uSlot:{value:q.map(e=>un.indexOf(e.name))},tPlant:{value:i},tPlantN:{value:a},uToSun:e.sky.uniforms.sunDirection,uKind:{value:q.map(e=>new x(e.frame,e.middle,e.height,e.cover))}},N=e=>{Object.assign(e.uniforms,te),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${dn}`).replace(`#include <begin_vertex>`,`vec3 transformed; standing(transformed);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${er}`)},P=new l({roughness:.85,side:2});P.onBeforeCompile=e=>{N(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        vec3 na = texture2D(tPlantN, vTileA).rgb, nb = texture2D(tPlantN, vTileB).rgb;
        vec4 ca = texture2D(tPlant, vTileA), cb = texture2D(tPlant, vTileB);
        float cover = (mix(ca.a, cb.a, vMix) - 0.25) / 0.75;
        // Coverage thins out in the coarse mips: give it back, or far trees go bald.
        vec2 texels = fwidth(vTileA) * vec2(1536.0, ${(q.length*512).toFixed(1)});
        cover *= 1.0 + 0.22 * max(0.0, log2(max(1.0, max(texels.x, texels.y))));
        cover = clamp(cover, 0.0, 1.0);
        float detail = 1.0;
        #ifdef CLOSE
          if (vClose.z > 0.5) {
            vec2 h = texture2D(tClose, vClose.xy).rg, size = fwidth(vClose.xy) * 3072.0;
            // Where even these are magnified, keep the edge of a leaf as sharp as the pixel.
            cover = clamp((h.r - 0.5) * max(1.0, 1.0 / max(0.1, max(size.x, size.y))) + 0.5, 0.0, 1.0);
            detail = h.g * 2.0;
          }
        #endif
        // Drawn or not by lot, finer than a pixel: sub-frames average it into true half cover, and depth stays right.
        if (cover < 0.04 + 0.92 * lot(vTileA * vec2(2304.0, ${(q.length*768).toFixed(1)}))) discard;
        vec3 leaf = mix(ca.rgb, cb.rgb, vMix) * vTint * detail;
        // Light runs out towards the ground inside a crown.
        diffuseColor.rgb = 1.25 * leaf * mix(vShade, 1.0, smoothstep(0.0, 0.85, vUpness));`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = diffuseColor.rgb * vec3(5.2, 4.4, 1.9) * mix(0.45, 1.0, vUpness);
#ifdef CLOSE
 totalEmissiveRadiance *= 0.55 + 2.1 * smoothstep(0.55, 1.0, vUpness) * smoothstep(0.7, 1.5, detail);
#endif`).replace(`#include <normal_fragment_maps>`,`
        vec2 nxy = (mix(na.rg, nb.rg, vMix) * 2.0 - 1.0);
        vec3 flatN = vec3(nxy, sqrt(max(0.05, 1.0 - dot(nxy, nxy))));
        vec3 worldN = vRight * flatN.x + vUp * flatN.y + vOut * flatN.z;
        // Leaves pass light on, so no crown is quite as dark as a wall would be.
        worldN = normalize(worldN + vLift * vec3(0.0, 1.0, 0.0));
        normal = normalize((viewMatrix * vec4(worldN, 0.0)).xyz);`)};let F=P.clone();F.defines={...F.defines,CLOSE:1},F.onBeforeCompile=P.onBeforeCompile;let I=new E({depthPacking:S,side:2});I.defines={SHADOW:1},I.onBeforeCompile=e=>{N(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`float through = (mix(texture2D(tPlant, vTileA).a, texture2D(tPlant, vTileB).a, vMix) - 0.25) / 0.75; if (through < 0.04 + 0.92 * lot(floor(vTileA * vec2(1536.0, 4608.0)) + 0.5)) discard; // light comes through a thin crown`)};let L=new z;for(let e of[p,h,g,_,k,M]){let t=new v(ir(e),e===p?F:P);t.frustumCulled=!1,t.receiveShadow=!0,t.castShadow=e===h||e===p,t.customDepthMaterial=I,L.add(t)}return L}var sr=`
  varying vec3 vBody;
  uniform float uSeed;
  float hash21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) { return 0.5 * noise2(p) + 0.25 * noise2(p * 2.03 + 7.1) + 0.15 * noise2(p * 4.1 + 3.7) + 0.1 * noise2(p * 8.3 + 1.3); }
`,cr=`
  float y = vBody.y, a = atan(vBody.z, vBody.x), arc = a * 1.83;
  // Coordinates on the round hull with no seam: noise is read from a cylinder wrapped in two planes.
  vec2 round2 = vec2(cos(a), sin(a));
  float run = fbm(round2 * 5.0 + vec2(uSeed, y * 0.05)) , fine = fbm(round2 * 19.0 + vec2(y * 0.11, uSeed)), speck = fbm(vec2(arc, y) * 5.0 + uSeed);
  float streak = 0.55 * run + 0.45 * fine;
  vec3 white = vec3(0.74, 0.735, 0.71), film = vec3(0.15, 0.142, 0.128), dark = vec3(0.075, 0.068, 0.06);
  // Soot runs straight up the hull, in bands with soft and hard sides, and changes at the welds.
  float band = noise2(vec2(cos(a), sin(a)) * 11.0 + uSeed + floor((y - 18.9) / 2.75) * 0.9), thin = noise2(vec2(cos(a), sin(a)) * 46.0 + vec2(uSeed, y * 0.07));
  float grime = 0.08 + 0.66 * smoothstep(27.5, 33.0, y + 9.0 * (streak - 0.5)) * smoothstep(0.1, 0.6, streak + 0.12);
  float mottled = smoothstep(18.5, 19.0, y) * smoothstep(29.0, 24.0, y) * smoothstep(0.3, 0.62, 0.55 * band + 0.45 * speck);
  grime = max(grime, 0.62 * mottled);
  grime = max(grime, 0.55 * smoothstep(0.62, 0.78, streak) * smoothstep(17.0, 40.0, y));
  // Heavier blotches and runs, a few to each side, thickest under the intertank weld (NASA's close tracking shots of later side boosters).
  float blotch = noise2(round2 * 1.4 + vec2(uSeed, y * 0.20)), runny = noise2(round2 * 7.0 + vec2(uSeed, y * 0.13)), tatter = fbm(round2 * 3.6 + vec2(y * 0.9, uSeed));
  float heavy = smoothstep(0.42, 0.60, 0.45 * blotch + 0.35 * runny + 0.30 * tatter) * smoothstep(18.6, 20.5, y) * smoothstep(34.5, 32.0, y);
  grime = max(grime, heavy * (0.55 + 0.5 * smoothstep(23.0, 32.0, y)));
  grime += 0.16 * (band - 0.5) + 0.14 * (thin - 0.5) * smoothstep(18.4, 19.0, y);
  // Never even: rubbed nearly clean in some places, black in others, with torn edges.
  float torn = fbm(round2 * 2.1 + vec2(uSeed * 1.7, y * 0.16)) + 0.30 * (fbm(vec2(arc * 1.6, y * 0.35) * 2.7 + uSeed) - 0.5) + 0.25 * (thin - 0.5);
  grime = mix(grime * mix(0.45, 1.35, smoothstep(0.36, 0.60, torn)), 0.34, 0.30 * smoothstep(18.4, 19.4, y));
  // The nose rode behind its own shock: less soot, in long thin runs.
  grime *= 1.0 - 0.5 * smoothstep(41.25, 41.32, y);
  vec3 c = mix(white, film, clamp(grime + 0.12 * (speck - 0.5), 0.0, 1.0));
  // Tank ends and weld lines.
  float weld = 0.0, wide = fwidth(y); for (int i = 0; i < 9; i++) weld = max(weld, 1.0 - smoothstep(0.0, 0.03 + wide, abs(y - (18.9 + 2.75 * float(i)))));
  c *= 1.0 - 0.13 * weld;
  float below = smoothstep(0.03 + wide, 0.0, y - 17.7);
  vec3 soot = mix(dark * 0.75, vec3(0.165, 0.138, 0.112), smoothstep(0.35, 0.75, 0.6 * streak + 0.4 * thin) * smoothstep(3.0, 9.0, y) * 0.85);
  soot *= (0.72 + 0.5 * band * (0.6 + 0.4 * thin)) * mix(0.62, 1.3, smoothstep(0.3, 0.7, 0.6 * blotch + 0.4 * tatter));
  c = mix(c, soot, below * (0.93 + 0.07 * fine));
  // The legs lay against the hull all the way down and kept these patches clean, with a scorched outline.
  float q = abs(mod(a + 6.2831853, 1.5707963) - 0.7853982) * 1.83, f = clamp((y - 3.7) / 7.0, 0.0, 1.0);
  float top = 0.36 * sqrt(max(0.0, 1.0 - pow(clamp((y - 10.4) / 0.36, 0.0, 1.0), 2.0)));
  float leg = q - min(0.84 - 0.5 * f, y > 10.4 ? top : 9.0), aq = fwidth(q);
  float on = step(3.7, y) * step(y, 10.8);
  float clean = smoothstep(aq, -aq, leg) * on;
  c = mix(c, dark * 0.35, 0.8 * smoothstep(0.22, 0.02, leg) * step(3.7, y) * smoothstep(11.2, 10.7, y) * (0.5 + thin * 0.7));
  float runs = smoothstep(0.42, 0.72, 0.5 * thin + 0.5 * fbm(vec2(arc * 7.0, y * 0.35 + uSeed)));
  c = mix(c, mix(vec3(0.62, 0.6, 0.56), vec3(0.17, 0.155, 0.135), runs * mix(0.85, 0.3, f)), clean);
  // Charred engine section.
  c = mix(c, vec3(0.032, 0.029, 0.026) * (0.6 + 0.9 * speck) + vec3(0.05, 0.036, 0.024) * smoothstep(0.55, 0.8, fine), step(y, 3.68));
  float seam = smoothstep(0.02 + aq, 0.0, abs(q - 0.72)) * step(y, 3.6);
  c *= 1.0 - 0.6 * seam;
  // Tip burnt black on the way in.
  c = mix(c, dark, smoothstep(43.9, 44.55, y + 0.5 * (fine - 0.5)));
  vec2 word = vec2((arcFrom(a, 0.0) + 1.0) / 2.0, (16.9 - y) / 12.2);
  if (abs(word.x - 0.5) < 0.5 && abs(word.y - 0.5) < 0.5) c = mix(c, vec3(0.02, 0.03, 0.075) * (0.7 + fine), texture2D(tWord, vec2(word.y, word.x)).r * 0.9);
  diffuseColor.rgb = c;
  float burnt = max(below * (1.0 - clean), grime);
`;function Z(e,{head:t=``,colour:n,rough:r}){let i={uSeed:{value:0},tWord:{value:null}};return e.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBody;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBody = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${sr}
${t}`).replace(`#include <map_fragment>`,n),r&&(e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,r))},e.customProgramCacheKey=()=>n+r,e.userData.uniforms=i,e}function lr({word:e}){let t=e=>new l(e);return{hull:n=>{let r=Z(t({roughness:.5}),{head:`uniform sampler2D tWord; float arcFrom(float a, float b) { return 1.83 * (mod(a - b + 3.1415927, 6.2831853) - 3.1415927); }`,colour:cr,rough:`float roughnessFactor = mix(0.38, 0.86, burnt);`});return r.userData.uniforms.uSeed.value=n,r.userData.uniforms.tWord.value=e,r},engine:Z(t({side:2,metalness:.75}),{colour:`diffuseColor.rgb = mix(vec3(0.10, 0.085, 0.07), vec3(0.03), fbm(vBody.xy * 9.0)) * (gl_FrontFacing ? 1.0 : 0.6);`,rough:`float roughnessFactor = 0.55;`}),fin:Z(t({metalness:.85}),{colour:`diffuseColor.rgb = mix(vec3(0.36, 0.34, 0.31), vec3(0.19, 0.165, 0.14), fbm(vBody.xy * 3.0 + vBody.z));`,rough:`float roughnessFactor = 0.42 + 0.25 * fbm(vBody.xy * 11.0);`}),leg:Z(t({}),{colour:`
        float streak = fbm(vec2(vBody.x * 0.5, vBody.z * 4.0)), edge = smoothstep(0.55, 0.9, streak);
        vec3 paint = mix(vec3(0.44, 0.42, 0.385), vec3(0.10, 0.092, 0.082), clamp(0.35 + edge + 0.5 * smoothstep(2.5, 0.0, vBody.x), 0.0, 1.0));
        // Outer skin painted, inner face carbon fibre with worn aluminium panels between dark rims.
        float inner = smoothstep(0.0, 0.03, vBody.y), rim = 0.72 * (0.98 - 0.66 * pow(vBody.x / 8.9, 0.9));
        float panel = inner * step(abs(vBody.z), rim) * step(0.7, vBody.x) * step(vBody.x, 8.2) * step(0.04, fract(vBody.x / 1.9));
        diffuseColor.rgb = mix(paint, mix(vec3(0.03, 0.03, 0.032), mix(vec3(0.24, 0.215, 0.18), vec3(0.07, 0.06, 0.05), streak), panel), inner);`,rough:`float roughnessFactor = mix(0.7, 0.42, inner);`}),strut:t({color:new y(.11,.105,.1),roughness:.42,metalness:.35}),collar:t({color:new y(.3,.22,.12),roughness:.38,metalness:.8}),dark:t({color:new y(.035,.033,.03),roughness:.8})}}function ur(e,t,{gain:n=33}={}){let r=new s({side:1,transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{tCloud:{value:e},uSun:t.uniforms.sunDirection,uLux:t.uniforms.sunIlluminance,uGain:{value:n}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position = vec4(p.xy, 0.0, p.w);
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform sampler2D tCloud;
      uniform vec3 uSun, uLux;
      uniform float uGain;
      float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
      float wander(float x) { float i = floor(x), f = fract(x); return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f)); }
      float trail(vec3 d, vec3 a, vec3 b, float width) {
        vec3 n = normalize(cross(a, b));
        float along = dot(d - a, normalize(b - a)) / length(b - a), off = dot(d, n) + 0.0030 * (wander(along * 9.0) - 0.5) + 0.0024 * (wander(along * 37.0) - 0.5);
        float w = width * (0.35 + 0.9 * along) * (0.7 + 0.6 * wander(along * 41.0 + 5.0));
        return exp(-off * off / (w * w)) * smoothstep(0.0, 0.03, along) * smoothstep(1.0, 0.35, along) * (0.03 + 0.42 * wander(along * 13.0) * wander(along * 71.0)) * step(0.0, dot(d, a));
      }
      void main() {
        vec3 d = normalize(vDir);
        if (d.y < -0.02) discard;
        d.y = max(d.y, 0.0002);
        float az = (atan(d.x, -d.z) - atan(uSun.x, -uSun.z)) / 6.2831853;
        vec2 uv = vec2(az, pow(asin(d.y) / 1.5707963, 0.7) / 0.5625);
        // The seam where az wraps must not pick a coarse mip.
        vec2 dx = dFdx(uv), dy = dFdy(uv);
        dx.x -= floor(dx.x + 0.5); dy.x -= floor(dy.x + 0.5);
        // Close to the sun a cloud's edge dissolves in the light that thin vapour scatters forward.
        float near = acos(clamp(dot(d, normalize(uSun)), -1.0, 1.0)), glow = exp(-near * near / 0.16);
        vec4 c = textureGrad(tCloud, uv, dx, dy), wide = textureLod(tCloud, uv, 4.5);
        c = mix(c, wide, 0.55 * glow); c.a *= 1.0 - 0.25 * glow * (1.0 - c.a);
        c.a *= smoothstep(0.60, 0.47, d.y);
        vec3 lit = pow(c.rgb, vec3(2.2)) * 3.0 * uGain * mix(vec3(1.0), uLux / max(uLux.r, max(uLux.g, uLux.b)), 0.35);
        // Thin cloud far off joins into a pale band above the horizon.
        float veil = (0.16 + 0.4 * smoothstep(-0.7, 0.8, dot(normalize(d.xz), normalize(uSun.xz)))) * exp(-asin(d.y) * 9.0) * (1.0 - c.a);
        veil += 0.30 * glow * (0.35 + 0.65 * wide.a) * (1.0 - c.a);
        // An aircraft's trail where the webcast shows it: thin, ragged, already spreading.
        float old = 0.6 * trail(d, vec3(-0.8289, 0.5411, 0.1421), vec3(-0.8395, 0.501, -0.2103), 0.0034) * (1.0 - c.a);
        lit = (lit * c.a + vec3(1.0) * uGain * old) / max(c.a + old, 1e-4); c.a += old; veil *= 1.0 - old;
        gl_FragColor = vec4(lit * c.a + vec3(0.36, 0.39, 0.42) * uGain * veil, c.a + veil);
      }`}),i=new v(new p(100,48,24),r);return i.frustumCulled=!1,i.renderOrder=100,i}var dr=new URL(`clouds-KT5VFvfD.webp`,import.meta.url).href,ei=new URL(`ground-CsujPzNp.webp`,import.meta.url).href,ti=new URL(`cape-DFElEdwn.webp`,import.meta.url).href,ni=new URL(`detail-Et0L5Eae.webp`,import.meta.url).href,ri=new URL(`site-BxDGVV7K.webp`,import.meta.url).href,ii=new URL(`relief-8lUvwcZt.webp`,import.meta.url).href,ai=new URL(`height-BeD16ZdN.bin`,import.meta.url).href,oi=new URL(`word-BzRODkTy.png`,import.meta.url).href,si=new URL(`plants-CgSJ8v7K.webp`,import.meta.url).href,ci=new URL(`plants-n-D0zim3aL.webp`,import.meta.url).href,li=new URL(`grass-at-DtDOGf1j.bin`,import.meta.url).href,ui=new URL(`grass-c-CgD7cI7c.bin`,import.meta.url).href,di=new URL(`trees-far-BgcQ11mw.bin`,import.meta.url).href,ea=new URL(`plants-close-CHqWfAYR.webp`,import.meta.url).href,ta=new URL(`trees-uo0eF6Bv.bin`,import.meta.url).href,na=new URL(`pad-x-G4lRIVHq.png`,import.meta.url).href,Q=new z,ra=new _(0,1,0),ia=new _,aa=[],$,r={id:`falcon`,title:`Falcon Heavy: two boosters come home`,place:{lat:28.48573,lon:-80.54295,utcAtZero:`2018-02-06T20:53:06Z`,haze:{visibility:72,height:1},groundAlbedo:[.13,.13,.08],sound:n},shadow:{center:[-90,25,-100],radius:300},range:[-60,90],shots:e,object:Q,path:{clamp(e){return e.y=Math.max(.4,e.y),e}},async load(e){let t=await e.assets.texture(dr,{repeat:!0});t.wrapT=m,Q.add(ur(t,e.sky));let n=lr({word:await e.assets.texture(oi)});$=await rn(e,{ground:ei,cape:ti,detail:ni,site:ri,relief:ii,height:ai,marks:na}),Q.add($.object),Q.add(function(e){let t=(e,t,n,r=.7,i=0)=>new l({color:new y(e,t,n),roughness:r,metalness:i,side:2}),n={white:t(.66,.66,.64),roof:t(.5,.51,.51,.5),grey:t(.33,.33,.32),dark:t(.07,.068,.063),rust:t(.22,.12,.08),pale:t(.45,.42,.36,.9),slate:t(.13,.145,.18),blue:t(.08,.17,.3),cream:t(.5,.45,.33),sack:t(.135,.12,.095,.95),earth:t(.15,.112,.08,.95),turf:t(.07,.066,.045,.95)};for(let e of[`white`,`grey`,`rust`,`slate`,`blue`,`cream`,`pale`,`sack`,`earth`])cn(n[e],{slate:.9,cream:2.5,pale:40,sack:40,earth:40}[e]??.3);let r={near:{},far:{}},a=(t,n,a,o,{y:s,turn:c=0}={})=>{let l=new i;l.position.set(a,(s??e(a,o))-(a*a+o*o)/ct,o),l.rotation.y=c,l.updateMatrix(),(r[Math.hypot(a,o)<700?`near`:`far`][n]??=[]).push(U(t).applyMatrix4(l.matrix))},o=-14*Math.PI/180;a([an(14,52,7.6,9.8)],`slate`,-418.5,3.5,{turn:o}),a([G(15,.12,53,0,0)],`grey`,-418.5,3.5,{turn:o}),a([G(9.6,6.6,.16,0,0,26.05),G(9.6,6.6,.16,0,0,-26.05),...[-18,-6,6,18].map(e=>G(.14,2.6,3.4,7.05,0,e))],`grey`,-418.5,3.5,{turn:o}),a([G(.3,.35,52.6,7.1,7.35),G(.3,.35,52.6,-7.1,7.35),...[-20,-10,0,10,20].map(e=>G(1.1,.9,1.1,0,9.6,e))],`dark`,-418.5,3.5,{turn:o}),a([G(8,3.4,18)],`grey`,-466,-38),a([G(6,3,5),G(13,3.2,6,0,0,12)],`rust`,-470,-25),a([G(4,3.2,20)],`white`,-442,-85),a([new h(1.7,1.7,12,24).toNonIndexed().rotateX(Math.PI/2).translate(0,2.3,0)],`white`,-358,-81),a([G(7,2.7,3)],`white`,147,88,{turn:.5}),a([G(7.3,.12,3.3,0,2.7),...[1,-1].flatMap(e=>[G(.95,2.05,.06,-2.1,.12,e*1.52),G(1.1,.7,.06,1.4,1.2,e*1.52)]),G(.7,.5,.4,2.9,1.5,1.7)],`dark`,147,88,{turn:.5}),a([G(7,2.8,3.5)],`white`,-3,-176,{turn:1}),a([G(7.3,.12,3.8,0,2.8),...[1,-1].flatMap(e=>[G(.95,2.05,.06,-2.1,.12,e*1.77),G(1.1,.7,.06,1.4,1.2,e*1.77)]),G(.7,.5,.4,2.9,1.5,1.95)],`dark`,-3,-176,{turn:1});let s=[[-350,-75],[-193,-31],[-104,-5]],c=[],u=[];for(let t=1;t<s.length;t++){let[n,r]=[s[t-1],s[t]],i=Math.round(Math.hypot(r[0]-n[0],r[1]-n[1])/6);for(let t=0;t<i;t++){let a=e=>[n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e],[o,s]=a(t/i),[l,d]=a((t+1)/i),f=e(o,s),p=e(l,d);for(let e of[-.35,0,.35])c.push(K([o,f+.75,s+e],[l,p+.75,d+e],.11));u.push(G(.25,.8,1.2,o,f,s))}}a(c,`grey`,0,0,{y:0}),a(u,`dark`,0,0,{y:0});let f=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},S=(e,t,n,r,i,a=.34,o=.13,s=.2)=>{let c=new d(1,1),l=c.attributes.position;for(let t=0;t<l.count;t++){let n=[l.getX(t),l.getY(t),l.getZ(t)],r=1+.1*Math.sin(5.1*n[0]+3*e)*Math.cos(4.3*n[2]+e)+.05*Math.sin(11*n[1]+7*n[0]+e);l.setXYZ(t,Math.sign(n[0])*Math.abs(n[0])**.7*r,Math.sign(n[1])*Math.abs(n[1])**.8*r,Math.sign(n[2])*Math.abs(n[2])**.7*r)}return c.computeVertexNormals(),c.scale(a*(.85+.3*f(e)),o*(.85+.3*f(e+9)),s*(.85+.3*f(e+17))).rotateY(i+.3*(f(e+5)-.5)).translate(t,n,r)},g=(e,t,n)=>{let r=new k(.01,t,72,26).rotateX(-Math.PI/2).toNonIndexed(),i=r.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getZ(r),s=Math.atan2(o,a),c=Math.hypot(a,o)/(t*(.8+.12*Math.sin(2*s+e)+.08*Math.sin(5*s+2*e)));i.setY(r,n*Math.max(0,1-c*c)**1.5*(.8+.2*Math.sin(3.1*a+e)*Math.cos(2.7*o))-.04+(.02+.07*n*Math.max(0,1-c))*(Math.sin(9*a+e)*Math.sin(8*o+e)+.7*Math.sin(4.3*a-3.1*o)))}return r.computeVertexNormals(),r},_=0;for(let[e,t]of[[-43,-48],[39,-49],[-47,46],[37,47],[-237,-251],[-162,-251],[-197,-177]]){let[n,r]=e<-120?[-197,-223.2]:[0,0],i=Math.atan2(t-r,n-e),o=100*++_,s=[],c=5.6+1.6*f(o),l=1.25+.4*f(o+1),u=g(o,c,l),d=(e,t)=>l*Math.max(0,1-(t/(c*.86))**2)**1.5*.85;for(let e=0;e<130;e++){let t=6.283*f(o+e+60),n=c*(.15+.95*f(o+1.7*e+70)),r=.03+.17*f(o+2.3*e+90)**5;s.push(S(o+e,n*Math.cos(t),d(t,n)+.2*r,n*Math.sin(t),6*f(o+e+80),1.5*r,.8*r,1.1*r))}a([u],`earth`,e,t,{turn:i}),a(s,`earth`,e,t,{turn:i}),a([G(2.3,.42,.55,-3,.3,.5,.2),G(1.1,.3,.5,-4.4,.12,.1,-.25)],`white`,e,t,{turn:i});let p=l*.85;a([K([.3,p-.4,0],[.3,p+.45,0],.09),K([.3,p+.45,0],[.62,p+.62,0],.085),K([.55,p+.58,0],[1.25,p+.9,0],.065),K([1.2,p+.875,0],[1.42,p+.98,0],.095),K([-2.2,.62,.4],[.3,p+.05,0],.06),K([.9,p-.15,.5],[2.1,p-.55,.9],.05)],`dark`,e,t,{turn:i})}for(let[e,t]of[[[-150,-30],[-126,-133]],[[-131,-25],[-107,-130]]]){let n=[t[0]-e[0],t[1]-e[1]];a([G(1.1,.9,Math.hypot(...n))],`pale`,e[0]+n[0]/2,e[1]+n[1]/2,{turn:Math.atan2(n[0],n[1])})}let b=(e,t,n,r,i,o,s,c=1)=>a(Array.from({length:e*c},(r,a)=>{let o=Math.floor(a/e),s=a%e-e/2+.5*(o&1),c=.5*(f(a+7*i)-.5);return K([-t/2+c,.15+n+o*n*1.75,s*n*2.06],[t/2+c,.15+n+o*n*1.75,s*n*2.06],n)}),r,i,o,{turn:s});b(14,6.2,.14,`grey`,-125,-2.2,-.12,3),b(9,11.5,.11,`grey`,-131,3.8,-.2,2),b(12,5.4,.1,`grey`,-126.5,17.6,-.18,2),b(9,6.4,.1,`slate`,-119,19.5,-.25,2),b(4,9.2,.16,`grey`,-116.3,8.6,1.52),b(3,7.5,.13,`rust`,-114.6,8,1.5,2),b(4,9,.1,`cream`,-111.2,5,1.56),b(5,6,.12,`rust`,-112.8,17.5,1.52,2),a([G(1.5,1.4,3.6)],`blue`,-192.2,-1,{turn:.05}),a([G(1.6,.06,3.7,0,1.4)],`dark`,-192.2,-1,{turn:.05}),a([G(2.1,1.7,2.1)],`cream`,-174.2,-9.8,{turn:.55}),a([G(2.1,1.7,2.1)],`cream`,-171.8,-8.3,{turn:.95}),[[-190,-13.5,`rust`,3.4,.9],[-187.5,-11.5,`rust`,1.6,1.3],[-181.8,-10.3,`slate`,1.8,1.2],[-179.5,-10.1,`rust`,1.7,.8],[-176.4,-9.4,`rust`,1.3,1],[-167,-7.6,`dark`,3.2,.7],[-187,-8.8,`rust`,2.2,.9],[-163.5,-.8,`dark`,2,1.3],[-165.4,1.4,`dark`,1.7,1.5],[-168,-21.7,`dark`,2.6,1.1],[-164.8,-20.4,`dark`,2.2,1.3],[-167,-16,`dark`,1.6,1],[-116.8,1.6,`rust`,2.2,.8],[-113.3,4.6,`dark`,1.8,.9],[-119.6,13.5,`slate`,2.3,1.5],[-122.4,12.3,`rust`,1.8,1.6],[-121,9.3,`white`,2.4,.6]].forEach(([e,t,n,r,i],o)=>{let s=r*(.55+.3*f(o)),c=[e,t,{turn:-.24+.5*(f(o+50)-.5)}];a([0,1,2].map(e=>G(r,.09,.12,0,.05,(e-1)*s*.45)),`dark`,...c),a(Array.from({length:5},(e,t)=>G(r*(.2+.3*f(o*9+t)),i*(.35+.65*f(o*9+t+3)),s*(.3+.4*f(o*9+t+6)),r*.6*(f(o*9+t+1)-.5),.14,s*.6*(f(o*9+t+2)-.5),.3*(f(o*9+t+4)-.5))),n,...c),a([[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,t])=>K([e*r/2,.1,t*s/2],[e*r/2,i*.8,t*s/2],.03)),`dark`,...c)});let x=(e,t)=>{let n=(e-.2)*Math.PI/180;return[Math.sin(n)*t*1e3,-Math.cos(n)*t*1e3]},m=(e,t,n,r,i=0)=>{let[o,s]=x(n,r);a(e,t,o,s,{y:0,turn:i})};m([G(158,160,218)],`grey`,316.4,15.32,.1),m([1,-1].flatMap(e=>[-44,44].flatMap(t=>[G(1,139,22,e*79.6,0,t),G(1,34,46,e*79.6,0,t)])),`dark`,316.4,15.32,.1),m([...[1,-1].flatMap(e=>[-98,0,98].map(t=>G(1.2,152,20,e*79.7,0,t))),...[-55,0,55].map(e=>G(26,150,1.2,e,0,109.4))],`white`,316.4,15.32,.1),m([G(116,23,55)],`white`,316.7,15.18),m(on(106,14,12,1.1,12),`grey`,336.1,14.86),m([G(22,97,27),G(30,60,30,26)],`white`,335.6,5.6,.4),m([G(60,28,90)],`white`,323.5,7.92),m(on(60,9,6,.6,8),`grey`,338.3,9.09),m([G(26,70,26)],`white`,338.9,11);for(let e=0;e<16;e++)m([an(12+20*f(e+360),14+40*f(e+300),6+7*f(e+330),8+9*f(e+330))],f(e+390)<.6?`white`:`grey`,300+45*f(e+420),2.2+5*f(e+450),f(e)*3);let C=[-10603,-11057],w=[10548/15263,11037/15263];for(let[e,t,n]of[[12400,-152,12],[9850,-45,11],[9780,67,12.5]]){let r=C[0]+w[0]*e-w[1]*t,i=C[1]+w[1]*e+w[0]*t;a([K([0,0,0],[0,n,0],.16),...[.8,1.7,2.6].map(e=>K([-.75,n-e,.75],[.75,n-e,-.75],.07))],`grey`,r,i,{y:0})}let T=(e,t,n,r)=>a(e,t,C[0]+w[0]*n-w[1]*r,C[1]+w[1]*n+w[0]*r,{turn:Math.atan2(-w[0],-w[1])});T([new p(1,40,14,0,6.2832,0,1.5708).toNonIndexed().scale(24,8.2,24)],`turf`,14400,-35),T([G(20,5.2,.8)],`white`,14368,-21),T([G(7,6.4,5)],`white`,14400,-94),T([G(17,6.2,5),G(17.4,.3,5.4,0,6.2)],`grey`,14420,-72);{let e=C[0]+w[0]*25e3-w[1]*-246,t=C[1]+w[1]*25e3+w[0]*-246;a([G(9,1.6,3),G(3.4,2.2,2.4,.6,1.6),K([.4,3,0],[.4,9,0],.13)],`white`,e,t,{y:-2.6,turn:.9})}let[E,O]=x(181,2.81);for(let e=0;e<6;e++)a([new h(2.4-.2*e,2.6-.2*e,7,20).toNonIndexed().translate(0,3.5+7*e,0)],e%2?`dark`:`white`,E,O,{y:-1});a([new h(1.6,1.8,4.5,16).toNonIndexed().translate(0,44,0)],`dark`,E,O,{y:-1});let A=new z;for(let[e,t]of Object.entries(r))for(let[r,i]of Object.entries(t)){let t=new v(U(i),n[r]);t.castShadow=e===`near`,t.receiveShadow=!0,A.add(t)}return A}($.heightAt)),Q.add(await or(e,{close:ea,colour:si,normal:ci,trees:ta,farTrees:di,grassAt:li,grassColour:ui},$.heightAt)),await e.fx?.use?.(D.map((e,t)=>{let[n,,r]=e.state(e.contact+3).position;return{name:`pad-falcon`,at:[n,0,r],delay:e.contact,mirror:t?`xz`:void 0,dust:[.8,.69,.5],density:[[-5,.9],[-2.5,.45],[-1.2,.3],[.4,.4],[2,.6],[6,.75]],lumps:!0}})),aa=D.map((e,t)=>{let r=function(e,t){let n=new z;n.name=e;let r=(e,t,r=n)=>{let i=new v(e,t);return i.castShadow=i.receiveShadow=!0,r.add(i),i};r(function(){let e=[[0,1.3],[1.5,1.3],[1.62,.62],[1.8,.6],[1.87,.72],[1.87,3.62],[B,3.72],[B,17.62],[1.848,17.66],[1.848,17.78],[B,17.82],[B,39.75],[1.87,39.800000000000004],[1.87,41.25],[B,41.300000000000004]];for(let t=1;t<=40;t++){let n=Math.sin(t/40*Math.PI*.5);e.push([B*(1-n**2.15)**.62,41.300000000000004+3.6999999999999957*n])}return it(e)}(),t.hull);let i=[at()];for(let e=0;e<8;e++){let t=(e+.5)*Math.PI/4;i.push(at().translate(1.27*Math.cos(t),0,1.27*Math.sin(t)))}r(U(i),t.engine);let o=function(){let e=[],t=[],n=(e,t,n,r)=>e.toNonIndexed().translate(n,r,0).rotateY(-t);for(let t=3.8,r=0;t<40;r++){let i=Math.min([2.75,2.75,1.4,2.75,3.1][r%5],40.2-t);e.push(n(new C(.16,i-.03,.3),-nt,1.8800000000000001,t+i/2)),r%3==2&&e.push(n(new C(.2,.34,.46),-nt,1.8800000000000001,t+i)),t+=i}e.push(n(new C(.24,1.5,.62),-nt-.12,1.87,15.6));for(let r of rt){let i=Math.PI/2-r;for(let[e,r]of[[4.7,.62],[6.9,.5],[8.4,.4],[9.9,.22]])for(let a of[-1,1])t.push(n(new C(.2,.1,.07),-i-a*r/B,1.9000000000000001,e));t.push(n(new h(.05,.07,.24,10).rotateZ(-Math.PI/2),-i,1.9300000000000002,10.5));for(let e of[-1,1])t.push(n(new C(.34,.42,.06),-i-e*.17/B,1.9300000000000002,H.y));for(let t of[-1,1])e.push(n(new C(.42,.44,.24),-i-t*.62/B,1.9500000000000002,V.y));e.push(n(new C(.3,.7,.8),-i,1.8900000000000001,le))}for(let r of[0,Math.PI]){e.push(n(new C(.22,.75,.6),r,1.8900000000000001,38.800000000000004));for(let e of[-.18,.18])t.push(n(new h(.075,.04,.14,14).rotateZ(-Math.PI/2),r,2.0500000000000003,38.800000000000004+e))}return{dark:U(e),metal:U(t)}}();r(o.dark,t.dark),r(o.metal,t.strut).castShadow=!1;let s=rt.map(e=>new b().makeRotationY(Math.PI/2-e)),c=function(){let e=[],[t,n,r]=[1.9,1.35,.13],i=(t,n,i,a,o)=>{let s=new C(Math.hypot(i-t,a-n),o,r);s.rotateZ(Math.atan2(a-n,i-t)).translate((t+i)/2,(n+a)/2,0),e.push(s)},[a,o,s,c]=[.32,-n/2,.32+t-.32,n/2];i(a,o,s,o,.05),i(a,c,s,c,.05),i(a,o,a,c,.07),i(s,o,s,c,.05),i(0,0,a,0,.3);for(let e of[1,-1])for(let t=-12;t<24;t++){let n=a+t*.225,r=a,l=s,u=t=>e*(t-n),d=[e*o+n,e*c+n].sort((e,t)=>e-t);r=Math.max(r,d[0]),(l=Math.min(l,d[1]))-r>.02&&i(r,u(r),l,u(l),.022)}return U(e)}().rotateX(Math.PI/2).translate(1.78,le,0);r(U(s.map(e=>c.clone().applyMatrix4(e))),t.fin);let l=(e,t,r)=>{let i=new te(e,t,r);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,n.add(i),i},u=l(function(){let e=[],t=[];for(let t=0;t<=40;t++){let n=t/40,r=Math.sqrt(Math.max(0,1-Math.max(0,(n-.95)/.05)**2)),i=(.98-.66*n**.9)*(.3+.7*r)*(1-.35*Math.max(0,1-n/.06)),a=(.36-.2*n)*(.35+.65*r);for(let t=0;t<24;t++){let r=t/24*2*Math.PI,o=Math.cos(r),s=Math.sin(r),c=s>0?-a*s**.7:.05*Math.min(1,-s*5)-(Math.abs(o)<.8?.07:0);e.push(n*ue,c+.1,Math.sign(o)*Math.abs(o)**.8*i)}}for(let e=0;e<40;e++)for(let n=0;n<24;n++){let r=(n+1)%24,i=e*24+n,a=i+24,o=e*24+r,s=o+24;t.push(i,o,a,o,s,a)}let n=e.length/3;e.push(8.92,.06,0);for(let e=0;e<24;e++)t.push(960+e,960+(e+1)%24,n);let r=new g;return r.setAttribute(`position`,new a(e,3)),r.setAttribute(`uv`,new a(new Float32Array(e.length/3*2),2)),r.setIndex(t),r.computeVertexNormals(),r}(),t.leg,4),d=l(new h(1,1,1,16).rotateZ(-Math.PI/2).translate(.5,0,0),t.strut,12),f=l(new h(1,1,.09,20).rotateZ(-Math.PI/2),t.collar,12);f.castShadow=!1;let p=new b,S=new _,y=new _,x=new ce,m=new _(0,0,1),w=(e,t,n,r,i,a,o,c)=>{p.compose(S.set(r,i,0),x.setFromAxisAngle(m,a),y.set(o,c,c)).premultiply(s[n]),e.setMatrixAt(t,p)};return{object:n,pose:function(e){let t=de+(et-de)*e,n=V.r+Math.cos(t)*tt-H.r,r=V.y+Math.sin(t)*tt-H.y,i=Math.hypot(n,r),a=Math.atan2(r,n),o=Math.cos(a),s=Math.sin(a);for(let e=0;e<4;e++)w(u,e,e,V.r,V.y,t,1,1),[.15,.125,.1].forEach((t,n)=>{let r=i*(n+1)/3,c=n===0?0:i*n/3-.2;w(d,3*e+n,e,H.r+o*c,H.y+s*c,a,r-c,t),w(f,3*e+n,e,H.r+o*(r-.05),H.y+s*(r-.05),a,1,t*1.22)});for(let e of[u,d,f])e.instanceMatrix.needsUpdate=!0}}}(e.id,{...n,hull:n.hull(3.7+11*t)});return Q.add(r.object),{...e,...r}})},update(e){$.uniforms.uTime.value=e,D.forEach((t,n)=>{let[r,,i]=t.state(t.contact).position,a=Math.min(1,Math.max(0,(e-t.contact+2.2)/2.4));$.uniforms.uBurn.value[n].set(r-(n?W[0]:0),i-(n?W[1]:0),a*a*(3-2*a),0)});for(let t of aa){let n=t.state(e);t.object.position.fromArray(n.position),t.object.quaternion.setFromUnitVectors(ra,ia.fromArray(n.axis)),t.pose(n.legs)}},subject(e){let t=D[0].state(e).position;return[t[0],t[1]+20,t[2]]},emitters:function(e){let t=[];for(let n of D){let r=n.state(e),[i,a,o]=r.position,s=r.axis,c=e-n.contact,l=e=>[i+s[0]*e,a+s[1]*e,o+s[2]*e];t.push({id:`${n.id}-engine`,kind:`kerolox`,position:r.position,direction:s.map(e=>-e),velocity:r.velocity,throttle:r.throttle,params:{radius:.46,engines:1,groundY:0,vehicle:n.id}},{id:`${n.id}-boom`,kind:`boom`,position:l(22),direction:s,velocity:r.velocity,throttle:1,params:{vehicle:`falcon`}},{id:`${n.id}-hull`,kind:`metal`,position:l(3),direction:s,velocity:r.velocity,throttle:1,params:{mode:`hull`,contact:n.contact,hotSince:n.contact+.5,gain:1.5}},{id:`${n.id}-vent`,kind:`vent`,position:l(38.6),direction:[-1,.1,0],velocity:r.velocity,throttle:R(7,9,c)*(.25+.6*Math.exp(-(c-7)/8))*(1-R(20,25,c)),params:{radius:.05,length:7}})}return t.push(se(`surf`,`sea`,[285,0,-110],.45,{line:[320,0,830]}),se(`wind`,`wind`,[151,4,93],.3,{}),se(`press`,`crowd`,[-10180,2,-11080],1,{people:400,spread:90})),t}};export{r as default};