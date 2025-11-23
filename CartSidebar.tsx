import React, { useEffect } from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../lib/utils';
import { Button } from './ui/Button';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { cart, openCheckout } = useStore();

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

  const total = cart.reduce((acc, item) => acc + item.item.price, 0);

  const handleCheckout = () => {
    onClose();
    openCheckout();
  };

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
                <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2" id="slide-over-title">
                    <ShoppingBag className="h-5 w-5 text-blue-600" />
                    Shopping Cart 
                    <span className="text-sm font-normal text-gray-500">({cart.length} items)</span>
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
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                        <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center">
                            <ShoppingBag className="h-8 w-8 text-gray-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">Your cart is empty</h3>
                            <p className="mt-1 text-sm text-gray-500">Start adding items to see them here.</p>
                        </div>
                        <Button variant="outline" onClick={onClose} className="mt-4">
                            Continue Shopping
                        </Button>
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {cart.map((cartItem, index) => (
                            <li key={`${cartItem.item.id}-${index}`} className="flex bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                                    <img
                                        src={cartItem.item.image}
                                        alt={cartItem.item.name}
                                        className="h-full w-full object-cover object-center"
                                    />
                                </div>

                                <div className="ml-4 flex flex-1 flex-col">
                                    <div>
                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                            <h3 className="line-clamp-1" title={cartItem.item.name}>
                                                {cartItem.item.name}
                                            </h3>
                                            <p className="ml-4 text-blue-600">
                                                {formatCurrency(cartItem.item.price)}
                                            </p>
                                        </div>
                                        <p className="mt-1 text-sm text-gray-500 line-clamp-1">
                                            {cartItem.item.description}
                                        </p>
                                    </div>
                                    <div className="flex flex-1 items-end justify-between text-sm">
                                        <p className="text-gray-500">Qty 1</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
                <div className="border-t border-gray-200 px-4 py-6 sm:px-6 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                        <p>Subtotal</p>
                        <p className="text-xl">{formatCurrency(total)}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500 mb-6">
                        Shipping and taxes calculated at checkout.
                    </p>
                    <Button 
                        className="w-full flex items-center justify-center gap-2 py-4 text-lg" 
                        onClick={handleCheckout}
                        size="lg"
                    >
                        Checkout
                    </Button>
                    <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                        <p>
                            or{' '}
                            <button
                                type="button"
                                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                                onClick={onClose}
                            >
                                Continue Shopping
                                <span aria-hidden="true"> &rarr;</span>
                            </button>
                        </p>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
