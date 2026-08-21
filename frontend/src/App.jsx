import { BrowserRouter, Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import ProductSection from "./components/ProductSection";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import Shop from "./pages/Shop";
import Wishlist from "./pages/Wishlist";
import Brands from "./pages/Brands";
import NewArrivals from "./pages/NewArrivals";
import BestSellers from "./pages/BestSellers";
import Offers from "./pages/Offers";
import Contact from "./pages/Contact";

import AdminOrders from "./pages/AdminOrders";
import AdminLogin from "./pages/AdminLogin";
import AdminProtected from "./components/AdminProtected";

function Home() {
  return (
    <>
      <HeroSlider />
      <ProductSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FBF6F4]">

        <Navbar />

        <main>
          <Routes>

            {/* Home */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* Shop */}
            <Route
              path="/shop"
              element={<Shop />}
            />

            {/* Cart */}
            <Route
              path="/cart"
              element={<Cart />}
            />

            {/* Checkout */}
            <Route
              path="/checkout"
              element={<Checkout />}
            />

            {/* Wishlist */}
            <Route
              path="/wishlist"
              element={<Wishlist />}
            />

            {/* Brands */}
            <Route
              path="/brands"
              element={<Brands />}
            />

            {/* New Arrivals */}
            <Route
              path="/new-arrivals"
              element={<NewArrivals />}
            />

            {/* Best Sellers */}
            <Route
              path="/best-sellers"
              element={<BestSellers />}
            />

            {/* Offers */}
            <Route
              path="/offers"
              element={<Offers />}
            />

            {/* Contact */}
            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* Product Details */}
            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />

            {/* Admin Login */}
            <Route
              path="/admin/login"
              element={<AdminLogin />}
            />

            {/* Protected Admin Orders */}
            <Route
              path="/admin/orders"
              element={
                <AdminProtected>
                  <AdminOrders />
                </AdminProtected>
              }
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;