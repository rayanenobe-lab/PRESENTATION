import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LUXURY_EASE, type SlideComponentProps } from './types';

interface GradientPhraseProps {
  children: string;
  gradientClassName: string;
  sheenDelay: number;
  reducedMotion: boolean;
}

function GradientPhrase({
  children,
  gradientClassName,
  sheenDelay,
  reducedMotion,
}: GradientPhraseProps) {
  return (
    <span className="relative inline-block">
      <span className={gradientClassName}>{children}</span>
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          className="slide1-sheen-text pointer-events-none absolute inset-0 select-none"
          initial={{ opacity: 0, backgroundPosition: '130% 0%' }}
          animate={{
            opacity: [0, 0.9, 0.85, 0],
            backgroundPosition: ['130% 0%', '-35% 0%'],
            transitionEnd: { display: 'none' },
          }}
          transition={{
            duration: 0.72,
            delay: sheenDelay,
            ease: LUXURY_EASE,
            opacity: {
              duration: 0.72,
              delay: sheenDelay,
              times: [0, 0.18, 0.78, 1],
              ease: 'easeInOut',
            },
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

interface MaskedHeadlineLineProps {
  children: ReactNode;
  delay: number;
  reducedMotion: boolean;
}

function MaskedHeadlineLine({
  children,
  delay,
  reducedMotion,
}: MaskedHeadlineLineProps) {
  return (
    <div className="overflow-hidden py-[8px] -my-[8px]">
      <motion.div
        className="whitespace-nowrap"
        initial={
          reducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 34, filter: 'blur(8px)' }
        }
        animate={
          reducedMotion
            ? { opacity: 1, y: 0 }
            : {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transitionEnd: { filter: 'none' },
              }
        }
        transition={{
          duration: reducedMotion ? 0 : 0.82,
          delay: reducedMotion ? 0 : delay,
          ease: LUXURY_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Slide 1 — La Problématique SalesTech
 * 100% pixel-faithful 1920x1080 composition with a 2.40s Heavy Luxe reveal
 * and Phase 1 eclipse support for the signature Slide 1 -> Slide 2 SalesTech Morph.
 */
export function Slide1Problematique({
  replayKey,
  reducedMotion,
  isMorphingToSlide2 = false,
}: SlideComponentProps) {
  const lineDelays = [0.65, 0.81, 0.97, 1.13] as const;

  const eclipseAnimate = isMorphingToSlide2
    ? { opacity: 0, filter: 'blur(8px)' }
    : null;
  const eclipseTransition = {
    duration: reducedMotion ? 0 : 0.55,
    delay: 0,
    ease: LUXURY_EASE,
  };

  return (
    <motion.section
      key={replayKey}
      aria-label="Slide 1 — Problématique SalesTech"
      data-testid="slide-1"
      className="relative flex h-full w-full items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: reducedMotion || isMorphingToSlide2 ? 0 : 0.55,
          ease: LUXURY_EASE,
        },
      }}
    >
      {/* Phase 1 (0.0s -> 0.75s): The Silk Light Ignition */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 mt-[12px] flex -translate-y-1/2 items-center justify-center"
        >
          <motion.div
            className="silk-thread-bloom absolute h-[34px] w-[1760px] origin-center blur-[18px]"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: [0, 0.94, 1.06],
              opacity: [0, 0.92, 0],
              transitionEnd: { display: 'none' },
            }}
            transition={{
              duration: 0.75,
              times: [0, 0.42, 1],
              ease: LUXURY_EASE,
            }}
          />
          <motion.div
            className="silk-thread-core h-[1.5px] w-[1820px] origin-center"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: [0, 0.96, 1.04],
              opacity: [0, 1, 0],
              transitionEnd: { display: 'none' },
            }}
            transition={{
              duration: 0.75,
              times: [0, 0.38, 1],
              ease: LUXURY_EASE,
            }}
          />
        </div>
      )}

      {/* Phase 2 (0.35s -> 1.05s): Architectural Framing Corner Headers */}
      <motion.span
        className="slide1-corner-header absolute top-[52px] left-[56px]"
        initial={
          reducedMotion
            ? { opacity: 1, y: 0, letterSpacing: '0.04em' }
            : { opacity: 0, y: -6, letterSpacing: '0.18em' }
        }
        animate={
          eclipseAnimate ?? { opacity: 1, y: 0, letterSpacing: '0.04em' }
        }
        transition={
          isMorphingToSlide2
            ? eclipseTransition
            : {
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : 0.35,
                ease: LUXURY_EASE,
              }
        }
      >
        SALESTECH
      </motion.span>

      <motion.span
        aria-hidden="true"
        className="slide1-corner-header absolute top-[52px] right-[56px]"
        initial={
          reducedMotion
            ? { opacity: 1, y: 0, letterSpacing: '0.04em' }
            : { opacity: 0, y: -6, letterSpacing: '0.18em' }
        }
        animate={
          eclipseAnimate ?? { opacity: 1, y: 0, letterSpacing: '0.04em' }
        }
        transition={
          isMorphingToSlide2
            ? eclipseTransition
            : {
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : 0.35,
                ease: LUXURY_EASE,
              }
        }
      >
        SALESTECH
      </motion.span>

      {/* Phase 2 (0.35s -> 1.05s): Top-Center Lead-in Subtitle */}
      <motion.p
        className="slide1-subtitle absolute top-[230px] inset-x-0 text-center"
        initial={
          reducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.96, filter: 'blur(10px)' }
        }
        animate={
          eclipseAnimate ??
          (reducedMotion
            ? { opacity: 1, scale: 1 }
            : {
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                transitionEnd: { filter: 'none' },
              })
        }
        transition={
          isMorphingToSlide2
            ? eclipseTransition
            : {
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : 0.35,
                ease: LUXURY_EASE,
              }
        }
      >
        Mais la question est...
      </motion.p>

      {/* Phase 3 (0.65s -> 1.95s): Main Center 4-Line Headline */}
      <h1 className="slide1-headline mt-[25px] max-w-[1740px] text-center">
        <motion.div
          animate={eclipseAnimate ?? { opacity: 1 }}
          transition={eclipseTransition}
        >
          <MaskedHeadlineLine
            delay={lineDelays[0]}
            reducedMotion={reducedMotion}
          >
            <span className="text-[#FFFFFF]">Face à la </span>
            <GradientPhrase
              gradientClassName="slide1-grad-desaffection"
              sheenDelay={lineDelays[0] + 0.34}
              reducedMotion={reducedMotion}
            >
              désaffection silencieuse
            </GradientPhrase>
            <span className="text-[#FFFFFF]"> d’une clientèle</span>
          </MaskedHeadlineLine>
        </motion.div>

        <motion.div
          animate={eclipseAnimate ?? { opacity: 1 }}
          transition={eclipseTransition}
        >
          <MaskedHeadlineLine
            delay={lineDelays[1]}
            reducedMotion={reducedMotion}
          >
            <span className="text-[#8D8E94]">dont l’</span>
            <GradientPhrase
              gradientClassName="slide1-grad-acte"
              sheenDelay={lineDelays[1] + 0.34}
              reducedMotion={reducedMotion}
            >
              acte inaugural
            </GradientPhrase>
            <span className="text-[#8D8E94]"> demeure sans lendemain,</span>
          </MaskedHeadlineLine>
        </motion.div>

        <MaskedHeadlineLine delay={lineDelays[2]} reducedMotion={reducedMotion}>
          <motion.span
            className="inline-block text-[#FFFFFF]"
            animate={eclipseAnimate ?? { opacity: 1 }}
            transition={eclipseTransition}
          >
            par quels leviers la&nbsp;
          </motion.span>
          <span
            data-salestech-hero="true"
            className={isMorphingToSlide2 ? 'inline-block opacity-0' : 'inline-block'}
          >
            <GradientPhrase
              gradientClassName="slide1-grad-salestech"
              sheenDelay={lineDelays[2] + 0.34}
              reducedMotion={reducedMotion}
            >
              SalesTech
            </GradientPhrase>
          </span>
          <motion.span
            className="inline-block text-[#8D8E94]"
            animate={eclipseAnimate ?? { opacity: 1 }}
            transition={eclipseTransition}
          >
            &nbsp;parvient-elle
          </motion.span>
        </MaskedHeadlineLine>

        <motion.div
          animate={eclipseAnimate ?? { opacity: 1 }}
          transition={eclipseTransition}
        >
          <MaskedHeadlineLine
            delay={lineDelays[3]}
            reducedMotion={reducedMotion}
          >
            <span className="text-[#FFFFFF]">à raviver la confiance </span>
            <span className="text-[#8D8E94]">et à </span>
            <GradientPhrase
              gradientClassName="slide1-grad-perenniser"
              sheenDelay={lineDelays[3] + 0.34}
              reducedMotion={reducedMotion}
            >
              pérenniser le lien commercial ?
            </GradientPhrase>
          </MaskedHeadlineLine>
        </motion.div>
      </h1>

      {/* Phase 4 (1.75s -> 2.40s): The Grounding Epilogue */}
      <motion.p
        className="slide1-caption absolute bottom-[118px] inset-x-0 text-center"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        animate={eclipseAnimate ?? { opacity: 1, y: 0 }}
        transition={
          isMorphingToSlide2
            ? eclipseTransition
            : {
                duration: reducedMotion ? 0 : 0.65,
                delay: reducedMotion ? 0 : 1.75,
                ease: LUXURY_EASE,
              }
        }
      >
        <span className="block">
          Lorsque le départ d’un client devient visible,
        </span>
        <span className="block">
          la confiance est déjà rompue et le lien commercial perdu.
        </span>
      </motion.p>
    </motion.section>
  );
}
