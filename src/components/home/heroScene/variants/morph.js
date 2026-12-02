/**
 * "Service Morph" - the hero sculpture.
 * ~16k glowing particles start as scattered chaos, assemble into "AI", then morph through the things
 * NexusIQ actually delivers: an idea (AI Consulting), a graduation cap (Corporate Training), people
 * (AI Talent Deployment), a cube (Product Development), a cloud (Technology Consulting) - and finish as
 * the NexusIQ Q before looping. GSAP drives every morph; the particles swirl between shapes, scatter from
 * the cursor and re-form, and blow apart as the hero scrolls away.
 */
import * as THREE from "three";
import { SNOISE, isDarkTheme } from "../glsl";

const S = 512;

// ---- shapes, drawn as filled silhouettes on a canvas and then sampled into particle targets
const drawers = [
  // AI (the headline word)
  (g) => {
    g.fillStyle = "#fff";
    g.font = '900 330px "Orbitron", "Arial Black", Impact, sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("AI", S / 2, S / 2 + 14);
  },
  // idea / consulting: light bulb
  (g) => {
    g.fillStyle = "#fff";
    g.beginPath(); g.arc(256, 200, 128, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(190, 290); g.lineTo(322, 290); g.lineTo(296, 352); g.lineTo(216, 352); g.closePath(); g.fill();
    g.beginPath(); g.roundRect(212, 362, 88, 22, 10); g.fill();
    g.beginPath(); g.roundRect(226, 394, 60, 20, 10); g.fill();
    g.globalCompositeOperation = "destination-out";
    g.strokeStyle = "#000"; g.lineWidth = 9; g.lineCap = "round";
    g.beginPath(); g.moveTo(222, 300); g.lineTo(240, 230); g.lineTo(256, 262); g.lineTo(272, 230); g.lineTo(290, 300); g.stroke();
    g.globalCompositeOperation = "source-over";
  },
  // training: graduation cap
  (g) => {
    g.fillStyle = "#fff";
    g.beginPath(); g.moveTo(256, 120); g.lineTo(478, 214); g.lineTo(256, 308); g.lineTo(34, 214); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(130, 262); g.lineTo(256, 316); g.lineTo(382, 262); g.lineTo(382, 352); g.quadraticCurveTo(256, 430, 130, 352); g.closePath(); g.fill();
    g.fillRect(432, 222, 12, 120);
    g.beginPath(); g.arc(438, 352, 20, 0, Math.PI * 2); g.fill();
  },
  // talent: three people
  (g) => {
    g.fillStyle = "rgba(255,255,255,.75)";
    g.beginPath(); g.arc(118, 214, 38, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(394, 214, 38, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.roundRect(54, 268, 128, 140, 64); g.fill();
    g.beginPath(); g.roundRect(330, 268, 128, 140, 64); g.fill();
    g.fillStyle = "#fff";
    g.beginPath(); g.arc(256, 168, 52, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.roundRect(156, 240, 200, 184, 90); g.fill();
  },
  // product: cube
  (g) => {
    g.fillStyle = "rgba(255,255,255,1)";
    g.beginPath(); g.moveTo(256, 80); g.lineTo(436, 180); g.lineTo(256, 280); g.lineTo(76, 180); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,.62)";
    g.beginPath(); g.moveTo(76, 196); g.lineTo(248, 292); g.lineTo(248, 476); g.lineTo(76, 380); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,.34)";
    g.beginPath(); g.moveTo(436, 196); g.lineTo(264, 292); g.lineTo(264, 476); g.lineTo(436, 380); g.closePath(); g.fill();
  },
  // technology: cloud
  (g) => {
    g.fillStyle = "#fff";
    g.beginPath(); g.arc(160, 300, 78, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(250, 226, 104, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(352, 280, 84, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.roundRect(90, 290, 340, 100, 50); g.fill();
    g.globalCompositeOperation = "destination-out";
    g.fillStyle = "#000";
    g.beginPath(); g.moveTo(256, 250); g.lineTo(306, 312); g.lineTo(278, 312); g.lineTo(278, 372); g.lineTo(234, 372); g.lineTo(234, 312); g.lineTo(206, 312); g.closePath(); g.fill();
    g.globalCompositeOperation = "source-over";
  },
  // NexusIQ: the Q
  (g) => {
    g.fillStyle = "#fff";
    g.beginPath(); g.arc(246, 236, 160, 0, Math.PI * 2); g.arc(246, 236, 98, 0, Math.PI * 2, true); g.fill("evenodd");
    g.strokeStyle = "#fff"; g.lineWidth = 64; g.lineCap = "round";
    g.beginPath(); g.moveTo(342, 332); g.lineTo(440, 432); g.stroke();
  },
];

function sampleShape(draw, count, scale, rnd) {
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d", { willReadFrequently: true });
  draw(g);
  const data = g.getImageData(0, 0, S, S).data;
  const idx = [];
  const alp = [];
  for (let y = 0; y < S; y += 2) {
    for (let x = 0; x < S; x += 2) {
      const a = data[(y * S + x) * 4 + 3];
      if (a > 40) { idx.push(x, y); alp.push(a / 255); }
    }
  }
  const out = new Float32Array(count * 3);
  const n = alp.length;
  for (let i = 0; i < count; i++) {
    let k = Math.floor(rnd() * n);
    let tries = 0;
    while (rnd() > alp[k] && tries++ < 6) k = Math.floor(rnd() * n);
    const px = idx[k * 2] + (rnd() - 0.5) * 2;
    const py = idx[k * 2 + 1] + (rnd() - 0.5) * 2;
    out[i * 3] = (px / S - 0.5) * scale;
    out[i * 3 + 1] = -(py / S - 0.5) * scale;
    out[i * 3 + 2] = (rnd() - 0.5) * 0.7;
  }
  return out;
}

const VERT = /* glsl */ `
${SNOISE}
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aSeed;
uniform float uMorph, uTime, uScatter, uSize, uPR, uGain;
uniform vec2 uPtr;
uniform vec3 uColA, uColB;
varying vec3 vCol;
varying float vA;
void main(){
  float m = clamp(uMorph * 1.7 - aSeed.x * 0.7, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  vec3 p = mix(aFrom, aTo, m);
  float w = sin(m * 3.14159);
  vec3 n = vec3(
    snoise(vec3(aSeed.yz * 9.0, uTime * 0.35)),
    snoise(vec3(aSeed.zw * 9.0 + 3.0, uTime * 0.35)),
    snoise(vec3(aSeed.wx * 9.0 + 7.0, uTime * 0.35)));
  p += n * w * 1.7;
  p.xy += 0.05 * vec2(sin(uTime * 0.9 + aSeed.y * 40.0), cos(uTime * 0.8 + aSeed.z * 37.0));
  p.xy += normalize(p.xy + vec2(0.0001)) * uScatter * (2.0 + aSeed.w * 6.0);
  p.z += uScatter * (aSeed.y - 0.3) * 4.0;
  vec2 dp = p.xy - uPtr;
  float d = length(dp);
  p.xy += normalize(dp + vec2(0.0001)) * smoothstep(1.7, 0.0, d) * 0.8;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPR * (16.0 / -mv.z) * (0.45 + aSeed.w * 0.9) * (1.0 + w * 0.7);
  vCol = mix(uColA, uColB, aSeed.z);
  vA = (0.5 + 0.5 * aSeed.w) * (1.0 - uScatter * 0.85) * (0.85 + 0.7 * w) * uGain;
}
`;
const FRAG = /* glsl */ `
varying vec3 vCol;
varying float vA;
uniform float uWhite;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.5, 0.0, d);
  float a = core * core * vA;
  if (a < 0.01) discard;
  vec3 col = vCol + vec3(core * core * core * uWhite);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;

export default function buildMorph(ctx) {
  const { scene, gsap, small, reduce } = ctx;
  const N = small ? 9000 : 26000;
  let seed = 1234567;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const group = new THREE.Group();
  scene.add(group);

  const shapeSize = small ? 4.4 : 5.0;
  const shapes = drawers.map((d) => sampleShape(d, N, shapeSize, rnd));

  const aFrom = new Float32Array(N * 3);
  const aTo = new Float32Array(N * 3);
  const seeds = new Float32Array(N * 4);
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    aFrom[i * 3] = (Math.random() - 0.5) * 17;
    aFrom[i * 3 + 1] = (Math.random() - 0.5) * 10;
    aFrom[i * 3 + 2] = (Math.random() - 0.5) * 5;
    for (let k = 0; k < 4; k++) seeds[i * 4 + k] = Math.random();
  }
  aTo.set(shapes[0]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const fromAttr = new THREE.BufferAttribute(aFrom, 3);
  const toAttr = new THREE.BufferAttribute(aTo, 3);
  geo.setAttribute("aFrom", fromAttr);
  geo.setAttribute("aTo", toAttr);
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));

  const uniforms = {
    uMorph: { value: reduce ? 1 : 0 },
    uTime: { value: 0 },
    uScatter: { value: 0 },
    uSize: { value: small ? 2.9 : 2.5 },
    uPR: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uGain: { value: 1 },
    uWhite: { value: 0.28 },
    uPtr: { value: new THREE.Vector2(99, 99) },
    uColA: { value: new THREE.Color() },
    uColB: { value: new THREE.Color() },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  group.add(points);

  // ---- ambient dust across the stage
  const DUST = small ? 300 : 800;
  const dp = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dp[i * 3] = (Math.random() - 0.5) * 20;
    dp[i * 3 + 1] = (Math.random() - 0.5) * 11;
    dp[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.035, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ---- morph sequence
  const st = { morph: reduce ? 1 : 0 };
  let current = 0;
  let loopCall;
  const goTo = (next) => {
    fromAttr.array.set(shapes[current]);
    toAttr.array.set(shapes[next]);
    fromAttr.needsUpdate = true;
    toAttr.needsUpdate = true;
    st.morph = 0;
    current = next;
    gsap.to(st, {
      morph: 1,
      duration: next === 0 ? 2.6 : 1.9,
      ease: "power2.inOut",
      onComplete: () => {
        loopCall = gsap.delayedCall(next === shapes.length - 1 ? 3.2 : 2.3, () => goTo((current + 1) % shapes.length));
      },
    });
  };

  const lay = { pos: new THREE.Vector3(5, 0, 0), sc: 1 };
  let half = { w: 8, h: 5 };

  return {
    setColors(c) {
      const dark = isDarkTheme();
      const white = new THREE.Color(0xffffff);
      if (dark) {
        // glowing light on the dark stage
        uniforms.uColA.value.copy(c.cyan).lerp(white, 0.08);
        uniforms.uColB.value.copy(c.cyan).lerp(white, 0.45);
        uniforms.uGain.value = 1;
        uniforms.uWhite.value = 0.28;
        dustMat.color.copy(c.cyan).lerp(white, 0.5);
      } else {
        // crisp ink on the palette's light background
        uniforms.uColA.value.copy(c.ink).lerp(c.blue, 0.35);
        uniforms.uColB.value.copy(c.blue).lerp(c.cyan, 0.25);
        uniforms.uGain.value = 1.9;
        uniforms.uWhite.value = 0;
        dustMat.color.copy(c.blue);
      }
      mat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      dustMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      mat.needsUpdate = true;
      dustMat.needsUpdate = true;
    },
    layout({ w, h }, isSmall) {
      half = { w, h };
      if (isSmall) {
        lay.sc = 0.78;
        lay.pos.set(0, -0.56 * h, 0);
      } else {
        lay.sc = 1;
        lay.pos.set(0.66 * w, -0.08 * h, 0);
      }
    },
    intro(tl) {
      // dev-only: /?shape=N freezes the sculpture on one shape (used for screenshots)
      const fixed = import.meta.env.DEV ? new URLSearchParams(window.location.search).get("shape") : null;
      if (fixed !== null && shapes[+fixed]) {
        current = +fixed;
        fromAttr.array.set(shapes[current]);
        toAttr.array.set(shapes[current]);
        fromAttr.needsUpdate = true;
        toAttr.needsUpdate = true;
        st.morph = 1;
        return;
      }
      if (!tl) return;
      tl.call(() => goTo(0), null, 0);
    },
    update(dt, t, input) {
      uniforms.uTime.value = t;
      uniforms.uMorph.value = st.morph;
      uniforms.uScatter.value = Math.min(1, input.scroll * 1.4);
      group.position.set(lay.pos.x + input.x * 0.35, lay.pos.y - input.y * 0.25 + input.scroll * 3, 0);
      group.scale.setScalar(lay.sc);
      group.rotation.y = input.x * 0.25;
      group.rotation.x = input.y * 0.12;
      // cursor in the group's local space (rotation is small, so a flat mapping is accurate enough)
      uniforms.uPtr.value.set((input.x * half.w - group.position.x) / lay.sc, (-input.y * half.h - group.position.y) / lay.sc);
      dust.rotation.y = t * 0.012;
      dust.position.y = input.scroll * 2;
    },
    dispose() {
      if (loopCall) loopCall.kill();
      gsap.killTweensOf(st);
      geo.dispose();
      mat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      scene.remove(group, dust);
    },
  };
}
