import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Get product from MongoDB
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        const foundProduct = data.find(
          (item) => item.id === Number(id)
        );

        setProduct(foundProduct || null);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load product.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center">
        <p className="text-[#8C6F68] text-lg">
          Loading product...
        </p>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-[#5D4843]">
            Product Not Found
          </h1>

          <p className="mt-4 text-gray-500">
            {error || "Sorry, we couldn't find this product."}
          </p>

          <Link
            to="/shop"
            className="inline-block mt-6 bg-[#8C6F68] text-white px-6 py-3 rounded-full"
          >
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      current > 1 ? current - 1 : 1
    );
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[#8C6F68] hover:text-[#5D4843] transition mb-8"
        >
          <ArrowLeft size={19} />
          Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Image */}
          <div className="bg-white rounded-3xl border border-[#eee4e1] min-h-[500px] flex items-center justify-center p-10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-[450px] h-[500px] object-contain"
            />
          </div>

          {/* Information */}
          <div className="pt-3 lg:pt-10">

            <p className="uppercase tracking-[0.25em] text-sm text-[#A08078] font-medium">
              {product.brand}
            </p>

            <h1 className="mt-4 text-4xl sm:text-5xl font-serif text-[#5D4843] leading-tight">
              {product.name}
            </h1>

            <p className="mt-6 text-2xl font-semibold text-[#8C6F68]">
              Rs. {product.price.toLocaleString()}
            </p>

            <div className="mt-3">
              {product.inStock ? (
                <p className="text-green-600 font-medium">
                  ✓ In Stock
                </p>
              ) : (
                <p className="text-red-500 font-medium">
                  ✕ Out of Stock
                </p>
              )}
            </div>

            <div className="mt-5 border-t border-[#e7dcd9]" />

            <div className="mt-6">
              <h2 className="text-lg font-semibold text-[#5D4843]">
                About this product
              </h2>

              <p className="mt-3 text-gray-600 leading-7">
                {product.description}
              </p>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Category:{" "}
              <span className="text-[#8C6F68] font-medium">
                {product.category}
              </span>
            </p>

            {/* Quantity */}
            <div className="mt-7 flex items-center gap-4">

              <div className="flex items-center border border-[#dfd2ce] bg-white rounded-full overflow-hidden">

                <button
                  type="button"
                  onClick={decreaseQuantity}
                  className="w-12 h-12 flex items-center justify-center hover:bg-[#FBF6F4] transition"
                >
                  <Minus size={17} />
                </button>

                <span className="w-10 text-center font-medium text-[#5D4843]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  className="w-12 h-12 flex items-center justify-center hover:bg-[#FBF6F4] transition"
                >
                  <Plus size={17} />
                </button>

              </div>

              <button
                type="button"
                className="w-12 h-12 rounded-full bg-white border border-[#dfd2ce] flex items-center justify-center text-[#8C6F68] hover:bg-[#8C6F68] hover:text-white transition"
                aria-label="Add to wishlist"
              >
                <Heart size={19} />
              </button>

            </div>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="mt-4 w-full sm:w-[320px] h-12 rounded-full bg-[#8C6F68] text-white flex items-center justify-center gap-2 font-medium hover:bg-[#705650] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag size={19} />

              {product.inStock
                ? "Add to Cart"
                : "Out of Stock"}
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;