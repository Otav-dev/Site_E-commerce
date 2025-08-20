import React, { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Search, Filter, Grid, List, Star } from 'lucide-react';

interface SearchPageProps {
  onPageChange: (page: string, productId?: string) => void;
}

export default function SearchPage({ onPageChange }: SearchPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');

  const searchResults = [
    {
      id: '1',
      name: 'Bolsa Chanel Classic',
      price: 'R$ 8.999',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Bolsas',
      rating: 4.9,
      reviews: 127
    },
    {
      id: '2',
      name: 'Vestido Gucci Floral',
      price: 'R$ 2.499',
      originalPrice: 'R$ 3.199',
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Roupas',
      rating: 4.7,
      reviews: 89
    },
    {
      id: '3',
      name: 'Relógio Rolex Submariner',
      price: 'R$ 45.000',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Relógios',
      rating: 5.0,
      reviews: 234
    },
    {
      id: '4',
      name: 'Blazer Armani Premium',
      price: 'R$ 1.899',
      originalPrice: 'R$ 2.299',
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Roupas',
      rating: 4.6,
      reviews: 156
    },
    {
      id: '5',
      name: 'Bolsa Louis Vuitton Neverfull',
      price: 'R$ 6.499',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Bolsas',
      rating: 4.8,
      reviews: 203
    },
    {
      id: '6',
      name: 'Relógio Omega Speedmaster',
      price: 'R$ 18.900',
      originalPrice: 'R$ 21.000',
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Relógios',
      rating: 4.9,
      reviews: 178
    }
  ];

  const ProductGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {searchResults.map((product) => (
        <div 
          key={product.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onPageChange('product', product.id)}
        >
          <div className="relative">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />
            <span className="absolute top-4 left-4 bg-[#AFAF67] text-[#1F5E2B] px-2 py-1 rounded text-sm">
              {product.category}
            </span>
            {product.originalPrice && (
              <span className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-sm">
                SALE
              </span>
            )}
          </div>
          <div className="p-4">
            <h3 className="mb-2 text-lg">{product.name}</h3>
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className={i < Math.floor(product.rating) ? 'fill-[#AFAF67] text-[#AFAF67]' : 'text-gray-300'} 
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.reviews})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl text-[#1F5E2B]">{product.price}</span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through text-sm">{product.originalPrice}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const ProductList = () => (
    <div className="space-y-4">
      {searchResults.map((product) => (
        <div 
          key={product.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onPageChange('product', product.id)}
        >
          <div className="flex">
            <div className="relative w-48 h-32">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 bg-[#AFAF67] text-[#1F5E2B] px-2 py-1 rounded text-xs">
                {product.category}
              </span>
            </div>
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <h3 className="text-lg mb-2">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        className={i < Math.floor(product.rating) ? 'fill-[#AFAF67] text-[#AFAF67]' : 'text-gray-300'} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews} avaliações)</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl text-[#1F5E2B]">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 line-through">{product.originalPrice}</span>
                  )}
                </div>
                <button className="bg-[#1F5E2B] text-white px-4 py-2 rounded hover:bg-opacity-90 transition-colors">
                  Ver Detalhes
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header de Busca */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
              />
            </div>
            <button className="bg-[#1F5E2B] text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors flex items-center gap-2">
              <Search size={20} />
              Buscar
            </button>
          </div>
        </div>

        {/* Filtros e Controles */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <span className="text-gray-600">
              {searchResults.length} resultados encontrados
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Ordenação */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
            >
              <option value="relevance">Relevância</option>
              <option value="price-low">Menor Preço</option>
              <option value="price-high">Maior Preço</option>
              <option value="rating">Melhor Avaliado</option>
              <option value="newest">Mais Recente</option>
            </select>

            {/* Visualização */}
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-[#1F5E2B] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-[#1F5E2B] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <List size={20} />
              </button>
            </div>

            {/* Filtros */}
            <button className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100 transition-colors">
              <Filter size={20} />
              Filtros
            </button>
          </div>
        </div>

        {/* Resultados */}
        {viewMode === 'grid' ? <ProductGrid /> : <ProductList />}

        {/* Paginação */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              Anterior
            </button>
            <button className="px-4 py-2 bg-[#1F5E2B] text-white rounded-lg">1</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">2</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">3</button>
            <span className="px-2">...</span>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">10</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              Próximo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}