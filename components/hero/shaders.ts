// GLSL for the IMDAD molten-gold hero pool.
// A full-clip-space plane; vUv spans 0..1. The fragment shader fakes a viscous
// liquid-metal surface with layered noise, derives normals analytically, then
// lights it as gold with a moving specular, fresnel rim and subtle caustics.
// A ripple uniform lets the falling droplet send out a real expanding wave.

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;        // smoothed, 0..1
  uniform float uMouseStrength;
  uniform vec2  uRippleOrigin; // 0..1
  uniform float uRippleTime;   // seconds since impact (<0 = inactive)
  uniform float uIntensity;    // master fade-in 0..1
  uniform vec3  uInk;
  uniform vec3  uGold;
  uniform vec3  uGoldLight;

  // --- simplex noise (Ashima / Stefan Gustavson) ---
  vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
  vec2 mod289(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
  vec3 permute(vec3 x){ return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0))
           + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // fractional brownian motion — the slow undulating body of the pool
  float fbm(vec2 p){
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for(int i = 0; i < 5; i++){
      v += a * snoise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  // aspect-corrected coordinate so ripples stay circular
  vec2 aspect(vec2 uv){
    float r = uResolution.x / max(uResolution.y, 1.0);
    return vec2(uv.x * r, uv.y);
  }

  // surface height field at a point
  float surface(vec2 uv){
    vec2 p = uv * 3.0;
    float flow = uTime * 0.06;
    float h = fbm(p + vec2(flow, flow * 0.5));
    h += 0.5 * fbm(p * 1.8 - vec2(flow * 0.7, flow));

    // mouse disturbance — a soft bump that trails the pointer
    vec2 ac = aspect(uv);
    vec2 am = aspect(uMouse);
    float md = distance(ac, am);
    h += uMouseStrength * 0.35 * exp(-md * 7.0) * sin(md * 22.0 - uTime * 2.5);

    // droplet ripple
    if(uRippleTime >= 0.0){
      vec2 ao = aspect(uRippleOrigin);
      float d = distance(ac, ao);
      float front = uRippleTime * 0.65;        // expanding wavefront radius
      float env = exp(-uRippleTime * 1.6);      // global decay
      float edge = smoothstep(front + 0.18, front, d); // only inside the front
      float wave = sin(d * 42.0 - uRippleTime * 9.0);
      h += wave * env * edge * exp(-d * 2.0) * 0.9;
    }
    return h;
  }

  void main(){
    vec2 uv = vUv;

    float e = 1.5 / uResolution.y;
    float h  = surface(uv);
    float hx = surface(uv + vec2(e, 0.0));
    float hy = surface(uv + vec2(0.0, e));

    // analytic-ish normal from height differences
    vec3 n = normalize(vec3((h - hx) / e, (h - hy) / e, 1.0) * vec3(0.012, 0.012, 1.0));

    // lighting
    vec3 lightDir = normalize(vec3(0.45 * sin(uTime * 0.15) - 0.2, 0.6, 0.8));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);

    float diff = clamp(dot(n, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    float spec = pow(clamp(dot(n, halfDir), 0.0, 1.0), 48.0);
    float fres = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 3.0);

    // base gradient: darker toward edges (vignette) for a pooled, contained look
    vec2 cc = uv - 0.5;
    float vig = smoothstep(0.95, 0.25, length(cc * vec2(1.1, 1.4)));

    // tonemap the surface body into gold range
    float body = clamp(h * 0.35 + 0.5, 0.0, 1.0);
    vec3 col = mix(uInk * 0.7, uGold, smoothstep(0.15, 0.85, body));
    col = mix(col, uGoldLight, smoothstep(0.6, 1.0, body) * 0.6);

    // caustics — fast faint noise riding the highlights only
    float caus = fbm(uv * 7.0 + uTime * 0.25);
    col += uGoldLight * smoothstep(0.4, 1.0, caus) * diff * 0.10;

    col *= 0.55 + diff * 0.6;
    col += uGoldLight * spec * 1.4;             // molten specular glints
    col += uGold * fres * 0.25;                 // rim
    col *= mix(0.35, 1.0, vig);                 // contain the pool

    // master fade-in
    col = mix(uInk, col, clamp(uIntensity, 0.0, 1.0));

    // gentle filmic curve
    col = col / (col + vec3(0.85));
    col = pow(col, vec3(0.85));

    gl_FragColor = vec4(col, 1.0);
  }
`;
