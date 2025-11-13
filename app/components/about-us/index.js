import { useEffect, useState } from 'react';
import Image from 'next/image';

import styles from './styles.module.scss';
import bobyan from "../../assets/bobyan-about-us.png"
import { AboutUsContents } from './content';

const AboutUs = ({ language }) => {
    const [contents, setContents] = useState(null)

    useEffect(() => {
        setContents(AboutUsContents[language])
    }, [language])

    return (
        <div className={styles["section-main"]} id='about'>
            <div className={styles["logo-container"]}>
                <Image alt='BOBYAN DELIVERY' src={bobyan} />
            </div>
            <div className={styles["paragraph"]}>{contents?.para1}</div>
            <div className={styles["paragraph"]}>{contents?.para2}</div>
        </div>
    )
}

export default AboutUs