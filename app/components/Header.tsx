'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            CCMALL
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#features" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Fonctionnalités
            </Link>
            <Link href="/#pricing" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Tarifs
            </Link>
            <Link href="/#about" className="text-gray-700 hover:text-indigo-600 transition-colors">
              À propos
            </Link>
            <Link href="/privacy" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Confidentialité
            </Link>
            <Link href="/terms" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Conditions
            </Link>
            <Link 
              href="/#contact" 
              className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition-colors"
            >
              Commencer
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-4 pb-4">
            <Link href="/#features" className="block text-gray-700 hover:text-indigo-600">
              Fonctionnalités
            </Link>
            <Link href="/#pricing" className="block text-gray-700 hover:text-indigo-600">
              Tarifs
            </Link>
            <Link href="/#about" className="block text-gray-700 hover:text-indigo-600">
              À propos
            </Link>
            <Link href="/privacy" className="block text-gray-700 hover:text-indigo-600">
              Confidentialité
            </Link>
            <Link href="/terms" className="block text-gray-700 hover:text-indigo-600">
              Conditions
            </Link>
            <Link 
              href="/#contact" 
              className="block bg-indigo-600 text-white px-6 py-2 rounded-full text-center hover:bg-indigo-700"
            >
              Commencer
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

