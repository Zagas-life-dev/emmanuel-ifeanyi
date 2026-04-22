"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <motion.nav 
      className={styles.nav}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Link href="/" className={styles.logo}>EI</Link>
      <div className={styles.links}>
        <Link href="#work" className={styles.link}>Work</Link>
        <Link href="#about" className={styles.link}>About</Link>
        <Link href="#contact" className={styles.link}>Contact</Link>
      </div>
    </motion.nav>
  );
}
