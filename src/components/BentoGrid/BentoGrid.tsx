"use client";
import Image from "next/image";
import styles from "./BentoGrid.module.scss";

const items = [
  { id: 1, alt: "logo 1", src: "/images/logos/logo1.png", text: "LOGOIPSUM" },
  { id: 2, alt: "logo 2", src: "/images/logos/logo2.png", text: "Logoipsum", subtext: "LOGOIPSUM", large: true },
  { id: 3, alt: "logo 3", src: "/images/logos/logo3.png", text: "Logo Ipsum Plus" },
  { id: 4, alt: "logo 4", src: "/images/logos/logo4.png", text: "IPSUM", subtext: "LOGOIPSUM" },
  { id: 5, alt: "logo 5", src: "/images/logos/logo5.png", text: "Logoipsum", subtext: "LOGOIPSUM" },
];

export default function BentoGrid() {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <div key={item.id} className={`${styles.card} ${item.large ? styles.large : ''}`} tabIndex={0}>
          <Image
            src={item.src}
            alt={item.alt}
            width={60}
            height={60}
            style={{ objectFit: "contain" }}
          />
          <div className={styles.textContent}>
            <div className={styles.mainText}>{item.text}</div>
            {item.subtext && <div className={styles.subText}>{item.subtext}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
