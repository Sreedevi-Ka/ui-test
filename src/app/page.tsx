import BentoGrid from "@/components/BentoGrid/BentoGrid";
import Footer from "@/components/Footer/Footer";
import HeroSection from "@/components/HeroSection/HeroSection";
import LogoMarquee from "@/components/LogoMarquee/LogoMarquee";
import ScrollRevealSection from "@/components/ScrollRevealSection/ScrollRevealSection";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className={styles.contentSection}>
        <ScrollRevealSection />
        <BentoGrid />
      </div>
      <LogoMarquee />
      <Footer />
    </>
  );
}
