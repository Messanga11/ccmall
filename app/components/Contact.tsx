'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-linear-to-br from-indigo-600 to-purple-600 text-white">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Rejoignez des milliers d&apos;entreprises qui font confiance à CCMALL pour leurs communications et campagnes publicitaires.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Email</h3>
                <a href="mailto:contact@qweedylabs.com" className="text-indigo-100 hover:text-white">
                  contact@qweedylabs.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Téléphone</h3>
                <a href="tel:+33123456789" className="text-indigo-100 hover:text-white">
                  +33 1 XX XX XX XX
                </a>
              </div>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="votre@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-semibold mb-2">
                Entreprise
              </label>
              <input
                type="text"
                id="company"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="Nom de votre entreprise"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                placeholder="Dites-nous comment nous pouvons vous aider..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare size={20} />
              Envoyer le message
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-indigo-100 mb-4">
            Ou commencez votre essai gratuit dès maintenant
          </p>
          <a
            href="#"
            className="inline-block bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-colors border border-white/30"
          >
            Essai gratuit de 14 jours
          </a>
        </motion.div>
      </div>
    </section>
  );
}

