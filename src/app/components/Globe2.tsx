"use client";

import { type FC, useEffect, useRef } from "react";
import * as THREE from "three";
import WorldMap from "./Map";
import { OrbitControls } from "./OrbitControls";

const EARTH_RADIUS = 1000;
const EARTH_POSITION_Y = -500;
const DOT_COUNT = 100_000;
const DOT_RADIUS = 3;
const POINT_COLOR = 0xeea562;
const GLOBE_COLOR = 0x1f1a3d;

export interface MarkerConfig {
  id: string;
  phi: number;
  theta: number;
  color?: string;
  label?: string;
}

export interface MarkerScreenPosition {
  id: string;
  x: number;
  y: number;
  visible: boolean;
  label?: string;
}

interface Globe2Props {
  markers?: MarkerConfig[];
  autoRotate?: boolean;
  onMarkersUpdate?: (positions: MarkerScreenPosition[]) => void;
  visibilityThreshold?: number;
}

export function latLngToAngles(
  lat: number,
  lng: number,
): { phi: number; theta: number } {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return { phi, theta };
}

function anglesToVector3(
  phi: number,
  theta: number,
  radius: number,
): THREE.Vector3 {
  const vector = new THREE.Vector3();
  vector.setFromSphericalCoords(radius, phi, theta);
  return vector;
}

const addGlobe = (scene: THREE.Scene) => {
  const globeGeometry = new THREE.SphereGeometry(EARTH_RADIUS - 20, 250, 250);
  const globeMaterial = new THREE.MeshPhongMaterial({
    color: GLOBE_COLOR,
    opacity: 0.9,
    transparent: true,
    depthTest: true,
    depthWrite: true,
  });

  const globe = new THREE.Mesh(globeGeometry, globeMaterial);
  globe.renderOrder = 1.0;
  globe.position.y = EARTH_POSITION_Y;
  scene.add(globe);
};

const setupRenderer = (wrapper: HTMLDivElement) => {
  const scene = new THREE.Scene();
  const parentWidth = wrapper.clientWidth || window.innerWidth;
  const parentHeight = wrapper.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(
    75,
    parentWidth / parentHeight,
    0.1,
    5000,
  );
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });

  renderer.setSize(parentWidth, parentHeight);
  renderer.setPixelRatio(2);
  wrapper.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI / 4;
  controls.maxPolarAngle = Math.PI / 4;

  camera.position.set(0, 800, 1300);

  return { scene, camera, renderer, controls };
};

function calculateMarkerScreenPositions(
  markers: Array<{ id: string; position: THREE.Vector3; label?: string }>,
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer,
  group: THREE.Group,
  visibilityThreshold: number,
): MarkerScreenPosition[] {
  const rect = renderer.domElement.getBoundingClientRect();

  return markers.map(({ id, position, label }) => {
    const worldPos = position.clone();
    group.localToWorld(worldPos);

    const directionToCamera = camera.position.clone().sub(worldPos).normalize();
    const markerNormal = position.clone().normalize();
    group.localToWorld(markerNormal);
    markerNormal.sub(group.position).normalize();
    const dotProduct = markerNormal.dot(directionToCamera);

    const visible = dotProduct > visibilityThreshold - 0.05;

    const screenPos = worldPos.clone();
    screenPos.project(camera);

    const x = (screenPos.x * 0.5 + 0.5) * rect.width + rect.left;
    const y = (screenPos.y * -0.5 + 0.5) * rect.height + rect.top;

    return { id, x, y, visible, label };
  });
}

const _handleLoad = async (
  wrapper: HTMLDivElement,
  autoRotate: boolean,
  markers: MarkerConfig[],
  visibilityThreshold: number,
  onMarkersUpdate: ((positions: MarkerScreenPosition[]) => void) | undefined,
  onAnimationCreated: (
    animate: (time: number) => void,
    pause: () => void,
    resume: () => void,
  ) => void,
) => {
  const map = new WorldMap("./map.png");
  await map.load();

  const { scene, camera, renderer, controls } = setupRenderer(wrapper);

  const group = new THREE.Group();
  group.position.y = EARTH_POSITION_Y;

  const positions: THREE.Vector3[] = [];
  const vector = new THREE.Vector3(0, 0, 0);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();

  for (let i = DOT_COUNT; i >= 0; i--) {
    const phi = Math.acos(-1 + (2 * i) / DOT_COUNT);
    const theta = Math.sqrt(DOT_COUNT * Math.PI) * phi;
    const x = (theta % (Math.PI * 2)) / (Math.PI * 2);
    const y = phi / Math.PI;
    const val = map.getColor(x, y);

    if (val > 0) {
      vector.setFromSphericalCoords(EARTH_RADIUS, phi, theta);
      positions.push(vector.clone());
    }
  }

  const dotGeometry = new THREE.CircleGeometry(1, 4);
  const dotMaterial = new THREE.MeshBasicMaterial({
    color: POINT_COLOR,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8,
  });

  const instancedMesh = new THREE.InstancedMesh(
    dotGeometry,
    dotMaterial,
    positions.length,
  );

  positions.forEach((pos, i) => {
    quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      pos.clone().normalize(),
    );
    matrix.compose(
      pos,
      quaternion,
      new THREE.Vector3(DOT_RADIUS, DOT_RADIUS, DOT_RADIUS),
    );
    instancedMesh.setMatrixAt(i, matrix);
  });

  instancedMesh.instanceMatrix.needsUpdate = true;
  instancedMesh.renderOrder = 0.5;
  group.add(instancedMesh);

  const markerMeshes: Array<{
    id: string;
    position: THREE.Vector3;
    label?: string;
  }> = [];

  markers.forEach((marker) => {
    const markerPos = anglesToVector3(marker.phi, marker.theta, EARTH_RADIUS);
    const markerGeometry = new THREE.CircleGeometry(2, 8);
    const markerMaterial = new THREE.MeshBasicMaterial({
      color: marker.color
        ? parseInt(marker.color.replace("#", "0x"))
        : 0xff0000,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    });

    const markerMesh = new THREE.Mesh(markerGeometry, markerMaterial);
    markerMesh.position.copy(markerPos);
    markerMesh.lookAt(new THREE.Vector3(0, 0, 0));
    markerMesh.scale.set(6, 6, 6);
    markerMesh.renderOrder = 1.5;

    group.add(markerMesh);
    markerMeshes.push({
      id: marker.id,
      position: markerPos,
      label: marker.label,
    });
  });

  scene.add(new THREE.AmbientLight(0xffffff, 1));

  scene.add(group);
  addGlobe(scene);

  controls.update();
  group.rotation.y = -Math.PI / 2;
  let previous = 0;
  let animationId: number | null = null;
  let isPaused = false;
  let frameCount = 0;

  const animate = (time: number) => {
    if (isPaused) return;

    animationId = requestAnimationFrame(animate);

    const delta = time - previous;
    previous = time;

    if (autoRotate) {
      group.rotation.y += 0.0001 * delta;
    }

    controls.update();
    renderer.setClearColor(0x000000, 0);
    renderer.render(scene, camera);

    frameCount++;
    if (onMarkersUpdate && markerMeshes.length > 0 && frameCount % 2 === 0) {
      const markerPositions = calculateMarkerScreenPositions(
        markerMeshes,
        camera,
        renderer,
        group,
        visibilityThreshold,
      );
      onMarkersUpdate(markerPositions);
    }
  };

  const pause = () => {
    isPaused = true;
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  };

  const resume = () => {
    if (!isPaused) return;
    isPaused = false;
    previous = performance.now();
    animate(previous);
  };

  onAnimationCreated(animate, pause, resume);
  animate(0);
};

const Globe2: FC<Globe2Props> = ({
  autoRotate = true,
  markers = [],
  onMarkersUpdate,
  visibilityThreshold = 0,
}) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<{
    animate: (time: number) => void;
    pause: () => void;
    resume: () => void;
  } | null>(null);

  const onMarkersUpdateRef = useRef(onMarkersUpdate);
  useEffect(() => {
    onMarkersUpdateRef.current = onMarkersUpdate;
  }, [onMarkersUpdate]);

  useEffect(() => {
    if (wrapper.current) {
      _handleLoad(
        wrapper.current,
        autoRotate,
        markers,
        visibilityThreshold,
        onMarkersUpdateRef.current,
        (animate, pause, resume) => {
          animationRef.current = { animate, pause, resume };
        },
      );
    }
  }, [autoRotate, markers, visibilityThreshold]);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animationRef.current?.resume();
        } else {
          animationRef.current?.pause();
        }
      },
      { threshold: 0.1, rootMargin: "50px" },
    );

    observer.observe(containerRef.current);

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[66vw] overflow-hidden flex justify-center max-w-screen"
    >
      <div ref={wrapper} id="globe-canvas-container" />
    </div>
  );
};

export default Globe2;
