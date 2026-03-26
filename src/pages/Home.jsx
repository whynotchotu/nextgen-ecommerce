import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const featured = products.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-4 py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-darkBg"></div>
        
        <div className="container mx-auto z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Future of <span className="text-mainRed text-transparent bg-clip-text bg-gradient-to-r from-mainRed to-rose-400">Digital Tools</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Equip yourself with the absolute bleeding edge of technology. We engineer tools for creators, developers, and visionaries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="bg-mainRed hover:bg-mainRedHover text-darkBg text-lg font-bold px-8 py-4 rounded-full transition-all shadow-[0_0_20px_rgba(183,75,75,0.4)] hover:shadow-[0_0_30px_rgba(183,75,75,0.6)] flex items-center justify-center gap-2">
                Explore Collection <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-black/20 border-y border-glassBorder/50">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Zap size={32}/>, title: 'Lightning Fast', desc: 'Optimized delivery and sub-millisecond response rates.' },
            { icon: <Shield size={32}/>, title: 'Quantum Secure', desc: 'Encrypted from edge to edge for maximum data safety.' },
            { icon: <Rocket size={32}/>, title: 'Future Ready', desc: 'Hardware capable of adapting to next-decade workloads.' }
          ].map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-8 border-t-2 border-t-mainRed/50 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="text-mainRed mb-4 bg-mainRed/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-2">Featured <span className="text-mainRed">Gear</span></h2>
            <div className="h-1 w-20 bg-mainRed rounded-full shadow-[0_0_10px_rgba(183,75,75,0.8)]"></div>
          </div>
          <Link to="/products" className="text-gray-400 hover:text-mainRed flex items-center gap-2 transition-colors font-medium">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
