"use client";
import styles from "./Footer.module.scss";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brandRow}>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
        <div className={styles.logoItem}>
          <div className={styles.logoIcon}>+</div>
          <span>Logoipsum</span>
        </div>
      </div>

      <div className={styles.meta}>
        <div className={styles.social}>
          <a aria-label="instagram" href="#">
            <FaInstagram />
          </a>
          <a aria-label="facebook" href="#">
            <FaFacebookF />
          </a>
          <a aria-label="linkedin" href="#">
            <FaLinkedinIn />
          </a>
        </div>
        <p className={styles.middleText}>Lorem Ipsum Lorem Ipsum</p>
        <p className={styles.copyright}>© Techwanilab copyrights</p>
      </div>
    </footer>
  );
}
