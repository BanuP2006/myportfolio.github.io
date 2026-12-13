import { ImageIcon } from 'lucide-react';
import { getPhoto } from '../utils/photos';

interface PhotoFrameProps {
  photoKey: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  lightTheme?: boolean;
  label?: string;
}

export function PhotoFrame({
  photoKey,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  lightTheme = false,
  label,
}: PhotoFrameProps) {
  const src = getPhoto(photoKey);

  if (src) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} loading="lazy" className={imgClassName} />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} (photo placeholder: ${photoKey})`}
      className={`flex flex-col items-center justify-center gap-2 overflow-hidden border border-dashed p-4 text-center ${
        lightTheme
          ? 'border-neutral-300 bg-neutral-100 text-neutral-600'
          : 'border-white/15 bg-white/[0.04] text-[#D7E2EA]/70'
      } ${className}`}
    >
      <ImageIcon
        className={`h-6 w-6 shrink-0 ${
          lightTheme ? 'text-neutral-400' : 'text-[#BBCCD7]/50'
        }`}
        aria-hidden="true"
      />
      <span
        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${
          lightTheme
            ? 'bg-neutral-200 text-neutral-800'
            : 'bg-white/10 text-[#BBCCD7]'
        }`}
      >
        {photoKey}
      </span>
      <span className="line-clamp-2 max-w-[22ch] text-xs font-light opacity-80">
        {label ?? alt}
      </span>
    </div>
  );
}
