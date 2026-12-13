interface SectionHeadingProps {
  children: string;
  className?: string;
  variant?: 'light' | 'dark';
}

export function SectionHeading({
  children,
  className = '',
  variant = 'light',
}: SectionHeadingProps) {
  const gradientClass =
    variant === 'dark' ? 'heading-gradient-dark' : 'heading-gradient';

  return (
    <h2 className={`${gradientClass} break-words ${className}`}>{children}</h2>
  );
}
