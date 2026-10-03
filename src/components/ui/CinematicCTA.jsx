"use client";

import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/motion-footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;

  --foreground: #FFFFFF;
  --background: #00165A;
  --primary: #00B4F5;
  --secondary: #00B4F5;
  --destructive: #EF4444;
  --border: rgba(255, 255, 255, 0.12);
  --muted-foreground: #94A3B8;
  
  --pill-bg-1: color-mix(in oklch, var(--foreground) 5%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 2%, transparent);
  --pill-shadow: color-mix(in oklch, var(--background) 50%, transparent);
  --pill-highlight: color-mix(in oklch, var(--foreground) 12%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--background) 80%, transparent);
  --pill-border: color-mix(in oklch, var(--foreground) 10%, transparent);
  
  --pill-bg-1-hover: color-mix(in oklch, var(--foreground) 12%, transparent);
  --pill-bg-2-hover: color-mix(in oklch, var(--foreground) 4%, transparent);
  --pill-border-hover: color-mix(in oklch, var(--foreground) 25%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--background) 70%, transparent);
  --pill-highlight-hover: color-mix(in oklch, var(--foreground) 25%, transparent);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

/* Theme-adaptive Grid Background */
.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

/* Theme-adaptive Aurora Glow */
.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    color-mix(in oklch, var(--primary) 22%, transparent) 0%, 
    color-mix(in oklch, var(--secondary) 22%, transparent) 40%, 
    transparent 70%
  );
}

/* Glass Pill Theming */
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 
      0 20px 40px -10px var(--pill-shadow-hover), 
      inset 0 1px 1px var(--pill-highlight-hover);
  color: var(--foreground);
}

/* Giant Background Text Masking */
.footer-giant-bg-text {
  font-size: 16vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: rgba(255, 255, 255, 0.06);
}

/* Metallic Text Glow */
.footer-text-glow {
  background: linear-gradient(180deg, var(--foreground) 0%, color-mix(in oklch, var(--foreground) 60%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 24px color-mix(in oklch, var(--primary) 25%, transparent));
}
`;



export default function CinematicCTA({
  eyebrow = "YOUR NEXT STEP",
  title = "Give your AI initiative a clear starting point",
  subtitle = "Make your next AI decision with a clearer view of what it will take to succeed.",
  buttonText = "Book Your Free AI Consultation",
  buttonHref = "/company/contact/?service=ai-consulting",
  giantText = "NEXUSIQ",
}) {
  const wrapperRef = useRef(null);
  const giantTextRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonWrapperRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Giant background text parallax on scroll
      gsap.fromTo(
        giantTextRef.current,
        { y: "12vh", scale: 0.82, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Staggered reveal for heading, subtitle, and CTA button
      gsap.fromTo(
        [headingRef.current, subtitleRef.current, buttonWrapperRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 60%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* 
        The "Curtain Reveal" Wrapper for CTA:
        Sits in standard flow. Because it has clip-path, its contents
        are ONLY visible within its bounding box, revealing as the user scrolls.
      */}
      <div
        ref={wrapperRef}
        className="relative min-h-[75vh] sm:min-h-[82vh] w-full z-10"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        {/* Fixed cinematic container inside curtain wrapper */}
        <div className="fixed bottom-0 left-0 flex min-h-[75vh] sm:min-h-[82vh] w-full flex-col justify-center items-center overflow-hidden bg-nexus-navy text-white cinematic-footer-wrapper">

          {/* Giant Parallax Background Text */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute -bottom-[3vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none tracking-widest font-black uppercase text-center"
          >
            {giantText}
          </div>



          {/* Main CTA Content Area */}
          <div className="relative z-10 mx-auto max-w-3xl px-6 pt-8 sm:pt-10 text-center flex flex-col items-center">
            {/* Eyebrow Pill Badge */}
            {eyebrow && (
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/20 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-nexus-cyan" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-nexus-on-navy">
                  {eyebrow}
                </span>
              </div>
            )}

            {/* Headline with Metallic Text Glow */}
            <h2
              ref={headingRef}
              className="font-heading text-section-title font-semibold tracking-[-0.02em] leading-[1.12] text-balance mb-4 text-white max-w-2xl"
            >
              {title}
            </h2>

            {/* Subtitle */}
            {subtitle && (
              <p
                ref={subtitleRef}
                className="mx-auto max-w-xl text-xs sm:text-sm md:text-base font-normal leading-relaxed text-nexus-on-navy mb-7"
              >
                {subtitle}
              </p>
            )}

            {/* Magnetic Primary CTA Button */}
            <div ref={buttonWrapperRef} className="flex justify-center">
              <MagneticButton
                as={Link}
                to={buttonHref}
                className="btn-cyan group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 font-semibold text-xs sm:text-sm md:text-base"
              >
                <span>{buttonText}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}