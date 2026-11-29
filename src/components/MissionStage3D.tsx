import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CheckCircle2, MousePointerClick, RotateCcw } from 'lucide-react';
import { ExploreObject3D, MissionDefinition } from '../types/mpi';
import {
  CharacterRig,
  createExplorerCharacter,
  createGrassTexture,
  createMissionObject3D,
  createStonePathTexture,
  createStylizedTree,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../three/worldModels';
import { soundFX } from '../utils/sound';

interface MissionStage3DProps {
  mission: MissionDefinition;
  selectedObjectId: string | null;
  exploredIds: string[];
  celebrateTrigger: number;
  onSelectObject: (obj: ExploreObject3D) => void;
}

export const MissionStage3D: React.FC<MissionStage3DProps> = ({
  mission,
  selectedObjectId,
  exploredIds,
  celebrateTrigger,
  onSelectObject,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglOk, setWebglOk] = useState<boolean>(() => isWebGLAvailable());
  const selectedObjRef = useRef<string | null>(selectedObjectId);
  selectedObjRef.current = selectedObjectId;
  const exploredRef = useRef<string[]>(exploredIds);
  exploredRef.current = exploredIds;
  const onSelectRef = useRef(onSelectObject);
  onSelectRef.current = onSelectObject;
  const celebrateTimerRef = useRef<number>(0);

  const cameraGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3; active: boolean }>({
    pos: new THREE.Vector3(0, 6.2, 9.6),
    target: new THREE.Vector3(0, 0.8, 0),
    active: false,
  });

  useEffect(() => {
    if (celebrateTrigger > 0) {
      celebrateTimerRef.current = 1.6;
    }
  }, [celebrateTrigger]);

  useEffect(() => {
    if (!selectedObjectId) return;
    const found = mission.exploreObjects.find((o) => o.id === selectedObjectId);
    if (found) {
      const [ox, oy, oz] = found.position;
      cameraGoalRef.current = {
        pos: new THREE.Vector3(ox * 0.7, oy + 4.4, oz + 6.4),
        target: new THREE.Vector3(ox, oy + 0.9, oz),
        active: true,
      };
    }
  }, [selectedObjectId, mission.exploreObjects]);

  useEffect(() => {
    if (!webglOk || !mountRef.current) return;
    const container = mountRef.current;
    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe0f2fe);
    scene.fog = new THREE.Fog(0xe0f2fe, 15, 42);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(0, 6.2, 9.6);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglOk(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Lighting
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x86efac, 0.95);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.85);
    sun.position.set(8, 14, 9);
    sun.castShadow = !isSoftwareGl;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -9;
    sun.shadow.camera.right = 9;
    sun.shadow.camera.top = 9;
    sun.shadow.camera.bottom = -9;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rim.position.set(-8, 7, -8);
    scene.add(rim);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const grassTex = createGrassTexture(maxAniso);
    const stoneTex = createStonePathTexture(maxAniso);

    // Island Terrace Platform
    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 7.2, 0.6, 32),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 })
    );
    ground.position.y = -0.3;
    ground.receiveShadow = true;
    scene.add(ground);

    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(4.4, 4.5, 0.08, 28),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.78 })
    );
    plaza.position.y = 0.04;
    plaza.receiveShadow = true;
    scene.add(plaza);

    // Natural perimeter trees & stones
    const treePositions = [
      [-5.2, -2.5],
      [-4.8, 3.0],
      [5.1, -2.6],
      [4.9, 3.1],
      [0, -5.2],
    ];
    treePositions.forEach(([tx, tz], i) => {
      const tree = createStylizedTree(mission.order + i, 0.85 + (i % 2) * 0.18);
      tree.position.set(tx, 0, tz);
      scene.add(tree);
    });

    // Explorer Nara standing in front of plaza
    const nara: CharacterRig = createExplorerCharacter(0.95);
    nara.group.position.set(0, 0.08, 2.85);
    nara.group.rotation.y = Math.PI;
    scene.add(nara.group);

    // Interactive 3D Mission Objects
    const objectGroups: Record<string, THREE.Group> = {};
    const hitProxies: THREE.Object3D[] = [];

    mission.exploreObjects.forEach((obj) => {
      const model = createMissionObject3D(obj.kind, obj.accentHex);
      model.position.set(obj.position[0], 0.08, obj.position[2]);
      scene.add(model);
      objectGroups[obj.id] = model;

      model.traverse((child) => {
        if (child.userData.isHitProxy) {
          child.userData.exploreObj = obj;
          hitProxies.push(child);
        }
      });
    });

    // Celebration 3D Burst Particles
    const burstParticles: { mesh: THREE.Mesh; vel: THREE.Vector3 }[] = [];
    const pGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 18; i++) {
      const pMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xfbbf24 : 0x10b981,
        emissive: i % 2 === 0 ? 0xf59e0b : 0x059669,
        emissiveIntensity: 0.6,
      });
      const pm = new THREE.Mesh(pGeo, pMat);
      pm.visible = false;
      scene.add(pm);
      burstParticles.push({
        mesh: pm,
        vel: new THREE.Vector3(
          Math.cos((i / 18) * Math.PI * 2) * 2.4,
          3.4 + (i % 3) * 0.9,
          Math.sin((i / 18) * Math.PI * 2) * 2.4
        ),
      });
    }

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minPolarAngle = Math.PI / 6;
    controls.minDistance = 4.5;
    controls.maxDistance = 16;
    controls.target.set(0, 0.8, 0);

    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const updatePointer = (cx: number, cy: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((cy - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const obj = hits[0].object.userData.exploreObj as ExploreObject3D | undefined;
        if (obj) {
          soundFX.playClick();
          onSelectRef.current(obj);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (cameraGoalRef.current.active) {
        const k = 4.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, cameraGoalRef.current.pos.x, k, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, cameraGoalRef.current.pos.y, k, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraGoalRef.current.pos.z, k, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, cameraGoalRef.current.target.x, k, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, cameraGoalRef.current.target.y, k, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, cameraGoalRef.current.target.z, k, delta);
        if (camera.position.distanceTo(cameraGoalRef.current.pos) < 0.08) {
          cameraGoalRef.current.active = false;
        }
      }

      // Animate objects + highlight selected/explored state
      mission.exploreObjects.forEach((obj, idx) => {
        const grp = objectGroups[obj.id];
        if (!grp) return;
        const isSelected = selectedObjRef.current === obj.id;
        const isExplored = exploredRef.current.includes(obj.id);
        const targetScale = isSelected ? 1.14 : 1.0;
        const nextScale = THREE.MathUtils.damp(grp.scale.x, targetScale, 8, delta);
        grp.scale.setScalar(nextScale);

        const animPart = grp.getObjectByName('animatedPart');
        if (animPart) {
          animPart.rotation.y = elapsed * 0.9 + idx;
        }
        const ring = grp.getObjectByName('highlightRing') as THREE.Mesh | undefined;
        if (ring) {
          const rMat = ring.material as THREE.MeshStandardMaterial;
          if (isSelected) {
            rMat.emissiveIntensity = 0.8;
          } else if (isExplored) {
            rMat.emissiveIntensity = 0.35;
          } else {
            rMat.emissiveIntensity = 0.15 + Math.sin(elapsed * 3 + idx) * 0.1;
          }
        }
      });

      // Animate Nara reaction & celebratory particle burst
      if (celebrateTimerRef.current > 0) {
        const t = 1.6 - celebrateTimerRef.current;
        celebrateTimerRef.current = Math.max(0, celebrateTimerRef.current - delta);
        nara.group.position.y = 0.08 + Math.abs(Math.sin(t * 9)) * 0.65;
        nara.leftArm.rotation.z = -2.4;
        nara.rightArm.rotation.z = 2.4;
        burstParticles.forEach((bp, i) => {
          bp.mesh.visible = true;
          bp.mesh.position.set(
            bp.vel.x * t * 0.85,
            1.4 + bp.vel.y * t - 3.6 * t * t,
            2.6 + bp.vel.z * t * 0.85
          );
          bp.mesh.rotation.y = elapsed * 4 + i;
        });
      } else {
        nara.group.position.y = 0.08;
        nara.leftArm.rotation.z = THREE.MathUtils.damp(nara.leftArm.rotation.z, -0.1, 8, delta);
        nara.rightArm.rotation.z = THREE.MathUtils.damp(nara.rightArm.rotation.z, 0.25 + Math.sin(elapsed * 2.5) * 0.15, 8, delta);
        burstParticles.forEach((bp) => {
          bp.mesh.visible = false;
        });
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      envRT.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [mission, webglOk]);

  const resetCamera = () => {
    soundFX.playClick();
    cameraGoalRef.current = {
      pos: new THREE.Vector3(0, 6.2, 9.6),
      target: new THREE.Vector3(0, 0.8, 0),
      active: true,
    };
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      {/* 3D Viewport Area */}
      <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] bg-sky-100">
        {webglOk ? (
          <div ref={mountRef} className="w-full h-full" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sky-50 to-emerald-50">
            <p className="text-sm font-semibold text-slate-800">
              Tampilan Diorama Interaktif 2D ({mission.islandName})
            </p>
            <p className="text-xs text-slate-600 mt-1 max-w-sm">
              Perangkat menggunakan mode ringan. Pilih objek-objek pembelajaran di bawah untuk membaca materi.
            </p>
          </div>
        )}

        {/* Subtle Top Corner Helper */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/95 text-slate-700 border border-slate-200 rounded-lg shadow-sm">
            <MousePointerClick className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>Klik objek 3D untuk membaca materi</span>
          </span>

          {webglOk && (
            <button
              type="button"
              onClick={resetCamera}
              className="pointer-events-auto flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-white/95 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Object Selector Bar (Accessible on Mobile & Desktop) */}
      <div className="p-3 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-slate-600">
            Objek Penemuan ({exploredIds.length}/{mission.exploreObjects.length} dibuka)
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {mission.exploreObjects.map((obj) => {
            const isExplored = exploredIds.includes(obj.id);
            const isSelected = selectedObjectId === obj.id;
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onSelectObject(obj);
                }}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : isExplored
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{obj.name}</span>
                {isExplored && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-emerald-600'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
