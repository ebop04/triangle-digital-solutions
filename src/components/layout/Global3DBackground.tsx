"use client";

import * as React from "react";
import type * as ThreeTypes from "three";

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout?: number }
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function disposeObject3D(
  root: ThreeTypes.Object3D,
  THREE: typeof import("three")
) {
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    child.geometry?.dispose();

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];

    for (const material of materials) {
      if (!material) continue;

      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) {
          value.dispose();
        }
      }
      material.dispose();
    }
  });
}

export function Global3DBackground() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let cleanup: (() => void) | null = null;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const init = async () => {
      idleHandle = null;
      timeoutHandle = null;
      if (disposed) return;

      // Three.js and the loader addons are loaded on demand so they never sit
      // in the initial JavaScript bundle or block hydration/navigation.
      const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ]);

      if (disposed) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      let renderer: ThreeTypes.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        // Gracefully fall back if WebGL context cannot be created
        return;
      }

      const getPixelRatio = () => {
        const cap = window.innerWidth < 768 ? 1.5 : 1.75;
        return Math.min(window.devicePixelRatio || 1, cap);
      };

      renderer.setPixelRatio(getPixelRatio());
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      // Environment map so original gold glass and metallic materials reflect cleanly
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      pmremGenerator.compileEquirectangularShader();
      const roomEnvironment = new RoomEnvironment();
      const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 0.72;

      const camera = new THREE.PerspectiveCamera(
        38,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );

      // Brand-aligned warm gold + platinum lighting that preserves GLB materials
      const ambientLight = new THREE.AmbientLight(0xfff6e5, 0.35);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffe8b3, 1.35);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const goldRimLight = new THREE.DirectionalLight(0xf59e0b, 1.15);
      goldRimLight.position.set(-5, -2, 3);
      scene.add(goldRimLight);

      const silverFillLight = new THREE.DirectionalLight(0xe4e4e7, 0.55);
      silverFillLight.position.set(0, -4, -4);
      scene.add(silverFillLight);

      const pivot = new THREE.Group();
      scene.add(pivot);

      let loadedRoot: ThreeTypes.Object3D | null = null;
      let isDisposed = false;
      let frameId: number | null = null;
      let isContextLost = false;
      let isPageHidden = document.hidden;

      const baseScale = { value: 1 };

      const updateResponsiveLayout = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const aspect = width / Math.max(height, 1);

        camera.aspect = aspect;
        camera.updateProjectionMatrix();

        renderer.setPixelRatio(getPixelRatio());
        renderer.setSize(width, height);

        if (width < 640) {
          camera.position.set(0, 0, 7.2);
          pivot.position.set(0, 0.1, 0);
          pivot.scale.setScalar(baseScale.value * 0.78);
        } else if (width < 1024) {
          camera.position.set(0, 0, 6.2);
          pivot.position.set(0.15, 0, 0);
          pivot.scale.setScalar(baseScale.value * 0.9);
        } else {
          camera.position.set(0, 0, 5.4);
          pivot.position.set(0.35, 0, 0);
          pivot.scale.setScalar(baseScale.value);
        }
      };

      updateResponsiveLayout();

      const loader = new GLTFLoader();
      loader.load(
        "/images/rt.glb",
        (gltf) => {
          if (isDisposed) {
            disposeObject3D(gltf.scene, THREE);
            return;
          }

          const model = gltf.scene;
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());

          // Center model at origin inside pivot
          model.position.sub(center);

          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          baseScale.value = 2.65 / maxDim;

          loadedRoot = model;
          pivot.add(model);
          updateResponsiveLayout();

          renderer.render(scene, camera);
        },
        undefined,
        (error) => {
          if (!isDisposed) {
            console.error("Failed to load global 3D background model:", error);
          }
        }
      );

      const clock = new THREE.Clock();
      let smoothedScroll = 0;
      let lastRenderAt = 0;
      let cachedMaxScroll = 0;
      let lastMaxScrollMeasure = 0;

      const renderLoop = (now: number) => {
        if (isDisposed || isContextLost || isPageHidden) {
          frameId = null;
          return;
        }

        // Phones only need ~30fps for this slow ambient motion. Skipping every
        // other frame cuts GPU work roughly in half while the model keeps the
        // exact same rotation speed on desktop.
        const frameBudget = window.innerWidth < 768 ? 1000 / 30 : 1000 / 60;
        if (now - lastRenderAt < frameBudget) {
          frameId = window.requestAnimationFrame(renderLoop);
          return;
        }
        lastRenderAt = now;

        // Reading scrollHeight every frame forces a layout. Measure it rarely
        // instead; the page height only changes on resize or expandable content.
        if (cachedMaxScroll === 0 || now - lastMaxScrollMeasure > 500) {
          cachedMaxScroll = Math.max(
            document.documentElement.scrollHeight - window.innerHeight,
            1
          );
          lastMaxScrollMeasure = now;
        }

        const elapsed = clock.getElapsedTime();
        const targetScroll = Math.min(
          Math.max(window.scrollY / cachedMaxScroll, 0),
          1
        );
        smoothedScroll += (targetScroll - smoothedScroll) * 0.05;

        // Subtle continuous floating + slow rotation + gentle scroll continuity
        pivot.rotation.y = elapsed * 0.1 + smoothedScroll * Math.PI * 0.65;
        pivot.rotation.x = Math.sin(elapsed * 0.35) * 0.06 + smoothedScroll * 0.14;
        pivot.position.y = Math.sin(elapsed * 0.65) * 0.12;

        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(renderLoop);
      };

      const startLoop = () => {
        if (prefersReducedMotion || isDisposed || isContextLost || isPageHidden) {
          return;
        }
        if (frameId === null) {
          clock.getDelta();
          frameId = window.requestAnimationFrame(renderLoop);
        }
      };

      const stopLoop = () => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
      };

      const handleResize = () => {
        updateResponsiveLayout();
        cachedMaxScroll = 0;
        if (prefersReducedMotion && !isDisposed && !isContextLost) {
          renderer.render(scene, camera);
        }
      };

      const handleVisibilityChange = () => {
        isPageHidden = document.hidden;
        if (isPageHidden) {
          stopLoop();
        } else {
          startLoop();
        }
      };

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        isContextLost = true;
        stopLoop();
      };

      const handleContextRestored = () => {
        isContextLost = false;
        startLoop();
      };

      window.addEventListener("resize", handleResize, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);
      renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.addEventListener(
        "webglcontextrestored",
        handleContextRestored
      );

      if (!prefersReducedMotion) {
        startLoop();
      }

      cleanup = () => {
        isDisposed = true;
        stopLoop();

        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        renderer.domElement.removeEventListener(
          "webglcontextlost",
          handleContextLost
        );
        renderer.domElement.removeEventListener(
          "webglcontextrestored",
          handleContextRestored
        );

        if (loadedRoot) {
          pivot.remove(loadedRoot);
          disposeObject3D(loadedRoot, THREE);
          loadedRoot = null;
        }

        envTarget.dispose();
        roomEnvironment.dispose();
        pmremGenerator.dispose();
        renderer.dispose();

        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    // The global 3D scene is purely decorative, so wait for the browser to be
    // idle. This keeps the hero, fonts, images, and route prefetches first in
    // line without ever removing the background effect.
    const idleWindow = window as IdleWindow;
    if (typeof idleWindow.requestIdleCallback === "function") {
      idleHandle = idleWindow.requestIdleCallback(
        () => {
          void init();
        },
        { timeout: 1000 }
      );
    } else {
      timeoutHandle = window.setTimeout(() => {
        void init();
      }, 120);
    }

    return () => {
      disposed = true;

      if (
        idleHandle !== null &&
        typeof idleWindow.cancelIdleCallback === "function"
      ) {
        idleWindow.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }

      cleanup?.();
      cleanup = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none opacity-80"
    />
  );
}
