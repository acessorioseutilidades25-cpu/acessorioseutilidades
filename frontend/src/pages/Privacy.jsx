import React from 'react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-12 w-12 text-orange-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Política de Privacidade</h1>
          <p className="text-center text-blue-100 text-lg">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          {/* Introdução */}
          <section>
            <p className="text-gray-600 leading-relaxed">
              A <span className="font-semibold text-orange-500">Acessórios & Utilidades</span> respeita a privacidade de seus usuários e está comprometida em proteger suas informações pessoais. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos seus dados.
            </p>
          </section>

          {/* Coleção de Dados */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-2 rounded-lg mr-3">
                <Eye className="h-6 w-6 text-orange-500" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">1. Coleta de Informações</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Coletamos as seguintes informações quando você:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cria uma conta em nosso site</li>
                <li>Realiza uma compra</li>
                <li>Entra em contato conosco</li>
                <li>Navega em nosso site</li>
              </ul>
              <p className="font-medium text-gray-700">Informações coletadas incluem:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Número de telefone</li>
                <li>Endereço de entrega</li>
                <li>Informações de pagamento (processadas de forma segura)</li>
                <li>Histórico de compras</li>
              </ul>
            </div>
          </section>

          {/* Uso das Informações */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <FileText className="h-6 w-6 text-blue-900" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">2. Uso das Informações</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Utilizamos suas informações para:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Processar e entregar seus pedidos</li>
                <li>Comunicar sobre o status de suas compras</li>
                <li>Fornecer atendimento ao cliente</li>
                <li>Melhorar nossos produtos e serviços</li>
                <li>Enviar ofertas e promoções (com seu consentimento)</li>
                <li>Prevenir fraudes e garantir a segurança</li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </div>
          </section>

          {/* Compartilhamento */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">3. Compartilhamento de Dados</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Não vendemos suas informações pessoais. Podemos compartilhar seus dados apenas com:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Prestadores de serviços (transportadoras, processadores de pagamento)</li>
                <li>Parceiros de marketing (com seu consentimento)</li>
                <li>Autoridades legais (quando exigido por lei)</li>
              </ul>
            </div>
          </section>

          {/* Segurança */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-2 rounded-lg mr-3">
                <Lock className="h-6 w-6 text-orange-500" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">4. Segurança dos Dados</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Implementamos medidas de segurança adequadas para proteger suas informações contra acesso não autorizado, 
                alteração, divulgação ou destruição. Utilizamos criptografia SSL e armazenamento seguro de dados.
              </p>
            </div>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">5. Cookies</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Utilizamos cookies para melhorar sua experiência de navegação, analisar o tráfego do site e personalizar conteúdo. 
                Você pode gerenciar suas preferências de cookies nas configurações do seu navegador.
              </p>
            </div>
          </section>

          {/* Direitos do Usuário */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">6. Seus Direitos</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Você tem o direito de:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Acessar suas informações pessoais</li>
                <li>Corrigir dados incorretos</li>
                <li>Solicitar a exclusão de seus dados</li>
                <li>Retirar o consentimento</li>
                <li>Solicitar a portabilidade dos dados</li>
              </ul>
            </div>
          </section>

          {/* Contato */}
          <section className="bg-gray-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">7. Contato</h2>
            <p className="text-gray-600 leading-relaxed">
              Para questões sobre esta Política de Privacidade, entre em contato conosco:
            </p>
            <p className="mt-4 text-gray-700">
              <span className="font-medium">Email:</span> <a href="mailto:privacidade@acessorioseutilidades25.com.br" className="text-orange-500 hover:underline">privacidade@acessorioseutilidades25.com.br</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;