import React, { useEffect } from 'react';
import { X, History, Package, Calendar, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../lib/utils';
import { Button } from './ui/Button';

interface OrderHistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderHistorySidebar: React.FC<OrderHistorySidebarProps> = ({ isOpen, onClose }) => {
  const { orders } = useStore();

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

  // Sort orders by date (newest first)
  const sortedOrders = [...orders].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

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
                    <History className="h-5 w-5 text-blue-600" />
                    Order History 
                    <span className="text-sm font-normal text-gray-500">({orders.length} orders)</span>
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
                {sortedOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                        <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center">
                            <Package className="h-8 w-8 text-gray-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">No orders yet</h3>
                            <p className="mt-1 text-sm text-gray-500">When you place an order, it will appear here.</p>
                        </div>
                        <Button variant="outline" onClick={onClose} className="mt-4">
                            Start Shopping
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {sortedOrders.map((order) => (
                            <div key={order.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                {/* Order Header */}
                                <div className="bg-gray-50/50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Calendar className="w-4 h-4" />
                                        {new Date(order.date).toLocaleDateString('en-IN', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </div>
                                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                        Completed
                                    </span>
                                </div>

                                {/* Order Content */}
                                <div className="p-4">
                                    <div className="mb-3">
                                        <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-1">Order ID</p>
                                        <p className="text-xs font-mono text-gray-600 break-all bg-gray-100 p-1 rounded">{order.id}</p>
                                    </div>

                                    <div className="space-y-3">
                                        {order.items.map((cartItem, idx) => (
                                            <div key={`${order.id}-${idx}`} className="flex items-center gap-3">
                                                <img 
                                                    src={cartItem.item.image} 
                                                    alt={cartItem.item.name}
                                                    className="h-10 w-10 rounded-md object-cover border border-gray-200"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 truncate">
                                                        {cartItem.item.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {formatCurrency(cartItem.item.price)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                                        <span className="text-sm font-medium text-gray-900">Total Amount</span>
                                        <span className="text-lg font-bold text-blue-600">
                                            {formatCurrency(order.total)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
