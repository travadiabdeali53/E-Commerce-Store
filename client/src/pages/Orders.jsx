import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            My Orders 📦
          </h1>

          {orders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-600">
                No Orders Found
              </h2>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, index) => (
                <div
                  key={order._id}
                  className="
                  bg-white
                  rounded-xl
                  shadow-md
                  p-5
                  hover:shadow-lg
                  transition
                  "
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

                    <div>
                      <h2 className="text-lg md:text-xl font-bold">
                        Order #{index + 1}
                      </h2>

                      <p className="text-gray-500 text-sm mt-1">
                        Order ID: {order._id}
                      </p>
                    </div>

                    <span
                      className="
                      bg-green-100
                      text-green-700
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      font-semibold
                      w-fit
                      "
                    >
                      {order.status}
                    </span>
                  </div>

                  <hr className="my-4" />

                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-700">
                      Total Amount
                    </h3>

                    <p className="text-xl font-bold text-green-600">
                      ₹{order.totalPrice}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Orders;