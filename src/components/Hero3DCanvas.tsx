import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D architectural sculpture representing digital design and intelligent automation'
    );

    container.appendChild(renderer.domElement);

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050811, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.2);
    camera.lookAt(0, 0, 0);

    renderer.setSize(width, height, false);

    // Mandatory studio reflection environment for brushed gold & obsidian surfaces
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-point warm-gold & cool-navy studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ba8e8, 0x090d1a, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6a8, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4b74c9, 1.4);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0xd4af37, 2.6, 16, 1.8);
    accentPoint.position.set(2.2, 1.8, 3.2);
    scene.add(accentPoint);

    // Materials (varied roughness & metalness across adjacent parts)
    const obsidianCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1224,
      metalness: 0.25,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      ior: 1.65,
      reflectivity: 0.9,
    });

    const matteSlateMat = new THREE.MeshStandardMaterial({
      color: 0x111a30,
      metalness: 0.35,
      roughness: 0.62,
    });

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.94,
      roughness: 0.2,
      anisotropy: 0.8,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    });

    const satinChampagneMat = new THREE.MeshStandardMaterial({
      color: 0xf1d57a,
      metalness: 0.88,
      roughness: 0.32,
      emissive: 0x3b2c06,
      emissiveIntensity: 0.25,
    });

    const latticeLineMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.42,
    });

    // Composite 3D Architectural Sculpture (10+ distinct parts)
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Primary Silhouette: Faceted Obsidian Polyhedron Core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianCoreMat);
    sculptureGroup.add(coreMesh);

    // 2. Wireframe Gold Structural Lattice wrapping the core
    const latticeEdgesGeo = new THREE.EdgesGeometry(
      new THREE.IcosahedronGeometry(1.36, 1)
    );
    const latticeLines = new THREE.LineSegments(latticeEdgesGeo, latticeLineMat);
    sculptureGroup.add(latticeLines);

    // 3. Recessed Architectural Waist Collar
    const collarGeo = new THREE.CylinderGeometry(1.48, 1.48, 0.14, 48, 1, true);
    const collarMesh = new THREE.Mesh(collarGeo, matteSlateMat);
    collarMesh.rotation.z = Math.PI / 8;
    sculptureGroup.add(collarMesh);

    // 4-6. Three Brushed-Gold Gimbal Rings
    const ringOuterGeo = new THREE.TorusGeometry(2.15, 0.045, 24, 108);
    const ringOuter = new THREE.Mesh(ringOuterGeo, brushedGoldMat);
    ringOuter.rotation.set(Math.PI / 3.4, Math.PI / 6, 0);
    sculptureGroup.add(ringOuter);

    const ringMidGeo = new THREE.TorusGeometry(1.82, 0.032, 20, 96);
    const ringMid = new THREE.Mesh(ringMidGeo, satinChampagneMat);
    ringMid.rotation.set(-Math.PI / 4, Math.PI / 2.6, 0.3);
    sculptureGroup.add(ringMid);

    const ringInnerGeo = new THREE.TorusGeometry(1.56, 0.022, 16, 84);
    const ringInner = new THREE.Mesh(ringInnerGeo, brushedGoldMat);
    ringInner.rotation.set(Math.PI / 1.9, -Math.PI / 5, 0);
    sculptureGroup.add(ringInner);

    // 7. Vertical Precision Axis Spire (top & bottom faceted needles)
    const spirePoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.06, 0.15),
      new THREE.Vector2(0.035, 1.95),
      new THREE.Vector2(0.008, 2.55),
      new THREE.Vector2(0, 2.62),
    ];
    const spireGeo = new THREE.LatheGeometry(spirePoints, 24);
    const spireTop = new THREE.Mesh(spireGeo, brushedGoldMat);
    spireTop.position.y = 0.25;
    const spireBottom = new THREE.Mesh(spireGeo, brushedGoldMat);
    spireBottom.rotation.z = Math.PI;
    spireBottom.position.y = -0.25;
    sculptureGroup.add(spireTop);
    sculptureGroup.add(spireBottom);

    // 8. Six Orbiting Satellite Nodes (connected to gimbal radii)
    const satelliteGroup = new THREE.Group();
    sculptureGroup.add(satelliteGroup);
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
    const nodeCollarGeo = new THREE.TorusGeometry(0.2, 0.015, 12, 32);

    const satellites: THREE.Group[] = [];
    const nodeCount = 6;
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.15;
      const nodeHolder = new THREE.Group();
      nodeHolder.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.45,
        Math.sin(angle) * radius
      );

      const crystal = new THREE.Mesh(
        nodeGeo,
        i % 2 === 0 ? satinChampagneMat : obsidianCoreMat
      );
      const halo = new THREE.Mesh(nodeCollarGeo, brushedGoldMat);
      halo.rotation.x = Math.PI / 2;

      nodeHolder.add(crystal);
      nodeHolder.add(halo);
      satelliteGroup.add(nodeHolder);
      satellites.push(nodeHolder);
    }

    // 9. Instanced Orbital Gold Dust Field (48 particles)
    const particleCount = 48;
    const particleGeo = new THREE.OctahedronGeometry(0.028, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xe8ca68,
      metalness: 0.9,
      roughness: 0.2,
    });
    const instancedParticles = new THREE.InstancedMesh(
      particleGeo,
      particleMat,
      particleCount
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2 * 3;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const r = 2.55 + (i % 5) * 0.22;
      dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.85,
        r * Math.sin(phi) * Math.sin(theta)
      );
      const s = 0.65 + (i % 4) * 0.25;
      dummy.scale.setScalar(s);
      dummy.rotation.set(i * 0.4, i * 0.7, 0);
      dummy.updateMatrix();
      instancedParticles.setMatrixAt(i, dummy.matrix);
    }
    instancedParticles.instanceMatrix.needsUpdate = true;
    instancedParticles.computeBoundingSphere();
    sculptureGroup.add(instancedParticles);

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interactive drag + pointer parallax state
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let targetRotY = -0.35;
    let targetRotX = 0.16;
    let currentRotY = -0.35;
    let currentRotX = 0.16;
    let pointerNormX = 0;
    let pointerNormY = 0;

    const canvasEl = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      canvasEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNormY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        targetRotY += dx * 0.0075;
        targetRotX = THREE.MathUtils.clamp(
          targetRotX + dy * 0.0055,
          -0.65,
          0.65
        );
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId);
      }
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    canvasEl.addEventListener('pointermove', onPointerMove);
    canvasEl.addEventListener('pointerup', onPointerUp);
    canvasEl.addEventListener('pointercancel', onPointerUp);

    // ResizeObserver for crisp layout balance
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        if (!isDragging) {
          targetRotY += delta * 0.16;
        }

        const parallaxY = pointerNormX * 0.12;
        const parallaxX = pointerNormY * 0.08;

        currentRotY = THREE.MathUtils.damp(
          currentRotY,
          targetRotY + parallaxY,
          5,
          delta
        );
        currentRotX = THREE.MathUtils.damp(
          currentRotX,
          targetRotX + parallaxX,
          5,
          delta
        );

        sculptureGroup.rotation.y = currentRotY;
        sculptureGroup.rotation.x = currentRotX;
        sculptureGroup.position.y = Math.sin(elapsed * 0.9) * 0.08;

        ringOuter.rotation.z = elapsed * 0.18;
        ringMid.rotation.x = -Math.PI / 4 + elapsed * 0.22;
        ringInner.rotation.y = -Math.PI / 5 - elapsed * 0.28;
        coreMesh.rotation.y = -elapsed * 0.12;
        latticeLines.rotation.y = elapsed * 0.09;
        satelliteGroup.rotation.y = elapsed * 0.15;
        instancedParticles.rotation.y = -elapsed * 0.06;

        for (let i = 0; i < satellites.length; i++) {
          satellites[i].rotation.y = elapsed * 0.8 + i;
        }
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      canvasEl.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('pointercancel', onPointerUp);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments) {
          const meshObj = obj as THREE.Mesh;
          meshObj.geometry?.dispose();
          if (Array.isArray(meshObj.material)) {
            meshObj.material.forEach((m) => m.dispose());
          } else {
            meshObj.material?.dispose();
          }
        }
      });

      envTarget.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#090F1E]">
        <svg
          viewBox="0 0 360 360"
          className="h-56 w-56 text-[#D4AF37]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="180" cy="180" r="132" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <ellipse cx="180" cy="180" rx="132" ry="48" transform="rotate(-24 180 180)" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" />
          <ellipse cx="180" cy="180" rx="108" ry="40" transform="rotate(32 180 180)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="180,96 244,142 220,218 140,218 116,142" stroke="currentColor" strokeWidth="1.5" fill="#0E162B" fillOpacity="0.85" />
          <circle cx="180" cy="180" r="6" fill="currentColor" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[300px] w-full lg:min-h-[360px]">
      {/* Isolated WebGL mount container with zero backdrop-filter overlays */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center">
        <span className="text-xs tracking-wide text-[#94A3B8]">
          Interactive 3D Sculpture · Drag to rotate
        </span>
      </div>
    </div>
  );
};
