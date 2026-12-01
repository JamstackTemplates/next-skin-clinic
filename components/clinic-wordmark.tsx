export function ClinicWordmark({ name, location, inverse = false }: {
  name: string;
  location?: string;
  inverse?: boolean;
}) {
  const parts = /^(.+)\s+(Skin Clinic)$/i.exec(name);
  const subtitle = [parts?.[2], location].filter(Boolean).join(' · ');
  return (
    <span className="flex min-w-0 flex-col gap-1">
      <span className={`font-display leading-none wrap-anywhere ${inverse
        ? 'text-[1.75rem] text-cobalt-ink'
        : 'text-[1.7rem] tracking-[-0.02em] text-ink transition-colors group-hover:text-primary-ink sm:text-[1.9rem]'}`}>
        {parts?.[1] ?? name}
      </span>
      {subtitle && (
        <span className={`font-mono text-[0.64rem] tracking-[0.22em] uppercase wrap-anywhere ${inverse ? 'text-cobalt-muted' : 'font-medium text-primary-ink'}`}>
          {subtitle}
        </span>
      )}
    </span>
  );
}
