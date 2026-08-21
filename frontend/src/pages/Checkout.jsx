import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (!cartItems.length) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: form,
          items: cartItems,
          total: cartTotal,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order failed");
      }

      console.log("Order created:", data);

      clearCart();
      setSuccess(true);

    } catch (err) {
      console.error(err);
      setError("Unable to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center px-5">

        <div className="bg-white rounded-3xl p-10 text-center max-w-lg w-full">

          <CheckCircle
            size={65}
            className="mx-auto text-green-500"
          />

          <h1 className="mt-6 text-4xl font-serif text-[#5D4843]">
            Order Placed!
          </h1>

          <p className="mt-4 text-gray-500">
            Thank you for shopping with Skincare By Jannah.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 bg-[#8C6F68] text-white px-7 py-3 rounded-full"
          >
            Continue Shopping
          </Link>

        </div>

      </section>
    );
  }

  if (!cartItems.length) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center">

        <div className="text-center">

          <h1 className="text-4xl font-serif text-[#5D4843]">
            Your Cart is Empty
          </h1>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-6 bg-[#8C6F68] text-white px-6 py-3 rounded-full"
          >
            <ArrowLeft size={17} />
            Back to Shop
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-14 px-5 sm:px-8 lg:px-12">

      <div className="max-w-6xl mx-auto">

        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-[#8C6F68] mb-8"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <h1 className="text-4xl sm:text-5xl font-serif text-[#5D4843]">
          Checkout
        </h1>

        <div className="mt-10 grid lg:grid-cols-[1fr_380px] gap-8">

          <form
            onSubmit={placeOrder}
            className="bg-white rounded-3xl border border-[#eee4e1] p-6 sm:p-8"
          >

            <h2 className="text-2xl font-serif text-[#5D4843]">
              Delivery Information
            </h2>

            <div className="mt-7 space-y-5">

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Full Name"
                className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="Phone Number"
                className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email Address"
                className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
              />

              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                placeholder="City"
                className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
              />

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Complete Delivery Address"
                className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
              />

            </div>

            {error && (
              <p className="mt-5 text-red-500">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full bg-[#8C6F68] text-white py-4 rounded-full disabled:opacity-50"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>

          </form>

          <div className="bg-white rounded-3xl border border-[#eee4e1] p-6 h-fit">

            <h2 className="text-2xl font-serif text-[#5D4843]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-5">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4"
                >

                  <div className="w-16 h-16 bg-[#FAF7F5] rounded-xl p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm text-[#5D4843]">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="text-sm font-medium">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>

                </div>
              ))}

            </div>

            <div className="my-6 border-t border-[#eee4e1]" />

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>
                Rs. {cartTotal.toLocaleString()}
              </span>
            </div>

            <div className="mt-4 flex justify-between text-lg font-semibold text-[#5D4843]">
              <span>Total</span>
              <span>
                Rs. {cartTotal.toLocaleString()}
              </span>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Payment: Cash on Delivery
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Checkout;