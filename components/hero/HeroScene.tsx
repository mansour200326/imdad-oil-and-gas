'use client';

import { Canvas } from '@react-three/fiber';
import { GoldPool, type PoolController } from './GoldPool';

/**
 * WebGL hero scene. Loaded only on capable (non-mobile, motion-OK) clients via
 * next/dynamic from HeroVisual. Orthographic-free: the shader writes clip space
 * directly, so we just need a bare canvas with a frameloop.
 */
export default function HeroScene({
  controllerRef,
  paused,
}: {
  controllerRef: React.MutableRefObject<PoolController | null>;
  paused: boolean;
}) {
  return (
    <Canvas
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      dpr={[1, 1.75]}
      frameloop={paused ? 'demand' : 'always'}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden="true"
    >
      <GoldPool controllerRef={controllerRef} paused={paused} />
    </Canvas>
  );
}
