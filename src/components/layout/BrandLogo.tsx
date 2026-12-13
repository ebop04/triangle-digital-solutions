"use client";

import * as React from "react";
import type * as ThreeTypes from "three";
import { cn } from "@/lib/utils";
import type { ThemeVariant } from "@/types";

export interface BrandLogoProps {
  /** Kept for API compatibility across dark and light surfaces. */
  variant?: ThemeVariant;
  /** Kept for API compatibility; official 3D logo is always preserved intact. */
  showWordmark?: boolean;
  /** Display sizing. */
  size?: "sm" | "md" | "lg" | "header";
  className?: string;
}

const sizeClasses = {
  sm: "h-10 sm:h-11 aspect-[1012/376]",
  md: "h-14 sm:h-16 aspect-[1012/376]",
  lg: "h-20 sm:h-24 aspect-[1012/376]",
  header:
    "w-44 h-24 sm:w-52 sm:h-28 lg:w-60 lg:h-32 xl:w-72 xl:h-36",
};

const ROTATION_DURATION_MS = 2000;
const CYCLE_INTERVAL_MS = 5000;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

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

export function BrandLogo({
  size = "md",
  className,
}: BrandLogoProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let started = false;
    let isVisible = false;
    let cleanup: (() => void) | null = null;
    let onVisible: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;

    const start = async () => {
      if (started || disposed) return;
      started = true;

      // Three.js is loaded on demand so the logo does not pull the renderer
      // into the initial bundle. The header logo starts as soon as it is
      // visible; the footer logo only starts when it approaches the viewport.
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
        return;
      }

      const initialWidth = Math.max(container.clientWidth, 1);
      const initialHeight = Math.max(container.clientHeight, 1);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(initialWidth, initialHeight, false);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.pointerEvents = "none";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      pmremGenerator.compileEquirectangularShader();
      const roomEnvironment = new RoomEnvironment();
      const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 0.85;

      const camera = new THREE.PerspectiveCamera(
        34,
        initialWidth / initialHeight,
        0.1,
        50
      );

      const ambientLight = new THREE.AmbientLight(0xfff6e5, 0.55);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xfff0cc, 1.5);
      keyLight.position.set(3, 5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.1);
      rimLight.position.set(-4, 2, 3);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xffffff, 0.65);
      fillLight.position.set(0, -3, 4);
      scene.add(fillLight);

      const pivot = new THREE.Group();
      scene.add(pivot);

      let loadedRoot: ThreeTypes.Object3D | null = null;
      let isDisposed = false;
      let isLoaded = false;
      let frameId: number | null = null;
      let intervalId: number | null = null;
      let modelSize = new THREE.Vector3(1, 1, 1);

      const fitCameraToContainer = () => {
        const width = Math.max(container.clientWidth, 1);
        const height = Math.max(container.clientHeight, 1);
        const aspect = width / height;

        camera.aspect = aspect;
        camera.updateProjectionMatrix();

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);

        // Fit bounding volume cleanly without clipping during 360-degree Y rotation
        const vFov = THREE.MathUtils.degToRad(camera.fov);
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
        const horizontalSpan = Math.hypot(modelSize.x, modelSize.z);
        const distV = (modelSize.y / 2) / Math.tan(vFov / 2);
        const distH = (horizontalSpan / 2) / Math.tan(hFov / 2);
        const distance = Math.max(distV, distH, 1) * 1.2;

        camera.position.set(0, 0, distance);
        camera.lookAt(0, 0, 0);
      };

      const stopAnimation = () => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
      };

      const renderStatic = () => {
        if (isDisposed || !isLoaded) return;
        stopAnimation();
        pivot.rotation.set(0, 0, 0);
        renderer.render(scene, camera);
      };

      const runSingleRotation = () => {
        if (isDisposed || !isLoaded || document.hidden || !isVisible) return;
        if (prefersReducedMotion) {
          renderStatic();
          return;
        }

        stopAnimation();
        const startTime = performance.now();

        const step = (now: number) => {
          if (isDisposed || document.hidden || !isVisible) {
            // Finish the pose while off-screen so re-entering the viewport
            // never shows a jumped rotation angle.
            pivot.rotation.y = 0;
            stopAnimation();
            return;
          }
          const progress = Math.min((now - startTime) / ROTATION_DURATION_MS, 1);
          const eased = easeInOutCubic(progress);

          pivot.rotation.y = eased * Math.PI * 2;
          renderer.render(scene, camera);

          if (progress < 1) {
            frameId = window.requestAnimationFrame(step);
          } else {
            pivot.rotation.y = 0;
            renderer.render(scene, camera);
            frameId = null;
          }
        };

        frameId = window.requestAnimationFrame(step);
      };

      const startCycle = () => {
        if (prefersReducedMotion || isDisposed) return;
        if (intervalId !== null) {
          window.clearInterval(intervalId);
        }
        runSingleRotation();
        intervalId = window.setInterval(runSingleRotation, CYCLE_INTERVAL_MS);
      };

      const handleVisibilityChange = () => {
        if (document.hidden) {
          stopAnimation();
        } else if (isLoaded && !prefersReducedMotion && isVisible) {
          renderStatic();
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);

      const loader = new GLTFLoader();
      loader.load(
        "/images/logo.glb",
        (gltf) => {
          if (isDisposed) {
            disposeObject3D(gltf.scene, THREE);
            return;
          }

          const model = gltf.scene;
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());

          model.position.sub(center);

          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const normalizeScale = 2.0 / maxDim;
          model.scale.setScalar(normalizeScale);

          modelSize = size.multiplyScalar(normalizeScale);
          loadedRoot = model;
          pivot.add(model);
          isLoaded = true;

          fitCameraToContainer();
          renderStatic();

          if (!prefersReducedMotion) {
            startCycle();
          }
        },
        undefined,
        (error) => {
          if (!isDisposed) {
            console.error("Failed to load 3D brand logo:", error);
          }
        }
      );

      const resizeObserver = new ResizeObserver(() => {
        if (isDisposed) return;
        fitCameraToContainer();
        if (frameId === null && isLoaded) {
          renderer.render(scene, camera);
        }
      });
      resizeObserver.observe(container);

      onVisible = () => {
        if (!isLoaded || prefersReducedMotion || document.hidden) return;
        runSingleRotation();
      };

      cleanup = () => {
        isDisposed = true;
        isLoaded = false;
        stopAnimation();
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        resizeObserver.disconnect();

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

    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((item) => item.target === container);
          if (!entry) return;

          isVisible = entry.isIntersecting;

          if (isVisible) {
            if (!started) {
              void start();
            } else {
              onVisible?.();
            }
          }
        },
        { rootMargin: "240px 0px" }
      );
      observer.observe(container);
    } else {
      isVisible = true;
      void start();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      observer = null;
      onVisible = null;
      cleanup?.();
      cleanup = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Triangle Digital Solutions — We create one solution through different minds."
      className={cn(
        "relative inline-flex items-center justify-center shrink-0 select-none bg-transparent",
        sizeClasses[size],
        className
      )}
    />
  );
}
