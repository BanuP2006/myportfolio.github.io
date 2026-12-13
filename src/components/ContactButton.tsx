import type { MouseEvent } from 'react';
import { ArrowDownRight } from 'lucide-react';

interface ContactButtonProps {
  className?: string;
}

export function ContactButton({ className = '' }: ContactButtonProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <a
      href="#contact"
      onClick={handleClick}
      className={`contact-pill-btn group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] sm:px-8 sm:py-4 sm:text-base ${className}`}
    >
      <span>Contact Me</span>
      <ArrowDownRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-5 sm:w-5"
        aria-hidden="true"
      />
    </a>
  );
}
