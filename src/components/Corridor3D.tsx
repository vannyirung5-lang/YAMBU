import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Eye, Map as MapIcon, Pause, Play, RotateCcw } from 'lucide-react';
import { CORRIDOR_STEPS } from '../data/catalog';

interface Corridor3DProps {
  activeStep: number;
  jumpRequest: { stepIdx: number; nonce: number } | null;
  onStepChange: (stepIdx: number) => void;
}

type CameraMode = 'follow' | 'overview';

const WAYPOINTS = [
  {
    id: 'dar',
    label: 'Dar es Salaam',
    shortLabel: 'Dar es Salaam',
    t: 0.02,
    pos: [12.0, 0.08, -2.6] as const,
  },
  {
    id: 'mokambo',
    label: 'Douanes Mokambo & Kasenga',
    shortLabel: 'Mokambo / Kasenga',
    t: 0.46,
    pos: [1.0, 0.08, 3.4] as const,
  },
  {
    id: 'lushi',
    label: 'Lubumbashi',
    shortLabel: 'Lubumbashi',
    t: 0.69,
    pos: [-4.4, 0.08, 1.3] as const,
  },
  {
    id: 'likasi',
    label: 'Likasi (Siège)',
    shortLabel: 'Likasi',
    t: 0.85,
    pos: [-8.2, 0.08, -0.8] as const,
  },
  {
    id: 'kolwezi',
    label: 'Kolwezi',
    shortLabel: 'Kolwezi',
    t: 0.98,
    pos: [-12.2, 0.08, -2.2] as const,
  },
];

function detectSoftwareWebGL(): boolean {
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

function createRoadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Rich dark asphalt base
    ctx.fillStyle = '#1d2430';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle aggregate grain for realistic asphalt feel
    for (let i = 0; i < 6500; i++) {
      const gx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const gy = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const x = Math.abs(gx) * 512;
      const y = Math.abs(gy) * 512;
      const shade = i % 3 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(5,10,18,0.12)';
      ctx.fillStyle = shade;
      ctx.fillRect(x, y, 2, 2);
    }

    // Subtle darker tire tracks
    ctx.fillStyle = 'rgba(8, 13, 22, 0.25)';
    ctx.fillRect(110, 0, 74, 512);
    ctx.fillRect(328, 0, 74, 512);

    // Shoulder concrete border lines (left & right)
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(0, 0, 26, 512);
    ctx.fillRect(486, 0, 26, 512);

    // Crisp white road edge lines
    ctx.fillStyle = 'rgba(241, 245, 249, 0.82)';
    ctx.fillRect(34, 0, 12, 512);
    ctx.fillRect(466, 0, 12, 512);

    // Champagne-gold dashed center highway line
    ctx.fillStyle = '#e6c875';
    for (let y = 18; y < 512; y += 96) {
      ctx.fillRect(249, y, 14, 54);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 24);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function buildRoadRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  halfWidth: number,
  yOffset: number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const up = new THREE.Vector3(0, 1, 0);
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tan).normalize();
    right.crossVectors(tan, up).normalize();

    const lx = pt.x - right.x * halfWidth;
    const lz = pt.z - right.z * halfWidth;
    const rx = pt.x + right.x * halfWidth;
    const rz = pt.z + right.z * halfWidth;

    positions.push(lx, yOffset, lz, rx, yOffset, rz);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, t, 1, t);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export default function Corridor3D({
  activeStep,
  jumpRequest,
  onStepChange,
}: Corridor3DProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const [isPlaying, setIsPlaying] = useState(true);
  const [cameraMode, setCameraMode] = useState<CameraMode>('follow');
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const isPlayingRef = useRef(true);
  const cameraModeRef = useRef<CameraMode>('follow');
  const onStepChangeRef = useRef(onStepChange);
  const targetDriveRef = useRef<number | null>(null);
  const manualLockUntilRef = useRef(0);
  const resetCameraFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onStepChangeRef.current = onStepChange;
  }, [onStepChange]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    cameraModeRef.current = cameraMode;
  }, [cameraMode]);

  useEffect(() => {
    if (!jumpRequest) return;
    const step = CORRIDOR_STEPS[jumpRequest.stepIdx];
    if (step) {
      targetDriveRef.current = step.targetT;
      manualLockUntilRef.current = performance.now() + 5500;
    }
  }, [jumpRequest]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const mount = canvasMountRef.current;
    if (!viewport || !mount) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      isPlayingRef.current = false;
      setIsPlaying(false);
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const initW = viewport.clientWidth || 720;
    const initH = viewport.clientHeight || 400;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x182b47);
    scene.fog = new THREE.FogExp2(0x1c314e, 0.0118);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 180);

    // Tracking arrays for complete GPU cleanup on unmount
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposableMaterials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      disposableTextures.push(t);
      return t;
    };

    // =========================================================================
    // 1. GOLDEN-HOUR SKY DOME & LIGHTING (EAST AFRICA → KATANGA HORIZON)
    // =========================================================================
    const skyGeo = trackGeo(new THREE.SphereGeometry(92, 32, 20));
    const skyMat = trackMat(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uZenith: { value: new THREE.Color(0x0b1f3f) },
          uMidSky: { value: new THREE.Color(0x234778) },
          uHorizon: { value: new THREE.Color(0xd99252) },
          uSunColor: { value: new THREE.Color(0xffe4a8) },
          uSunDir: { value: new THREE.Vector3(0.76, 0.24, -0.6).normalize() },
        },
        vertexShader: `
          varying vec3 vWorldDir;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldDir = normalize(wp.xyz);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 uZenith;
          uniform vec3 uMidSky;
          uniform vec3 uHorizon;
          uniform vec3 uSunColor;
          uniform vec3 uSunDir;
          varying vec3 vWorldDir;
          void main() {
            vec3 d = normalize(vWorldDir);
            float h = clamp(d.y, 0.0, 1.0);
            vec3 col = mix(uHorizon, uMidSky, smoothstep(0.0, 0.26, h));
            col = mix(col, uZenith, smoothstep(0.22, 0.82, h));
            float sunDot = max(dot(d, uSunDir), 0.0);
            col += uSunColor * pow(sunDot, 22.0) * 0.45;
            col += uSunColor * pow(sunDot, 240.0) * 0.95;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    );
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);

    const hemiLight = new THREE.HemisphereLight(0xaad2ff, 0x3a2e22, 0.92);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe2b3, 1.85);
    sunLight.position.set(22, 16, -14);
    if (!isSoftwareGl) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.left = -18;
      sunLight.shadow.camera.right = 18;
      sunLight.shadow.camera.top = 14;
      sunLight.shadow.camera.bottom = -14;
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 65;
      sunLight.shadow.bias = -0.0006;
      sunLight.shadow.normalBias = 0.025;
    }
    scene.add(sunLight);

    const coolFill = new THREE.DirectionalLight(0x6398e6, 0.55);
    coolFill.position.set(-16, 10, 16);
    scene.add(coolFill);

    // =========================================================================
    // 2. CORRIDOR CURVE & REALISTIC SCENIC TERRAIN + INDIAN OCEAN COAST
    // =========================================================================
    const wpVectors = WAYPOINTS.map((w) => new THREE.Vector3(w.pos[0], w.pos[1], w.pos[2]));
    const curve = new THREE.CatmullRomCurve3([
      wpVectors[0].clone(),
      new THREE.Vector3(6.8, 0.08, 1.6),
      wpVectors[1].clone(),
      wpVectors[2].clone(),
      wpVectors[3].clone(),
      wpVectors[4].clone(),
    ]);

    // Pre-sample road points for fast terrain valley carving & tree avoidance
    const roadSamples: Array<{ x: number; z: number }> = [];
    for (let i = 0; i <= 140; i++) {
      const p = curve.getPointAt(i / 140);
      roadSamples.push({ x: p.x, z: p.z });
    }

    const distanceToRoad = (x: number, z: number): number => {
      let minSq = Infinity;
      for (let i = 0; i < roadSamples.length; i++) {
        const dx = x - roadSamples[i].x;
        const dz = z - roadSamples[i].z;
        const sq = dx * dx + dz * dz;
        if (sq < minSq) minSq = sq;
      }
      return Math.sqrt(minSq);
    };

    const getTerrainHeight = (x: number, z: number): number => {
      const dRoad = distanceToRoad(x, z);
      // Keep highway corridor cleanly flat (0.0) up to 1.85 units from center
      const roadBlend = THREE.MathUtils.smoothstep(dRoad, 1.85, 6.2);

      // Eastern Indian Ocean coastline slope (x > 11.2 slopes below water)
      if (x > 12.8) {
        const seaDrop = THREE.MathUtils.smoothstep(x, 12.8, 16.5);
        const coastBase = -0.58 * seaDrop;
        return coastBase * (0.25 + 0.75 * roadBlend);
      }

      // Layered East African savanna hills + Katanga copper ridges
      const n1 = Math.sin(x * 0.14 + 0.6) * Math.cos(z * 0.16 - 0.4) * 2.15;
      const n2 = Math.sin(x * 0.31 - z * 0.24) * 0.85;
      const n3 = Math.cos(x * 0.08 + z * 0.11 + 1.4) * 1.45;

      // Higher Katanga mountains in the background (z < -6) and western highlands
      const northRidge = THREE.MathUtils.smoothstep(-z, 5.5, 22.0) * 4.4;
      const westHighlands = THREE.MathUtils.smoothstep(-x, 3.5, 18.0) * 1.35;
      const southHills = THREE.MathUtils.smoothstep(z, 7.5, 24.0) * 2.4;

      const rawH = Math.max(0.05, 0.35 + n1 + n2 + n3 + northRidge + westHighlands + southHills);
      // Smooth coastal fade near Dar es Salaam pier
      const coastFade = 1 - THREE.MathUtils.smoothstep(x, 9.5, 13.0);
      return rawH * roadBlend * coastFade;
    };

    // Sculpted vertex-colored landscape mesh
    const terrainGeo = trackGeo(new THREE.PlaneGeometry(78, 66, 92, 78));
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(posAttr.count * 3);

    const colSand = new THREE.Color(0xc2a173);
    const colSavanna = new THREE.Color(0x46633d);
    const colDryGrass = new THREE.Color(0x6d6c3c);
    const colKatangaOchre = new THREE.Color(0x8e5235);
    const colMountain = new THREE.Color(0x3a4859);
    const colRoadBank = new THREE.Color(0x49443a);
    const tmpCol = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const vy = getTerrainHeight(vx, vz);
      posAttr.setY(i, vy);

      const dRoad = distanceToRoad(vx, vz);
      const westMix = THREE.MathUtils.smoothstep(-vx, -1.0, 12.0);
      const eastCoast = THREE.MathUtils.smoothstep(vx, 9.2, 13.2);
      const highMix = THREE.MathUtils.smoothstep(vy, 2.2, 5.4);
      const grassPatch = 0.5 + 0.5 * Math.sin(vx * 0.25 + vz * 0.22);

      tmpCol.copy(colSavanna).lerp(colDryGrass, grassPatch * 0.55);
      // Katanga copper-red earth blends in towards Lubumbashi / Likasi / Kolwezi
      tmpCol.lerp(colKatangaOchre, westMix * 0.52);
      // Coastal sand towards Dar es Salaam
      tmpCol.lerp(colSand, eastCoast * 0.82);
      // Mountain slate crests
      tmpCol.lerp(colMountain, highMix * 0.65);
      // Subtle gravel shoulder right alongside highway
      const shoulderMix = 1 - THREE.MathUtils.smoothstep(dRoad, 1.0, 2.5);
      tmpCol.lerp(colRoadBank, shoulderMix * 0.65);

      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = trackMat(
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.92,
        metalness: 0.04,
      }),
    );
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = true;
    scene.add(terrainMesh);

    // Indian Ocean water plane on the East (Dar es Salaam port coast)
    const oceanMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0d3f6b,
        roughness: 0.22,
        metalness: 0.25,
        clearcoat: 0.85,
        clearcoatRoughness: 0.18,
      }),
    );
    const ocean = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(32, 72)), oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(27.0, -0.16, 0);
    scene.add(ocean);

    // =========================================================================
    // 3. REALISTIC ASPHALT HIGHWAY + KERBS + GOLDEN ROUTE GUIDE POSTS
    // =========================================================================
    const roadTexture = trackTex(createRoadTexture(renderer.capabilities.getMaxAnisotropy()));
    const roadGeo = trackGeo(buildRoadRibbonGeometry(curve, 140, 0.92, 0.07));
    const roadMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: roadTexture,
        roughness: 0.78,
        metalness: 0.08,
      }),
    );
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // Raised gravel/concrete road embankment under the asphalt
    const roadBedGeo = trackGeo(buildRoadRibbonGeometry(curve, 120, 1.15, 0.02));
    const roadBedMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x363d48, roughness: 0.9, metalness: 0.08 }),
    );
    scene.add(new THREE.Mesh(roadBedGeo, roadBedMat));

    // Roadside solar lamp posts spaced elegantly along the highway
    const postCount = 16;
    const poleGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.032, 1.05, 8));
    const lampGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.045, 0.09));
    const poleMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x708299, metalness: 0.7, roughness: 0.35 }),
    );
    const lampMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xffe4a0 }),
    );

    const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, postCount);
    const lampInst = new THREE.InstancedMesh(lampGeo, lampMat, postCount);
    const dummy = new THREE.Object3D();
    const _up = new THREE.Vector3(0, 1, 0);
    const _pTmp = new THREE.Vector3();
    const _tTmp = new THREE.Vector3();
    const _rTmp = new THREE.Vector3();

    for (let i = 0; i < postCount; i++) {
      const tPost = 0.06 + (i / (postCount - 1)) * 0.88;
      curve.getPointAt(tPost, _pTmp);
      curve.getTangentAt(tPost, _tTmp).normalize();
      _rTmp.crossVectors(_tTmp, _up).normalize();
      const side = i % 2 === 0 ? 1 : -1;
      const px = _pTmp.x + _rTmp.x * 1.24 * side;
      const pz = _pTmp.z + _rTmp.z * 1.24 * side;

      dummy.position.set(px, 0.52, pz);
      dummy.rotation.set(0, Math.atan2(_tTmp.x, _tTmp.z), 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(px - _rTmp.x * 0.1 * side, 1.04, pz - _rTmp.z * 0.1 * side);
      dummy.updateMatrix();
      lampInst.setMatrixAt(i, dummy.matrix);
    }
    poleInst.instanceMatrix.needsUpdate = true;
    lampInst.instanceMatrix.needsUpdate = true;
    poleInst.computeBoundingSphere();
    lampInst.computeBoundingSphere();
    scene.add(poleInst, lampInst);

    // =========================================================================
    // 4. LANDMARKS: DAR ES SALAAM PORT, MOKAMBO BORDER ARCH & CITY BEACONS
    // =========================================================================
    // Dar es Salaam Port Pier + Shipping Containers + Gantry Crane
    const portGroup = new THREE.Group();
    portGroup.position.set(13.6, 0, -2.8);

    const pierMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x5c6470, roughness: 0.86, metalness: 0.12 }),
    );
    const pier = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.2, 0.36, 4.6)), pierMat);
    pier.position.set(0.6, -0.02, 0);
    pier.receiveShadow = true;
    portGroup.add(pier);

    const containerGeo = trackGeo(new THREE.BoxGeometry(0.95, 0.42, 0.42));
    const containerPalette = [0x1557a6, 0xc97034, 0xc9a34a, 0x1e7a6d];
    const containerMats = containerPalette.map((c) =>
      trackMat(new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.3 })),
    );
    const containerSpots: Array<[number, number, number, number]> = [
      [0.8, 0.37, -1.3, 0],
      [0.8, 0.37, -0.82, 1],
      [0.8, 0.79, -1.06, 2],
      [1.85, 0.37, -1.2, 3],
      [1.85, 0.37, 1.15, 0],
      [1.85, 0.79, 1.15, 1],
    ];
    containerSpots.forEach(([cx, cy, cz, mi]) => {
      const cMesh = new THREE.Mesh(containerGeo, containerMats[mi]);
      cMesh.position.set(cx, cy, cz);
      cMesh.castShadow = true;
      portGroup.add(cMesh);
    });

    // Port Gantry Crane
    const craneMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x2665b8, roughness: 0.42, metalness: 0.6 }),
    );
    const craneGoldMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe6c875, roughness: 0.32, metalness: 0.7 }),
    );
    const craneLegGeo = trackGeo(new THREE.BoxGeometry(0.14, 2.2, 0.14));
    [
      [2.1, 1.1, 0.25],
      [2.1, 1.1, -0.45],
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(craneLegGeo, craneMat);
      leg.position.set(lx, ly, lz);
      portGroup.add(leg);
    });
    const craneBoom = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.16, 0.36)), craneGoldMat);
    craneBoom.position.set(2.55, 2.22, -0.1);
    portGroup.add(craneBoom);
    scene.add(portGroup);

    // Mokambo Customs Border Archway straddling the road at t = 0.46
    const mokamboPt = curve.getPointAt(0.46);
    const mokamboTan = curve.getTangentAt(0.46).normalize();
    const borderGroup = new THREE.Group();
    borderGroup.position.set(mokamboPt.x, 0.02, mokamboPt.z);
    borderGroup.rotation.y = Math.atan2(mokamboTan.x, mokamboTan.z);

    const borderPillarMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x162b4a, roughness: 0.45, metalness: 0.55 }),
    );
    const borderGoldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe6c875,
        emissive: 0x4f3a0d,
        roughness: 0.28,
        metalness: 0.85,
      }),
    );
    const bPillarGeo = trackGeo(new THREE.BoxGeometry(0.24, 1.65, 0.45));
    [-1.22, 1.22].forEach((bx) => {
      const bp = new THREE.Mesh(bPillarGeo, borderPillarMat);
      bp.position.set(bx, 0.82, 0);
      bp.castShadow = true;
      borderGroup.add(bp);
    });
    const bRoof = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.85, 0.24, 0.72)), borderPillarMat);
    bRoof.position.set(0, 1.68, 0);
    bRoof.castShadow = true;
    borderGroup.add(bRoof);

    const bStripe = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.75, 0.06, 0.76)), borderGoldMat);
    bStripe.position.set(0, 1.62, 0);
    borderGroup.add(bStripe);
    scene.add(borderGroup);

    // Subtle glowing gold waypoint markers along the road shoulder
    const ringGeo = trackGeo(new THREE.RingGeometry(0.24, 0.36, 28));
    const beaconPinGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.1, 0.42, 12));
    const beaconPinMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe6c875,
        emissive: 0x5c430e,
        metalness: 0.82,
        roughness: 0.25,
      }),
    );

    const beacons = WAYPOINTS.map((wp, idx) => {
      const pos = wpVectors[idx];
      const tan = curve.getTangentAt(wp.t).normalize();
      const right = new THREE.Vector3().crossVectors(tan, _up).normalize();
      const markerPos = new THREE.Vector3(pos.x - right.x * 1.38, 0.04, pos.z - right.z * 1.38);

      const pin = new THREE.Mesh(beaconPinGeo, beaconPinMat);
      pin.position.set(markerPos.x, 0.22, markerPos.z);
      scene.add(pin);

      const ringMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xf4d98d,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78,
        }),
      );
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(markerPos.x, 0.06, markerPos.z);
      scene.add(ring);

      return { id: wp.id, t: wp.t, pos: markerPos, ring };
    });

    // =========================================================================
    // 5. INSTANCED AFRICAN ACACIA & MIOMBO SAVANNA TREES (GROUNDED)
    // =========================================================================
    const treePositions: Array<{ x: number; y: number; z: number; s: number; rot: number }> = [];
    for (let i = 0; i < 165; i++) {
      // Deterministic pseudo-random scatter across landscape
      const rx = ((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1;
      const rz = ((Math.sin(i * 269.5 + 183.3) * 43758.5453) % 1 + 1) % 1;
      const tx = -22 + rx * 33; // Keep west of Dar es Salaam ocean shoreline
      const tz = -18 + rz * 36;
      if (tx > 10.6) continue;
      if (distanceToRoad(tx, tz) < 2.35) continue;
      const ty = getTerrainHeight(tx, tz);
      if (ty < 0.02 || ty > 4.2) continue;
      const scale = 0.72 + (((Math.sin(i * 41.3) * 1000) % 1 + 1) % 1) * 0.65;
      treePositions.push({ x: tx, y: ty, z: tz, s: scale, rot: i * 1.7 });
      if (treePositions.length >= 105) break;
    }

    const trunkGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.095, 0.75, 6));
    const canopyGeo = trackGeo(new THREE.CylinderGeometry(0.55, 0.22, 0.26, 7)); // Flat-top Acacia crown
    const trunkMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x4b382a, roughness: 0.94, metalness: 0.02 }),
    );
    const canopyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0.04 }),
    );

    const trunksMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
    const canopiesMesh = new THREE.InstancedMesh(canopyGeo, canopyMat, treePositions.length);
    trunksMesh.castShadow = !isSoftwareGl;
    canopiesMesh.castShadow = !isSoftwareGl;

    const foliagePalette = [
      new THREE.Color(0x3a5f32),
      new THREE.Color(0x4c6f38),
      new THREE.Color(0x2f512c),
      new THREE.Color(0x5b7236),
    ];

    treePositions.forEach((tp, idx) => {
      dummy.position.set(tp.x, tp.y + 0.34 * tp.s - 0.08, tp.z);
      dummy.rotation.set(0, tp.rot, 0);
      dummy.scale.set(tp.s, tp.s, tp.s);
      dummy.updateMatrix();
      trunksMesh.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(tp.x, tp.y + 0.78 * tp.s - 0.08, tp.z);
      dummy.scale.set(tp.s * 1.05, tp.s * 0.9, tp.s * 1.05);
      dummy.updateMatrix();
      canopiesMesh.setMatrixAt(idx, dummy.matrix);
      canopiesMesh.setColorAt(idx, foliagePalette[idx % foliagePalette.length]);
    });
    trunksMesh.instanceMatrix.needsUpdate = true;
    canopiesMesh.instanceMatrix.needsUpdate = true;
    if (canopiesMesh.instanceColor) canopiesMesh.instanceColor.needsUpdate = true;
    trunksMesh.computeBoundingSphere();
    canopiesMesh.computeBoundingSphere();
    scene.add(trunksMesh, canopiesMesh);

    // =========================================================================
    // 6. HIGH-CRAFT SCULPTED MINI SUV (MINI COOPER COUNTRYMAN STYLE, 18+ PARTS)
    // =========================================================================
    const carGroup = new THREE.Group();
    const bodySuspension = new THREE.Group();
    carGroup.add(bodySuspension);

    const pearlWhiteMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xf4f7fc,
        metalness: 0.28,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    );
    const glossBlackMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b1018,
        metalness: 0.45,
        roughness: 0.14,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
      }),
    );
    const matteTrimMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x161c26, metalness: 0.18, roughness: 0.78 }),
    );
    const tintedGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x091628,
        metalness: 0.85,
        roughness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      }),
    );
    const goldAccentMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe6c875, metalness: 0.9, roughness: 0.18 }),
    );
    const chromeMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xdbe4f0, metalness: 0.92, roughness: 0.16 }),
    );
    const tireMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x11151c, metalness: 0.04, roughness: 0.9 }),
    );
    const alloyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x202938, metalness: 0.84, roughness: 0.24 }),
    );
    const headlightHaloMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xfff8e6 }));
    const taillightMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xff2f28 }));

    // Sculpted side-profile extruded chassis (car faces +Z, profile drawn in Z-Y then rotated)
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-0.96, 0.22); // Rear bumper bottom
    bodyShape.lineTo(0.96, 0.22); // Front bumper bottom
    bodyShape.quadraticCurveTo(1.04, 0.34, 0.96, 0.46); // Rounded MINI nose
    bodyShape.lineTo(0.86, 0.52); // Hood lip
    bodyShape.quadraticCurveTo(0.62, 0.57, 0.38, 0.57); // Clamshell hood curve
    bodyShape.lineTo(0.32, 0.57); // Base of windshield
    bodyShape.lineTo(-0.88, 0.57); // Beltline to rear
    bodyShape.quadraticCurveTo(-1.01, 0.48, -0.96, 0.22); // Sculpted rear bumper

    const bodyExtrude = trackGeo(
      new THREE.ExtrudeGeometry(bodyShape, {
        depth: 0.86,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.045,
        bevelSegments: 4,
      }),
    );
    bodyExtrude.center();
    // Rotate so length is along Z (+Z front) and width along X
    bodyExtrude.rotateY(-Math.PI / 2);
    const mainBody = new THREE.Mesh(bodyExtrude, pearlWhiteMat);
    mainBody.position.set(0, 0.39, 0.0);
    mainBody.castShadow = true;
    bodySuspension.add(mainBody);

    // Lower dark off-road rocker skirt & front/rear skid bumpers
    const lowerSkirt = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.98, 0.11, 2.02)),
      matteTrimMat,
    );
    lowerSkirt.position.set(0, 0.21, 0);
    lowerSkirt.castShadow = true;
    bodySuspension.add(lowerSkirt);

    // Sculpted Cabin Greenhouse (tapered glass canopy)
    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-0.78, 0.0);
    cabinShape.lineTo(0.42, 0.0);
    cabinShape.lineTo(0.18, 0.31); // Sloped A-pillar windshield
    cabinShape.lineTo(-0.62, 0.31); // Roofline
    cabinShape.lineTo(-0.78, 0.0); // Rear C-pillar hatchback

    const cabinGeo = trackGeo(
      new THREE.ExtrudeGeometry(cabinShape, {
        depth: 0.72,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
      }),
    );
    cabinGeo.center();
    cabinGeo.rotateY(-Math.PI / 2);
    const cabinGlass = new THREE.Mesh(cabinGeo, tintedGlassMat);
    cabinGlass.position.set(0, 0.69, -0.17);
    cabinGlass.castShadow = true;
    bodySuspension.add(cabinGlass);

    // Iconic Gloss Piano-Black Floating Roof + Spoiler Lip
    const roofCap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.8, 0.055, 0.94)),
      glossBlackMat,
    );
    roofCap.position.set(0, 0.875, -0.22);
    roofCap.castShadow = true;
    bodySuspension.add(roofCap);

    const rearSpoiler = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.04, 0.14)),
      glossBlackMat,
    );
    rearSpoiler.position.set(0, 0.88, -0.71);
    rearSpoiler.rotation.x = 0.12;
    bodySuspension.add(rearSpoiler);

    // Dual Roof Rails (Champagne gold & black)
    const railGeo = trackGeo(new THREE.BoxGeometry(0.035, 0.035, 0.78));
    [-0.33, 0.33].forEach((rx) => {
      const rail = new THREE.Mesh(railGeo, goldAccentMat);
      rail.position.set(rx, 0.92, -0.22);
      bodySuspension.add(rail);
    });

    // Black Side Wing Mirrors
    const mirrorGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.075, 0.09));
    [-0.53, 0.53].forEach((mx) => {
      const mirror = new THREE.Mesh(mirrorGeo, glossBlackMat);
      mirror.position.set(mx, 0.61, 0.24);
      bodySuspension.add(mirror);
    });

    // Front Signature MINI Grille + Gold Surround + Skid Plate
    const grilleBg = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.48, 0.16, 0.05)),
      glossBlackMat,
    );
    grilleBg.position.set(0, 0.36, 1.015);
    bodySuspension.add(grilleBg);

    const grilleTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.52, 0.025, 0.06)),
      goldAccentMat,
    );
    grilleTrim.position.set(0, 0.44, 1.02);
    bodySuspension.add(grilleTrim);

    const skidFront = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.54, 0.065, 0.06)),
      chromeMat,
    );
    skidFront.position.set(0, 0.21, 1.02);
    bodySuspension.add(skidFront);

    // Iconic Round MINI LED Halo Headlights + Subtle Warm Light Cones
    const hlHousingGeo = trackGeo(new THREE.CylinderGeometry(0.088, 0.094, 0.05, 18));
    const hlRingGeo = trackGeo(new THREE.TorusGeometry(0.068, 0.014, 10, 20));
    const hlBeamGeo = trackGeo(new THREE.ConeGeometry(0.38, 1.9, 14, 1, true));
    const hlBeamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffe9b5,
        transparent: true,
        opacity: 0.11,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );

    [-0.34, 0.34].forEach((hx) => {
      const housing = new THREE.Mesh(hlHousingGeo, glossBlackMat);
      housing.rotation.x = Math.PI / 2;
      housing.position.set(hx, 0.44, 0.99);
      bodySuspension.add(housing);

      const halo = new THREE.Mesh(hlRingGeo, headlightHaloMat);
      halo.position.set(hx, 0.44, 1.02);
      bodySuspension.add(halo);

      const beam = new THREE.Mesh(hlBeamGeo, hlBeamMat);
      beam.rotation.x = -Math.PI / 2;
      beam.position.set(hx, 0.32, 1.95);
      bodySuspension.add(beam);
    });

    // Rear Vertical LED Taillights + Dual Chrome Exhausts
    const tlGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.17, 0.05));
    [-0.38, 0.38].forEach((tx) => {
      const tl = new THREE.Mesh(tlGeo, taillightMat);
      tl.position.set(tx, 0.44, -1.01);
      bodySuspension.add(tl);
    });
    const rearBadgeBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.035, 0.04)),
      goldAccentMat,
    );
    rearBadgeBar.position.set(0, 0.44, -1.015);
    bodySuspension.add(rearBadgeBar);

    const exhaustGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 10));
    [-0.28, 0.28].forEach((ex) => {
      const tip = new THREE.Mesh(exhaustGeo, chromeMat);
      tip.rotation.x = Math.PI / 2;
      tip.position.set(ex, 0.18, -1.02);
      bodySuspension.add(tip);
    });

    // Sculpted Black Wheel-Arch Fender Flares
    const archFlareGeo = trackGeo(new THREE.TorusGeometry(0.24, 0.038, 8, 16, Math.PI));
    const wheelOffsets: Array<[number, number, number, boolean]> = [
      [-0.49, 0.21, 0.62, true],
      [0.49, 0.21, 0.62, true],
      [-0.49, 0.21, -0.58, false],
      [0.49, 0.21, -0.58, false],
    ];

    wheelOffsets.forEach(([wx, wy, wz]) => {
      const flare = new THREE.Mesh(archFlareGeo, matteTrimMat);
      flare.rotation.y = Math.PI / 2;
      flare.position.set(wx > 0 ? wx + 0.01 : wx - 0.01, wy + 0.02, wz);
      bodySuspension.add(flare);
    });

    // Soft dark contact shadow directly underneath car
    const shadowPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.38, 2.42)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x050912,
          transparent: true,
          opacity: 0.46,
          depthWrite: false,
        }),
      ),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.025;
    carGroup.add(shadowPlane);

    // 4 High-Detail Multi-Spoke Wheels (Front pair mounted on steering knuckles!)
    const tireGeo = trackGeo(new THREE.CylinderGeometry(0.21, 0.21, 0.15, 24));
    const rimOuterGeo = trackGeo(new THREE.CylinderGeometry(0.145, 0.145, 0.156, 18));
    const hubGeo = trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.168, 12));
    const spokeGeo = trackGeo(new THREE.BoxGeometry(0.164, 0.026, 0.24));

    const spinWheels: THREE.Group[] = [];
    const frontSteerPivots: THREE.Group[] = [];

    wheelOffsets.forEach(([wx, wy, wz, isFront]) => {
      const steerPivot = new THREE.Group();
      steerPivot.position.set(wx, wy, wz);

      const spinGroup = new THREE.Group();
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;

      const rim = new THREE.Mesh(rimOuterGeo, alloyMat);
      rim.rotation.z = Math.PI / 2;

      const hub = new THREE.Mesh(hubGeo, goldAccentMat);
      hub.rotation.z = Math.PI / 2;

      spinGroup.add(tire, rim, hub);

      // 3 crossed spokes (6-spoke visual pattern) so wheel rotation is super crisp
      for (let s = 0; s < 3; s++) {
        const spoke = new THREE.Mesh(spokeGeo, chromeMat);
        spoke.rotation.x = (s * Math.PI) / 3;
        spinGroup.add(spoke);
      }

      steerPivot.add(spinGroup);
      carGroup.add(steerPivot);

      spinWheels.push(spinGroup);
      if (isFront) frontSteerPivots.push(steerPivot);
    });

    scene.add(carGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // =========================================================================
    // 7. CAMERA, POINTER INTERACTION & SMOOTH ANIMATION LOOP
    // =========================================================================
    // Orbit offsets applied on top of either Follow or Overview camera
    let userYawOffset = 0.0;
    let userPitchOffset = 0.0;
    let targetYawOffset = 0.0;
    let targetPitchOffset = 0.0;

    let dragging = false;
    let touchAxisLocked: 'x' | 'y' | null = null;
    let prevX = 0;
    let prevY = 0;

    let drive = 0.03;
    let lastNotifiedStep = 0;
    let isVisible = true;
    let disposed = false;
    let frameId = 0;

    resetCameraFnRef.current = () => {
      targetYawOffset = 0.0;
      targetPitchOffset = 0.0;
    };

    const onMouseDown = (e: MouseEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!dragging) return;
      targetYawOffset -= (e.clientX - prevX) * 0.0075;
      targetPitchOffset = Math.max(
        -0.25,
        Math.min(0.45, targetPitchOffset + (e.clientY - prevY) * 0.005),
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMouseUp = () => {
      dragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        dragging = true;
        touchAxisLocked = null;
        prevX = e.touches[0].clientX;
        prevY = e.touches[0].clientY;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!dragging || e.touches.length !== 1) return;
      const cx = e.touches[0].clientX;
      const cy = e.touches[0].clientY;
      const dx = cx - prevX;
      const dy = cy - prevY;
      if (!touchAxisLocked && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        touchAxisLocked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
      if (touchAxisLocked === 'x') {
        targetYawOffset -= dx * 0.009;
      }
      prevX = cx;
      prevY = cy;
    };
    const onTouchEnd = () => {
      dragging = false;
      touchAxisLocked = null;
    };

    const onResize = () => {
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    viewport.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    viewport.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('touchmove', onTouchMove, { passive: true });
    viewport.addEventListener('touchend', onTouchEnd);
    window.addEventListener('resize', onResize);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(viewport);

    // Pre-allocated math helpers (zero GC allocations per frame)
    const _proj = new THREE.Vector3();
    const _pos = new THREE.Vector3();
    const _prevPos = new THREE.Vector3();
    const _tangent = new THREE.Vector3();
    const _tanAhead = new THREE.Vector3();
    const _tanBehind = new THREE.Vector3();
    const _crossCurv = new THREE.Vector3();
    const _lookTarget = new THREE.Vector3();
    const _lookMat = new THREE.Matrix4();
    const _targetQuat = new THREE.Quaternion();
    const _upVec = new THREE.Vector3(0, 1, 0);
    const _desiredCamPos = new THREE.Vector3();
    const _desiredLookAt = new THREE.Vector3();
    const _smoothedCamPos = new THREE.Vector3(10.5, 4.2, 4.5);
    const _smoothedLookAt = new THREE.Vector3(11.0, 0.5, -2.0);
    const _rightCam = new THREE.Vector3();

    const totalCurveLength = curve.getLength();
    let currentRoll = 0;
    let currentSteer = 0;
    let firstFrame = true;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleNext() {
      if (disposed) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisible) {
        frameId = window.setTimeout(tick, 180);
        return;
      }

      elapsed += dt;
      const playing = isPlayingRef.current;
      const prevDrive = drive;

      // Smooth variable cruise speed (slows slightly through Mokambo border customs)
      const borderSlowdown = 1 - 0.35 * Math.exp(-Math.pow((drive - 0.46) / 0.06, 2));

      if (targetDriveRef.current !== null) {
        const diff = targetDriveRef.current - drive;
        drive += diff * (1 - Math.exp(-5.0 * dt));
        if (Math.abs(diff) < 0.003) {
          drive = targetDriveRef.current;
          targetDriveRef.current = null;
        }
      } else if (playing) {
        drive = (drive + dt * 0.052 * borderSlowdown) % 1;
      }

      // Compute exact distance moved for physically accurate wheel spin
      let deltaDrive = drive - prevDrive;
      if (deltaDrive < -0.5) deltaDrive += 1;
      if (deltaDrive > 0.5) deltaDrive -= 1;
      const distTraveled = deltaDrive * totalCurveLength;
      const wheelAngularDelta = distTraveled / 0.21;

      const safeT = Math.min(0.996, Math.max(0.004, drive));
      curve.getPointAt(safeT, _pos);
      curve.getTangentAt(safeT, _tangent).normalize();

      // Calculate road curvature to steer front wheels & lean suspension into curves
      const tBefore = Math.max(0.001, safeT - 0.02);
      const tAfter = Math.min(0.999, safeT + 0.02);
      curve.getTangentAt(tBefore, _tanBehind).normalize();
      curve.getTangentAt(tAfter, _tanAhead).normalize();
      _crossCurv.crossVectors(_tanBehind, _tanAhead);
      const rawCurvature = THREE.MathUtils.clamp(_crossCurv.y * 5.2, -0.42, 0.42);

      const dynDamp = 1 - Math.exp(-9 * dt);
      currentSteer += (rawCurvature - currentSteer) * dynDamp;
      const targetRoll = -rawCurvature * 0.22;
      currentRoll += (targetRoll - currentRoll) * dynDamp;

      // Apply wheel spin + front steering angles
      for (let i = 0; i < spinWheels.length; i++) {
        spinWheels[i].rotation.x += wheelAngularDelta;
      }
      for (let i = 0; i < frontSteerPivots.length; i++) {
        frontSteerPivots[i].rotation.y = currentSteer;
      }

      // Position & smoothly orient the MINI SUV right on the asphalt surface
      _prevPos.copy(carGroup.position);
      carGroup.position.set(_pos.x, _pos.y + 0.0, _pos.z);

      _lookTarget.copy(_pos).add(_tangent);
      _lookMat.lookAt(_lookTarget, _pos, _upVec);
      _targetQuat.setFromRotationMatrix(_lookMat);
      if (firstFrame || Math.abs(deltaDrive) > 0.25) {
        carGroup.quaternion.copy(_targetQuat);
      } else {
        carGroup.quaternion.slerp(_targetQuat, 1 - Math.exp(-11 * dt));
      }

      // Realistic micro-suspension heave + cornering body roll
      const speedFactor = Math.min(1, Math.abs(distTraveled / Math.max(dt, 0.008)) / 2.2);
      bodySuspension.position.y = Math.sin(elapsed * 13) * 0.011 * speedFactor;
      bodySuspension.rotation.z = currentRoll;
      bodySuspension.rotation.x = Math.sin(elapsed * 6.5) * 0.008 * speedFactor;

      // Notify React only when active logistics step changes
      if (playing && targetDriveRef.current === null && now > manualLockUntilRef.current) {
        const computedStep = drive < 0.16 ? 0 : drive < 0.39 ? 1 : drive < 0.62 ? 2 : 3;
        if (computedStep !== lastNotifiedStep) {
          lastNotifiedStep = computedStep;
          onStepChangeRef.current(computedStep);
        }
      }

      // Smooth damped camera positioning (Follow 3/4 Hero Chase vs Full Corridor Overview)
      const camDamp = 1 - Math.exp(-5.5 * dt);
      userYawOffset += (targetYawOffset - userYawOffset) * (1 - Math.exp(-8 * dt));
      userPitchOffset += (targetPitchOffset - userPitchOffset) * (1 - Math.exp(-8 * dt));

      const w = viewport?.clientWidth || initW;
      const h = viewport?.clientHeight || initH;
      const isNarrow = w < 640;

      if (cameraModeRef.current === 'follow') {
        // Dynamic 3/4 scenic chase camera showcasing the sculpted MINI & landscape
        const baseHeading = Math.atan2(_tangent.x, _tangent.z);
        const orbitAngle = baseHeading + Math.PI + 0.46 + userYawOffset;
        const followDist = isNarrow ? 5.15 : 4.55;
        const followHeight = (isNarrow ? 2.15 : 1.85) + userPitchOffset * 2.8;

        _desiredCamPos.set(
          _pos.x + Math.sin(orbitAngle) * followDist,
          Math.max(0.95, _pos.y + followHeight),
          _pos.z + Math.cos(orbitAngle) * followDist,
        );
        // Look slightly ahead of the car down the scenic road
        _desiredLookAt.set(
          _pos.x + _tangent.x * 1.15,
          _pos.y + 0.56,
          _pos.z + _tangent.z * 1.15,
        );
      } else {
        // Wide Corridor Overview mode
        const overviewYaw = 0.06 + userYawOffset;
        const overviewPitch = Math.max(0.28, Math.min(1.05, 0.46 + userPitchOffset));
        const dist = isNarrow ? 27.5 : 22.0;

        _rightCam.set(
          Math.sin(overviewYaw) * Math.cos(overviewPitch) * dist,
          Math.sin(overviewPitch) * dist + 2.2,
          Math.cos(overviewYaw) * Math.cos(overviewPitch) * dist,
        );
        _desiredCamPos.copy(_rightCam);
        _desiredLookAt.set(-0.6, 0.35, 0.4);
      }

      if (firstFrame) {
        _smoothedCamPos.copy(_desiredCamPos);
        _smoothedLookAt.copy(_desiredLookAt);
        firstFrame = false;
      } else {
        _smoothedCamPos.lerp(_desiredCamPos, camDamp);
        _smoothedLookAt.lerp(_desiredLookAt, camDamp);
      }

      camera.position.copy(_smoothedCamPos);
      camera.lookAt(_smoothedLookAt);

      // Update beacon rings & clean, non-clipping city labels
      let closestIdx = 0;
      let closestDiff = Infinity;
      for (let i = 0; i < beacons.length; i++) {
        const diff = Math.abs(drive - beacons[i].t);
        if (diff < closestDiff) {
          closestDiff = diff;
          closestIdx = i;
        }
      }

      for (let i = 0; i < beacons.length; i++) {
        const b = beacons[i];
        const isActiveBeacon = i === closestIdx;
        const s = isActiveBeacon ? 1.18 + Math.sin(elapsed * 5) * 0.14 : 0.96;
        b.ring.scale.set(s, s, 1);

        const labelEl = labelRefs.current[b.id];
        if (labelEl) {
          _proj.set(b.pos.x, 0.72, b.pos.z).project(camera);
          const inFront = _proj.z >= -1 && _proj.z <= 1;
          const rawX = (_proj.x * 0.5 + 0.5) * w;
          const rawY = (-_proj.y * 0.5 + 0.5) * h;

          const inBounds = rawX > 24 && rawX < w - 24 && rawY > 44 && rawY < h - 56;
          // On narrow screens, prevent label clutter by showing only active waypoint in Follow mode,
          // or well-spaced key cities in Overview mode
          const allowedOnMobile =
            !isNarrow ||
            isActiveBeacon ||
            (cameraModeRef.current === 'overview' && (b.id === 'dar' || b.id === 'mokambo' || b.id === 'kolwezi'));

          if (!inFront || !inBounds || !allowedOnMobile) {
            labelEl.style.opacity = '0';
          } else {
            const clampedX = Math.max(54, Math.min(w - 54, rawX));
            const clampedY = Math.max(46, Math.min(h - 60, rawY));
            labelEl.style.opacity = '1';
            labelEl.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -120%)`;
            labelEl.dataset.active = isActiveBeacon ? 'true' : 'false';
          }
        }
      }

      renderer.render(scene, camera);
      scheduleNext();
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      visibilityObserver.disconnect();
      viewport.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      viewport.removeEventListener('touchstart', onTouchStart);
      viewport.removeEventListener('touchmove', onTouchMove);
      viewport.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="w-full h-[340px] sm:h-[440px] rounded-xl bg-[#071426] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
        <div className="font-mono text-xs text-[#e6d4a3] tracking-wider mb-2">
          CORRIDOR DAR ES SALAAM → DOUANES MOKAMBO &amp; KASENGA → LUBUMBASHI · LIKASI · KOLWEZI
        </div>
        <p className="text-sm text-[#b0bccb] max-w-md">
          Aperçu 3D indisponible sur ce navigateur. Sélectionnez une étape ci-dessous pour consulter le parcours complet de votre véhicule.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={viewportRef}
      className="relative w-full h-[350px] sm:h-[450px] rounded-xl overflow-hidden bg-[#182b47] border border-white/10 cursor-grab active:cursor-grabbing select-none"
      style={{ touchAction: 'pan-y' }}
      aria-label="Visualisation 3D du véhicule MINI dans le paysage du corridor Dar es Salaam vers Lubumbashi, Likasi et Kolwezi"
    >
      <div ref={canvasMountRef} className="w-full h-full" />

      {/* Projected city markers (clamped, non-overlapping, solid rgba surfaces) */}
      {WAYPOINTS.map((wp) => (
        <span
          key={wp.id}
          ref={(el) => {
            labelRefs.current[wp.id] = el;
          }}
          data-active="false"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute top-0 left-0 px-2.5 py-0.5 rounded font-mono text-[10px] tracking-wider whitespace-nowrap border transition-opacity duration-200 bg-[#050d1a]/90 text-[#eef4fc] border-[#e6d4a3]/40 data-[active=true]:bg-[#c9a34a] data-[active=true]:text-[#050d1a] data-[active=true]:border-white data-[active=true]:font-bold"
        >
          <span className="sm:hidden">{wp.shortLabel}</span>
          <span className="hidden sm:inline">{wp.label}</span>
        </span>
      ))}

      {/* Minimal single-line top status caption */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-[#050d1a]/88 border border-white/15 font-mono text-[10px] sm:text-[11px] text-[#f4e4b5] truncate max-w-[78%]">
          {CORRIDOR_STEPS[activeStep]?.shortLabel}
        </span>
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-[#050d1a]/82 border border-white/12 font-mono text-[10px] text-[#cbd5e1]">
          Glissez pour pivoter
        </span>
      </div>

      {/* Ultra-compact 1-row bottom control dock */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="inline-flex items-center p-0.5 rounded-lg bg-[#050d1a]/92 border border-white/15 pointer-events-auto">
          <button
            type="button"
            onClick={() => setCameraMode('follow')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
              cameraMode === 'follow'
                ? 'bg-[#c9a34a] text-[#050d1a]'
                : 'text-[#cbd5e1] hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Suivre</span>
          </button>
          <button
            type="button"
            onClick={() => setCameraMode('overview')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
              cameraMode === 'overview'
                ? 'bg-[#c9a34a] text-[#050d1a]'
                : 'text-[#cbd5e1] hover:text-white'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Carte</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0b2345] hover:bg-[#1557a6] border border-[#e6d4a3]/40 text-[11px] font-semibold text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Lire'}</span>
          </button>
          <button
            type="button"
            onClick={() => resetCameraFnRef.current?.()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#050d1a]/92 hover:bg-[#0b2345] border border-white/15 text-[11px] font-medium text-[#e6d4a3] transition-colors cursor-pointer"
            aria-label="Réinitialiser l'angle de vue 3D"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Recentrer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
