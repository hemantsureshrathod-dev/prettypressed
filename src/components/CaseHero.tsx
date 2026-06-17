import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CaseHeroProps {
  onShopClick: () => void;
  onCustomClick: () => void;
}

export const CaseHero: React.FC<CaseHeroProps> = ({ onShopClick, onCustomClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Swatches displayed inside the custom box
  const swatches = [
    { id: 1, name: 'Milky Blush Nude', shape: 'coffin', bg: 'bg-[#FBF1EC] border border-[#E8C4C4]', accent: null, rotate: -25, x: -60, y: 15 },
    { id: 2, name: 'Classic Blush Pink', shape: 'almond', bg: 'bg-[#E8C4C4]', accent: null, rotate: -12, x: -30, y: 5 },
    { id: 3, name: 'Crimson Royale', shape: 'almond', bg: 'bg-[#7A1F3D]', accent: 'gold-foil', rotate: 0, x: 0, y: 0 },
    { id: 4, name: 'Midnight Velvet', shape: 'coffin', bg: 'bg-[#4A1226]', accent: 'gold-cuff', rotate: 12, x: 30, y: 5 },
    { id: 5, name: 'Glaze Pearl Chrome', shape: 'almond', bg: 'bg-gradient-to-tr from-[#FBF1EC] via-[#E8C4C4] to-[#C9A227]/40', accent: 'shimmer', rotate: 25, x: 60, y: 15 },
  ];

  // Animation variants
  const wordmarkVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const caseLidVariants = {
    closed: { rotateX: 0 },
    open: { 
      rotateX: -115, 
      y: -10, 
      z: 50,
      transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  const swatchVariants = (targetRotate: number, targetX: number, targetY: number) => ({
    closed: { rotate: 0, x: 0, y: 30, opacity: 0.4 },
    open: { 
      rotate: targetRotate, 
      x: targetX, 
      y: targetY, 
      opacity: 1,
      transition: { 
        duration: 0.9, 
        ease: [0.34, 1.56, 0.64, 1], // Playful elastic pop for fanning nails
        delay: 0.4 
      }
    }
  });

  // Render SVG nails based on shapes requested
  const renderNailShape = (shape: string, bgClass: string, accentType: string | null) => {
    // Almond shape SVG path (rounded, tapered tip)
    // Coffin shape SVG path (flat squared-off tip, tapered sides)
    const isAlmond = shape === 'almond';
    
    return (
      <div className="relative w-12 h-24 mx-auto filter drop-shadow-md transition-transform duration-300 hover:scale-110 cursor-pointer">
        <svg 
          viewBox="0 0 100 200" 
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Nail base shape */}
          <path
            d={isAlmond 
              ? "M20 70 C 20 20, 80 20, 80 70 L 76 170 C 74 190, 26 190, 24 170 Z" // Almond: tapered & rounded
              : "M22 80 L 32 30 C 34 25, 66 25, 68 30 L 78 80 L 72 170 C 70 190, 30 190, 28 170 Z" // Coffin: flat tip
            }
            className={`fill-current text-opacity-100 ${bgClass.includes('bg-') ? '' : 'text-cream'}`}
            style={{
              fill: bgClass.includes('bg-[#') 
                ? bgClass.split('bg-[')[1].split(']')[0] 
                : undefined
            }}
          />

          {/* Accent layers */}
          {accentType === 'gold-foil' && (
            <path
              d="M 35 25 Q 50 15 65 25 Q 60 50 30 45 Z"
              fill="#C9A227"
              className="opacity-90"
              style={{ filter: 'drop-shadow(0px 1px 1px rgba(0,0,0,0.15))' }}
            />
          )}

          {accentType === 'gold-cuff' && (
            <path
              d="M 24 165 C 24 165, 50 185, 76 165 C 74 185, 26 185, 24 165 Z"
              fill="#C9A227"
            />
          )}

          {accentType === 'shimmer' && (
            <ellipse 
              cx="50" 
              cy="100" 
              rx="15" 
              ry="60" 
              fill="url(#shimmer-grad)"
              className="opacity-50"
            />
          )}

          {/* Gloss overlay to look 3D and salon-finished */}
          <path
            d={isAlmond 
              ? "M25 70 C 25 35, 45 35, 45 70 L 41 165 C 41 175, 29 175, 28 165 Z"
              : "M27 80 L 35 37 C 36 33, 48 33, 49 37 L 49 80 L 43 165 C 43 175, 31 175, 30 165 Z"
            }
            fill="white"
            className="opacity-15"
          />

          {/* Definitions */}
          <defs>
            <linearGradient id="shimmer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#C9A227" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#7A1F3D" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Small gold sparkle badge if it's the signature design (Crimson Royale) */}
        {accentType === 'gold-foil' && (
          <div className="absolute -top-1 -right-1 bg-gold rounded-full p-0.5 shadow-sm">
            <Sparkles className="w-3 h-3 text-aubergine-black" />
          </div>
        )}
      </div>
    );
  };

  // Trigger Case Opening
  const handleReveal = () => {
    setIsOpen(true);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-aubergine-black px-4 py-16 md:py-24 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,31,61,0.15)_0%,rgba(26,14,18,0)_70%)] pointer-events-none" />

      <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Side: Copy */}
        <motion.div 
          className="lg:col-span-6 text-center lg:text-left space-y-6 flex flex-col items-center lg:items-start"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } }
          }}
        >
          {/* Label tag */}
          <motion.span 
            className="font-sans text-xs font-bold tracking-widest text-gold uppercase border border-gold/30 px-3 py-1 bg-gold/5"
            variants={wordmarkVariants}
          >
            Salon Nails in Minutes
          </motion.span>

          {/* Heading Serif */}
          <motion.h1 
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.15] tracking-tight max-w-xl"
            variants={wordmarkVariants}
          >
            Your instant glow-up, <br className="hidden md:inline" />
            <span className="text-rose">made by hand.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="font-sans text-base md:text-lg text-rose/80 font-normal leading-relaxed max-w-lg"
            variants={wordmarkVariants}
          >
            Ditch the salon damage. Pretty Pressed offers custom, reusable, and handcrafted press-on sets designed to fit your unique nails perfectly. Crafted by hand, worn with confidence.
          </motion.p>

          {/* CTA Actions */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
            variants={wordmarkVariants}
          >
            <button
              onClick={onShopClick}
              className="group bg-burgundy hover:bg-burgundy-deep text-cream px-8 py-3.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border border-burgundy focus:outline-none focus:ring-2 focus:ring-gold"
            >
              Shop the Collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onCustomClick}
              className="border border-rose/40 hover:border-gold hover:text-gold text-cream px-8 py-3.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-gold bg-transparent"
            >
              Design Your Own
            </button>
          </motion.div>

          {/* Note disclosure under buttons */}
          <motion.p 
            className="text-xs text-rose/55 font-mono uppercase tracking-wider"
            variants={wordmarkVariants}
          >
            🇮🇳 Shipping across India • Hand-painted to order
          </motion.p>
        </motion.div>

        {/* Right Side: Interactive "Open the Case" container */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[380px] md:min-h-[480px] w-full">
          
          {/* Animated Case Frame */}
          <div className="relative w-full max-w-[340px] md:max-w-[420px] aspect-[4/3] flex items-center justify-center">
            
            {/* Box Base (Clear Acrylic Tray) */}
            <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden">
              {/* Internal velvet fabric look */}
              <div className="absolute inset-2 bg-gradient-to-b from-[#11080b] to-[#1a0e12] border border-white/5 rounded" />
              
              {/* Swatch Fanned Array */}
              <div className="relative flex items-center justify-center w-full h-full pt-6">
                {swatches.map((s) => {
                  const reduceOrOpen = prefersReducedMotion || isOpen;
                  const finalRotate = reduceOrOpen ? s.rotate : 0;
                  const finalX = reduceOrOpen ? s.x : 0;
                  const finalY = reduceOrOpen ? s.y : 30;
                  const finalOpacity = reduceOrOpen ? 1 : 0.4;

                  return (
                    <motion.div
                      key={s.id}
                      className="absolute origin-bottom cursor-pointer"
                      style={{ bottom: '25%' }}
                      variants={prefersReducedMotion ? undefined : swatchVariants(s.rotate, s.x, s.y)}
                      initial={prefersReducedMotion ? false : "closed"}
                      animate={prefersReducedMotion ? false : isOpen ? "open" : "closed"}
                      custom={s}
                      {...(prefersReducedMotion ? {
                        style: {
                          bottom: '25%',
                          transform: `rotate(${finalRotate}deg) translate(${finalX}px, ${finalY}px)`,
                          opacity: finalOpacity
                        }
                      } : {})}
                    >
                      {renderNailShape(s.shape, s.bg, s.accent)}
                      
                      {/* Sub-label under swatch that highlights name on hover */}
                      <span className="absolute bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap bg-burgundy-deep/90 border border-gold/30 text-[10px] text-gold font-mono uppercase tracking-widest px-2 py-0.5 opacity-0 hover:opacity-100 transition-opacity duration-200">
                        {s.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Box Lid (Tilt-up Acrylic Lid) */}
            <motion.div 
              className="absolute inset-0 border-2 border-white/20 rounded-lg shadow-inner bg-white/10 origin-top cursor-pointer flex items-center justify-center z-20 group"
              style={{ 
                perspective: '1000px',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden'
              }}
              variants={prefersReducedMotion ? undefined : caseLidVariants}
              initial={prefersReducedMotion ? false : "closed"}
              animate={prefersReducedMotion ? false : isOpen ? "open" : "closed"}
              onClick={handleReveal}
              {...(prefersReducedMotion && isOpen ? { style: { display: 'none' } } : {})}
            >
              {/* Lid Label Labeling */}
              {!isOpen && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-aubergine-black/40 group-hover:bg-aubergine-black/20 transition-colors rounded-lg">
                  <div className="border border-gold/40 px-4 py-3 bg-aubergine-black/80 shadow-lg relative max-w-[200px]">
                    <span className="font-serif text-lg tracking-wider text-cream block">Pretty Pressed</span>
                    <span className="font-sans text-[9px] font-bold tracking-widest text-gold uppercase block mt-1">
                      Handmade Custom Set
                    </span>
                    <div className="absolute -inset-0.5 border border-gold/15 pointer-events-none" />
                  </div>
                  
                  <span className="mt-4 text-xs font-sans text-cream/70 tracking-widest uppercase flex items-center gap-1.5 animate-pulse">
                    Tap to open case
                  </span>
                </div>
              )}
              
              {/* Lid glass reflection sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 rounded-lg" />
            </motion.div>

            {/* Reclose trigger shown after opened */}
            {isOpen && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                className="absolute -bottom-8 bg-burgundy/80 hover:bg-burgundy text-cream text-[10px] uppercase tracking-widest px-3 py-1 font-mono border border-rose/30 shadow-md hover:text-gold transition-colors focus:outline-none focus:ring-1 focus:ring-gold"
              >
                Close Box Lid
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
