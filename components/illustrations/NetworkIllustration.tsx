export default function NetworkIllustration() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Rede de conexões - comunicação */}
      
      {/* Nós da rede */}
      <circle cx="100" cy="60" r="15" fill="#365DF0" />
      <circle cx="60" cy="120" r="15" fill="#5B8DEF" />
      <circle cx="140" cy="120" r="15" fill="#5B8DEF" />
      <circle cx="100" cy="160" r="15" fill="#7BA8F5" />
      
      {/* Linhas de conexão */}
      <line x1="100" y1="75" x2="60" y2="105" stroke="#365DF0" strokeWidth="2" />
      <line x1="100" y1="75" x2="140" y2="105" stroke="#365DF0" strokeWidth="2" />
      <line x1="60" y1="135" x2="100" y2="145" stroke="#365DF0" strokeWidth="2" />
      <line x1="140" y1="135" x2="100" y2="145" stroke="#365DF0" strokeWidth="2" />
      
      {/* Círculos internos */}
      <circle cx="100" cy="60" r="8" fill="white" />
      <circle cx="60" cy="120" r="8" fill="white" />
      <circle cx="140" cy="120" r="8" fill="white" />
      <circle cx="100" cy="160" r="8" fill="white" />
      
      {/* Pontos centrais */}
      <circle cx="100" cy="60" r="3" fill="#365DF0" />
      <circle cx="60" cy="120" r="3" fill="#365DF0" />
      <circle cx="140" cy="120" r="3" fill="#365DF0" />
      <circle cx="100" cy="160" r="3" fill="#365DF0" />
    </svg>
  );
}
