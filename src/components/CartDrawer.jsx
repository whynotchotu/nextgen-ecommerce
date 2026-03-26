import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[500px] glass-card border-y-0 border-r-0 rounded-none z-[70] flex flex-col pt-0"
          >
            <div className="p-6 border-b border-glassBorder flex justify-between items-center bg-darkBg/90 shadow-lg">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag className="text-mainRed" />
                Your Cart
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
               >
                <X />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
                  <ShoppingBag size={64} opacity={0.2} />
                  <p className="text-xl">Your cart is entirely empty.</p>
                  <button onClick={() => setIsCartOpen(false)} className="text-mainRed hover:underline">Continue shopping</button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-glassBorder">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-mainRed transition-colors ml-2"><X size={18} /></button>
                      </div>
                      <p className="text-mainRed font-medium mt-1">${item.price.toFixed(2)}</p>
                      
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center bg-black/50 rounded-lg border border-glassBorder overflow-hidden">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-white/10 hover:text-mainRed transition-colors"><Minus size={14} /></button>
                          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-white/10 hover:text-mainRed transition-colors"><Plus size={14} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-glassBorder bg-darkBg/90 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg text-gray-400">Total Calculation</span>
                  <span className="text-3xl font-bold text-white">${totalPrice.toFixed(2)}</span>
                </div>
                <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                  <button className="w-full bg-mainRed hover:bg-mainRedHover text-darkBg font-bold py-4 rounded-xl text-lg transition-colors shadow-[0_0_20px_rgba(183,75,75,0.4)]">
                    Proceed to Checkout
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
