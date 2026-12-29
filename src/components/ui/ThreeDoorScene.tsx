
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeDoorSceneProps {
  active: boolean;
  onComplete: () => void;
}

export default function ThreeDoorScene({
  active,
  onComplete,
}: ThreeDoorSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrame = 0;
    let startTime: number | null = null;
    let soundPlayed = false;
    let finished = false;

    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.Fog(0x091322, 12, 25);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    camera.position.set(0, 2.8, 10.5);
    camera.lookAt(0, 2.5, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // MATERIALS

    const stone = new THREE.MeshStandardMaterial({
      color: 0x34404a,
      roughness: 0.88,
      metalness: 0.08,
    });

    const darkStone = new THREE.MeshStandardMaterial({
      color: 0x172431,
      roughness: 0.9,
    });

    const wood = new THREE.MeshStandardMaterial({
      color: 0x321d16,
      roughness: 0.62,
      metalness: 0.08,
    });

    const woodLight = new THREE.MeshStandardMaterial({
      color: 0x533024,
      roughness: 0.65,
    });

    const gold = new THREE.MeshStandardMaterial({
      color: 0xc69a48,
      metalness: 0.88,
      roughness: 0.24,
    });

    const brightGold = new THREE.MeshStandardMaterial({
      color: 0xf4d18a,
      metalness: 0.85,
      roughness: 0.18,
      emissive: 0x5b3510,
      emissiveIntensity: 0.5,
    });

    // LIGHTING

    scene.add(new THREE.AmbientLight(0x9aafc2, 1.15));

    const moonLight = new THREE.DirectionalLight(0xb7cce0, 2.1);
    moonLight.position.set(-4, 8, 6);
    scene.add(moonLight);

    const warmLight = new THREE.PointLight(0xffa34b, 3.5, 11);
    warmLight.position.set(0, 3, 3);
    scene.add(warmLight);

    const portalLight = new THREE.PointLight(0xe8c47a, 0, 12);
    portalLight.position.set(0, 2.5, -2);
    scene.add(portalLight);

    // BACKGROUND WALL

    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(11, 7, 0.8),
      darkStone
    );
    wall.position.set(0, 3, -0.9);
    scene.add(wall);

    // GOTHIC ARCH

    const archShape = new THREE.Shape();

    archShape.moveTo(-3, 0);
    archShape.lineTo(-3, 4.1);
    archShape.quadraticCurveTo(-3, 5.8, 0, 5.8);
    archShape.quadraticCurveTo(3, 5.8, 3, 4.1);
    archShape.lineTo(3, 0);
    archShape.closePath();

    const innerArch = new THREE.Path();

    innerArch.moveTo(-2.25, 0);
    innerArch.lineTo(-2.25, 4);
    innerArch.quadraticCurveTo(-2.25, 4.85, 0, 4.85);
    innerArch.quadraticCurveTo(2.25, 4.85, 2.25, 4);
    innerArch.lineTo(2.25, 0);
    innerArch.closePath();

    archShape.holes.push(innerArch);

    const archGeometry = new THREE.ExtrudeGeometry(archShape, {
      depth: 0.5,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.08,
    });

    const arch = new THREE.Mesh(archGeometry, stone);
    arch.position.z = -0.45;
    arch.castShadow = true;
    arch.receiveShadow = true;
    scene.add(arch);

    // STONE PILLARS

    function addPillar(x: number) {
      const pillar = new THREE.Group();

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 4.8, 0.85),
        stone
      );

      body.position.y = 2.4;
      pillar.add(body);

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.35, 1.05),
        darkStone
      );

      base.position.y = 0.2;
      pillar.add(base);

      const capital = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.35, 1.05),
        stone
      );

      capital.position.y = 4.65;
      pillar.add(capital);

      pillar.position.set(x, 0, -0.1);
      scene.add(pillar);
    }

    addPillar(-2.65);
    addPillar(2.65);

    // DECORATIVE STONE BLOCKS

    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 5; i++) {
        const block = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 0.65, 0.55),
          i % 2 === 0 ? stone : darkStone
        );

        block.position.set(
          side * (2.85 + (i % 2) * 0.08),
          0.55 + i * 0.9,
          -0.05
        );

        scene.add(block);
      }
    }

    // DOOR CONSTRUCTION

    function createDoor(side: "left" | "right") {
      const pivot = new THREE.Group();

      const direction = side === "left" ? 1 : -1;

      const door = new THREE.Group();

      const main = new THREE.Mesh(
        new THREE.BoxGeometry(2.15, 4.45, 0.35),
        wood
      );

      main.position.set(direction * 1.075, 2.225, 0);
      main.castShadow = true;
      door.add(main);

      // Outer carved borders

      for (const xOffset of [-0.98, 0.98]) {
        const border = new THREE.Mesh(
          new THREE.BoxGeometry(0.09, 4.2, 0.12),
          gold
        );

        border.position.set(
          direction * 1.075 + xOffset,
          2.225,
          0.21
        );

        door.add(border);
      }

      for (const y of [0.2, 4.25]) {
        const border = new THREE.Mesh(
          new THREE.BoxGeometry(1.95, 0.09, 0.12),
          gold
        );

        border.position.set(
          direction * 1.075,
          y,
          0.21
        );

        door.add(border);
      }

      // Raised wooden panels

      for (let i = 0; i < 3; i++) {
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(1.55, 1.05, 0.1),
          woodLight
        );

        panel.position.set(
          direction * 1.075,
          0.95 + i * 1.35,
          0.22
        );

        door.add(panel);

        const innerPanel = new THREE.Mesh(
          new THREE.BoxGeometry(1.3, 0.8, 0.08),
          wood
        );

        innerPanel.position.set(
          direction * 1.075,
          0.95 + i * 1.35,
          0.29
        );

        door.add(innerPanel);

        const ornament = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 12, 12),
          brightGold
        );

        ornament.position.set(
          direction * 1.075,
          0.95 + i * 1.35,
          0.36
        );

        door.add(ornament);
      }

      // Forged metal hinges

      for (let i = 0; i < 3; i++) {
        const hinge = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.12, 0.13),
          gold
        );

        hinge.position.set(
          direction * 1.075 - direction * 0.72,
          0.65 + i * 1.55,
          0.25
        );

        door.add(hinge);
      }

      // Rivets

      for (let i = 0; i < 12; i++) {
        const rivet = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 10, 10),
          brightGold
        );

        rivet.position.set(
          direction * 1.075 + (i % 2 === 0 ? -0.9 : 0.9),
          0.45 + Math.floor(i / 2) * 0.68,
          0.28
        );

        door.add(rivet);
      }

      pivot.position.set(side === "left" ? -2.2 : 2.2, 0, 0.1);
      pivot.add(door);

      scene.add(pivot);

      return pivot;
    }

    const leftDoor = createDoor("left");
    const rightDoor = createDoor("right");

    // GOLDEN CENTRAL LOCK PLATE

    const lockPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.9, 0.13),
      gold
    );

    lockPlate.position.set(0, 2.25, 0.42);
    scene.add(lockPlate);

    const lockRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.035, 12, 32),
      brightGold
    );

    lockRing.position.set(0, 2.34, 0.52);
    scene.add(lockRing);

    const lockStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.2, 16),
      brightGold
    );

    lockStem.position.set(0, 2.16, 0.52);
    scene.add(lockStem);

    // ROYAL CREST ABOVE THE DOOR

    const crest = new THREE.Group();

    const crestRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.045, 16, 48),
      brightGold
    );

    crest.add(crestRing);

    const crestCenter = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 1),
      brightGold
    );

    crest.add(crestCenter);

    crest.position.set(0, 5.05, 0.25);
    scene.add(crest);

    // TORCHES

    const flames: THREE.Mesh[] = [];

    for (const x of [-3.15, 3.15]) {
      const torch = new THREE.Group();

      const holder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.12, 0.55, 12),
        gold
      );

      holder.rotation.x = Math.PI / 2;
      holder.position.z = 0.3;
      torch.add(holder);

      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.48, 12),
        new THREE.MeshBasicMaterial({
          color: 0xffa13a,
        })
      );

      flame.position.set(0, 0.38, 0.3);
      torch.add(flame);
      flames.push(flame);

      const light = new THREE.PointLight(0xff963c, 3.5, 8);
      light.position.set(0, 0.45, 0.7);
      torch.add(light);

      torch.position.set(x, 2.8, 0.1);
      scene.add(torch);
    }

    // GOLDEN KEY

    const key = new THREE.Group();

    const keyRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.23, 0.055, 12, 32),
      brightGold
    );

    keyRing.position.x = -0.35;
    key.add(keyRing);

    const keyShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.85, 16),
      gold
    );

    keyShaft.rotation.z = Math.PI / 2;
    key.add(keyShaft);

    const keyTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 16, 16),
      brightGold
    );

    keyTip.position.x = 0.48;
    key.add(keyTip);

    for (let i = 0; i < 2; i++) {
      const tooth = new THREE.Mesh(
        new THREE.BoxGeometry(0.13, 0.2, 0.11),
        brightGold
      );

      tooth.position.set(0.2 + i * 0.2, -0.13, 0);
      key.add(tooth);
    }

    key.position.set(3.2, 2.2, 1.4);
    key.rotation.z = -0.3;
    scene.add(key);

    const keyLight = new THREE.PointLight(0xffca68, 0, 4);
    keyLight.position.set(0, 0, 0.5);
    key.add(keyLight);

    // PARTICLES AND ATMOSPHERE

    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 9;
      particlePositions[i * 3 + 1] = Math.random() * 6;
      particlePositions[i * 3 + 2] = Math.random() * 2 - 2;
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xd8c49b,
        size: 0.035,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      })
    );

    scene.add(particles);

    // FLOOR

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 12),
      new THREE.MeshStandardMaterial({
        color: 0x17212b,
        roughness: 0.42,
        metalness: 0.2,
      })
    );

    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.05;
    floor.position.z = 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // STONE STEPS

    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(5.2 - i * 0.35, 0.18, 0.5),
        stone
      );

      step.position.set(0, 0.02 + i * 0.08, 1.5 + i * 0.48);
      scene.add(step);
    }

    // ANIMATION

    const clock = new THREE.Clock();

    function smooth(start: number, end: number, value: number) {
      const x = THREE.MathUtils.clamp(
        (value - start) / (end - start),
        0,
        1
      );

      return x * x * (3 - 2 * x);
    }

    function animate() {
      animationFrame = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      if (active && startTime === null) {
        startTime = elapsed;
      }

      let t = 0;

      if (active && startTime !== null) {
        t = elapsed - startTime;
      }

      // Key approaches the lock

      const fly = smooth(0, 1.8, t);

      key.position.x = THREE.MathUtils.lerp(3.2, 0.48, fly);
      key.position.y = THREE.MathUtils.lerp(
        2.2,
        2.34,
        fly
      );

      key.position.z = THREE.MathUtils.lerp(
        1.4,
        1.1,
        fly
      );

      key.rotation.z = THREE.MathUtils.lerp(-0.3, 0, fly);

      // Key enters and turns

      const insert = smooth(1.9, 2.6, t);
      const turn = smooth(2.7, 3.3, t);

      key.position.x = THREE.MathUtils.lerp(
        key.position.x,
        0.1,
        insert
      );

      key.rotation.z = -turn * Math.PI * 0.5;
      keyLight.intensity = fly * 2.5;

      if (t > 2.65 && !soundPlayed) {
        soundPlayed = true;

        const audio = new Audio("/audio/gate-opening.mp3");
        audio.volume = 0.65;

        audio.play().catch(() => {
          // Audio may be blocked by browser autoplay settings.
        });
      }

      // Doors swing outward

      const opening = smooth(3.6, 7.2, t);

      leftDoor.rotation.y = -opening * 1.38;
      rightDoor.rotation.y = opening * 1.38;

      // Portal illumination

      portalLight.intensity = opening * 5;
      warmLight.intensity = 3.5 + opening * 2.5;

      crest.rotation.y = Math.sin(elapsed * 0.5) * 0.06;
      crest.scale.setScalar(1 + opening * 0.15);

      // Flame movement

      flames.forEach((flame, index) => {
        flame.scale.y = 0.85 + Math.sin(elapsed * 7 + index) * 0.15;
        flame.rotation.z = Math.sin(elapsed * 4 + index) * 0.08;
      });

      // Floating particles

      particles.rotation.y = elapsed * 0.025;

      // Camera moves towards the opened entrance

      const dive = smooth(5.2, 7.8, t);

      camera.position.z = THREE.MathUtils.lerp(
        10.5,
        7.2,
        dive
      );

      camera.position.y = THREE.MathUtils.lerp(
        2.8,
        2.5,
        dive
      );

      camera.lookAt(0, 2.5, 0);

      // Finish animation

      if (active && t >= 7.9 && !finished) {
        finished = true;
        onComplete();
      }

      renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE CANVAS

    function handleResize() {
      const width = window.innerWidth;
      const height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      renderer.dispose();
    };
  }, [active, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Three-dimensional Gothic entrance with animated golden key and opening doors"
      className="fixed inset-0 z-[100] h-full w-full"
    />
  );
}
