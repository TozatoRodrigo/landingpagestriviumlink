'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Solution() {
  const features = [
    'Repasses estruturados e completos',
    'Informações sempre acessíveis',
    'Reduza interrupções no descanso',
    'Comunicação segura entre equipes',
  ];

  return (
    <section id="como-funciona" className="py-32 bg-gradient-to-br from-[#F8FBFF] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block bg-[#365DF0] text-white px-6 py-3 rounded-full text-sm font-semibold mb-8"
            >
              A Solução
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl font-bold text-[#0F1C3F] mb-6 leading-tight"
            >
              Nosso app garante organização e segurança sem que o médico perca descanso
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-gray-600 mb-10"
            >
              Strivium centraliza informações, facilita o repasse entre turnos e reduz interrupções desnecessárias.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="space-y-4"
            >
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 bg-[#365DF0] rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-white" size={18} />
                  </div>
                  <span className="text-lg text-gray-700">{feature}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Ilustração/Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Círculos decorativos */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-10 -right-10 w-40 h-40 bg-[#365DF0] rounded-full opacity-20"
              />
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#5B8DEF] rounded-full opacity-15"
              />

              {/* Card principal */}
              <div className="relative bg-white border-2 border-[#0F1C3F] rounded-3xl p-8 shadow-xl">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center gap-4 pb-6 border-b-2 border-gray-100">
                    <div className="w-12 h-12 bg-[#365DF0] rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0F1C3F]">Repasse de Plantão</h3>
                      <p className="text-sm text-gray-500">Organizado e completo</p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="space-y-4">
                    <div className="bg-[#F8FBFF] rounded-2xl p-4">
                      <div className="h-3 bg-[#365DF0] rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-[#5B8DEF] rounded w-1/2"></div>
                    </div>
                    <div className="bg-[#F8FBFF] rounded-2xl p-4">
                      <div className="h-3 bg-[#365DF0] rounded w-2/3 mb-2"></div>
                      <div className="h-3 bg-[#5B8DEF] rounded w-5/6"></div>
                    </div>
                    <div className="bg-[#F8FBFF] rounded-2xl p-4">
                      <div className="h-3 bg-[#365DF0] rounded w-4/5 mb-2"></div>
                      <div className="h-3 bg-[#5B8DEF] rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
