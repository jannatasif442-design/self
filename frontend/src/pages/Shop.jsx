import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";

function Shop() {
  const [searchParams] = useSearchParams();

  const categoryFromUrl = searchParams.get("category");

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categoryFromUrl || "All");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const searchInputRef = useRef(null);

  // Get products from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load products.");
        setLoading(false);
      });
  }, []);

  // Focus search box from navbar
  useEffect(() => {
    if (searchParams.get("focus") === "search") {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [searchParams]);

  // Update category from URL
  useEffect(() => {
    setCategory(categoryFromUrl || "All");
  }, [categoryFromUrl]);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const brands = [
    "All",
    ...new Set(products.map((product) => product.brand)),
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const searchText = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchText) ||
          product.brand.toLowerCase().includes(searchText)
      );
    }

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (brand !== "All") {
      result = result.filter(
        (product) => product.brand === brand
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, search, category, brand, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setSort("default");
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center">
        <p className="text-[#8C6F68] text-lg">
          Loading products...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-[#5D4843]">
            Something went wrong
          </h2>

          <p className="mt-2 text-gray-500">
            {error}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-14 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Shop SBJ
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif text-[#5D4843]">
            {category === "All" ? "All Products" : category}
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-gray-500">
            Explore authentic Korean and international skincare
            selected especially for you.
          </p>

        </div>

        {/* Search */}
        <div className="mt-10 max-w-2xl mx-auto relative">

          <Search
            size={19}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            ref={searchInputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or brands..."
            className="w-full bg-white border border-[#e7dcd9] rounded-full py-4 pl-12 pr-5 outline-none focus:border-[#8C6F68]"
          />

        </div>

        {/* Filters */}
        <div className="mt-8 bg-white rounded-2xl border border-[#eee4e1] p-5">

          <div className="flex items-center gap-2 text-[#5D4843] font-medium mb-5">
            <SlidersHorizontal size={18} />
            Filters
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 bg-white outline-none"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  Category: {item}
                </option>
              ))}
            </select>

            {/* Brand */}
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 bg-white outline-none"
            >
              {brands.map((item) => (
                <option key={item} value={item}>
                  Brand: {item}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 bg-white outline-none"
            >
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>

          </div>

          {/* Clear */}
          {(search ||
            category !== "All" ||
            brand !== "All" ||
            sort !== "default") && (
            <button
              onClick={clearFilters}
              className="mt-4 flex items-center gap-2 text-sm text-[#8C6F68] hover:underline"
            >
              <X size={15} />
              Clear Filters
            </button>
          )}

        </div>

        {/* Results */}
        <div className="mt-10">

          <div className="flex items-center justify-between mb-6">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-[#5D4843]">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

          </div>

          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="bg-white rounded-2xl p-16 text-center">

              <h2 className="text-2xl font-serif text-[#5D4843]">
                No products found
              </h2>

              <p className="mt-3 text-gray-500">
                Try a different search or remove your filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-6 bg-[#8C6F68] text-white px-6 py-3 rounded-full"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default Shop;