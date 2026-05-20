import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-2xl inline-block">
              <img 
                src="https://customer-assets.emergentagent.com/job_domestic-shop-6/artifacts/ejrr8tge_retouch_2026050907595836.jpg" 
                alt="Acessórios & Utilidades" 
                className="h-40 md:h-44 w-auto"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              Sua loja completa de utilidades domésticas, organização e acessórios. 
              Produtos de qualidade para facilitar seu dia a dia.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-orange-400 transition-colors text-sm">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="text-gray-300 hover:text-orange-400 transition-colors text-sm">
                  Produtos
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-gray-300 hover:text-orange-400 transition-colors text-sm">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-300 hover:text-orange-400 transition-colors text-sm">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Políticas */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">Informações</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacidade" className="text-gray-300 hover:text-orange-400 transition-colors text-sm">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link to="/lgpd" className="text-gray-300 hover:text-orange-400 transition-colors text-sm">
                  LGPD
                </Link>
              </li>
            </ul>

            {/* Redes Sociais */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3 text-orange-400">Redes Sociais</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="mailto:contato@acessorioseutilidades25.com.br" className="text-gray-300 hover:text-orange-400 transition-colors">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-blue-800">
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Acessórios & Utilidades. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;