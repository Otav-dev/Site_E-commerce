import React, { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Star, Filter, ChevronDown } from 'lucide-react';

interface ProductsPageProps {
  onPageChange: (page: string, productId?: string) => void;
}

export default function ProductsPage({ onPageChange }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [sortBy, setSortBy] = useState('featured');

  const categories = [
    { id: 'all', name: 'Todos os Produtos', count: 156 },
    { id: 'clothes', name: 'Roupas', count: 67 },
    { id: 'bags', name: 'Bolsas', count: 45 },
    { id: 'watches', name: 'Relógios', count: 34 },
    { id: 'accessories', name: 'Acessórios', count: 10 }
  ];

  const products = [
    {
      id: '1',
      name: 'Bolsa Chanel Quilted',
      price: 'R$ 12.999',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'bags',
      rating: 4.9,
      isNew: false,
      isSale: false
    },
    {
      id: '2',
      name: 'Vestido Versace Elegante',
      price: 'R$ 3.499',
      originalPrice: 'R$ 4.299',
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'clothes',
      rating: 4.7,
      isNew: false,
      isSale: true
    },
    {
      id: '3',
      name: 'Relógio Patek Philippe',
      price: 'R$ 89.000',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'watches',
      rating: 5.0,
      isNew: true,
      isSale: false
    },
    {
      id: '4',
      name: 'Blazer Giorgio Armani',
      price: 'R$ 2.899',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'clothes',
      rating: 4.8,
      isNew: false,
      isSale: false
    },
    {
      id: '5',
      name: 'Bolsa Hermès Birkin',
      price: 'R$ 45.000',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'bags',
      rating: 5.0,
      isNew: true,
      isSale: false
    },
    {
      id: '6',
      name: 'Relógio Audemars Piguet',
      price: 'R$ 67.500',
      originalPrice: 'R$ 75.000',
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'watches',
      rating: 4.9,
      isNew: false,
      isSale: true
    },
    {
      id: '7',
      name: 'Casaco Prada Inverno',
      price: 'R$ 4.799',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'clothes',
      rating: 4.6,
      isNew: true,
      isSale: false
    },
    {
      id: '8',
      name: 'Bolsa Louis Vuitton Capucines',
      price: 'R$ 18.900',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'bags',
      rating: 4.8,
      isNew: false,
      isSale: false
    },
    {
      id: '9',
      name: 'Relógio Cartier Santos',
      price: 'R$ 23.500',
      originalPrice: 'R$ 26.000',
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'watches',
      rating: 4.7,
      isNew: false,
      isSale: true
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 
            className="text-4xl mb-4"
            style={{ fontFamily: 'Libre Caslon Display, serif' }}
          >
            Nossa Coleção
          </h1>
          <p className="text-gray-600">
            Descubra peças exclusivas de alta qualidade das melhores marcas do mundo
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filtros */}
          <div className="lg:w-64 space-y-6">
            {/* Categorias */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="mb-4 text-lg">Categorias</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left p-2 rounded transition-colors ${
                      selectedCategory === category.id 
                        ? 'bg-[#1F5E2B] text-white' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className={`text-sm ${
                        selectedCategory === category.id ? 'text-gray-200' : 'text-gray-500'
                      }`}>
                        ({category.count})
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Faixa de Preço */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="mb-4 text-lg">Faixa de Preço</h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-full p-2 border border-gray-300 rounded"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-full p-2 border border-gray-300 rounded"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 50000])}
                  />
                </div>
                <button className="w-full bg-[#1F5E2B] text-white py-2 rounded hover:bg-opacity-90 transition-colors">
                  Aplicar
                </button>
              </div>
            </div>

            {/* Marcas */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="mb-4 text-lg">Marcas</h3>
              <div className="space-y-2">
                {['Chanel', 'Louis Vuitton', 'Gucci', 'Prada', 'Hermès', 'Rolex', 'Cartier'].map((brand) => (
                  <label key={brand} className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Produtos */}
          <div className="flex-1">
            {/* Controles de Ordenação */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="text-gray-600">
                Mostrando {filteredProducts.length} produtos
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                  >
                    <option value="featured">Destaques</option>
                    <option value="price-low">Menor Preço</option>
                    <option value="price-high">Maior Preço</option>
                    <option value="newest">Mais Recentes</option>
                    <option value="rating">Melhor Avaliados</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                </div>
              </div>
            </div>

            {/* Grid de Produtos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                  onClick={() => onPageChange('product', product.id)}
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.isNew && (
                        <span className="bg-[#AFAF67] text-[#1F5E2B] px-3 py-1 rounded-full text-sm">
                          Novo
                        </span>
                      )}
                      {product.isSale && (
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                          Promoção
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-lg">{product.name}</h3>
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={i < Math.floor(product.rating) ? 'fill-[#AFAF67] text-[#AFAF67]' : 'text-gray-300'} 
                        />
                      ))}
                      <span className="text-gray-600 text-sm ml-2">({product.rating})</span>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl text-[#1F5E2B]">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-gray-500 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <button className="w-full bg-[#1F5E2B] text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Ver Detalhes
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Paginação */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
                  Anterior
                </button>
                <button className="px-4 py-2 bg-[#1F5E2B] text-white rounded-lg">1</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">2</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">3</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
                  Próximo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}