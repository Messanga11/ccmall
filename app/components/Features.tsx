'use client';

import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  BarChart3, 
  Users, 
  Shield, 
  Zap, 
  Globe,
  Bell,
  FileText,
  Target,
  Settings
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Gestion des Messages WhatsApp',
    description: 'Envoyez et recevez des messages WhatsApp professionnels pour communiquer avec vos clients. Gérez plusieurs conversations simultanément avec une interface intuitive et moderne.',
    color: 'indigo'
  },
  {
    icon: Target,
    title: 'Vente de Produits et Services',
    description: 'Transformez vos conversations WhatsApp en ventes. Présentez vos produits, gérez les commandes et suivez vos transactions directement depuis la plateforme.',
    color: 'green'
  },
  {
    icon: BarChart3,
    title: 'Campagnes Publicitaires',
    description: 'Lancez et pilotez vos campagnes publicitaires depuis un autre site. Créez, planifiez et optimisez vos campagnes avec des outils d\'analyse avancés.',
    color: 'purple'
  },
  {
    icon: Users,
    title: 'Gestion des Contacts',
    description: 'Organisez et gérez votre base de contacts efficacement. Segmentez vos audiences pour des campagnes ciblées et personnalisées.',
    color: 'blue'
  },
  {
    icon: Shield,
    title: 'Sécurité et Confidentialité',
    description: 'Vos données sont protégées avec un chiffrement de niveau entreprise. Conformité RGPD et aux standards de sécurité les plus stricts.',
    color: 'red'
  },
  {
    icon: Zap,
    title: 'Automatisation',
    description: 'Automatisez vos réponses avec des chatbots intelligents. Répondez instantanément aux questions fréquentes et libérez du temps pour vos tâches importantes.',
    color: 'yellow'
  },
  {
    icon: Globe,
    title: 'Multi-plateforme',
    description: 'Accédez à CCMALL depuis n\'importe quel appareil. Interface web responsive et applications mobiles pour gérer vos communications où que vous soyez.',
    color: 'cyan'
  },
  {
    icon: Bell,
    title: 'Notifications en Temps Réel',
    description: 'Recevez des notifications instantanées pour les nouveaux messages, les commandes et les mises à jour importantes de vos campagnes.',
    color: 'orange'
  },
  {
    icon: FileText,
    title: 'Rapports Détaillés',
    description: 'Générez des rapports complets sur vos performances. Analysez vos ventes, vos campagnes et vos interactions pour optimiser vos stratégies.',
    color: 'pink'
  },
  {
    icon: Settings,
    title: 'Intégrations',
    description: 'Connectez CCMALL avec vos outils existants. Intégrations avec CRM, systèmes de paiement, et autres plateformes pour un workflow optimisé.',
    color: 'gray'
  }
];

const colorClasses = {
  indigo: 'bg-indigo-100 text-indigo-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  blue: 'bg-blue-100 text-blue-600',
  red: 'bg-red-100 text-red-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  cyan: 'bg-cyan-100 text-cyan-600',
  orange: 'bg-orange-100 text-orange-600',
  pink: 'bg-pink-100 text-pink-600',
  gray: 'bg-gray-100 text-gray-600'
};

export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fonctionnalités Puissantes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez toutes les fonctionnalités qui font de CCMALL la solution complète pour votre business
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className={`${colorClasses[feature.color as keyof typeof colorClasses]} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

