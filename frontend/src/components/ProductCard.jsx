import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <Link to={`/produto/${product.id}`}>
      <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden">
        <div className="relative overflow-hidden bg-white">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            {product.category}
          </div>
          {product.variants && product.variants.length > 0 && (
            <div className="absolute bottom-3 left-3 bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              {product.variants.length} opções
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold text-gray-900 text-base mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mb-2">Cor: {product.color}</p>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-blue-900">
              R$ {product.price.toFixed(2)}
            </span>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          <Button
            onClick={handleAddToCart}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all duration-300 group/btn"
          >
            <ShoppingCart className="mr-2 h-4 w-4 group-hover/btn:animate-bounce" />
            Adicionar ao Carrinho
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;