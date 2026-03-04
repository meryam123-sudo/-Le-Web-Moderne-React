import React from "react";
import styles from "./Header.module.css";

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          ☰
        </button>

        <h1 className={styles.logo}>{title}</h1>
      </div>

      <span className={styles.avatar}>JD</span>
    </header>
  );
};

export default Header;