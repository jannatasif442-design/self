import products from "../data/products";
import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";

function ProductSection() {
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <section className="bg-[#FBF6F4] py-24 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Shop Our Collection
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif text-[#5D4843]">
            Currently in the Cabinet
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-gray-500 leading-7">
            Discover carefully selected Korean and international skincare
            favourites, available at SBJ.
          </p>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default ProductSection;