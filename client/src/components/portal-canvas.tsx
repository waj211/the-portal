import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function PortalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    
    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Create ripple geometry
    const geometry = new THREE.RingGeometry(0.5, 4, 32);
    const ripples: THREE.Mesh[] = [];

    // Create multiple ripples with different materials
    for (let i = 0; i < 3; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0x3b82f6 : i === 1 ? 0x8b5cf6 : 0x6366f1,
        transparent: true,
        opacity: 0.1 + i * 0.05,
        side: THREE.DoubleSide
      });
      
      const ripple = new THREE.Mesh(geometry, material);
      ripple.position.z = -5 + i * 0.5;
      ripple.rotation.x = Math.PI * 0.1;
      scene.add(ripple);
      ripples.push(ripple);
    }

    camera.position.z = 5;

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      // Animate ripples
      ripples.forEach((ripple, index) => {
        ripple.rotation.z += 0.005 + index * 0.002;
        ripple.scale.setScalar(1 + Math.sin(Date.now() * 0.001 + index) * 0.1);
        
        // Pulsing opacity
        const material = ripple.material as THREE.MeshBasicMaterial;
        material.opacity = (0.1 + index * 0.05) * (0.5 + Math.sin(Date.now() * 0.002 + index) * 0.3);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!rendererRef.current) return;
      
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <div className="webgl-canvas absolute inset-0 animate-ripple"></div>
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
