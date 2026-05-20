import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import { products } from '../data/products';
import { Button } from '../components/ui/button';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0] || null
  );
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Produto não encontrado</h2>
          <Link to="/produtos">
            <Button className="bg-orange-500 hover:bg-orange-600">Ver Produtos</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const currentImage = selectedVariant?.image || product.image;
  const currentColor = selectedVariant?.color || product.color;

  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      color: currentColor,
      image: currentImage,
      selectedVariant: selectedVariant
    };
    addToCart(productToAdd, quantity);
    toast.success(`${quantity}x ${product.name} (${currentColor}) adicionado ao carrinho!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <Link to="/produtos" className="inline-flex items-center text-orange-500 hover:text-orange-600 mb-8" data-testid="back-to-products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar aos Produtos
        </Link>

        {/* Product Detail */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-16">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image */}
            <div className="relative bg-white rounded-xl p-6 border border-gray-100">
              <img
                src={currentImage}
                alt={product.name}
                className="w-full h-96 object-contain transition-opacity duration-300"
              />
              <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                {product.category}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
                <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-24">Categoria:</span>
                    <span className="text-gray-900">{product.category}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-24">Cor:</span>
                    <span className="text-gray-900 font-semibold">{currentColor}</span>
                  </div>
                </div>

                {/* Color/Variant Selector */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Selecione a opção:
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {product.variants.map((variant, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedVariant(variant)}
                          data-testid={`variant-${variant.color}`}
                          className={`group relative flex flex-col items-center transition-all duration-200 ${
                            selectedVariant?.color === variant.color
                              ? 'scale-110'
                              : 'hover:scale-105'
                          }`}
                          title={variant.color}
                        >
                          <div
                            className={`w-12 h-12 rounded-full border-4 transition-all duration-200 ${
                              selectedVariant?.color === variant.color
                                ? 'border-orange-500 shadow-lg'
                                : 'border-gray-300 hover:border-orange-300'
                            }`}
                            style={{ 
                              backgroundColor: variant.colorCode,
                              boxShadow: variant.colorCode === '#ffffff' ? 'inset 0 0 0 1px #e5e7eb' : ''
                            }}
                          >
                            {selectedVariant?.color === variant.color && (
                              <div className="w-full h-full flex items-center justify-center">
                                <Check 
                                  className={`h-5 w-5 ${
                                    variant.colorCode === '#ffffff' || variant.colorCode === '#94a3b8'
                                      ? 'text-gray-900'
                                      : 'text-white'
                                  }`} 
                                />
                              </div>
                            )}
                          </div>
                          <span className={`text-xs mt-2 font-medium ${
                            selectedVariant?.color === variant.color
                              ? 'text-orange-600'
                              : 'text-gray-600'
                          }`}>
                            {variant.color}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-6 mb-6">
                  <div className="flex items-baseline space-x-2 mb-6">
                    <span className="text-4xl font-bold text-blue-900">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-gray-700 font-medium">Quantidade:</span>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        data-testid="decrease-quantity"
                        className="bg-gray-200 hover:bg-gray-300 rounded-lg p-2 transition-colors"
                      >
                        <Minus className="h-5 w-5" />
                      </button>
                      <span className="text-xl font-semibold w-12 text-center" data-testid="quantity-display">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        data-testid="increase-quantity"
                        className="bg-gray-200 hover:bg-gray-300 rounded-lg p-2 transition-colors"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                data-testid="add-to-cart-detail"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-6 text-lg"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Adicionar ao Carrinho
              </Button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-8">Produtos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
