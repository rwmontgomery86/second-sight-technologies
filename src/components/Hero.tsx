"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PointerEvent } from "react";
import { Arrow } from "@/components/Arrow";
import { trackEvent } from "@/lib/analytics";

const reveal = {
  hidden: { opacity: 1, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const lensX = useMotionValue(0);
  const lensY = useMotionValue(0);
  const springX = useSpring(lensX, { stiffness: 120, damping: 22 });
  const springY = useSpring(lensY, { stiffness: 120, damping: 22 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    lensX.set(x * 18);
    lensY.set(y * 18);
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <motion.p
          className="eyebrow hero__eyebrow"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          Independent product studio · Web + iOS
        </motion.p>
        <motion.h1
          id="hero-title"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>Second Sight</span>
          <span>Technologies</span>
        </motion.h1>
        <motion.div
          className="hero__statement"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>Digital products, clearly imagined.</p>
          <p className="hero__support">
            We design and build web apps, iOS apps, and useful custom tools for small businesses with real work to do.
          </p>
        </motion.div>
        <motion.div
          className="hero__actions"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            className="button button--primary"
            href="#contact"
            onClick={() => trackEvent("cta_start_project", { location: "hero" })}
          >
            Start a project <Arrow />
          </a>
          <a className="button button--secondary" href="#work">
            Selected work <Arrow direction="down" />
          </a>
        </motion.div>
        <div className="hero__coordinates" aria-hidden="true">
          <span>GRID: 12 COL</span>
          <span>GUTTER: 24PX</span>
          <span>ORIGIN: SST / 01</span>
        </div>
      </div>

      <motion.div
        className="hero__visual"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          lensX.set(0);
          lensY.set(0);
        }}
        initial={{ opacity: 1, scale: 0.995 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Image
          src="/images/workshop-hero.jpg"
          alt="Sunlit workshop table with optical lenses, drafting tools, and technical drawings"
          fill
          priority
          sizes="(min-width: 1100px) 55vw, 100vw"
          className="hero__image"
        />
        <div className="hero-grid" aria-hidden="true" />
        <motion.div
          className="hero-lens"
          style={{ x: springX, y: springY }}
          aria-hidden="true"
        >
          <div className="hero-lens__image" />
          <span className="hero-lens__ring hero-lens__ring--inner" />
          <span className="hero-lens__cross hero-lens__cross--x" />
          <span className="hero-lens__cross hero-lens__cross--y" />
          <span className="hero-lens__target" />
        </motion.div>
        <div className="calibration calibration--focus" aria-hidden="true">
          <strong>FOCUS</strong>
          <span>CLARITY THROUGH</span>
          <span>CRAFT + CODE</span>
        </div>
        <div className="calibration calibration--lens" aria-hidden="true">
          <span>RADIUS: 1200</span>
          <span>DIAMETER: 2400</span>
          <span>LENS: 01</span>
        </div>
        <div className="calibration calibration--alignment" aria-hidden="true">
          <strong>ALIGNMENT</strong>
          <span>STRATEGY MEETS</span>
          <span>EXECUTION</span>
        </div>
      </motion.div>
    </section>
  );
}
