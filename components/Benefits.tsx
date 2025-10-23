'use client';

import { motion } from 'framer-motion';
import { Stethoscope, Clock, ShieldCheck } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Stethoscope,
      title: 'Evite exames repetidos',
      description: 'Reduza falhas de comunicação e retrabalho em plantões',
    },
    {
      icon: Clock,
      title: 'Garanta continuidade no cuidado',
      description: 'Informações sempre acessíveis para toda a equipe',
    },
    {
      icon: ShieldCheck,
      title: 'Melhore a comunicação',
      description: 'Repasses estruturados e seguros entre profissionais',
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
    <section id="beneficios" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#0F1C3F] mb-6">
            Por que escolher Strivium?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Benefícios pensados para a rotina médica
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-[#F8FBFF] border-2 border-transparent hover:border-[#365DF0] rounded-3xl p-8 h-full transition-all duration-300">
                <div className="flex justify-center mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-20 h-20 bg-[#365DF0] rounded-2xl flex items-center justify-center group-hover:shadow-lg transition-shadow"
                  >
                    <benefit.icon size={36} className="text-white" />
                  </motion.div>
                </div>
                <h3 className="text-2xl font-bold text-[#0F1C3F] mb-4 text-center">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
