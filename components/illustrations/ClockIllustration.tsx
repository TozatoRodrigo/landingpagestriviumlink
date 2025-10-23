export default function ClockIllustration() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Relógio derretendo - tempo perdido */}
      <ellipse cx="100" cy="140" rx="60" ry="20" fill="#E8F4FF" />
      
      {/* Corpo do relógio derretendo */}
      <path 
        d="M60 100 Q50 120 40 140 L160 140 Q150 120 140 100 Z" 
        fill="white" 
        stroke="#0F1C3F" 
        strokeWidth="3"
      />
      
      {/* Topo do relógio */}
      <ellipse cx="100" cy="100" rx="40" ry="50" fill="white" stroke="#0F1C3F" strokeWidth="3" />
      
      {/* Mostrador */}
      <circle cx="100" cy="100" r="30" fill="#E8F4FF" stroke="#0F1C3F" strokeWidth="2" />
      
      {/* Marcações de hora */}
      <line x1="100" y1="75" x2="100" y2="80" stroke="#365DF0" strokeWidth="2" />
      <line x1="125" y1="100" x2="120" y2="100" stroke="#365DF0" strokeWidth="2" />
      <line x1="100" y1="125" x2="100" y2="120" stroke="#365DF0" strokeWidth="2" />
      <line x1="75" y1="100" x2="80" y2="100" stroke="#365DF0" strokeWidth="2" />
      
      {/* Ponteiros */}
      <line x1="100" y1="100" x2="100" y2="85" stroke="#0F1C3F" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="100" x2="115" y2="100" stroke="#0F1C3F" strokeWidth="2" strokeLinecap="round" />
      
      {/* Centro */}
      <circle cx="100" cy="100" r="4" fill="#365DF0" />
      
      {/* Gotas caindo */}
      <ellipse cx="70" cy="155" rx="4" ry="6" fill="#365DF0" />
      <ellipse cx="130" cy="160" rx="4" ry="6" fill="#365DF0" />
    </svg>
  );
}
