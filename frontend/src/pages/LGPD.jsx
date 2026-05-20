import React from 'react';
import { Shield, Database, UserCheck, FileText } from 'lucide-react';

const LGPD = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <Database className="h-12 w-12 text-orange-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">LGPD - Lei Geral de Proteção de Dados</h1>
          <p className="text-center text-blue-100 text-lg">
            Nosso compromisso com a proteção dos seus dados pessoais
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          {/* Introdução */}
          <section>
            <p className="text-gray-600 leading-relaxed">
              A <span className="font-semibold text-orange-500">Acessórios & Utilidades</span> está em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018). Esta página descreve como tratamos seus dados pessoais de acordo com a legislação brasileira.
            </p>
          </section>

          {/* Fundamentos Legais */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-2 rounded-lg mr-3">
                <FileText className="h-6 w-6 text-orange-500" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">1. Fundamentos Legais</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>O tratamento de dados pessoais pela Acessórios & Utilidades tem como base legal:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><span className="font-medium">Consentimento:</span> Para envio de comunicações de marketing</li>
                <li><span className="font-medium">Execução de contrato:</span> Para processar e entregar pedidos</li>
                <li><span className="font-medium">Obrigação legal:</span> Para cumprimento de obrigações fiscais e regulatórias</li>
                <li><span className="font-medium">Interesse legítimo:</span> Para prevenção de fraudes e segurança</li>
              </ul>
            </div>
          </section>

          {/* Dados Coletados */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <Database className="h-6 w-6 text-blue-900" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">2. Dados Pessoais Coletados</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Coletamos e tratamos as seguintes categorias de dados pessoais:</p>
              <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                <div>
                  <p className="font-medium text-gray-900">Dados de Identificação:</p>
                  <p className="text-sm">Nome, CPF, RG, data de nascimento</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Dados de Contato:</p>
                  <p className="text-sm">E-mail, telefone, endereço</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Dados de Pagamento:</p>
                  <p className="text-sm">Informações de cartão de crédito (processadas de forma segura)</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Dados de Navegação:</p>
                  <p className="text-sm">Endereço IP, cookies, histórico de navegação</p>
                </div>
              </div>
            </div>
          </section>

          {/* Direitos do Titular */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-2 rounded-lg mr-3">
                <UserCheck className="h-6 w-6 text-orange-500" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">3. Direitos dos Titulares de Dados</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>De acordo com a LGPD, você tem os seguintes direitos:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><span className="font-medium">Confirmação:</span> Confirmar a existência de tratamento de dados</li>
                <li><span className="font-medium">Acesso:</span> Acessar seus dados pessoais</li>
                <li><span className="font-medium">Correção:</span> Corrigir dados incompletos, inexatos ou desatualizados</li>
                <li><span className="font-medium">Anonimização:</span> Solicitar anonimização, bloqueio ou eliminação</li>
                <li><span className="font-medium">Portabilidade:</span> Obter a portabilidade dos dados</li>
                <li><span className="font-medium">Eliminação:</span> Solicitar a exclusão dos dados tratados com consentimento</li>
                <li><span className="font-medium">Informação:</span> Obter informações sobre compartilhamento de dados</li>
                <li><span className="font-medium">Revogação:</span> Revogar o consentimento</li>
              </ul>
            </div>
          </section>

          {/* Retenção */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">4. Retenção de Dados</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Mantemos seus dados pessoais pelo tempo necessário para cumprir as finalidades para as quais foram coletados, 
                incluindo requisitos legais, contábeis ou de relatórios.
              </p>
              <p>
                Após o término do período de retenção, seus dados serão excluídos ou anonimizados de forma segura.
              </p>
            </div>
          </section>

          {/* Segurança */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <Shield className="h-6 w-6 text-blue-900" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">5. Medidas de Segurança</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Implementamos medidas técnicas e organizacionais apropriadas, incluindo:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Criptografia de dados sensíveis</li>
                <li>Controles de acesso rigorosos</li>
                <li>Monitoramento contínuo de segurança</li>
                <li>Treina mento regular da equipe</li>
                <li>Políticas de segurança da informação</li>
              </ul>
            </div>
          </section>

          {/* Incidentes */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">6. Incidentes de Segurança</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Em caso de incidente de segurança que possa acarretar risco ou dano relevante aos titulares de dados, 
                comunicaremos a Autoridade Nacional de Proteção de Dados (ANPD) e os afetados, 
                conforme exigido pela LGPD.
              </p>
            </div>
          </section>

          {/* Encarregado */}
          <section className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">7. Encarregado de Dados (DPO)</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Nosso Encarregado de Proteção de Dados está disponível para esclarecer dúvidas e receber solicitações 
                relacionadas ao tratamento de dados pessoais.
              </p>
              <div className="mt-4 space-y-2">
                <p className="font-medium text-gray-900">Para exercer seus direitos ou tirar dúvidas:</p>
                <p className="text-gray-700">
                  <span className="font-medium">Email:</span> <a href="mailto:lgpd@acessorioseutilidades25.com.br" className="text-orange-500 hover:underline">lgpd@acessorioseutilidades25.com.br</a>
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">WhatsApp:</span> <a href="https://wa.me/5521995647746" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">(21) 99564-7746</a>
                </p>
              </div>
            </div>
          </section>

          {/* Atualizações */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">8. Atualizações</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Esta política pode ser atualizada periodicamente. A versão mais recente estará sempre disponível em nosso site.
              </p>
              <p className="text-sm text-gray-500">
                Última atualização: {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LGPD;