export default function FloatingElements() {
  const elements = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 100 + 50,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute rounded-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 blur-xl animate-float"
          style={{
            width: `${el.size}px`,
            height: `${el.size}px`,
            left: `${el.left}%`,
            top: '-10%',
            animationDelay: `${el.delay}s`,
            animationDuration: `${el.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
