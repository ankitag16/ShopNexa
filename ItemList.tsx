import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { ShoppingCart, History, CheckCircle, LogOut, Search, Heart, Filter, ArrowUpDown } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { CartSidebar } from '../components/CartSidebar';
import { OrderHistorySidebar } from '../components/OrderHistorySidebar';
import { WishlistSidebar } from '../components/WishlistSidebar';
import { CheckoutModal } from '../components/CheckoutModal';
import { Footer } from '../components/Footer';
import { cn } from '../lib/utils';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

export const ItemList: React.FC = () => {
  const { items, addToCart, openCheckout, cart, logout, user, toggleWishlist, isInWishlist, wishlist } = useStore();
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  
  // Search, Filter, and Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Get unique categories
  const categories = useMemo(() => {
    const cats = items.map(i => i.category);
    return ['All', ...new Set(cats)];
  }, [items]);

  // Filter and Sort items
  const filteredItems = useMemo(() => {
    let result = items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Apply Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Keep original order
        break;
    }

    return result;
  }, [items, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">S</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900">ShopNexa</h1>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm text-gray-500 mr-2 hidden lg:inline">
                Hello, {user?.username}
              </span>
              
              <Button 
                variant="primary" 
                onClick={openCheckout}
                className="flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Checkout
              </Button>

              <Button 
                variant="outline" 
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 relative"
              >
                <ShoppingCart className="w-4 h-4" />
                Cart
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </Button>

              <Button 
                variant="outline" 
                onClick={() => setIsWishlistOpen(true)}
                className="flex items-center gap-2 relative"
              >
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Wishlist</span>
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                    {wishlist.length}
                  </span>
                )}
              </Button>

              <Button 
                variant="outline" 
                onClick={() => setIsHistoryOpen(true)}
                className="flex items-center gap-2"
              >
                <History className="w-4 h-4" />
                <span className="hidden sm:inline">Orders</span>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 self-start md:self-center">
                    Available Items
                </h2>
                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Filters and Sort Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                {/* Category Chips */}
                <div className="flex flex-wrap gap-2 items-center">
                    <Filter className="w-4 h-4 text-gray-500 mr-2" />
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                                selectedCategory === cat
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                    <ArrowUpDown className="w-4 h-4 text-gray-500" />
                    <select 
                        className="block w-full pl-3 pr-10 py-1.5 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                    >
                        <option value="default">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="name-asc">Name: A to Z</option>
                    </select>
                </div>
            </div>
        </div>
        
        {filteredItems.length === 0 ? (
            <div className="text-center py-20">
                <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                    <Search className="h-12 w-12" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No items found</h3>
                <p className="mt-1 text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                <Button 
                    variant="outline" 
                    className="mt-6"
                    onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                        setSortBy('default');
                    }}
                >
                    Clear Filters
                </Button>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
                <div 
                key={item.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer group relative"
                onClick={() => addToCart(item)}
                >
                {/* Wishlist Button (Absolute) */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(item);
                    }}
                    className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-sm transition-colors"
                >
                    <Heart 
                        className={cn(
                            "w-5 h-5 transition-colors",
                            isInWishlist(item.id) ? "text-red-500 fill-red-500" : "text-gray-400 hover:text-red-500"
                        )} 
                    />
                </button>

                <div className="aspect-video w-full overflow-hidden bg-gray-200 relative">
                    <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null; 
                        target.src = 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=800&auto=format&fit=crop';
                    }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-gray-900 px-4 py-2 rounded-full font-medium text-sm transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg flex items-center gap-2">
                            <ShoppingCart className="w-4 h-4" />
                            Add to Cart
                        </span>
                    </div>
                </div>
                
                <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                        <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                            {item.category}
                        </p>
                    </div>
                    <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-1" title={item.name}>
                        {item.name}
                    </h3>
                    <span className="text-gray-900 font-bold whitespace-nowrap">
                        {formatCurrency(item.price)}
                    </span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-2">
                    {item.description}
                    </p>
                </div>
                </div>
            ))}
            </div>
        )}
      </main>

      <Footer />

      {/* Modals and Sidebars */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <OrderHistorySidebar isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
      <WishlistSidebar isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <CheckoutModal />
    </div>
  );
};
