import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { PhotoFrame } from '../components/PhotoFrame';
import { PHOTO_STRIP_ROW_1, PHOTO_STRIP_ROW_2 } from '../data/portfolio';

export function PhotoStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Opposite horizontal scroll-driven movement
  const xRow1 = useTransform(scrollYProgress, [0, 1], ['-8%', '-28%']);
  const xRow2 = useTransform(scrollYProgress, [0, 1], ['-28%', '-8%']);

  const row1Repeated = [
    ...PHOTO_STRIP_ROW_1,
    ...PHOTO_STRIP_ROW_1,
    ...PHOTO_STRIP_ROW_1,
  ];
  const row2Repeated = [
    ...PHOTO_STRIP_ROW_2,
    ...PHOTO_STRIP_ROW_2,
    ...PHOTO_STRIP_ROW_2,
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Photo showcase strip"
      className="relative w-full overflow-hidden bg-[#0C0C0C] py-12 sm:py-20"
    >
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Row 1: img1 - img7 */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: xRow1 }}
          className="flex w-max gap-4 will-change-transform sm:gap-6"
        >
          {row1Repeated.map((item, idx) => (
            <PhotoFrame
              key={`r1-${item.key}-${idx}`}
              photoKey={item.key}
              alt={item.alt}
              className="aspect-[4/3] w-[clamp(180px,24vw,340px)] shrink-0 rounded-2xl border border-white/10"
            />
          ))}
        </motion.div>

        {/* Row 2: img8 - img14 */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: xRow2 }}
          className="flex w-max gap-4 will-change-transform sm:gap-6"
        >
          {row2Repeated.map((item, idx) => (
            <PhotoFrame
              key={`r2-${item.key}-${idx}`}
              photoKey={item.key}
              alt={item.alt}
              className="aspect-[4/3] w-[clamp(180px,24vw,340px)] shrink-0 rounded-2xl border border-white/10"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
