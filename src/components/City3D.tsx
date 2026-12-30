import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** Neon Vice City wireframe skyline + synthwave grid floor, mouse-parallax. */
export default function City3D() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x1a0533, 18, 46);
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
    camera.position.set(0, 3.2, 13);

    // synthwave grid floor
    const grid = new THREE.GridHelper(80, 80, 0xff2e88, 0x7b2ff7);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.55;
    grid.position.y = -2.2;
    scene.add(grid);

    // wireframe buildings
    const palette = [0xff2e88, 0x00e5ff, 0xb537f2, 0xff9a3d];
    const buildings: THREE.LineSegments[] = [];
    let seed = 7;
    const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 90; i++) {
      const w = 0.8 + rand() * 1.6, h = 1.5 + rand() * 6.5, d = 0.8 + rand() * 1.6;
      const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d));
      const mat = new THREE.LineBasicMaterial({ color: palette[i % palette.length], transparent: true, opacity: 0.75 });
      const b = new THREE.LineSegments(geo, mat);
      const side = i % 2 === 0 ? -1 : 1;
      b.position.set(side * (3.5 + rand() * 13), h / 2 - 2.2, -rand() * 26 + 4);
      scene.add(b); buildings.push(b);
    }

    // stars / particles
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      pos[i * 3] = (rand() - 0.5) * 70;
      pos[i * 3 + 1] = rand() * 18 - 1;
      pos[i * 3 + 2] = -rand() * 35;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffd6f2, size: 0.07, transparent: true, opacity: 0.9 })));

    // retro sun
    const sun = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 48),
      new THREE.MeshBasicMaterial({ color: 0xff7a18, transparent: true, opacity: 0.9 }),
    );
    sun.position.set(0, 3.4, -30);
    scene.add(sun);

    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener('mousemove', onMouse);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    addEventListener('resize', resize);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      grid.position.z = (t * 1.6) % 1;
      camera.position.x += (mx * 1.6 - camera.position.x) * 0.04;
      camera.position.y += (3.2 - my * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0, 2.2, -10);
      sun.position.y = 3.4 + Math.sin(t * 0.4) * 0.25;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', onMouse);
      removeEventListener('resize', resize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="city3d" aria-hidden="true" />;
}
