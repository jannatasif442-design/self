import { Link } from "react-router";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function BestSellers() {
  const bestSellers = products.slice(0, 8);

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-16 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Customer Favorites
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif text-[#5D4843]">
            Best Sellers
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-gray-500 leading-7">
            Shop the skincare products our customers love the most.
          </p>

        </div>

        {/* Products */}
        {bestSellers.length > 0 ? (

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {bestSellers.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        ) : (

          <div className="mt-14 bg-white rounded-2xl p-16 text-center">

            <h2 className="text-2xl font-serif text-[#5D4843]">
              Best sellers coming soon
            </h2>

            <p className="mt-3 text-gray-500">
              Check back soon for our customer favorites.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 bg-[#8C6F68] text-white px-6 py-3 rounded-full"
            >
              Shop All Products
            </Link>

          </div>

        )}

      </div>

    </section>
  );
}

export default BestSellers;