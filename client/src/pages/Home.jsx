import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            Latest Smartphones
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="
                bg-white
                rounded-2xl
                shadow-md
                overflow-hidden
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                "
              >
                <div className="bg-gray-100 flex items-center justify-center p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="
                    w-full
                    h-52
                    sm:h-56
                    object-contain
                    "
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-xl font-bold text-gray-800">
                    {product.name}
                  </h2>

                  <p className="text-blue-600 text-xl font-semibold mt-2">
                    ₹{product.price}
                  </p>

                  <Link
                    to={`/product/${product._id}`}
                    className="
                    mt-4
                    inline-block
                    w-full
                    text-center
                    bg-blue-600
                    text-white
                    py-3
                    rounded-lg
                    font-medium
                    hover:bg-blue-700
                    transition
                    "
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;