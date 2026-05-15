'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const functions = [
  {
    id: 1,
    title: 'Agenda',
    icon: 'icone-agenda.png',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    title: 'Contribua',
    icon: 'icone-contribua.png',
    color: 'from-green-500 to-green-600',
  },
  {
    id: 3,
    title: 'Oração',
    icon: 'icone-oracao.png',
    color: 'from-pink-500 to-pink-600',
  },
  {
    id: 4,
    title: 'Leituras',
    icon: 'icone-leituras.png',
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 5,
    title: 'Bíblia',
    icon: 'icone-biblia.png',
    color: 'from-red-500 to-red-600',
  },
  {
    id: 6,
    title: 'Redes',
    icon: 'icone-redes.png',
    color: 'from-orange-500 to-orange-600',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function Dashboard() {
  return (
    <section className="py-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-videira-purple opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-videira-light opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-urbanist mb-4">
            Explore nossas <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">Funcionalidades</span>
          </h2>
          <p className="text-gray-300 text-lg">Acesso rápido aos principais recursos da nossa comunidade</p>
        </motion.div>

        {/* Grid of Functions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {functions.map((func) => (
            <motion.div
              key={func.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group cursor-pointer"
            >
              <div className="glassmorphism p-8 h-full flex flex-col items-center justify-center text-center hover:bg-opacity-20 transition-all duration-300">
                {/* Icon Container */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${func.color} p-4 mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                  <Image
                    src={`/${func.icon}`}
                    alt={func.title}
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold font-urbanist mb-3">{func.title}</h3>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 group-hover:text-white transition-colors">
                  Acesse agora
                </p>

                {/* Arrow Icon */}
                <div className="w-8 h-8 rounded-full bg-videira-purple/30 flex items-center justify-center group-hover:bg-videira-purple/60 transition-colors duration-300">
                  <svg
                    className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
