import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';
import React from 'react';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [ordered, setOrdered] = React.useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    setOrdered(true);
    setTimeout(() => clearCart(), 500);
  };

  if (ordered) {
    return (
      <div className="container mx-auto px-4 py-32 flex flex-col items-center justify-center text-center">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: "spring" }}
        >
          <CheckCircle size={80} className="text-mainRed mb-6" />
        </motion.div>
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-gray-400 text-lg mb-8">Your futuristic gear is being prepped for hyperspace transit.</p>
        <a href="/" className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-xl transition-colors font-semibold border border-glassBorder">
          Return to Dashboard
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-12 border-b border-glassBorder pb-4">Secure <span className="text-mainRed">Checkout</span></h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleCheckout} className="glass-card p-8 space-y-6">
            <h2 className="text-2xl font-bold mb-6 text-mainRed">Shipping Details</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">First Name</label>
                <input required type="text" className="w-full bg-black/50 border border-glassBorder rounded-lg px-4 py-3 text-white focus:outline-none focus:border-mainRed transition-colors" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Last Name</label>
                <input required type="text" className="w-full bg-black/50 border border-glassBorder rounded-lg px-4 py-3 text-white focus:outline-none focus:border-mainRed transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Email Address</label>
              <input required type="email" className="w-full bg-black/50 border border-glassBorder rounded-lg px-4 py-3 text-white focus:outline-none focus:border-mainRed transition-colors" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Shipping Address</label>
              <textarea required className="w-full bg-black/50 border border-glassBorder rounded-lg px-4 py-3 text-white focus:outline-none focus:border-mainRed transition-colors h-24"></textarea>
            </div>
            
            <h2 className="text-2xl font-bold mb-6 pt-6 border-t border-glassBorder text-mainRed">Payment Information</h2>
            <div className="bg-black/40 border border-glassBorder rounded-lg p-6 mb-6">
              <p className="text-gray-400 mb-4">(This is a portfolio mockup. No real payment will be processed.)</p>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Card Number</label>
                <input required type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-black/80 border border-glassBorder rounded-lg px-4 py-3 text-white focus:outline-none focus:border-mainRed transition-colors" />
              </div>
            </div>
            
            <button type="submit" className="w-full bg-mainRed hover:bg-mainRedHover text-darkBg font-bold py-4 rounded-xl text-lg transition-colors shadow-[0_0_20px_rgba(183,75,75,0.3)]">
              Confirm & Pay ${totalPrice.toFixed(2)}
            </button>
          </form>
        </div>
        
        <div>
          <div className="glass-card p-6 sticky top-24 border-t-2 border-t-mainRed">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                    <p className="text-mainRed font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-glassBorder pt-4 space-y-2">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-white font-bold text-xl pt-4 border-t border-glassBorder mt-2">
                <span>Total</span>
                <span className="text-mainRed">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
