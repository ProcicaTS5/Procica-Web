"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type HeroPropVariant = "firefighter" | "safety" | "maintenance";
type HeroPropPosition = "upper-right" | "lower-left";

type HeroProp3DProps = {
  variant: HeroPropVariant;
  label: string;
};

function material(color: number, roughness = 0.42, metalness = 0.08) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function mesh<T extends THREE.BufferGeometry>(
  geometry: T,
  surface: THREE.Material,
  parent: THREE.Object3D,
  position: [number, number, number],
  rotation?: [number, number, number],
) {
  const object = new THREE.Mesh(geometry, surface);
  object.position.set(...position);
  if (rotation) object.rotation.set(...rotation);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function makeExtinguisher() {
  const group = new THREE.Group();
  const red = material(0xc91e2b, 0.24, 0.32);
  const dark = material(0x202733, 0.34, 0.28);
  const metal = material(0xb7c3d1, 0.24, 0.72);
  const glass = material(0xf3f6f8, 0.18, 0.12);

  mesh(new THREE.CylinderGeometry(0.34, 0.38, 1.22, 48), red, group, [0, -0.02, 0]);
  mesh(new THREE.TorusGeometry(0.355, 0.035, 10, 48), metal, group, [0, -0.58, 0], [Math.PI / 2, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.2, 32), metal, group, [0, 0.68, 0]);
  mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 24), dark, group, [0, 0.82, 0]);
  mesh(new THREE.BoxGeometry(0.42, 0.09, 0.13), dark, group, [0.12, 0.9, 0.02]);
  mesh(new THREE.BoxGeometry(0.11, 0.24, 0.12), metal, group, [-0.13, 0.84, 0.02]);
  mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.2, 20), dark, group, [0.27, 0.86, 0.02], [Math.PI / 2, 0, -0.38]);

  const hosePath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, 0.83, -0.05),
    new THREE.Vector3(-0.42, 0.82, -0.08),
    new THREE.Vector3(-0.54, 0.58, -0.03),
    new THREE.Vector3(-0.48, 0.2, 0.02),
    new THREE.Vector3(-0.39, 0.06, 0.04),
  ]);
  mesh(new THREE.TubeGeometry(hosePath, 40, 0.035, 10, false), dark, group, [0, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.065, 28), metal, group, [-0.18, 0.45, 0.33], [Math.PI / 2, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.083, 0.083, 0.025, 28), glass, group, [-0.18, 0.45, 0.37], [Math.PI / 2, 0, 0]);
  mesh(new THREE.BoxGeometry(0.014, 0.075, 0.02), dark, group, [-0.18, 0.48, 0.39], [0, 0, 0.35]);
  mesh(new THREE.BoxGeometry(0.52, 0.12, 0.018), material(0xf5f2e9, 0.48, 0.02), group, [0, -0.08, 0.375]);

  group.rotation.z = -0.13;
  group.scale.setScalar(0.92);
  return group;
}

function makeFireHydrant() {
  const group = new THREE.Group();
  const red = material(0xd6252f, 0.26, 0.3);
  const dark = material(0x394553, 0.28, 0.64);
  const metal = material(0xb9c7d4, 0.22, 0.78);
  mesh(new THREE.CylinderGeometry(0.23, 0.31, 0.74, 40), red, group, [0, -0.12, 0]);
  mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 40), dark, group, [0, -0.53, 0]);
  mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.17, 32), red, group, [0, 0.34, 0]);
  mesh(new THREE.SphereGeometry(0.2, 32, 20), red, group, [0, 0.48, 0]);
  mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.3, 28), metal, group, [0.29, -0.04, 0], [0, 0, Math.PI / 2]);
  mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.25, 28), metal, group, [0, 0.68, 0]);
  mesh(new THREE.TorusGeometry(0.18, 0.035, 10, 32), metal, group, [0, 0.87, 0]);
  const wheel = new THREE.Group();
  mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.35, 20), metal, wheel, [0, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.35, 20), metal, wheel, [0, 0, 0], [0, 0, Math.PI / 2]);
  mesh(new THREE.SphereGeometry(0.065, 20, 16), dark, wheel, [0, 0, 0]);
  wheel.position.set(0, 1.1, 0);
  group.add(wheel);
  group.scale.setScalar(0.66);
  return group;
}

function makeSafetySign() {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.83);
  shape.lineTo(0.76, -0.52);
  shape.lineTo(-0.76, -0.52);
  shape.closePath();

  const frame = mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.055, bevelThickness: 0.045 }),
    material(0x17233c, 0.3, 0.52),
    group,
    [0, 0, -0.08],
  );
  frame.geometry.computeVertexNormals();
  mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.025, bevelThickness: 0.02 }),
    material(0xf4b323, 0.3, 0.12),
    group,
    [0, 0, 0.03],
  );
  mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.48, 24), material(0x101827, 0.35, 0.08), group, [0, 0.02, 0.135]);
  mesh(new THREE.SphereGeometry(0.09, 24, 18), material(0x101827, 0.35, 0.08), group, [0, -0.31, 0.14]);
  mesh(new THREE.CylinderGeometry(0.045, 0.09, 0.52, 20), material(0x5b6574, 0.28, 0.62), group, [0, -0.78, -0.05]);
  mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.09, 32), material(0x343e4c, 0.28, 0.58), group, [0, -1.02, 0]);

  group.rotation.z = -0.08;
  group.scale.setScalar(0.9);
  return group;
}

function makeHardHat() {
  const group = new THREE.Group();
  const yellow = material(0xf4b323, 0.24, 0.12);
  const dark = material(0x17233c, 0.32, 0.4);
  mesh(new THREE.SphereGeometry(0.48, 40, 28, 0, Math.PI * 2, 0, Math.PI / 2), yellow, group, [0, 0.02, 0]);
  mesh(new THREE.BoxGeometry(1.02, 0.11, 0.72), yellow, group, [0, -0.08, 0]);
  mesh(new THREE.BoxGeometry(0.28, 0.035, 0.035), dark, group, [0, 0.22, 0.45]);
  mesh(new THREE.BoxGeometry(0.08, 0.035, 0.035), dark, group, [0, 0.28, 0.45]);
  group.rotation.z = -0.16;
  return group;
}

function makeGearShape() {
  const shape = new THREE.Shape();
  const teeth = 12;
  const pointsPerTooth = 4;
  const total = teeth * pointsPerTooth;
  for (let index = 0; index < total; index += 1) {
    const point = index % pointsPerTooth;
    const radius = point === 0 || point === 3 ? 0.51 : 0.66;
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.19, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function makeWrenchShape() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.12, -0.78);
  shape.lineTo(0.12, -0.78);
  shape.lineTo(0.13, 0.18);
  shape.lineTo(0.3, 0.36);
  shape.lineTo(0.34, 0.58);
  shape.lineTo(0.23, 0.72);
  shape.lineTo(0.11, 0.53);
  shape.lineTo(0.055, 0.46);
  shape.lineTo(-0.055, 0.46);
  shape.lineTo(-0.11, 0.53);
  shape.lineTo(-0.23, 0.72);
  shape.lineTo(-0.34, 0.58);
  shape.lineTo(-0.3, 0.36);
  shape.lineTo(-0.13, 0.18);
  shape.closePath();
  return shape;
}

function makeMaintenanceGear() {
  const group = new THREE.Group();
  const darkSteel = material(0x697789, 0.25, 0.74);
  const gear = mesh(
    new THREE.ExtrudeGeometry(makeGearShape(), { depth: 0.16, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.035, bevelThickness: 0.035 }),
    darkSteel,
    group,
    [0, 0, -0.12],
  );
  gear.rotation.z = 0.12;
  mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 28), material(0xe0a52c, 0.25, 0.32), group, [0, 0, 0.04], [Math.PI / 2, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 24), material(0x252d38, 0.28, 0.65), group, [0, 0, 0.095], [Math.PI / 2, 0, 0]);
  group.scale.setScalar(0.72);
  return group;
}

function makeMaintenanceWrench() {
  const group = new THREE.Group();
  const steel = material(0xc2ccd6, 0.22, 0.8);
  const wrench = mesh(
    new THREE.ExtrudeGeometry(makeWrenchShape(), { depth: 0.12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.025, bevelThickness: 0.025 }),
    steel,
    group,
    [0, 0, 0.12],
    [0, 0, -0.28],
  );
  wrench.scale.set(0.84, 1.02, 1);
  group.rotation.z = -0.16;
  group.scale.setScalar(0.72);
  return group;
}

function makePropModel(variant: HeroPropVariant, position: HeroPropPosition) {
  if (variant === "firefighter") {
    return position === "upper-right" ? makeExtinguisher() : makeFireHydrant();
  }
  if (variant === "safety") {
    return position === "upper-right" ? makeSafetySign() : makeHardHat();
  }
  return position === "upper-right" ? makeMaintenanceGear() : makeMaintenanceWrench();
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    const surfaces = Array.isArray(object.material) ? object.material : [object.material];
    surfaces.forEach((surface) => surface.dispose());
  });
}

function InteractiveHeroProp({ variant, label, position }: HeroProp3DProps & { position: HeroPropPosition }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      element.dataset.webgl = "unavailable";
      return;
    }

    const scene = new THREE.Scene();
    const frustumHeight = 2.5;
    const camera = new THREE.OrthographicCamera(-1.25, 1.25, 1.25, -1.25, 0.1, 20);
    camera.position.set(0, 0, 5.2);
    camera.lookAt(0, 0, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.className = "hero-prop-canvas";
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xdce9ff, 0x25324a, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    key.position.set(-2.8, 3.8, 4.5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffc160, 2.2);
    rim.position.set(2.7, 0.7, -2);
    scene.add(rim);
    const hoverLight = new THREE.PointLight(0x98b8ff, 8, 8);
    hoverLight.position.set(0.8, 0.5, 3.5);
    scene.add(hoverLight);

    const model = makePropModel(variant, position);
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const dimensions = bounds.getSize(new THREE.Vector3());
    const baseScale = 1.62 / Math.max(dimensions.x, dimensions.y);
    model.scale.multiplyScalar(baseScale);
    const normalizedScale = model.scale.clone();
    model.position.set(-center.x * baseScale, -center.y * baseScale, -center.z * baseScale);
    scene.add(model);

    const pointer = { x: 0, y: 0, hovered: false };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 2;
      pointer.y = ((event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5) * 2;
      pointer.hovered = true;
      element.dataset.hovered = "true";
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
      pointer.hovered = false;
      element.dataset.hovered = "false";
    };
    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const width = Math.max(element.clientWidth, 1);
      const height = Math.max(element.clientHeight, 1);
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.left = -(frustumHeight * aspect) / 2;
      camera.right = (frustumHeight * aspect) / 2;
      camera.top = frustumHeight / 2;
      camera.bottom = -frustumHeight / 2;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    let frame = 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = (time: number) => {
      frame = window.requestAnimationFrame(animate);
      const pointerX = pointer.hovered ? pointer.x : 0;
      const pointerY = pointer.hovered ? pointer.y : 0;
      hoverLight.position.set(pointerX * 1.8, pointerY * -1.6, 3.5);
      hoverLight.intensity += ((pointer.hovered ? 13 : 6) - hoverLight.intensity) * 0.08;

      model.rotation.x += ((pointerY * -0.35) - model.rotation.x) * 0.075;
      model.rotation.y += (((prefersReducedMotion ? 0 : time * 0.00012) + pointerX * 0.48) - model.rotation.y) * 0.065;
      const targetScale = pointer.hovered ? 1.08 : 1;
      model.scale.x += (normalizedScale.x * targetScale - model.scale.x) * 0.085;
      model.scale.y += (normalizedScale.y * targetScale - model.scale.y) * 0.085;
      model.scale.z += (normalizedScale.z * targetScale - model.scale.z) * 0.085;
      model.position.y = -center.y * baseScale + (prefersReducedMotion ? 0 : Math.sin(time * 0.0015) * 0.055) + pointerY * 0.05;
      renderer.render(scene, camera);
    };
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      disposeObject(model);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant, position]);

  const names = {
    firefighter: position === "upper-right" ? "extintor" : "hidrante de incendios",
    safety: position === "upper-right" ? "señal preventiva" : "casco de seguridad",
    maintenance: position === "upper-right" ? "engranaje" : "llave industrial",
  };

  return <div className={`hero-prop-item hero-prop-item--${position}`} ref={host} role="img" aria-label={`${names[variant]} 3D interactivo para ${label}`} />;
}

export function HeroProp3D({ variant, label }: HeroProp3DProps) {
  return (
    <div className="hero-prop" role="group" aria-label={`Elementos interactivos de ${label}`}>
      <InteractiveHeroProp key={`${variant}-upper`} variant={variant} label={label} position="upper-right" />
      <InteractiveHeroProp key={`${variant}-lower`} variant={variant} label={label} position="lower-left" />
    </div>
  );
}
