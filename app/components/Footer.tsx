import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">CCMALL</h3>
            <p className="text-sm mb-4">
              La plateforme complète pour gérer vos communications WhatsApp et vos campagnes publicitaires.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>contact@qweedylabs.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+33 1 XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>qweedylabs.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Politique de Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Conditions d&apos;Utilisation
                </Link>
              </li>
              <li>
                <Link href="/#cookies" className="hover:text-white transition-colors">
                  Politique des Cookies
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Suivez-nous</h4>
            <p className="text-sm mb-4">
              Restez connecté avec nous sur les réseaux sociaux pour les dernières actualités et mises à jour.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Qweedy Labs. Tous droits réservés.</p>
          <p className="mt-2">CCMALL est une marque de Qweedy Labs</p>
        </div>
      </div>
    </footer>
  );
}

