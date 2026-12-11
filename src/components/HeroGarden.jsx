import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function HeroGarden() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer;

    try {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0xf8dce8, 0.006);

      const camera = new THREE.PerspectiveCamera(
        48,
        container.clientWidth / container.clientHeight,
        0.1,
        100
      );
      camera.position.set(0, 2.0, 11.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      container.appendChild(renderer.domElement);

      // Soft luxury lighting with shadows
      scene.add(new THREE.HemisphereLight(0xfff9f5, 0xdcd5f3, 1.35));

      const sunLight = new THREE.DirectionalLight(0xffd9ce, 1.7);
      sunLight.position.set(6, 10, 8);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      scene.add(sunLight);

      const rimLight = new THREE.DirectionalLight(0xdcd5f3, 1.1);
      rimLight.position.set(-7, 5, -4);
      scene.add(rimLight);

      // Dreamy rolling hills (richer sage green)
      [
        { r: 19, x: -5, y: -16.8, z: -5, c: 0x9dc7a4 },
        { r: 22, x: 7, y: -19.2, z: -8, c: 0x87b890 },
      ].forEach(({ r, x, y, z, c }) => {
        const hill = new THREE.Mesh(
          new THREE.SphereGeometry(r, 48, 32),
          new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 })
        );
        hill.receiveShadow = true;
        hill.position.set(x, y, z);
        scene.add(hill);
      });

      // 3D Plush Feminine Wellness Mascot (center-right)
      const mascot = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xfdf7fb,
        roughness: 0.45,
        metalness: 0.02,
      });
      const lavenderMat = new THREE.MeshStandardMaterial({
        color: 0xdcd5f3,
        roughness: 0.45,
      });
      const pinkMat = new THREE.MeshStandardMaterial({
        color: 0xf48fb1,
        roughness: 0.35,
      });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x493748, roughness: 0.3 });

      // Plush body
      const body = new THREE.Mesh(new THREE.SphereGeometry(1.15, 32, 24), bodyMat);
      body.scale.set(1, 1.12, 0.92);
      mascot.add(body);

      // Lavender lower tint / scarf
      const base = new THREE.Mesh(new THREE.SphereGeometry(1.02, 32, 20), lavenderMat);
      base.position.y = -0.35;
      base.scale.set(1.02, 0.82, 0.94);
      mascot.add(base);

      // Little arms
      [-1.08, 1.08].forEach((xPos) => {
        const arm = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), bodyMat);
        arm.position.set(xPos, -0.1, 0.2);
        arm.scale.set(1.1, 0.8, 0.8);
        mascot.add(arm);
      });

      // Expressive eyes
      [-0.36, 0.36].forEach((xPos) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), darkMat);
        eye.position.set(xPos, 0.25, 0.98);
        mascot.add(eye);
      });

      // Blushing cheeks
      [-0.58, 0.58].forEach((xPos) => {
        const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), pinkMat);
        cheek.position.set(xPos, 0.05, 0.92);
        cheek.scale.set(1.2, 0.7, 0.5);
        mascot.add(cheek);
      });

      // Pink Bow on top-left of head
      const bow = new THREE.Group();
      const bowLeft = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), pinkMat);
      bowLeft.position.x = -0.22;
      bowLeft.scale.set(1.2, 0.8, 0.6);
      const bowRight = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), pinkMat);
      bowRight.position.x = 0.22;
      bowRight.scale.set(1.2, 0.8, 0.6);
      const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), pinkMat);
      bow.add(bowLeft, bowRight, bowKnot);
      bow.position.set(-0.55, 1.15, 0.45);
      bow.rotation.z = 0.35;
      mascot.add(bow);

      mascot.traverse((obj) => {
        if (obj.isMesh) obj.castShadow = true;
      });
      mascot.position.set(2.8, 1.35, 1.5);
      scene.add(mascot);

      // 3D Butterflies with natural wing movement
      const butterflies = [];
      const wingGeo = new THREE.CircleGeometry(0.18, 12);
      const wingMat = new THREE.MeshBasicMaterial({
        color: 0xffa6cb,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      });
      for (let i = 0; i < 5; i++) {
        const b = new THREE.Group();
        const leftWing = new THREE.Mesh(wingGeo, wingMat);
        leftWing.position.x = -0.13;
        const rightWing = new THREE.Mesh(wingGeo, wingMat);
        rightWing.position.x = 0.13;
        b.add(leftWing, rightWing);
        b.position.set((Math.random() - 0.5) * 9, 1.6 + Math.random() * 2.5, 1.5 + Math.random() * 3);
        b.userData = {
          leftWing,
          rightWing,
          speed: 0.8 + Math.random() * 0.5,
          offset: Math.random() * Math.PI * 2,
          baseX: b.position.x,
          baseY: b.position.y,
        };
        scene.add(b);
        butterflies.push(b);
      }

      // Large Foreground 3D Flowers
      const createFlower = (petalColor, centerColor, scale) => {
        const flower = new THREE.Group();
        const stem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.07, 2.4, 10),
          new THREE.MeshStandardMaterial({ color: 0x9ec1a3, roughness: 0.7 })
        );
        stem.position.y = -1.2;
        flower.add(stem);

        const head = new THREE.Group();
        const petalGeo = new THREE.SphereGeometry(0.45, 18, 14);
        petalGeo.scale(0.68, 0.26, 1.35);
        const petalMat = new THREE.MeshStandardMaterial({ color: petalColor, roughness: 0.38 });

        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2;
          const p = new THREE.Mesh(petalGeo, petalMat);
          p.position.set(Math.cos(a) * 0.55, 0.04, Math.sin(a) * 0.55);
          p.rotation.y = -a + Math.PI / 2;
          p.rotation.x = 0.25;
          head.add(p);
        }

        const center = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 18, 14),
          new THREE.MeshStandardMaterial({
            color: centerColor,
            roughness: 0.3,
            emissive: 0xffd9ce,
            emissiveIntensity: 0.25,
          })
        );
        center.scale.set(1, 0.65, 1);
        center.position.y = 0.1;
        head.add(center);

        head.rotation.x = 0.38;
        flower.add(head);
        flower.scale.setScalar(scale);
        return flower;
      };

      const flowers = [];
      [
        { x: 5.5, y: -0.3, z: 3.5, c: 0xffa6cb, ctr: 0xffd19c, s: 1.5 },
        { x: 0.3, y: -0.9, z: 5.2, c: 0xbca6ff, ctr: 0xffe4b5, s: 1.25 },
        { x: -4.8, y: -0.6, z: 3.8, c: 0xffa6cb, ctr: 0xffd19c, s: 1.35 },
        { x: 6.4, y: 0.8, z: -1.5, c: 0xbca6ff, ctr: 0xffd19c, s: 1.4 },
      ].forEach((spec, idx) => {
        const f = createFlower(spec.c, spec.ctr, spec.s);
        f.position.set(spec.x, spec.y, spec.z);
        f.userData = { baseY: spec.y, phase: idx * 0.8 };
        scene.add(f);
        flowers.push(f);
      });

      // Floating Petals & Butterflies
      const particleCount = 90;
      const pGeo = new THREE.BufferGeometry();
      const pos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 18;
        pos[i * 3 + 1] = Math.random() * 8 - 1;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const petals = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ color: 0xf8dce8, size: 0.12, transparent: true, opacity: 0.85 })
      );
      scene.add(petals);

      let targetX = 0;
      let targetY = 0;
      const onPointerMove = (e) => {
        targetX = ((e.clientX / window.innerWidth) * 2 - 1) * 0.65;
        targetY = -((e.clientY / window.innerHeight) * 2 - 1) * 0.35;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

        if (!prefersReducedMotion) {
          camera.position.x += (targetX - camera.position.x) * 0.04;
          camera.position.y += (2.0 + targetY - camera.position.y) * 0.04;
        }
        camera.lookAt(0.5, 1.1, 0);

        // Gentle mascot float
        mascot.position.y = 1.35 + Math.sin(t * 1.6) * 0.22;
        mascot.rotation.y = Math.sin(t * 0.7) * 0.15 - 0.25;

        // Butterfly wing flap & organic drift
        butterflies.forEach((b) => {
          const { leftWing, rightWing, speed, offset, baseX, baseY } = b.userData;
          const flap = Math.sin(t * 10 * speed + offset) * 0.7;
          leftWing.rotation.y = flap;
          rightWing.rotation.y = -flap;
          b.position.x = baseX + Math.sin(t * 0.6 + offset) * 0.85;
          b.position.y = baseY + Math.cos(t * 0.9 + offset) * 0.4;
        });

        flowers.forEach((f) => {
          f.rotation.z = Math.sin(t * 0.8 + f.userData.phase) * 0.05;
        });

        petals.rotation.y = t * 0.025;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
          renderer.dispose();
        }
      };
    } catch {
      // Graceful fallback
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-gradient-to-br from-[#D8C7F7] via-[#F9CEE2] to-[#FFE8DF]"
    >
      {/* 3D Botanical & Mascot Canvas */}
      <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Warm Sunlight Glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[520px] rounded-full bg-[#FFD9CE]/55 blur-[120px] z-0" />

      {/* Left-Aligned Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 pt-28 pb-16">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs font-medium text-[#493748] mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#493748]" />
            <span>Every Phase of You Matters.</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#493748] leading-[1.12]"
          >
            Your Body Has Its Own{' '}
            <span className="italic font-normal text-[#6B4E69]">Beautiful Rhythm.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22 }}
            className="mt-5 text-base sm:text-lg text-[#493748]/80 leading-relaxed"
          >
            Understand your cycle, celebrate your emotions and take care of
            yourself through every phase.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#mood"
              className="inline-flex items-center gap-2 rounded-full bg-[#493748] px-7 py-3.5 text-sm font-semibold text-[#FFF9F5] shadow-lg shadow-[#493748]/20 transition-all hover:scale-[1.03] hover:bg-[#5B455A]"
            >
              <span>Begin Your Journey</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#cycle"
              className="rounded-full glass-pill px-7 py-3.5 text-sm font-semibold text-[#493748] transition-all hover:bg-[#F8DCE8]/70"
            >
              Discover HerHarmony
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
