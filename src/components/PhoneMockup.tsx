"use client";

import React, { useState, useEffect, useRef } from "react";
import { videos } from "../lib/data";
import styles from "./PhoneMockup.module.css";
import { motion, AnimatePresence } from "framer-motion";

export default function PhoneMockup() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState("9:41");
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const currentVideo = videoRefs.current[currentIndex];
    if (!currentVideo) return;

    if (!canvasRef.current) {
      canvasRef.current = document.createElement("canvas");
      canvasRef.current.width = 10;
      canvasRef.current.height = 10;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let frameId: number;
    let lastUpdate = 0;
    
    // Refs for smooth interpolation
    const targets = {
      top: [0,0,0], bottom: [0,0,0], left: [0,0,0], right: [0,0,0]
    };
    const current = {
      top: [0,0,0], bottom: [0,0,0], left: [0,0,0], right: [0,0,0]
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const updateColor = (time: number) => {
      if (currentVideo.paused || currentVideo.ended) return;

      // Sample new targets every 200ms
      if (time - lastUpdate > 200) {
        lastUpdate = time;
        ctx.drawImage(currentVideo, 0, 0, 10, 10);
        const data = ctx.getImageData(0, 0, 10, 10).data;
        
        const getRGBArr = (x: number, y: number) => {
          const i = (y * 10 + x) * 4;
          return [data[i], data[i+1], data[i+2]];
        };

        targets.top = getRGBArr(5, 0);
        targets.bottom = getRGBArr(5, 9);
        targets.left = getRGBArr(0, 5);
        targets.right = getRGBArr(9, 5);
      }

      // Interpolate every frame
      const lerpSpeed = 0.05;
      const keys = ['top', 'bottom', 'left', 'right'] as const;
      keys.forEach(key => {
        current[key] = current[key].map((val, i) => lerp(val, targets[key][i], lerpSpeed));
      });

      const phone = currentVideo.closest(`.${styles.phone}`) as HTMLElement;
      if (phone) {
        phone.style.setProperty("--color-top", `rgb(${current.top.join(',')})`);
        phone.style.setProperty("--color-bottom", `rgb(${current.bottom.join(',')})`);
        phone.style.setProperty("--color-left", `rgb(${current.left.join(',')})`);
        phone.style.setProperty("--color-right", `rgb(${current.right.join(',')})`);
      }

      frameId = requestAnimationFrame(updateColor);
    };

    frameId = requestAnimationFrame(updateColor);

    return () => cancelAnimationFrame(frameId);
  }, [currentIndex]);

  // Only take first 4 videos for the mockup to match the original design
  const mockupVideos = videos.slice(0, 5);

  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      setTime(
        `${d.getHours()}:${d.getMinutes() < 10 ? "0" : ""}${d.getMinutes()}`
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Pause all videos first
    videoRefs.current.forEach((v, i) => {
      if (v && i !== currentIndex) {
        v.pause();
      }
    });

    const currentVideo = videoRefs.current[currentIndex];
    
    if (currentVideo) {
      currentVideo.currentTime = 0;
      currentVideo.play().catch(e => console.log("Auto-play prevented", e));

      const handleTimeUpdate = () => {
        if (currentVideo.duration) {
          setProgress((currentVideo.currentTime / currentVideo.duration) * 100);
        }
      };

      const handleEnded = () => {
        setCurrentIndex((prev) => (prev + 1) % mockupVideos.length);
      };

      currentVideo.addEventListener("timeupdate", handleTimeUpdate);
      currentVideo.addEventListener("ended", handleEnded);

      return () => {
        currentVideo.removeEventListener("timeupdate", handleTimeUpdate);
        currentVideo.removeEventListener("ended", handleEnded);
      };
    }
  }, [currentIndex, mockupVideos.length]);

  const handleCardClick = (index: number) => {
    setCurrentIndex(index);
  };

  const [counts, setCounts] = useState<{ likes: string, comments: string }[]>([]);

  useEffect(() => {
    const generatedCounts = mockupVideos.map(() => ({
      likes: (Math.random() * 50 + 10).toFixed(1) + "K",
      comments: Math.floor(Math.random() * 1000 + 100).toString()
    }));
    setCounts(generatedCounts);
  }, [mockupVideos.length]);

  return (
    <div className={styles.container}>
      <div className={styles.phone}>
        <div className={styles.phoneNotch}>
          <div className={styles.phoneNotchPill}></div>
          <div className={styles.phoneNotchCam}></div>
        </div>
        <div className={styles.phoneVol1}></div>
        <div className={styles.phoneVol2}></div>
        <div className={styles.phoneSideBtn}></div>
        <div className={styles.phoneSideBtn2}></div>

        <div className={styles.phoneScreen}>
          <div className={styles.statusBar}>
            <span className={styles.statusTime}>{time}</span>
            <div className={styles.statusIcons}>
              <svg viewBox="0 0 24 24">
                <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
              </svg>
              <svg viewBox="0 0 24 24">
                <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
              </svg>
            </div>
          </div>

          <div className={styles.tiktokBar}>
            <span className={styles.tiktokTab}>Following</span>
            <span className={`${styles.tiktokTab} ${styles.active}`}>For You</span>
            <span className={styles.tiktokTab}>LIVE</span>
          </div>

          <div className={styles.videoViewport}>
            {mockupVideos.map((video, idx) => {
              // Calculate transform based on current index
              let translateY = "100%";
              if (idx === currentIndex) translateY = "0%";
              else if (idx < currentIndex) translateY = "-100%";

              return (
                <div
                  key={video.id}
                  className={styles.videoSlide}
                  style={{ transform: `translateY(${translateY})` }}
                >
                  <video
                    ref={(el) => {
                       videoRefs.current[idx] = el;
                    }}
                    src={video.srcUrl}
                    className={styles.videoElement}
                    crossOrigin="anonymous"
                    loop={false}
                    muted
                    playsInline
                  />
                  <div className={styles.rightActions}>
                    <div className={styles.actionBtn}>
                      <div className={styles.actionIcon}>
                        <svg viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </div>
                      <span className={styles.actionCount}>{counts[idx]?.likes || "24.1K"}</span>
                    </div>
                    <div className={styles.actionBtn}>
                      <div className={styles.actionIcon}>
                        <svg viewBox="0 0 24 24">
                          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                        </svg>
                      </div>
                      <span className={styles.actionCount}>{counts[idx]?.comments || "892"}</span>
                    </div>
                    <div className={styles.actionBtn}>
                      <div className={styles.actionIcon}>
                        <svg viewBox="0 0 24 24">
                          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                        </svg>
                      </div>
                      <span className={styles.actionCount}>Share</span>
                    </div>
                    <div className={styles.actionBtn}>
                      <div className={styles.musicDisc}>
                        <div className={styles.musicDiscInner}></div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.videoOverlay}>
                    <div className={styles.videoUser}>
                      <div className={styles.videoAvatar}>EI</div>
                      <span className={styles.videoUsername}>@emmifeanyi</span>
                      <span className={styles.videoFollow}>+ Follow</span>
                    </div>
                    <div className={styles.videoCaption}>{video.label} edit dropping different fr 🔥</div>
                    <div className={styles.videoTags}>
                      #edit #viral #fyp #{video.label.replace(/\s+/g, "").toLowerCase()}
                    </div>
                    <div className={styles.videoProgress}>
                      <div
                        className={styles.videoProgressFill}
                        style={{ width: `${idx === currentIndex ? progress : 0}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.bottomNav}>
            <div className={`${styles.navItem} ${styles.active}`}>
              <svg viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              <span>Home</span>
            </div>
            <div className={styles.navItem}>
              <svg viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <span>Discover</span>
            </div>
            <div className={styles.navItem}>
              <div className={styles.navPlus}>
                <span className={styles.navPlusIcon}>+</span>
              </div>
            </div>
            <div className={styles.navItem}>
              <svg viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
              </svg>
              <span>Inbox</span>
            </div>
            <div className={styles.navItem}>
              <svg viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span>Profile</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.sideInfo}>
        <div>
          <div className={styles.nowPlayingLabel}>Now playing</div>
          <div className={styles.nowPlayingTitle}>
            <AnimatePresence mode="wait">
              <motion.span
                key={currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {mockupVideos[currentIndex]?.label}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className={styles.upNext}>Up next</div>
        {mockupVideos.map((video, idx) => (
          <div
            key={video.id}
            className={`${styles.sideCard} ${
              idx === currentIndex ? styles.active : ""
            }`}
            onClick={() => handleCardClick(idx)}
          >
            <div className={styles.sideCardNum}>0{idx + 1}</div>
            <div className={styles.sideCardTitle}>{video.label}</div>
            <div className={styles.sideCardSub}>
              <span className={styles.sideCardDot}></span>
              {video.bgClass === "cellCar" ? "Trending style" : "Clean cuts"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
