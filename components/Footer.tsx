'use client';

import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Heart,
} from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/IgrejaVideiraOficial', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/igrejavideira', label: 'Instagram' },
  { icon: Youtube, href: 'https://www.youtube.com/@IgrejaEvAVideira/featured', label: 'YouTube' },
];

const quickLinks = [
  { title: 'Agenda', href: '#' },
  { title: 'YouTube', href: 'https://www.youtube.com/@IgrejaEvAVideira/featured' },
  { title: 'Faça Parte', href: '#' },
  { title: 'Contato', href: '#contato' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-videira-dark to-black opacity-90"></div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold font-urbanist mb-4">
                Igreja A <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">Videira</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Uma comunidade de fé, propósito e transformação espiritual dedicada a servir com amor e autenticidade.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-full bg-videira-purple/20 hover:bg-videira-purple/40 flex items-center justify-center transition-colors duration-300"
                      title={social.label}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold font-urbanist mb-6">Links Rápidos</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold font-urbanist mb-6">Contato</h4>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-videira-light" />
                  <span>(11) 99999-9999</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-videira-light mt-0.5" />
                  <span>contato@igrejaavideira.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-videira-light mt-0.5" />
                  <span>São Paulo, SP - Brasil</span>
                </div>
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold font-urbanist mb-6">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">
                Receba nossas atualizações e mensagens semanais
              </p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors duration-300 text-sm"
                />
                <button className="w-full px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-lg hover:shadow-lg transition-shadow duration-300 text-sm">
                  Inscrever
                </button>
              </form>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-videira-purple/40 to-transparent my-12"></div>

          {/* Bottom Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between"
          >
            <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
              © {currentYear} Igreja A Videira. Todos os direitos reservados.
            </p>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Desenvolvido com</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              </motion.div>
              <span>para a comunidade</span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
