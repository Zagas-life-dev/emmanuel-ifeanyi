"use client";

import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.copy}>© {currentYear} Emmanuel Ifeanyi</div>
      <div className={styles.socials}>
        <a href="#" className={styles.socialLink} target="_blank" rel="noopener noreferrer">TikTok</a>
        <a href="#" className={styles.socialLink} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="mailto:hello@example.com" className={styles.socialLink}>Email</a>
      </div>
    </footer>
  );
}
