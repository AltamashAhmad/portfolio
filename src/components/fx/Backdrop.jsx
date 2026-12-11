// Fixed page background: engineering grid, faint top glow and film grain.
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid mask-radial absolute inset-0" />
      <div className="absolute left-1/2 top-[-20%] h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px] dark:bg-blue-600/10" />
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]" />
    </div>
  );
}

export default Backdrop;
