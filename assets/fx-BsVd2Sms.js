import{$n as e,B as t,Gt as n,Ln as r,Mt as i,On as a,R as o,Sn as s,at as c,cr as l,dr as u,gt as d,h as f,lr as p,pr as m,sr as h,u as g,wn as _,wt as v,x}from"./three.core-C3HKBKAl.js";import{i as b,n as y,r as S,t as C}from"./standin-BvCJuJ7w.js";import{n as w}from"./preload-helper-Tajvzt7p.js";import{t as T}from"./units-DS6X0ZT1.js";var E=`
precision highp float; precision highp sampler3D;
uniform sampler3D uNoise; uniform float uTime, uDustK, uVapK;
// Up to two baked clouds that do not overlap. gC says which one the code is working in.
#define MAXV 2
int gC = 0;
uniform int uClouds; uniform sampler3D uSmokeA, uSmokeB, uVel, uSmokeA2, uSmokeB2, uVel2;
uniform vec3 uBoxLo[MAXV], uBoxHi[MAXV], uVelScales[MAXV]; uniform vec4 uCloud[MAXV]; /* blend, seconds between frames, densest dust, strength */ uniform vec2 uFlip[MAXV]; uniform float uSize[MAXV]; uniform float uLumps[MAXV], uHaze[MAXV], uFine[MAXV]; uniform vec2 uLife[MAXV]; uniform vec3 uDust[MAXV]; /* how much light the dust gives back */
#define uBoxMin uBoxLo[gC]
#define uBoxMax uBoxHi[gC]
vec3 flip(vec3 q) { return vec3(uFlip[gC].x < 0.0 ? 1.0 - q.x : q.x, q.y, uFlip[gC].y < 0.0 ? 1.0 - q.z : q.z); }
vec3 flow(vec3 q) { q = flip(q); vec3 v = (gC == 0 ? texture(uVel, q) : texture(uVel2, q)).xyz * 2.0 - 1.0; return v * abs(v) * uVelScales[gC] * vec3(uFlip[gC].x, 1.0, uFlip[gC].y); }
vec2 frameA(vec3 q) { q = flip(q); return (gC == 0 ? texture(uSmokeA, q) : texture(uSmokeA2, q)).xy; }
vec2 frameB(vec3 q) { q = flip(q); return (gC == 0 ? texture(uSmokeB, q) : texture(uSmokeB2, q)).xy; }
const float PI = 3.14159265;
float sq(float x) { return x * x; }
uniform vec3 uRayX, uRayY, uRayZ; // the ray through a point of the frame, from the camera's axes (exact at any distance)
vec3 rayDir(vec2 uv) { vec2 c = uv * 2.0 - 1.0; return normalize(uRayZ + uRayX * c.x + uRayY * c.y); }
vec3 boxUv(vec3 p) { return (p - uBoxMin) / (uBoxMax - uBoxMin); }
// x dust, y visible vapour, stored as square roots
vec3 smokeRaw(vec3 p) {
  vec3 q = boxUv(p);
  if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return vec3(0.0);
  // follow the flow between the two stored moments, so slow motion moves instead of cross-fading
  vec4 c = uCloud[gC]; vec3 vel = flow(q) * c.y / (uBoxMax - uBoxMin);
  vec3 s = vec3(mix(frameA(q - vel * c.x), frameB(q + vel * (1.0 - c.x)), c.x), 0.0);
  s *= s; s.x *= c.z; s *= c.w;
  vec3 e = smoothstep(vec3(0.0), vec3(0.06, 0.0001, 0.06), q) * smoothstep(vec3(0.0), vec3(0.06, 0.12, 0.06), 1.0 - q);
  s.xy *= e.x * e.z * smoothstep(0.0, 0.12, 1.0 - q.y);
  return s;
}
// Two clouds normally stand apart. With uNest the second is a finer block inside the first, which has a hole there: add them.
uniform int uNest;
vec3 smokeAll(vec3 p) { vec3 s = smokeRaw(p); if (uNest == 1) { int was = gC; gC = 1 - was; s += smokeRaw(p); gC = was; } return s; }
// extinction per metre: x dust, y vapour
vec2 extinction(vec3 s) { return vec2(s.x * uDustK, s.y * uVapK); }
#define MAXG 16
uniform int uGas; uniform vec4 uGasPos[MAXG]; /* w exit radius */ uniform vec4 uGasDir[MAXG]; /* w throttle */ uniform vec4 uGasP[MAXG]; /* length, spread, optical depth across at the exit, speed */
// White gas: cold nitrogen or air, vents, sprayed water. It shows as fog, so it is lit, not glowing.
float gasJet(vec3 p, int j) {
  vec3 ax = uGasDir[j].xyz; vec4 g = uGasP[j]; float r0 = uGasPos[j].w; vec3 v = p - uGasPos[j].xyz; float s = dot(v, ax);
  if (s < 0.0 || s > g.x * 1.25) return 0.0;
  vec3 rv = v - ax * s; float r = length(rv), w = r0 + s * g.y; if (r > w * 2.4) return 0.0;
  vec3 e1 = normalize(cross(ax, abs(ax.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), e2 = cross(ax, e1);
  float adv = s - g.w * uTime, L = g.x, sc = L * g.y * 1.6; vec2 q = vec2(dot(rv, e1), dot(rv, e2));
  float a = texture(uNoise, vec3(q / (sc * 3.0), fract(adv * 0.6 / (sc * 7.0) + 0.23 * float(j)))).x - 0.5;
  vec4 b = texture(uNoise, vec3(q / (sc * 1.2), fract(adv * 0.75 / (sc * 2.6) + 0.41 * float(j))) + 0.4);
  float c = texture(uNoise, vec3(q / (sc * 0.45), fract(adv * 0.85 / (sc * 0.95))) + 0.7).x - 0.5;
  float far = s / L, n = a * 1.2 + (b.x - 0.5) * 1.1 + c * 0.7, rr = r / w + n * (0.12 + 0.9 * far);
  // long streaks drawn out by the flow, soft edge, a few clear lanes
  float st = texture(uNoise, vec3(q / (r0 + s * g.y) * 0.21, fract(adv / (sc * 16.0) + 0.17 * float(j)))).z;
  float body = exp(-1.9 * rr * rr) * (0.15 + 1.7 * b.y * smoothstep(0.2, 0.75, st)) * smoothstep(2.4, 1.6, r / w);
  return g.z / (2.0 * w) * (0.35 + 0.65 * r0 / w) * body * smoothstep(1.1, 0.45, far + n * 0.35) * smoothstep(0.0, 2.5, s / r0) * uGasDir[j].w;
}
// The same gas at night under lamps (params.color): thin it is that colour, thick it is white. Clear and smooth at the
// nozzle, it swings about and ends in torn puffs. Sets gThick to how thick it is here, 0 to 1.
uniform vec3 uGasTint[16]; float gThick;
float coldJet(vec3 p, int j) {
  vec3 ax = uGasDir[j].xyz; vec4 g = uGasP[j]; float r0 = uGasPos[j].w; vec3 v = p - uGasPos[j].xyz; float s = dot(v, ax); gThick = 0.0;
  if (s < 0.0 || s > g.x * 1.25) return 0.0;
  vec3 rv = v - ax * s, e1 = normalize(cross(ax, abs(ax.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), e2 = cross(ax, e1);
  float L = g.x, far = s / L, w = r0 + s * g.y; vec2 q = vec2(dot(rv, e1), dot(rv, e2)); if (length(q) > w * 2.4) return 0.0;
  // eddies slow down as they are carried out, so they bunch up and swell towards the end
  float adv = s - g.w * 0.35 * uTime, sc = 0.35 + 0.1 * L, id = 0.23 * float(j);
  vec4 S = texture(uNoise, vec3(id, 0.4, fract(adv / (sc * 24.0)))) - 0.5; q += S.xy * s * 0.22;
  vec4 A = texture(uNoise, vec3(q / (sc * 7.0), fract(adv / (sc * 9.0) + id))) - 0.5, B = texture(uNoise, vec3(q / (sc * 2.6), fract(adv / (sc * 3.1) + id)) + 0.4) - 0.5, C = texture(uNoise, vec3(q / (sc * 0.9), fract(adv / (sc * 1.0))) + 0.7) - 0.5;
  float torn = smoothstep(0.05, 0.7, far) * smoothstep(1.4, 2.8, L), n = A.x * 1.4 + B.x * 1.2 + C.x * 0.8;
  float rr = length(q) / w + n * (0.08 + 1.7 * torn), lump = 0.5 + (A.y + B.y * 1.2 + C.y * 0.8) * (0.3 + 1.5 * torn);
  float body = smoothstep(1.25, 0.25, rr) * mix(1.0, smoothstep(0.1, 0.75, lump) * 1.7, torn) * smoothstep(1.12, 0.6, far + n * 0.55);
  gThick = clamp(body * mix(0.35, 0.75, torn) * g.z * 0.2, 0.0, 1.0);
  return g.z / (2.0 * w) * (0.35 + 0.65 * r0 / w) * body * smoothstep(0.0, 2.5, s / r0) * uGasDir[j].w;
}
uniform int uLamps; uniform vec4 uLampPos[8]; /* w cos inner */ uniform vec4 uLampDir[8]; /* w cos outer */ uniform vec3 uLampI[8]; // candela
vec3 lampAt(int k, vec3 p, out vec3 to) {
  vec3 v = uLampPos[k].xyz - p; float d2 = max(dot(v, v), 0.04); to = v / sqrt(d2);
  return uLampI[k] / d2 * smoothstep(uLampDir[k].w, max(uLampPos[k].w, uLampDir[k].w + 1e-4), dot(-to, uLampDir[k].xyz));
}
vec2 hitBox(vec3 o, vec3 d, vec3 lo, vec3 hi) {
  vec3 a = (lo - o) / d, b = (hi - o) / d, m = min(a, b), M = max(a, b);
  return vec2(max(max(m.x, m.y), max(m.z, 0.0)), min(M.x, min(M.y, M.z)));
}
`,D=e=>E+`
in vec2 vUv; ${Array.from({length:e},(e,t)=>`layout(location = ${t}) out vec4 o${t};`).join(` `)}
uniform float uSlice[${e}]; uniform int uWhich; uniform vec3 uSunDir;
#define NF 4
uniform vec4 uFlame[NF]; uniform float uFlameI[NF];
float ext(vec3 p) { vec2 e = extinction(smokeAll(p)); return e.x + e.y; }
vec4 light(float slice) {
  gC = uWhich; vec3 p = mix(uBoxMin, uBoxMax, vec3(vUv, slice));
  float far = uNest == 1 ? hitBox(p, uSunDir, uBoxLo[0], uBoxHi[0]).y : hitBox(p, uSunDir, uBoxMin, uBoxMax).y, tau = 0.0, prev = 0.0, tau2 = 0.0;
  if (uLamps == 0)
  for (int i = 0; i < 28; i++) { float a = far * sq((float(i) + 1.0) / 28.0); tau += ext(p + uSunDir * 0.5 * (a + prev)) * (a - prev); prev = a; }
  // by night the two brightest lamps take the sun's place
  for (int k = 0; k < min(uLamps, 2); k++) {
    vec3 v = uLampPos[k].xyz - p; float l = length(v), f = min(l, hitBox(p, v / l, uBoxMin, uBoxMax).y), a = 0.0;
    for (int i = 0; i < 16; i++) a += ext(p + v / l * f * sq((float(i) + 0.5) / 16.0)) * f * (float(i) * 2.0 + 1.0) / 256.0;
    if (k == 0) tau = a; else tau2 = a;
  }
  float sky = 0.0;
  for (int k = 0; k < 5; k++) {
    float a = float(k) * 2.513; vec3 d = k == 4 ? vec3(0, 1, 0) : normalize(vec3(cos(a), 0.8, sin(a)));
    float f = min(hitBox(p, d, uBoxMin, uBoxMax).y, 60.0), t = 0.0, pr = 0.0;
    for (int i = 0; i < 8; i++) { float b = f * sq((float(i) + 1.0) / 8.0); t += ext(p + d * 0.5 * (b + pr)) * (b - pr); pr = b; }
    sky += (0.45 * exp(-t * 0.35) + 0.55 * exp(-t * 0.07)) / 5.0; // pale dust hardly absorbs: light gets deep by bouncing
  }
  float fl = 0.0;
  for (int k = 0; k < NF; k++) {
    if (uFlameI[k] <= 0.0) continue;
    vec3 v = uFlame[k].xyz - p; float r2 = dot(v, v), t = 0.0;
    for (int i = 0; i < 12; i++) t += ext(p + v * (float(i) + 0.5) / 12.0);
    t *= sqrt(r2) / 12.0;
    // light creeps through thick dust by scattering again and again, so it fades slower than exp(-t)
    fl += uFlameI[k] / (r2 + sq(uFlame[k].w)) * (0.5 * exp(-t) + 0.5 * exp(-0.16 * t));
  }
  return vec4(tau, sky, fl * 1e-3, tau2);
}
void main() {
  vec4 r[${e}]; for (int i = 0; i < ${e}; i++) r[i] = light(uSlice[i]);
  ${Array.from({length:e},(e,t)=>`o${t} = r[${t}];`).join(` `)}
}`,O=E+`
#ifdef CORE
HAZE_CHUNK
#endif
in vec2 vUv; layout(location = 0) out vec4 oLight; layout(location = 1) out vec4 oTrans;
uniform sampler3D uLightVol, uLightVol2; uniform sampler2D uDist;
vec4 lightAt(vec3 q) { return gC == 0 ? texture(uLightVol, q) : texture(uLightVol2, q); }
#ifdef CORE
uniform vec4 uDepthP; uniform vec3 uForward; // reversed depth: view distance = P14 / (d + P10), 0 is sky
#endif
uniform vec3 uCam, uSunDir, uSunE, uSkyE, uGroundE; uniform vec2 uRes; uniform float uFrameSeed, uWeight;
uniform float uFoot, uEdge, uDetail, uGroundY, uShutter; uniform int uSteps, uPlumeSteps;
#define MAXJ 13
uniform int uJets; uniform vec4 uJetPos[MAXJ]; /* xyz exit centre, w exit radius */ uniform vec4 uJetDir[MAXJ]; /* w throttle */
uniform vec3 uJetShape; /* bright length, sooty optical depth across, peak temperature */
uniform vec3 uGlow; /* blue-violet gas glow, nits per metre */
uniform vec3 uFlameCol; uniform vec4 uJetForm; /* swelling just past the nozzle, narrowing at the end, shock cells, torn from the start */
#define MAXC 3
uniform int uClusters; uniform vec4 uCluster[MAXC]; /* w effective nozzle radius of the group */ uniform vec4 uClusterP[MAXC]; /* throttle, flame length in metres */ uniform vec2 uBurn; /* where bright burning starts (nozzle radii), extra spread */ uniform float uSpeed;

float dots(uvec2 p) { uint h = p.x * 1597334677u ^ p.y * 3812015801u; h = (h ^ (h >> 16)) * 2246822519u; h = (h ^ (h >> 13)) * 3266489917u; return float((h ^ (h >> 16)) >> 8) / 16777216.0; }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / (4.0 * PI * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }

// Light of a black body at T, linear sRGB in nits (fit; 2042 K gives 6e5 cd/m2)
vec3 blackbody(float T) {
  vec3 c = vec3(1.0, 0.0, 0.0); float x = clamp(T, 900.0, 4000.0);
  vec3 w = vec3(612.0, 549.0, 465.0), L = vec3(0.0);
  L = pow(vec3(600.0) / w, vec3(5.0)) * exp(-1.4388e7 / (w * x));
  return L * 6.0e5 / exp(-1.4388e7 / (560.0 * 2042.0)) * vec3(1.28, 0.93, 0.98);
}

// Dense cold gas under lamps: compact puffs with crisp rims, down to two eddies finer than the haze has, and a sharp flat base.
vec3 carved(vec3 p) {
  vec3 q = boxUv(p); if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return vec3(0.0);
  float small = uFine[gC], Z = uSize[gC]; bool crisp = small > 0.0; // without lumpFine a cloud looks as it always has
  // A crisp cloud is pushed too far to skip points where the bake is empty: that cut it along the grid
  if (!crisp) { vec3 s0 = smokeRaw(p + vec3(0.0, Z, 0.0)) + smokeRaw(p); if (s0.x + s0.y < 2e-4) return vec3(0.0); }
  vec3 vel = flow(q);
  // two copies ride on the flow for a while each and cross-fade. Too short and they boil, too long and the coarse wind shears them into blocks
  float U = uLife[gC].x * sqrt(Z), T = uLife[gC].y * sqrt(Z), tu = uTime / U, ta = uTime / T, a = fract(ta), b = fract(ta + 0.5), wb = abs(2.0 * a - 1.0), wu = abs(2.0 * fract(tu) - 1.0);
  vec4 A = vec4(0.0), B = vec4(0.0), C = vec4(0.0);
  for (int k = 0; k < 2; k++) {
    float h = 0.5 * float(k), w = k == 0 ? 1.0 - wb : wb, W = k == 0 ? 1.0 - wu : wu; vec3 seed = vec3(17.3, 5.1, 9.7);
    vec3 M = p - vel * (fract(tu + h) - 0.5) * U + seed * (floor(tu + h) + 0.74 * h), m = p - vel * (fract(ta + h) - 0.5) * T + seed * (floor(ta + h) + 0.74 * h);
    A += W * texture(uNoise, M / (61.0 * Z)); B += W * texture(uNoise, M.yzx / (23.0 * Z) + 0.31); C += w * texture(uNoise, m.zxy / (8.3 * Z) + 0.62);
  }
  A -= 0.5; B -= 0.5; C -= 0.5; float gain = 1.0 + 0.6 * wu * (1.0 - wu); // cross-fading flattens noise a little
  float calm = smoothstep(0.0, 1.5 * Z, p.y - uGroundY);
  vec3 push = (vec3(A.x, A.w * 0.7, A.z) * 9.0 + vec3(B.w, B.x * 0.8, B.z) * 5.5 + vec3(C.x, C.z, C.w) * mix(1.1, 4.0, small)) * gain * uDetail * Z;
  if (!crisp) push.y *= calm;
  push.xz += vec2(A.x + B.x * 0.6, A.z + B.z * 0.6) * 5.0 * Z * uFoot * (1.0 - calm); // near the ground its rim runs ahead in tongues
  float wf = crisp ? wb : 1.0 - wb; // each copy must be faint when it restarts; the old weights are the wrong way round
  vec3 mf = p - vel * (b - 0.5) * T, mg = p - vel * (a - 0.5) * T; vec4 F = mix(texture(uNoise, mg / (3.4 * Z) + 0.13), texture(uNoise, mf / (3.4 * Z) + 0.57), wf) - 0.5;
  push.xz += (vec2(C.w, C.y) * 2.5 + F.xz * 1.6) * Z * (1.0 - calm); // and is lumpy there too, not hung like a curtain
  vec3 at = max(p + push, vec3(-1e9, uGroundY + 0.01, -1e9));
  // near the ground a crisp cloud's heights are squeezed, not cut off: that hung it down in drips
  float h = max(p.y - uGroundY, 0.01); if (crisp) at.y = uGroundY + (push.y > 0.0 ? h + push.y * h / (h + push.y) : h * h / (h - push.y));
  vec3 s = smokeRaw(at);
  vec4 G = mix(texture(uNoise, mg.zxy / (1.3 * Z)), texture(uNoise, mf.zxy / (1.3 * Z) + 0.41), wf);
  float fine = F.y * mix(0.32, 0.55, small) + (G.y - 0.5) * mix(0.18, 0.3, small);
  float d = s.x + s.y, puff = 0.5 + (A.y * 0.6 + B.y * 0.8 + C.y * mix(0.6, 1.2, small) + fine) * gain;
  float edge = d / (d + 0.12), cut = clamp(0.88 - puff * 0.8, 0.05, 0.9);
  s.xy *= smoothstep(cut, cut + 0.14, edge) * (0.6 + 0.8 * puff) * 2.5;
  s.z = smoothstep(0.25, 0.8, 0.5 + A.z * 1.3 + B.w * 0.5); // where paler ground was picked up
  return s;
}

// Eddies smaller than the simulation's cells. The lookup point is pushed about by noise, which folds the cloud's
// surface into billows; then the thin parts are worn away. Both ride on the flow.
vec3 haze(vec3 p) {
  vec3 q = boxUv(p); if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return vec3(0.0);
  vec3 s0 = smokeRaw(p + vec3(0.0, uHaze[gC], 0.0)) + smokeRaw(p); if (s0.x + s0.y < 2e-4) return vec3(0.0);
  vec3 vel = flow(q);
  // two copies ride on the flow for a while each and cross-fade; any longer and the coarse wind shears them into blocks
  float Z = uHaze[gC], T = 2.4 * sqrt(Z), ta = uTime / T, a = fract(ta), b = fract(ta + 0.5), wb = abs(2.0 * a - 1.0);
  vec4 A = vec4(0.0), B = vec4(0.0), C = vec4(0.0); float W = 0.0;
  for (int k = 0; k < 2; k++) {
    float ph = k == 0 ? a : b, id = k == 0 ? floor(ta) : floor(ta + 0.5) + 0.37, w = k == 0 ? 1.0 - wb : wb;
    vec3 m = p - vel * (ph - 0.5) * T + vec3(17.3, 5.1, 9.7) * id;
    A += w * texture(uNoise, m / (61.0 * Z)); B += w * texture(uNoise, m.yzx / (23.0 * Z) + 0.31); C += w * texture(uNoise, m.zxy / (8.3 * Z) + 0.62); W += w * texture(uNoise, m / (vec3(34.0, 150.0, 34.0) * Z) + 0.17).x;
  }
  A -= 0.5; B -= 0.5; C -= 0.5; float gain = 1.0 + 0.6 * abs(2.0 * a - 1.0) * (1.0 - wb); // cross-fading flattens noise a little
  float calm = smoothstep(0.0, 5.0 * Z, p.y - uGroundY);
  vec3 push = (vec3(A.x, A.w * 0.7, A.z) * 6.0 + vec3(B.w, B.x * 0.8, B.z) * 3.0 + vec3(C.x, C.z, C.w) * 0.9) * gain * uDetail * Z;
  push.y *= calm; push.xz += vec2(A.x + B.x * 0.6, A.z + B.z * 0.6) * 8.0 * Z * uFoot * (1.0 - calm); // near the ground its rim runs ahead in tongues
  vec3 s = smokeRaw(max(p + push, vec3(-1e9, uGroundY + 0.01, -1e9)));
  // Real pad dust is a soft haze (NASA, 2024 and 2025 landings): uneven, faintly streaked upwards, never worn into lumps.
  float puff = (A.y * 0.6 + B.y * 0.7 + C.y * 0.5) * gain;
  s.xy *= clamp(1.0 + (1.1 * (W - 0.5) + 0.9 * puff) * uDetail, 0.15, 2.0);
  // where the cloud thins out towards its rim it lifts off the ground in tatters instead of ending on a ruled line
  // Its front is a thin sheet running ahead in tongues, so the ground shows through before the bank closes over it.
  float y = p.y - uGroundY, thin = 1.0 - smoothstep(0.0, 0.09, s0.x * 0.5), tongue = clamp(0.5 + A.w * 1.6 + B.x * 1.5 + C.x * 1.1, 0.0, 1.0);
  float foot = Z * mix(1.6, 6.0, thin) * (0.25 + tongue);
  s.xy *= mix(1.0, smoothstep(0.0, 1.0, y / max(foot, 0.05 * Z) + 0.12), uFoot * smoothstep(8.0 * Z, 0.0, y) * mix(0.45, 0.9, thin));
  s.z = smoothstep(0.25, 0.8, 0.5 + A.z * 1.3 + B.w * 0.5); // where paler ground was picked up
  return s;
}
vec3 detailed(vec3 p) {
  if (uHaze[gC] <= 0.0) return smokeAll(p); // size 0: as solved, nothing added
  float l = uLumps[gC]; vec3 h = vec3(0.0), c = vec3(0.0); // each called from one place only: the compiler copies them in, and a second call adds half a minute
  if (l < 1.0) h = haze(p);
  if (l > 0.0) c = carved(p);
  return mix(h, c, l); // lobes dissolving into haze
}

// Fire of one engine. Returns emission (nits per metre) and absorption (per metre).
// Kerolox leaves the nozzle full of glowing soot. Methalox leaves it nearly clear and violet, with shock cells,
// and only burns bright further down where the fuel-rich gas has mixed with air (uBurn.x nozzle radii below the exit).
vec4 fire(float rr, float tail, float soot, vec4 nB, float nC, float scale) {
  float body = smoothstep(1.14, 0.66, rr) * smoothstep(1.12, 0.60, tail) * soot;
  float depth = clamp((1.04 - rr) / 0.85, 0.0, 1.0);
  float T = uJetShape.z * (0.60 + 0.42 * pow(depth, 0.55) - 0.13 * smoothstep(0.25, 1.1, tail) + 0.16 * (nC - 0.5) + 0.10 * (nB.y - 0.5));
  float ka = uJetShape.y / scale * body * (0.25 + 1.5 * nB.y);
  return vec4(blackbody(T) * ka, ka);
}
float jetLength(int j) { return uJetShape.x * (0.45 + 0.55 * uJetDir[j].w); }
float jetWidth(int j, float x) {
  float r0 = uJetPos[j].w, e = clamp(x / (jetLength(j) * 1.15), 0.0, 1.0);
  return r0 * ((0.93 + 0.018 * x) * (1.0 - uJetForm.y * e * e) + 0.10 * (1.0 - exp(-x * 0.35)) + uJetForm.x * (1.0 - exp(-x * 0.55)) * (1.0 - uJetForm.y * e * e) + uBurn.y * max(0.0, x - uBurn.x * 0.6));
}
vec4 plume(vec3 p, int j) {
  vec3 ax = uJetDir[j].xyz; float th = uJetDir[j].w, r0 = uJetPos[j].w;
  vec3 v = p - uJetPos[j].xyz; float s = dot(v, ax); if (s < -0.05 * r0) return vec4(0.0);
  vec3 rv = v - ax * s; float r = length(rv), x = s / r0, L = jetLength(j);
  float room = max(p.y - uGroundY, 0.0), late = smoothstep(uBurn.x * 0.55, uBurn.x * 1.25 + 0.01, x);
  float w = jetWidth(j, x);
  if (r > w * 3.0 + r0) return vec4(0.0);
  float adv = s - uSpeed * uTime, sc = r0 * 1.9; // must not vary along the jet: adv is large
  vec3 e1 = normalize(cross(ax, vec3(0.0, 0.0, 1.0))), e2 = cross(ax, e1);
  vec3 q = vec3(dot(rv, e1), dot(rv, e2), 0.0);
  // eddies grow downstream; three sizes, each carried along at its own speed
  vec4 nA = texture(uNoise, vec3(q.xy / (sc * 4.6), fract(adv * 0.55 / (sc * 8.0) + 0.17 * float(j))));
  vec4 nB = texture(uNoise, vec3(q.xy / (sc * 2.1), fract(adv * 0.7 / (sc * 3.6) + 0.37 * float(j))) + 0.4);
  vec4 nC = texture(uNoise, vec3(q.xy / (sc * 0.9), fract(adv * 0.8 / (sc * 1.5))) + 0.7);
  if (late > 0.0) { // wider down here, so larger eddies take over
    vec4 nD = texture(uNoise, vec3(q.xy / (sc * 9.0), fract(adv * 0.5 / (sc * 15.0))) + 0.15); nC = mix(nC, nB, late * 0.6); nB = mix(nB, nA, late * 0.7); nA = mix(nA, nD, late);
  }
  float n = (nA.x - 0.5) * 1.5 + (nB.x - 0.5) * 1.1 + (nC.x - 0.5) * 0.8;
  float grow = max(1.0 - exp(-x / 9.0), uJetForm.w);
  float rr = r / w + n * (0.10 + 0.95 * grow);
  float tail = x / L + ((nA.w - 0.5) * 0.9 + n * 0.35) * (1.0 - 0.45 * uJetForm.y);
  float over = 1.0; // methalox ends: solid to its length, torn curls for a fifth more, then nothing, and no violet left behind (Flight 5, 600 mm still)
  if (uBurn.x > 0.0) { tail = x / L + (nA.w - 0.5) * 0.22 + n * 0.16; over = smoothstep(1.12, 0.72, tail); float tear = smoothstep(0.55, 1.05, x / L); rr = mix(rr, r / w + 2.4 * (nA.x - 0.5) + 1.6 * (nB.x - 0.5) + 0.3 * (nC.x - 0.5) + 0.35, tear); }
  // kerolox: a smooth white rod with a clean end 15 to 16 m down, then a thin violet wisp to the ground (CRS-8 and CRS-11 at 2160p, Falcon Heavy webcast)
  bool rod = uBurn.x <= 0.0 && uJetForm.w <= 0.0;
  if (rod) { float m = smoothstep(0.0, 14.0, x); rr = r / w + m * (0.55 * (nA.x - 0.5) + 0.22 * (nB.x - 0.5) + 0.10 * (nC.x - 0.5)); tail = x / L + 0.22 * (nA.w - 0.5) + 0.10 * (nB.w - 0.5); }
  float soot = uBurn.x > 0.0 ? smoothstep(-0.15, 0.75, late * 1.15 - 0.4 + n * 0.7) * late : smoothstep(-0.3, 1.6, x + uJetForm.w * n * 5.0);
  float fray = smoothstep(2.0, 0.9, rod ? tail * 0.95 : tail + n * 0.3); vec4 f = fire(rr, tail, soot, nB, nC.y, 2.0 * w);
  // clear hot gas: blue-violet, outlives the soot
  float gas = smoothstep(1.35, 0.3, r / w + n * (0.15 + 0.5 * grow)) * exp(-x / (max(L, uBurn.x) * 1.1)) * fray * over * (0.25 + 1.5 * nB.y) * (rod ? 1.0 + 3.0 * smoothstep(0.75, 1.1, tail) : 1.0);
  // shock cells: a bright disc, then a cone that fades down to the next
  float cl = 4.7 * (0.8 + 0.2 * th / 0.65), c = x / cl + 0.62, k = fract(c), up = 1.0 - k;
  // each cell pinches to a bright point: a cone that narrows into it, a short flare after it
  float a1 = exp(-sq(r / (r0 * (0.10 + 0.42 * k)))) * exp(-k * 7.0), a2 = exp(-sq(r / (r0 * (0.10 + 1.1 * up)))) * exp(-up * 4.5);
  float shock = (a1 + 0.55 * a2) * exp(-x / 26.0) * (0.75 + 0.5 * nB.y);
  f.rgb += uGlow * (gas * 0.75 + 22.0 * uJetForm.z * shock * over) * th;
  float gnd = exp(-room / (0.35 * r0)) * exp(-sq(r / (w * 1.5)));
  f.rgb += (uGlow * 4.0 + blackbody(1500.0) * 0.02 * nB.y) * gnd * over * th;
  return f * smoothstep(0.0, 0.12, th);
}
// Fire that has met the ground and runs outward along it, for the whole cluster.
vec4 groundFire(vec3 p, int c) {
  float th = uClusterP[c].x, r0 = uCluster[c].w, H = max(uCluster[c].y - uGroundY, 0.0), y = p.y - uGroundY;
  vec2 d = p.xz - uCluster[c].xz; float r = length(d), left = uClusterP[c].y - H; // flame length still unburnt at the ground
  // Where it lands it burns again as a thin clipped sheet, 11 m across and 1 m thick (GOES-U, 13 m up), ringed by broken orange tongues.
  // Kerolox: those reach about 30 m across and 3 m high on CRS-11 and Falcon Heavy (missing on GOES-U), and the column meets them without flaring.
  // It is lit from about 25 m up, when the column above has already burnt out (CRS-11).
  float sheet = smoothstep(38.0, 25.0, H); if (left <= 0.0 && sheet <= 0.0) return vec4(0.0);
  float Rs = r0 * mix(2.0, 7.4, sheet);
  bool rod = uBurn.x <= 0.0 && uJetForm.w <= 0.0; float ring = rod ? mix(7.0, 19.0, smoothstep(3.0, 12.0, H)) : 12.0; // 10 m across at touchdown
  float near = smoothstep(26.0, 3.0, H) * (rod ? smoothstep(12.0, 3.0, H) : 1.0), thick = r0 * (0.35 + (0.9 + 1.3 * uJetForm.x) * near) * (exp(-r / (3.0 * r0)) + 0.22) + 0.03 * r; if (y > max(thick, (rod ? 2.8 : 1.7) * r0 + 0.03 * r) * 2.5) return vec4(0.0);
  float a = atan(d.y, d.x), R = r + 5.0 * r0;
  // noise lives in (angle, log r, y/r): eddies keep their shape and swell as they are carried outward
  float adv = log(R / r0) - uTime * uSpeed * 0.022 / r0, h = y / R;
  vec3 q = vec3(cos(a), sin(a), 0.0), up = vec3(0.0, 0.0, 1.0);
  vec4 nA = texture(uNoise, q * 0.5 + h * vec3(0.37, 0.21, 0.6) + up * adv * 0.5);
  vec4 nB = texture(uNoise, q * 1.15 + h * vec3(-0.7, 0.9, 0.9) + up * adv * 1.25 + 0.3);
  vec4 nC = texture(uNoise, q * 2.7 + h * vec3(1.9, -1.6, 1.7) + up * adv * 2.9 + 0.6);
  float n = (nA.x - 0.5) * 1.3 + (nB.x - 0.5) * 1.1 + (nC.x - 0.5) * 0.8;
  // a soft ball of light where the jet lands, thinning outward into torn, cooler wisps: no edge, no disc
  float w = r0 * mix(1.6, 3.2, near) * (1.0 - 0.3 * sheet), e = r / w, hot = exp(-e * e), veil = exp(-r / (r0 * mix(2.4, 5.0, near)));
  float body = exp(-sq(y / (thick * (0.7 + 0.8 * hot)))) * (hot + 0.35 * veil * (1.0 - sheet) * smoothstep(-0.25, 0.55, n)) * smoothstep(-0.9, 0.5, n + 1.2 * hot);
  float rim = r / Rs * (1.0 + 0.55 * n), low = r0 * (0.95 - 0.65 * smoothstep(0.0, 1.0, r / Rs)) * (0.6 + 0.8 * nC.x);
  float disc = 0.5 * sq(smoothstep(1.0, 0.25, rim)) * sheet * exp(-sq(y / low));
  body = max(body, disc); hot = max(hot, min(1.0, 2.6 * disc));
  float tongue = smoothstep(0.05, 0.75, n + 0.55 - 1.15 * r / (ring * r0)) * smoothstep((ring + (rod ? 1.0 : 2.0)) * r0, 0.5 * ring * r0, r) * sheet;
  body = max(body, 0.16 * tongue * exp(-sq(y / (r0 * (rod ? (0.5 + 1.7 * nB.x) * (0.6 + r / (16.0 * r0)) : 0.4 + 0.8 * nB.x)))));
  float ka = uJetShape.y / (4.0 * thick) * body * (0.35 + 1.3 * nB.y);
  vec4 f = vec4(blackbody(uJetShape.z * (0.74 + 0.24 * hot + 0.12 * (nC.y - 0.5))) * ka, ka);
  f.rgb *= mix(vec3(0.9, 0.42, 0.14), vec3(1.0), hot); return f * smoothstep(0.0, 0.12, th);
}

// A small lazy fire: residual gas burning on a hull or on the pad, rising by its own heat.
uniform int uFires; uniform vec4 uFirePos[4]; /* w half-width at the base */ uniform vec4 uFireP[4]; /* height, strength, own phase, how hot 0 to 1 */
vec4 lazyFire(vec3 p, int j) {
  vec4 o = uFirePos[j], f = uFireP[j]; vec3 v = p - o.xyz; float H = f.x, w = o.w, h = v.y / H, u = 2.2 * sqrt(H);
  if (h < -0.3 || h > 1.9) return vec4(0.0);
  float up = max(h, 0.0), adv = v.y - u * uTime;
  vec4 S = texture(uNoise, vec3(f.z, fract((v.y * 0.35 - u * 0.5 * uTime) / (H * 5.0)), 0.3)); // sways as a whole
  v.xz += (S.xz - 0.5) * 2.6 * w * up;
  vec4 A = texture(uNoise, vec3(v.x / (w * 6.0), fract(adv / (w * 11.0)), v.z / (w * 6.0) + f.z));
  vec4 B = texture(uNoise, vec3(v.x / (w * 2.3), fract(adv / (w * 5.0)), v.z / (w * 2.3) + f.z) + 0.4);
  float n = (A.x - 0.5) * 1.5 + (B.x - 0.5) * 1.0, r = length(v.xz) / (w * (0.75 + 0.75 * up * exp(-1.6 * up) * 2.0));
  float tail = up + n * 1.1 * (0.25 + up), rr = r + n * (0.5 + 0.9 * up);
  float body = smoothstep(1.1, 0.5, rr) * smoothstep(1.1, 0.45, tail) * smoothstep(-0.1, 0.22, h + n * 0.25 - 0.22 * r * r + 0.1) * f.y;
  float ka = 1.1 / w * body * (0.3 + 1.4 * B.y);
  return vec4(blackbody(mix(1330.0, 1880.0, f.w) - 330.0 * smoothstep(0.1, 1.0, tail) + 260.0 * (B.w - 0.5)) * ka, ka);
}

// The stretch of the ray that passes through one jet: a cylinder as wide as the jet is where the ray comes closest.
vec2 through(vec3 rd, vec3 o, vec3 ax, float len, float wNear, float wFar, float s0, out float miss) {
  vec3 v = uCam - o; float b = dot(rd, ax), d = dot(rd, v), e = dot(ax, v), k = max(1.0 - b * b, 1e-5);
  float t = (b * e - d) / k, R = abs(b) > 0.75 ? max(wNear, wFar) : wNear;
  vec3 c = v + rd * t; c -= ax * dot(c, ax); float m2 = dot(c, c); miss = sqrt(m2);
  if (m2 > R * R) return vec2(1.0, -1.0);
  float h = sqrt((R * R - m2) / k), lo = t - h, hi = t + h;
  if (abs(b) > 1e-4) { float p = (s0 - e) / b, q = (len - e) / b; lo = max(lo, min(p, q)); hi = min(hi, max(p, q)); } else if (e < s0 || e > len) return vec2(1.0, -1.0);
  return vec2(max(lo, 0.0), hi);
}
// How far along the axis the ray comes closest to it
float nearest(vec3 rd, vec3 o, vec3 ax) { vec3 v = uCam - o; float b = dot(rd, ax); return (dot(ax, v) - b * dot(rd, v)) / max(1.0 - b * b, 1e-5); }
#define MAXS 32
void main() {
  vec3 rd = rayDir(vUv);
  float dist = texture(uDist, vUv).r;
#ifdef CORE
  dist = dist <= 0.0 ? 1e9 : uDepthP.y / (dist + uDepthP.x) / max(dot(rd, uForward), 1e-3);
#endif
  // Live: a regular pattern, which blurs well. Averaged sub-frames (seed 1 and up): a random start for each pixel, because the regular one leaves a ripple.
  float j0 = fract((uFrameSeed < 1.0 ? ign(gl_FragCoord.xy) : dots(uvec2(gl_FragCoord.xy))) + uFrameSeed);
  vec3 L = vec3(0.0), Tr = vec3(1.0); float hot = 0.0, wsum = 1e-6, tsum = 0.0;
  // every jet has its own span on the ray, sampled finely however thin it is on screen
  vec3 seg[MAXS]; int ns = 0; float pa = 1e9, pb = -1e9;
  for (int j = 0; j < uJets; j++) {
    vec3 ax = uJetDir[j].xyz, o = uJetPos[j].xyz; float r0 = uJetPos[j].w, len = max(jetLength(j) * 2.2, uBurn.x * 1.6) * r0, m;
    if (ax.y < -1e-3) len = min(len, (o.y - uGroundY) / -ax.y + r0);
    float sn = clamp(nearest(rd, o, ax), 0.0, len), w = jetWidth(j, sn / r0); vec2 g = through(rd, o, ax, len, 2.3 * w, 2.3 * jetWidth(j, len / r0), -0.05 * r0, m);
    if (m < 5.0 * w && dist > dot(o + ax * sn - uCam, rd)) hot = max(hot, exp(-sq(m / (w * 1.9))) * step(1e-3, sn) * step(sn, len * 0.999));
    g.y = min(g.y, dist); if (g.y > g.x) { seg[ns++] = vec3(g, (g.y - g.x) / float(uPlumeSteps) * 2.0); }
  }
  int nj = ns; // spans below nj are jets
  for (int c = 0; c < uClusters; c++) {
    float left = uClusterP[c].y - (uCluster[c].y - uGroundY); if (left <= 0.0 && uCluster[c].y - uGroundY > 38.0) continue;
    float R = clamp(left, 0.0, 45.0) * 0.7 + uCluster[c].w * 2.0; R = max(R, 20.0 * uCluster[c].w); vec3 q = vec3(uCluster[c].x, uGroundY, uCluster[c].z);
    vec2 g = hitBox(uCam, rd, q - vec3(R, 0.0, R), q + vec3(R, uCluster[c].w * (3.9 + 4.2 * uJetForm.x) + 0.075 * R, R)); g.y = min(g.y, dist);
    if (g.y > g.x) { seg[ns++] = vec3(g, (g.y - g.x) / float(uPlumeSteps)); }
  }
  int nf = ns;
  for (int j = 0; j < uGas; j++) {
    vec3 ax = uGasDir[j].xyz, o = uGasPos[j].xyz; float len = uGasP[j].x * 1.25, m, sn = clamp(nearest(rd, o, ax), 0.0, len);
    vec2 g = through(rd, o, ax, len, 2.4 * (uGasPos[j].w + sn * uGasP[j].y), 2.4 * (uGasPos[j].w + len * uGasP[j].y), 0.0, m);
    g.y = min(g.y, dist); if (g.y > g.x && ns < MAXS) { seg[ns++] = vec3(g, (g.y - g.x) / float(uPlumeSteps) * 2.0); }
  }
  for (int j = 0; j < uFires; j++) { // a ball round the whole fire
    float H = uFireP[j].x, R = max(H, 3.0 * uFirePos[j].w); vec3 v = uCam - uFirePos[j].xyz - vec3(0.0, H * 0.6, 0.0);
    float b = dot(v, rd), h = b * b - dot(v, v) + R * R; if (h <= 0.0) continue; h = sqrt(h);
    vec2 g = vec2(max(-b - h, 0.0), min(-b + h, dist)); if (g.y > g.x && ns < MAXS) seg[ns++] = vec3(g, (g.y - g.x) / float(uPlumeSteps));
  }
  for (int k = 0; k < ns; k++) { pa = min(pa, seg[k].x); pb = max(pb, seg[k].y); }
  vec2 bs[MAXV]; float dsS[MAXV], first = 1e9, last = -1e9;
  for (int c = 0; c < MAXV; c++) {
    gC = c; bs[c] = c < uClouds ? hitBox(uCam, rd, uBoxMin, uBoxMax) : vec2(1.0, -1.0); bs[c].y = min(bs[c].y, dist);
    if (bs[c].y > bs[c].x) { first = min(first, bs[c].x); last = max(last, bs[c].y); dsS[c] = clamp((bs[c].y - bs[c].x) / float(uSteps), uSize[c] <= 0.0 ? 0.3 : min(0.25, 0.8 * uSize[c]), uSize[c] <= 0.0 ? 0.6 : 2.2); } else bs[c] = vec2(1e9, -1e9);
  }
  float c = dot(rd, uSunDir);
  float ps[3]; ps[0] = 0.8 * hg(c, 0.72) + 0.2 * hg(c, -0.15); ps[1] = 0.8 * hg(c, 0.42) + 0.2 * hg(c, -0.08); ps[2] = hg(c, 0.12);
  float t = min(first, pa), end = max(last, pb);
  for (int i = 0; i < 700; i++) {
    if (t >= end || Tr.g < 0.003) break;
    bool inS = false, inP = false; float ds = 1e9;
    for (int c = 0; c < MAXV; c++) { if (t < bs[c].x - 1e-3) ds = min(ds, bs[c].x - t); else if (t < bs[c].y) { inS = true; gC = c; ds = min(ds, dsS[c]); } }
    for (int k = 0; k < ns; k++) { if (t < seg[k].x - 1e-4) ds = min(ds, seg[k].x - t); else if (t < seg[k].y - 1e-4) { inP = true; ds = min(ds, min(seg[k].z, seg[k].y - t)); } }
    ds = min(max(ds, 1e-3), end - t);
    if (!inS && !inP) { t += ds; continue; }
    vec3 p = uCam + rd * (t + ds * j0);
    vec3 em = vec3(0.0); float ka = 0.0;
    if (inP) {
      for (int j = 0; j < uJets; j++) { vec4 f = plume(p, j); em += f.rgb; ka += f.a; }
      for (int c = 0; c < uClusters; c++) { vec4 f = groundFire(p, c); em += f.rgb; ka += f.a; }
      for (int j = 0; j < uFires; j++) { vec4 f = lazyFire(p, j); em += f.rgb; ka += f.a; }
    }
    vec3 s = inS ? detailed(p) : vec3(0.0);
    vec2 ex = extinction(s); float gas = 0.0;
    vec3 gasC = vec3(0.0);
    if (inP) for (int j = 0; j < uGas; j++) { bool cold = uGasTint[j].r < 0.999; float q = cold ? coldJet(p, j) : gasJet(p, j); gas += q; gasC += q * (cold ? mix(uGasTint[j], vec3(0.995), gThick) : vec3(0.995)); }
    ex.y += gas; float e = ex.x + ex.y;
    vec3 sc = vec3(0.0);
    if (e > 1e-6) {
      vec4 lv = inS ? lightAt(boxUv(p)) : vec4(0.0, 1.0, 0.0, 0.0); lv.r += gas * 0.12;
      vec3 alb = (mix(uDust[gC], vec3(0.45 + 0.5 * uDust[gC].g) * vec3(1.0, 0.97, 0.93), 0.75 * s.z) * ex.x + vec3(0.995) * (ex.y - gas) + gasC) / e;
      float a = 1.0, bb = 1.0; vec3 sun = vec3(0.0), al = alb;
      for (int k = 0; k < 3; k++) { sun += al * a * ps[k] * exp(-lv.r * bb); a *= 0.55; bb *= 0.3; al *= alb * alb; }
      vec3 amb = alb * (uSkyE * lv.g * mix(0.8, 1.0, clamp((p.y - uGroundY) / 25.0, 0.0, 1.0)) + uGroundE * lv.g * 0.5) / (2.0 * PI);
      amb *= 1.0 + 2.2 * pow(uDust[gC], vec3(40.0)) * smoothstep(0.965, 0.99, uDust[gC].r) * ex.x / e; // white steam gives nearly all light back: it bounces on and gets out again
      vec3 fl = alb * uFlameCol * lv.b * 1e3 / (4.0 * PI) * 1.7;
      vec3 lamps = vec3(0.0);
      for (int k = 0; k < uLamps; k++) {
        vec3 to, E = lampAt(k, p, to); float cl = dot(rd, to), tk = k == 0 ? lv.r : k == 1 ? lv.a : 1.2 * (1.0 - lv.g);
        if (inS && uLumps[gC] > 0.0 && k < 2 && Tr.g > 0.05) { // billows shade one another: two short steps towards the lamp through the fine cloud
          vec2 n1 = extinction(detailed(p + to * 0.12)), n2 = extinction(detailed(p + to * 0.4)); tk = 0.75 * tk + (n1.x + n1.y) * 0.25 + (n2.x + n2.y) * 0.4; }
        lamps += E * alb * ((0.8 * hg(cl, 0.6) + 0.2 * hg(cl, -0.1)) * exp(-tk) + 0.62 * hg(cl, 0.3) * alb * exp(-0.28 * tk) + 0.38 / (4.0 * PI) * alb * exp(-0.08 * tk));
      }
      sc = e * ((uLamps > 0 ? vec3(0.0) : sun * uSunE) + amb + fl + lamps);
    }
    float et = e + ka; vec3 stepT = vec3(exp(-et * ds));
    vec3 src = em + sc;
    L += Tr * (et > 1e-5 ? src * (1.0 - stepT) / et : src * ds);
    float w = Tr.g * (1.0 - stepT.g) + min(dot(em, vec3(1e-7)) * ds, 0.01); wsum += w; tsum += w * t;
    Tr *= stepT; t += ds;
  }
  Tr = max(Tr - 0.003, 0.0) / 0.997; // the march stops at 0.3 %, and that much of a floodlight is still white
#ifdef CORE
  L *= 1e-3; // nits to the core's kcd/m2
  if (wsum > 1e-5) L = applyHaze(L, 1.0 - Tr.g, uCam + rd * (tsum / wsum));
#endif
  oLight = vec4(L, hot) * uWeight; oTrans = vec4(Tr, 1.0) * uWeight;
}`,k=E+`
in vec2 vUv; out vec4 o; HAZE_CHUNK
uniform float uSoft; uniform sampler2D uColor, uDepth, uL, uT; uniform sampler3D uLightVol, uLightVol2; uniform vec4 uDepthP; uniform vec3 uCam, uForward, uSunDir;
uniform float uSunPart, uShimmer; uniform vec2 uAspect;
void main() {
  vec4 l = texture(uL, vUv); vec3 T = texture(uT, vUv).rgb;
  if (uSoft > 0.0) { // one live frame at part resolution: average out the grain of the ray starts, but not across solid edges
    vec2 px = 1.0 / vec2(textureSize(uL, 0)); float d0 = texture(uDepth, vUv).r, W = 0.0; l = vec4(0.0); T = vec3(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 q = vUv + vec2(x, y) * px; float d = texture(uDepth, q).r, w = (x == 0 && y == 0) || abs(d - d0) < 0.08 * max(d, d0) ? 1.0 : 0.0;
      l += w * texture(uL, q); T += w * texture(uT, q).rgb; W += w;
    }
    l /= W; T /= W;
  }
  float hz = 0.0; for (int i = -3; i <= 3; i++) hz = max(hz, texture(uL, vUv + vec2(0.0, float(i) * 0.012)).a * (1.0 - abs(float(i)) * 0.18));
  vec2 u = vUv;
  if (hz > 0.002) {
    vec2 q = vUv * uAspect; float a = fract(uTime * 0.37), b = fract(uTime * 1.13);
    u += ((texture(uNoise, vec3(q * 5.0 - vec2(0.0, a * 4.0), 0.2)).xw - 0.5) * 0.006 + (texture(uNoise, vec3(q * 17.0 - vec2(0.0, b * 9.0), 0.6)).xw - 0.5) * 0.0025) * hz * uShimmer;
  }
  vec3 c = texture(uColor, u).rgb; float d = texture(uDepth, u).r;
  if (d > 0.0) {
    vec3 rd = rayDir(u);
    vec3 p = uCam + rd * (uDepthP.y / (d + uDepthP.x) / max(dot(rd, uForward), 1e-3));
    for (gC = 0; gC < uClouds; gC++) {
      vec2 g = hitBox(p, uSunDir, uBoxMin, uBoxMax); if (g.y <= g.x) continue;
      vec3 q = clamp(boxUv(p + vec3(0.0, 0.4, 0.0)), 0.0, 1.0); vec4 v = gC == 0 ? texture(uLightVol, q) : texture(uLightVol2, q); v.r = 0.0;
      float ds = (g.y - g.x) / 24.0; for (int i = 0; i < 24; i++) { vec2 e = extinction(smokeRaw(p + uSunDir * (g.x + (float(i) + 0.5) * ds))); v.r += (e.x + e.y) * ds; }
      vec3 n = normalize(cross(dFdx(p), dFdy(p))); float nl = max(0.0, dot(n, uSunDir));
      float part = uSunPart * nl / (uSunPart * nl + 1.0);
      c *= mix(mix(1.0, v.g, 0.7), 0.85 * exp(-v.r) + 0.15 * exp(-0.25 * v.r), part);
    }
  }
  o = vec4(c * T + l.rgb, 1.0);
}`,A=`out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function j(e,t,n){let r=new Float32Array(t*t*t*3);for(let e=0;e<t*t*t;e++){let t=S(e,n)*2-1,i=S(e,n+101)*6.2831853,a=Math.sqrt(1-t*t);r[e*3]=a*Math.cos(i),r[e*3+1]=a*Math.sin(i),r[e*3+2]=t}let i=new Float32Array(e*e*e),a=e=>e*e*e*(e*(e*6-15)+10),o=new Int32Array(e),s=new Float32Array(e),c=new Float32Array(e);for(let n=0;n<e;n++){let r=n/e*t;o[n]=Math.floor(r),s[n]=r-o[n],c[n]=a(s[n])}for(let n=0,a=0;n<e;n++)for(let l=0;l<e;l++)for(let u=0;u<e;u++,a++){let e=0;for(let i=0;i<8;i++){let a=i&1,d=i>>1&1,f=i>>2,p=((o[u]+a)%t+t*((o[l]+d)%t+t*((o[n]+f)%t)))*3;e+=(a?c[u]:1-c[u])*(d?c[l]:1-c[l])*(f?c[n]:1-c[n])*(r[p]*(s[u]-a)+r[p+1]*(s[l]-d)+r[p+2]*(s[n]-f))}i[a]=e}return i}function M(e,t,n){let r=new Float32Array(t*t*t*3);for(let e=0;e<r.length;e++)r[e]=S(e,n+7);let i=new Float32Array(e*e*e);for(let n=0,a=0;n<e;n++)for(let o=0;o<e;o++)for(let s=0;s<e;s++,a++){let c=s/e*t,l=o/e*t,u=n/e*t,d=Math.floor(c),f=Math.floor(l),p=Math.floor(u),m=9;for(let e=0;e<27;e++){let n=d+e%3-1,i=f+Math.floor(e/3)%3-1,a=p+Math.floor(e/9)-1,o=((n+t)%t+t*((i+t)%t+t*((a+t)%t)))*3,s=n+r[o]-c,h=i+r[o+1]-l,g=a+r[o+2]-u,_=s*s+h*h+g*g;_<m&&(m=_)}i[a]=1-Math.min(1,Math.sqrt(m))}return i}function N(e=64){let t=(t,n,r)=>{let i=new Float32Array(e**3),a=1,o=0;n.forEach((n,s)=>{let c=t(e,n,r+s*13);for(let e=0;e<i.length;e++)i[e]+=a*c[e];o+=a,a*=.5});for(let e=0;e<i.length;e++)i[e]/=o;return i},n=[t(j,[4,8,16,32],1),t(M,[4,8,16],2),t(j,[8,16,32],3),t(j,[4,8,16],4)],r=new Uint8Array(e**3*4);return n.forEach((e,t)=>{let n=0,i=0;for(let t of e)n+=t;n/=e.length;for(let t of e)i+=(t-n)**2;i=Math.sqrt(i/e.length);for(let a=0;a<e.length;a++)r[a*4+t]=Math.max(0,Math.min(255,127.5+(e[a]-n)/i*42.5))}),r}var P=(e,t,n)=>new l(e,t,n),F={low:{steps:48,plume:28,scale:.33,light:.35},medium:{steps:72,plume:40,scale:.5,light:.5},high:{steps:110,plume:64,scale:.5,light:.5},still:{steps:220,plume:120,scale:1,light:.5}},I={kerolox:{length:39,form:[1.15,.12,0,0],sooty:9,T:2420,glow:[11e3,9e3,17e3],burn:[0,0],speed:520,light:6e7,color:[1,.5,.22]},methalox:{length:105,form:[0,.8,1,0],sooty:2.6,T:2350,glow:[6e3,4300,7200],burn:[58,.028],speed:520,light:12e5},after:{length:12,form:[1.3,.3,0,.85],sooty:2.6,T:2120,glow:[0,0,0],burn:[0,0],speed:26,light:6e7,color:[1,.5,.2]}},L=(e,t)=>{if(!Array.isArray(e))return e;if(!Array.isArray(e[0]))return e[0]+(e[1]-e[0])*B(0,6,t);let n=e.findIndex(([e])=>e>t);return n<0?e.at(-1)[1]:n===0?e[0][1]:e[n-1][1]+(e[n][1]-e[n-1][1])*B(e[n-1][0],e[n][0],t)},R={methalox:{last:1.5,size:1,light:.03},kerolox:{last:.9,size:1.1,light:1}},z=.12,B=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},V={coldgas:{length:6,spread:.06,thick:1.7,speed:95},vent:{length:9,spread:.11,thick:2.6,speed:24},deluge:{length:14,spread:.16,thick:4,speed:30}},H=(e,t,n,r,i=!0)=>{let a=new x(e,t[0],t[1],t[2]);return a.format=n,a.type=r,a.minFilter=a.magFilter=i?c:v,a.unpackAlignment=1,a.needsUpdate=!0,a},U=class{constructor({renderer:t,quality:o=`high`,groundY:s=0,haze:c=null,lamps:l=null}){this.r=t,this.q=F[o],this.haze=c,this.clouds=[],this.groundY=s;let u=H(N(64),[64,64,64],n,e);u.wrapS=u.wrapT=u.wrapR=a;let f=H(new Uint8Array(4),[1,1,1],n,e),m=H(new Uint8Array([128,128,128,255]),[1,1,1],n,e);this.none=f;let _=e=>({value:e});this.common={uClouds:_(0),uSmokeA:_(f),uSmokeB:_(f),uVel:_(m),uSmokeA2:_(f),uSmokeB2:_(f),uVel2:_(m),uNoise:_(u),uTime:_(0),uBoxLo:_([P(),P()]),uBoxHi:_([P(),P()]),uVelScales:_([P(),P()]),uCloud:_([new p,new p]),uFlip:_([new h(1,1),new h(1,1)]),uDustK:_(1.6),uVapK:_(.06),uDust:_([P(),P()]),uSize:_([1,1]),uLumps:_([0,0]),uFine:_([0,0]),uLife:_([new h(.4,.4),new h(.4,.4)]),uHaze:_([1,1]),uNest:_(0),uSunDir:_(P(0,1,0)),uRayX:_(P()),uRayY:_(P()),uRayZ:_(P())};let v=e=>Array.from({length:e},()=>new p);Object.assign(this.common,{uGas:_(0),uGasPos:_(v(16)),uGasDir:_(v(16)),uGasP:_(v(16)),uGasTint:_(Array.from({length:16},()=>P(1,1,1))),uLamps:_(0),uLampPos:_(v(8)),uLampDir:_(v(8)),uLampI:_(Array.from({length:8},()=>P()))}),this.lampsAt=l,this.flames=Array.from({length:4},()=>new p),this.flameI=[0,0,0,0];let x={uSlice:_(new Float32Array(8)),uWhich:_(0),uFlame:_(this.flames),uFlameI:_(this.flameI)},b=t.getContext();if(this.batch=Math.min(8,b.getParameter(b.MAX_DRAW_BUFFERS),b.getParameter(b.MAX_COLOR_ATTACHMENTS)),this.lightMat=this.mat(D(1),x),this.lightMats=this.mat(D(this.batch),x),this.jetPos=Array.from({length:13},()=>new p),this.jetDir=Array.from({length:13},()=>new p),this.marchMat=this.mat(O,{uLightVol:_(null),uLightVol2:_(null),uDist:_(null),uCam:_(P()),uSunE:_(P()),uSkyE:_(P()),uGroundE:_(P()),uRes:_(new h),uFrameSeed:_(0),uWeight:_(1),uDetail:_(1),uEdge:_(.03),uFoot:_(1),uGroundY:_(s),uShutter:_(0),uSteps:_(this.q.steps),uPlumeSteps:_(this.q.plume),uJets:_(0),uFires:_(0),uFirePos:_(v(4)),uFireP:_(v(4)),uJetPos:_(this.jetPos),uJetDir:_(this.jetDir),uJetShape:_(P()),uGlow:_(P()),uJetForm:_(new p),uClusters:_(0),uCluster:_(v(3)),uClusterP:_(v(3)),uBurn:_(new h),uSpeed:_(520),uFlameCol:_(P(1,.62,.3))}),this.quad=new d(new i(2,2),this.lightMat),this.quad.frustumCulled=!1,this.cam=new g,this.scene=new r,this.scene.add(this.quad),this.dark=H(new Uint8Array([0,255,0,0]),[1,1,1],n,e),this.lightsOut=[],this.lightKey=null,c){this.marchMat.fragmentShader=`#define CORE
`+O.replace(`HAZE_CHUNK`,()=>c.glsl),Object.assign(this.marchMat.uniforms,c.uniforms,{uDepthP:_(new p),uForward:_(P())});let e=this.marchMat.uniforms;this.composeMat=this.mat(k.replace(`HAZE_CHUNK`,``),{uColor:_(null),uDepth:_(null),uL:_(null),uT:_(null),uLightVol:_(null),uLightVol2:_(null),uDepthP:e.uDepthP,uCam:e.uCam,uForward:e.uForward,uSunPart:_(1),uShimmer:_(1),uSoft:_(0),uAspect:_(new h(1.78,1))}),this.cam._reversedDepth=!0}}setClouds(e){for(let e of this.clouds)e.lv.dispose(),e.slices.dispose(),e.smoke.dispose();this.lightKey=null,this.common.uNest.value=+!!e[1]?.nested,this.clouds=e.slice(0,2).map(({smoke:e,at:r=[0,0,0],delay:i=0,mirror:a=``,wind:o=[1.5,0,.6],dust:s=[.9,.85,.755],density:l=1,size:d=1,lumps:f=0,lumpSize:p=d,lumpFine:h=0,lumpLife:g=[.4,.4]})=>{let _=e.shape.map(e=>Math.max(8,Math.round(e*this.q.light)));return{smoke:e,at:r,delay:i,wind:o,dust:s,density:l,size:d,lumps:Array.isArray(f)?f:+f,lumpSize:p,lumpFine:h,lumpLife:g,flip:[a.includes(`x`)?-1:1,a.includes(`z`)?-1:1],ln:_,slices:new m(_[0],_[1],{count:this.batch,type:t,format:n,depthBuffer:!1}),lv:new u(..._,{type:t,format:n,minFilter:c,magFilter:c,depthBuffer:!1})}});for(let e of[this.marchMat.uniforms,this.composeMat?.uniforms])e&&(e.uLightVol.value=this.clouds[0]?.lv.texture??this.dark,e.uLightVol2.value=this.clouds[1]?.lv.texture??this.dark)}mat(e,t){return new _({glslVersion:o,vertexShader:`in vec3 position; `+A,fragmentShader:e,uniforms:{...this.common,...t},depthTest:!1,depthWrite:!1})}update(e,t){this.source=e;let n=b(e,t);this.#n(n,t),this.#t(n);let r=n.filter(e=>R[e.kind]&&e.throttle>0).slice(0,13);r.some(e=>e.throttle>z)||(r=this.#e(e,t,n));let i=this.marchMat.uniforms;this.lightsOut=[],this.flameI.fill(0),this.common.uTime.value=t,i.uJets.value=r.length;let a=[];if(r.length){let e=I[r[0].kind];this.fuel=e,i.uJetShape.value.set(e.length,e.sooty,e.T),i.uJetForm.value.set(...e.form),i.uGlow.value.set(...e.glow),i.uBurn.value.set(...e.burn),i.uSpeed.value=e.speed,i.uFlameCol.value.set(...e.color??[1,.62,.3]),r.forEach((t,n)=>{let r=t.params?.radius??y[t.kind].radius,i=P(...t.direction).normalize(),o=P(...t.position);this.jetPos[n].set(...t.position,r),this.jetDir[n].set(i.x,i.y,i.z,t.throttle);let s=a.find(e=>e.first.distanceTo(o)<15);if(!s){if(a.length===3)return;a.push(s={id:t.id,first:o,n:0,mid:P(),dir:P(),r:0,I:0,th:0})}s.n++,s.mid.add(o),s.dir.add(i),s.r+=r,s.th+=t.throttle,s.I+=e.light*(t.params?.light??1)*(r/.46)**2*(.3+.7*t.throttle)});let t=Math.max(1,Math.floor(4/a.length)),n=r[0].kind!==`kerolox`;a.forEach((r,a)=>{let o=r.mid.divideScalar(r.n),s=r.dir.normalize(),c=r.r/r.n,l=r.th/r.n;i.uCluster.value[a].set(o.x,o.y,o.z,c*Math.sqrt(r.n)*(1+e.form[0]*.6)),i.uClusterP.value[a].set(l,e.length*(.45+.55*l)*c,0,0);let u=c*e.length,d=s.y<0?(o.y-this.groundY)/-s.y:1e9,f=0,p=P();for(let i=0;i<t;i++){let l=(i+.5)/t,m=e.burn[0]>0,h=Math.min(e.burn[0]*c*.7+u*.6*l,d*(m?.55+.42*l:.35+.6*l)),g=o.clone().addScaledVector(s,h),_=r.I*(m?.3+1.4*l:1.4-.8*l)/t*(m?1:Math.min(1,d/u*1.3+.5));f+=_,p.addScaledVector(g,_);let v=a*t+i;this.flames[v].set(g.x,g.y,g.z,Math.max(1.2,Math.min(u/7,6))),this.flameI[v]=_*(m||n?1:1+3*B(38,25,o.y-this.groundY))}p.divideScalar(f),p.y=Math.max(p.y,this.groundY+3);let m=Math.min(3,(p.y-this.groundY)*.7),h=Math.min(u*.9,d*.9,2*(p.y-this.groundY-1)/Math.max(.05,-s.y));this.lightsOut.push({id:r.id,position:p.toArray(),direction:s.toArray(),color:i.uFlameCol.value.toArray(),intensity:f,radius:Math.min(1,m),along:s.clone().multiplyScalar(h).toArray()})})}i.uClusters.value=a.length;let o=this.common;o.uClouds.value=this.clouds.length,this.clouds.forEach((e,n)=>{let r=t-e.delay,{a:i,b:a,f:s,vel:c,velScale:l,dt:u}=e.smoke.at(r),d=e.smoke.times.at(-1),f=Math.max(0,r-d),p=n?`2`:``;o[`uSmokeA`+p].value=i??this.none,o[`uSmokeB`+p].value=a??this.none,c&&(o[`uVel`+p].value=c);let m=1+.018*f,{min:h,max:g}=e.smoke.box,_=e=>(h[e]+g[e])/2,v=e=>(g[e]-h[e])/2*m,x=[_(0)-v(0),h[1],_(2)-v(2)],b=[_(0)+v(0),h[1]+(g[1]-h[1])*m,_(2)+v(2)],y=(t,n)=>t.set(...n.map((t,n)=>t+e.at[n]+e.wind[n]*f));y(o.uBoxLo.value[n],x),y(o.uBoxHi.value[n],b),o.uVelScales.value[n].setScalar(l??0),o.uFlip.value[n].set(...e.flip),o.uCloud.value[n].set(s,u??0,e.smoke.dustMax,i?L(e.density,r)*Math.exp(-f/9)/m**3:0),o.uDust.value[n].set(...e.dust),o.uHaze.value[n]=e.size,o.uSize.value[n]=e.size>0?e.lumpSize:0,o.uLumps.value[n]=L(e.lumps,r),o.uFine.value[n]=e.lumpFine,o.uLife.value[n].set(...e.lumpLife)})}#e(e,t,n){if(!n.some(e=>R[e.kind]))return[];let r=t=>b(e,t).filter(e=>R[e.kind]&&e.throttle>z),i=null,a=t;for(let e=1;e<=12&&!i;e++){let n=t-e*.13;r(n).length?i=n:a=n}if(i===null)return[];for(let e=0;e<7;e++){let e=(i+a)/2;r(e).length?i=e:a=e}let o=r(i),s=R[o[0].kind],c=t-a,l=B(0,.12,c)*B(s.last,s.last*.35,c);if(l<=0)return[];let u=[];for(let e of o){let t=P(...e.position),n=u.find(e=>e.p.distanceTo(t)<15);n?n.list.push(e):u.push({p:t,list:[e]})}return u.map(({list:e})=>{let t=P();for(let n of e)t.add(P(...n.position));t.divideScalar(e.length);let n=P(...e[0].direction).normalize(),r=(e[0].params?.radius??y[e[0].kind].radius)*Math.sqrt(e.length)*1.9*s.size;return t.addScaledVector(n,1.5*c+4.5*c*c),{...e[0],id:`${e[0].id}-after`,kind:`after`,position:t.toArray(),direction:n.toArray(),throttle:l,params:{...e[0].params,radius:r,light:s.light}}})}#t(e){let t=this.marchMat.uniforms,n=e.filter(e=>e.kind===`fire`&&e.throttle>0).slice(0,4);t.uFires.value=n.length,n.forEach((e,n)=>{let r=e.params?.radius??y.fire.radius,i=Math.min(1,e.throttle);t.uFirePos.value[n].set(...e.position,r),t.uFireP.value[n].set((e.params?.height??r*4)*(.5+.5*i),B(0,.3,i),.31*n+.13,B(0,.7,i))})}#n(e,t){let n=this.common,r=e.filter(e=>V[e.kind]&&e.throttle>0).slice(0,16);n.uGas.value=r.length,r.forEach((e,t)=>{let r=V[e.kind],i=e.params??{},a=P(...e.direction).normalize();n.uGasPos.value[t].set(...e.position,i.radius??y[e.kind].radius),n.uGasDir.value[t].set(a.x,a.y,a.z,Math.min(1,e.throttle)),n.uGasTint.value[t].set(...i.color??[1,1,1]),n.uGasP.value[t].set((i.length??r.length)*(.5+.5*e.throttle),i.spread??r.spread,i.thick??r.thick,i.speed??r.speed)});let i=(this.lampsAt?.(t)??[]).slice(0,8);n.uLamps.value=i.length,i.forEach((e,t)=>{let r=P(...e.direction??[0,-1,0]).normalize();n.uLampPos.value[t].set(...e.position,e.cosInner??-1),n.uLampDir.value[t].set(r.x,r.y,r.z,e.cosOuter??-1.01),n.uLampI.value[t].set(...e.color).multiplyScalar(e.intensity*1e3)})}lights(){return this.lightsOut}lightVolume(e){this.common.uSunDir.value.set(...e.direction).normalize(),this.quad.material=this.lightMat,this.clouds.forEach((e,t)=>{this.lightMat.uniforms.uWhich.value=t;let n=this.batch,r=e.ln[2],i=this.lightMat.uniforms,a=this.r.getContext(),o=0;this.r.initRenderTarget(e.lv);let s=this.r.properties.get(e.lv.texture).__webglTexture;for(this.quad.material=this.lightMats;o+n<=r;o+=n){this.r.setRenderTarget(e.slices);for(let e=0;e<n;e++)i.uSlice.value[e]=(o+e+.5)/r,a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+e,s,0,o+e);this.r.render(this.scene,this.cam)}for(this.quad.material=this.lightMat;o<r;o++)i.uSlice.value[0]=(o+.5)/r,this.r.setRenderTarget(e.lv,o),this.r.render(this.scene,this.cam)})}#r(e){let t=e.matrixWorld.elements,n=e.projectionMatrix.elements,r=this.common,i=e=>P(t[e],t[e+1],t[e+2]);r.uRayX.value.copy(i(0)).divideScalar(n[0]),r.uRayY.value.copy(i(4)).divideScalar(n[5]),r.uRayZ.value.copy(i(8)).negate().addScaledVector(i(0),n[8]/n[0]).addScaledVector(i(4),n[9]/n[5])}march({dist:e,camera:t,target:n,sun:r,sky:i,ground:a,frameSeed:o=0,samples:s=1}){let c=this.marchMat.uniforms;c.uDist.value=e,c.uCam.value.setFromMatrixPosition(t.matrixWorld),this.#r(t),c.uSunE.value.set(...r.illuminance),c.uSkyE.value.set(...i),c.uGroundE.value.set(...a);let l=this.marchMat;l.blending=s>1?5:0,l.transparent=s>1,l.blendEquation=100,l.blendSrc=l.blendSrcAlpha=201,l.blendDst=l.blendDstAlpha=201;let u=this.r.autoClear;this.quad.material=l,this.r.setRenderTarget(n),this.r.setClearColor(0,0),this.r.clear(),this.r.autoClear=!1,c.uWeight.value=1/s;for(let e=0;e<s;e++)c.uFrameSeed.value=o+e*.618034,this.r.render(this.scene,this.cam);this.r.autoClear=u}compose(e,{color:n,depth:r,target:i,camera:a,t:o,sample:s=0,samples:l=1,sun:u,sky:d}){let p=this.clouds.some(e=>o-e.delay>=e.smoke.times[0]),h=this.marchMat.uniforms.uJets.value+this.common.uGas.value+this.marchMat.uniforms.uFires.value>0,g=e.autoClear,_=e.getClearColor(new f),v=e.getClearAlpha();e.autoClear=!1;let x=u.illuminance.toArray().map(e=>e*1e3),b=d.toArray().map(e=>e*1e3*Math.PI),y=`${Math.round(o*24)}|${u.direction.toArray().map(e=>e.toFixed(3))}`;y!==this.lightKey&&(this.update(this.source,Math.round(o*24)/24),this.lightVolume({direction:u.direction.toArray()}),this.update(this.source,o),this.lightKey=y);let S=l>1?1:this.q.scale,C=Math.max(1,Math.round(i.width*S)),w=Math.max(1,Math.round(i.height*S));this.buf&&this.buf.width===C&&this.buf.height===w||(this.buf?.dispose(),this.buf=new m(C,w,{count:2,type:t,minFilter:c,magFilter:c,depthBuffer:!1}));let T=this.marchMat.uniforms,E=a.projectionMatrix.elements;if(T.uDepthP.value.set(E[10],E[14],0,0),a.getWorldDirection(T.uForward.value),T.uSteps.value=l>1?Math.min(this.q.steps,64):this.q.steps,T.uPlumeSteps.value=l>1?Math.min(this.q.plume,40):this.q.plume,this.#r(a),p||h)this.march({dist:r,camera:a,target:this.buf,sun:{illuminance:x},sky:b,ground:x.map((e,t)=>(e*Math.max(0,u.direction.y)+b[t])*.2),frameSeed:l>1?1+s*.618034:0});else{let t=e.getContext();e.setRenderTarget(this.buf),t.clearBufferfv(t.COLOR,0,[0,0,0,0]),t.clearBufferfv(t.COLOR,1,[1,1,1,1])}e.setClearColor(_,v);let D=this.composeMat.uniforms;D.uSoft.value=l>1?0:1,D.uColor.value=n,D.uDepth.value=r,D.uL.value=this.buf.textures[0],D.uT.value=this.buf.textures[1],D.uCam.value.setFromMatrixPosition(a.matrixWorld),D.uSunPart.value=x[1]/Math.max(1,b[1]),D.uAspect.value.set(i.width/i.height,1),D.uShimmer.value=40/a.fov>1?Math.min(3,12/a.fov):.5,p||h||(D.uSunPart.value=0),this.quad.material=this.composeMat,e.setRenderTarget(i),e.render(this.scene,this.cam),e.autoClear=g}dispose(){this.buf?.dispose(),this.setClouds([]),this.dark.dispose();for(let e of[this.lightMat,this.lightMats,this.marchMat,this.composeMat])e?.dispose();this.common.uNoise.value.dispose(),this.quad.geometry.dispose()}},W=Object.assign({"./data/pad-falcon.bin":()=>w(()=>import(`./pad-falcon-D1hWKoR7.js`).then(e=>()=>e.default),[],import.meta.url),"./data/pad-methalox.bin":()=>w(()=>import(`./pad-methalox-CV9Xlzxl.js`).then(e=>()=>e.default),[],import.meta.url),"./data/roadster.bin":()=>w(()=>import(`./roadster-BWcGpwGO.js`).then(e=>()=>e.default),[],import.meta.url),"./data/tower-steam.bin":()=>w(()=>import(`./tower-steam-B6-Vv4-n.js`).then(e=>()=>e.default),[],import.meta.url)}),G=async e=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),K=class t{static async load(e){let n=W[`./data/${e}.bin`];if(!n)throw Error(`No baked smoke called "${e}". There are: ${Object.keys(W).join(`, `)}`);let r=await fetch(await n());if(!r.ok)throw Error(`${r.status} for baked smoke ${e}`);let i=new Uint8Array(await r.arrayBuffer()),a=new DataView(i.buffer).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(i.subarray(4,4+a))),s=4+a,c=await Promise.all(o.blocks.map(async([e,t,n])=>{let[r,a]=await Promise.all([G(i.subarray(s+e,s+e+t)),G(i.subarray(s+e+t,s+e+t+n))]),o=new Uint8Array(a.length/3*4);for(let e=0,t=0;e<a.length;e+=3,t+=4)o[t]=a[e],o[t+1]=a[e+1],o[t+2]=a[e+2],o[t+3]=255;return{smoke:r,flow:o}}));return new t(o,c)}constructor(t,r){Object.assign(this,{times:t.times,shape:t.shape,box:t.box,velMax:t.velMax,dustMax:t.dustMax??1,frames:r});let i=(t,n,r)=>Array.from({length:t},()=>({i:-1,used:0,tex:function(t,n){let r=new x(null,...t);return r.format=n,r.type=e,r.minFilter=r.magFilter=c,r.unpackAlignment=1,r}(n,r)}));this.smokePool=i(3,t.shape,s),this.flowPool=i(2,t.velShape,n),this.tick=0}#e(e,t,n){let r=e.find(e=>e.i===t);return r||(r=e.reduce((e,t)=>e.used<=t.used?e:t),r.i=t,r.tex.image.data=this.frames[t][n],r.tex.needsUpdate=!0),r.used=++this.tick,r.tex}at(e){let t=this.times,n=t.length;if(e<t[0])return{a:null,b:null,f:0};let r=0;for(;r<n-2&&t[r+1]<=e;)r++;let i=Math.min(r+1,n-1),a=i>r?Math.min(1,(e-t[r])/(t[i]-t[r])):0;return{a:this.#e(this.smokePool,r,`smoke`),b:this.#e(this.smokePool,i,`smoke`),f:a,vel:this.#e(this.flowPool,a<.5?r:i,`flow`),velScale:this.velMax,dt:i>r?t[i]-t[r]:0}}dispose(){for(let e of[...this.smokePool,...this.flowPool])e.tex.dispose();this.frames=null}};function q(e){let t=new U({renderer:e.renderer,quality:e.quality?.id??e.quality?.name??`high`,haze:e.haze,lamps:e.lamps});return{update:(e,n)=>t.update(e,n),lights:()=>t.lights().map(e=>({...e,intensity:e.intensity*T})),compose:(e,n)=>t.compose(e,n),async use(e){let n=typeof e==`string`?[{name:e}]:e;for(let e of n)for(let t of[`at`,`wind`,`dust`])if(e[t]!==void 0&&!(Array.isArray(e[t])&&e[t].length===3&&e[t].every(Number.isFinite)))throw Error(`fx.use: ${t} of ${e.name} must be three numbers`);t.setClouds(await Promise.all(n.map(async e=>({...e,smoke:await K.load(e.name)}))))},dispose:()=>t.dispose()}}export{q as createFx,C as createStandIn};