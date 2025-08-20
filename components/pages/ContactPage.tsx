import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1F5E2B] to-[#AFAF67] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'Libre Caslon Display, serif' }}
          >
            Entre em Contato
          </h1>
          <p className="text-xl text-gray-200">
            Estamos aqui para ajudar você com qualquer dúvida
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Informações de Contato */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl mb-6" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                Informações de Contato
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#AFAF67] p-3 rounded-lg">
                    <Phone size={24} className="text-[#1F5E2B]" />
                  </div>
                  <div>
                    <h3 className="mb-1">Telefone</h3>
                    <p className="text-gray-600">(11) 99999-9999</p>
                    <p className="text-gray-600">(11) 3333-3333</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#AFAF67] p-3 rounded-lg">
                    <Mail size={24} className="text-[#1F5E2B]" />
                  </div>
                  <div>
                    <h3 className="mb-1">E-mail</h3>
                    <p className="text-gray-600">contato@gr.com.br</p>
                    <p className="text-gray-600">vendas@gr.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#AFAF67] p-3 rounded-lg">
                    <MapPin size={24} className="text-[#1F5E2B]" />
                  </div>
                  <div>
                    <h3 className="mb-1">Endereço</h3>
                    <p className="text-gray-600">
                      Rua Augusta, 1000<br />
                      Consolação, São Paulo - SP<br />
                      CEP: 01305-100
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#AFAF67] p-3 rounded-lg">
                    <Clock size={24} className="text-[#1F5E2B]" />
                  </div>
                  <div>
                    <h3 className="mb-1">Horário de Funcionamento</h3>
                    <p className="text-gray-600">
                      Segunda a Sexta: 9h às 18h<br />
                      Sábado: 9h às 16h<br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Rápido */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl mb-6" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                Perguntas Frequentes
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 text-[#1F5E2B]">Qual o prazo de entrega?</h4>
                  <p className="text-gray-600 text-sm">
                    Entregamos em todo o Brasil em até 7 dias úteis.
                  </p>
                </div>
                
                <div>
                  <h4 className="mb-2 text-[#1F5E2B]">Vocês fazem autenticação?</h4>
                  <p className="text-gray-600 text-sm">
                    Sim, todos os produtos são autenticados por especialistas.
                  </p>
                </div>
                
                <div>
                  <h4 className="mb-2 text-[#1F5E2B]">Posso trocar um produto?</h4>
                  <p className="text-gray-600 text-sm">
                    Sim, você tem 30 dias para trocar produtos sem uso.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário de Contato */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl mb-6" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                Envie sua Mensagem
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block mb-2">
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="duvidas">Dúvidas sobre Produtos</option>
                      <option value="pedido">Acompanhar Pedido</option>
                      <option value="troca">Trocas e Devoluções</option>
                      <option value="sugestao">Sugestões</option>
                      <option value="outros">Outros</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent resize-none"
                    placeholder="Descreva sua dúvida ou mensagem aqui..."
                  />
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    className="mt-1"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    Concordo em receber comunicações da GR e aceito os{' '}
                    <a href="#" className="text-[#1F5E2B] hover:underline">
                      termos de privacidade
                    </a>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto bg-[#1F5E2B] text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Enviar Mensagem
                </button>
              </form>
            </div>

            {/* Mapa ou informação adicional */}
            <div className="bg-white rounded-lg shadow-md p-8 mt-8">
              <h2 className="text-2xl mb-6" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                Visite Nossa Loja
              </h2>
              
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center mb-6">
                <p className="text-gray-600">Mapa da localização da loja</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
                <div>
                  <h4 className="text-gray-900 mb-2">Como Chegar</h4>
                  <p>
                    Nossa loja está localizada no coração de São Paulo, próxima ao metrô 
                    Consolação. Oferecemos estacionamento gratuito para clientes.
                  </p>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-2">Atendimento Personalizado</h4>
                  <p>
                    Agende uma visita e receba consultoria especializada de nossa equipe. 
                    Oferecemos atendimento VIP com hora marcada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}