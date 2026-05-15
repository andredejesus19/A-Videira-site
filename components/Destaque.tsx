'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Destaque() {
  return (
    <section className="py-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-950 opacity-50"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-videira-purple opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-videira-light uppercase tracking-widest font-bold mb-2">Congresso de Mulheres</p>
          <h2 className="text-4xl md:text-5xl font-bold font-urbanist">De Volta à Essência</h2>
        </motion.div>

        {/* Event Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden group cursor-pointer">
            {/* Event Image */}
            <Image
              src="/congresso-mulheres.jpg"
              alt="Congresso de Mulheres - De Volta à Essência"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>

            {/* Event Info */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="mb-4">
                  <div className="text-gray-200 space-y-1 mb-4">
                  </div>
                </div>

                <a
                  href="https://tinyurl.com/CongressoAgape2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-yellow-400 text-gray-900 font-bold rounded-full hover:bg-yellow-300 transition-colors duration-300 inline-flex items-center gap-2"
                >
                  Inscrever-se
                  <svg
                    className="w-4 h-4"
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
                </a>
              </motion.div>
            </div>


          </div>
        </motion.div>
      </div>
    </section>
  );
}
