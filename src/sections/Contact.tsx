import {
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const contactLinks = [
    {
      label: 'WhatsApp',
      detail: PROFILE.phoneDisplay,
      href: PROFILE.whatsappHref,
      icon: MessageCircle,
      external: true,
      labelColor: 'text-[#4ADE80]',
      iconBg: 'bg-emerald-400/10 text-[#4ADE80] group-hover:bg-emerald-400/20',
      hoverBorder: 'hover:border-emerald-400/45',
    },
    {
      label: 'Phone',
      detail: PROFILE.phoneDisplay,
      href: PROFILE.phoneHref,
      icon: Phone,
      external: false,
      labelColor: 'text-[#38BDF8]',
      iconBg: 'bg-sky-400/10 text-[#38BDF8] group-hover:bg-sky-400/20',
      hoverBorder: 'hover:border-sky-400/45',
    },
    {
      label: 'Email',
      detail: PROFILE.email,
      href: PROFILE.emailHref,
      icon: Mail,
      external: false,
      labelColor: 'text-[#FB923C]',
      iconBg: 'bg-orange-400/10 text-[#FB923C] group-hover:bg-orange-400/20',
      hoverBorder: 'hover:border-orange-400/45',
    },
    {
      label: 'Instagram',
      detail: '@maneesha_bp',
      href: PROFILE.instagramHref,
      icon: Instagram,
      external: true,
      labelColor: 'text-[#F472B6]',
      iconBg: 'bg-pink-400/10 text-[#F472B6] group-hover:bg-pink-400/20',
      hoverBorder: 'hover:border-pink-400/45',
    },
    {
      label: 'LinkedIn',
      detail: 'Maneesha Gunathilaka',
      href: PROFILE.linkedinHref,
      icon: Linkedin,
      external: true,
      labelColor: 'text-[#60A5FA]',
      iconBg: 'bg-blue-400/10 text-[#60A5FA] group-hover:bg-blue-400/20',
      hoverBorder: 'hover:border-blue-400/45',
    },
  ];

  return (
    <footer
      id="contact"
      className="relative border-t border-white/10 bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px]">
        <FadeIn>
          <SectionHeading>Contact</SectionHeading>
        </FadeIn>

        {/* Names */}
        <FadeIn delay={0.08} className="mt-10 space-y-2 sm:mt-14">
          <p className="text-[clamp(1.25rem,2.6vw,2.25rem)] font-bold leading-snug text-white">
            {PROFILE.fullName}
          </p>
          <p className="inline-block bg-gradient-to-r from-[#F0ABFC] via-[#C4B5FD] to-[#FDBA74] bg-clip-text text-[clamp(0.95rem,1.4vw,1.25rem)] font-semibold tracking-[0.14em] text-transparent">
            {PROFILE.nameWithInitials}
          </p>
        </FadeIn>

        {/* Contact Buttons */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {contactLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.label} delay={Math.min(idx * 0.05, 0.25)}>
                <Magnet padding={40} strength={0.18} className="w-full">
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={`group flex w-full items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 transition-colors duration-300 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${item.hoverBorder}`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${item.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-xs font-bold uppercase tracking-[0.16em] ${item.labelColor}`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-normal text-white sm:text-base">
                        {item.detail}
                      </span>
                    </span>
                  </a>
                </Magnet>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
