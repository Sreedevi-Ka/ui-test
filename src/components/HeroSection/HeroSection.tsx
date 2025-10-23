"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./HeroSection.module.scss";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const ring1Ref = useRef<HTMLDivElement | null>(null);
  const ring2Ref = useRef<HTMLDivElement | null>(null);
  const ring3Ref = useRef<HTMLDivElement | null>(null);
  const ring4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Main title animation with staggered sequence
    const tl = gsap.timeline();
    tl.fromTo(
      titleRef.current,
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }
    )
      .fromTo(
        descRef.current,
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        ctaRef.current,
        { scale: 0.9, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(1.4)" },
        "-=0.4"
      );

    // Background circles animation - appearing sequentially from smaller to larger
    const circlesTl = gsap.timeline({ delay: 0.5 });
    circlesTl
      .fromTo(
        ring1Ref.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" }
      )
      .fromTo(
        ring2Ref.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        ring3Ref.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        ring4Ref.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );
  }, []);

  // Parallax mouse movement effect
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const mouseX = e.clientX - window.innerWidth / 2;
      const mouseY = e.clientY - window.innerHeight / 2;

      // Inner circles move faster than outer circles
      if (ring1Ref.current) {
        gsap.to(ring1Ref.current, {
          x: mouseX * 0.1,
          y: mouseY * 0.1,
          duration: 0.6,
          ease: "power3.out",
        });
      }
      if (ring2Ref.current) {
        gsap.to(ring2Ref.current, {
          x: mouseX * 0.08,
          y: mouseY * 0.08,
          duration: 0.8,
          ease: "power3.out",
        });
      }
      if (ring3Ref.current) {
        gsap.to(ring3Ref.current, {
          x: mouseX * 0.06,
          y: mouseY * 0.06,
          duration: 1,
          ease: "power3.out",
        });
      }
      if (ring4Ref.current) {
        gsap.to(ring4Ref.current, {
          x: mouseX * 0.04,
          y: mouseY * 0.04,
          duration: 1.2,
          ease: "power3.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.gradientBackground}>
        <div ref={ring1Ref} className={styles.ring1}></div>
        <div ref={ring2Ref} className={styles.ring2}></div>
        <div ref={ring3Ref} className={styles.ring3}></div>
        <div ref={ring4Ref} className={styles.ring4}></div>
      </div>

      <div className={styles.content}>
        <h1 ref={titleRef} className={styles.title}>
          Smarter Solutions Powered by AI
        </h1>

        <p ref={descRef} className={styles.subtitle}>
          Streamline operations, reduce costs, and scale effortlessly with our
          AI-driven tools
        </p>

        <button
          ref={ctaRef}
          className={styles.cta}
          aria-label="Start a new AI project">
          Start A Project →
        </button>
      </div>
    </section>
  );
}
