import { useEffect, useRef } from "react";

// Icosahedron vertices and edges for a clean geometric node lattice.
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const FACES = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

const EDGES = (() => {
  const set = new Set();
  const list = [];
  for (const [a, b, c] of FACES) {
    for (const [u, v] of [
      [a, b],
      [b, c],
      [c, a],
    ]) {
      const key = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (!set.has(key)) {
        set.add(key);
        list.push([u, v]);
      }
    }
  }
  return list;
})();

export default function SpatialCanvas({
  wireframe = true,
  interactive = false,
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let inView = true;
    let rafId = 0;
    let rotY = 0.4;
    let rotX = 0.35;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (dragging && interactive) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        rotY += dx * 0.008;
        rotX += dy * 0.008;
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetTiltY = nx * 0.35;
      targetTiltX = -ny * 0.25;
    };

    const onPointerDown = (e) => {
      if (!interactive) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = (e) => {
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    if (interactive) {
      canvas.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const project = (v, rx, ry, w, h) => {
      // Rotate Y then X
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = v[0] * cosY - v[2] * sinY;
      const z1 = v[0] * sinY + v[2] * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = v[1] * cosX - z1 * sinX;
      const z2 = v[1] * sinX + z1 * cosX;

      const radius = Math.min(w, h) * 0.34;
      const perspective = 3.2 / (3.2 - z2);
      return {
        x: w / 2 + x1 * radius * perspective,
        y: h / 2 + y2 * radius * perspective,
        z: z2,
      };
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (!reducedMotion && !dragging && inView) {
        rotY += 0.0045;
        rotX += 0.0018;
      }

      const rx = rotX + targetTiltX;
      const ry = rotY + targetTiltY;
      const pts = RAW_VERTS.map((v) => project(v, rx, ry, w, h));

      // Solid shaded faces when wireframe is off
      if (!wireframe) {
        const sortedFaces = FACES.map((face) => {
          const avgZ =
            (pts[face[0]].z + pts[face[1]].z + pts[face[2]].z) / 3;
          return { face, avgZ };
        }).sort((a, b) => a.avgZ - b.avgZ);

        for (const { face, avgZ } of sortedFaces) {
          const p0 = pts[face[0]];
          const p1 = pts[face[1]];
          const p2 = pts[face[2]];
          const shade = Math.max(0.12, Math.min(0.85, (avgZ + 1) * 0.42));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();
          ctx.fillStyle = `rgba(217, 130, 75, ${shade * 0.42})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(240, 180, 138, ${0.22 + shade * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      } else {
        // Wireframe edges
        for (const [u, v] of EDGES) {
          const p0 = pts[u];
          const p1 = pts[v];
          const depth = (p0.z + p1.z) * 0.5;
          const alpha = Math.max(0.15, Math.min(0.75, 0.4 + depth * 0.32));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(240, 180, 138, ${alpha})`;
          ctx.lineWidth = depth > 0.2 ? 1.35 : 0.9;
          ctx.stroke();
        }
      }

      // Glowing nodes (copper + oxidized sage signal nodes)
      pts.forEach((p, idx) => {
        const isSage = idx % 4 === 0;
        const radius = p.z > 0 ? 3.2 : 2.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isSage ? "#5DA38E" : "#F0B48A";
        ctx.fill();
      });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (interactive) {
        canvas.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [wireframe, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${interactive ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"} ${className}`}
    />
  );
}
