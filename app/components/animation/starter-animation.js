import { useEffect, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

import styles from "./styles.module.scss";
import bobyanlogo from "../../assets/bobyanlogo.png"
import Image from 'next/image';

const ROCKET_TIMER = 3000;

const StarterAnimation = () => {
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setIsComplete(true)
        }, ROCKET_TIMER)
    }, []);

    return (
        <div className={`${styles["animation-frame"]} ${isComplete ? styles["logo-animation"] : styles["rocket-animation"]}`}>
            {/* <iframe className={styles["animation-rocket"]} src="https://lottie.host/embed/a72bc2e8-65f1-4088-b193-8408aa3f29ee/0cMs4QyzOQ.lottie"></iframe> */}

            {!isComplete ? (
                <DotLottieReact
                    src="https://lottie.host/a72bc2e8-65f1-4088-b193-8408aa3f29ee/0cMs4QyzOQ.lottie"
                    // loop
                    autoplay
                    className={styles["animation-rocket"]}
                />
            ) : (
                <Image src={bobyanlogo} alt='Bobyan Delivery' />
            )}
        </div>
    )
}

export default StarterAnimation