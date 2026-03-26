import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="glass-card overflow-hidden group border border-glassBorder/50 hover:border-mainRed/50 transition-colors"
      whileHover={{ y: -10 }}
    >
      <Link to={`/product/${product.id}`} className="block relative h-64 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-mainRed text-white px-4 py-2 rounded-full font-semibold">View Details</span>
        </div>
      </Link>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-xl font-bold text-white hover:text-mainRed transition-colors">{product.name}</h3>
          </Link>
          <span className="text-xl font-semibold text-mainRed">${product.price.toFixed(2)}</span>
        </div>
        
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">{product.description}</p>
        
        <button 
          onClick={() => addToCart(product)}
          className="w-full bg-white/5 hover:bg-mainRed text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors border border-glassBorder hover:border-mainRed"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
