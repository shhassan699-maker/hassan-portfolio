"use client";
import { useEffect, useRef } from "react";

// One delegated, frame-throttled pointer listener drives three effects on fine
// pointers (mouse / trackpad):
// - [data-spotlight]: a soft glow follows the pointer (CSS --spot-x/--spot-y).
// - [data-magnetic]: the control leans toward the pointer (CSS --mx/--my).
// - [data-tilt]: the card tilts in 3D toward the pointer (CSS --rx/--ry).
// - .cursor-lens: a spring-lagged ring that trails the pointer and
//   expands on interactive elements. The system cursor is never hidden.
// Magnetic, tilt, and the lens are movement, so reduced motion skips them.
const MAGNET_STRENGTH = 0.22;
const MAGNET_LIMIT = 7;
const TILT_LIMIT = 5;
const LENS_FOLLOW = 0.2;
const INTERACTIVE = "a[href], button, [role='button'], input, select, textarea";

export default function PointerEffects() {
  const lens = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches) return;
    let frame = 0;
    let latest: PointerEvent | null = null;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    // The lens eases from its current point toward the pointer each frame.
    let lensFrame = 0;
    const lensAt = { x: 0, y: 0 };
    const lensTo = { x: 0, y: 0 };
    const ring = lens.current;
    const glide = () => {
      lensAt.x += (lensTo.x - lensAt.x) * LENS_FOLLOW;
      lensAt.y += (lensTo.y - lensAt.y) * LENS_FOLLOW;
      ring?.style.setProperty(
        "transform",
        `translate3d(${lensAt.x}px, ${lensAt.y}px, 0)`,
      );
      lensFrame =
        Math.abs(lensTo.x - lensAt.x) + Math.abs(lensTo.y - lensAt.y) > 0.2
          ? requestAnimationFrame(glide)
          : 0;
    };

    const clamp = (value: number, limit: number) =>
      Math.max(-limit, Math.min(limit, value));
    const release = (element: HTMLElement | null, ...properties: string[]) => {
      properties.forEach((property) => element?.style.removeProperty(property));
    };

    const update = () => {
      frame = 0;
      const event = latest;
      const target = event?.target instanceof Element ? event.target : null;
      const moving = !reducedMotion.matches;

      if (ring) {
        if (event && moving) {
          lensTo.x = event.clientX;
          lensTo.y = event.clientY;
          // Appear at the pointer rather than gliding in from a corner.
          if (ring.dataset.visible !== "true") Object.assign(lensAt, lensTo);
          ring.dataset.visible = "true";
          ring.dataset.state = target?.closest(INTERACTIVE) ? "active" : "";
          if (!lensFrame) lensFrame = requestAnimationFrame(glide);
        } else ring.dataset.visible = "false";
      }

      const spot = target?.closest<HTMLElement>("[data-spotlight]");
      if (event && spot) {
        const bounds = spot.getBoundingClientRect();
        spot.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
        spot.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
      }

      const nextMagnet = moving
        ? (target?.closest<HTMLElement>("[data-magnetic]") ?? null)
        : null;
      if (nextMagnet !== magnet) release(magnet, "--mx", "--my");
      magnet = nextMagnet;
      if (event && magnet) {
        const bounds = magnet.getBoundingClientRect();
        const x = event.clientX - (bounds.left + bounds.width / 2);
        const y = event.clientY - (bounds.top + bounds.height / 2);
        magnet.style.setProperty(
          "--mx",
          `${clamp(x * MAGNET_STRENGTH, MAGNET_LIMIT)}px`,
        );
        magnet.style.setProperty(
          "--my",
          `${clamp(y * MAGNET_STRENGTH, MAGNET_LIMIT)}px`,
        );
      }

      const nextTilt = moving
        ? (target?.closest<HTMLElement>("[data-tilt]") ?? null)
        : null;
      if (nextTilt !== tilt) release(tilt, "--rx", "--ry");
      tilt = nextTilt;
      if (event && tilt) {
        const bounds = tilt.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        tilt.style.setProperty(
          "--rx",
          `${(-y * TILT_LIMIT * 2).toFixed(2)}deg`,
        );
        tilt.style.setProperty("--ry", `${(x * TILT_LIMIT * 2).toFixed(2)}deg`);
      }
    };

    const move = (event: PointerEvent) => {
      latest = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const press = (event: PointerEvent) => {
      if (ring) ring.dataset.pressed = String(event.type === "pointerdown");
    };
    const reset = () => {
      latest = null;
      if (ring) ring.dataset.visible = "false";
      release(magnet, "--mx", "--my");
      release(tilt, "--rx", "--ry");
      magnet = tilt = null;
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    document.addEventListener("pointerup", press, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    reducedMotion.addEventListener("change", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", press);
      cancelAnimationFrame(lensFrame);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      reducedMotion.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
      reset();
    };
  }, []);
  return <div ref={lens} className="cursor-lens" aria-hidden="true" />;
}
