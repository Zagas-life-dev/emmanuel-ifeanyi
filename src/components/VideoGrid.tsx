"use client";

import { useState, useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { motion, PanInfo } from "framer-motion";
import styles from "./VideoGrid.module.css";
import { videos } from "@/lib/data";

export default function VideoGrid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isPlaying) return;

    const length = videos.length;
    const normalizedCurrentIndex = ((currentIndex % length) + length) % length;
    const currentVideo = videoRefs.current[normalizedCurrentIndex];
    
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

      // Interpolate every frame (60fps)
      const lerpSpeed = 0.05; // Adjust for smoothness vs responsiveness
      
      const keys = ['top', 'bottom', 'left', 'right'] as const;
      keys.forEach(key => {
        current[key] = current[key].map((val, i) => lerp(val, targets[key][i], lerpSpeed));
      });

      const card = currentVideo.closest(`[class*="card"]`) as HTMLElement;
      if (card) {
        card.style.setProperty("--color-top", `rgb(${current.top.join(',')})`);
        card.style.setProperty("--color-bottom", `rgb(${current.bottom.join(',')})`);
        card.style.setProperty("--color-left", `rgb(${current.left.join(',')})`);
        card.style.setProperty("--color-right", `rgb(${current.right.join(',')})`);
        card.style.setProperty("--dynamic-color", `rgb(${current.top.join(',')})`);
      }

      frameId = requestAnimationFrame(updateColor);
    };

    frameId = requestAnimationFrame(updateColor);

    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, currentIndex]);

  useEffect(() => {
    if (isPlaying) return; // Pause auto-slide if playing
    
    const timer = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1));
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold) {
      handlePrev();
    }
  };

  const handleCardClick = (realIndex: number, offset: number) => {
    if (offset === 0) {
      // It's the center card, toggle play
      if (isPlaying) {
        videoRefs.current[realIndex]?.pause();
        setIsPlaying(false);
      } else {
        videoRefs.current[realIndex]?.play();
        setIsPlaying(true);
      }
    } else {
      // Snap to center
      if (isPlaying) {
        // Pause current video
        const currentRealIndex = ((currentIndex % videos.length) + videos.length) % videos.length;
        videoRefs.current[currentRealIndex]?.pause();
        setIsPlaying(false);
      }
      setCurrentIndex(currentIndex + offset);
    }
  };

  return (
    <section id="work" className={styles.section}>
      <div className={styles.gridLabel}>Selected Work</div>
      <div className={styles.carouselContainer}>
        {videos.map((video, index) => {
          // Calculate infinite offset
          const length = videos.length;
          // Normalised current index between 0 and length - 1
          const normalizedCurrentIndex = ((currentIndex % length) + length) % length;
          
          let offset = index - normalizedCurrentIndex;
          
          // Adjust offset to be the shortest path in the circular array
          const half = Math.floor(length / 2);
          if (offset > half) offset -= length;
          else if (offset < -half) offset += length;

          const isCenter = offset === 0;
          
          return (
            <motion.div 
              key={video.id}
              className={`${styles.card} ${isCenter ? styles.cardCenter : ""} ${styles[video.bgClass]}`}
              style={{
                zIndex: 10 - Math.abs(offset),
                pointerEvents: Math.abs(offset) > 2 ? 'none' : 'auto',
                "--video-color": video.color
              } as any}
              initial={false}
              animate={{
                x: `${offset * 120}%`,
                scale: isCenter ? 1 : 0.65,
                opacity: isCenter ? 1 : Math.abs(offset) > 2 ? 0 : 0.5,
              }}
              transition={{
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1]
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              onClick={() => handleCardClick(index, offset)}
            >
              {video.publicId ? (
                <>
                  <video
                    ref={(el) => { videoRefs.current[index] = el; }}
                    src={video.srcUrl}
                    poster={`https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload/w_800,q_auto,f_auto/${video.publicId}.jpg`}
                    controls={isCenter && isPlaying}
                    playsInline
                    className={styles.videoPlayer}
                    crossOrigin="anonymous"
                    onEnded={() => setIsPlaying(false)}
                    onPause={() => setIsPlaying(false)}
                    onPlay={() => setIsPlaying(true)}
                  />
                  {!isPlaying && isCenter && (
                    <div className={styles.playOverlay}>
                      <Play className={styles.playIcon} />
                    </div>
                  )}
                  {(!isPlaying || !isCenter) && (
                    <div className={styles.cardInfo}>
                      <div className={styles.cardLabel}>{video.label}</div>
                    </div>
                  )}
                </>
              ) : (
                <div className={styles.cellBg}>
                  <span className={styles.cellIcon}>{video.icon}</span>
                  <div className={styles.cardLabel}>{video.label}</div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
