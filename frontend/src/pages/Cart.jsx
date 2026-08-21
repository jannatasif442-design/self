import { Link } from "react-router";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[70vh] bg-[#FBF6F4] flex items-center justify-center px-5">
        <div className="text-center">

          <div className="mx-auto w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-sm">
            <ShoppingBag size={32} className="text-[#8C6F68]" />
          </div>

          <h1 className="mt-6 text-4xl font-serif text-[#5D4843]">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-7 bg-[#8C6F68] text-white px-6 py-3 rounded-full hover:bg-[#705650] transition"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[70vh] bg-[#FBF6F4] py-16 px-5 sm:px-8 lg:px-12">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl sm:text-5xl font-serif text-[#5D4843]">
          Your Cart
        </h1>

        <p className="mt-3 text-gray-500">
          Review your selected skincare products.
        </p>

        <div className="mt-10 grid lg:grid-cols-[1fr_350px] gap-8">

          <div className="space-y-4">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#eee4e1] p-5 flex flex-col sm:flex-row gap-5"
              >

                <div className="w-full sm:w-32 h-32 bg-[#FAF7F5] rounded-xl flex items-center justify-center p-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1">

                  <p className="text-xs uppercase tracking-wider text-[#A08078]">
                    {item.brand}
                  </p>

                  <h2 className="mt-1 text-lg font-medium text-[#3F3431]">
                    {item.name}
                  </h2>

                  <p className="mt-2 text-[#5D4843] font-semibold">
                    Rs. {item.price.toLocaleString()}
                  </p>

                  <div className="mt-4 flex items-center gap-3">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-8 h-8 rounded-full border border-[#ddd] flex items-center justify-center hover:bg-[#f7eeee]"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="w-6 text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="w-8 h-8 rounded-full border border-[#ddd] flex items-center justify-center hover:bg-[#f7eeee]"
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="self-start text-gray-400 hover:text-red-500 transition"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={19} />
                </button>

              </div>
            ))}

          </div>

          <div className="bg-white rounded-2xl border border-[#eee4e1] p-6 h-fit">

            <h2 className="text-2xl font-serif text-[#5D4843]">
              Order Summary
            </h2>

            <div className="mt-6 flex justify-between text-gray-600">
              <span>Subtotal</span>

              <span>
                Rs. {cartTotal.toLocaleString()}
              </span>
            </div>

            <div className="my-5 border-t border-[#eee4e1]" />

            <div className="flex justify-between text-lg font-semibold text-[#5D4843]">
              <span>Total</span>

              <span>
                Rs. {cartTotal.toLocaleString()}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-7 w-full bg-[#8C6F68] text-white py-3.5 rounded-full hover:bg-[#705650] transition flex items-center justify-center"
            >
              Proceed to Checkout
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Cart;