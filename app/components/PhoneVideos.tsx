/* eslint-disable @next/next/no-img-element */
import classes from "@/styles/PhoneVideos.module.css";

// Two grey cards side by side, each with a phone playing a screen recording
// of the app (Figma 273:21105 / 273:21106 with the phones 273:29415 /
// 273:29417). The recording sits over the phone's screen. Grey like the
// phones in Figma (luminosity); a hovered card gets its colours back.

interface Props {
  videos: { src: string; label: string }[];
}

export default function PhoneVideos({ videos }: Props) {
  return (
    <div className={classes.row}>
      {videos.map((v, i) => (
        <div key={i} className={classes.card}>
          <div className={classes.phone}>
            <img
              className={classes.frame}
              src="/images/enyring/phone-frame.png"
              alt=""
            />
            <video
              className={classes.screen}
              src={v.src || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={v.label}
            />
            {/* the recording has no camera cut-out, so it is drawn on top */}
            <span className={classes.island} aria-hidden="true" />
          </div>
        </div>
      ))}
    </div>
  );
}
