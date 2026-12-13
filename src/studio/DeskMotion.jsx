import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause } from "@phosphor-icons/react/dist/csr/Pause";
import { Play } from "@phosphor-icons/react/dist/csr/Play";
import { drawDesk, layer } from "./deskFrames.js";

const preference = "(prefers-reduced-motion: reduce)";
function watchPreference(change) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}
const prefersStill = () => window.matchMedia(preference).matches;
const serverPreference = () => null;
const full = (v, max) => (v / max) * 100 + "%";
const position = {
  left: full(layer.x, 680),
  top: full(layer.y, 274),
  width: full(layer.width, 680),
  height: full(layer.height, 274),
};

export function DeskMotion({ preview }) {
  const canvas = useRef(null);
  const elapsed = useRef(0);
  const covered = useRef(false);
  const reduced = useSyncExternalStore(
    watchPreference,
    prefersStill,
    serverPreference,
  );
  const [choice, choose] = useState(null);
  const playing =
    choice?.preference === reduced ? choice.playing : reduced === false;
  const still = reduced && !playing;
  useEffect(() => {
    const surface = canvas.current;
    const desk = surface.parentElement.querySelector("img.desk");
    if (still || reduced === null) return;
    let stop;
    function start() {
      if (stop || !desk.naturalWidth) return;
      const ctx = surface.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(2, 0, 0, 2, -2 * layer.x, -2 * layer.y);
      let raf = 0,
        last = null,
        visible = true;
      function paint() {
        drawDesk(ctx, desk, elapsed.current, covered.current);
      }
      // Keep code off the screen until the outgoing project has faded away.
      let reveal;
      if (preview || reduced) covered.current = preview;
      else if (covered.current) {
        reveal = setTimeout(() => {
          covered.current = false;
          paint();
        }, 200);
      }
      function tick(now) {
        if (last === null) last = now;
        const delta = now - last;
        if (delta >= 1000 / 30 - 1) {
          elapsed.current += Math.min(delta, 100) / 1000;
          last = now;
          paint();
        }
        raf = requestAnimationFrame(tick);
      }
      function sync() {
        cancelAnimationFrame(raf);
        last = null;
        if (playing && visible && !document.hidden)
          raf = requestAnimationFrame(tick);
      }
      const observer =
        typeof IntersectionObserver === "function"
          ? new IntersectionObserver(([entry]) => {
              visible = entry.isIntersecting;
              sync();
            })
          : null;
      observer?.observe(desk);
      document.addEventListener("visibilitychange", sync);
      paint();
      sync();
      stop = () => {
        clearTimeout(reveal);
        observer?.takeRecords();
        observer?.disconnect();
        document.removeEventListener("visibilitychange", sync);
        cancelAnimationFrame(raf);
      };
    }
    if (desk.complete) start();
    else desk.addEventListener("load", start);
    return () => {
      desk.removeEventListener("load", start);
      stop?.();
    };
  }, [playing, preview, reduced, still]);
  const label = playing ? "Pause animation" : "Play animation";
  return (
    <>
      <canvas
        ref={canvas}
        className="desk-motion"
        hidden={still || reduced === null}
        width={layer.width * 2}
        height={layer.height * 2}
        style={position}
        aria-hidden="true"
      />
      {reduced !== null && (
        <button
          type="button"
          className="motion-toggle"
          title={label}
          aria-label={label}
          onClick={() => choose({ preference: reduced, playing: !playing })}
        >
          {playing ? (
            <Pause weight="fill" aria-hidden="true" />
          ) : (
            <Play weight="fill" aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
}
