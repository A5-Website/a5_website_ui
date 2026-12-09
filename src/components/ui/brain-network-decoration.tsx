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

// Representative adult gross envelope; individual anatomy varies, so this is a visual reference, not a medical model.
const CM_TO_SCENE = 0.36;
const ADULT_BRAIN_DIMENSIONS_CM = {
  anteriorPosterior: 16.7,
  leftRight: 14.0,
  superiorInferior: 9.3,
} as const;
const HALF_LENGTH = (ADULT_BRAIN_DIMENSIONS_CM.anteriorPosterior / 2) * CM_TO_SCENE;
const HALF_WIDTH = (ADULT_BRAIN_DIMENSIONS_CM.leftRight / 2) * CM_TO_SCENE;
const HALF_HEIGHT = (ADULT_BRAIN_DIMENSIONS_CM.superiorInferior / 2) * CM_TO_SCENE;

// Gray's Anatomy, 40th ed., p. 297, reports an approximate 10 × 6 × 5 cm cerebellum (LR × AP × SI).
// Center remains tucked inferior and posterior to the cerebrum, with anatomical overlap.
const CEREBELLUM_DIMENSIONS_CM = { leftRight: 10, anteriorPosterior: 6, superiorInferior: 5 } as const;
const CEREBELLUM_BOUNDS = {
  center: [0, -1.25, -2.02],
  radii: [
    (CEREBELLUM_DIMENSIONS_CM.leftRight / 2) * CM_TO_SCENE,
    (CEREBELLUM_DIMENSIONS_CM.superiorInferior / 2) * CM_TO_SCENE,
    (CEREBELLUM_DIMENSIONS_CM.anteriorPosterior / 2) * CM_TO_SCENE,
  ],
} as const;

// Approximate 7.5 cm superior-inferior length; transverse/AP thicknesses are visual estimates.
const BRAINSTEM_LENGTH_CM = 7.5;
const BRAINSTEM_BOUNDS = {
  center: [0, -2.08, -1.24],
  radii: [0.33, (BRAINSTEM_LENGTH_CM / 2) * CM_TO_SCENE, 0.48],
} as const;

const SAMPLE_BOUNDS = {
  minX: -HALF_WIDTH - 0.42,
  maxX: HALF_WIDTH + 0.42,
  minY: Math.min(
    -HALF_HEIGHT - 0.14,
    CEREBELLUM_BOUNDS.center[1] - CEREBELLUM_BOUNDS.radii[1],
    BRAINSTEM_BOUNDS.center[1] - BRAINSTEM_BOUNDS.radii[1]
  ),
  maxY: HALF_HEIGHT + 0.14,
  minZ: Math.min(
    -HALF_LENGTH,
    CEREBELLUM_BOUNDS.center[2] - CEREBELLUM_BOUNDS.radii[2],
    BRAINSTEM_BOUNDS.center[2] - BRAINSTEM_BOUNDS.radii[2]
  ),
  maxZ: Math.max(
    HALF_LENGTH,
    CEREBELLUM_BOUNDS.center[2] + CEREBELLUM_BOUNDS.radii[2],
    BRAINSTEM_BOUNDS.center[2] + BRAINSTEM_BOUNDS.radii[2]
  ),
} as const;

function inEllipsoid(
  point: [number, number, number],
  center: readonly [number, number, number],
  radii: readonly [number, number, number]
) {
  const [x, y, z] = point;
  const [cx, cy, cz] = center;
  const [rx, ry, rz] = radii;
  return ((x - cx) ** 2) / (rx ** 2) + ((y - cy) ** 2) / (ry ** 2) + ((z - cz) ** 2) / (rz ** 2) <= 1;
}

function isInsideRemasBrainBoundaries(point: [number, number, number]) {
  const [x, y, z] = point;

  // Smooth cerebrum shell with realistic AP taper and temporal/parietal bulges.
  const nz = z / HALF_LENGTH;
  const lateralEnvelope =
    HALF_WIDTH *
      (0.77 + 0.26 * (1 - nz * nz)) +
    0.22 * Math.exp(-((z - 1.35) ** 2) / 1.25) -
    0.16 * Math.exp(-((z + 2.35) ** 2) / 0.88) +
    0.2 * Math.exp(-((y + 0.72) ** 2) / 0.78) * Math.exp(-(z ** 2) / 4.8);

  const verticalEnvelope =
    HALF_HEIGHT * (0.83 + 0.19 * (1 - nz * nz)) + 0.14 * Math.exp(-((z - 0.62) ** 2) / 2.1);

  const inCerebrumShell =
    Math.pow(Math.abs(x) / Math.max(0.52, lateralEnvelope), 2.18) +
      Math.pow(Math.abs(y) / Math.max(0.5, verticalEnvelope), 2.06) +
      Math.pow(Math.abs(z) / HALF_LENGTH, 2.42) <=
    1;

  const inCerebellum = inEllipsoid(point, CEREBELLUM_BOUNDS.center, CEREBELLUM_BOUNDS.radii);
  const inBrainstem = inEllipsoid(point, BRAINSTEM_BOUNDS.center, BRAINSTEM_BOUNDS.radii);

  if (!inCerebrumShell && !inCerebellum && !inBrainstem) return false;

  // Keep a visible interhemispheric cleft on the superior surface; only the
  // deep, narrow callosal region is allowed to bridge the midline.
  const fissureHalfWidth = 0.13 + 0.035 * Math.max(0, y + 0.25);
  const inLongitudinalFissure = Math.abs(x) < fissureHalfWidth && y > -0.72 && z > -2.25;
  const inCallosalBridge = inEllipsoid(point, [0, -0.28, 0.05], [0.075, 0.16, 0.92]);

  // Inferior midline notch to avoid a spherical lower profile.
  const inInferiorNotch = Math.abs(x) < 1.3 && y < -1.38 && z > -0.15;

  return (!inLongitudinalFissure || inCallosalBridge) && !inInferiorNotch;
}

function randomPointInBrain() {
  for (let k = 0; k < 140; k++) {
    const point: [number, number, number] = [
      SAMPLE_BOUNDS.minX + Math.random() * (SAMPLE_BOUNDS.maxX - SAMPLE_BOUNDS.minX),
      SAMPLE_BOUNDS.minY + Math.random() * (SAMPLE_BOUNDS.maxY - SAMPLE_BOUNDS.minY),
      SAMPLE_BOUNDS.minZ + Math.random() * (SAMPLE_BOUNDS.maxZ - SAMPLE_BOUNDS.minZ),
    ];
    if (isInsideRemasBrainBoundaries(point)) {
      return point;
    }
  }

  return [Math.random() < 0.5 ? -2.2 : 2.2, 0, 0] as [number, number, number];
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
  const brainRotation = -Math.PI / 4;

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
    const nodeCount = typeof window !== "undefined" && window.innerWidth >= 1200 ? 1800 : 1200;

    for (let i = 0; i < nodeCount; i++) {
      list.push({
        position: randomPointInBrain(),
        connections: [],
        size: 0.08 + Math.random() * 0.08,
      });
    }

    const stem: Array<[number, number, number]> = [
      [0.0, -0.82, -0.96],
      [0.16, -1.34, -1.02],
      [-0.16, -1.38, -1.06],
      [0.0, -2.05, -1.2],
      [0.1, -2.72, -1.34],
      [-0.08, -3.34, -1.47],
    ];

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
          Math.min(list[i].position[1], other[1]) > -0.75 &&
          Math.max(list[i].position[2], other[2]) > -2.25;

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
