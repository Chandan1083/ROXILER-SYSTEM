import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Category, CartItem, Order, Wishlist } from '../types';

interface AppContextType {
  products: Product[];
  categories: Category[];
  cartItems: CartItem[];
  orders: Order[];
  wishlist: Wishlist[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addToCart: (productId: string, userId: string, quantity: number) => void;
  updateCartItem: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: (userId: string) => void;
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addToWishlist: (productId: string, userId: string) => void;
  removeFromWishlist: (productId: string, userId: string) => void;
  searchProducts: (query: string, filters?: any) => Product[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<Wishlist[]>([]);

  useEffect(() => {
    // Load data from localStorage
    setProducts(JSON.parse(localStorage.getItem('products') || '[]'));
    setCategories(JSON.parse(localStorage.getItem('categories') || '[]'));
    setCartItems(JSON.parse(localStorage.getItem('cartItems') || '[]'));
    setOrders(JSON.parse(localStorage.getItem('orders') || '[]'));
    setWishlist(JSON.parse(localStorage.getItem('wishlist') || '[]'));

    // Initialize with sample data if empty
    initializeSampleData();
  }, []);

  const initializeSampleData = () => {
    const existingCategories = JSON.parse(localStorage.getItem('categories') || '[]');
    const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');

    if (existingCategories.length === 0) {
      const sampleCategories: Category[] = [
        {
          id: '1',
          name: 'Electronics',
          description: 'Electronic devices and gadgets',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Clothing',
          description: 'Fashion and apparel',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          name: 'Home & Garden',
          description: 'Home improvement and gardening supplies',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      localStorage.setItem('categories', JSON.stringify(sampleCategories));
      setCategories(sampleCategories);
    }

    if (existingProducts.length === 0) {
      const sampleProducts: Product[] = [
        {
          id: '1',
          name: 'Wireless Bluetooth Headphones',
          description: 'High-quality wireless headphones with noise cancellation',
          price: 99.99,
          categoryId: '1',
          imageUrl: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500',
          stock: 50,
          storeOwnerId: 'store1',
          rating: 4.5,
          reviews: 128,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Classic Cotton T-Shirt',
          description: 'Comfortable 100% cotton t-shirt in various colors',
          price: 24.99,
          categoryId: '2',
          imageUrl: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500',
          stock: 100,
          storeOwnerId: 'store1',
          rating: 4.2,
          reviews: 67,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          name: 'Smart LED Light Bulb',
          description: 'WiFi-enabled smart bulb with color changing capabilities',
          price: 19.99,
          categoryId: '3',
          imageUrl: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=500',
          stock: 75,
          storeOwnerId: 'store2',
          rating: 4.7,
          reviews: 94,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      localStorage.setItem('products', JSON.stringify(sampleProducts));
      setProducts(sampleProducts);
    }
  };

  const saveToStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    saveToStorage('products', updatedProducts);
  };

  const updateProduct = (id: string, productData: Partial<Product>) => {
    const updatedProducts = products.map(product =>
      product.id === id ? { ...product, ...productData, updatedAt: new Date() } : product
    );
    setProducts(updatedProducts);
    saveToStorage('products', updatedProducts);
  };

  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
    saveToStorage('products', updatedProducts);
  };

  const addCategory = (categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    saveToStorage('categories', updatedCategories);
  };

  const updateCategory = (id: string, categoryData: Partial<Category>) => {
    const updatedCategories = categories.map(category =>
      category.id === id ? { ...category, ...categoryData, updatedAt: new Date() } : category
    );
    setCategories(updatedCategories);
    saveToStorage('categories', updatedCategories);
  };

  const deleteCategory = (id: string) => {
    const updatedCategories = categories.filter(category => category.id !== id);
    setCategories(updatedCategories);
    saveToStorage('categories', updatedCategories);
  };

  const addToCart = (productId: string, userId: string, quantity: number) => {
    const existingItem = cartItems.find(item => item.productId === productId && item.userId === userId);
    
    if (existingItem) {
      updateCartItem(existingItem.id, existingItem.quantity + quantity);
    } else {
      const newItem: CartItem = {
        id: Math.random().toString(36).substr(2, 9),
        productId,
        userId,
        quantity,
      };
      const updatedCart = [...cartItems, newItem];
      setCartItems(updatedCart);
      saveToStorage('cartItems', updatedCart);
    }
  };

  const updateCartItem = (id: string, quantity: number) => {
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    );
    setCartItems(updatedCart);
    saveToStorage('cartItems', updatedCart);
  };

  const removeFromCart = (id: string) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    saveToStorage('cartItems', updatedCart);
  };

  const clearCart = (userId: string) => {
    const updatedCart = cartItems.filter(item => item.userId !== userId);
    setCartItems(updatedCart);
    saveToStorage('cartItems', updatedCart);
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    saveToStorage('orders', updatedOrders);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status, updatedAt: new Date() } : order
    );
    setOrders(updatedOrders);
    saveToStorage('orders', updatedOrders);
  };

  const addToWishlist = (productId: string, userId: string) => {
    const existingItem = wishlist.find(item => item.productId === productId && item.userId === userId);
    
    if (!existingItem) {
      const newItem: Wishlist = {
        id: Math.random().toString(36).substr(2, 9),
        productId,
        userId,
        createdAt: new Date(),
      };
      const updatedWishlist = [...wishlist, newItem];
      setWishlist(updatedWishlist);
      saveToStorage('wishlist', updatedWishlist);
    }
  };

  const removeFromWishlist = (productId: string, userId: string) => {
    const updatedWishlist = wishlist.filter(
      item => !(item.productId === productId && item.userId === userId)
    );
    setWishlist(updatedWishlist);
    saveToStorage('wishlist', updatedWishlist);
  };

  const searchProducts = (query: string, filters?: any): Product[] => {
    let filtered = products;

    if (query) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (filters?.categoryId) {
      filtered = filtered.filter(product => product.categoryId === filters.categoryId);
    }

    if (filters?.minPrice !== undefined) {
      filtered = filtered.filter(product => product.price >= filters.minPrice);
    }

    if (filters?.maxPrice !== undefined) {
      filtered = filtered.filter(product => product.price <= filters.maxPrice);
    }

    if (filters?.sortBy) {
      switch (filters.sortBy) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          break;
      }
    }

    return filtered;
  };

  return (
    <AppContext.Provider value={{
      products,
      categories,
      cartItems,
      orders,
      wishlist,
      addProduct,
      updateProduct,
      deleteProduct,
      addCategory,
      updateCategory,
      deleteCategory,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
      createOrder,
      updateOrderStatus,
      addToWishlist,
      removeFromWishlist,
      searchProducts,
    }}>
      {children}
    </AppContext.Provider>
  );
};