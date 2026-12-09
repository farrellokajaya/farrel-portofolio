"use client";

import { Fragment, useEffect, useRef, type ReactNode } from "react";

import type { NavigationSectionId } from "@/data/navigation";

export type StackItem = Readonly<{
  id: NavigationSectionId;
  content: ReactNode;
}>;

type SectionStackProps = Readonly<{
  items: readonly StackItem[];
}>;

const TOP_GAP = 96;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function SectionStack({ items }: SectionStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const anchors = Array.from(
      root.querySelectorAll<HTMLElement>("[data-stack-anchor]"),
    );
    const panels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-stack-panel]"),
    );
    const surfaces = Array.from(
      root.querySelectorAll<HTMLElement>("[data-stack-surface]"),
    );
    const media = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
    );

    let frame: number | null = null;
    let starts: number[] = [];
    let viewport = window.innerHeight;
    let smoothY = window.scrollY;
    let keyboardMode = false;

    const draw = () => {
      frame = null;
      if (!media.matches || keyboardMode) return;

      const distance = window.scrollY - smoothY;
      smoothY = Math.abs(distance) < 0.5
        ? window.scrollY
        : smoothY + distance * 0.22;

      const range = Math.max(1, viewport - TOP_GAP);

      surfaces.forEach((surface, index) => {
        const entered = index === 0
          ? 1
          : clamp((smoothY + viewport - starts[index]) / range);

        const depth = Math.min(
          3,
          starts.slice(index + 1).reduce(
            (total, start) =>
              total + clamp((smoothY + viewport - start) / range),
            0,
          ),
        );

        const blur = (1 - entered) * 3 + depth * 0.65;

        surface.style.setProperty(
          "--stack-y",
          `${(1 - entered) * 64 - depth * 22}px`,
        );
        surface.style.setProperty(
          "--stack-rotate",
          `${-(1 - entered) * 8 + depth * 2}deg`,
        );
        surface.style.setProperty(
          "--stack-scale",
          String(0.96 + entered * 0.04 - depth * 0.035),
        );
        surface.style.setProperty(
          "--stack-filter",
          blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`,
        );
        surface.style.setProperty("--stack-dim", String(depth * 0.07));
      });

      if (Math.abs(window.scrollY - smoothY) >= 0.5) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const schedule = () => {
      if (media.matches && !keyboardMode && frame === null) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const measure = () => {
      if (!media.matches || keyboardMode) return;

      viewport = window.innerHeight;
      starts = anchors.map(
        (anchor) => anchor.getBoundingClientRect().top + window.scrollY,
      );
      const heights = panels.map((panel) => panel.offsetHeight);

      panels.forEach((panel, index) => {
        panel.style.setProperty(
          "--stack-top",
          `${Math.min(TOP_GAP, viewport - heights[index] - 24)}px`,
        );
      });

      smoothY = window.scrollY;
      schedule();
    };

    const syncMode = () => {
      if (media.matches && !keyboardMode) {
        root.dataset.stackActive = "true";
        measure();
      } else {
        delete root.dataset.stackActive;
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        keyboardMode = true;
        syncMode();
      }
    };

    const resumePointerMode = () => {
      if (keyboardMode) {
        keyboardMode = false;
        syncMode();
      }
    };

    const observer = new ResizeObserver(measure);
    panels.forEach((panel) => observer.observe(panel));

    media.addEventListener("change", syncMode);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", resumePointerMode);
    window.addEventListener("wheel", resumePointerMode, { passive: true });
    window.addEventListener("touchstart", resumePointerMode, { passive: true });

    syncMode();

    return () => {
      observer.disconnect();
      media.removeEventListener("change", syncMode);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", resumePointerMode);
      window.removeEventListener("wheel", resumePointerMode);
      window.removeEventListener("touchstart", resumePointerMode);


      if (frame !== null) window.cancelAnimationFrame(frame);
      delete root.dataset.stackActive;
    };
  }, [items]);

  return (
    <div ref={rootRef} className="section-stack">
      {items.map((item, index) => (
        <Fragment key={item.id}>
          <div
            id={item.id}
            data-stack-anchor
            className="stack-anchor"
          />

          <section
            data-stack-panel
            className="stack-panel"
            style={{ zIndex: index + 1 }}
          >
            <div data-stack-surface className="stack-surface">
              {item.content}
              <div aria-hidden="true" className="stack-shade" />
            </div>
          </section>
        </Fragment>
      ))}
    </div>
  );
}