'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Starter',
    price: '29',
    period: 'mois',
    description: 'Parfait pour les petites entreprises qui commencent',
    features: [
      'Jusqu\'à 1,000 messages/mois',
      '1 compte WhatsApp',
      'Campagnes de base',
      'Support par email',
      'Rapports mensuels',
      '5 contacts maximum'
    ],
    popular: false
  },
  {
    name: 'Professional',
    price: '79',
    period: 'mois',
    description: 'Idéal pour les entreprises en croissance',
    features: [
      'Jusqu\'à 10,000 messages/mois',
      '5 comptes WhatsApp',
      'Campagnes avancées',
      'Support prioritaire',
      'Rapports en temps réel',
      'Contacts illimités',
      'Automatisation avancée',
      'Intégrations CRM'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Sur mesure',
    period: '',
    description: 'Solution personnalisée pour les grandes entreprises',
    features: [
      'Messages illimités',
      'Comptes WhatsApp illimités',
      'Campagnes personnalisées',
      'Support dédié 24/7',
      'Analytics avancés',
      'API personnalisée',
      'Formation de l\'équipe',
      'Gestionnaire de compte dédié'
    ],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-linear-to-br from-gray-50 to-indigo-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tarifs Transparents
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins. Tous les plans incluent un essai gratuit de 14 jours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-white p-8 rounded-2xl shadow-lg ${plan.popular ? 'border-4 border-indigo-600 scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="bg-indigo-600 text-white text-sm font-semibold px-4 py-1 rounded-full inline-block mb-4">
                  Le plus populaire
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                {plan.period && <span className="text-gray-600 ml-2">€/{plan.period}</span>}
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="text-green-500 mt-1 shrink-0" size={20} />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                className={`block w-full text-center py-3 rounded-full font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                Commencer
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Besoin d&apos;un plan personnalisé ? Contactez-nous pour discuter de vos besoins spécifiques.
          </p>
          <Link
            href="/#contact"
            className="text-indigo-600 font-semibold hover:text-indigo-700"
          >
            Contactez notre équipe →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

