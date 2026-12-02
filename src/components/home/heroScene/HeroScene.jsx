import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import buildMorph from "./variants/morph";

gsap.registerPlugin(ScrollTrigger);

const BUILDERS = { a: buildMorph };

const readColor = (name, fallback) => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const p = raw.split(/\s+/).map(Number);
  return p.length === 3 && p.every((n) => !Number.isNaN(n))
    ? new THREE.Color().setRGB(p[0] / 255, p[1] / 255, p[2] / 255, THREE.SRGBColorSpace)
    : new THREE.Color(fallback);
};

/**
 * Shared engine for the hero 3D scenes (Three.js + GSAP). A variant builder gets a context and returns
 * { update(dt, t, input), setColors(colors), layout(frustum, small), intro(timeline|null), dispose() }.
 *  - theme/palette aware (colours re-read when <html> class / data-palette change)
 *  - driven by gsap.ticker, only while visible; one finished still frame for reduced motion
 *  - pixel ratio capped; every GPU resource disposed on unmount
 */
export default function HeroScene({ variant = "a" }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const build = BUILDERS[variant];
    if (!host || !build) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch (e) {
      return undefined; // no WebGL: hero simply has no 3D layer
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 16);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    const key = new THREE.DirectionalLight(0xffffff, 1.3);
    key.position.set(4, 6, 8);
    scene.add(key);

    const getColors = () => ({
      cyan: readColor("--nx-cyan-rgb", "#0AA5DC"),
      blue: readColor("--nx-blue-rgb", "#0072B5"),
      orange: readColor("--nx-orange-rgb", "#F26A1B"),
      ink: readColor("--nx-navy-rgb", "#14110F"),
      card: readColor("--nx-card-rgb", "#FBF9F5"),
    });
    const frustum = () => {
      const h = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      return { w: h * camera.aspect, h };
    };

    const v = build({ THREE, gsap, scene, camera, renderer, small, reduce, getColors, frustum });
    v.setColors(getColors());

    const themeObserver = new MutationObserver(() => v.setColors(getColors()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-palette"] });

    // ---- input
    const target = { x: 0, y: 0 };
    const input = { x: 0, y: 0, scroll: 0 };
    const onPointer = (e) => {
      const r = host.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };

    let t = 0;
    const renderOnce = () => {
      v.update(0, t, input);
      renderer.render(scene, camera);
    };
    const resize = () => {
      const w = host.clientWidth || 1;
      const hgt = host.clientHeight || 1;
      renderer.setSize(w, hgt, false);
      camera.aspect = w / hgt;
      camera.updateProjectionMatrix();
      v.layout(frustum(), small);
      if (reduce) renderOnce();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const frame = (time, deltaMs) => {
      const dt = Math.min(deltaMs / 1000, 0.05);
      t += dt;
      input.x += (target.x - input.x) * 0.06;
      input.y += (target.y - input.y) * 0.06;
      v.update(dt, t, input);
      renderer.render(scene, camera);
    };
    let running = false;
    const start = () => {
      if (reduce || running) return;
      running = true;
      gsap.ticker.add(frame);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      gsap.ticker.remove(frame);
    };

    let tl;
    let st;
    if (reduce) {
      v.intro(null);
      renderOnce();
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      tl = gsap.timeline({ delay: 0.75 });
      v.intro(tl);
      start();
      st = ScrollTrigger.create({
        trigger: host.parentElement,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          input.scroll = self.progress;
        },
      });
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(host);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      if (tl) tl.kill();
      if (st) st.kill();
      v.dispose();
      roomEnv.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [variant]);

  return <div ref={hostRef} aria-hidden="true" className="hero-net pointer-events-none absolute inset-0 z-0" />;
}
