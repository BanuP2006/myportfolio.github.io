import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { PhotoFrame } from '../components/PhotoFrame';
import { SectionHeading } from '../components/SectionHeading';
import { ACTIVITIES, type ActivityGroup } from '../data/portfolio';

interface ActivityCardProps {
  group: ActivityGroup;
  index: number;
  total: number;
}

function ActivityCard({ group, index, total }: ActivityCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [canStick, setCanStick] = useState(false);

  const stickyTop = 28 + index * 24;

  useEffect(() => {
    const checkFits = () => {
      const cardEl = cardRef.current;
      if (!cardEl) return;
      const cardHeight = cardEl.getBoundingClientRect().height;
      const fitsViewport = cardHeight + stickyTop + 32 <= window.innerHeight;
      setCanStick(fitsViewport);
    };

    checkFits();

    const observer = new ResizeObserver(checkFits);
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    window.addEventListener('resize', checkFits);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkFits);
    };
  }, [stickyTop]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const useSticky = canStick && !shouldReduceMotion;

  const photos = group.items.filter((item) => item.photoKey);

  const cardAccents = [
    {
      index: 'text-[#7DD3FC]',
      title: 'bg-gradient-to-r from-white to-[#BAE6FD] bg-clip-text text-transparent',
      badge: 'border-sky-400/25 bg-sky-400/10 text-[#7DD3FC]',
      dot: 'bg-[#38BDF8]',
    },
    {
      index: 'text-[#F0ABFC]',
      title: 'bg-gradient-to-r from-white to-[#F5D0FE] bg-clip-text text-transparent',
      badge: 'border-fuchsia-400/25 bg-fuchsia-400/10 text-[#F0ABFC]',
      dot: 'bg-[#E879F9]',
    },
    {
      index: 'text-[#FDBA74]',
      title: 'bg-gradient-to-r from-white to-[#FED7AA] bg-clip-text text-transparent',
      badge: 'border-orange-400/25 bg-orange-400/10 text-[#FDBA74]',
      dot: 'bg-[#FB923C]',
    },
  ];
  const accent = cardAccents[index % cardAccents.length];

  return (
    <div
      ref={wrapperRef}
      style={{
        position: useSticky ? 'sticky' : 'relative',
        top: useSticky ? `${stickyTop}px` : undefined,
        zIndex: 10 + index,
      }}
      className="w-full"
    >
      <motion.article
        ref={cardRef}
        style={useSticky ? { scale } : undefined}
        className="origin-top rounded-3xl border border-white/12 bg-[#141418] p-6 shadow-2xl shadow-black/60 sm:p-8 lg:p-10"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <span
              className={`text-xs font-bold uppercase tracking-[0.2em] ${accent.index}`}
            >
              0{index + 1} / 0{total}
            </span>
            <h3
              className={`mt-1 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black uppercase leading-none tracking-tight ${accent.title}`}
            >
              {group.title}
            </h3>
          </div>
          {group.subtitle && (
            <span
              className={`rounded-full border px-4 py-1 text-xs font-medium uppercase tracking-[0.14em] ${accent.badge}`}
            >
              {group.subtitle}
            </span>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Activity list */}
          <ul className="space-y-3.5 lg:col-span-6">
            {group.items.map((item) => (
              <li
                key={item.text}
                className="flex items-start gap-3 text-[clamp(0.95rem,1.15vw,1.1rem)] font-light leading-relaxed text-[#D7E2EA]"
              >
                <span
                  aria-hidden="true"
                  className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          {/* Activity photos */}
          {photos.length > 0 && (
            <div
              className={`grid gap-3 lg:col-span-6 ${
                photos.length === 1
                  ? 'grid-cols-1'
                  : photos.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {photos.map((item) => (
                <PhotoFrame
                  key={item.photoKey}
                  photoKey={item.photoKey!}
                  alt={item.photoAlt ?? item.text}
                  label={item.text}
                  className={`w-full rounded-xl border border-white/10 ${
                    photos.length === 1
                      ? 'aspect-[16/10]'
                      : photos.length === 2
                        ? 'aspect-[4/3]'
                        : 'aspect-[4/3]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export function Activities() {
  return (
    <section
      id="activities"
      className="relative bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px]">
        <FadeIn>
          <SectionHeading>Activities</SectionHeading>
        </FadeIn>

        <div className="mt-12 flex flex-col gap-8 sm:mt-16 sm:gap-10">
          {ACTIVITIES.map((group, index) => (
            <ActivityCard
              key={group.id}
              group={group}
              index={index}
              total={ACTIVITIES.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
