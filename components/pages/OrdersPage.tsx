import React, { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Plus, Minus, Trash2, CreditCard, Truck, ShoppingBag, ArrowRight } from 'lucide-react';

interface OrdersPageProps {
  onPageChange: (page: string) => void;
}

export default function OrdersPage({ onPageChange }: OrdersPageProps) {
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'Bolsa Chanel Classic Quilted',
      brand: 'Chanel',
      price: 12999,
      quantity: 1,
      size: 'Média',
      color: 'Preto',
      image: 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBoYW5kYmFnfGVufDF8fHx8MTc1NTczMDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '2',
      name: 'Relógio Rolex Submariner',
      brand: 'Rolex',
      price: 45000,
      quantity: 1,
      size: '40mm',
      color: 'Aço Inoxidável',
      image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NTU2NzQwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '3',
      name: 'Vestido Versace Elegante',
      brand: 'Versace',
      price: 3499,
      quantity: 2,
      size: 'M',
      color: 'Azul Royal',
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsdXh1cnklMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTU3MzA4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ]);

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{code: string, discount: number} | null>(null);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items => 
      items.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyCoupon = () => {
    // Mock coupon validation
    const validCoupons = {
      'PRIMEIRA10': 10,
      'VIP20': 20,
      'FRETE5': 5
    };

    if (validCoupons[couponCode as keyof typeof validCoupons]) {
      setAppliedCoupon({
        code: couponCode,
        discount: validCoupons[couponCode as keyof typeof validCoupons]
      });
      alert(`Cupom ${couponCode} aplicado com sucesso!`);
    } else {
      alert('Cupom inválido!');
    }
    setCouponCode('');
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount / 100) : 0;
  const shipping = subtotal > 50000 ? 0 : 29.90; // Frete grátis acima de R$ 500
  const total = subtotal - discount + shipping;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-2">
            <ShoppingBag size={28} className="text-[#1F5E2B]" />
            <h1 
              className="text-3xl"
              style={{ fontFamily: 'Libre Caslon Display, serif' }}
            >
              Meus Pedidos
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {cartItems.length === 0 ? (
          /* Carrinho Vazio */
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <ShoppingBag size={64} className="text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl mb-4" style={{ fontFamily: 'Libre Caslon Display, serif' }}>
              Seu carrinho está vazio
            </h2>
            <p className="text-gray-600 mb-8">
              Descubra nossas peças exclusivas e comece suas compras
            </p>
            <button 
              onClick={() => onPageChange('products')}
              className="bg-[#1F5E2B] text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-colors flex items-center gap-2 mx-auto"
            >
              Ver Produtos
              <ArrowRight size={20} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Itens do Carrinho */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <div>
                        <p className="text-sm text-[#AFAF67]">{item.brand}</p>
                        <h3 className="text-lg">{item.name}</h3>
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span>Tamanho: {item.size}</span>
                          <span>Cor: {item.color}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-600">Quantidade:</span>
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-gray-100 transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-16 text-center py-2 border-0 focus:ring-0"
                              min="1"
                            />
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-gray-100 transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between sm:gap-4">
                          <span className="text-xl text-[#1F5E2B]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-500 hover:text-red-700 transition-colors p-2"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Resumo do Pedido */}
            <div className="space-y-6">
              {/* Cupom de Desconto */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="mb-4">Cupom de Desconto</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Código do cupom"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                  />
                  <button
                    onClick={applyCoupon}
                    className="bg-[#1F5E2B] text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
                  >
                    Aplicar
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-700 text-sm">
                      ✓ Cupom {appliedCoupon.code} aplicado ({appliedCoupon.discount}% de desconto)
                    </p>
                  </div>
                )}
              </div>

              {/* Resumo de Valores */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="mb-4">Resumo do Pedido</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} itens)</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  
                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600">
                      <span>Desconto ({appliedCoupon.discount}%)</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span>Frete</span>
                    <span>{shipping === 0 ? 'Grátis' : formatPrice(shipping)}</span>
                  </div>
                  
                  <div className="border-t pt-3 flex justify-between text-lg">
                    <span>Total</span>
                    <span className="text-[#1F5E2B]">{formatPrice(total)}</span>
                  </div>
                </div>

                <button className="w-full bg-[#1F5E2B] text-white py-4 rounded-lg hover:bg-opacity-90 transition-colors mt-6 flex items-center justify-center gap-2">
                  <CreditCard size={20} />
                  Finalizar Compra
                </button>
              </div>

              {/* Informações de Entrega */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="mb-4">Informações de Entrega</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Truck size={20} className="text-[#AFAF67]" />
                    <div>
                      <p className="font-medium">Entrega expressa</p>
                      <p className="text-gray-600">5-7 dias úteis</p>
                    </div>
                  </div>
                  
                  <div className="pl-8">
                    <p className="text-gray-600">
                      {shipping === 0 
                        ? 'Frete grátis para pedidos acima de R$ 500' 
                        : 'Frete: R$ 29,90'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Segurança */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="mb-4">Compra Segura</h3>
                
                <div className="space-y-3 text-sm text-gray-600">
                  <p>✓ Certificado SSL</p>
                  <p>✓ Pagamento criptografado</p>
                  <p>✓ Produtos autenticados</p>
                  <p>✓ Troca em 30 dias</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Continue Comprando */}
        <div className="mt-12 text-center">
          <button 
            onClick={() => onPageChange('products')}
            className="border-2 border-[#1F5E2B] text-[#1F5E2B] px-8 py-3 rounded-lg hover:bg-[#1F5E2B] hover:text-white transition-colors"
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    </div>
  );
}