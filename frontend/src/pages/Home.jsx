import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, Truck, Shield, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-blue-900 leading-tight">
                Organização e Praticidade
                <span className="block text-orange-500">Para Seu Lar</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Descubra nossa coleção completa de utilidades domésticas, organização e acessórios que tornam seu dia a dia mais prático e organizado.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/produtos">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-semibold group">
                    Ver Produtos
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/sobre">
                  <Button variant="outline" className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-6 text-lg font-semibold">
                    Sobre Nós
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800"
                  alt="Produtos de Organização"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-200 rounded-full blur-3xl opacity-50" />
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Package className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Produtos de Qualidade</h3>
              <p className="text-gray-600 text-sm">Selecionados especialmente para você</p>
            </div>
            
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Truck className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Entrega Rápida</h3>
              <p className="text-gray-600 text-sm">Receba seus produtos com agilidade</p>
            </div>
            
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Compra Segura</h3>
              <p className="text-gray-600 text-sm">Transações protegidas e seguras</p>
            </div>
            
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Star className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Atendimento Premium</h3>
              <p className="text-gray-600 text-sm">Estamos aqui para ajudar você</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Produtos em Destaque</h2>
            <p className="text-xl text-gray-600">Confira nossa seleção especial</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/produtos">
              <Button className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-6 text-lg font-semibold">
                Ver Todos os Produtos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Pronto para Organizar Sua Casa?
          </h2>
          <p className="text-xl text-orange-50 mb-8">
            Encontre tudo o que você precisa em um só lugar
          </p>
          <Link to="/produtos">
            <Button className="bg-white text-orange-600 hover:bg-gray-100 px-10 py-6 text-lg font-semibold">
              Começar Agora
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;