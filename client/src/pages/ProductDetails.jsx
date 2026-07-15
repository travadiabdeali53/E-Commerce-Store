import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async () => {
    try {
      await API.post("/cart", {
        product: product._id,
        quantity: 1,
      });

      alert("Added To Cart");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  if (!product)
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center min-h-screen">
          <h2 className="text-2xl font-semibold">
            Loading...
          </h2>
        </div>
      </>
    );

  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          <div
            className="
            bg-white
            rounded-2xl
            shadow-lg
            overflow-hidden
            grid
            grid-cols-1
            md:grid-cols-2
            gap-8
            p-6
            md:p-10
            "
          >
            {/* Product Image */}
            <div className="flex items-center justify-center bg-gray-100 rounded-xl p-4">
              <img
                src={product.image}
                alt={product.name}
                className="
                w-full
                max-h-[450px],
                object-contain
                "
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                {product.name}
              </h1>

              <p className="text-blue-600 text-3xl font-bold mt-4">
                ₹{product.price}
              </p>

              <div className="mt-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  In Stock: {product.stock}
                </span>
              </div>

              <p className="mt-6 text-gray-600 leading-relaxed">
                {product.description}
              </p>

              <p className="mt-4 text-gray-500">
                Category:
                <span className="font-semibold ml-2">
                  {product.category}
                </span>
              </p>

              <button
                onClick={addToCart}
                className="
                mt-8
                w-full
                md:w-fit
                bg-green-600
                hover:bg-green-700
                text-white
                font-semibold
                px-8
                py-3
                rounded-lg
                transition
                duration-300
                "
              >
                Add To Cart 🛒
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default ProductDetails;