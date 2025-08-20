import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1F5E2B] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e descrição */}
          <div>
            <h3 
              className="text-2xl mb-4"
              style={{ fontFamily: 'Libre Caslon Display, serif' }}
            >
              GR
            </h3>
            <p className="text-gray-300 mb-4">
              Sua loja de peças de grife. Roupas, bolsas e relógios das melhores marcas do mundo.
            </p>
            <div className="flex space-x-4">
              <Instagram size={20} className="text-gray-300 hover:text-[#AFAF67] cursor-pointer transition-colors" />
              <Facebook size={20} className="text-gray-300 hover:text-[#AFAF67] cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-300 hover:text-[#AFAF67] cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Início</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Produtos</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Quem Somos</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Categorias */}
          <div>
            <h4 className="mb-4">Categorias</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Roupas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Bolsas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Relógios</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#AFAF67] transition-colors">Acessórios</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="mb-4">Contato</h4>
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <Mail size={16} className="mr-2" />
                <span>contato@gr.com.br</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone size={16} className="mr-2" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin size={16} className="mr-2" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 GR. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}