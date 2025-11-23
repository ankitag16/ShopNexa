import React, { useEffect } from 'react';
import { X, Heart, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../lib/utils';
import { Button } from './ui/Button';

interface WishlistSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WishlistSidebar: React.FC<WishlistSidebarProps> = ({ isOpen, onClose }) => {
  const { wishlist, addToCart, toggleWishlist } = useStore();

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm" 
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10 pointer-events-none">
        <div className="pointer-events-auto w-screen max-w-md transform transition-transform ease-in-out duration-500 sm:duration-700 bg-white shadow-xl flex flex-col h-full">
            
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-6 sm:px-6 border-b border-gray-200 bg-white">
                <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                    My Wishlist 
                    <span className="text-sm font-normal text-gray-500">({wishlist.length} items)</span>
                </h2>
                <button 
                    type="button" 
                    className="rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onClick={onClose}
                >
                    <span className="sr-only">Close panel</span>
                    <X className="h-6 w-6" />
                </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 bg-gray-50/50">
                {wishlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                        <div className="h-16 w-16 bg-red-50 rounded-full flex items-center justify-center">
                            <Heart className="h-8 w-8 text-red-300" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">Your wishlist is empty</h3>
                            <p className="mt-1 text-sm text-gray-500">Save items you love to view them here.</p>
                        </div>
                        <Button variant="outline" onClick={onClose} className="mt-4">
                            Explore Items
                        </Button>
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {wishlist.map((item) => (
                            <li key={item.id} className="flex flex-col bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                <div className="flex gap-4">
                                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover object-center"
                                        />
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between text-base font-medium text-gray-900">
                                                <h3 className="line-clamp-1" title={item.name}>
                                                    {item.name}
                                                </h3>
                                                <p className="ml-4 text-blue-600">
                                                    {formatCurrency(item.price)}
                                                </p>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-500 line-clamp-1">
                                                {item.category}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="mt-4 flex gap-2">
                                    <Button 
                                        variant="primary" 
                                        size="sm" 
                                        className="flex-1 flex items-center justify-center gap-2"
                                        onClick={() => {
                                            addToCart(item);
                                            toggleWishlist(item);
                                        }}
                                    >
                                        <ShoppingCart className="w-4 h-4" />
                                        Move to Cart
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
                                        onClick={() => toggleWishlist(item)}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
