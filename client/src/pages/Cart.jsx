import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCartItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const placeOrder = async () => {
    try {
      await API.post("/orders");

      alert("Order Placed Successfully");

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total +
      (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            My Cart 🛒
          </h1>

          {cartItems.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-600">
                Your Cart is Empty
              </h2>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="
                    bg-white
                    rounded-xl
                    shadow-md
                    p-4
                    flex
                    flex-col
                    sm:flex-row
                    gap-4
                    items-center
                    "
                  >
                    <img
                      src={item.product?.image}
                      alt={item.product?.name}
                      className="
                      w-28
                      h-28
                      object-contain
                      bg-gray-100
                      rounded-lg
                      "
                    />

                    <div className="flex-1 text-center sm:text-left">
                      <h2 className="text-xl font-bold">
                        {item.product?.name}
                      </h2>

                      <p className="text-blue-600 font-semibold mt-1">
                        ₹{item.product?.price}
                      </p>

                      <p className="text-gray-600 mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <div className="font-bold text-lg">
                      ₹
                      {(item.product?.price || 0) *
                        item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">
                    Total
                  </h2>

                  <p className="text-2xl font-bold text-green-600">
                    ₹{totalPrice}
                  </p>
                </div>

                <button
                  onClick={placeOrder}
                  className="
                  w-full
                  bg-green-600
                  text-white
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-green-700
                  transition
                  "
                >
                  Place Order
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Cart;