import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, ShieldCheck, Zap } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <div className="text-center py-32 text-2xl font-bold">Product not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/products" className="inline-flex items-center gap-2 text-gray-400 hover:text-mainRed mb-8 transition-colors">
        <ArrowLeft size={20} /> Back to Products
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card overflow-hidden h-[500px] flex items-center justify-center p-4 border border-glassBorder/50"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-xl shadow-2xl" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <span className="text-mainRed font-bold tracking-widest uppercase text-sm mb-2">{product.category}</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
          <p className="text-3xl text-white font-light mb-6 border-b border-glassBorder pb-6">${product.price.toFixed(2)}</p>
          
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-mainRed hover:bg-mainRedHover text-darkBg font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(183,75,75,0.4)] hover:-translate-y-1"
            >
              <ShoppingCart />
              Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex items-center gap-3 text-gray-400">
              <div className="bg-white/5 p-2 rounded-lg border border-glassBorder">
                <ShieldCheck className="text-mainRed" size={20} />
              </div>
              <span className="text-sm font-medium">1 Year Gen Warranty</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <div className="bg-white/5 p-2 rounded-lg border border-glassBorder">
                <Zap className="text-mainRed" size={20} />
              </div>
              <span className="text-sm font-medium">Next-Day Delivery</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
