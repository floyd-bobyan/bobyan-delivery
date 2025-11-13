import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Dropdown, message, Space } from 'antd';
import { FaBars, FaCaretDown } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

import styles from "./styles.module.scss"
import LanguageOptions from '@/app/variables';
import { HeaderData } from './content';
import bobyanlogo from "../../assets/bobyanlogo.png"

const Header = ({ language, setLanguage }) => {
    const [contents, setContents] = useState([])
    const [showMobileMenu, setShowMobileMenu] = useState(false)

    const handleChangeLanguage = ({ key }) => {
        setLanguage(key)
    }

    const handleMobileMenu = () => {
        setShowMobileMenu(!showMobileMenu)
    }

    useEffect(() => {
        const componentDetails = HeaderData[language]
        setContents(componentDetails)
    }, [language])

    return (
        <div className={styles["header-main"]}>
            <div className={styles["logo-section"]}>
                <Image alt='BOBYAN DELIVERY LOGO' src={bobyanlogo} />
            </div>
            <div className={styles["menu-section"]}>
                <div className={`${styles["desktop-menu"]} ${styles["nav-list"]}`}>
                    {contents?.map((menu) => {
                        return (
                            <Link className={styles["nav-menu"]} href={menu?.url} key={menu?.key}>{menu?.name}</Link>
                        )
                    })}
                </div>
                {showMobileMenu && (
                    <div className={`${styles["mobile-menu"]} ${styles["nav-list"]}`}>
                        {contents?.map((menu) => {
                            return (
                                <Link className={styles["nav-menu"]} href={menu?.url} key={menu?.key} onClick={handleMobileMenu}>{menu?.name}</Link>
                            )
                        })}
                    </div>
                )}
            </div>
            <div className={styles["lang-section"]}>
                <div className={styles["lang-dropdown-container"]}>
                    <Dropdown menu={{ items: LanguageOptions, onClick: handleChangeLanguage }}>
                        <a onClick={(e) => e.preventDefault()}>
                            <Space>
                                {language}
                                <FaCaretDown />
                            </Space>
                        </a>
                    </Dropdown>
                </div>

                <div className={styles["mobile-bar"]} onClick={handleMobileMenu}>
                    {!showMobileMenu ? <FaBars /> : <FaXmark />}
                </div>
            </div>
        </div>
    )
}


export default Header