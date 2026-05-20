import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, isCartOpen, setIsCartOpen, getCartItemKey } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <ShoppingBag className="mr-2 h-6 w-6 text-orange-500" />
            Carrinho
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            data-testid="close-cart"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingBag className="h-16 w-16 mb-4" />
              <p className="text-lg">Seu carrinho está vazio</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const itemKey = getCartItemKey(item);
                return (
                  <div key={itemKey} className="flex gap-4 bg-gray-50 p-4 rounded-lg" data-testid={`cart-item-${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-contain bg-white rounded-md p-1"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm text-gray-900 line-clamp-2">
                        {item.name}
                      </h3>
                      {/* Display selected color/variant */}
                      {item.color && item.color !== 'Única' && (
                        <div className="flex items-center mt-1">
                          <span className="text-xs text-gray-600 font-medium">Cor: </span>
                          <span className="ml-1 text-xs font-semibold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-full">
                            {item.color}
                          </span>
                        </div>
                      )}
                      <p className="text-orange-600 font-bold mt-1">
                        R$ {item.price.toFixed(2)}
                      </p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center mt-2 space-x-2">
                        <button
                          onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                          className="bg-white border border-gray-300 rounded-md p-1 hover:bg-gray-100 transition-colors"
                          data-testid="cart-decrease-quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                          className="bg-white border border-gray-300 rounded-md p-1 hover:bg-gray-100 transition-colors"
                          data-testid="cart-increase-quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => removeFromCart(itemKey)}
                          className="ml-auto text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                          data-testid="cart-remove-item"
                        >
                          Remover
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-gray-700">Total:</span>
              <span className="text-2xl font-bold text-blue-900">
                R$ {getCartTotal().toFixed(2)}
              </span>
            </div>
            <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-6 text-lg" data-testid="finalize-purchase">
                Finalizar Compra
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
