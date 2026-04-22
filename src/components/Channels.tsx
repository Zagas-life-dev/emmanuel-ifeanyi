"use client";

import styles from "./Channels.module.css";

const channels = [
  { name: "BRAVIK AUTOS", url: "https://www.tiktok.com/@bravik_autos_old?_r=1&_t=ZS-95kKTQjVltY" },
  { name: "ZAGAS LIFE", url: "https://www.tiktok.com/@zagas.life" },
  { name: "KING ZAGA GAME DEVELOPMENT", url: "https://youtube.com/@zagasgamedev?si=rSUX5u5cNSaXdz-i" },
  { name: "ZAGAS MEMES", url: "https://youtube.com/@zaga-memes?si=70zy7tSNUdDvAkQ_" },
  { name: "Tochi's Takes", url: "https://www.instagram.com/tochis.takes/" },
  { name: "PRETTY ABUJA", url: "https://www.instagram.com/prettyabuja/" },
  { name: "BRAVIK AUTOS", url: "https://www.tiktok.com/@bravik_autos_old?_r=1&_t=ZS-95kKTQjVltY" },
  { name: "ZAGAS LIFE", url: "https://www.tiktok.com/@zagas.life" },
  { name: "KING ZAGA GAME DEVELOPMENT", url: "https://youtube.com/@zagasgamedev?si=rSUX5u5cNSaXdz-i" },
  { name: "ZAGAS MEMES", url: "https://youtube.com/@zaga-memes?si=70zy7tSNUdDvAkQ_" },
  { name: "Tochi's Takes", url: "https://www.instagram.com/tochis.takes/" },
  { name: "PRETTY ABUJA", url: "https://www.instagram.com/prettyabuja/" },
];

export default function Channels() {
  return (
    <div className={styles.channelsWrapper}>
      <div className={styles.label}>Trusted By Channels</div>
      
      {/* 
        We duplicate the content inside a single marquee container and 
        animate it to -50% to create a seamless infinite loop.
      */}
      <div className={styles.marquee}>
        <div className={styles.marqueeContent}>
          {channels.map((channel, index) => (
            <a key={`first-${index}`} href={channel.url} target="_blank" rel="noopener noreferrer" className={styles.channel}>
              {channel.name}
            </a>
          ))}
        </div>
        <div className={styles.marqueeContent}>
          {channels.map((channel, index) => (
            <a key={`second-${index}`} href={channel.url} target="_blank" rel="noopener noreferrer" className={styles.channel}>
              {channel.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
