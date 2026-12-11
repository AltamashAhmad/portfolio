// Endless horizontal strip. The children are rendered twice so the loop is seamless.
function Marquee({ children, reverse = false, className = '' }) {
  return (
    <div className={`mask-fade-x flex overflow-hidden ${className}`}>
      <div
        className="marquee-track flex w-max shrink-0 animate-marquee gap-3 pr-3"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {children}
        <div className="flex gap-3" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Marquee;
