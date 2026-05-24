interface JashdEmblemProps {
  className?: string;
  color?: string;
}

export default function JashdEmblem({ className = '', color = '#F0EDE6' }: JashdEmblemProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JASH.D Emblema Místico"
    >
      {/* Sacred geometric network - interconnected circles */}
      <g fill="none" stroke={color} strokeWidth="1.5" opacity="0.7">
        {/* Central horizontal web of nodes */}
        <circle cx="80" cy="220" r="6" />
        <circle cx="120" cy="190" r="5" />
        <circle cx="160" cy="210" r="7" />
        <circle cx="200" cy="200" r="8" />
        <circle cx="240" cy="210" r="7" />
        <circle cx="280" cy="190" r="5" />
        <circle cx="320" cy="220" r="6" />
        
        {/* Upper nodes */}
        <circle cx="100" cy="170" r="4" />
        <circle cx="140" cy="160" r="5" />
        <circle cx="200" cy="155" r="6" />
        <circle cx="260" cy="160" r="5" />
        <circle cx="300" cy="170" r="4" />
        
        {/* Lower nodes */}
        <circle cx="110" cy="250" r="4" />
        <circle cx="155" cy="265" r="5" />
        <circle cx="200" cy="275" r="6" />
        <circle cx="245" cy="265" r="5" />
        <circle cx="290" cy="250" r="4" />
        
        {/* Connecting lines - upper web */}
        <line x1="80" y1="220" x2="120" y2="190" />
        <line x1="120" y1="190" x2="160" y2="210" />
        <line x1="160" y1="210" x2="200" y2="200" />
        <line x1="200" y1="200" x2="240" y2="210" />
        <line x1="240" y1="210" x2="280" y2="190" />
        <line x1="280" y1="190" x2="320" y2="220" />
        
        {/* Cross connections */}
        <line x1="100" y1="170" x2="140" y2="160" />
        <line x1="140" y1="160" x2="200" y2="155" />
        <line x1="200" y1="155" x2="260" y2="160" />
        <line x1="260" y1="160" x2="300" y2="170" />
        <line x1="100" y1="170" x2="120" y2="190" />
        <line x1="300" y1="170" x2="280" y2="190" />
        <line x1="140" y1="160" x2="160" y2="210" />
        <line x1="260" y1="160" x2="240" y2="210" />
        <line x1="200" y1="155" x2="200" y2="200" />
        
        {/* Lower connections */}
        <line x1="80" y1="220" x2="110" y2="250" />
        <line x1="110" y1="250" x2="155" y2="265" />
        <line x1="155" y1="265" x2="200" y2="275" />
        <line x1="200" y1="275" x2="245" y2="265" />
        <line x1="245" y1="265" x2="290" y2="250" />
        <line x1="290" y1="250" x2="320" y2="220" />
        <line x1="160" y1="210" x2="155" y2="265" />
        <line x1="240" y1="210" x2="245" y2="265" />
        <line x1="200" y1="200" x2="200" y2="275" />
      </g>
      
      {/* Psi (Ψ) symbol - crowning the top, representing the mind/psyche */}
      <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
        {/* Vertical stem */}
        <line x1="200" y1="80" x2="200" y2="140" />
        {/* Left arm */}
        <path d="M200 110 Q170 90 155 70" />
        {/* Right arm */}
        <path d="M200 110 Q230 90 245 70" />
        {/* Circle at apex */}
        <circle cx="200" cy="65" r="10" strokeWidth="1.5" />
        {/* Inner dot */}
        <circle cx="200" cy="65" r="3" fill={color} stroke="none" />
      </g>
      
      {/* Bass clef (F clef) at bottom center - representing music */}
      <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
        {/* Main clef curve */}
        <path d="M185 310 C185 290 215 290 215 305 C215 315 195 320 195 335 C195 350 210 355 210 340" />
        {/* Dots */}
        <circle cx="225" cy="318" r="4" fill={color} stroke="none" />
        <circle cx="225" cy="338" r="4" fill={color} stroke="none" />
      </g>
      
      {/* Elegant curved wings sweeping outward from center */}
      <g fill="none" stroke={color} strokeWidth="1.5" opacity="0.6">
        {/* Left wing */}
        <path d="M120 200 Q80 180 60 150 Q50 130 55 110" />
        <path d="M115 210 Q75 200 50 175 Q35 155 40 135" />
        <path d="M125 220 Q90 220 65 200 Q50 185 52 170" />
        
        {/* Right wing */}
        <path d="M280 200 Q320 180 340 150 Q350 130 345 110" />
        <path d="M285 210 Q325 200 350 175 Q365 155 360 135" />
        <path d="M275 220 Q310 220 335 200 Q350 185 348 170" />
      </g>
      
      {/* Decorative dots at wing tips */}
      <g fill={color} opacity="0.5">
        <circle cx="55" cy="110" r="2.5" />
        <circle cx="40" cy="135" r="2" />
        <circle cx="52" cy="170" r="1.5" />
        <circle cx="345" cy="110" r="2.5" />
        <circle cx="360" cy="135" r="2" />
        <circle cx="348" cy="170" r="1.5" />
      </g>
    </svg>
  );
}
