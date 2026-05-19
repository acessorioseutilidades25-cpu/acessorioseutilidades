import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import NavbarDark from '../components/NavbarDark';
import { Button } from '../components/ui/button';

const NavbarTest = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Render the selected navbar */}
      {isDark ? <NavbarDark /> : <Navbar />}

      {/* Test Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">
            Teste de Navegação
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Compare as duas versões do header
          </p>

          {/* Toggle Button */}
          <div className="flex items-center justify-center gap-4 bg-white p-6 rounded-xl shadow-lg">
            <Button
              onClick={() => setIsDark(false)}
              className={`px-8 py-4 ${
                !isDark
                  ? 'bg-white text-gray-900 border-2 border-gray-900'
                  : 'bg-white hover:bg-gray-100 text-gray-600'
              }`}
            >
              Fundo Branco
            </Button>
            <Button
              onClick={() => setIsDark(true)}
              className={`px-8 py-4 ${
                isDark
                  ? 'bg-gray-900 text-white hover:bg-gray-800'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}
            >
              Fundo Preto
            </Button>
          </div>
        </div>

        {/* Preview Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Versão Fundo Branco
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>✅ Clean e minimalista</li>
              <li>✅ Logo colorido se destaca</li>
              <li>✅ Contraste suave</li>
              <li>✅ Profissional e moderno</li>
            </ul>
          </div>

          <div className="bg-gray-900 text-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-orange-400 mb-3">
              Versão Fundo Preto
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>✅ Elegante e sofisticado</li>
              <li>✅ Logo brilha no escuro</li>
              <li>✅ Alto contraste</li>
              <li>✅ Premium e moderno</li>
            </ul>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-orange-50 border-2 border-orange-200 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-orange-600 mb-4">
            📝 Como Testar
          </h3>
          <ol className="space-y-3 text-gray-700">
            <li>1. Clique nos botões acima para alternar entre as versões</li>
            <li>2. Navegue pelos menus para ver a interação</li>
            <li>3. Teste o carrinho e links</li>
            <li>4. Escolha qual versão prefere!</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default NavbarTest;
