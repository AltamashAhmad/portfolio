import Reveal from './fx/Reveal';

// Eyebrow + big title (with an optional serif-italic accent word) + subtitle.
function SectionHeading({ eyebrow, title, accent, after = '', subtitle, align = 'left', children }) {
  const centered = align === 'center';
  return (
    <Reveal className={`mb-12 sm:mb-14 ${centered ? 'mx-auto max-w-3xl text-center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
        {title}{' '}
        {accent && <span className="font-serif font-normal italic text-gradient pr-1">{accent}</span>}
        {after}
      </h2>
      {subtitle && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      {children}
    </Reveal>
  );
}

export default SectionHeading;
