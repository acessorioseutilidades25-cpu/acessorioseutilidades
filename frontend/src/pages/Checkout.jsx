import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { CreditCard, Truck, CheckCircle, MessageCircle, Copy, QrCode } from 'lucide-react';

const WHATSAPP_NUMBER = "5511999999999"; // Substituir pelo número real
const PIX_KEY = "contato@acessoriosutilidades.com.br"; // Substituir pela chave PIX real

const Checkout = () => {
  const { cart, getCartTotal, clearCart, getCartItemKey } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('pix');
  const [showPixInfo, setShowPixInfo] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copiado!');
  };

  const generateWhatsAppMessage = () => {
    const items = cart.map(item => 
      `• ${item.name}${item.color && item.color !== 'Única' ? ` (${item.color})` : ''} - Qtd: ${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');

    const message = `*🛍️ NOVO PEDIDO - Acessórios & Utilidades*

*👤 Dados do Cliente:*
Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}

*📍 Endereço de Entrega:*
${formData.address}
${formData.city} - ${formData.state}
CEP: ${formData.zipCode}

*📦 Produtos:*
${items}

*💰 Total: R$ ${getCartTotal().toFixed(2)}*

*💳 Pagamento:* ${paymentMethod === 'pix' ? 'PIX' : 'A combinar'}

*🚚 Frete:* A combinar`;

    return encodeURIComponent(message);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar formulário
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }
    
    if (paymentMethod === 'pix') {
      setShowPixInfo(true);
    } else {
      sendToWhatsApp();
    }
  };

  const sendToWhatsApp = () => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    toast.success('Redirecionando para o WhatsApp!');
    
    setTimeout(() => {
      clearCart();
      setStep(3);
    }, 1500);
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Carrinho Vazio</h2>
            <p className="text-gray-600 mb-6">Adicione produtos ao carrinho para continuar</p>
            <Button onClick={() => navigate('/produtos')} className="bg-orange-500 hover:bg-orange-600">
              Ver Produtos
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Pedido Enviado!</h2>
            <p className="text-gray-600 mb-2">Seu pedido foi enviado pelo WhatsApp.</p>
            <p className="text-sm text-gray-500 mb-6">Entraremos em contato em breve para confirmar o pedido e combinar o frete.</p>
            <Button onClick={() => navigate('/')} className="bg-orange-500 hover:bg-orange-600">
              Voltar à Página Inicial
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Tela de Pagamento PIX
  if (showPixInfo) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-xl">
            <CardHeader className="text-center bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-t-lg">
              <QrCode className="h-16 w-16 mx-auto mb-2" />
              <CardTitle className="text-3xl">Pagamento via PIX</CardTitle>
              <p className="text-orange-100 mt-2">Total: R$ {getCartTotal().toFixed(2)}</p>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-blue-900 mb-3 flex items-center">
                  <span className="bg-blue-900 text-white rounded-full w-7 h-7 flex items-center justify-center mr-2 text-sm">1</span>
                  Faça o PIX
                </h3>
                <p className="text-gray-700 text-sm mb-3">Use a chave PIX abaixo para realizar o pagamento:</p>
                
                <div className="bg-white border-2 border-dashed border-blue-300 rounded-lg p-4 flex items-center justify-between gap-3">
                  <code className="text-sm font-mono text-blue-900 break-all">{PIX_KEY}</code>
                  <Button
                    onClick={() => copyToClipboard(PIX_KEY)}
                    size="sm"
                    variant="outline"
                    className="flex-shrink-0"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copiar
                  </Button>
                </div>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                <h3 className="font-bold text-orange-700 mb-3 flex items-center">
                  <span className="bg-orange-500 text-white rounded-full w-7 h-7 flex items-center justify-center mr-2 text-sm">2</span>
                  Envie o comprovante
                </h3>
                <p className="text-gray-700 text-sm mb-4">
                  Após o pagamento, clique no botão abaixo para enviar o pedido e o comprovante via WhatsApp. Combinaremos o frete por lá!
                </p>
                
                <Button
                  onClick={sendToWhatsApp}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-6 text-lg"
                  data-testid="send-whatsapp-pix"
                >
                  <MessageCircle className="mr-2 h-6 w-6" />
                  Enviar Pedido via WhatsApp
                </Button>
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowPixInfo(false)}
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  Voltar ao formulário
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">Finalizar Compra</h1>
        <p className="text-gray-600 mb-8">Preencha seus dados e escolha o pagamento. O frete será combinado via WhatsApp.</p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Dados Pessoais */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="mr-2 h-5 w-5 text-orange-500" />
                    Dados de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nome Completo *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      data-testid="input-name"
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">WhatsApp *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="(11) 99999-9999"
                        className="mt-1"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Endereço Completo</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Rua, número, bairro, complemento"
                      className="mt-1"
                      data-testid="input-address"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">Cidade</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="mt-1"
                        data-testid="input-city"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">Estado</Label>
                      <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="SP"
                        className="mt-1"
                        data-testid="input-state"
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">CEP</Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        placeholder="00000-000"
                        className="mt-1"
                        data-testid="input-zipcode"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pagamento */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="mr-2 h-5 w-5 text-orange-500" />
                    Método de Pagamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <label className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'pix' ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="pix"
                        checked={paymentMethod === 'pix'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 text-orange-500"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">PIX</div>
                        <div className="text-sm text-gray-500">Pagamento instantâneo e seguro</div>
                      </div>
                      <div className="text-2xl">💸</div>
                    </label>

                    <label className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'combinar' ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="combinar"
                        checked={paymentMethod === 'combinar'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 text-orange-500"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">A Combinar via WhatsApp</div>
                        <div className="text-sm text-gray-500">Cartão, dinheiro ou transferência</div>
                      </div>
                      <div className="text-2xl">💬</div>
                    </label>
                  </div>

                  {/* Info sobre frete */}
                  <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                    <div className="flex items-start gap-3">
                      <Truck className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-blue-900 text-sm">Frete a Combinar</p>
                        <p className="text-blue-700 text-xs mt-1">
                          O valor do frete e prazo de entrega será combinado com você pelo WhatsApp 
                          após o envio do pedido.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button 
                type="submit" 
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-6 text-lg"
                data-testid="checkout-submit"
              >
                {paymentMethod === 'pix' ? (
                  <>
                    <QrCode className="mr-2 h-5 w-5" />
                    Continuar para Pagamento PIX
                  </>
                ) : (
                  <>
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Enviar Pedido via WhatsApp
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 shadow-lg">
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.color}`} className="flex justify-between items-start gap-2 pb-3 border-b border-gray-100 last:border-0" data-testid={`checkout-item-${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-contain bg-gray-50 rounded-md p-1 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm line-clamp-2">{item.name}</p>
                        {item.color && item.color !== 'Única' && (
                          <div className="mt-1">
                            <span className="text-xs font-semibold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-full inline-block">
                              Cor: {item.color}
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-gray-500 mt-1">Qtd: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-blue-900 text-sm whitespace-nowrap">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-semibold">R$ {getCartTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2 text-sm">
                      <span className="text-gray-600">Frete:</span>
                      <span className="font-semibold text-orange-600">A combinar</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-lg font-bold">Total:</span>
                      <span className="text-2xl font-bold text-blue-900">
                        R$ {getCartTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
