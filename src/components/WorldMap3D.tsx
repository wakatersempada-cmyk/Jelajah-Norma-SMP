import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CheckCircle2, ChevronDown, ChevronUp, Compass, Layers, MapPin, Play, RotateCcw, Sparkles, Star } from 'lucide-react';
import { MissionDefinition, MissionId, MissionProgress } from '../types/mpi';
import {
  CharacterRig,
  createCloudCluster,
  createExplorerCharacter,
  createGrassTexture,
  createIslandLandmark,
  createStylizedTree,
  createWaterTexture,
  createWoodenBridge,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../three/worldModels';
import { soundFX } from '../utils/sound';

interface WorldMap3DProps {
  missions: MissionDefinition[];
  progressMap: Record<MissionId, MissionProgress>;
  selectedMissionId: MissionId;
  onSelectMission: (id: MissionId) => void;
  onEnterMission: (id: MissionId) => void;
  studentName: string;
  readOnlyBackdrop?: boolean;
}

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();

const STATUS_LABEL: Record<string, string> = {
  not_started: 'Belum Dimulai',
  in_progress: 'Sedang Berlangsung',
  completed: 'Selesai',
};

export const WorldMap3D: React.FC<WorldMap3DProps> = ({
  missions,
  progressMap,
  selectedMissionId,
  onSelectMission,
  onEnterMission,
  studentName,
  readOnlyBackdrop = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [force2DMode, setForce2DMode] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [hoveredMissionId, setHoveredMissionId] = useState<MissionId | null>(null);
  const [screenBadges, setScreenBadges] = useState<
    Record<string, { x: number; y: number; visible: boolean }>
  >({});

  // Keep latest callbacks/state in refs so WebGL scene never tears down on React state updates
  const selectedIdRef = useRef<MissionId>(selectedMissionId);
  selectedIdRef.current = selectedMissionId;
  const progressRef = useRef(progressMap);
  progressRef.current = progressMap;
  const onSelectRef = useRef(onSelectMission);
  onSelectRef.current = onSelectMission;
  const readOnlyRef = useRef(readOnlyBackdrop);
  readOnlyRef.current = readOnlyBackdrop;

  const cameraGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3; active: boolean }>({
    pos: new THREE.Vector3(0, 18, 25),
    target: new THREE.Vector3(0, 0.5, 0),
    active: false,
  });

  const resetCamera = () => {
    soundFX.playClick();
    cameraGoalRef.current = {
      pos: new THREE.Vector3(0, 18, 25),
      target: new THREE.Vector3(0, 0.5, 0),
      active: true,
    };
  };

  const focusIslandCamera = (mission: MissionDefinition) => {
    const [mx, my, mz] = mission.mapPosition;
    cameraGoalRef.current = {
      pos: new THREE.Vector3(mx * 0.72, my + 10.5, mz + 13.5),
      target: new THREE.Vector3(mx, my + 1.1, mz),
      active: true,
    };
  };

  useEffect(() => {
    if (!webglSupported || force2DMode || !mountRef.current) return;

    const container = mountRef.current;
    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdbeafe);
    scene.fog = new THREE.Fog(0xdbeafe, 28, 72);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 140);
    camera.position.set(0, 18, 25);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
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
      setWebglSupported(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    // Environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Warm/cool 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x86efac, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(16, 26, 18);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 22;
    keyLight.shadow.camera.bottom = -22;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.65);
    rimLight.position.set(-18, 12, -16);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const grassTex = createGrassTexture(maxAniso);
    const waterTex = createWaterTexture(maxAniso);

    // Expansive stylized ocean floor (no artificial walls)
    const oceanGeo = new THREE.CircleGeometry(75, 48);
    const oceanMat = new THREE.MeshStandardMaterial({
      map: waterTex,
      roughness: 0.28,
      metalness: 0.1,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.75;
    ocean.receiveShadow = true;
    scene.add(ocean);

    // Distant decorative border rocks & small islets
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    const distantSpots = [
      [-21, -13],
      [21, -14],
      [-23, 12],
      [22, 13],
      [0, -18],
    ];
    distantSpots.forEach(([rx, rz], i) => {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6 + (i % 2) * 0.7, 0), rockMat);
      rock.position.set(rx, -0.45, rz);
      rock.scale.set(1.3, 0.7, 1.1);
      scene.add(rock);
    });

    // Clouds drifting overhead
    const clouds: { group: THREE.Group; baseX: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const cl = createCloudCluster(0.9 + (i % 3) * 0.35);
      const bx = -18 + i * 7.5;
      cl.position.set(bx, 10 + (i % 2) * 2.2, -12 + (i % 3) * 8);
      scene.add(cl);
      clouds.push({ group: cl, baseX: bx, speed: 0.4 + (i % 3) * 0.15, phase: i * 1.3 });
    }

    // Build 5 Mission Islands + Landmarks + Clickable Hit Targets
    const clickableMeshes: THREE.Object3D[] = [];
    const islandAnchors: Record<string, THREE.Vector3> = {};
    const beaconMeshes: Record<string, THREE.Mesh> = {};
    const ringMeshes: Record<string, THREE.Mesh> = {};
    const landmarkGroups: Record<string, THREE.Group> = {};

    const cliffMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.9 });
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 });
    const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.82 });

    missions.forEach((m, idx) => {
      const [ix, iy, iz] = m.mapPosition;
      const islandGroup = new THREE.Group();
      islandGroup.position.set(ix, iy, iz);
      scene.add(islandGroup);

      const radius = m.id === 'misi-5' ? 4.3 : 3.6;

      // Cliff base
      const cliff = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.92, radius * 1.12, 1.1, 20),
        cliffMat
      );
      cliff.position.y = -0.55;
      cliff.receiveShadow = true;
      cliff.castShadow = true;
      islandGroup.add(cliff);

      // Sandy shore collar
      const shore = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.04, radius * 1.08, 0.22, 20),
        sandMat
      );
      shore.position.y = -0.15;
      shore.receiveShadow = true;
      islandGroup.add(shore);

      // Lush grassy top terrace
      const grassTop = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.95, radius * 0.98, 0.34, 22),
        grassMat
      );
      grassTop.position.y = 0.05;
      grassTop.receiveShadow = true;
      islandGroup.add(grassTop);

      // Selection / Status ring on ground
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(radius * 0.68, radius * 0.78, 32),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(m.themeColor),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.24;
      islandGroup.add(ring);
      ringMeshes[m.id] = ring;

      // Landmark 3D composite model
      const landmark = createIslandLandmark(m.id, m.themeColor);
      landmark.position.set(0, 0.22, -0.35);
      landmark.scale.setScalar(m.id === 'misi-5' ? 1.2 : 1.0);
      islandGroup.add(landmark);
      landmarkGroups[m.id] = landmark;

      // Floating status beacon gem above landmark
      const beacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.36, 0),
        new THREE.MeshStandardMaterial({
          color: m.themeColor,
          emissive: m.themeColor,
          emissiveIntensity: 0.45,
          roughness: 0.2,
          metalness: 0.3,
        })
      );
      beacon.position.set(0, 3.1, -0.35);
      islandGroup.add(beacon);
      beaconMeshes[m.id] = beacon;

      // Perimeter trees around each island
      const treeCount = 3;
      for (let t = 0; t < treeCount; t++) {
        const angle = (t / treeCount) * Math.PI * 1.4 + idx * 0.9 + 1.8;
        const dist = radius * 0.72;
        const tree = createStylizedTree(idx + t, 0.68 + (t % 2) * 0.18);
        tree.position.set(Math.cos(angle) * dist, 0.2, Math.sin(angle) * dist);
        islandGroup.add(tree);
      }

      // Generous invisible raycast collider
      const hitCylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.95, radius * 0.95, 3.8, 16),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitCylinder.position.y = 1.6;
      hitCylinder.userData.missionId = m.id;
      islandGroup.add(hitCylinder);
      clickableMeshes.push(hitCylinder);

      islandAnchors[m.id] = new THREE.Vector3(ix, iy + 0.22, iz + 1.6);
    });

    // Connect islands with wooden bridges forming an adventure circuit to the central island
    const bridgePairs: [MissionId, MissionId][] = [
      ['misi-1', 'misi-2'],
      ['misi-2', 'misi-3'],
      ['misi-3', 'misi-4'],
      ['misi-1', 'misi-5'],
      ['misi-4', 'misi-5'],
    ];
    bridgePairs.forEach(([aId, bId]) => {
      const mA = missions.find((x) => x.id === aId)!;
      const mB = missions.find((x) => x.id === bId)!;
      const pA = new THREE.Vector3(...mA.mapPosition);
      const pB = new THREE.Vector3(...mB.mapPosition);
      const dir = new THREE.Vector3().subVectors(pB, pA).normalize();
      const start = pA.clone().addScaledVector(dir, 3.2);
      const end = pB.clone().addScaledVector(dir, -3.2);
      scene.add(createWoodenBridge(start, end));
    });

    // Celebratory star particle pool (shown over completed islands)
    const starGeo = new THREE.OctahedronGeometry(0.14, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    });
    const completedSparkles: { mesh: THREE.Mesh; missionId: MissionId; phase: number; radius: number }[] = [];
    missions.forEach((m) => {
      for (let k = 0; k < 4; k++) {
        const sp = new THREE.Mesh(starGeo, starMat);
        sp.visible = false;
        scene.add(sp);
        completedSparkles.push({
          mesh: sp,
          missionId: m.id,
          phase: (k * Math.PI) / 2,
          radius: 1.4,
        });
      }
    });

    // Explorer Character "Nara"
    const nara: CharacterRig = createExplorerCharacter(1.05);
    const startAnchor = islandAnchors[selectedIdRef.current] || new THREE.Vector3(-10.5, 0.22, 7.1);
    nara.group.position.copy(startAnchor);
    scene.add(nara.group);

    // OrbitControls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.25;
    controls.minPolarAngle = Math.PI / 6;
    controls.minDistance = 9;
    controls.maxDistance = 42;
    controls.target.set(0, 0.5, 0);
    controls.autoRotate = readOnlyRef.current && !isSoftwareGl;
    controls.autoRotateSpeed = 0.65;

    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastMoveTime = 0;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (readOnlyRef.current) return;
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 8) return; // drag orbit, not a click

      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.missionId as MissionId | undefined;
        if (hitId) {
          soundFX.playClick();
          onSelectRef.current(hitId);
          const m = missions.find((x) => x.id === hitId);
          if (m) focusIslandCamera(m);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (readOnlyRef.current) return;
      const now = performance.now();
      if (now - lastMoveTime < 50) return;
      lastMoveTime = now;

      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.missionId as MissionId;
        canvas.style.cursor = 'pointer';
        setHoveredMissionId(hitId);
      } else {
        canvas.style.cursor = 'grab';
        setHoveredMissionId(null);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop with Software-WebGL afterDraw pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let badgeTickCounter = 0;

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

      // Drift water texture & clouds
      waterTex.offset.x = (elapsed * 0.015) % 1;
      waterTex.offset.y = (elapsed * 0.01) % 1;

      clouds.forEach((c) => {
        c.group.position.x = c.baseX + Math.sin(elapsed * 0.18 * c.speed + c.phase) * 2.5;
      });

      // Smooth camera preset focus
      if (cameraGoalRef.current.active) {
        const dampLambda = 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, cameraGoalRef.current.pos.x, dampLambda, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, cameraGoalRef.current.pos.y, dampLambda, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraGoalRef.current.pos.z, dampLambda, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, cameraGoalRef.current.target.x, dampLambda, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, cameraGoalRef.current.target.y, dampLambda, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, cameraGoalRef.current.target.z, dampLambda, delta);

        if (camera.position.distanceTo(cameraGoalRef.current.pos) < 0.08) {
          cameraGoalRef.current.active = false;
        }
      }

      // Move Nara smoothly toward the selected island anchor
      const targetAnchor = islandAnchors[selectedIdRef.current];
      if (targetAnchor) {
        const dist = nara.group.position.distanceTo(targetAnchor);
        if (dist > 0.08) {
          _vecA.subVectors(targetAnchor, nara.group.position).normalize();
          const step = Math.min(dist, delta * 9.5);
          nara.group.position.addScaledVector(_vecA, step);
          nara.group.position.y = targetAnchor.y + Math.abs(Math.sin(elapsed * 14)) * 0.45;
          const targetYaw = Math.atan2(_vecA.x, _vecA.z);
          nara.group.rotation.y = targetYaw;
          // Walk swing
          nara.leftLeg.rotation.x = Math.sin(elapsed * 15) * 0.55;
          nara.rightLeg.rotation.x = -Math.sin(elapsed * 15) * 0.55;
          nara.leftArm.rotation.x = -Math.sin(elapsed * 15) * 0.45;
          nara.rightArm.rotation.x = Math.sin(elapsed * 15) * 0.45;
        } else {
          nara.group.position.y = targetAnchor.y;
          nara.leftLeg.rotation.x = THREE.MathUtils.damp(nara.leftLeg.rotation.x, 0, 8, delta);
          nara.rightLeg.rotation.x = THREE.MathUtils.damp(nara.rightLeg.rotation.x, 0, 8, delta);
          nara.leftArm.rotation.x = THREE.MathUtils.damp(nara.leftArm.rotation.x, 0, 8, delta);
          // Gentle friendly wave
          nara.rightArm.rotation.z = 0.25 + Math.sin(elapsed * 3) * 0.18;
          nara.body.position.y = Math.sin(elapsed * 2.5) * 0.03;
        }
      }

      // Animate beacons & mission completion status
      missions.forEach((m, idx) => {
        const status = progressRef.current[m.id]?.status || 'not_started';
        const beacon = beaconMeshes[m.id];
        const ring = ringMeshes[m.id];
        const isSelected = selectedIdRef.current === m.id;

        if (beacon) {
          beacon.position.y = 3.25 + Math.sin(elapsed * 2.4 + idx) * 0.22;
          beacon.rotation.y = elapsed * 1.4 + idx;
          const mat = beacon.material as THREE.MeshStandardMaterial;
          if (status === 'completed') {
            mat.color.setHex(0xfbbf24);
            mat.emissive.setHex(0xf59e0b);
          } else if (status === 'in_progress') {
            mat.color.setHex(0x38bdf8);
            mat.emissive.setHex(0x0284c7);
          } else {
            mat.color.set(m.themeColor);
            mat.emissive.set(m.themeColor);
          }
        }
        if (ring) {
          const rMat = ring.material as THREE.MeshBasicMaterial;
          rMat.opacity = isSelected ? 0.95 : 0.4;
          ring.scale.setScalar(isSelected ? 1.07 + Math.sin(elapsed * 4) * 0.03 : 1.0);
        }
      });

      // Completed mission celebration sparkles
      completedSparkles.forEach((sp) => {
        const status = progressRef.current[sp.missionId]?.status;
        if (status === 'completed') {
          const m = missions.find((x) => x.id === sp.missionId)!;
          sp.mesh.visible = true;
          const angle = elapsed * 1.6 + sp.phase;
          sp.mesh.position.set(
            m.mapPosition[0] + Math.cos(angle) * sp.radius,
            m.mapPosition[1] + 2.4 + Math.sin(elapsed * 2.5 + sp.phase) * 0.45,
            m.mapPosition[2] + Math.sin(angle) * sp.radius - 0.35
          );
          sp.mesh.rotation.y = elapsed * 2;
        } else {
          sp.mesh.visible = false;
        }
      });

      controls.update();
      renderer.render(scene, camera);

      // Update projected screen labels every 4 frames (only when interactive)
      badgeTickCounter++;
      if (!readOnlyRef.current && badgeTickCounter % 4 === 0) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const nextBadges: Record<string, { x: number; y: number; visible: boolean }> = {};
        missions.forEach((m) => {
          _vecB.set(m.mapPosition[0], m.mapPosition[1] + 4.1, m.mapPosition[2] - 0.35);
          _vecB.project(camera);
          const sx = ((_vecB.x + 1) / 2) * w;
          const sy = ((-_vecB.y + 1) / 2) * h;
          const visible = _vecB.z < 1 && sx > 40 && sx < w - 40 && sy > 35 && sy < h - 80;
          nextBadges[m.id] = { x: sx, y: sy, visible };
        });
        setScreenBadges(nextBadges);
      }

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
  }, [missions, webglSupported, force2DMode]);

  const selectedMission = missions.find((m) => m.id === selectedMissionId) || missions[0];
  const selectedProg = progressMap[selectedMission.id];
  const showFallback2D = !webglSupported || force2DMode;

  return (
    <div className="relative w-full h-full overflow-hidden bg-sky-100 select-none">
      {/* Dedicated WebGL Mount Container */}
      {!showFallback2D && <div ref={mountRef} className="absolute inset-0 w-full h-full" />}

      {/* WebGL Unavailable or Accessibility 2D Interactive Map Fallback */}
      {showFallback2D && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-b from-sky-100 via-emerald-50 to-sky-100 overflow-y-auto">
          <div className="max-w-5xl w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Peta Petualangan Jelajah Norma (Mode Peta 2D)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Pilih salah satu dari lima pulau misi di bawah untuk memulai atau melanjutkan belajar.
                </p>
              </div>
              {webglSupported && (
                <button
                  onClick={() => setForce2DMode(false)}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  Kembali ke Dunia 3D
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {missions.map((m) => {
                const prog = progressMap[m.id];
                const isSelected = m.id === selectedMissionId;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      soundFX.playClick();
                      onSelectMission(m.id);
                    }}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-200'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Pulau {m.order} · {STATUS_LABEL[prog.status]}
                      </span>
                      <span className="text-xs font-semibold text-amber-600 tabular-nums">
                        {prog.starsEarned}/3 Bintang
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{m.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{m.islandName}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Projected Floating 3D Island Markers (Interactive Mode Only) */}
      {!readOnlyBackdrop && !showFallback2D && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
          {missions.map((m) => {
            const pos = screenBadges[m.id];
            if (!pos || !pos.visible) return null;
            const prog = progressMap[m.id];
            const isSelected = m.id === selectedMissionId;
            const isHovered = hoveredMissionId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onSelectMission(m.id);
                  focusIslandCamera(m);
                }}
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -100%)`,
                }}
                className={`pointer-events-auto absolute top-0 left-0 px-3 py-1.5 rounded-lg border text-left transition-transform duration-150 cursor-pointer shadow-md ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 scale-105'
                    : isHovered
                    ? 'bg-white text-slate-900 border-sky-500 scale-105'
                    : 'bg-white/95 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 whitespace-nowrap">
                  {prog.status === 'completed' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: isSelected ? '#38bdf8' : m.themeColor }} />
                  )}
                  <span className="text-xs font-bold">{m.order}. {m.islandName}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Top Left Minimal Context Bar (Non-occluding) */}
      {!readOnlyBackdrop && (
        <div className="absolute top-3 left-3 right-3 sm:left-5 sm:right-5 flex flex-wrap items-start justify-between gap-3 pointer-events-none z-20">
          <div className="pointer-events-auto bg-white/95 border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm max-w-md">
            <p className="text-xs font-medium text-slate-500">
              Penjelajah: <span className="font-semibold text-slate-800">{studentName || 'Siswa Hebat'}</span>
              {' · '}Klik pulau 3D atau pilih misi di bawah
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">{selectedMission.title}</h2>
              <span className="text-xs text-slate-500">· {STATUS_LABEL[selectedProg.status]}</span>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            {!showFallback2D && (
              <button
                type="button"
                onClick={resetCamera}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white/95 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer shadow-sm whitespace-nowrap shrink-0"
                title="Reset sudut pandang kamera"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Kamera</span>
              </button>
            )}
            {webglSupported && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setForce2DMode((v) => !v);
                }}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white/95 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer shadow-sm whitespace-nowrap shrink-0"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{showFallback2D ? 'Mode 3D' : 'Mode Peta 2D'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Collapsible Bottom Control Dock (Zero Center Occlusion) */}
      {!readOnlyBackdrop && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 z-20 w-[min(960px,95vw)] transition-transform duration-200 ${
            dockCollapsed ? 'bottom-0 translate-y-[calc(100%-38px)]' : 'bottom-3 sm:bottom-4 translate-y-0'
          }`}
        >
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((v) => !v)}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold bg-white text-slate-700 border border-b-0 border-slate-200 rounded-t-xl shadow-sm hover:bg-slate-50 cursor-pointer"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Tampilkan Navigasi Misi</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Sembunyikan Panel (Lihat Dunia 3D Penuh)</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-white/95 border border-slate-200 rounded-2xl shadow-lg p-3 sm:p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* 5 Mission Selector Buttons */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 flex-1">
                {missions.map((m) => {
                  const prog = progressMap[m.id];
                  const active = m.id === selectedMissionId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        onSelectMission(m.id);
                        if (!showFallback2D) focusIslandCamera(m);
                      }}
                      className={`flex flex-col items-start p-2 rounded-xl border text-left transition-colors cursor-pointer min-h-[52px] ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full gap-1">
                        <span className="text-[11px] font-bold">Misi {m.order}</span>
                        {prog.status === 'completed' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        ) : prog.status === 'in_progress' ? (
                          <Compass className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        ) : null}
                      </div>
                      <span className={`text-[11px] truncate w-full mt-0.5 ${active ? 'text-slate-200' : 'text-slate-600'}`}>
                        {m.islandName}
                      </span>
                      <div className="flex items-center gap-0.5 mt-1">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${
                              s <= prog.starsEarned
                                ? 'text-amber-400 fill-amber-400'
                                : active
                                ? 'text-slate-600'
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Mission Quick Launch */}
              <div className="flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-4 shrink-0">
                <div className="min-w-0 lg:max-w-[210px]">
                  <p className="text-xs font-bold text-slate-900 truncate">{selectedMission.islandName}</p>
                  <p className="text-[11px] text-slate-600 truncate">
                    Hadiah: +{selectedMission.xpReward} XP · {selectedProg.starsEarned}/3 Bintang
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onEnterMission(selectedMission.id);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
                >
                  {selectedProg.status === 'completed' ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Ulangi Misi</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Masuk Misi</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
