"use client";
import { RefObject } from "react";
import styles from "./ScrollRevealSection.module.scss";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ScrollRevealSection() {
  const ref: RefObject<HTMLElement | null> = useScrollReveal("visible", 0.1);

  return (
    <section ref={ref} className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          We build cutting-edge AI solutions that help businesses{" "}
          <span className={styles.highlight}>automate</span> processes, gain
          insights, and deliver smarter experiences.
        </h2>
        <p className={styles.paragraph}>
          Whether you&apos;re looking to streamline operations, personalize
          customer journeys, or leverage predictive analytics, our AI-powered
          tools are designed to drive growth and innovation.
        </p>
      </div>
    </section>
  );
}
