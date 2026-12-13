import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { degToRad, HERO_ANIMATION_CONFIG } from '../../constants/animation';
import { createRibbonGeometry, RIBBON_LOD } from './RibbonGeometry';
import {
  FLOOR_FRAGMENT_SHADER,
  FLOOR_VERTEX_SHADER,
  RIBBON_FRAGMENT_SHADER,
  RIBBON_VERTEX_SHADER,
} from './ribbonShaders';

export interface RibbonSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  isReducedMotion: boolean;
  isPaused: boolean;
  isMobile: boolean;
  getAudioEnergy?: () => number;
  onLowPerf?: () => void;
}

const PALETTE = {
  baseDark: new THREE.Color('#05030E'),
  baseViolet: new THREE.Color('#0E0822'),
  purple: new THREE.Color('#7928FF'),
  violet: new THREE.Color('#A855F7'),
  magenta: new THREE.Color('#C026D3'),
  blue: new THREE.Color('#2563FF'),
  cyan: new THREE.Color('#00D9FF'),
};

const TWO_PI = Math.PI * 2;
const { loopDurationSec, idle, cursor, entrance, scroll, performance, audio } = HERO_ANIMATION_CONFIG;

const MAX_CURSOR_ROT = degToRad(cursor.maxRotationDeg);
const IDLE_ROT_AMP = degToRad(idle.rotationAmpDeg);
const SCROLL_MAX_ROT_X = degToRad(scroll.maxRotateXDeg);
const SCROLL_MAX_ROT_Y = degToRad(scroll.maxRotateYDeg);

function easeOutCubic(t: number): number {
  const c = THREE.MathUtils.clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function createLiquidChromeMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: RIBBON_VERTEX_SHADER,
    fragmentShader: RIBBON_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uOpacity: { value: 0 },
      uMotionScale: { value: 1.0 },
      uDeformIntensity: { value: idle.deformationIntensity },
      uHighlightReveal: { value: 0 },
      uLoopDuration: { value: loopDurationSec },
      uAudioEnergy: { value: 0 },
      uBaseDark: { value: PALETTE.baseDark.clone() },
      uBaseViolet: { value: PALETTE.baseViolet.clone() },
      uColorPurple: { value: PALETTE.purple.clone() },
      uColorViolet: { value: PALETTE.violet.clone() },
      uColorMagenta: { value: PALETTE.magenta.clone() },
      uColorBlue: { value: PALETTE.blue.clone() },
      uColorCyan: { value: PALETTE.cyan.clone() },
    },
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
}

function createFloorMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: FLOOR_VERTEX_SHADER,
    fragmentShader: FLOOR_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMotionScale: { value: 1.0 },
      uLoopDuration: { value: loopDurationSec },
      uColorPurple: { value: PALETTE.purple.clone() },
      uColorBlue: { value: PALETTE.blue.clone() },
      uColorCyan: { value: PALETTE.cyan.clone() },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

export function RibbonScene({
  scrollProgressRef,
  mouseRef,
  isReducedMotion,
  isPaused,
  isMobile,
  getAudioEnergy,
  onLowPerf,
}: RibbonSceneProps) {
  const { camera, invalidate } = useThree();

  // Explicit 5-layer nested transform hierarchy so layers never overwrite each other
  const baseGroupRef = useRef<THREE.Group>(null);
  const entranceGroupRef = useRef<THREE.Group>(null);
  const scrollGroupRef = useRef<THREE.Group>(null);
  const interactionGroupRef = useRef<THREE.Group>(null);
  const ambientGroupRef = useRef<THREE.Group>(null);

  // Zero-allocation mutable animation clocks & damped states
  const entranceClockRef = useRef<number>(isReducedMotion ? entrance.totalDurationSec : 0);
  const ambientClockRef = useRef<number>(0);
  const smoothMouseXRef = useRef<number>(0);
  const smoothMouseYRef = useRef<number>(0);
  const smoothMouseVelXRef = useRef<number>(0);
  const smoothMouseVelYRef = useRef<number>(0);
  const smoothScrollRef = useRef<number>(0);
  const smoothAudioRef = useRef<number>(0);

  // Lightweight FPS sampler for one-shot adaptive DPR degradation
  const fpsFrameCountRef = useRef<number>(0);
  const fpsElapsedRef = useRef<number>(0);
  const lowPerfTriggeredRef = useRef<boolean>(false);

  const isFrozen = isReducedMotion || isPaused;
  const lod = isMobile ? RIBBON_LOD.mobile : RIBBON_LOD.desktop;

  const resources = useMemo(() => {
    const ribbonGeo = createRibbonGeometry({
      lengthSegments: lod.lengthSegments,
      crossSegments: lod.crossSegments,
      baseWidth: isMobile ? 0.98 : 1.22,
      baseThickness: isMobile ? 0.17 : 0.22,
      twistTotal: Math.PI * 1.95,
      twistPhase: 0.25,
    });

    const floorGeo = new THREE.PlaneGeometry(24, 10, 1, 1);

    const ribbonMat = createLiquidChromeMaterial();
    const floorMat = createFloorMaterial();

    return { ribbonGeo, floorGeo, ribbonMat, floorMat };
  }, [lod, isMobile]);

  // Clean GPU disposal on unmount or LOD swap
  useEffect(() => {
    return () => {
      resources.ribbonGeo.dispose();
      resources.floorGeo.dispose();
      resources.ribbonMat.dispose();
      resources.floorMat.dispose();
    };
  }, [resources]);

  // Render a crisp static resting frame whenever frozen/paused toggles on
  useEffect(() => {
    if (isFrozen) {
      entranceClockRef.current = entrance.totalDurationSec;
      invalidate();
    }
  }, [isFrozen, invalidate]);

  useFrame((_state, rawDelta) => {
    // Clamp delta to prevent sudden jumps after tab switches
    const delta = Math.min(rawDelta, performance.maxDeltaSec);

    // One-shot adaptive quality check (no allocations, no console spam, no setState spam)
    if (!isFrozen && !lowPerfTriggeredRef.current && onLowPerf && rawDelta > 0) {
      fpsFrameCountRef.current += 1;
      fpsElapsedRef.current += delta;
      if (fpsElapsedRef.current >= performance.slowSampleSeconds) {
        const avgFps = fpsFrameCountRef.current / fpsElapsedRef.current;
        if (avgFps < performance.slowFpsThreshold) {
          lowPerfTriggeredRef.current = true;
          onLowPerf();
        }
        fpsFrameCountRef.current = 0;
        fpsElapsedRef.current = 0;
      }
    }

    // 1. Advance entrance clock (0 -> totalDurationSec) & seamless 14.0s ambient clock
    if (isFrozen) {
      entranceClockRef.current = entrance.totalDurationSec;
    } else {
      if (entranceClockRef.current < entrance.totalDurationSec) {
        entranceClockRef.current = Math.min(
          entrance.totalDurationSec,
          entranceClockRef.current + delta
        );
      }
      ambientClockRef.current = (ambientClockRef.current + delta) % loopDurationSec;
    }

    const motionScale = isFrozen ? 0.0 : 1.0;
    const deformIntensity = isFrozen
      ? 0.0
      : isMobile
        ? idle.deformationIntensity * 0.72
        : idle.deformationIntensity;
    const phase = (ambientClockRef.current / loopDurationSec) * TWO_PI;

    // Entrance progress (0.1s -> 1.2s smooth ease-out)
    const entRaw = isFrozen
      ? 1.0
      : (entranceClockRef.current - entrance.ribbonStart) / entrance.ribbonDuration;
    const entEased = easeOutCubic(entRaw);

    // 2. Delta-time damped cursor parallax with weighted momentum (disabled when frozen)
    const targetMouseX = isFrozen || !mouseRef.current.active ? 0 : mouseRef.current.x;
    const targetMouseY = isFrozen || !mouseRef.current.active ? 0 : mouseRef.current.y;
    const mouseDamp = isFrozen ? 1.0 : 1 - Math.exp(-cursor.dampingPerSec * delta);
    const prevMouseX = smoothMouseXRef.current;
    const prevMouseY = smoothMouseYRef.current;
    smoothMouseXRef.current += (targetMouseX - prevMouseX) * mouseDamp;
    smoothMouseYRef.current += (targetMouseY - prevMouseY) * mouseDamp;

    // Gentle velocity-weighted bank/follow damped smoothly to zero at rest
    const rawVelX = delta > 0.0001 ? (smoothMouseXRef.current - prevMouseX) / delta : 0;
    const rawVelY = delta > 0.0001 ? (smoothMouseYRef.current - prevMouseY) / delta : 0;
    const velDamp = isFrozen ? 1.0 : 1 - Math.exp(-9.0 * delta);
    smoothMouseVelXRef.current += (rawVelX - smoothMouseVelXRef.current) * velDamp;
    smoothMouseVelYRef.current += (rawVelY - smoothMouseVelYRef.current) * velDamp;

    // Smoothly sample normalized Web Audio energy (zero allocations, zero re-renders)
    const rawAudio = !isFrozen && getAudioEnergy ? getAudioEnergy() : 0;
    const audioDamp = isFrozen ? 1.0 : 1 - Math.exp(-10.0 * delta);
    smoothAudioRef.current += (rawAudio - smoothAudioRef.current) * audioDamp;

    // 3. Smooth, reversible scroll progress [0..1] (frozen to 0 when reduced-motion/paused)
    const targetScroll = isFrozen ? 0 : THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const scrollDamp = isFrozen ? 1.0 : 1 - Math.exp(-scroll.dampingPerSec * delta);
    smoothScrollRef.current += (targetScroll - smoothScrollRef.current) * scrollDamp;

    const mx = smoothMouseXRef.current;
    const my = smoothMouseYRef.current;
    const sp = smoothScrollRef.current;

    // Scroll stage blends:
    // A: sp === 0 (hero resting pose)
    // B: 0 -> stageBEnd (0.25) subtle lift & anticipation
    // C: stageBEnd (0.25) -> stageCEnd (0.70) sweeping elevation, push-back & perspective rotate
    // D: stageCEnd (0.70) -> 1.0 settle gracefully into next section
    const stageB = smoothstep(0.0, scroll.stageBEnd, sp);
    const stageC = smoothstep(scroll.stageBEnd, scroll.stageCEnd, sp);
    const stageD = smoothstep(scroll.stageCEnd, 1.0, sp);
    const scrollCurve = stageB * 0.18 + stageC * 0.62 + stageD * 0.2;

    // Layer 1: baseGroup — locked approved baseline framing
    const baseGroup = baseGroupRef.current;
    if (baseGroup) {
      const baseScale = isMobile ? 0.68 : 1.0;
      baseGroup.scale.set(baseScale, baseScale, baseScale);
      baseGroup.position.set(0, isMobile ? -0.18 : -0.2, 0);
      baseGroup.rotation.set(0, 0, -0.025);
    }

    // Layer 2: entranceGroup — scale 0.97 -> 1.0, subtle settling rotation
    const entranceGroup = entranceGroupRef.current;
    if (entranceGroup) {
      const entScale =
        entrance.ribbonScaleFrom + (1.0 - entrance.ribbonScaleFrom) * entEased;
      entranceGroup.scale.set(entScale, entScale, entScale);
      entranceGroup.rotation.x = (1.0 - entEased) * 0.035;
      entranceGroup.rotation.y = (1.0 - entEased) * -0.04;
    }

    // Layer 3: scrollGroup — reversible Stages A–D transform
    const scrollGroup = scrollGroupRef.current;
    if (scrollGroup) {
      const sScale = 1.0 - (1.0 - scroll.scaleTo) * scrollCurve;
      scrollGroup.scale.set(sScale, sScale, sScale);
      scrollGroup.position.set(0, scroll.liftY * scrollCurve, scroll.pushBackZ * scrollCurve);
      scrollGroup.rotation.set(
        SCROLL_MAX_ROT_X * scrollCurve,
        SCROLL_MAX_ROT_Y * scrollCurve,
        -0.025 * scrollCurve
      );
    }

    // Layer 4: interactionGroup — silkier weighted cursor rotation strictly clamped ±6°
    const interactionGroup = interactionGroupRef.current;
    if (interactionGroup) {
      const momentumRoll = THREE.MathUtils.clamp(smoothMouseVelXRef.current * -0.012, -0.025, 0.025);
      const rotY = THREE.MathUtils.clamp(
        (mx + smoothMouseVelXRef.current * 0.03) * MAX_CURSOR_ROT,
        -MAX_CURSOR_ROT,
        MAX_CURSOR_ROT
      );
      const rotX = THREE.MathUtils.clamp(
        (-my - smoothMouseVelYRef.current * 0.03) * MAX_CURSOR_ROT,
        -MAX_CURSOR_ROT,
        MAX_CURSOR_ROT
      );
      interactionGroup.rotation.set(rotX, rotY, momentumRoll);
      interactionGroup.position.set(
        mx * cursor.parallaxX,
        my * cursor.parallaxY,
        mx * my * cursor.parallaxZ
      );
    }

    // Layer 5: ambientGroup — exact 14.0s seamless cycle (±2° rotation, ±0.05 Y, ±0.02 X)
    const ambientGroup = ambientGroupRef.current;
    if (ambientGroup) {
      if (isFrozen) {
        ambientGroup.position.set(0, 0, 0);
        ambientGroup.rotation.set(0, 0, 0);
      } else {
        ambientGroup.position.set(
          Math.sin(phase) * idle.floatAmpX,
          Math.sin(phase) * idle.floatAmpY,
          0
        );
        ambientGroup.rotation.set(
          Math.cos(phase) * IDLE_ROT_AMP * 0.55,
          Math.sin(phase) * IDLE_ROT_AMP,
          0
        );
      }
    }

    // Smooth, reversible scroll-driven camera dolly/elevation/lookAt shift
    const baseCamZ = isMobile ? 12.6 : 11.2;
    camera.position.x = isFrozen ? 0 : mx * 0.14;
    camera.position.y = (isFrozen ? 0 : my * 0.08) + scroll.cameraLiftY * scrollCurve;
    camera.position.z = baseCamZ + scroll.cameraDollyZ * scrollCurve;
    camera.lookAt(0, -0.12 + scroll.cameraLookAtYOffset * scrollCurve, 0);

    // Update shader uniforms (zero allocations)
    const { ribbonMat, floorMat } = resources;
    ribbonMat.uniforms.uTime.value = ambientClockRef.current;
    ribbonMat.uniforms.uScroll.value = scrollCurve;
    ribbonMat.uniforms.uMouse.value.set(mx, my);
    ribbonMat.uniforms.uMotionScale.value = motionScale;
    ribbonMat.uniforms.uDeformIntensity.value = deformIntensity;
    ribbonMat.uniforms.uOpacity.value = entEased;
    ribbonMat.uniforms.uHighlightReveal.value = 0.35 + 0.65 * entEased;
    ribbonMat.uniforms.uLoopDuration.value = loopDurationSec;
    ribbonMat.uniforms.uAudioEnergy.value = smoothAudioRef.current * audio.reactivityStrength;

    floorMat.uniforms.uTime.value = ambientClockRef.current;
    floorMat.uniforms.uScroll.value = scrollCurve;
    floorMat.uniforms.uMouse.value.set(mx, my);
    floorMat.uniforms.uMotionScale.value = motionScale;
    floorMat.uniforms.uLoopDuration.value = loopDurationSec;
    floorMat.uniforms.uOpacity.value = entEased * (1.0 - scrollCurve * 0.7);
  });

  return (
    <>
      <group ref={baseGroupRef}>
        <group ref={entranceGroupRef}>
          <group ref={scrollGroupRef}>
            <group ref={interactionGroupRef}>
              <group ref={ambientGroupRef}>
                <mesh
                  geometry={resources.ribbonGeo}
                  material={resources.ribbonMat}
                  renderOrder={2}
                />
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* Understated dark reflective horizon sweep grounding the sculpture */}
      <mesh
        geometry={resources.floorGeo}
        material={resources.floorMat}
        position={[0, isMobile ? -2.85 : -3.28, -0.8]}
        rotation={[-Math.PI * 0.46, 0, 0]}
        renderOrder={0}
      />
    </>
  );
}
