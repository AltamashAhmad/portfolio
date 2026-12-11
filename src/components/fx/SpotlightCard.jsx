// A card whose border and background glow follow the cursor (styles in index.css).
function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
  };

  return (
    <Tag onMouseMove={handleMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export default SpotlightCard;
