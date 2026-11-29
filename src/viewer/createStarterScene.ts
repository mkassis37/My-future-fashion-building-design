import { ArcRotateCamera, Engine, HemisphericLight, MeshBuilder, Scene, Vector3, StandardMaterial, Color3 } from '@babylonjs/core';
export function createStarterScene(canvas: HTMLCanvasElement) {
  const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true, antialias: true });
  const scene = new Scene(engine);
  scene.clearColor.set(0.08, 0.06, 0.12, 1);
  const camera = new ArcRotateCamera('camera', -Math.PI/2, Math.PI/2.7, 7, Vector3.Zero(), scene);
  camera.attachControl(canvas, true);
  camera.wheelPrecision = 45;
  new HemisphericLight('light', new Vector3(0, 1, 0), scene);
  const ground = MeshBuilder.CreateGround('ground', { width: 7, height: 7 }, scene);
  const groundMat = new StandardMaterial('groundMat', scene);
  groundMat.diffuseColor = new Color3(0.22, 0.18, 0.28);
  ground.material = groundMat;
  const box = MeshBuilder.CreateBox('starter-object', { size: 1.6 }, scene);
  box.position.y = 0.9;
  const boxMat = new StandardMaterial('boxMat', scene);
  boxMat.diffuseColor = new Color3(0.68, 0.42, 0.88);
  box.material = boxMat;
  engine.runRenderLoop(() => scene.render());
  const resize = () => engine.resize();
  window.addEventListener('resize', resize);
  scene.onDisposeObservable.add(() => window.removeEventListener('resize', resize));
  return { dispose: () => { scene.dispose(); engine.dispose(); } };
}