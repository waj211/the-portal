import * as THREE from "three";

export function createRippleMaterial(color: number, opacity: number = 0.1): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
}

export function createRippleGeometry(innerRadius: number = 0.5, outerRadius: number = 4, segments: number = 32): THREE.RingGeometry {
  return new THREE.RingGeometry(innerRadius, outerRadius, segments);
}

export function animateRipple(mesh: THREE.Mesh, time: number, index: number = 0) {
  mesh.rotation.z += 0.005 + index * 0.002;
  mesh.scale.setScalar(1 + Math.sin(time * 0.001 + index) * 0.1);
  
  const material = mesh.material as THREE.MeshBasicMaterial;
  material.opacity = (0.1 + index * 0.05) * (0.5 + Math.sin(time * 0.002 + index) * 0.3);
}

export const PORTAL_COLORS = {
  ELECTRIC_BLUE: 0x3b82f6,
  PORTAL_PURPLE: 0x8b5cf6,
  INDIGO: 0x6366f1,
  CYAN: 0x00ffff,
  NEON_MAGENTA: 0xff00ff
};
