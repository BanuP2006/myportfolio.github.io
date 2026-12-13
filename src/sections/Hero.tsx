import { ImageIcon } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';
import { Magnet } from '../components/Magnet';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { getPhoto } from '../utils/photos';

export function Hero() {
  const mainPhoto = getPhoto('main');

  return (
    <header
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0C0C0C]"
    >
      {/* Background Photo or Labelled Placeholder */}
      {mainPhoto ? (
        <img
          src={mainPhoto}
          alt="Maneesha Gunathilaka hero portrait"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          role="img"
          aria-label="Hero background placeholder: main photo"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#1d1a26_0%,#0C0C0C_72%)]"
        >
          <div className="pointer-events-none flex flex-col items-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-3 text-center opacity-50">
            <ImageIcon className="h-5 w-5 text-[#BBCCD7]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
              main
            </span>
            <span className="text-[11px] font-light text-[#D7E2EA]/80">
              src/assets/photos/main.(jpg|jpeg|png|webp)
            </span>
          </div>
        </div>
      )}

      {/* Dark Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/75 via-[#0C0C0C]/55 to-[#0C0C0C]/95"
        aria-hidden="true"
      />

      {/* Top Navigation */}
      <nav
        aria-label="Primary navigation"
        className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-center px-4 pt-6 sm:justify-end sm:px-8 sm:pt-8 lg:px-12"
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-white/10 bg-[#0C0C0C]/55 px-4 py-2.5 backdrop-blur-md sm:gap-x-7 sm:px-7 sm:py-3">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.12em] text-[#D7E2EA]/85 transition-colors duration-200 hover:text-[#F0ABFC] focus-visible:text-[#F0ABFC] sm:text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Center Huge One-Line Heading */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-3 py-10 sm:px-6 lg:px-10">
        <h1
          className="w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-[-0.03em] text-transparent"
          style={{
            fontSize: 'clamp(1.75rem, 8.6vw, 138px)',
            backgroundImage: 'linear-gradient(180deg, #FFFFFF 15%, #BBCCD7 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          {PROFILE.heroHeading}
        </h1>
      </div>

      {/* Bottom Row: Tagline + Magnetic Contact Button */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-5 pb-8 sm:flex-row sm:items-end sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
        <p className="max-w-md text-[clamp(0.95rem,1.4vw,1.25rem)] font-light leading-snug tracking-wide text-[#D7E2EA]">
          <span className="font-normal text-[#F5D0FE]">Creative Medical Student &amp; Designer</span><span className="text-[#D7E2EA]/75">, </span><span className="text-[#FDBA74]">Gampaha, Sri Lanka</span>
        </p>

        <div className="self-start sm:self-end">
          <Magnet>
            <ContactButton />
          </Magnet>
        </div>
      </div>
    </header>
  );
}
