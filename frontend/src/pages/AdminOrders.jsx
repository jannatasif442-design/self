import { useEffect, useState } from "react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load orders");
        }

        return response.json();
      })
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load orders.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center">
        <p className="text-[#8C6F68] text-lg">
          Loading orders...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center">
        <p className="text-red-500">
          {error}
        </p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FBF6F4] py-12 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="uppercase tracking-[0.25em] text-sm text-[#A08078]">
              SBJ Admin
            </p>

            <h1 className="mt-2 text-4xl sm:text-5xl font-serif text-[#5D4843]">
              Orders
            </h1>

            <p className="mt-2 text-gray-500">
              Manage customer orders.
            </p>
          </div>

          <div className="bg-white border border-[#eee4e1] rounded-2xl px-5 py-3">
            <p className="text-sm text-gray-500">
              Total Orders
            </p>

            <p className="text-2xl font-semibold text-[#5D4843]">
              {orders.length}
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="mt-10 bg-white rounded-3xl border border-[#eee4e1] p-16 text-center">
            <h2 className="text-2xl font-serif text-[#5D4843]">
              No orders yet
            </h2>

            <p className="mt-3 text-gray-500">
              Customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-3xl border border-[#eee4e1] p-6 sm:p-8"
              >

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A08078]">
                      Order ID
                    </p>

                    <p className="mt-1 text-sm font-mono text-gray-500 break-all">
                      {order._id}
                    </p>

                    <h2 className="mt-4 text-2xl font-serif text-[#5D4843]">
                      {order.customer?.name}
                    </h2>

                    <p className="mt-1 text-gray-500">
                      {order.customer?.phone}
                    </p>

                    <p className="text-gray-500">
                      {order.customer?.email}
                    </p>
                  </div>

                  <div className="lg:text-right">

                    <p className="text-sm text-gray-500">
                      Order Date
                    </p>

                    <p className="mt-1 text-[#5D4843]">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>

                    <p className="mt-4 text-2xl font-semibold text-[#8C6F68]">
                      Rs. {Number(order.total).toLocaleString()}
                    </p>

                    <span className="inline-block mt-2 bg-[#f4ebe8] text-[#8C6F68] px-3 py-1 rounded-full text-sm">
                      {order.status}
                    </span>

                  </div>

                </div>

                <div className="my-6 border-t border-[#eee4e1]" />

                {/* Customer Address */}
                <div>

                  <h3 className="font-semibold text-[#5D4843]">
                    Delivery Information
                  </h3>

                  <p className="mt-2 text-gray-600">
                    {order.customer?.address}
                  </p>

                  <p className="text-gray-600">
                    {order.customer?.city}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Payment: {order.paymentMethod}
                  </p>

                </div>

                {/* Products */}
                <div className="mt-7">

                  <h3 className="font-semibold text-[#5D4843]">
                    Products
                  </h3>

                  <div className="mt-4 space-y-3">

                    {order.items?.map((item, index) => (
                      <div
                        key={`${order._id}-${item.id}-${index}`}
                        className="flex items-center gap-4 bg-[#FAF7F5] rounded-xl p-3"
                      >

                        <div className="w-16 h-16 bg-white rounded-lg p-2 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="flex-1">

                          <p className="font-medium text-[#5D4843]">
                            {item.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {item.brand}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>

                        </div>

                        <p className="font-semibold text-[#5D4843]">
                          Rs.{" "}
                          {(
                            Number(item.price) *
                            Number(item.quantity)
                          ).toLocaleString()}
                        </p>

                      </div>
                    ))}

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </section>
  );
}

export default AdminOrders;