import { Link } from 'react-router-dom';
import { ShoppingCart, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <nav className="fixed w-full z-50 glass-card rounded-none border-x-0 border-t-0 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex flex-col">
          <span className="text-white">NexGen</span>
          <span className="text-mainRed text-sm tracking-[0.2em] font-light mt-[-4px]">E-COMMERCE</span>
        </Link>
        <div className="hidden md:flex gap-8 items-center font-medium">
          <Link to="/" className="hover:text-mainRed transition-colors">Home</Link>
          <Link to="/products" className="hover:text-mainRed transition-colors">Shop</Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <ShoppingCart className="text-mainRed" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-white text-mainRed text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
        <button 
          className="md:hidden p-2 text-mainRed relative"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingCart />
          {totalItems > 0 && (
            <span className="absolute top-0 right-0 bg-white text-mainRed text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
