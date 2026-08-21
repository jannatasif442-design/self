import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-[#eee4e1] hover:shadow-xl transition-all duration-300">

      {/* Wishlist */}
      <button
        type="button"
        className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-[#8C6F68] hover:bg-[#8C6F68] hover:text-white transition"
        aria-label="Add to wishlist"
      >
        <Heart size={17} />
      </button>

      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        className="block"
      >
        <div className="relative h-[280px] bg-[#FAF7F5] flex items-center justify-center p-6 overflow-hidden">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />

          {/* Quick View */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-[#5D4843] px-5 py-2 rounded-full shadow-md flex items-center gap-2 text-sm transition-all duration-300">
            <Eye size={16} />
            Quick View
          </div>

        </div>
      </Link>

      {/* Product Information */}
      <div className="px-6 py-5">

        {/* Brand */}
        <p className="text-xs uppercase tracking-wider text-[#A08078] font-medium">
          {product.brand}
        </p>

        {/* Product Name */}
        <Link
          to={`/product/${product.id}`}
          className="block"
        >
          <h3 className="mt-2 min-h-[48px] text-[15px] leading-6 text-[#3F3431] font-medium hover:text-[#8C6F68] transition-colors cursor-pointer">
            {product.name}
          </h3>
        </Link>

        {/* Price + Cart */}
        <div className="mt-5 flex items-center justify-between">

          <p className="text-lg font-semibold text-[#5D4843]">
            Rs. {product.price.toLocaleString()}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-full bg-[#8C6F68] text-white flex items-center justify-center hover:bg-[#705650] hover:scale-105 transition"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;