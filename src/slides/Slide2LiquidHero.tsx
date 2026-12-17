import { useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronsLeft,
  Search,
  ShoppingBag,
  SkipForward,
} from 'lucide-react';
import slide2PhoneImg from '../assets/slide2-phone.jpg';
import slide2PortraitImg from '../assets/slide2-studio-portrait.jpg';
import { LUXURY_EASE, type SlideComponentProps } from './types';

const NAV_ITEMS = [
  'Home',
  'Solutions',
  'Méthodologie',
  'Cas clients',
  'Ressources',
  'Contacts',
] as const;

const HEADLINE_LINES = [
  'FACE À LA',
  'DÉSAFFECTION',
  'SILENCIEUSE',
  "D'UNE CLIENTÈLE",
] as const;

interface MaskedDisplayLineProps {
  children: ReactNode;
  delay: number;
  reducedMotion: boolean;
}

function MaskedDisplayLine({
  children,
  delay,
  reducedMotion,
}: MaskedDisplayLineProps) {
  return (
    <div className="overflow-hidden py-[4px] -my-[4px]">
      <motion.div
        className="whitespace-nowrap"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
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
 * Slide 2 — SalesTech Hero Liquid Glass Experience
 * 100% pixel-faithful 1920x1080 composition with authentic Apple-style Liquid Glass
 * surfaces and a 3-layer theatrical reveal synchronized to the SalesTech Morph.
 */
export function Slide2LiquidHero({
  replayKey,
  reducedMotion,
  enteredViaMorph = false,
  hideStaticLogoDuringMorph = false,
  onRequestPrev,
  onRequestReplay,
}: SlideComponentProps) {
  const [activeNav, setActiveNav] = useState<(typeof NAV_ITEMS)[number]>('Home');
  const [activePageDot, setActivePageDot] = useState<'02' | '03'>('02');

  // When mounted at t=0.65s of the 2.80s SalesTech Morph, Layer A starts at 0.50s (global 1.15s),
  // Layer B at 0.80s (global 1.45s), Layer C at 1.20s (global 1.85s -> 2.75s).
  // When replayed standalone (R) or opened directly, starts cleanly with compact offsets.
  const baseOffset = enteredViaMorph ? 0.5 : 0.15;
  const layerADelay = baseOffset;
  const layerBDelay = baseOffset + 0.3;
  const layerCDelay = baseOffset + 0.7;

  const stopInteractiveClick =
    (handler?: () => void) => (event: MouseEvent<HTMLElement>) => {
      event.stopPropagation();
      if (event.currentTarget instanceof HTMLButtonElement) {
        event.currentTarget.blur();
      }
      handler?.();
    };

  return (
    <motion.section
      key={replayKey}
      aria-label="Slide 2 — SalesTech Liquid Glass Hero"
      data-testid="slide-2"
      className="relative h-full w-full overflow-hidden bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: reducedMotion ? 0 : 0.5, ease: LUXURY_EASE },
      }}
    >
      {/* Layer A (1.15s -> 1.90s global): Atmospheric Burnt-Orange Studio Backdrop & Portrait */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={
          reducedMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 1.06, y: 24, filter: 'blur(6px)' }
        }
        animate={
          reducedMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : {
                opacity: 1,
                scale: 1,
                y: 0,
                filter: 'blur(0px)',
                transitionEnd: { filter: 'none' },
              }
        }
        transition={{
          duration: reducedMotion ? 0 : 0.75,
          delay: reducedMotion ? 0 : layerADelay,
          ease: LUXURY_EASE,
        }}
      >
        <img
          src={slide2PortraitImg}
          alt="Portrait de présentation SalesTech dans un éclairage studio ambre"
          className="h-full w-full object-cover"
          draggable={false}
        />
        {/* Subtle dark-amber studio vignette framing edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 92% 96% at 62% 48%, transparent 52%, rgba(22, 7, 2, 0.36) 100%)',
          }}
        />
      </motion.div>

      {/* Top-Left Hero Brand Mark: SalesTech. (locked to morph target at top: 56px, left: 84px) */}
      <motion.div
        data-testid="slide2-brand-logo"
        className="slide2-brand-logo pointer-events-none absolute top-[56px] left-[84px] z-30 flex items-baseline text-white"
        initial={
          reducedMotion || enteredViaMorph
            ? { opacity: hideStaticLogoDuringMorph ? 0 : 1 }
            : { opacity: 0, y: -12 }
        }
        animate={{
          opacity: hideStaticLogoDuringMorph ? 0 : 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion || enteredViaMorph ? 0 : 0.48,
          delay: reducedMotion || enteredViaMorph ? 0 : 0.08,
          ease: LUXURY_EASE,
        }}
      >
        <span>SalesTech</span>
        <motion.span
          className="inline-block text-[#E87B43]"
          initial={
            reducedMotion || enteredViaMorph
              ? { scale: 1, opacity: 1 }
              : { scale: 0, opacity: 0 }
          }
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: reducedMotion || enteredViaMorph ? 0 : 0.38,
            delay: reducedMotion || enteredViaMorph ? 0 : 0.3,
            ease: LUXURY_EASE,
          }}
        >
          .
        </motion.span>
      </motion.div>

      {/* Layer C — Top-Center Liquid Glass Navigation Pill */}
      <motion.nav
        aria-label="Slide navigation bar"
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass-nav absolute top-[59px] left-[528px] z-20 flex h-[57px] items-center gap-[4px] rounded-full px-[8px]"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : layerCDelay,
          ease: LUXURY_EASE,
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item;
          return (
            <button
              key={item}
              type="button"
              onClick={stopInteractiveClick(() => setActiveNav(item))}
              className={`relative flex h-[41px] items-center justify-center rounded-full px-[24px] text-[15.5px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 ${
                isActive
                  ? 'font-medium text-[#141416]'
                  : 'font-normal text-white/92 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="slide2-nav-active-pill"
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}
      </motion.nav>

      {/* Layer C — Top-Right Action Cluster (Search, Bag, LET'S TALK ->) */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-[56px] right-[86px] z-20 flex items-center gap-[12px]"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : layerCDelay + 0.08,
          ease: LUXURY_EASE,
        }}
      >
        <button
          type="button"
          aria-label="Rechercher"
          onClick={stopInteractiveClick()}
          className="liquid-glass liquid-sheen-interactive relative flex h-[58px] w-[58px] items-center justify-center rounded-full text-white/95 transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
        >
          <Search className="h-[19px] w-[19px]" strokeWidth={1.85} />
        </button>

        <button
          type="button"
          aria-label="Panier"
          onClick={stopInteractiveClick()}
          className="liquid-glass liquid-sheen-interactive relative flex h-[58px] w-[58px] items-center justify-center rounded-full text-white/95 transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
        >
          <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.85} />
        </button>

        <button
          type="button"
          onClick={stopInteractiveClick()}
          className="liquid-glass-orange-pill liquid-sheen-interactive relative flex h-[58px] items-center gap-[18px] rounded-full pl-[26px] pr-[7px] text-[15px] font-medium tracking-[0.02em] text-white uppercase whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
        >
          <span>LET&apos;S TALK</span>
          <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white text-[#141416] shadow-sm">
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
        </button>
      </motion.div>

      {/* Layer B (1.45s -> 2.15s global): Small Glass Badge & Massive 4-Line Editorial Headline */}
      <motion.div
        className="liquid-glass-dark-pill absolute top-[221px] left-[87px] z-20 inline-flex h-[35px] items-center gap-[10px] rounded-full px-[16px] text-[13px] font-medium tracking-[0.04em] text-white/95 uppercase"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          delay: reducedMotion ? 0 : layerBDelay,
          ease: LUXURY_EASE,
        }}
      >
        <span aria-hidden="true" className="text-[10px] text-white/90">
          •
        </span>
        <span>MAIS LA QUESTION EST...</span>
        <span aria-hidden="true" className="text-[10px] text-white/90">
          •
        </span>
      </motion.div>

      <h1 className="slide2-display-headline pointer-events-none absolute top-[282px] left-[83px] z-20 uppercase">
        {HEADLINE_LINES.map((line, index) => (
          <MaskedDisplayLine
            key={line}
            delay={layerBDelay + 0.06 + index * 0.1}
            reducedMotion={reducedMotion}
          >
            {line}
          </MaskedDisplayLine>
        ))}
      </h1>

      {/* Layer C — Floating Liquid Glass Callout (SANS LENDEMAIN) */}
      <motion.aside
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass liquid-sheen-interactive absolute top-[497px] left-[675px] z-20 w-[235px] rounded-[18px] px-[18px] py-[16px]"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : layerCDelay + 0.12,
          ease: LUXURY_EASE,
        }}
      >
        <p className="mb-[6px] text-[13.5px] font-semibold tracking-[0.015em] text-white uppercase">
          SANS LENDEMAIN
        </p>
        <p className="text-[12.5px] leading-[1.38] font-normal text-white/88">
          Par quels leviers la SalesTech parvient-elle à raviver la confiance et
          à pérenniser le lien commercial ?
        </p>
      </motion.aside>

      {/* Layer C — Bottom-Left KPI Cards (75%+ & 98%) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-[72px] left-[87px] z-20 flex items-stretch gap-[18px]"
      >
        {/* KPI Card 1: Solid Off-White */}
        <motion.div
          className="liquid-sheen-interactive relative flex h-[172px] w-[254px] flex-col justify-between rounded-[24px] bg-[#F5F2EE] px-[24px] py-[22px] shadow-[0_24px_50px_rgba(0,0,0,0.34)]"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.56,
            delay: reducedMotion ? 0 : layerCDelay + 0.2,
            ease: LUXURY_EASE,
          }}
        >
          <span className="text-[54px] leading-none font-normal tracking-[-0.03em] text-[#111113] tabular-nums">
            75%+
          </span>
          <div className="text-[13.5px] leading-[1.38] text-[#2A2927]">
            <p>Désaffection silencieuse</p>
            <p>Actes sans lendemain</p>
          </div>
        </motion.div>

        {/* KPI Card 2: Liquid Glass */}
        <motion.div
          className="liquid-glass liquid-sheen-interactive relative flex h-[172px] w-[254px] flex-col justify-between rounded-[24px] px-[24px] py-[22px]"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.56,
            delay: reducedMotion ? 0 : layerCDelay + 0.28,
            ease: LUXURY_EASE,
          }}
        >
          <span className="text-[54px] leading-none font-normal tracking-[-0.03em] text-white tabular-nums">
            98%
          </span>
          <div className="text-[13.5px] leading-[1.38] text-white/86">
            <p>Confiance rompue</p>
            <p>Dès que le départ est visible</p>
          </div>
        </motion.div>
      </div>

      {/* Layer C — Bottom-Center Editorial Copy & CTAs */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-[74px] left-[810px] z-20 w-[536px]"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : layerCDelay + 0.36,
          ease: LUXURY_EASE,
        }}
      >
        <p className="mb-[26px] text-[17.5px] leading-[1.46] font-normal text-white/92">
          Lorsque le départ d&apos;un client devient visible, la confiance est
          déjà rompue et le lien commercial perdu. Découvrez comment la
          SalesTech prévient l&apos;attrition et pérennise le lien.
        </p>

        <div className="flex items-center gap-[16px]">
          <button
            type="button"
            onClick={stopInteractiveClick()}
            className="liquid-sheen-interactive relative flex h-[60px] items-center gap-[18px] rounded-full bg-white pl-[26px] pr-[8px] text-[14.5px] font-semibold tracking-[0.01em] text-[#141416] uppercase whitespace-nowrap shadow-[0_18px_40px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <span>RAVIVER LA CONFIANCE</span>
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#FF6B0A] text-white">
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </button>

          <button
            type="button"
            onClick={stopInteractiveClick()}
            className="liquid-glass-dark-pill liquid-sheen-interactive relative flex h-[60px] items-center gap-[18px] rounded-full pl-[24px] pr-[8px] text-[14.5px] font-medium tracking-[0.01em] text-white uppercase whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <span>NOTRE APPROCHE</span>
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white text-[#141416]">
              <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </button>
        </div>
      </motion.div>

      {/* Layer C — Right-Side Liquid Glass Feature Card (Rétention & Fidélisation) */}
      <motion.article
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass-warm liquid-sheen-interactive absolute top-[232px] right-[86px] z-20 w-[344px] rounded-[26px] p-[16px]"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : layerCDelay + 0.44,
          ease: LUXURY_EASE,
        }}
      >
        <div className="flex items-center gap-[8px] px-[4px] pt-[2px] pb-[14px]">
          <span
            aria-hidden="true"
            className="h-[8px] w-[8px] rounded-full bg-[#4ADE80] shadow-[0_0_8px_rgba(74,222,128,0.9)]"
          />
          <span className="text-[14px] font-normal text-white/95">
            Rétention &amp; Fidélisation
          </span>
        </div>

        <div className="mb-[18px] h-[290px] w-full overflow-hidden rounded-[20px]">
          <img
            src={slide2PhoneImg}
            alt="Interaction client mobile"
            className="h-full w-full scale-[1.03] object-cover"
            draggable={false}
          />
        </div>

        <h2 className="px-[4px] text-[18.5px] leading-tight font-medium text-white">
          Rétention &amp; Fidélisation
        </h2>
        <p className="mt-[3px] mb-[16px] px-[4px] text-[13.5px] font-normal text-white/82">
          contact@salestech.io
        </p>

        <button
          type="button"
          onClick={stopInteractiveClick()}
          className="liquid-sheen-interactive relative flex h-[58px] w-full items-center justify-between rounded-full bg-gradient-to-r from-[#F95C05] to-[#FF7614] pl-[24px] pr-[7px] text-[14px] font-semibold tracking-[0.02em] text-white uppercase whitespace-nowrap shadow-[0_12px_28px_rgba(165,48,0,0.34)] transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          <span>PRENDRE CONTACT</span>
          <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white text-[#141416]">
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
        </button>
      </motion.article>

      {/* Layer C — Bottom-Right Circular Liquid Glass Controls («, >|, 02, 03) */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="absolute right-[86px] bottom-[74px] z-20 flex items-center gap-[10px]"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : layerCDelay + 0.52,
          ease: LUXURY_EASE,
        }}
      >
        <button
          type="button"
          aria-label="Retour à la slide précédente"
          onClick={stopInteractiveClick(onRequestPrev)}
          className="liquid-glass liquid-sheen-interactive relative flex h-[54px] w-[54px] items-center justify-center rounded-full text-white/90 transition-transform duration-200 hover:scale-[1.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
        >
          <ChevronsLeft className="h-[18px] w-[18px]" strokeWidth={1.85} />
        </button>

        <button
          type="button"
          aria-label="Rejouer l'animation"
          onClick={stopInteractiveClick(onRequestReplay)}
          className="liquid-glass liquid-sheen-interactive relative flex h-[54px] w-[54px] items-center justify-center rounded-full text-white/90 transition-transform duration-200 hover:scale-[1.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
        >
          <SkipForward className="h-[16px] w-[16px]" strokeWidth={1.85} />
        </button>

        {(['02', '03'] as const).map((num) => {
          const isCurrent = activePageDot === num;
          return (
            <button
              key={num}
              type="button"
              aria-label={`Chapitre ${num}`}
              aria-pressed={isCurrent}
              onClick={stopInteractiveClick(() => setActivePageDot(num))}
              className={`liquid-glass liquid-sheen-interactive relative flex h-[54px] w-[54px] items-center justify-center rounded-full text-[14.5px] font-medium tabular-nums transition-all duration-200 hover:scale-[1.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 ${
                isCurrent
                  ? 'border-white/40 text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {num}
            </button>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
