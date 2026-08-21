import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-14 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Your Favorites
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl font-serif text-[#5D4843]">
            My Wishlist
          </h1>

          <p className="mt-4 text-gray-500">
            Products you've saved for later.
          </p>

        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (

          <div className="mt-14 bg-white rounded-3xl p-12 sm:p-20 text-center">

            <div className="mx-auto w-16 h-16 rounded-full bg-[#FFF0F3] text-[#D15C73] flex items-center justify-center">
              <Heart size={28} />
            </div>

            <h2 className="mt-6 text-2xl font-serif text-[#5D4843]">
              Your wishlist is empty
            </h2>

            <p className="mt-3 text-gray-500">
              Save your favorite skincare products here.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-7 bg-[#8C6F68] text-white px-7 py-3 rounded-full hover:bg-[#705650] transition"
            >
              Explore Products
            </Link>

          </div>

        ) : (

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {wishlistItems.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#eee4e1] shadow-sm"
              >

                {/* Image */}
                <Link
                  to={`/product/${product.id}`}
                  className="block h-[280px] bg-[#FAF7F5] p-6"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </Link>

                {/* Info */}
                <div className="p-5">

                  <p className="text-xs uppercase tracking-wider text-[#A08078]">
                    {product.brand}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                    className="block mt-2 text-[15px] leading-6 font-medium text-[#3F3431] hover:text-[#8C6F68]"
                  >
                    {product.name}
                  </Link>

                  <p className="mt-3 text-lg font-semibold text-[#5D4843]">
                    Rs. {product.price.toLocaleString()}
                  </p>

                  {/* Buttons */}
                  <div className="mt-5 flex gap-2">

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-[#8C6F68] text-white py-3 rounded-full flex items-center justify-center gap-2 hover:bg-[#705650] transition"
                    >
                      <ShoppingBag size={17} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="w-11 h-11 rounded-full border border-[#eadfdd] text-[#8C6F68] flex items-center justify-center hover:bg-[#FFF0F3] hover:text-[#D15C73] transition"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Wishlist;