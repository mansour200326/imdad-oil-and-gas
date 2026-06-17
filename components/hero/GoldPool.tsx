'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { vertexShader, fragmentShader } from './shaders';

export type PoolController = {
  /** fire a ripple from a point in 0..1 UV space (y up) */
  ripple: (x: number, y: number) => void;
  /** ease the surface up from black */
  fadeIn: (duration?: number) => void;
};

const GOLD = new THREE.Color('#C8902F');
const GOLD_LIGHT = new THREE.Color('#DDA94A');
const INK = new THREE.Color('#0E0E0C');

export function GoldPool({
  controllerRef,
  paused = false,
}: {
  controllerRef?: React.MutableRefObject<PoolController | null>;
  paused?: boolean;
}) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  // smoothed mouse + ripple/intensity state held outside React for perf
  const state = useRef({
    mouse: new THREE.Vector2(0.5, 0.5),
    mouseTarget: new THREE.Vector2(0.5, 0.5),
    mouseStrength: 0,
    rippleTime: -1,
    rippleActive: false,
    intensity: 0,
    intensityTarget: 0,
    fadeDur: 1.4,
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseStrength: { value: 0 },
      uRippleOrigin: { value: new THREE.Vector2(0.5, 0.78) },
      uRippleTime: { value: -1 },
      uIntensity: { value: 0 },
      uInk: { value: INK },
      uGold: { value: GOLD },
      uGoldLight: { value: GOLD_LIGHT },
    }),
    // size handled in frame; only build once
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size, uniforms]);

  // expose imperative controls to the parent
  useEffect(() => {
    if (!controllerRef) return;
    controllerRef.current = {
      ripple: (x, y) => {
        uniforms.uRippleOrigin.value.set(x, y);
        state.current.rippleTime = 0;
        state.current.rippleActive = true;
      },
      fadeIn: (duration = 1.4) => {
        state.current.fadeDur = duration;
        state.current.intensityTarget = 1;
      },
    };
    return () => {
      if (controllerRef) controllerRef.current = null;
    };
  }, [controllerRef, uniforms]);

  // pointer → mouse target (y flipped to UV space)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      state.current.mouseTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
      state.current.mouseStrength = 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    const m = mat.current;
    if (!m) return;
    const s = state.current;
    const dt = Math.min(delta, 0.05);

    if (!paused) {
      m.uniforms.uTime.value += dt;

      // smooth mouse follow
      s.mouse.lerp(s.mouseTarget, 1 - Math.pow(0.001, dt));
      m.uniforms.uMouse.value.copy(s.mouse);
      s.mouseStrength += (0 - s.mouseStrength) * (1 - Math.pow(0.2, dt)); // decay idle
      m.uniforms.uMouseStrength.value = THREE.MathUtils.clamp(s.mouseStrength + 0.25, 0.25, 1);

      // ripple clock
      if (s.rippleActive) {
        s.rippleTime += dt;
        m.uniforms.uRippleTime.value = s.rippleTime;
        if (s.rippleTime > 4.5) {
          s.rippleActive = false;
          s.rippleTime = -1;
          m.uniforms.uRippleTime.value = -1;
        }
      }
    }

    // intensity easing (runs even when paused so the pour-in still resolves)
    const rate = 1 - Math.pow(0.01, dt / Math.max(s.fadeDur, 0.1));
    s.intensity += (s.intensityTarget - s.intensity) * rate;
    m.uniforms.uIntensity.value = s.intensity;
  });

  // full-clip-space quad: vertex shader writes clip coords directly, so the
  // geometry must span -1..1 (a 2×2 plane) and ignore camera transforms.
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
