const particleCount = 24;
const particles = Array.from({ length: particleCount }, (_, index) => ({
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: `${Math.random() * 4 + 2}px`,
  delay: `${Math.random() * 8}s`,
  opacity: 0.08 + Math.random() * 0.14,
}));

export function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_28%)] opacity-40" />
      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white/20 blur-[1px] animate-particle"
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
}
