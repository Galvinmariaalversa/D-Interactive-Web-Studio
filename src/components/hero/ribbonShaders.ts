export const RIBBON_VERTEX_SHADER = /* glsl */ `
  attribute float aEdgeFactor;

  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uMotionScale;
  uniform float uDeformIntensity;
  uniform float uLoopDuration;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying float vEdgeFactor;

  const float TWO_PI = 6.28318530718;

  void main() {
    vUv = uv;
    vEdgeFactor = aEdgeFactor;

    vec3 pos = position;
    // Exact seamless periodic cycle synced to HERO_ANIMATION_CONFIG.loopDurationSec
    float phase = (uTime / max(uLoopDuration, 0.001)) * TWO_PI;

    // Subtle organic breathing & gentle longitudinal undulation scaled by uDeformIntensity (~0.3 desktop)
    float dScale = uDeformIntensity * uMotionScale;
    float wavePrimary = sin(uv.x * TWO_PI - phase) * 0.16;
    float waveSecondary = cos(uv.x * 4.0 * 3.14159265 + phase) * 0.055;
    float waveVertical = sin(uv.x * TWO_PI + phase) * 0.12;
    float breath = sin(2.0 * phase) * 0.036;

    // Restrained cursor-linked local swell (disabled when frozen)
    float mouseSwell =
      (uMouse.x * sin(uv.x * 4.2) + uMouse.y * cos(uv.x * 4.2)) * 0.045 * uMotionScale;

    vec3 displacement =
      normal * ((wavePrimary * 0.28 + waveSecondary + breath) * dScale) +
      vec3(
        mouseSwell * 0.25,
        (waveVertical * dScale) + mouseSwell * 0.22,
        wavePrimary * 0.48 * dScale
      );

    pos += displacement;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uMotionScale;
  uniform float uHighlightReveal;
  uniform float uLoopDuration;
  uniform float uAudioEnergy;

  uniform vec3 uBaseDark;
  uniform vec3 uBaseViolet;
  uniform vec3 uColorPurple;
  uniform vec3 uColorViolet;
  uniform vec3 uColorMagenta;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying float vEdgeFactor;

  const float TWO_PI = 6.28318530718;

  // High-contrast elongated studio softbox reflection band for authentic liquid chrome
  float softbox(vec3 refl, vec3 axis, float widthSharpness, float offset) {
    float d = dot(refl, normalize(axis)) - offset;
    return exp(-d * d * widthSharpness);
  }

  // Sharp GGX-inspired specular lobe for clearcoat / mercury gleam
  float specLobe(vec3 N, vec3 V, vec3 L, float power) {
    vec3 H = normalize(L + V);
    return pow(max(dot(N, H), 0.0), power);
  }

  // Spatial iridescent grading across the sculpture:
  // Left C-loop -> electric purple / violet + subtle magenta
  // Center / lower arc -> electric blue
  // Right outer curve & crossing -> controlled luminous cyan
  vec3 spatialPalette(float xNorm, float viewShift) {
    float t = clamp(xNorm + viewShift * 0.14, 0.0, 1.0);
    vec3 leftTone = mix(uColorPurple, uColorViolet, smoothstep(0.0, 0.34, t));
    leftTone = mix(leftTone, uColorMagenta, 0.30 * exp(-pow((t - 0.18) * 4.2, 2.0)));
    vec3 midTone = mix(leftTone, uColorBlue, smoothstep(0.30, 0.66, t));
    return mix(midTone, uColorCyan, smoothstep(0.64, 1.0, t) * 0.9);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    if (!gl_FrontFacing) {
      N = -N;
    }

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 R = reflect(-V, N);

    float ndotv = max(dot(N, V), 0.0);
    // Exact seamless periodic cycle (integer multiples of phase)
    float phase = (uTime / max(uLoopDuration, 0.001)) * TWO_PI;
    float slowDrift = sin(phase) * 0.14 * uMotionScale;
    float secondaryDrift = cos(2.0 * phase) * 0.075 * uMotionScale;

    // Dual-layer liquid-chrome Fresnel:
    // - Broad velvet metallic wrap
    // - Crisp high-IOR clearcoat rim at grazing angles
    float fresnelBroad = pow(1.0 - ndotv, 2.4);
    float fresnelClearcoat = 0.04 + 0.96 * pow(1.0 - ndotv, 4.8);

    float xNorm = clamp((vWorldPos.x + 6.0) / 12.6, 0.0, 1.0);
    float iriShift = sin(vUv.x * TWO_PI - phase * uMotionScale) * 0.11 + (R.y * 0.34) + secondaryDrift;

    vec3 envTint = spatialPalette(xNorm, iriShift);

    // Controlled luminous cyan highlight on right curve & subtle bottom-left inner lip
    float rightCyanZone = smoothstep(0.46, 0.95, xNorm);
    float bottomLeftCyanLip =
      smoothstep(-1.2, -4.5, vWorldPos.x) *
      smoothstep(-0.9, -2.6, vWorldPos.y) *
      (0.42 + 0.58 * vEdgeFactor);
    float cyanMask = clamp(
      rightCyanZone * (0.45 + 0.55 * fresnelBroad) + bottomLeftCyanLip * 0.72,
      0.0,
      1.0
    );

    vec3 rimTint = mix(spatialPalette(xNorm, 0.24), uColorCyan, cyanMask * 0.74);

    // Deep obsidian-violet chrome troughs (#05030E -> #0E0822) for high-contrast reflections
    vec3 chromeBase = mix(
      uBaseDark,
      uBaseViolet,
      clamp(0.14 + 0.42 * (1.0 - ndotv) + 0.14 * (N.y * 0.5 + 0.5), 0.0, 1.0)
    );

    // Crisp studio softbox environment strips separated by deep dark chrome troughs
    vec3 leftAxis = normalize(vec3(-0.82 + slowDrift * 0.35, 0.44, 0.36));
    vec3 topAxis  = normalize(vec3(-0.18 + secondaryDrift * 0.4, 0.92, 0.34));
    vec3 midAxis  = normalize(vec3(0.24 - slowDrift * 0.3, 0.36, 0.90));
    vec3 rightAxis = normalize(vec3(0.84 + slowDrift * 0.25, 0.26, 0.48));

    float sbLeftPurple = softbox(R, leftAxis, 34.0, 0.18);
    float sbLeftSharp  = softbox(R, leftAxis, 110.0, 0.24);
    float sbTopViolet  = softbox(R, topAxis, 40.0, 0.28);
    float sbMidBlue    = softbox(R, midAxis, 26.0, -0.08);
    float sbRightCyan  = softbox(R, rightAxis, 42.0, 0.22);
    float sbRightSharp = softbox(R, rightAxis, 130.0, 0.25);

    // Deep reflective trough contrast curve (separates liquid chrome from flat plastic)
    float troughMask = smoothstep(-0.42, 0.32, R.y) * 0.72 + 0.28;

    vec3 envReflection =
      mix(uColorPurple, uColorMagenta, 0.34) * sbLeftPurple * 0.96 +
      vec3(0.95, 0.90, 1.0) * sbLeftSharp * 0.48 +
      uColorViolet * sbTopViolet * 0.80 +
      uColorBlue * sbMidBlue * 0.76 +
      uColorCyan * sbRightCyan * (0.30 + 0.82 * cyanMask) +
      vec3(0.88, 0.98, 1.0) * sbRightSharp * (0.28 + 0.45 * cyanMask);

    // Sharp multi-lobe clearcoat specular streaks
    vec3 LLeft  = normalize(vec3(-0.78, 0.52, 0.64));
    vec3 LTop   = normalize(vec3(0.18, 0.88, 0.44));
    vec3 LRight = normalize(vec3(0.84, 0.32, 0.58));

    float sLeftBroad  = specLobe(N, V, LLeft, 30.0);
    float sLeftTight  = specLobe(N, V, LLeft, 135.0);
    float sTopTight   = specLobe(N, V, LTop, 108.0);
    float sRightTight = specLobe(N, V, LRight, 150.0);

    vec3 specular =
      mix(uColorViolet, uColorMagenta, 0.30) * sLeftBroad * 0.48 +
      mix(vec3(0.96, 0.92, 1.0), uColorMagenta, 0.24) * sLeftTight * 1.25 +
      mix(vec3(0.90, 0.94, 1.0), uColorBlue, 0.38) * sTopTight * 0.84 +
      mix(vec3(0.90, 0.98, 1.0), uColorCyan, 0.52) * sRightTight * (0.55 + 0.55 * cyanMask);

    // Razor-crisp chamfered lip edge gleam tracing the twisted contours
    float lipHighlight = vEdgeFactor * (0.38 + 1.15 * fresnelBroad);
    vec3 rimGlow =
      rimTint * (fresnelBroad * 0.78 + lipHighlight * 0.82) +
      envTint * fresnelClearcoat * 0.48;

    // Subtle atmospheric depth separation so foreground crossing dominates
    float depthFocus = smoothstep(-2.4, 1.0, vWorldPos.z);
    float depthWeight = mix(0.68, 1.0, depthFocus);

    // Gentle highlight restraint over the top header / logo zone for crisp UI legibility
    float headerRestraint = 1.0 - 0.34 * smoothstep(1.9, 3.3, vWorldPos.y);

    // Subtle audio-reactive specular / Fresnel shimmer (shape stays 100% locked)
    float audioPulse = 1.0 + uAudioEnergy;

    vec3 color =
      chromeBase * troughMask +
      (envReflection * 0.96 * audioPulse + rimGlow * (1.0 + uAudioEnergy * 0.72) + specular * audioPulse) *
        depthWeight *
        headerRestraint *
        uHighlightReveal;

    float alpha = clamp((0.97 + 0.03 * fresnelBroad) * uOpacity, 0.0, 1.0);

    gl_FragColor = vec4(color, alpha);
  }
`;

export const FLOOR_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const FLOOR_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uMotionScale;
  uniform float uLoopDuration;
  uniform vec3 uColorPurple;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;

  varying vec2 vUv;

  const float TWO_PI = 6.28318530718;

  void main() {
    vec2 p = vUv - vec2(0.5, 0.5);
    // Exact seamless periodic cycle synced to HERO_ANIMATION_CONFIG.loopDurationSec
    float phase = (uTime / max(uLoopDuration, 0.001)) * TWO_PI;
    float drift = sin(phase) * 0.025 * uMotionScale;
    float ripple = 0.92 + 0.08 * sin(p.x * 16.0 - phase);

    // Elongated soft caustic-like reflection pools mirroring the lower α-loop arc
    vec2 pPurple = (p - vec2(-0.20 + drift + uMouse.x * 0.02, -0.02 - uScroll * 0.03)) * vec2(1.95, 5.8);
    vec2 pBlue   = (p - vec2(0.01 - drift * 0.5, -0.05)) * vec2(1.55, 6.4);
    vec2 pCyan   = (p - vec2(0.24 + drift + uMouse.x * 0.018, -0.01 + uScroll * 0.025)) * vec2(2.15, 6.0);

    float poolPurple = exp(-dot(pPurple, pPurple) * 4.2);
    float poolBlue   = exp(-dot(pBlue, pBlue) * 4.0);
    float poolCyan   = exp(-dot(pCyan, pCyan) * 4.6);

    // Delicate horizontal horizon sheen mirroring the curved bottom rim
    float horizonArc = exp(-pow((p.y + 0.03 - p.x * p.x * 0.45) * 16.0, 2.0)) *
                       exp(-pow(p.x * 2.4, 2.0));

    float radialFade = 1.0 - smoothstep(0.18, 0.48, length(p * vec2(1.0, 1.38)));

    vec3 reflection = (
      uColorPurple * poolPurple * 0.22 +
      uColorBlue * poolBlue * 0.17 +
      uColorCyan * poolCyan * 0.16 +
      mix(uColorPurple, uColorCyan, vUv.x) * horizonArc * 0.12
    ) * ripple;

    float alpha = clamp(
      (poolPurple * 0.22 + poolBlue * 0.17 + poolCyan * 0.16 + horizonArc * 0.14) *
      radialFade *
      uOpacity,
      0.0,
      0.34
    );

    gl_FragColor = vec4(reflection, alpha);
  }
`;
