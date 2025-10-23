'use client';

import { Button } from '@/components/ui/button';
import { loadStripe } from '@stripe/stripe-js';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function Subscription() {
  const handleCheckout = async () => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
      });

      const { sessionId } = await response.json();
      const stripe = await stripePromise;

      if (stripe) {
        await stripe.redirectToCheckout({ sessionId });
      }
    } catch (error) {
      console.error('Erro ao iniciar checkout:', error);
    }
  };

  const features = [
    'Acesso completo ao app',
    'Comunicação segura entre equipes',
    'Repasses estruturados',
    'Suporte prioritário',
    'Atualizações gratuitas',
    'Cancele quando quiser',
  ];

  return (
    <section id="assinar" className="py-32 bg-gradient-to-br from-[#F8FBFF] via-white to-[#F8FBFF]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block bg-[#365DF0] text-white px-6 py-3 rounded-full text-sm font-semibold mb-8"
          >
            🎉 Oferta de Lançamento
          </motion.div>

          <h2 className="text-4xl sm:text-5xl font-bold text-[#0F1C3F] mb-4">
            Comece agora por apenas
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white border-2 border-[#0F1C3F] rounded-3xl p-10 shadow-2xl"
        >
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-gray-500 line-through">R$ 49,99</span>
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                -60%
              </span>
            </div>
            <div className="text-7xl font-bold text-[#365DF0] mb-2">
              R$ 19,99
            </div>
            <div className="text-xl text-gray-600">por mês</div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 bg-[#365DF0] rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="text-white" size={14} />
                </div>
                <span className="text-gray-700">{feature}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-center"
          >
            <Button
              onClick={handleCheckout}
              className="bg-[#365DF0] hover:bg-[#0F1C3F] text-white rounded-full px-12 py-7 text-xl font-bold shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 w-full sm:w-auto"
            >
              Assinar agora – R$19,99/mês
            </Button>
            <p className="mt-6 text-sm text-gray-500">
              🔒 Pagamento seguro via Stripe • Cancele quando quiser
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600">
            Mais de <strong className="text-[#365DF0]">500 médicos</strong> já confiam no Strivium
          </p>
        </motion.div>
      </div>
    </section>
  );
}
