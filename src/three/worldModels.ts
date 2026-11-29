import * as THREE from 'three';
import { MissionId, Object3DKind } from '../types/mpi';

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function isWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((mat) => {
          disposeMaterialTextures(mat);
          mat.dispose();
        });
      } else {
        disposeMaterialTextures(mesh.material);
        mesh.material.dispose();
      }
    }
  });
}

function disposeMaterialTextures(mat: THREE.Material) {
  const std = mat as THREE.MeshStandardMaterial;
  std.map?.dispose();
  std.roughnessMap?.dispose();
  std.bumpMap?.dispose();
}

export function createGrassTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#4ade80';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 420; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 24634.6345) % 1;
    const px = Math.abs(x) * 256;
    const py = Math.abs(y) * 256;
    ctx.fillStyle = i % 3 === 0 ? '#22c55e' : i % 3 === 1 ? '#86efac' : '#34d399';
    ctx.beginPath();
    ctx.arc(px, py, 2 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createWaterTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(224, 242, 254, 0.32)';
  ctx.lineWidth = 3;
  for (let y = 16; y < 256; y += 32) {
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const wave = Math.sin((x / 256) * Math.PI * 4 + y) * 4;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createStonePathTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 256, 256);

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const offset = row % 2 === 0 ? 0 : 28;
      ctx.fillStyle = (row + col) % 2 === 0 ? '#cbd5e1' : '#f1f5f9';
      ctx.beginPath();
      ctx.roundRect((col * 64 + offset) % 240, row * 64 + 6, 52, 50, 10);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export interface CharacterRig {
  group: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
}

export function createExplorerCharacter(scale = 1): CharacterRig {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbd3b3, roughness: 0.65 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45, metalness: 0.05 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.55 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 });
  const scarfMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.55 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.42 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });

  // Legs (pivoted at hip y = 0.52)
  const makeLeg = (x: number) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(x, 0.52, 0);
    const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.38, 12), pantsMat);
    legMesh.position.y = -0.19;
    legMesh.castShadow = true;
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.3), bootMat);
    boot.position.set(0, -0.45, 0.04);
    boot.castShadow = true;
    legPivot.add(legMesh, boot);
    return legPivot;
  };

  const leftLeg = makeLeg(-0.15);
  const rightLeg = makeLeg(0.15);
  body.add(leftLeg, rightLeg);

  // Torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.58, 14), jacketMat);
  torso.position.y = 0.82;
  torso.castShadow = true;
  body.add(torso);

  // Scarf collar
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.065, 10, 20), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.1;
  scarf.castShadow = true;
  body.add(scarf);

  // Backpack
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.22), packMat);
  pack.position.set(0, 0.84, -0.26);
  pack.castShadow = true;
  const packFlap = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.24), bootMat);
  packFlap.position.set(0, 1.03, -0.26);
  body.add(pack, packFlap);

  // Arms
  const makeArm = (x: number) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(x, 1.04, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.38, 10), jacketMat);
    sleeve.position.y = -0.18;
    sleeve.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), skinMat);
    hand.position.y = -0.39;
    armPivot.add(sleeve, hand);
    return armPivot;
  };
  const leftArm = makeArm(-0.33);
  const rightArm = makeArm(0.33);
  body.add(leftArm, rightArm);

  // Head
  const head = new THREE.Group();
  head.position.y = 1.38;
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 18), skinMat);
  headMesh.castShadow = true;
  head.add(headMesh);

  // Eyes
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), eyeMat);
  eyeL.position.set(-0.1, 0.04, 0.245);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), eyeMat);
  eyeR.position.set(0.1, 0.04, 0.245);
  head.add(eyeL, eyeR);

  // Explorer hat (brim + crown)
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.41, 0.05, 18), hatMat);
  brim.position.y = 0.19;
  brim.rotation.x = -0.08;
  brim.castShadow = true;
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.22, 16), hatMat);
  crown.position.y = 0.3;
  crown.rotation.x = -0.08;
  crown.castShadow = true;
  const badge = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.2, metalness: 0.5 })
  );
  badge.position.set(0, 0.28, 0.25);
  head.add(brim, crown, badge);

  body.add(head);
  group.scale.setScalar(scale);

  return { group, body, head, leftArm, rightArm, leftLeg, rightLeg };
}

export function createStylizedTree(variant = 0, heightScale = 1): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.88 });
  const leafPalette = [0x22c55e, 0x16a34a, 0x10b981, 0x4ade80];
  const leafColor = leafPalette[variant % leafPalette.length];
  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.65 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.1, 10), trunkMat);
  trunk.position.y = 0.55;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  if (variant % 2 === 0) {
    // Layered pine cartoon tree
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.15, 12), leafMat);
    c1.position.y = 1.35;
    c1.castShadow = true;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.0, 12), leafMat);
    c2.position.y = 2.0;
    c2.castShadow = true;
    const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.8, 12), leafMat);
    c3.position.y = 2.55;
    c3.castShadow = true;
    tree.add(c1, c2, c3);
  } else {
    // Fluffy round canopy tree
    const s1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.78, 1), leafMat);
    s1.position.set(0, 1.55, 0);
    s1.castShadow = true;
    const s2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 1), leafMat);
    s2.position.set(0.38, 1.35, 0.25);
    s2.castShadow = true;
    const s3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.52, 1), leafMat);
    s3.position.set(-0.36, 1.4, -0.2);
    s3.castShadow = true;
    tree.add(s1, s2, s3);
  }

  tree.scale.setScalar(heightScale);
  return tree;
}

export function createWoodenBridge(start: THREE.Vector3, end: THREE.Vector3): THREE.Group {
  const bridge = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(end, start);
  const length = dir.length();
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

  bridge.position.copy(mid);
  bridge.lookAt(end);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.78 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });

  const plankCount = Math.max(6, Math.floor(length * 1.45));
  for (let i = 0; i < plankCount; i++) {
    const t = plankCount === 1 ? 0.5 : i / (plankCount - 1);
    const zPos = (t - 0.5) * (length - 0.8);
    const arcY = Math.sin(t * Math.PI) * 0.45 + 0.16;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.1, 0.45), woodMat);
    plank.position.set(0, arcY, zPos);
    plank.castShadow = true;
    plank.receiveShadow = true;
    bridge.add(plank);
  }

  // Posts & rails
  const postPositions = [-0.45, 0, 0.45];
  postPositions.forEach((frac) => {
    const zPos = frac * (length - 1.2);
    const t = frac + 0.5;
    const arcY = Math.sin(t * Math.PI) * 0.45 + 0.16;
    [-0.72, 0.72].forEach((xPos) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.75, 8), postMat);
      post.position.set(xPos, arcY + 0.35, zPos);
      post.castShadow = true;
      bridge.add(post);
    });
  });

  [-0.72, 0.72].forEach((xPos) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, length - 0.9), ropeMat);
    rail.position.set(xPos, 0.85, 0);
    bridge.add(rail);
  });

  return bridge;
}

export function createCloudCluster(scale = 1): THREE.Group {
  const cloud = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.92,
    metalness: 0.0,
  });
  const puffs = [
    [0, 0, 0, 0.9],
    [-0.75, -0.15, 0.1, 0.65],
    [0.78, -0.1, -0.08, 0.68],
    [0.2, 0.35, 0.15, 0.58],
  ];
  puffs.forEach(([x, y, z, r]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), mat);
    m.position.set(x, y, z);
    cloud.add(m);
  });
  cloud.scale.setScalar(scale);
  return cloud;
}

export function createMissionObject3D(kind: Object3DKind, accentHex: string): THREE.Group {
  const group = new THREE.Group();
  const accent = new THREE.Color(accentHex);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.25,
    metalness: 0.85,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accent,
    roughness: 0.35,
    metalness: 0.2,
    emissive: accent,
    emissiveIntensity: 0.18,
  });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.6 });

  // Grounded pedestal base (y = 0 at bottom)
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.08, 0.24, 18), stoneMat);
  base.position.y = 0.12;
  base.receiveShadow = true;
  base.castShadow = true;
  group.add(base);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.05, 8, 24), accentMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.24;
  ring.name = 'highlightRing';
  group.add(ring);

  const y0 = 0.24;

  switch (kind) {
    case 'board': {
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.5, 10), woodMat);
      pL.position.set(-0.55, y0 + 0.75, 0);
      const pR = pL.clone();
      pR.position.x = 0.55;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.95, 0.12), woodMat);
      frame.position.set(0, y0 + 1.15, 0);
      const face = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.75, 0.14), creamMat);
      face.position.set(0, y0 + 1.15, 0);
      const headerStrip = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.16), accentMat);
      headerStrip.position.set(0, y0 + 1.38, 0);
      group.add(pL, pR, frame, face, headerStrip);
      break;
    }

    case 'scale': {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 1.65, 12), goldMat);
      stand.position.y = y0 + 0.82;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.09), goldMat);
      beam.position.y = y0 + 1.58;
      beam.name = 'animatedPart';
      [-0.65, 0.65].forEach((x) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8), goldMat);
        rod.position.set(x, y0 + 1.28, 0);
        const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.16, 0.1, 14), accentMat);
        pan.position.set(x, y0 + 0.98, 0);
        group.add(rod, pan);
      });
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), accentMat);
      finial.position.y = y0 + 1.72;
      group.add(stand, beam, finial);
      break;
    }

    case 'compass': {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 0.85, 12), darkStoneMat);
      pillar.position.y = y0 + 0.42;
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.14, 20), goldMat);
      dial.position.set(0, y0 + 0.95, 0);
      dial.rotation.x = 0.35;
      const face = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.16, 20), creamMat);
      face.position.copy(dial.position);
      face.rotation.copy(dial.rotation);
      const needle = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.65, 6), accentMat);
      needle.position.set(0, y0 + 1.06, 0.06);
      needle.rotation.x = Math.PI / 2 + 0.35;
      needle.name = 'animatedPart';
      group.add(pillar, dial, face, needle);
      break;
    }

    case 'pavilion': {
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.9, 0.16, 16), creamMat);
      floor.position.y = y0 + 0.08;
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2 + Math.PI / 4;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.05, 10), stoneMat);
        col.position.set(Math.cos(angle) * 0.58, y0 + 0.65, Math.sin(angle) * 0.58);
        group.add(col);
      }
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), accentMat);
      dome.position.y = y0 + 1.15;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 10), goldMat);
      spire.position.y = y0 + 1.9;
      group.add(floor, dome, spire);
      break;
    }

    case 'lantern': {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.15, 10), woodMat);
      post.position.y = y0 + 0.58;
      const glow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.24, 0.52, 10),
        new THREE.MeshStandardMaterial({
          color: 0xfef08a,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.75,
          roughness: 0.25,
        })
      );
      glow.position.y = y0 + 1.38;
      glow.name = 'animatedPart';
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.3, 8), woodMat);
      cap.position.y = y0 + 1.76;
      group.add(post, glow, cap);
      break;
    }

    case 'tablet':
    case 'scroll': {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.25, 0.55), darkStoneMat);
      plinth.position.y = y0 + 0.12;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.25, 0.22), creamMat);
      slab.position.y = y0 + 0.85;
      const topArch = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 0.22, 16), accentMat);
      topArch.rotation.x = Math.PI / 2;
      topArch.position.y = y0 + 1.48;
      const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.25), accentMat);
      bar1.position.y = y0 + 1.1;
      const bar2 = bar1.clone();
      bar2.position.y = y0 + 0.85;
      group.add(plinth, slab, topArch, bar1, bar2);
      break;
    }

    case 'crystal': {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), darkStoneMat);
      rock.position.y = y0 + 0.28;
      rock.scale.set(1.2, 0.65, 1.1);
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.55, 0),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: 0.4,
          roughness: 0.15,
          metalness: 0.25,
        })
      );
      crystal.position.y = y0 + 1.18;
      crystal.scale.set(0.8, 1.35, 0.8);
      crystal.name = 'animatedPart';
      const orb = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 24), goldMat);
      orb.position.y = y0 + 1.18;
      orb.rotation.x = 1.1;
      group.add(rock, crystal, orb);
      break;
    }

    case 'mirror': {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.2, 0.45), woodMat);
      stand.position.y = y0 + 0.1;
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 10, 24), goldMat);
      frame.position.y = y0 + 0.95;
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 0.05, 22),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.08, metalness: 0.92 })
      );
      glass.rotation.x = Math.PI / 2;
      glass.position.y = y0 + 0.95;
      group.add(stand, frame, glass);
      break;
    }

    case 'bridge': {
      for (let i = -2; i <= 2; i++) {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.9), woodMat);
        plank.position.set(i * 0.3, y0 + 0.32 - Math.abs(i) * 0.06, 0);
        group.add(plank);
      }
      const railL = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.06, 0.06), accentMat);
      railL.position.set(0, y0 + 0.62, -0.4);
      const railR = railL.clone();
      railR.position.z = 0.4;
      group.add(railL, railR);
      break;
    }

    case 'arch': {
      [-0.55, 0.55].forEach((x) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.3, 0.26), creamMat);
        col.position.set(x, y0 + 0.65, 0);
        group.add(col);
      });
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.28, 0.34), accentMat);
      lintel.position.y = y0 + 1.38;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.4, 4), goldMat);
      crown.rotation.y = Math.PI / 4;
      crown.position.y = y0 + 1.72;
      group.add(lintel, crown);
      break;
    }

    case 'courthouse': {
      const steps = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.18, 1.15), stoneMat);
      steps.position.y = y0 + 0.09;
      const hall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.85, 0.85), creamMat);
      hall.position.y = y0 + 0.6;
      for (const x of [-0.42, 0, 0.42]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.85, 10), stoneMat);
        p.position.set(x, y0 + 0.6, 0.46);
        group.add(p);
      }
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.45, 4), accentMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = y0 + 1.25;
      group.add(steps, hall, roof);
      break;
    }

    case 'traffic': {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.2, 10), darkStoneMat);
      pole.position.y = y0 + 0.6;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.88, 0.32), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 }));
      box.position.y = y0 + 1.45;
      const red = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.7 }));
      red.position.set(0, y0 + 1.7, 0.15);
      const amber = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.6 }));
      amber.position.set(0, y0 + 1.45, 0.15);
      const green = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 0.7 }));
      green.position.set(0, y0 + 1.2, 0.15);
      group.add(pole, box, red, amber, green);
      break;
    }

    case 'family_house': {
      const walls = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.82, 0.95), creamMat);
      walls.position.y = y0 + 0.41;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.62, 4), accentMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = y0 + 1.12;
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.08), woodMat);
      door.position.set(0, y0 + 0.24, 0.48);
      group.add(walls, roof, door);
      break;
    }

    case 'school_bell': {
      const frameL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.35, 10), woodMat);
      frameL.position.set(-0.42, y0 + 0.68, 0);
      const frameR = frameL.clone();
      frameR.position.x = 0.42;
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.14), accentMat);
      topBar.position.y = y0 + 1.36;
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.48, 16), goldMat);
      bell.position.y = y0 + 1.02;
      bell.name = 'animatedPart';
      group.add(frameL, frameR, topBar, bell);
      break;
    }

    case 'community_hall': {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.18, 1.1), stoneMat);
      deck.position.y = y0 + 0.09;
      for (const [x, z] of [[-0.5, -0.4], [0.5, -0.4], [-0.5, 0.4], [0.5, 0.4]]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.85, 8), woodMat);
        post.position.set(x, y0 + 0.6, z);
        group.add(post);
      }
      const joglo = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.55, 4), accentMat);
      joglo.rotation.y = Math.PI / 4;
      joglo.position.y = y0 + 1.25;
      group.add(deck, joglo);
      break;
    }

    case 'harmony_tower':
    case 'tree':
    default: {
      const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 0.55, 16), creamMat);
      tier1.position.y = y0 + 0.28;
      const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.5, 0.68, 16), accentMat);
      tier2.position.y = y0 + 0.88;
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), goldMat);
      crown.position.y = y0 + 1.52;
      crown.name = 'animatedPart';
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.045, 8, 24), goldMat);
      halo.position.y = y0 + 1.52;
      halo.rotation.x = Math.PI / 3;
      group.add(tier1, tier2, crown, halo);
      break;
    }
  }

  group.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  // Invisible generous raycast hit box for touch/mouse precision
  const hitMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 2.3, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 1.15;
  hitMesh.userData.isHitProxy = true;
  group.add(hitMesh);

  return group;
}

export function createIslandLandmark(missionId: MissionId, accentHex: string): THREE.Group {
  switch (missionId) {
    case 'misi-1':
      return createMissionObject3D('scale', accentHex);
    case 'misi-2':
      return createMissionObject3D('pavilion', accentHex);
    case 'misi-3':
      return createMissionObject3D('crystal', accentHex);
    case 'misi-4':
      return createMissionObject3D('courthouse', accentHex);
    case 'misi-5':
      return createMissionObject3D('harmony_tower', accentHex);
  }
}
