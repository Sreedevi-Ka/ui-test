"use client";
import Image from "next/image";
import styles from "./LogoMarquee.module.scss";

const logos = [
  { src: "/images/logos/logo1.png", alt: "Logo 1", text: "LOGOIPSUM" },
  { src: "/images/logos/logo2.png", alt: "Logo 2", text: "Logoipsum" },
  { src: "/images/logos/logo3.png", alt: "Logo 3", text: "Logo Ipsum Plus" },
  { src: "/images/logos/logo4.png", alt: "Logo 4", text: "IPSUM" },
  { src: "/images/logos/logo5.png", alt: "Logo 5", text: "Logoipsum" },
];

export default function LogoMarquee() {
  return (
    <section className={styles.marqueeSection}>
      <div className={styles.marquee}>
        {/* First set of logos */}
        {logos.map((logo, i) => (
          <div key={`first-${i}`} className={styles.item}>
            <Image
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={60}
              className={styles.logo}
              priority={i < 2} // Prioritize first 2 images
            />
            <span className={styles.logoText}>{logo.text}</span>
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {logos.map((logo, i) => (
          <div key={`second-${i}`} className={styles.item}>
            <Image
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={60}
              className={styles.logo}
            />
            <span className={styles.logoText}>{logo.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
