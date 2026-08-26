import { useEffect, useState } from "react";

function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-5 shadow"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />

            <h2 className="text-lg font-bold mt-4">
              {product.title}
            </h2>

            <p className="text-green-600 font-bold">
              ${product.price}
            </p>

            <p className="text-sm mt-2">
              {product.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductDashboard;