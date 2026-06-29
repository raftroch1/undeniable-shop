export function Starburst({ className }: { className?: string }) {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      className={className}
    >
      {/* 4-point starburst */}
      <polygon
        points="40,0 48,32 80,40 48,48 40,80 32,48 0,40 32,32"
        fill="currentColor"
        className="text-pink-400"
      />
      {/* Inner diamond */}
      <polygon
        points="40,20 60,40 40,60 20,40"
        fill="currentColor"
        className="text-yellow-300"
      />
    </svg>
  );
}
