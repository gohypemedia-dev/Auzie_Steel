"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SCROLL_DISTANCE = 3600;
const FRAME_RATE = 30;
const LAST_FRAME = 339;

export default function SteelFrameSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!section || !stage || !video) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      let targetFrame = 0;
      const seek = () => {
        if (video.readyState < HTMLMediaElement.HAVE_METADATA || video.seeking) {
          return;
        }

        const targetTime = (targetFrame + 0.5) / FRAME_RATE;
        if (Math.abs(video.currentTime - targetTime) >= 1 / FRAME_RATE / 2) {
          video.currentTime = targetTime;
        }
      };

      const showVideo = () => {
        video.style.visibility = "visible";
      };

      const loadVideo = () => {
        video.src = "/video/steel-frame-scroll.mp4";
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadVideo();
            observer.disconnect();
          }
        },
        { rootMargin: "800px 0px" }
      );
      observer.observe(section);

      video.addEventListener("loadedmetadata", seek);
      video.addEventListener("loadeddata", showVideo);
      video.addEventListener("seeked", seek);

      const playhead = { frame: 0 };
      gsap.to(playhead, {
        frame: LAST_FRAME,
        ease: "none",
        onUpdate: () => {
          targetFrame = Math.round(playhead.frame);
          seek();
        },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${SCROLL_DISTANCE}`,
          pin: stage,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      return () => {
        observer.disconnect();
        video.removeEventListener("loadedmetadata", seek);
        video.removeEventListener("loadeddata", showVideo);
        video.removeEventListener("seeked", seek);
        video.style.visibility = "";
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="steel-structure-sequence"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-slate-950"
    >
      <div ref={stageRef} className="relative h-screen w-full overflow-hidden">
        <Image
          src="/video/steel-frame-scroll.webp"
          alt="Light gauge steel frame assembly"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="invisible absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
