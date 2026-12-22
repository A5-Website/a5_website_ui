import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef, useState, useCallback, useEffect } from "react";
import * as THREE from "three";

interface BrainNode {
  position: [number, number, number];
  connections: number[];
  size: number;
}

interface ActiveFlow {
  startIndex: number;
  endIndex: number;
  startTime: number;
  generation: number;
}

// Visual reference, not a medical model. Anatomy is laid out in centimetres
// (x: left/right, y: up, z: front) and scaled into the scene.
// Cerebrum: 17.2 long x 13.6 wide x 11.6 high, including the temporal lobes (Talairach reference brain).
// Cerebellum: 10.1 wide x 5.3 high x 5.3 deep (adult morphometry means).
const CM_TO_SCENE = 0.36;

type Vec3 = [number, number, number];
type Ellipsoid = { center: Vec3; radii: Vec3 };

// One hemisphere; the other is its mirror image across x = 0.
const FRONTAL_LOBE: Ellipsoid = { center: [1.5, 0.6, 3.4], radii: [4.2, 4.3, 5.2] };
const PARIETAL_LOBE: Ellipsoid = { center: [1.6, 0.9, -1.4], radii: [5.1, 4.8, 5.6] };
const OCCIPITAL_LOBE: Ellipsoid = { center: [1.5, -0.2, -4.6], radii: [3.7, 3.4, 4.0] };
const TEMPORAL_LOBE: Ellipsoid = { center: [4.3, -3.5, 0.2], radii: [2.3, 2.1, 4.9] };
const TEMPORAL_TILT = 0.2; // the temporal pole sits lower than the back of the lobe
const CEREBELLAR_HEMISPHERE: Ellipsoid = { center: [2.3, -5.0, -5.0], radii: [2.75, 2.65, 2.65] };

// Brainstem centreline from midbrain through the pons to the medulla: [y, z, radius].
const BRAINSTEM_PROFILE: Vec3[] = [
  [-2.6, -1.0, 1.0],
  [-3.8, -1.0, 1.25],
  [-5.0, -0.9, 1.6],
  [-6.2, -1.4, 1.2],
  [-7.6, -2.0, 0.9],
  [-9.6, -2.6, 0.65],
];

const SAMPLE_MIN: Vec3 = [-7.1, -9.6, -8.9];
const SAMPLE_MAX: Vec3 = [7.1, 6, 8.9];

// Approximate signed distance in centimetres; negative inside.
function ellipsoidDistance(x: number, y: number, z: number, { center, radii }: Ellipsoid) {
  const dx = (x - center[0]) / radii[0];
  const dy = (y - center[1]) / radii[1];
  const dz = (z - center[2]) / radii[2];
  const k0 = Math.hypot(dx, dy, dz);
  const k1 = Math.hypot(dx / radii[0], dy / radii[1], dz / radii[2]);
  return k1 < 1e-6 ? -Math.min(...radii) : (k0 * (k0 - 1)) / k1;
}

function smoothUnion(a: number, b: number, blend: number) {
  const h = Math.max(blend - Math.abs(a - b), 0) / blend;
  return Math.min(a, b) - h * h * blend * 0.25;
}

function upperCerebrumDistance(x: number, y: number, z: number) {
  const lobes = smoothUnion(
    smoothUnion(ellipsoidDistance(x, y, z, FRONTAL_LOBE), ellipsoidDistance(x, y, z, PARIETAL_LOBE), 1.2),
    ellipsoidDistance(x, y, z, OCCIPITAL_LOBE),
    1.2
  );
  // Flatten the underside, where the frontal lobe rests above the eyes.
  return Math.max(lobes, -2.7 - y);
}

function temporalDistance(x: number, y: number, z: number) {
  return ellipsoidDistance(x, y + TEMPORAL_TILT * z, z, TEMPORAL_LOBE);
}

function brainstemDistance(x: number, y: number, z: number) {
  const last = BRAINSTEM_PROFILE.length - 1;
  if (y > BRAINSTEM_PROFILE[0][0] || y < BRAINSTEM_PROFILE[last][0]) return Infinity;
  const i = Math.min(last - 1, BRAINSTEM_PROFILE.findIndex((_, j) => j < last && y >= BRAINSTEM_PROFILE[j + 1][0]));
  const [y0, z0, r0] = BRAINSTEM_PROFILE[i];
  const [y1, z1, r1] = BRAINSTEM_PROFILE[i + 1];
  const t = (y - y0) / (y1 - y0);
  return Math.hypot(x, z - (z0 + (z1 - z0) * t)) - (r0 + (r1 - r0) * t);
}

// Winding ridges that stand in for gyri; values near zero lie on a ridge, the gaps between them are sulci.
function corticalFold(x: number, y: number, z: number) {
  const u = 2 * (x + 0.5 * Math.sin(0.7 * z));
  const v = 2 * (y + 0.5 * Math.sin(0.8 * z + 1));
  const w = 2 * (z + 0.5 * Math.sin(0.7 * y + 2));
  return Math.sin(u) * Math.cos(v) + Math.sin(v) * Math.cos(w) + Math.sin(w) * Math.cos(u);
}

// Relative node spacing at a point (cm) on the visible brain surface, or 0 off the surface and in its grooves.
// The cerebellum and brainstem are spaced wider so the cerebrum keeps most of the nodes.
function surfaceSpacing(px: number, y: number, z: number) {
  const x = Math.abs(px);
  const shell = 0.16;

  const upper = upperCerebrumDistance(x, y, z);
  const temporal = temporalDistance(x, y, z);
  const cerebellum = ellipsoidDistance(x, y, z, CEREBELLAR_HEMISPHERE);
  const brainstem = brainstemDistance(x, y, z);
  const cerebrum = Math.min(upper, temporal);

  if (Math.abs(cerebrum) < shell) {
    if (x < 0.45) return 0; // longitudinal fissure
    if (Math.max(upper, temporal) < 0.8) return 0; // Sylvian fissure
    if (cerebellum < 0.3 || brainstem < 0.3) return 0;
    if (y < -2.4 && x < 3 && z < 4) return 0; // hidden underside
    return Math.abs(corticalFold(x, y, z)) < 0.36 ? 1 : 0;
  }

  if (Math.abs(cerebellum) < shell) {
    if (cerebrum < 0.4 || brainstem < 0) return 0;
    if (x < 0.25) return 0; // groove between the cerebellar hemispheres
    return Math.sin((y + 0.12 * z) * 8.5) > -0.1 ? 1.5 : 0; // fine horizontal folia
  }

  return Math.abs(brainstem) < shell && cerebrum > 0 && cerebellum > 0 ? 1.6 : 0;
}

// Spread nodes evenly over the surface, relaxing the spacing only as space runs out.
function sampleBrainPositions(count: number): Vec3[] {
  const points: Vec3[] = [];
  let spacing = 0.42;
  let misses = 0;

  while (points.length < count) {
    const [x, y, z] = SAMPLE_MIN.map((min, axis) => min + Math.random() * (SAMPLE_MAX[axis] - min));
    const relativeSpacing = surfaceSpacing(x, y, z);
    if (relativeSpacing === 0) continue;

    const minimum = (spacing * relativeSpacing) ** 2;
    if (points.some((p) => (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2 < minimum)) {
      if (++misses > 60) {
        spacing *= 0.95;
        misses = 0;
      }
      continue;
    }
    misses = 0;
    points.push([x, y, z]);
  }

  return points.map(([x, y, z]) => [x * CM_TO_SCENE, y * CM_TO_SCENE, z * CM_TO_SCENE]);
}

function FlowingGlow({
  start,
  end,
  startTime,
}: {
  start: [number, number, number];
  end: [number, number, number];
  startTime: number;
}) {
  const lineRef = useRef<THREE.Line>(null);

  useFrame((state) => {
    if (!lineRef.current) return;

    const elapsedTime = state.clock.elapsedTime - startTime;
    const duration = 2.4;
    if (elapsedTime < 0) {
      lineRef.current.visible = false;
      return;
    }

    const t = Math.min(elapsedTime / duration, 1);

    if (t >= 1) {
      lineRef.current.visible = false;
      return;
    }

    lineRef.current.visible = true;

    const segmentLength = 0.18;
    const startT = Math.max(0, t - segmentLength);
    const endT = Math.min(1, t + segmentLength);
    const numPoints = 10;

    const positions = new Float32Array(numPoints * 3);
    const colors = new Float32Array(numPoints * 3);

    for (let i = 0; i < numPoints; i++) {
      const segmentT = startT + (endT - startT) * (i / (numPoints - 1));
      const distanceFromCenter = Math.abs(segmentT - t) / segmentLength;
      const alpha = Math.exp(-distanceFromCenter * distanceFromCenter * 8);

      positions[i * 3] = start[0] + (end[0] - start[0]) * segmentT;
      positions[i * 3 + 1] = start[1] + (end[1] - start[1]) * segmentT;
      positions[i * 3 + 2] = start[2] + (end[2] - start[2]) * segmentT;

      colors[i * 3] = alpha;
      colors[i * 3 + 1] = alpha;
      colors[i * 3 + 2] = alpha;
    }

    lineRef.current.geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    lineRef.current.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    lineRef.current.geometry.attributes.position.needsUpdate = true;
    lineRef.current.geometry.attributes.color.needsUpdate = true;

    const opacity = Math.sin(t * Math.PI) * 0.45;
    if (lineRef.current.material instanceof THREE.LineBasicMaterial) {
      lineRef.current.material.opacity = opacity;
    }
  });

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const numPoints = 10;
    const positions = new Float32Array(numPoints * 3);
    const colors = new Float32Array(numPoints * 3);

    for (let i = 0; i < numPoints; i++) {
      positions[i * 3] = start[0];
      positions[i * 3 + 1] = start[1];
      positions[i * 3 + 2] = start[2];
      colors[i * 3] = 1;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 1;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geom;
  }, [start]);

  const material = useMemo(() => {
    return new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  return <primitive object={new THREE.Line(geometry, material)} ref={lineRef} />;
}

function BrainNetwork3D() {
  const [activeFlows, setActiveFlows] = useState<ActiveFlow[]>([]);
  const nodePositionsRef = useRef<Map<number, [number, number, number]>>(new Map());
  const currentTimeRef = useRef(0);
  const brainRotation = -Math.PI / 2; // side view, front of the brain facing left

  const nodeTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;

    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.34)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

  const nodes: BrainNode[] = useMemo(() => {
    const list: BrainNode[] = [];
    const nodeCount = typeof window !== "undefined" && window.innerWidth >= 1200 ? 2400 : 1600;

    sampleBrainPositions(nodeCount).forEach((position) => {
      list.push({
        position,
        connections: [],
        size: 0.08 + Math.random() * 0.08,
      });
    });

    // Larger nodes down the core of the brainstem.
    const stem = BRAINSTEM_PROFILE.map(([y, z]): Vec3 => [0, y * CM_TO_SCENE, z * CM_TO_SCENE]);

    stem.forEach((p) => {
      list.push({
        position: p,
        connections: [],
        size: 0.17,
      });
    });

    for (let i = 0; i < list.length; i++) {
      const distances = list
        .map((node, j) => {
          if (i === j) return null;
          const dx = node.position[0] - list[i].position[0];
          const dy = node.position[1] - list[i].position[1];
          const dz = node.position[2] - list[i].position[2];
          return { index: j, distance: Math.sqrt(dx * dx + dy * dy + dz * dz) };
        })
        .filter((v): v is { index: number; distance: number } => v !== null)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3);

      distances.forEach(({ index, distance }) => {
        const other = list[index].position;
        const crossesSuperiorFissure =
          list[i].position[0] * other[0] < 0 &&
          Math.min(list[i].position[1], other[1]) > -2.7 * CM_TO_SCENE;

        if (distance < 1.2 && !crossesSuperiorFissure) {
          list[i].connections.push(index);
        }
      });
    }

    return list;
  }, []);

  const centeredPosition = useMemo(() => {
    const rotation = new THREE.Matrix4().makeRotationY(brainRotation);
    const bounds = new THREE.Box3();

    nodes.forEach((node) => {
      bounds.expandByPoint(new THREE.Vector3(...node.position).applyMatrix4(rotation));
    });

    const center = bounds.getCenter(new THREE.Vector3());
    return [-center.x, -center.y, -center.z] as [number, number, number];
  }, [brainRotation, nodes]);

  const edges = useMemo(() => {
    const edgeSet = new Set<string>();
    const list: Array<[number, number]> = [];

    for (let i = 0; i < nodes.length; i++) {
      for (const conn of nodes[i].connections) {
        const a = Math.min(i, conn);
        const b = Math.max(i, conn);
        const key = `${a}-${b}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          list.push([a, b]);
        }
      }
    }

    return list;
  }, [nodes]);

  useFrame((state) => {
    currentTimeRef.current = state.clock.elapsedTime;
  });

  const collectFlowsForNode = useCallback(
    (nodeIndex: number, clickTime = currentTimeRef.current) => {
      const newFlows: ActiveFlow[] = [];
      const visited = new Set<number>();
      const queue: Array<{ index: number; generation: number }> = [{ index: nodeIndex, generation: 0 }];
      const maxGenerations = 3;
      const flowProbability = 0.62;

      while (queue.length > 0) {
        const current = queue.shift()!;

        if (visited.has(current.index) || current.generation > maxGenerations) continue;
        visited.add(current.index);

        const node = nodes[current.index];

        for (const connectedIndex of node.connections) {
          if (!visited.has(connectedIndex) && Math.random() < flowProbability) {
            newFlows.push({
              startIndex: current.index,
              endIndex: connectedIndex,
              startTime: clickTime + current.generation * 0.22,
              generation: current.generation + 1,
            });

            if (current.generation < maxGenerations) {
              queue.push({ index: connectedIndex, generation: current.generation + 1 });
            }
          }
        }
      }

      return newFlows;
    },
    [nodes]
  );

  const handleNodeClick = useCallback(
    (nodeIndex: number) => {
      const newFlows = collectFlowsForNode(nodeIndex);
      setActiveFlows((prev) => [...prev, ...newFlows]);

      setTimeout(() => {
        setActiveFlows((prev) => prev.filter((flow) => !newFlows.includes(flow)));
      }, 3200);
    },
    [collectFlowsForNode]
  );

  useEffect(() => {
    const triggerBurst = () => {
      const clickCount = Math.ceil(nodes.length * 0.2);
      const availableIndices = Array.from({ length: nodes.length }, (_, index) => index);
      const clickedIndices: number[] = [];

      for (let i = 0; i < clickCount; i++) {
        const randomIndex = i + Math.floor(Math.random() * (availableIndices.length - i));
        [availableIndices[i], availableIndices[randomIndex]] = [availableIndices[randomIndex], availableIndices[i]];
        clickedIndices.push(availableIndices[i]);
      }

      const burstDuration = 2.5;
      const newFlows = clickedIndices.flatMap((index, i) =>
        collectFlowsForNode(index, currentTimeRef.current + (i / clickCount) * burstDuration)
      );

      setActiveFlows((prev) => [...prev, ...newFlows]);
      setTimeout(() => {
        setActiveFlows((prev) => prev.filter((flow) => !newFlows.includes(flow)));
      }, (burstDuration + 3.2) * 1000);
    };

    triggerBurst();
    const interval = setInterval(triggerBurst, 7000);

    return () => clearInterval(interval);
  }, [collectFlowsForNode, nodes.length]);

  return (
    <group position={centeredPosition} rotation={[0, brainRotation, 0]}>
      {nodes.map((node, i) => {
        const pos = nodePositionsRef.current.get(i) || node.position;
        return (
          <sprite
            key={`node-${i}`}
            position={pos}
            scale={[node.size, node.size, 1]}
            onClick={(e) => {
              e.stopPropagation();
              handleNodeClick(i);
            }}
          >
            <spriteMaterial map={nodeTexture} transparent opacity={0.2} depthWrite={false} />
          </sprite>
        );
      })}

      {edges.map(([a, b]) => {
        const start = nodePositionsRef.current.get(a) || nodes[a].position;
        const end = nodePositionsRef.current.get(b) || nodes[b].position;
        const startVector = new THREE.Vector3(...start);
        const endVector = new THREE.Vector3(...end);
        const direction = endVector.clone().sub(startVector);
        const perpendicular = direction.clone().cross(new THREE.Vector3(0, 1, 0));

        if (perpendicular.lengthSq() < 0.0001) {
          perpendicular.cross(new THREE.Vector3(1, 0, 0));
        }

        perpendicular.normalize();
        const curveSeed = ((a * 17 + b * 31) % 11) / 10 - 0.5;
        const bend = 0.22 + Math.abs(curveSeed) * 0.22;
        const control = startVector.clone().add(endVector).multiplyScalar(0.5)
          .addScaledVector(perpendicular, bend * (curveSeed < 0 ? -1 : 1));
        const curve = new THREE.QuadraticBezierCurve3(startVector, control, endVector);
        const curvePoints = curve.getPoints(8);
        const positions = new Float32Array(curvePoints.flatMap((point) => [point.x, point.y, point.z]));

        return (
          <line key={`edge-${a}-${b}`}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[positions, 3]}
              />
            </bufferGeometry>
              <lineBasicMaterial color="#ffffff" transparent opacity={0.085} />
          </line>
        );
      })}

      {activeFlows.map((flow, i) => {
        const start = nodePositionsRef.current.get(flow.startIndex) || nodes[flow.startIndex].position;
        const end = nodePositionsRef.current.get(flow.endIndex) || nodes[flow.endIndex].position;
        return (
          <FlowingGlow
            key={`flow-${flow.startIndex}-${flow.endIndex}-${flow.startTime}-${i}`}
            start={start}
            end={end}
            startTime={flow.startTime}
          />
        );
      })}
    </group>
  );
}

export function BrainNetworkDecoration() {
  return (
    <div className="relative w-full h-[460px] md:h-[560px] overflow-hidden">
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 2.25, 9.6], fov: 48 }} style={{ background: "transparent" }}>
          <ambientLight intensity={0.22} />
          <pointLight position={[4, 5, 6]} intensity={0.26} />
          <pointLight position={[-5, -4, 3]} intensity={0.12} />
          <BrainNetwork3D />
          <OrbitControls target={[0, 0, 0]} enableDamping dampingFactor={0.05} minDistance={4.8} maxDistance={12.5} />
        </Canvas>
      </div>
    </div>
  );
}
