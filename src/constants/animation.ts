export interface HeroAnimationConfig {
  readonly loopDurationSec: number;
  readonly idle: {
    readonly rotationAmpDeg: number;
    readonly floatAmpY: number;
    readonly floatAmpX: number;
    readonly deformationIntensity: number;
  };
  readonly cursor: {
    readonly maxRotationDeg: number;
    readonly dampingPerSec: number;
    readonly parallaxX: number;
    readonly parallaxY: number;
    readonly parallaxZ: number;
  };
  readonly entrance: {
    readonly totalDurationSec: number;
    readonly navStart: number;
    readonly navDuration: number;
    readonly ribbonStart: number;
    readonly ribbonDuration: number;
    readonly ribbonScaleFrom: number;
    readonly eyebrowStart: number;
    readonly headlineStart: number;
    readonly headlineDuration: number;
    readonly bodyStart: number;
    readonly bodyDuration: number;
    readonly ctaStart: number;
    readonly highlightsStart: number;
  };
  readonly scroll: {
    readonly dampingPerSec: number;
    readonly stageBEnd: number;
    readonly stageCEnd: number;
    readonly maxRotateXDeg: number;
    readonly maxRotateYDeg: number;
    readonly liftY: number;
    readonly pushBackZ: number;
    readonly scaleTo: number;
    readonly cameraDollyZ: number;
    readonly cameraLiftY: number;
    readonly cameraLookAtYOffset: number;
  };
  readonly performance: {
    readonly desktopDpr: [number, number];
    readonly tabletDpr: [number, number];
    readonly mobileDpr: [number, number];
    readonly lowPerfDpr: [number, number];
    readonly maxDeltaSec: number;
    readonly slowFpsThreshold: number;
    readonly slowSampleSeconds: number;
  };
  readonly audio: {
    readonly storageKey: string;
    readonly masterGain: number;
    readonly fadeInSec: number;
    readonly fadeOutSec: number;
    readonly fundamentalHz: number;
    readonly fifthHz: number;
    readonly octaveHz: number;
    readonly shimmerHz: number;
    readonly filterBaseHz: number;
    readonly filterLfoDepthHz: number;
    readonly filterLfoRateHz: number;
    readonly reactivityStrength: number;
  };
}

export const HERO_ANIMATION_CONFIG: HeroAnimationConfig = {
  loopDurationSec: 10.0,
  idle: {
    rotationAmpDeg: 3.5,
    floatAmpY: 0.1,
    floatAmpX: 0.045,
    deformationIntensity: 0.36,
  },
  cursor: {
    maxRotationDeg: 6,
    dampingPerSec: 8.5,
    parallaxX: 0.2,
    parallaxY: 0.13,
    parallaxZ: 0.12,
  },
  entrance: {
    totalDurationSec: 1.2,
    navStart: 0.0,
    navDuration: 0.55,
    ribbonStart: 0.1,
    ribbonDuration: 1.1,
    ribbonScaleFrom: 0.97,
    eyebrowStart: 0.3,
    headlineStart: 0.36,
    headlineDuration: 0.64,
    bodyStart: 0.6,
    bodyDuration: 0.55,
    ctaStart: 0.72,
    highlightsStart: 0.82,
  },
  scroll: {
    dampingPerSec: 8,
    stageBEnd: 0.25,
    stageCEnd: 0.7,
    maxRotateXDeg: 6.5,
    maxRotateYDeg: -9,
    liftY: 1.45,
    pushBackZ: -1.6,
    scaleTo: 0.9,
    cameraDollyZ: 1.15,
    cameraLiftY: 0.38,
    cameraLookAtYOffset: 0.35,
  },
  performance: {
    desktopDpr: [1, 1.75],
    tabletDpr: [1, 1.5],
    mobileDpr: [1, 1.25],
    lowPerfDpr: [0.85, 1.0],
    maxDeltaSec: 0.05,
    slowFpsThreshold: 26,
    slowSampleSeconds: 3.5,
  },
  audio: {
    storageKey: 'galvin-hero-sound-enabled',
    masterGain: 0.11,
    fadeInSec: 0.65,
    fadeOutSec: 0.4,
    fundamentalHz: 73.42, // D2 warm glass root
    fifthHz: 110.0, // A2 open fifth
    octaveHz: 146.83, // D3 crystalline core
    shimmerHz: 329.63, // E4 airy liquid-chrome harmonic
    filterBaseHz: 520,
    filterLfoDepthHz: 190,
    filterLfoRateHz: 0.1, // 10s breathing cycle matching the ribbon loop
    reactivityStrength: 0.38,
  },
};

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}
