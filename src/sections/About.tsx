import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Dna, Palette, Stethoscope } from 'lucide-react';
import { AnimatedText } from '../components/AnimatedText';
import { FadeIn } from '../components/FadeIn';
import { SectionHeading } from '../components/SectionHeading';
import { ABOUT } from '../data/portfolio';

export function About() {
  const shouldReduceMotion = useReducedMotion();

  const floatAnimation = (yOffset: number, duration: number, rotate: number) =>
    shouldReduceMotion
      ? undefined
      : {
          y: [0, yOffset, 0],
          rotate: [0, rotate, 0],
          transition: {
            duration,
            repeat: Infinity,
            ease: 'easeInOut' as const,
          },
        };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* Floating Corner Icons */}
      <motion.div
        aria-hidden="true"
        animate={floatAnimation(-14, 6, 6)}
        className="pointer-events-none absolute left-4 top-8 text-cyan-400/[0.13] sm:left-10 sm:top-14"
      >
        <Stethoscope className="h-16 w-16 sm:h-24 sm:w-24 lg:h-32 lg:w-32" strokeWidth={1.25} />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={floatAnimation(16, 7, -8)}
        className="pointer-events-none absolute right-4 top-10 text-purple-400/[0.13] sm:right-10 sm:top-16"
      >
        <Dna className="h-16 w-16 sm:h-24 sm:w-24 lg:h-32 lg:w-32" strokeWidth={1.25} />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={floatAnimation(-12, 6.5, -6)}
        className="pointer-events-none absolute bottom-10 left-4 text-fuchsia-400/[0.13] sm:bottom-16 sm:left-10"
      >
        <Palette className="h-16 w-16 sm:h-24 sm:w-24 lg:h-32 lg:w-32" strokeWidth={1.25} />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={floatAnimation(14, 7.5, 8)}
        className="pointer-events-none absolute bottom-8 right-4 text-orange-400/[0.13] sm:bottom-14 sm:right-10"
      >
        <Cpu className="h-16 w-16 sm:h-24 sm:w-24 lg:h-32 lg:w-32" strokeWidth={1.25} />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <FadeIn>
          <SectionHeading>About Me</SectionHeading>
        </FadeIn>

        {/* Welcome Note */}
        <FadeIn delay={0.08} className="mt-8 sm:mt-12">
          <p className="max-w-3xl text-[clamp(1rem,1.4vw,1.25rem)] font-light leading-relaxed text-[#D7E2EA]/85">
            {ABOUT.welcomeNote}
          </p>
        </FadeIn>

        {/* Biography with scroll-driven character reveal */}
        <div className="mt-12 sm:mt-16">
          <AnimatedText
            text={ABOUT.biography}
            className="text-[clamp(1.35rem,3vw,2.6rem)] font-medium leading-[1.35] text-[#D7E2EA]"
          />
        </div>

        {/* Structured Info Blocks */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {ABOUT.infoBlocks.map((block, index) => {
            const labelColors = [
              'text-[#67E8F9]',
              'text-[#F0ABFC]',
              'text-[#FDBA74]',
              'text-[#C4B5FD]',
              'text-[#7DD3FC]',
              'text-[#FDA4AF]',
              'text-[#6EE7B7]',
            ];
            const labelColor = labelColors[index % labelColors.length];

            return (
              <FadeIn
                key={block.label}
                delay={Math.min(index * 0.05, 0.3)}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/20"
              >
                <div>
                  <h3
                    className={`text-xs font-bold uppercase tracking-[0.16em] ${labelColor}`}
                  >
                    {block.label}
                  </h3>
                  <p className="mt-3 text-[clamp(0.95rem,1.15vw,1.08rem)] font-light leading-relaxed text-[#D7E2EA]">
                    {block.value}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Vision as a Large Quote */}
        <FadeIn className="mt-16 sm:mt-24">
          <figure className="rounded-3xl border border-fuchsia-400/20 bg-gradient-to-br from-[#7621B0]/15 via-white/[0.03] to-[#BE4C00]/10 p-7 sm:p-12 lg:p-16">
            <figcaption className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0ABFC]">
              Vision
            </figcaption>
            <blockquote className="mt-4 bg-gradient-to-r from-white via-[#F5D0FE] to-[#FDBA74] bg-clip-text text-[clamp(1.45rem,3.4vw,3rem)] font-bold leading-[1.2] tracking-[-0.015em] text-transparent">
              {ABOUT.vision}
            </blockquote>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
