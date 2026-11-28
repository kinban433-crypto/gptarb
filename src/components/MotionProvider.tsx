"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/i18n/LocaleProvider";

/**
 * One Lenis instance, one GSAP ticker, ScrollTrigger for reveals/counters.
 * Every animated property is transform or opacity — no layout, no paint,
 * no WebGL. Safe on Intel Iris Plus integrated graphics.
 *
 * GSAP is booted on a double animation frame so it never mutates SSR markup
 * while React is still hydrating (which would log a hydration mismatch).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.classList.add("is-revealed");
      });
      return;
    }

    let cancelled = false;
    let ctx: gsap.Context | undefined;
    let tick: ((time: number) => void) | undefined;
    let firstFrame = 0;
    let secondFrame = 0;

    function boot() {
      if (cancelled) return;
      const lenis = new Lenis({
        lerp: 0.11,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.15,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", () => ScrollTrigger.update());

      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-hero-in]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.07, ease: "power3.out", delay: 0.05 }
        );

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              onComplete: () => el.classList.add("is-revealed"),
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count ?? 0);
          const proxy = { value: 0 };
          gsap.to(proxy, {
            value: target,
            duration: 1.35,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(proxy.value));
            },
          });
        });
      });

      ScrollTrigger.refresh();
    }

    // Boot only after the document has loaded — by then React has finished
    // hydrating, so GSAP's inline styles cannot trigger a hydration warning.
    let bootTimer = 0;
    let idleId = 0;
    const start = () => {
      // Idle time after load guarantees React's hydration pass has finished.
      const run = () => {
        secondFrame = window.requestAnimationFrame(boot);
      };
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(run, { timeout: 1500 });
      } else {
        bootTimer = window.setTimeout(run, 800);
      }
    };
    if (document.readyState === "complete") {
      firstFrame = window.requestAnimationFrame(start);
    } else {
      window.addEventListener("load", start, { once: true });
    }

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);

    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
      else target.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelled = true;
      window.clearTimeout(bootTimer);
      if (idleId && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.removeEventListener("load", start);
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onAnchorClick);
      ctx?.revert();
      if (tick) gsap.ticker.remove(tick);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Locale swaps change text length and therefore trigger positions.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [locale]);

  return <>{children}</>;
}
