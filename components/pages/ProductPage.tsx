import React, { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Star, Heart, Share2, Truck, Shield, RotateCcw, Plus, Minus } from 'lucide-react';

interface ProductPageProps {
  productId?: string;
  onPageChange: (page: string, productId?: string) => void;
}

export default function ProductPage({ productId, onPageChange }: ProductPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock product data
  const product = {
    id: productId || '1',
    name: 'Bolsa Chanel Classic Quilted',
    brand: 'Chanel',
    price: 'R$ 12.999',
    originalPrice: 'R$ 15.999',
    rating: 4.9,
    reviews: 127,
    images: [
      'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    description: 'A icônica bolsa Chanel Classic Quilted é um símbolo atemporal de elegância e sofisticação. Confeccionada em couro lambskin de alta qualidade com o característico padrão quilted da Chanel, esta bolsa é perfeita para qualquer ocasião especial.',
    features: [
      'Couro lambskin premium',
      'Padrão quilted clássico',
      'Corrente dourada entrelaçada com couro',
      'Fecho giratório CC',
      'Compartimento interno com bolso com zíper',
      'Dimensões: 25 x 15 x 6 cm'
    ],
    sizes: ['Pequena', 'Média', 'Grande'],
    colors: ['Preto', 'Bege', 'Azul Marinho', 'Vermelho'],
    inStock: true,
    category: 'Bolsas'
  };

  const relatedProducts = [
    {
      id: '2',
      name: 'Bolsa Louis Vuitton Neverfull',
      price: 'R$ 8.999',
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8
    },
    {
      id: '3',
      name: 'Bolsa Hermès Kelly',
      price: 'R$ 35.000',
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5.0
    },
    {
      id: '4',
      name: 'Bolsa Prada Galleria',
      price: 'R$ 6.799',
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.7
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <button onClick={() => onPageChange('home')} className="hover:text-[#1F5E2B]">Início</button>
          <span>/</span>
          <button onClick={() => onPageChange('products')} className="hover:text-[#1F5E2B]">Produtos</button>
          <span>/</span>
          <span className="text-[#1F5E2B]">{product.category}</span>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Imagens do Produto */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-md">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-white rounded-lg overflow-hidden shadow-md border-2 ${
                    selectedImage === index ? 'border-[#1F5E2B]' : 'border-transparent'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Detalhes do Produto */}
          <div className="space-y-6">
            <div>
              <p className="text-[#AFAF67] mb-2">{product.brand}</p>
              <h1 className="text-3xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className={i < Math.floor(product.rating) ? 'fill-[#AFAF67] text-[#AFAF67]' : 'text-gray-300'} 
                    />
                  ))}
                </div>
                <span className="text-gray-600">({product.reviews} avaliações)</span>
              </div>

              {/* Preço */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl text-[#1F5E2B]">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">{product.originalPrice}</span>
                )}
                {product.originalPrice && (
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                    23% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Opções de Tamanho */}
            {product.sizes.length > 0 && (
              <div>
                <h3 className="mb-3">Tamanho:</h3>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${
                        selectedSize === size 
                          ? 'border-[#1F5E2B] bg-[#1F5E2B] text-white' 
                          : 'border-gray-300 hover:border-[#1F5E2B]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Opções de Cor */}
            {product.colors.length > 0 && (
              <div>
                <h3 className="mb-3">Cor:</h3>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${
                        selectedColor === color 
                          ? 'border-[#1F5E2B] bg-[#1F5E2B] text-white' 
                          : 'border-gray-300 hover:border-[#1F5E2B]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantidade */}
            <div>
              <h3 className="mb-3">Quantidade:</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                {product.inStock && (
                  <span className="text-green-600 text-sm">✓ Em estoque</span>
                )}
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="space-y-4">
              <button 
                onClick={() => onPageChange('orders')}
                className="w-full bg-[#1F5E2B] text-white py-4 rounded-lg hover:bg-opacity-90 transition-colors text-lg"
              >
                Adicionar ao Carrinho
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`flex-1 border-2 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                    isFavorite 
                      ? 'border-red-500 text-red-500 bg-red-50' 
                      : 'border-gray-300 text-gray-700 hover:border-[#1F5E2B] hover:text-[#1F5E2B]'
                  }`}
                >
                  <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
                  Favoritar
                </button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg flex items-center justify-center gap-2 hover:border-[#1F5E2B] hover:text-[#1F5E2B] transition-colors">
                  <Share2 size={20} />
                  Compartilhar
                </button>
              </div>
            </div>

            {/* Garantias */}
            <div className="space-y-3 pt-6 border-t">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck size={20} className="text-[#AFAF67]" />
                <span>Frete grátis para todo o Brasil</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Shield size={20} className="text-[#AFAF67]" />
                <span>Garantia de autenticidade</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <RotateCcw size={20} className="text-[#AFAF67]" />
                <span>Troca grátis em 30 dias</span>
              </div>
            </div>
          </div>
        </div>

        {/* Descrição e Características */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Descrição
            </h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Características
            </h2>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-700">
                  <span className="text-[#AFAF67] mt-1">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Produtos Relacionados */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl mb-8" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
            Produtos Relacionados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div 
                key={relatedProduct.id}
                className="cursor-pointer group"
                onClick={() => onPageChange('product', relatedProduct.id)}
              >
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <ImageWithFallback
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="mb-2 group-hover:text-[#1F5E2B] transition-colors">
                  {relatedProduct.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={i < Math.floor(relatedProduct.rating) ? 'fill-[#AFAF67] text-[#AFAF67]' : 'text-gray-300'} 
                    />
                  ))}
                </div>
                <p className="text-xl text-[#1F5E2B]">{relatedProduct.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}