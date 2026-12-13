import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Soft round dot, so points render as glowing circles instead of squares.
function makeDotTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.85)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

function randomPointOnSphere(radius) {
  const u = Math.random() * 2 - 1;
  const theta = Math.random() * Math.PI * 2;
  const r = Math.sqrt(1 - u * u);
  return new THREE.Vector3(r * Math.cos(theta), u, r * Math.sin(theta)).multiplyScalar(radius);
}

/**
 * Interactive globe for the hero: a dotted sphere, a wireframe core, orbit rings
 * and "requests" travelling along arcs. It follows the mouse, pauses when it is
 * off screen, and renders a single still frame for reduced-motion users.
 */
function HeroScene({ dark = true }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return undefined; // No WebGL: the CSS glow behind the canvas still shows.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 8.4);

    const globe = new THREE.Group();
    scene.add(globe);

    const radius = 2.1;
    const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    const dot = makeDotTexture();

    // 1. Dotted sphere (Fibonacci lattice gives an even spread).
    const count = small ? 1100 : 2200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const lime = new THREE.Color(dark ? '#bef264' : '#4d7c0f');
    const emerald = new THREE.Color(dark ? '#34d399' : '#047857');
    const teal = new THREE.Color(dark ? '#2dd4bf' : '#0f766e');
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(1 - y * y);
      const theta = golden * i;
      positions.set([Math.cos(theta) * ring * radius, y * radius, Math.sin(theta) * ring * radius], i * 3);
      const t = (y + 1) / 2;
      const c = t < 0.5 ? lime.clone().lerp(emerald, t * 2) : emerald.clone().lerp(teal, (t - 0.5) * 2);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    const sphereGeometry = new THREE.BufferGeometry();
    sphereGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sphereGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sphere = new THREE.Points(
      sphereGeometry,
      new THREE.PointsMaterial({
        size: small ? 0.055 : 0.045,
        map: dot,
        vertexColors: true,
        transparent: true,
        opacity: dark ? 0.9 : 0.7,
        depthWrite: false,
        blending,
      })
    );
    globe.add(sphere);

    // 2. Wireframe core.
    const core = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15, 1)),
      new THREE.LineBasicMaterial({ color: dark ? 0x34d399 : 0x047857, transparent: true, opacity: dark ? 0.35 : 0.45 })
    );
    globe.add(core);

    // 3. Arcs between random points, each with a travelling "request".
    const arcCount = small ? 10 : 18;
    const arcMaterial = new THREE.LineBasicMaterial({
      color: dark ? 0xa3e635 : 0x4d7c0f,
      transparent: true,
      opacity: dark ? 0.4 : 0.45,
      blending,
    });
    const arcs = [];
    while (arcs.length < arcCount) {
      const a = randomPointOnSphere(radius);
      const b = randomPointOnSphere(radius);
      const distance = a.distanceTo(b);
      if (distance < 1.2) continue;
      const mid = a.clone().add(b).multiplyScalar(0.5).setLength(radius + distance * 0.35);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)), arcMaterial));
      arcs.push({ curve, t: Math.random(), speed: 0.12 + Math.random() * 0.22 });
    }
    const packetPositions = new Float32Array(arcCount * 3);
    const packetGeometry = new THREE.BufferGeometry();
    packetGeometry.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    globe.add(
      new THREE.Points(
        packetGeometry,
        new THREE.PointsMaterial({
          size: 0.16,
          map: dot,
          color: dark ? 0xecfccb : 0x047857,
          transparent: true,
          depthWrite: false,
          blending,
        })
      )
    );

    // 4. Two tilted orbit rings.
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: dark ? 0x2dd4bf : 0x0f766e,
      transparent: true,
      opacity: dark ? 0.35 : 0.3,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.006, 6, 220), ringMaterial);
    ringA.rotation.x = Math.PI / 2.3;
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.004, 6, 220), ringMaterial);
    ringB.rotation.set(Math.PI / 1.8, 0.5, 0);
    scene.add(ringA, ringB);

    const placePackets = () => {
      arcs.forEach((arc, i) => {
        const p = arc.curve.getPoint(arc.t);
        packetPositions.set([p.x, p.y, p.z], i * 3);
      });
      packetGeometry.attributes.position.needsUpdate = true;
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const timer = new THREE.Timer();
    let frame = 0;
    let inView = true;

    const tick = () => {
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      globe.rotation.y += dt * 0.12;
      globe.rotation.x += (pointer.y * 0.6 - globe.rotation.x) * 0.04;
      globe.rotation.z += (-pointer.x * 0.25 - globe.rotation.z) * 0.04;
      core.rotation.y -= dt * 0.3;
      core.rotation.z += dt * 0.12;
      ringA.rotation.z += dt * 0.08;
      ringB.rotation.z -= dt * 0.05;
      arcs.forEach((arc) => {
        arc.t = (arc.t + arc.speed * dt) % 1;
      });
      placePackets();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || reducedMotion || !inView || document.hidden) return;
      timer.update(); // skip the time spent paused
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    intersection.observe(mount);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    placePackets();
    renderer.render(scene, camera);
    start();

    return () => {
      stop();
      timer.dispose();
      intersection.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((object) => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      dot.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [dark]);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}

export default HeroScene;
