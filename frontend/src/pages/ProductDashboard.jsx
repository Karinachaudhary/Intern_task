import { useEffect, useState } from "react";

function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(""); // Live search state

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  // Filter products INSTANTLY as you type
  const filteredProducts = products.filter((product) => {
    const term = searchQuery.toLowerCase();
    return (
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  });

  if (loading) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-600">Loading products...</h2>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Product Dashboard</h1>

      {/* 🔍 Real-Time Search Bar */}
      <div className="mb-8 max-w-md">
        <input
          type="text"
          placeholder="Search products by title or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} // Updates on every keystroke!
          className="w-full border border-gray-300 rounded-lg p-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {searchQuery && (
          <p className="text-xs text-gray-500 mt-1">
            Showing {filteredProducts.length} result(s)
          </p>
        )}
      </div>

      {/* 🛒 Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 py-8">No products found matching "{searchQuery}".</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border border-gray-200 rounded-xl p-5 shadow hover:shadow-md transition bg-white flex flex-col justify-between"
            >
              <div>
                {/* Product Image */}
                <div className="h-44 flex items-center justify-center p-2 mb-4 bg-gray-50 rounded-lg">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Category Badge */}
                <span className="text-xs uppercase font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {product.category}
                </span>

                {/* Product Title */}
                <h2 className="text-base font-bold mt-2 text-gray-800 line-clamp-2">
                  {product.title}
                </h2>
              </div>

              {/* Price */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <p className="text-green-600 font-bold text-lg">
                  ${product.price}
                </p>
                {product.rating && (
                  <span className="text-xs text-amber-600 font-semibold bg-amber-50 px-2 py-1 rounded">
                    ★ {product.rating.rate}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductDashboard;