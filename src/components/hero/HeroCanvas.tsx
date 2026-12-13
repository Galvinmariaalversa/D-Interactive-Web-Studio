import { Component, useEffect, useRef, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ACESFilmicToneMapping } from 'three';
import { RibbonScene } from './RibbonScene';
import { WebGLFallback } from './WebGLFallback';

export interface HeroCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  isReducedMotion: boolean;
  className?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully degrade to the SVG/CSS ribbon fallback on any WebGL error.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function HeroCanvas({
  scrollProgressRef,
  mouseRef,
  isReducedMotion,
  className = '',
}: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanupContextRef = useRef<(() => void) | null>(null);

  const [webglAvailable, setWebglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [contextLost, setContextLost] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState<boolean>(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );

  // Track responsive viewport breakpoint for mobile LOD & DPR capping
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Pause rendering when hero section leaves the viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pause rendering when browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabActive(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Clean up WebGL context listeners on unmount
  useEffect(() => {
    return () => {
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  if (!webglAvailable || contextLost) {
    return (
      <div
        ref={containerRef}
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <WebGLFallback />
      </div>
    );
  }

  const shouldRender = isVisible && isTabActive;

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <CanvasErrorBoundary fallback={<WebGLFallback />}>
        <Canvas
          className="h-full w-full pointer-events-none"
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          frameloop={shouldRender ? 'always' : 'never'}
          camera={{ position: [0, 0, isMobile ? 12.6 : 11.2], fov: 38, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
            toneMapping: ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          onCreated={({ gl }) => {
            const domElement = gl.domElement;

            const onContextLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };

            const onContextRestored = () => {
              setContextLost(false);
              setWebglAvailable(detectWebGLSupport());
            };

            domElement.addEventListener('webglcontextlost', onContextLost, false);
            domElement.addEventListener('webglcontextrestored', onContextRestored, false);

            cleanupContextRef.current = () => {
              domElement.removeEventListener('webglcontextlost', onContextLost);
              domElement.removeEventListener('webglcontextrestored', onContextRestored);
            };
          }}
        >
          <RibbonScene
            scrollProgressRef={scrollProgressRef}
            mouseRef={mouseRef}
            isReducedMotion={isReducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}

export default HeroCanvas;
