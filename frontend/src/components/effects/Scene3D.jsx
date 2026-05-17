import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport Three.js particle field.
 * - 2000 particles in a deep 3D volume
 * - Scroll progress drives color shift, rotation, density
 * - Cursor parallax moves the camera subtly
 * - Mobile: capped at 30fps, particle count halved
 * - Disabled on prefers-reduced-motion
 */
export default function Scene3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const PARTICLE_COUNT = isMobile ? 500 : 1200;
    const TARGET_FPS = isMobile ? 30 : 60;
    const FRAME_MIN_MS = 1000 / TARGET_FPS;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.z = 600;

    // ---- Particle geometry ----
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const seeds = new Float32Array(PARTICLE_COUNT);

    const colorTeal = new THREE.Color('#14b8a6');
    const colorAmber = new THREE.Color('#f59e0b');
    const colorSlate = new THREE.Color('#3d4d69');

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      positions[i3 + 0] = (Math.random() - 0.5) * 1800;
      positions[i3 + 1] = (Math.random() - 0.5) * 1600;
      positions[i3 + 2] = (Math.random() - 0.5) * 1200;

      // 70% slate, 25% teal, 5% amber
      const r = Math.random();
      const c = r < 0.05 ? colorAmber : r < 0.3 ? colorTeal : colorSlate;
      colors[i3 + 0] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;

      sizes[i] = Math.random() * 2.4 + 0.6;
      seeds[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('seed', new THREE.BufferAttribute(seeds, 1));

    // Custom shader: soft glow points with size attenuation
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float size;
        attribute float seed;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uScroll;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec3 pos = position;
          // subtle drift
          pos.x += sin(uTime * 0.2 + seed) * 8.0;
          pos.y += cos(uTime * 0.15 + seed * 1.3) * 6.0;
          // pull toward center based on scroll
          pos *= 1.0 - uScroll * 0.18;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = size * uPixelRatio * (320.0 / -mv.z);
          vAlpha = clamp(1.0 - uScroll * 0.6, 0.15, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vColor, a * vAlpha * 0.85);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // ---- State ----
    let scrollProgress = 0;
    let scrollTarget = 0;
    let mouseX = 0, mouseY = 0;
    let camX = 0, camY = 0;
    let raf;
    let lastFrameTime = performance.now();

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? window.scrollY / max : 0;
    };
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };

    const start = performance.now();
    const loop = (now) => {
      const dt = now - lastFrameTime;
      if (dt < FRAME_MIN_MS) {
        raf = requestAnimationFrame(loop);
        return;
      }
      lastFrameTime = now;

      // lerp
      scrollProgress += (scrollTarget - scrollProgress) * 0.08;
      camX += (mouseX * 70 - camX) * 0.05;
      camY += (mouseY * 50 - camY) * 0.05;

      const t = (now - start) / 1000;
      material.uniforms.uTime.value = t;
      material.uniforms.uScroll.value = scrollProgress;

      // rotate slowly + add scroll-driven rotation
      points.rotation.y = t * 0.02 + scrollProgress * Math.PI * 0.6;
      points.rotation.x = scrollProgress * Math.PI * 0.18;

      camera.position.x = camX;
      camera.position.y = camY;
      camera.position.z = 600 + scrollProgress * -180;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(loop);
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="scene-3d"
      className="fixed inset-0 -z-40 pointer-events-none"
      style={{ display: 'block' }}
    />
  );
}
