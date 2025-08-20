import React from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ArrowRight, Star, Truck, Shield, CreditCard } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string, productId?: string) => void;
}

export default function HomePage({ onPageChange }: HomePageProps) {
  const featuredProducts = [
    {
      id: '1',
      name: 'Bolsa de Couro Premium',
      price: 'R$ 1.899',
      originalPrice: 'R$ 2.299',
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      isNew: false,
      discount: '20%'
    },
    {
      id: '2',
      name: 'Relógio Swiss Classic',
      price: 'R$ 3.499',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      isNew: true,
      discount: null
    },
    {
      id: '3',
      name: 'Vestido Elegante',
      price: 'R$ 899',
      originalPrice: 'R$ 1.199',
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      isNew: false,
      discount: '25%'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-[#1F5E2B] to-[#AFAF67]">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl mb-6"
            style={{ fontFamily: 'Libre Caslon Display, serif' }}
          >
            Elegância que Inspira
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Descubra nossa coleção exclusiva de roupas, bolsas e relógios de grife
          </p>
          <button 
            onClick={() => onPageChange('products')}
            className="bg-[#AFAF67] text-[#1F5E2B] px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors flex items-center mx-auto gap-2"
          >
            Ver Coleção
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#AFAF67] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck size={24} className="text-[#1F5E2B]" />
              </div>
              <h3 className="mb-2">Frete Grátis</h3>
              <p className="text-gray-600">Para compras acima de R$ 500</p>
            </div>
            <div className="text-center">
              <div className="bg-[#AFAF67] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={24} className="text-[#1F5E2B]" />
              </div>
              <h3 className="mb-2">Garantia</h3>
              <p className="text-gray-600">1 ano de garantia em todos os produtos</p>
            </div>
            <div className="text-center">
              <div className="bg-[#AFAF67] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard size={24} className="text-[#1F5E2B]" />
              </div>
              <h3 className="mb-2">Pagamento</h3>
              <p className="text-gray-600">Parcelamento em até 12x sem juros</p>
            </div>
          </div>
        </div>
      </section>

      {/* Promoções */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Ofertas Especiais
            </h2>
            <p className="text-gray-600">Descontos imperdíveis em produtos selecionados</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => onPageChange('product', product.id)}
              >
                <div className="relative">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  {product.isNew && (
                    <span className="absolute top-4 left-4 bg-[#AFAF67] text-[#1F5E2B] px-3 py-1 rounded-full text-sm">
                      Novo
                    </span>
                  )}
                  {product.discount && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                      -{product.discount}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="mb-2">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-[#AFAF67] text-[#AFAF67]" />
                    ))}
                    <span className="text-gray-600 text-sm ml-2">(4.8)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl text-[#1F5E2B]">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-gray-500 line-through">{product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => onPageChange('products')}
              className="bg-[#1F5E2B] text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Ver Todos os Produtos
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#1F5E2B] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
            Receba Novidades
          </h2>
          <p className="text-gray-300 mb-8">
            Seja o primeiro a saber sobre novos produtos e ofertas exclusivas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Seu e-mail"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="bg-[#AFAF67] text-[#1F5E2B] px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors">
              Inscrever
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}