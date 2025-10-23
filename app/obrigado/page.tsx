import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0F1C3F] to-[#365DF0] text-white">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle2 size={48} />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold mb-6">
          Bem-vindo ao Strivium!
        </h1>

        <p className="text-xl mb-8 text-[#EAF2FF]">
          Sua assinatura foi confirmada com sucesso. Em breve você receberá um email com as instruções de acesso.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Próximos passos:</h2>
          <ul className="space-y-3 text-left">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
              <span>Verifique seu email para confirmar o cadastro</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
              <span>Baixe o app Strivium na App Store ou Google Play</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
              <span>Faça login e comece a usar imediatamente</span>
            </li>
          </ul>
        </div>

        <Link href="/">
          <Button className="bg-white text-[#365DF0] hover:bg-[#EAF2FF] rounded-2xl px-8 py-6 text-lg font-semibold shadow-2xl transition hover:scale-105">
            Voltar para o início
          </Button>
        </Link>
      </div>
    </div>
  );
}
