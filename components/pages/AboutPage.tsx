import React from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Award, Users, Heart, Globe } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Award size={32} className="text-[#AFAF67]" />,
      title: 'Qualidade Premium',
      description: 'Trabalhamos apenas com as melhores marcas e materiais do mercado internacional.'
    },
    {
      icon: <Users size={32} className="text-[#AFAF67]" />,
      title: 'Atendimento Personalizado',
      description: 'Nossa equipe especializada oferece consultoria exclusiva para cada cliente.'
    },
    {
      icon: <Heart size={32} className="text-[#AFAF67]" />,
      title: 'Paixão pela Moda',
      description: 'Cada peça é cuidadosamente selecionada por nossos especialistas em fashion.'
    },
    {
      icon: <Globe size={32} className="text-[#AFAF67]" />,
      title: 'Presença Global',
      description: 'Conectados com as principais tendências e lançamentos mundiais.'
    }
  ];

  const stats = [
    { number: '15+', label: 'Anos de Experiência' },
    { number: '50k+', label: 'Clientes Satisfeitos' },
    { number: '200+', label: 'Marcas Parceiras' },
    { number: '99%', label: 'Satisfação do Cliente' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#1F5E2B] to-[#AFAF67]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 
            className="text-4xl md:text-5xl text-white mb-6"
            style={{ fontFamily: 'Libre Caslon Display, serif' }}
          >
            Nossa História
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Desde 2010, a GR tem sido referência em moda de luxo, oferecendo peças exclusivas 
            que definem elegância e sofisticação.
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                A Jornada da GR
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  A GR nasceu da paixão pela moda de alta qualidade e do desejo de democratizar 
                  o acesso a peças exclusivas de grife. Fundada em São Paulo, nossa boutique 
                  começou como um pequeno atelier que atendia clientes exigentes em busca do 
                  melhor em moda.
                </p>
                <p>
                  Ao longo dos anos, expandimos nossa coleção para incluir as mais renomadas 
                  marcas internacionais de roupas, bolsas e relógios. Nossa curadoria cuidadosa 
                  garante que cada peça em nossa loja represente o máximo em qualidade, design 
                  e exclusividade.
                </p>
                <p>
                  Hoje, atendemos clientes em todo o Brasil, mantendo sempre nosso compromisso 
                  com a excelência no atendimento e a qualidade incomparável de nossos produtos. 
                  A GR é mais que uma loja - é um destino para quem busca expressar sua 
                  personalidade através da moda.
                </p>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1610047402688-d87f677f4a83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTU2NjczOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fashion model"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Nossos Valores
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Os princípios que guiam nossa missão de oferecer o melhor em moda de luxo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-lg shadow-md">
                <div className="mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="mb-3 text-[#1F5E2B]">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-16 bg-[#1F5E2B] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Números que Nos Orgulham
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl text-[#AFAF67] mb-2" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                  {stat.number}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Nossa Equipe
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Profissionais apaixonados por moda que trabalham para oferecer a melhor experiência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="mb-2">Ana Silva</h3>
              <p className="text-[#AFAF67] mb-2">Diretora Criativa</p>
              <p className="text-gray-600 text-sm">
                15 anos de experiência em moda internacional, responsável pela curadoria de nossa coleção.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="mb-2">Carlos Mendes</h3>
              <p className="text-[#AFAF67] mb-2">Gerente de Vendas</p>
              <p className="text-gray-600 text-sm">
                Especialista em atendimento personalizado e consultoria de estilo para nossos clientes.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="mb-2">Marina Costa</h3>
              <p className="text-[#AFAF67] mb-2">Compradora</p>
              <p className="text-gray-600 text-sm">
                Conectada com as principais semanas de moda, garante as melhores peças em nossa loja.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-[#AFAF67] to-[#1F5E2B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
            Faça Parte da Nossa História
          </h2>
          <p className="text-gray-200 mb-8">
            Descubra por que milhares de clientes confiam na GR para suas escolhas de moda
          </p>
          <button className="bg-white text-[#1F5E2B] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            Explorar Coleção
          </button>
        </div>
      </section>
    </div>
  );
}