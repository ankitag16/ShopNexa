import React, { useState } from 'react';
import { X, CreditCard, MapPin, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { formatCurrency } from '../lib/utils';

export const CheckoutModal: React.FC = () => {
  const { isCheckoutOpen, closeCheckout, checkout, cart } = useStore();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const total = cart.reduce((acc, item) => acc + item.item.price, 0);

  if (!isCheckoutOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setIsLoading(true);
      // Simulate processing
      setTimeout(() => {
        checkout();
        setIsLoading(false);
        setStep(1);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm" 
          aria-hidden="true"
          onClick={closeCheckout}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                {step === 1 ? 'Shipping Details' : 'Payment & Confirmation'}
              </h3>
              <button onClick={closeCheckout} className="text-gray-400 hover:text-gray-500">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="First Name" placeholder="John" required />
                    <Input label="Last Name" placeholder="Doe" required />
                  </div>
                  <Input label="Address" placeholder="123 Tech Street" required />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="City" placeholder="Bangalore" required />
                    <Input label="ZIP Code" placeholder="560001" required />
                  </div>
                  <Input label="Phone" placeholder="+91 98765 43210" required />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-md mb-4">
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-medium">{formatCurrency(total)}</span>
                    </div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-500">Shipping</span>
                      <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-blue-600">{formatCurrency(total)}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-gray-700">Payment Method</label>
                    <div className="border rounded-md p-3 flex items-center gap-3 cursor-pointer border-blue-500 bg-blue-50">
                      <CreditCard className="text-blue-600 w-5 h-5" />
                      <span className="font-medium text-sm">Credit / Debit Card</span>
                    </div>
                    <div className="border rounded-md p-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50">
                      <Truck className="text-gray-500 w-5 h-5" />
                      <span className="font-medium text-sm text-gray-700">Cash on Delivery</span>
                    </div>
                  </div>
                  
                  <Input label="Card Number" placeholder="**** **** **** ****" className="mt-2" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Expiry" placeholder="MM/YY" />
                    <Input label="CVC" placeholder="123" />
                  </div>
                </div>
              )}

              <div className="mt-8 sm:flex sm:flex-row-reverse gap-3">
                <Button 
                  type="submit" 
                  className="w-full sm:w-auto"
                  disabled={isLoading}
                >
                  {isLoading ? 'Processing...' : step === 1 ? 'Next: Payment' : `Pay ${formatCurrency(total)}`}
                </Button>
                {step === 2 && (
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="mt-3 w-full sm:w-auto sm:mt-0"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
