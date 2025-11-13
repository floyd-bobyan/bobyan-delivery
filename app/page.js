"use client";
import { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import StarterAnimation from "./components/animation/starter-animation";
import Header from "./components/header";
import HeroSection from "./components/hero-section";
import PartnersSection from "./components/partners";
import AboutUs from "./components/about-us";

const ANIMATION_DURATION = 5000;

export default function Home() {
  const [showAnimation, setShowAnimation] = useState(true)
  const [pageLanguage, setPageLanuage] = useState("EN")

  useEffect(() => {
    setShowAnimation(true)

    setTimeout(() => {
      setShowAnimation(false)
    }, ANIMATION_DURATION)
  }, [])

  return (
    <div className={styles.page}>
      {showAnimation && <StarterAnimation />}
      {!showAnimation && (
        <>
          <Header language={pageLanguage} setLanguage={setPageLanuage} />
          <HeroSection language={pageLanguage} />
          <PartnersSection language={pageLanguage} />
          <AboutUs language={pageLanguage} />
        </>
      )}
    </div>
  );
}
