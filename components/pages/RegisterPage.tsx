import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Phone, MapPin, Calendar } from 'lucide-react';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: '',
    gender: '',
    cpf: '',
    password: '',
    confirmPassword: '',
    address: {
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      state: '',
      zipCode: ''
    },
    preferences: {
      newsletter: true,
      sms: false,
      whatsapp: true
    },
    terms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }
    
    if (!formData.terms) {
      alert('Você deve aceitar os termos e condições!');
      return;
    }

    console.log('Form submitted:', formData);
    alert('Cadastro realizado com sucesso! Bem-vindo à GR!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }));
    } else if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      if (name.startsWith('preferences.')) {
        const prefName = name.split('.')[1];
        setFormData(prev => ({
          ...prev,
          preferences: {
            ...prev.preferences,
            [prefName]: checked
          }
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: checked
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            className="text-4xl mb-4"
            style={{ fontFamily: 'Libre Caslon Display, serif' }}
          >
            Criar Conta
          </h1>
          <p className="text-gray-600">
            Junte-se à família GR e tenha acesso exclusivo às melhores peças de grife
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Informações Pessoais */}
            <div>
              <h2 className="text-xl mb-6 text-[#1F5E2B] border-b border-gray-200 pb-2">
                Informações Pessoais
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block mb-2">
                    Nome *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="Seu primeiro nome"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lastName" className="block mb-2">
                    Sobrenome *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="Seu sobrenome"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2">
                    E-mail *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block mb-2">
                    Telefone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="birthDate" className="block mb-2">
                    Data de Nascimento
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="date"
                      id="birthDate"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="gender" className="block mb-2">
                    Gênero
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                    <option value="outro">Outro</option>
                    <option value="nao-informar">Prefiro não informar</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="cpf" className="block mb-2">
                    CPF *
                  </label>
                  <input
                    type="text"
                    id="cpf"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="000.000.000-00"
                    maxLength={14}
                  />
                </div>
              </div>
            </div>

            {/* Endereço */}
            <div>
              <h2 className="text-xl mb-6 text-[#1F5E2B] border-b border-gray-200 pb-2">
                Endereço
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <label htmlFor="address.street" className="block mb-2">
                    Rua *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      id="address.street"
                      name="address.street"
                      value={formData.address.street}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="Nome da rua"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address.number" className="block mb-2">
                    Número *
                  </label>
                  <input
                    type="text"
                    id="address.number"
                    name="address.number"
                    value={formData.address.number}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="123"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label htmlFor="address.complement" className="block mb-2">
                    Complemento
                  </label>
                  <input
                    type="text"
                    id="address.complement"
                    name="address.complement"
                    value={formData.address.complement}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="Apto, bloco, etc."
                  />
                </div>

                <div>
                  <label htmlFor="address.zipCode" className="block mb-2">
                    CEP *
                  </label>
                  <input
                    type="text"
                    id="address.zipCode"
                    name="address.zipCode"
                    value={formData.address.zipCode}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="00000-000"
                    maxLength={9}
                  />
                </div>

                <div>
                  <label htmlFor="address.neighborhood" className="block mb-2">
                    Bairro *
                  </label>
                  <input
                    type="text"
                    id="address.neighborhood"
                    name="address.neighborhood"
                    value={formData.address.neighborhood}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="Nome do bairro"
                  />
                </div>

                <div>
                  <label htmlFor="address.city" className="block mb-2">
                    Cidade *
                  </label>
                  <input
                    type="text"
                    id="address.city"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                    placeholder="Nome da cidade"
                  />
                </div>

                <div>
                  <label htmlFor="address.state" className="block mb-2">
                    Estado *
                  </label>
                  <select
                    id="address.state"
                    name="address.state"
                    value={formData.address.state}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                    <option value="SP">São Paulo</option>
                    <option value="RJ">Rio de Janeiro</option>
                    <option value="MG">Minas Gerais</option>
                    <option value="RS">Rio Grande do Sul</option>
                    {/* Adicionar outros estados */}
                  </select>
                </div>
              </div>
            </div>

            {/* Senha */}
            <div>
              <h2 className="text-xl mb-6 text-[#1F5E2B] border-b border-gray-200 pb-2">
                Senha de Acesso
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="password" className="block mb-2">
                    Senha *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="Mínimo 8 caracteres"
                      minLength={8}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block mb-2">
                    Confirmar Senha *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E2B] focus:border-transparent"
                      placeholder="Repita sua senha"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Preferências */}
            <div>
              <h2 className="text-xl mb-6 text-[#1F5E2B] border-b border-gray-200 pb-2">
                Preferências de Comunicação
              </h2>
              
              <div className="space-y-4">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="preferences.newsletter"
                    checked={formData.preferences.newsletter}
                    onChange={handleChange}
                    className="rounded"
                  />
                  <span>Receber newsletter com novidades e promoções</span>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="preferences.sms"
                    checked={formData.preferences.sms}
                    onChange={handleChange}
                    className="rounded"
                  />
                  <span>Receber SMS com ofertas especiais</span>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="preferences.whatsapp"
                    checked={formData.preferences.whatsapp}
                    onChange={handleChange}
                    className="rounded"
                  />
                  <span>Receber mensagens no WhatsApp</span>
                </label>
              </div>
            </div>

            {/* Termos */}
            <div className="border-t pt-6">
              <label className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                  className="mt-1 rounded"
                />
                <span className="text-sm text-gray-600">
                  Aceito os{' '}
                  <a href="#" className="text-[#1F5E2B] hover:underline">
                    Termos de Uso
                  </a>{' '}
                  e{' '}
                  <a href="#" className="text-[#1F5E2B] hover:underline">
                    Política de Privacidade
                  </a>
                  {' '}da GR. *
                </span>
              </label>
            </div>

            {/* Botão de Submit */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 bg-[#1F5E2B] text-white py-4 rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Criar Minha Conta
              </button>
              <button
                type="button"
                className="flex-1 border-2 border-gray-300 text-gray-700 py-4 rounded-lg hover:border-[#1F5E2B] hover:text-[#1F5E2B] transition-colors"
              >
                Já tenho uma conta
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}