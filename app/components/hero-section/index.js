import { useEffect, useState } from "react";

import styles from "./styles.module.scss";
import bobyanrider from "../../assets/bobyanrider.png";
import Image from "next/image";
import { HeroSectionContents } from "./content";

const HeroSection = ({ language }) => {
    const [contents, setContents] = useState(null)

    useEffect(() => {
        setContents(HeroSectionContents[language])
    }, [language])

    return (
        <div className={`${styles["section-main"]} ${styles[language]}`} id="#home">
            <div className={styles["text-section"]}>
                <div className={styles["title-1"]}>{contents?.title1}</div>
                <div className={styles["title-2"]}>{contents?.title2}</div>
                <div className={styles["description"]}>{contents?.description}</div>
                <div className={styles["highlight-text"]}>{contents?.highlight}</div>
                <div className={styles["buttons-container"]}>
                    <div className={`${styles["button"]} ${styles["rider-button"]}`}>{contents?.buttons?.rider}</div>
                    <div className={`${styles["button"]} ${styles["partner-button"]}`}>{contents?.buttons?.partner}</div>
                </div>
                <div className={styles["stats-container"]}>
                    <div className={styles["stats-wrapper"]}>
                        <div className={styles["count"]}>{contents?.stats?.riders?.number}+</div>
                        <div className={styles["stat-description"]}>{contents?.stats?.riders?.description}</div>
                    </div>
                    <div className={styles["stats-wrapper"]}>
                        <div className={styles["count"]}>{contents?.stats?.clients?.number}</div>
                        <div className={styles["stat-description"]}>{contents?.stats?.clients?.description}</div>
                    </div>
                </div>
            </div>
            <div className={styles["image-section"]}>
                <Image alt="Bobyan Delivery Rider" src={bobyanrider} />
            </div>
        </div>
    )
}

export default HeroSection