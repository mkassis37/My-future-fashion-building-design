import { useEffect, useRef } from 'react';
import { createStarterScene } from './createStarterScene';
export default function SceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = createStarterScene(canvas);
    return () => scene.dispose();
  }, []);
  return <canvas ref={canvasRef} className="scene-canvas" aria-label="Interactive 3D preview" />;
}