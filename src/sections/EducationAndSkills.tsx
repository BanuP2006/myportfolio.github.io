import { FadeIn } from '../components/FadeIn';
import { PhotoFrame } from '../components/PhotoFrame';
import { SectionHeading } from '../components/SectionHeading';
import { EDUCATION, SKILLS } from '../data/portfolio';

export function EducationAndSkills() {
  return (
    <section
      id="education"
      className="relative rounded-t-[2rem] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[3rem] sm:px-8 sm:py-28 lg:rounded-t-[4rem] lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Education Heading */}
        <FadeIn>
          <SectionHeading variant="dark">Education</SectionHeading>
        </FadeIn>

        {/* Education Numbered List 01-04 */}
        <ol className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200 sm:mt-16">
          {EDUCATION.map((item, idx) => {
            const levelBadges = [
              'bg-sky-50 text-sky-800 border-sky-200',
              'bg-purple-50 text-purple-800 border-purple-200',
              'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
              'bg-amber-50 text-amber-800 border-amber-200',
            ];
            const badgeClass = levelBadges[idx % levelBadges.length];

            return (
              <li key={item.number} className="py-8 sm:py-12">
                <FadeIn className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
                  {/* Number */}
                  <div className="md:col-span-2">
                    <span className="bg-gradient-to-b from-[#7621B0] via-[#B600A8] to-[#BE4C00] bg-clip-text text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-none tracking-tight text-transparent">
                      {item.number}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-6">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] ${badgeClass}`}
                    >
                      {item.level}
                    </span>
                    <h3 className="mt-3 text-[clamp(1.2rem,2vw,1.75rem)] font-bold leading-snug text-[#0C0C0C]">
                      {item.institution}
                    </h3>
                    {item.details && (
                      <p className="mt-3 text-[clamp(0.95rem,1.1vw,1.05rem)] font-normal leading-relaxed text-neutral-600">
                        {item.details}
                      </p>
                    )}
                  </div>

                  {/* Photo */}
                  <div className="md:col-span-4">
                    <PhotoFrame
                      photoKey={item.photoKey}
                      alt={item.photoAlt}
                      lightTheme
                      className="aspect-[16/10] w-full rounded-2xl border border-neutral-200 shadow-sm"
                    />
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ol>

        {/* Skills Subsection */}
        <div className="mt-20 sm:mt-28">
          <FadeIn>
            <SectionHeading variant="dark">Skills</SectionHeading>
          </FadeIn>

          <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200 sm:mt-14">
            {SKILLS.map((row, idx) => {
              const categoryAccents = [
                {
                  title: 'text-[#6D28D9]',
                  pill: 'border-purple-200/80 bg-purple-50/50 text-purple-950',
                },
                {
                  title: 'text-[#0E7490]',
                  pill: 'border-cyan-200/80 bg-cyan-50/50 text-cyan-950',
                },
                {
                  title: 'text-[#A21CAF]',
                  pill: 'border-fuchsia-200/80 bg-fuchsia-50/50 text-fuchsia-950',
                },
                {
                  title: 'text-[#B45309]',
                  pill: 'border-amber-200/80 bg-amber-50/50 text-amber-950',
                },
                {
                  title: 'text-[#BE185D]',
                  pill: 'border-pink-200/80 bg-pink-50/50 text-pink-950',
                },
              ];
              const accent = categoryAccents[idx % categoryAccents.length];

              return (
                <FadeIn
                  key={row.category}
                  className="grid grid-cols-1 items-baseline gap-4 py-6 sm:py-8 md:grid-cols-12 md:gap-8"
                >
                  <h3
                    className={`text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold uppercase tracking-tight md:col-span-4 ${accent.title}`}
                  >
                    {row.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2.5 md:col-span-8">
                    {row.items.map((skill) => (
                      <li
                        key={`${row.category}-${skill}`}
                        className={`rounded-full border px-4 py-1.5 text-[clamp(0.875rem,1.05vw,1rem)] font-medium ${accent.pill}`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
