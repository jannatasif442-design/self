import { useState } from "react";
import {
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { Link } from "react-router";

import logo from "../assets/sbj-logo.png";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#8C6F68] text-white text-center text-xs sm:text-sm py-2 px-4">
        ✨ 100% Authentic Korean Skincare | 🚚 Fast Delivery Across Pakistan
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="h-20 flex items-center justify-between">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="flex-shrink-0"
              onClick={closeMobileMenu}
            >
              <img
                src={logo}
                alt="Skincare By Jannah"
                className="w-32 sm:w-36 md:w-40 h-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-gray-700">

              <Link
                to="/"
                className="hover:text-[#B7837B] transition-colors"
              >
                Home
              </Link>

              {/* Shop Dropdown */}
              <div className="relative group">

                <Link
                  to="/shop"
                  className="flex items-center gap-1 hover:text-[#B7837B] transition-colors"
                >
                  Shop
                  <ChevronDown size={14} />
                </Link>

                <div className="absolute left-0 top-full pt-4 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200">

                  <div className="w-52 bg-white rounded-xl shadow-xl border border-gray-100 p-4">

                    <Link
                      to="/shop"
                      className="block py-2 hover:text-[#B7837B]"
                    >
                      All Products
                    </Link>

                    <Link
                      to="/shop?category=Cleansers"
                      className="block py-2 hover:text-[#B7837B]"
                    >
                      Cleansers
                    </Link>

                    <Link
                      to="/shop?category=Serums"
                      className="block py-2 hover:text-[#B7837B]"
                    >
                      Serums
                    </Link>

                    <Link
                      to="/shop?category=Moisturizers"
                      className="block py-2 hover:text-[#B7837B]"
                    >
                      Moisturizers
                    </Link>

                    <Link
                      to="/shop?category=Sunscreens"
                      className="block py-2 hover:text-[#B7837B]"
                    >
                      Sunscreens
                    </Link>

                  </div>

                </div>
              </div>

              <Link
                to="/brands"
                className="hover:text-[#B7837B] transition-colors"
              >
                Brands
              </Link>

              <Link
                to="/new-arrivals"
                className="hover:text-[#B7837B] transition-colors"
              >
                New Arrivals
              </Link>

              <Link
                to="/best-sellers"
                className="hover:text-[#B7837B] transition-colors"
              >
                Best Sellers
              </Link>

              <Link
                to="/offers"
                className="hover:text-[#B7837B] transition-colors"
              >
                Offers
              </Link>

              <Link
                to="/contact"
                className="hover:text-[#B7837B] transition-colors"
              >
                Contact
              </Link>

            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-1 sm:gap-2">

              {/* Search */}
              <Link
                to="/shop?focus=search"
                className="p-2 hover:bg-gray-50 rounded-full transition"
                aria-label="Search"
              >
                <Search size={20} />
              </Link>

              {/* Account */}
              <button
                className="hidden sm:block p-2 hover:bg-gray-50 rounded-full transition"
                aria-label="Account"
              >
                <UserRound size={20} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="p-2 hover:bg-gray-50 rounded-full transition relative"
                aria-label="Wishlist"
              >
                <Heart
                  size={20}
                  fill={wishlistCount > 0 ? "currentColor" : "none"}
                />

                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#D15C73] text-white text-[9px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="p-2 hover:bg-gray-50 rounded-full transition relative"
                aria-label="Shopping Cart"
              >
                <ShoppingBag size={20} />

                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#8C6F68] text-white text-[9px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

            </div>

          </div>

        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">

            <nav className="px-5 py-4 flex flex-col">

              <Link
                to="/"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                Shop
              </Link>

              <Link
                to="/brands"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                Brands
              </Link>

              <Link
                to="/new-arrivals"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                New Arrivals
              </Link>

              <Link
                to="/best-sellers"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                Best Sellers
              </Link>

              <Link
                to="/offers"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                Offers
              </Link>

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="py-3 border-b border-gray-100"
              >
                Contact
              </Link>

              {/* Mobile Wishlist */}
              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className="py-3 flex items-center justify-between border-b border-gray-100"
              >
                <span className="flex items-center gap-2">
                  <Heart size={18} />
                  Wishlist
                </span>

                {wishlistCount > 0 && (
                  <span className="bg-[#D15C73] text-white text-xs px-2 py-1 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Mobile Cart */}
              <Link
                to="/cart"
                onClick={closeMobileMenu}
                className="py-3 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBag size={18} />
                  Cart
                </span>

                {cartCount > 0 && (
                  <span className="bg-[#8C6F68] text-white text-xs px-2 py-1 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

            </nav>

          </div>
        )}

      </header>
    </>
  );
}

export default Navbar;