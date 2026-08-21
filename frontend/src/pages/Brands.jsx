import { Link } from "react-router";
import products from "../data/products";

function Brands() {
  const brands = [...new Set(products.map((product) => product.brand))];

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-16 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Explore Our Collection
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif text-[#5D4843]">
            Shop By Brand
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-gray-500 leading-7">
            Discover carefully selected Korean and international skincare
            brands available at SBJ.
          </p>

        </div>

        {/* Brands */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {brands.map((brand) => {

            const brandProducts = products.filter(
              (product) => product.brand === brand
            );

            return (
              <Link
                key={brand}
                to={`/shop?brand=${encodeURIComponent(brand)}`}
                className="group bg-white rounded-2xl border border-[#eee4e1] p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                {/* Brand Circle */}
                <div className="mx-auto w-20 h-20 rounded-full bg-[#FAF0ED] flex items-center justify-center">

                  <span className="text-2xl font-serif text-[#8C6F68]">
                    {brand.charAt(0)}
                  </span>

                </div>

                {/* Brand Name */}
                <h2 className="mt-6 text-xl font-serif text-[#5D4843] group-hover:text-[#8C6F68] transition">
                  {brand}
                </h2>

                {/* Product Count */}
                <p className="mt-2 text-sm text-gray-500">
                  {brandProducts.length}{" "}
                  {brandProducts.length === 1
                    ? "Product"
                    : "Products"}
                </p>

                <p className="mt-5 text-sm text-[#8C6F68]">
                  View Products →
                </p>

              </Link>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Brands;