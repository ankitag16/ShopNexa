import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Item, CartItem, Order } from '../types';
import { faker } from '@faker-js/faker';
import { toast } from 'sonner';

interface StoreContextType {
  user: User | null;
  items: Item[];
  cart: CartItem[];
  orders: Order[];
  wishlist: Item[];
  isCheckoutOpen: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  addToCart: (item: Item) => void;
  toggleWishlist: (item: Item) => void;
  isInWishlist: (itemId: string) => boolean;
  checkout: (shippingDetails?: any) => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  getCartDetails: () => string;
  getOrderHistory: () => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<Item[]>([]);
  const [currentCartId, setCurrentCartId] = useState<string>(faker.string.uuid());
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Initialize curated tech items with specific, high-quality images and categories
  useEffect(() => {
    const products = [
      { 
        name: "iPhone 15 Pro", 
        price: 134900, 
        category: "Phones",
        desc: "The ultimate iPhone with titanium design and A17 Pro chip.",
        image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Samsung Galaxy S24 Ultra", 
        price: 129999, 
        category: "Phones",
        desc: "Galaxy AI is here. Epic processing power and camera.",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Apple Watch Series 9", 
        price: 41900, 
        category: "Wearables",
        desc: "Smarter, brighter, and mightier. Your essential health companion.",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Sony WH-1000XM5", 
        price: 26990, 
        category: "Audio",
        desc: "Industry-leading noise canceling wireless headphones.",
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "MacBook Air M3", 
        price: 114900, 
        category: "Laptops",
        desc: "Lean. Mean. M3 machine. Supercharged by Apple silicon.",
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "iPad Air 5th Gen", 
        price: 54900, 
        category: "Tablets",
        desc: "Light. Bright. Full of might. Supercharged by M1.",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Google Pixel 8 Pro", 
        price: 106999, 
        category: "Phones",
        desc: "The pro-level phone from Google with advanced AI.",
        image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Samsung Galaxy Watch 6", 
        price: 29999, 
        category: "Wearables",
        desc: "Start your everyday wellness journey with Galaxy Watch6.",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "AirPods Pro (2nd Gen)", 
        price: 24900, 
        category: "Audio",
        desc: "Rich audio. Next-level Active Noise Cancellation.",
        image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Dell XPS 13", 
        price: 145000, 
        category: "Laptops",
        desc: "Iconic design. Now with more power than ever.",
        image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "Nothing Phone (2)", 
        price: 36999, 
        category: "Phones",
        desc: "New Glyph Interface. 50 MP dual rear camera.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"
      },
      { 
        name: "JBL Flip 6 Speaker", 
        price: 9999, 
        category: "Audio",
        desc: "Bold sound for every adventure. Waterproof and dustproof.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop"
      },
    ];

    const mockItems: Item[] = products.map((p) => ({
      id: faker.string.uuid(),
      name: p.name,
      price: p.price,
      description: p.desc,
      image: p.image,
      category: p.category,
    }));
    setItems(mockItems);
  }, []);

  const login = (username: string, password: string) => {
    if (username.length > 0 && password.length > 0) {
        if (username === 'fail') {
            return false;
        }

      setUser({
        id: faker.string.uuid(),
        username,
        token: faker.string.alphanumeric(20),
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setOrders([]);
    setWishlist([]);
  };

  const addToCart = (item: Item) => {
    const newItem: CartItem = {
      cart_id: currentCartId,
      item_id: item.id,
      item: item,
    };
    setCart((prev) => [...prev, newItem]);
    toast.success(`Added ${item.name} to cart`);
  };

  const toggleWishlist = (item: Item) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        toast.info(`Removed ${item.name} from wishlist`);
        return prev.filter((i) => i.id !== item.id);
      } else {
        toast.success(`Added ${item.name} to wishlist`);
        return [...prev, item];
      }
    });
  };

  const isInWishlist = (itemId: string) => {
    return wishlist.some((item) => item.id === itemId);
  };

  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);

  const checkout = (shippingDetails?: any) => {
    if (cart.length === 0) {
      toast.error("Cart is empty!");
      return;
    }

    const newOrder: Order = {
      id: faker.string.uuid(),
      items: [...cart],
      total: cart.reduce((acc, curr) => acc + curr.item.price, 0),
      date: new Date().toISOString(),
    };

    setOrders((prev) => [...prev, newOrder]);
    setCart([]);
    setCurrentCartId(faker.string.uuid()); 
    setIsCheckoutOpen(false);
    toast.success("Order placed successfully!");
  };

  const getCartDetails = () => {
    if (cart.length === 0) return "Cart is empty";
    return cart.map(c => `CartID: ${c.cart_id}, ItemID: ${c.item_id}`).join('\n');
  };

  const getOrderHistory = () => {
    if (orders.length === 0) return "No orders placed yet";
    return orders.map(o => `OrderID: ${o.id}`).join('\n');
  };

  return (
    <StoreContext.Provider value={{ 
      user, 
      items, 
      cart, 
      orders, 
      wishlist,
      isCheckoutOpen,
      login, 
      logout, 
      addToCart, 
      toggleWishlist,
      isInWishlist,
      checkout,
      openCheckout,
      closeCheckout,
      getCartDetails,
      getOrderHistory
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
