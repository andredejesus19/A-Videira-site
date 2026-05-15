'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Lideranca() {
  return (
    <section className="py-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-videira-light opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-urbanist mb-4">
            Conheça nossa <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">Liderança</span>
          </h2>
          <p className="text-gray-300 text-lg">Guiando nossa comunidade com fé e dedicação</p>
        </motion.div>

        {/* Leadership Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glassmorphism p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-videira-light shadow-2xl">
                <Image
                  src="/pastor-miguel-holanda.jpg"
                  alt="Pastor Miguel Holanda"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <p className="text-videira-light uppercase tracking-widest font-bold mb-2">Bom te ver aqui</p>
              <h3 className="text-3xl md:text-4xl font-bold font-urbanist mb-4">Pastor Miguel Holanda</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Homem de Deus dedicado ao ministério pastoral. Com profunda experiência espiritual e paixão 
                por servir, Pastor Miguel lidera nossa comunidade com sabedoria, autenticidade e amor cristão, 
                buscando sempre a transformação e edificação de cada vida.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-400">+20</p>
                  <p className="text-sm text-gray-400">Anos de Fé</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-400">+8K</p>
                  <p className="text-sm text-gray-400">Vidas Tocadas</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-400">100%</p>
                  <p className="text-sm text-gray-400">Devoção</p>
                </div>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 px-8 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-full hover:shadow-lg transition-shadow duration-300"
              >
                Agendar Encontro
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold font-urbanist mb-8 text-center">Para sua Edificação</h3>
          <div className="relative w-full pt-[56.25%] rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/QSv7w0W8QGk?si=38W3IZVmFkddcH2O"
              title="Vídeo de edificação"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
