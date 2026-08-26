import { useState, useEffect } from "react";

function AllProduct() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">All Products Catalog</h1>
      <p className="text-gray-500 mb-4 text-sm">Search and browse all available items</p>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search products by title or category..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full max-w-md border p-2.5 rounded mb-6 shadow-sm"
      />

      {loading ? (
        <p className="text-gray-500">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="border p-4 rounded shadow-sm bg-white">
              <img src={product.image} alt={product.title} className="h-36 mx-auto object-contain mb-2" />
              <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                {product.category}
              </span>
              <h2 className="font-semibold text-gray-800 mt-2 truncate">{product.title}</h2>
              <p className="text-green-600 font-bold mt-1">${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllProduct;