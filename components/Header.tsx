import React from 'react';
import { Search, ShoppingBag, User, Menu } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Header({ currentPage, onPageChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-gray-100 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">Frete grátis para compras acima de R$ 500</p>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="cursor-pointer"
            onClick={() => onPageChange('home')}
            style={{ fontFamily: 'Libre Caslon Display, serif' }}
          >
            <h1 className="text-3xl font-bold" style={{ color: '#1F5E2B' }}>GR</h1>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex space-x-8">
            <button 
              onClick={() => onPageChange('home')}
              className={`px-3 py-2 transition-colors ${currentPage === 'home' ? 'text-[#1F5E2B] border-b-2 border-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Início
            </button>
            <button 
              onClick={() => onPageChange('products')}
              className={`px-3 py-2 transition-colors ${currentPage === 'products' ? 'text-[#1F5E2B] border-b-2 border-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Produtos
            </button>
            <button 
              onClick={() => onPageChange('about')}
              className={`px-3 py-2 transition-colors ${currentPage === 'about' ? 'text-[#1F5E2B] border-b-2 border-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Quem Somos
            </button>
            <button 
              onClick={() => onPageChange('contact')}
              className={`px-3 py-2 transition-colors ${currentPage === 'contact' ? 'text-[#1F5E2B] border-b-2 border-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Contato
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onPageChange('search')}
              className="p-2 text-gray-700 hover:text-[#1F5E2B] transition-colors"
            >
              <Search size={20} />
            </button>
            <button 
              onClick={() => onPageChange('register')}
              className="p-2 text-gray-700 hover:text-[#1F5E2B] transition-colors"
            >
              <User size={20} />
            </button>
            <button 
              onClick={() => onPageChange('orders')}
              className="p-2 text-gray-700 hover:text-[#1F5E2B] transition-colors"
            >
              <ShoppingBag size={20} />
            </button>
            
            {/* Mobile menu button */}
            <button className="lg:hidden p-2 text-gray-700 hover:text-[#1F5E2B] transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="lg:hidden border-t border-gray-200 py-4">
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => onPageChange('home')}
              className={`px-3 py-2 transition-colors ${currentPage === 'home' ? 'text-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Início
            </button>
            <button 
              onClick={() => onPageChange('products')}
              className={`px-3 py-2 transition-colors ${currentPage === 'products' ? 'text-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Produtos
            </button>
            <button 
              onClick={() => onPageChange('about')}
              className={`px-3 py-2 transition-colors ${currentPage === 'about' ? 'text-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Quem Somos
            </button>
            <button 
              onClick={() => onPageChange('contact')}
              className={`px-3 py-2 transition-colors ${currentPage === 'contact' ? 'text-[#1F5E2B]' : 'text-gray-700 hover:text-[#1F5E2B]'}`}
            >
              Contato
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}