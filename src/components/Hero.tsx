"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import styles from "./Hero.module.css";
import PhoneMockup from "./PhoneMockup";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <>
      <div className={styles.heroContainer}>
        <motion.div 
          className={styles.heroLeft}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className={styles.tag} variants={itemVariants}>
            Video Editor · Abuja, Nigeria
          </motion.span>
          
          <motion.h1 className={styles.name} variants={itemVariants}>
            EMMAN<span>U</span>EL<br />IFEANYI
          </motion.h1>
          
          <motion.p className={styles.sub} variants={itemVariants}>
            3 years cutting content that moves — from car edits to commentary, short-form to long-form.
          </motion.p>
          
          <motion.button className={styles.cta} variants={itemVariants}>
            View Showreel <Play className={styles.ctaIcon} />
          </motion.button>
        </motion.div>

        <motion.div 
          className={styles.heroRight}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <PhoneMockup />
        </motion.div>
      </div>
      <motion.div 
        className={styles.reelBar}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
      />
    </>
  );
}
