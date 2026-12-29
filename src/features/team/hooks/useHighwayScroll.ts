import { useEffect, type RefObject } from "react";

export function useHighwayScroll(highwaySectionRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const highwayEl = highwaySectionRef.current;
    if (!highwayEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const revealTargets = Array.from(
      highwayEl.querySelectorAll<HTMLElement>("[data-side-row]"),
    );

    if (motionQuery.matches) {
      revealTargets.forEach((el) => {
        el.dataset.revealed = "true";
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    revealTargets.forEach((el) => io.observe(el));

    const updateCarMotion = () => {
      rafId = 0;
      if (!highwayEl) return;
      const rect = highwayEl.getBoundingClientRect();
      const totalTravel = Math.max(1, rect.height - window.innerHeight * 0.4);
      const progress = Math.min(
        1,
        Math.max(0, (-rect.top + window.innerHeight * 0.35) / totalTravel),
      );
      const swayPx = Math.sin(progress * Math.PI * 10) * 6;
      const steerDeg = Math.cos(progress * Math.PI * 10) * 3.2;
      const roadShift = -(window.scrollY * 0.55);

      highwayEl.style.setProperty("--car-sway-x", `${swayPx.toFixed(2)}px`);
      highwayEl.style.setProperty("--car-steer", `${steerDeg.toFixed(2)}deg`);
      highwayEl.style.setProperty("--road-shift", `${roadShift.toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateCarMotion);
    };

    updateCarMotion();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [highwaySectionRef]);
}
