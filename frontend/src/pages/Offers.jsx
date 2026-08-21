import { Link } from "react-router";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Offers() {
  const offerProducts = products.filter(
    (product) => product.price > 0
  );

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-16 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Special Deals
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif text-[#5D4843]">
            Offers
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-gray-500 leading-7">
            Discover special skincare deals and limited-time
            offers available at SBJ.
          </p>

        </div>

        {/* Offer Banner */}
        <div className="mt-12 bg-[#8C6F68] rounded-3xl p-8 sm:p-12 text-center text-white">

          <p className="uppercase tracking-[0.25em] text-sm opacity-90">
            SBJ Special
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl font-serif">
            Glow More, Spend Less
          </h2>

          <p className="mt-4 max-w-xl mx-auto text-white/80">
            Explore our collection and discover your next
            skincare favorite.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 bg-white text-[#8C6F68] px-7 py-3 rounded-full font-medium hover:bg-[#FBF6F4] transition"
          >
            Shop Now
          </Link>

        </div>

        {/* Products */}
        <div className="mt-14">

          <div className="text-center mb-8">

            <h2 className="text-3xl font-serif text-[#5D4843]">
              Featured Offers
            </h2>

            <p className="mt-2 text-gray-500">
              Check out our featured skincare picks.
            </p>

          </div>

          {offerProducts.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {offerProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))}

            </div>

          ) : (

            <div className="bg-white rounded-2xl p-16 text-center">

              <h2 className="text-2xl font-serif text-[#5D4843]">
                Offers coming soon
              </h2>

              <p className="mt-3 text-gray-500">
                Check back soon for exciting deals.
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

      </div>

    </section>
  );
}

export default Offers;