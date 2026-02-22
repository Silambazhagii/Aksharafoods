import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, transition: { duration: 0.3 } }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-2xl hover:shadow-green-100/50 transition-all flex flex-col group h-full cursor-pointer"
    >
      <div className="bg-gray-50 rounded-2xl mb-6 overflow-hidden aspect-square flex items-center justify-center relative shadow-inner">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
               e.target.style.display = 'none';
               e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className={`absolute inset-0 bg-gradient-to-br from-green-50 to-amber-50 text-7xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${product.image ? 'hidden' : ''}`}>
           {product.icon || '📦'}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">{product.description}</p>
        
        <div className="mt-auto">
          <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
            {product.price}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
