'use client';

import { motion } from 'framer-motion';
import { AlertCircle, Clock, Users, TrendingDown } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: AlertCircle,
      number: '01',
      title: 'Plantões longos aumentam erros',
      description: 'Fadiga e sobrecarga comprometem a qualidade do atendimento. Informações importantes se perdem na troca de turno.',
      stat: '70% dos erros médicos',
      statLabel: 'estão relacionados à falha de comunicação',
    },
    {
      icon: Clock,
      number: '02',
      title: 'Repasse manual consome tempo',
      description: 'O médico termina o turno exausto, mas ainda precisa repassar tudo manualmente para o próximo profissional.',
      stat: '30-45 minutos',
      statLabel: 'perdidos em cada troca de plantão',
    },
    {
      icon: Users,
      number: '03',
      title: 'Falta de continuidade no cuidado',
      description: 'Informações fragmentadas entre equipes resultam em exames repetidos e decisões baseadas em dados incompletos.',
      stat: '40% dos exames',
      statLabel: 'são solicitados por falta de informação',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-32 bg-gradient-to-b from-white to-[#F8FBFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <div className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            O Problema
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#0F1C3F] mb-6">
            Os desafios da comunicação médica
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sabemos que a rotina médica é intensa. Cada detalhe importa, mas a comunicação entre equipes ainda é um desafio crítico.
          </p>
        </motion.div>

        {/* Estatística de destaque */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-2xl p-8 mb-16 max-w-4xl mx-auto"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingDown className="text-white" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 mb-2">
                Você ainda perde tempo passando prontuário manualmente?
              </p>
              <p className="text-gray-600 text-lg">
                Resultado: retrabalho, perda de dados críticos e interrupções constantes no seu descanso.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Cards de problemas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="bg-white border-2 border-gray-200 hover:border-[#365DF0] rounded-3xl p-8 h-full transition-all duration-300 shadow-lg hover:shadow-xl">
                {/* Número */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#365DF0] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {problem.number}
                </div>

                {/* Ícone */}
                <div className="flex justify-center mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center group-hover:bg-red-200 transition-colors"
                  >
                    <problem.icon size={36} className="text-red-600" />
                  </motion.div>
                </div>

                {/* Conteúdo */}
                <h3 className="text-2xl font-bold text-[#0F1C3F] mb-4 text-center">
                  {problem.title}
                </h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed">
                  {problem.description}
                </p>

                {/* Estatística */}
                <div className="bg-[#F8FBFF] rounded-2xl p-4 border-l-4 border-[#365DF0]">
                  <div className="text-2xl font-bold text-[#365DF0] mb-1">
                    {problem.stat}
                  </div>
                  <div className="text-sm text-gray-600">
                    {problem.statLabel}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA de transição */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-2xl text-gray-700 font-medium">
            É hora de transformar essa realidade 👇
          </p>
        </motion.div>
      </div>
    </section>
  );
}
