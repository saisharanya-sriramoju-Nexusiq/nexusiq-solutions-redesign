import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Closing CTA for /services. Wide navy banner: copy on the left, the action on the right,
 * with a slow aurora, a faint grid and an orbit motif behind. All decoration is aria-hidden.
 */
export default function ServicesCTABar() {
  const reduce = useReducedMotion();

  // fade-and-rise, one step after another: banner, pill, heading, subtext, button
  const rise = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.65, delay: i * 0.12, ease: EASE },
        };

  return (
    <section className="bg-white section-pad">
      <div className="page-container">
        <motion.div {...rise(0)} className="cta-pro">
          {/* decoration */}
          <span aria-hidden="true" className="cta-pro__blob cta-pro__blob--a" />
          <span aria-hidden="true" className="cta-pro__blob cta-pro__blob--b" />
          <span aria-hidden="true" className="cta-pro__grid" />
          <svg
            aria-hidden="true"
            className="cta-pro__orbit hidden lg:block"
            viewBox="0 0 520 520"
            fill="none"
          >
            <circle cx="260" cy="260" r="110" stroke="rgba(255,255,255,0.30)" strokeDasharray="2 7" />
            <circle cx="260" cy="260" r="180" stroke="rgba(255,255,255,0.22)" />
            <circle cx="260" cy="260" r="250" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 10" />
            <circle cx="370" cy="260" r="5" className="fill-nexus-cyan" />
            <circle cx="132" cy="150" r="4" className="fill-nexus-blue" />
            <circle cx="300" cy="437" r="5" className="fill-nexus-cyan" />
            <circle cx="470" cy="190" r="3.5" className="fill-nexus-blue" />
          </svg>

          <div className="cta-pro__inner">
            <div className="max-w-[760px]">
              <motion.div
                {...rise(1)}
                className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-nexus-cyan shadow-[0_0_10px_2px_rgb(var(--nx-cyan-rgb)/0.7)]" />
                <span className="data-label !text-nexus-on-navy">YOUR NEXT STEP</span>
              </motion.div>

              <motion.h2
                {...rise(2)}
                className="break-words font-heading text-[clamp(2rem,1.2rem+3vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white text-balance"
              >
                Make your next AI move <span className="cta-pro__accent">one that counts.</span>
              </motion.h2>

              <motion.p
                {...rise(3)}
                className="mt-5 max-w-[560px] break-words text-base leading-relaxed text-nexus-on-navy md:text-lg"
              >
                Bring your challenge and book a free technical consultation for AI consulting and implementation services.
              </motion.p>
            </div>

            <motion.div {...rise(4)} className="w-full lg:w-auto">
              <Link to="/company/contact" className="cta-btn group w-full lg:w-auto">
                Discuss Your Priorities
                <span className="cta-btn__arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
