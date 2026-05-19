import React from 'react';
import { Heart, Target, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Sobre Nós</h1>
          <p className="text-xl text-blue-100">
            Facilitando a organização do seu lar desde o início
          </p>
        </div>
      </div>

      {/* Nossa História */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Nossa História</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                A <span className="font-semibold text-orange-500">Acessórios & Utilidades</span> nasceu com o propósito de simplificar a vida das pessoas, 
                oferecendo produtos de qualidade que tornam o dia a dia mais organizado e prático.
              </p>
              <p>
                Acreditamos que um lar bem organizado é sinônimo de bem-estar e qualidade de vida. 
                Por isso, selecionamos cuidadosamente cada produto do nosso catálogo, pensando nas 
                necessidades reais dos nossos clientes.
              </p>
              <p>
                Nossa missão é proporcionar soluções inteligentes de organização e utilidades domésticas, 
                com preços acessíveis e atendimento de excelência.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Nossos Valores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Heart className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Paixão</h3>
              <p className="text-gray-600">
                Amamos o que fazemos e nos dedicamos a oferecer o melhor para você.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Target className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Foco</h3>
              <p className="text-gray-600">
                Mantemos o foco na satisfação do cliente em tudo que fazemos.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Award className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Qualidade</h3>
              <p className="text-gray-600">
                Selecionamos apenas produtos de alta qualidade e durabilidade.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Compromisso</h3>
              <p className="text-gray-600">
                Comprometidos com a sua satisfação e sucesso na organização do seu lar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Faça Parte da Nossa Família
          </h2>
          <p className="text-xl text-orange-50 mb-8">
            Junte-se a milhares de clientes satisfeitos
          </p>
          <a href="/produtos">
            <button className="bg-white text-orange-600 hover:bg-gray-100 px-10 py-4 rounded-lg text-lg font-semibold transition-colors">
              Conhecer Produtos
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;