import { useMemo, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.48'],
  });

  const { words, totalChars } = useMemo(() => {
    const splitWords = text.split(' ');
    let count = 0;
    const mapped = splitWords.map((word) => {
      const chars = Array.from(word).map((char) => {
        const index = count;
        count += 1;
        return { char, index };
      });
      return { word, chars };
    });
    return { words: mapped, totalChars: Math.max(count, 1) };
  }, [text]);

  if (shouldReduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((wordObj, wordIndex) => (
        <span key={`${wordObj.word}-${wordIndex}`}>
          <span
            className="inline-block whitespace-nowrap"
            aria-hidden="true"
          >
            {wordObj.chars.map(({ char, index }) => {
              const start = index / totalChars;
              const end = Math.min(1, (index + 1) / totalChars);
              return (
                <AnimatedChar
                  key={`${index}-${char}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
