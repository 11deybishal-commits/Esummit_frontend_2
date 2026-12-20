"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./SponsorsPage.module.css";

export function GarageAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const floodY = useTransform(scrollY, [0, 1400], [0, 68]);
  const floorY = useTransform(scrollY, [0, 1400], [0, -34]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = 0;
    const pointer = { x: 0, y: 0 };
    const drift = { x: 0, y: 0 };
    const motes = Array.from({ length: 32 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.006 + Math.random() * 0.011,
      size: 0.5 + Math.random() * 0.6,
      warm: index % 4 === 0,
    }));

    function resize() {
      if (!canvas || !context) return;
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(time: number) {
      if (!context) return;
      const delta = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
      previous = time;
      context.clearRect(0, 0, width, height);
      drift.x += (pointer.x - drift.x) * 0.025;
      drift.y += (pointer.y - drift.y) * 0.025;

      for (const mote of motes) {
        mote.y = (mote.y - delta * mote.speed + 1) % 1;
        context.fillStyle = mote.warm ? "rgba(255,69,0,0.3)" : "rgba(244,239,230,0.18)";
        context.beginPath();
        context.arc(
          mote.x * width + drift.x * (mote.warm ? 12 : 6),
          mote.y * height + drift.y * 8,
          mote.size,
          0,
          Math.PI * 2
        );
        context.fill();
      }
      frame = requestAnimationFrame(draw);
    }

    function sync() {
      if (!context) return;
      cancelAnimationFrame(frame);
      previous = 0;
      if (!document.hidden && !motionQuery.matches) {
        frame = requestAnimationFrame(draw);
      } else {
        context.clearRect(0, 0, width, height);
      }
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || width === 0 || height === 0) return;
      pointer.x = event.clientX / width - 0.5;
      pointer.y = event.clientY / height - 0.5;
    }

    resize();
    sync();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motionQuery.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className={styles.atmosphere} aria-hidden="true">
      <motion.div
        className={styles.floodParallax}
        style={shouldReduceMotion ? undefined : { y: floodY }}
      >
        <div className={styles.floodLeft} />
        <div className={styles.floodRight} />
      </motion.div>

      <motion.div
        className={styles.floorParallax}
        style={shouldReduceMotion ? undefined : { y: floorY }}
      >
        <div className={styles.floor} />
      </motion.div>

      <svg className={styles.grain} width="100%" height="100%">
        <filter id="sponsor-metal-grain">
          <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sponsor-metal-grain)" opacity=".035" />
      </svg>

      <canvas ref={canvasRef} className={styles.dust} />
    </div>
  );
}
