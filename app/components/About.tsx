'use client';

import { motion } from 'framer-motion';
import { Users, Award, Globe, Heart } from 'lucide-react';

const stats = [
  { icon: Users, value: '10,000+', label: 'Utilisateurs actifs' },
  { icon: Award, value: '50M+', label: 'Messages envoyés' },
  { icon: Globe, value: '120+', label: 'Pays desservis' },
  { icon: Heart, value: '98%', label: 'Satisfaction client' }
];

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            À propos de CCMALL
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            CCMALL est développé par Qweedy Labs, une entreprise innovante spécialisée dans les solutions de communication et de marketing digital.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Notre Mission
            </h3>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Chez Qweedy Labs, nous croyons que la communication efficace est la clé du succès commercial. 
              CCMALL a été conçu pour simplifier et optimiser la façon dont les entreprises communiquent avec 
              leurs clients via WhatsApp et gèrent leurs campagnes publicitaires.
            </p>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Notre plateforme combine la puissance de WhatsApp Business API avec des outils avancés de gestion 
              de campagnes publicitaires, permettant aux entreprises de toutes tailles d&apos;augmenter leurs ventes 
              et d&apos;améliorer leur relation client.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nous nous engageons à fournir une solution sécurisée, conforme aux réglementations en vigueur, 
              notamment le RGPD, et à respecter les standards de qualité les plus élevés pour garantir la 
              satisfaction de nos utilisateurs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-linear-to-br from-indigo-100 to-purple-100 p-8 rounded-2xl"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Pourquoi CCMALL ?
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Conformité Meta</h4>
                  <p className="text-gray-600">Notre application est entièrement conforme aux exigences de Meta pour l&apos;utilisation de WhatsApp Business API.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Sécurité Renforcée</h4>
                  <p className="text-gray-600">Chiffrement de bout en bout et conformité RGPD pour protéger vos données et celles de vos clients.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Support Dédié</h4>
                  <p className="text-gray-600">Une équipe d&apos;experts disponible pour vous accompagner dans votre utilisation de la plateforme.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Évolutivité</h4>
                  <p className="text-gray-600">Une solution qui grandit avec votre entreprise, de la startup aux grandes entreprises.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-4 gap-8 mt-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center bg-gray-50 p-6 rounded-2xl"
              >
                <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-indigo-600" size={32} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
