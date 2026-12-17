import { motion } from 'framer-motion';
import { LUXURY_EASE, type SalesTechOrigin } from '../slides/types';

interface SalesTechMorphOverlayProps {
  origin: SalesTechOrigin;
}

const TARGET_LEFT = 84;
const TARGET_TOP = 56;
// Target brand logo is 38px; Slide 1 headline is 66px
const TARGET_SCALE = 38 / 66;

/**
 * Dedicated GPU-accelerated shared-element hero morph for Slide 1 -> Slide 2.
 * Phase 1 (0.00s -> 0.65s): Holds isolated SalesTech illuminated alone in #000000.
 * Phase 2 (0.65s -> 1.35s): Glides smoothly to Slide 2 top-left (84, 56), morphing
 * from burnt-orange gradient to pure white, then ignites the signature orange dot.
 */
export function SalesTechMorphOverlay({ origin }: SalesTechMorphOverlayProps) {
  const deltaX = TARGET_LEFT - origin.left;
  // Optical cap-height alignment between 66px line-height 1.24 and 38px line-height 1.1
  const deltaY = TARGET_TOP - origin.top - 5;

  return (
    <div
      aria-hidden="true"
      data-testid="salestech-morph-overlay"
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      <motion.div
        className="absolute origin-top-left"
        style={{
          left: origin.left,
          top: origin.top,
        }}
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={{
          x: [0, 0, deltaX],
          y: [0, 0, deltaY],
          scale: [1, 1, TARGET_SCALE],
        }}
        transition={{
          duration: 1.35,
          times: [0, 0.48, 1],
          ease: [LUXURY_EASE, LUXURY_EASE],
        }}
      >
        {/* Subtle burnt-orange void halo during isolated Phase 1 beat */}
        <motion.div
          className="salestech-morph-glow pointer-events-none absolute -inset-x-[68px] -inset-y-[36px] blur-[22px]"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: [0, 0.95, 0.75, 0], scale: [0.85, 1.05, 1.0, 0.8] }}
          transition={{
            duration: 1.15,
            times: [0, 0.38, 0.62, 1],
            ease: LUXURY_EASE,
          }}
        />

        <span className="slide1-headline relative inline-flex items-baseline whitespace-nowrap">
          {/* Outgoing Slide 1 burnt-orange gradient text */}
          <motion.span
            className="slide1-grad-salestech"
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{
              duration: 1.28,
              times: [0, 0.52, 1],
              ease: LUXURY_EASE,
            }}
          >
            SalesTech
          </motion.span>

          {/* Incoming Slide 2 pure white semibold text */}
          <motion.span
            className="absolute inset-0 font-semibold text-white"
            style={{ letterSpacing: '-0.02em' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1] }}
            transition={{
              duration: 1.28,
              times: [0, 0.5, 1],
              ease: LUXURY_EASE,
            }}
          >
            SalesTech
          </motion.span>

          {/* Signature warm-orange dot ignition upon lock-in (1.30s) */}
          <span className="relative inline-block">
            <motion.span
              className="pointer-events-none absolute top-1/2 left-1/2 h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,123,67,0.95) 0%, rgba(232,123,67,0.35) 45%, transparent 72%)',
              }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 2.4], opacity: [0, 0.9, 0] }}
              transition={{
                delay: 1.3,
                duration: 0.45,
                times: [0, 0.25, 1],
                ease: LUXURY_EASE,
              }}
            />
            <motion.span
              className="inline-block font-semibold text-[#E87B43]"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.32, 1], opacity: [0, 1, 1] }}
              transition={{
                delay: 1.28,
                duration: 0.38,
                times: [0, 0.58, 1],
                ease: LUXURY_EASE,
              }}
            >
              .
            </motion.span>
          </span>
        </span>
      </motion.div>
    </div>
  );
}
