export default function DoctorIllustration() {
  return (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Médico com mão na cabeça - estressado */}
      <circle cx="200" cy="280" r="80" fill="#E8F4FF" />
      
      {/* Corpo */}
      <path d="M160 320 L160 380 L240 380 L240 320" stroke="#0F1C3F" strokeWidth="3" fill="#E8F4FF" />
      
      {/* Jaleco */}
      <path d="M140 300 L140 360 L260 360 L260 300" stroke="#0F1C3F" strokeWidth="3" fill="white" />
      
      {/* Cabeça */}
      <circle cx="200" cy="240" r="40" fill="#E8F4FF" stroke="#0F1C3F" strokeWidth="3" />
      
      {/* Cabelo */}
      <path d="M170 220 Q200 200 230 220" fill="#0F1C3F" />
      
      {/* Olhos preocupados */}
      <circle cx="185" cy="240" r="3" fill="#0F1C3F" />
      <circle cx="215" cy="240" r="3" fill="#0F1C3F" />
      <path d="M180 235 Q185 230 190 235" stroke="#0F1C3F" strokeWidth="2" fill="none" />
      <path d="M210 235 Q215 230 220 235" stroke="#0F1C3F" strokeWidth="2" fill="none" />
      
      {/* Boca preocupada */}
      <path d="M190 255 Q200 250 210 255" stroke="#0F1C3F" strokeWidth="2" fill="none" />
      
      {/* Braço levantado - mão na cabeça */}
      <path d="M160 300 Q140 260 160 220" stroke="#0F1C3F" strokeWidth="3" fill="none" />
      
      {/* Mão na cabeça */}
      <ellipse cx="170" cy="215" rx="15" ry="10" fill="#E8F4FF" stroke="#0F1C3F" strokeWidth="3" />
      
      {/* Linhas de estresse */}
      <path d="M150 200 L145 195" stroke="#365DF0" strokeWidth="2" />
      <path d="M155 195 L150 188" stroke="#365DF0" strokeWidth="2" />
      <path d="M160 192 L158 185" stroke="#365DF0" strokeWidth="2" />
      
      {/* Estetoscópio */}
      <path d="M180 310 Q200 320 220 310" stroke="#365DF0" strokeWidth="3" fill="none" />
      <circle cx="180" cy="310" r="5" fill="#365DF0" />
      <circle cx="220" cy="310" r="5" fill="#365DF0" />
    </svg>
  );
}
