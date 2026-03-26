import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-glassBorder mt-20 p-8 glass-card rounded-none border-x-0 border-b-0">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-mainRed mb-4">NexGen</h3>
          <p className="text-gray-400">The premier destination for futuristic tech gear, offering unparalleled performance and aesthetics.</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-mainRed transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-mainRed transition-colors">Shop All Products</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Newsletter</h4>
          <div className="flex">
            <input type="email" placeholder="Email Address" className="bg-white/5 border border-glassBorder rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-mainRed text-white" />
            <button className="bg-mainRed hover:bg-mainRedHover text-darkBg font-bold px-4 py-2 rounded-r-md transition-colors">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-12 pt-4 border-t border-glassBorder/50">
        &copy; {new Date().getFullYear()} NexGen E-Commerce. Built for Portfolio.
      </div>
    </footer>
  );
};

export default Footer;
