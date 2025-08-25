import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import Button from '../ui/Button';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { user } = useAuth();
  const { addToCart, addToWishlist, removeFromWishlist, wishlist, categories } = useApp();

  const category = categories.find(c => c.id === product.categoryId);
  const isInWishlist = user ? wishlist.some(w => w.productId === product.id && w.userId === user.id) : false;

  const handleAddToCart = () => {
    if (!user) {
      (window as any).showToast({
        type: 'warning',
        title: 'Please sign in',
        message: 'You need to be logged in to add items to cart',
      });
      return;
    }

    if (user.role !== 'normal_user') {
      (window as any).showToast({
        type: 'warning',
        title: 'Access denied',
        message: 'Only normal users can add items to cart',
      });
      return;
    }

    addToCart(product.id, user.id, 1);
    (window as any).showToast({
      type: 'success',
      title: 'Added to cart',
      message: `${product.name} has been added to your cart`,
    });
  };

  const handleWishlistToggle = () => {
    if (!user) {
      (window as any).showToast({
        type: 'warning',
        title: 'Please sign in',
        message: 'You need to be logged in to manage wishlist',
      });
      return;
    }

    if (user.role !== 'normal_user') {
      (window as any).showToast({
        type: 'warning',
        title: 'Access denied',
        message: 'Only normal users can manage wishlist',
      });
      return;
    }

    if (isInWishlist) {
      removeFromWishlist(product.id, user.id);
      (window as any).showToast({
        type: 'info',
        title: 'Removed from wishlist',
        message: `${product.name} has been removed from your wishlist`,
      });
    } else {
      addToWishlist(product.id, user.id);
      (window as any).showToast({
        type: 'success',
        title: 'Added to wishlist',
        message: `${product.name} has been added to your wishlist`,
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-w-1 aspect-h-1 w-full">
          <img
            src={product.imageUrl || 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=500'}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <Link to={`/product/${product.id}`} className="block hover:text-blue-600 transition-colors">
              <h3 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
            </Link>
            {category && (
              <p className="text-sm text-gray-500 mt-1">{category.name}</p>
            )}
          </div>
          
          {user && user.role === 'normal_user' && (
            <button
              onClick={handleWishlistToggle}
              className={`p-1 rounded-full transition-colors ${
                isInWishlist 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{product.description}</p>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            {product.rating} ({product.reviews} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
            <p className="text-sm text-gray-500">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>

          {user && user.role === 'normal_user' && (
            <Button
              onClick={handleAddToCart}
              size="sm"
              disabled={product.stock === 0}
              className="flex items-center"
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;