"use client";

import { motion } from "framer-motion";
import styles from "./About.module.css";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section id="about">
      <motion.div 
        className={styles.about}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className={styles.stats}>
          <motion.div className={styles.stat} variants={itemVariants}>
            <div className={styles.num}>3</div>
            <div className={styles.desc}>Years editing</div>
          </motion.div>
          <motion.div className={styles.stat} variants={itemVariants}>
            <div className={styles.num}>50+</div>
            <div className={styles.desc}>Videos delivered</div>
          </motion.div>
          <motion.div className={styles.stat} variants={itemVariants}>
            <div className={styles.num}>2×</div>
            <div className={styles.desc}>Avg reach increase</div>
          </motion.div>
        </div>
        
        <motion.div className={styles.bioWrapper} variants={itemVariants}>
          <p className={styles.bio}>
            I edit content that keeps people watching. Whether it&apos;s a fast-cut car edit synced to a trending audio, a clean talking-head video for a creator, or a short-form Reel built for reach — <span>I handle it all from rough cut to final export using DaVinci Resolve, Inshot, Photoroom, Canva and CapCut.</span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
