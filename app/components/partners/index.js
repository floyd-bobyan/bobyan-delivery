import { useEffect, useState } from 'react';
import Image from 'next/image';

import styles from './styles.module.scss';
import keeta from "../../assets/clients/keeta.png"
import talabat from "../../assets/clients/talabat.png"
import jahez from "../../assets/clients/jahez.png"
import ninja from "../../assets/clients/ninja.png"
import { PartnerContents } from './content';

const PartnersSection = ({ language }) => {
    const [contents, setContents] = useState(null)

    const partners = [
        { id: 1, src: keeta, alt: 'Keeta Logo' },
        { id: 2, src: talabat, alt: 'Talabat Logo' },
        { id: 3, src: jahez, alt: 'Jahez Logo' },
        { id: 4, src: ninja, alt: 'Ninja Logo' },
    ];

    const loopLogos = [
        ...partners, 
        ...partners, 
        ...partners, 
        ...partners,
        ...partners, 
        ...partners, 
        ...partners, 
        ...partners,
    ];

    useEffect(() => {
        setContents(PartnerContents[language])
    }, [language])

    return (
        <div className={styles["partners-section"]}>
            <div className={styles["section-title"]}>{contents?.title}</div>
            <div className={styles['partner-slider']}>
                <div className={styles['partner-track']}>
                    {loopLogos.map((partner) => (
                        <Image key={`${partner.id}-${Math.random()}`} src={partner.src} alt={partner.alt} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PartnersSection