"use client";
export function MandalaBackground({ className = "" }: { className?: string }) {
  return (
    <div className={`fixed inset-0 z-0 overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
       <span
  className="devanagari"
  style={{
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    fontSize: "clamp(22rem, 45vw, 40rem)",
    lineHeight: 1,
    color: "rgba(200, 150, 44, 0.07)",
    textShadow: "0 0 100px rgba(200, 150, 44, 0.02)",
  }}
>
  ॐ
</span>
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] opacity-[0.04]" style={{ animation: "slowSpin 60s linear infinite" }} viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="450" cy="450" r="440" stroke="#c8962c" strokeWidth="0.5" />
        <circle cx="450" cy="450" r="400" stroke="#c8962c" strokeWidth="0.3" />
        <circle cx="450" cy="450" r="360" stroke="#c8962c" strokeWidth="0.5" />
        {Array.from({ length: 18 }).map((_, i) => { const a = (i * 20 * Math.PI) / 180; return <line key={i} x1={450 + 440 * Math.cos(a)} y1={450 + 440 * Math.sin(a)} x2={450 + 360 * Math.cos(a)} y2={450 + 360 * Math.sin(a)} stroke="#c8962c" strokeWidth="0.5" />; })}
        {Array.from({ length: 18 }).map((_, i) => { const a = ((i * 20 + 10) * Math.PI) / 180; const cx = 450 + 200 * Math.cos(a); const cy = 450 + 200 * Math.sin(a); return <ellipse key={i} cx={cx} cy={cy} rx="60" ry="20" transform={`rotate(${i * 20 + 100}, ${cx}, ${cy})`} stroke="#c8962c" strokeWidth="0.4" fill="none" />; })}
        <circle cx="450" cy="450" r="100" stroke="#c8962c" strokeWidth="0.5" />
        <circle cx="450" cy="450" r="60" stroke="#c8962c" strokeWidth="0.8" />
        <circle cx="450" cy="450" r="20" stroke="#c8962c" strokeWidth="1" />
        {Array.from({ length: 8 }).map((_, i) => { const a = (i * 45 * Math.PI) / 180; return <line key={i} x1={450 + 60 * Math.cos(a)} y1={450 + 60 * Math.sin(a)} x2={450 + 360 * Math.cos(a)} y2={450 + 360 * Math.sin(a)} stroke="#c8962c" strokeWidth="0.3" />; })}
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(5,12,36,0.8) 100%)" }} />
    </div>
  );
}

export function SubtleMandala({ size = 400, opacity = 0.03 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }} aria-hidden="true" className="pointer-events-none select-none">
      <circle cx="200" cy="200" r="195" stroke="#c8962c" strokeWidth="0.5" />
      <circle cx="200" cy="200" r="170" stroke="#c8962c" strokeWidth="0.3" />
      <circle cx="200" cy="200" r="140" stroke="#c8962c" strokeWidth="0.5" />
      <circle cx="200" cy="200" r="80" stroke="#c8962c" strokeWidth="0.5" />
      <circle cx="200" cy="200" r="40" stroke="#c8962c" strokeWidth="0.8" />
      {Array.from({ length: 18 }).map((_, i) => { const a = (i * 20 * Math.PI) / 180; return <line key={i} x1={200 + 40 * Math.cos(a)} y1={200 + 40 * Math.sin(a)} x2={200 + 170 * Math.cos(a)} y2={200 + 170 * Math.sin(a)} stroke="#c8962c" strokeWidth="0.3" />; })}
      {Array.from({ length: 9 }).map((_, i) => { const a = (i * 40 * Math.PI) / 180; const cx = 200 + 110 * Math.cos(a); const cy = 200 + 110 * Math.sin(a); return <ellipse key={i} cx={cx} cy={cy} rx="28" ry="10" transform={`rotate(${i * 40 + 90}, ${cx}, ${cy})`} stroke="#c8962c" strokeWidth="0.4" fill="none" />; })}
    </svg>
  );
}
