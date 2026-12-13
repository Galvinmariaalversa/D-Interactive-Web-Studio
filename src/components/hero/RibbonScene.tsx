import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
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
  isMobile: boolean;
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

const LOOP_DURATION = 14.0;
const MAX_CURSOR_ROT = THREE.MathUtils.degToRad(4); // Strictly ±4° max cursor rotation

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
  isMobile,
}: RibbonSceneProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const entranceRef = useRef<number>(isReducedMotion ? 1 : 0);
  const elapsedRef = useRef<number>(0);

  // Frame-rate independent smoothed animation states (zero React re-renders)
  const smoothMouseRef = useRef({ x: 0, y: 0 });
  const smoothScrollRef = useRef(0);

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

  // Clean GPU resource disposal on unmount or LOD swap
  useEffect(() => {
    return () => {
      resources.ribbonGeo.dispose();
      resources.floorGeo.dispose();
      resources.ribbonMat.dispose();
      resources.floorMat.dispose();
    };
  }, [resources]);

  useFrame((_state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const motionScale = isReducedMotion ? 0.12 : 1.0;

    // Exact 14.0-second seamless loop accumulator (zero float drift over long sessions)
    elapsedRef.current = (elapsedRef.current + delta * motionScale) % LOOP_DURATION;
    const phase = (elapsedRef.current / LOOP_DURATION) * Math.PI * 2;

    if (isReducedMotion) {
      entranceRef.current = 1;
    } else if (entranceRef.current < 1) {
      entranceRef.current = Math.min(1, entranceRef.current + delta * 0.72);
    }
    const easedEntrance = 1 - Math.pow(1 - entranceRef.current, 3);

    // Smoothly damp cursor parallax (disabled on touch/inactive -> returns cleanly to 0)
    const targetMouseX = isReducedMotion || !mouseRef.current.active ? 0 : mouseRef.current.x;
    const targetMouseY = isReducedMotion || !mouseRef.current.active ? 0 : mouseRef.current.y;
    const mouseDamp = 1 - Math.exp(-3.4 * delta);
    smoothMouseRef.current.x += (targetMouseX - smoothMouseRef.current.x) * mouseDamp;
    smoothMouseRef.current.y += (targetMouseY - smoothMouseRef.current.y) * mouseDamp;

    // Smooth, reversible scroll progress [0..1]
    const targetScroll = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const scrollDamp = 1 - Math.exp(-5.0 * delta);
    smoothScrollRef.current += (targetScroll - smoothScrollRef.current) * scrollDamp;

    const mx = smoothMouseRef.current.x;
    const my = smoothMouseRef.current.y;
    const sp = smoothScrollRef.current;

    const group = groupRef.current;
    if (group) {
      const responsiveScale = isMobile ? 0.68 : 1.0;
      const scale = responsiveScale * (0.95 + 0.05 * easedEntrance);
      group.scale.set(scale, scale, scale);

      // Cursor rotation strictly clamped to ±4° (0.0698 rad) max
      const cursorRotY = THREE.MathUtils.clamp(mx * MAX_CURSOR_ROT, -MAX_CURSOR_ROT, MAX_CURSOR_ROT);
      const cursorRotX = THREE.MathUtils.clamp(-my * MAX_CURSOR_ROT, -MAX_CURSOR_ROT, MAX_CURSOR_ROT);

      // Subtle seamless 14s idle sway + reversible scroll twist
      group.rotation.y = cursorRotY + sp * 0.14 + Math.sin(phase) * 0.014 * motionScale;
      group.rotation.x = cursorRotX + sp * 0.07 + Math.cos(phase) * 0.01 * motionScale;
      group.rotation.z = -0.025 + sp * -0.03;

      // Anchor subtly below optical center to keep top nav clear and bottom arc unclipped
      const baseY = isMobile ? -0.18 : -0.2;
      group.position.x = mx * 0.14;
      group.position.y = baseY + THREE.MathUtils.clamp(my * 0.06, -0.08, 0.08) + sp * 0.36;
    }

    // Smooth, reversible scroll-driven camera dolly / elevation / lookAt shift
    const baseCamZ = isMobile ? 12.6 : 11.2;
    camera.position.x = mx * 0.16;
    camera.position.y = THREE.MathUtils.clamp(my * 0.09, -0.1, 0.1) + sp * 0.42;
    camera.position.z = baseCamZ + sp * 1.65;
    camera.lookAt(0, -0.12 + sp * 0.22, 0);

    const { ribbonMat, floorMat } = resources;
    ribbonMat.uniforms.uTime.value = elapsedRef.current;
    ribbonMat.uniforms.uScroll.value = sp;
    ribbonMat.uniforms.uMouse.value.set(mx, my);
    ribbonMat.uniforms.uMotionScale.value = motionScale;
    ribbonMat.uniforms.uOpacity.value = easedEntrance;

    floorMat.uniforms.uTime.value = elapsedRef.current;
    floorMat.uniforms.uScroll.value = sp;
    floorMat.uniforms.uMouse.value.set(mx, my);
    floorMat.uniforms.uMotionScale.value = motionScale;
    floorMat.uniforms.uOpacity.value = easedEntrance * (1.0 - sp * 0.65);
  });

  return (
    <>
      <group ref={groupRef}>
        <mesh geometry={resources.ribbonGeo} material={resources.ribbonMat} renderOrder={2} />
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
