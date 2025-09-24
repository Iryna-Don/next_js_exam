import React from 'react';
import Menu from "@/components/Menu";
import UserAvatar from "@/components/UserAvatar";
import styles from '@/css_modules/components_css_modules/Header.module.css';

const Header = () => {
    return (
        <div className={styles.header}>
            <Menu />
            <UserAvatar/>
        </div>
    );
};

export default Header;