import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return null;
  }

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-5"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-[#8C6F68] hover:text-white transition"
          aria-label="Close quick view"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">

          {/* Image */}
          <div className="h-[350px] md:h-[450px] bg-[#FAF7F5] flex items-center justify-center p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Information */}
          <div className="p-7 md:p-10 flex flex-col justify-center">

            <p className="text-xs uppercase tracking-[0.25em] text-[#A08078]">
              {product.brand}
            </p>

            <h2 className="mt-3 text-2xl md:text-3xl font-serif text-[#5D4843]">
              {product.name}
            </h2>

            <p className="mt-5 text-xl font-semibold text-[#8C6F68]">
              Rs. {product.price.toLocaleString()}
            </p>

            <p className="mt-4 text-sm text-gray-500 leading-6">
              Authentic skincare product carefully selected by SBJ.
            </p>

            {/* Quantity */}
            <div className="mt-7">

              <p className="text-sm font-medium text-[#5D4843] mb-3">
                Quantity
              </p>

              <div className="flex items-center border border-[#ddd2cf] rounded-full bg-white w-fit">

                <button
                  onClick={decreaseQuantity}
                  className="w-10 h-10 flex items-center justify-center hover:text-[#8C6F68]"
                >
                  <Minus size={16} />
                </button>

                <span className="w-8 text-center">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="w-10 h-10 flex items-center justify-center hover:text-[#8C6F68]"
                >
                  <Plus size={16} />
                </button>

              </div>

            </div>

            {/* Add To Cart */}
            <button
              onClick={handleAddToCart}
              className="mt-7 w-full bg-[#8C6F68] text-white py-3.5 rounded-full flex items-center justify-center gap-2 hover:bg-[#705650] transition"
            >
              <ShoppingBag size={19} />
              Add to Cart
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default QuickViewModal;