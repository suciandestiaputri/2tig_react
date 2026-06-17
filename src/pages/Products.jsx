import { useEffect, useState } from "react";
import axios from "axios";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

export default function Products() {
  const breadcrumb = ["Dashboard", "Product List"];

  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Effect untuk menangani Server-Side Search dengan Debounce 500ms
  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      // Jika kolom input kosong, ambil semua produk. Jika ada isinya, cari ke server.
      const url = query.trim()
        ? `https://dummyjson.com/products/search?q=${query}`
        : "https://dummyjson.com/products";

      axios
        .get(url)
        .then((response) => {
          if (response.status !== 200) {
            setError(response.data.message);
            return;
          }
          setProducts(response.data.products);
          setError(null);
        })
        .catch((err) => {
          setError(err.message || "An unknown error occurred");
        })
        .finally(() => {
          setLoading(false);
        });
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  const errorInfo = error ? (
    <div className="bg-red-200 mb-5 p-5 text-sm font-light text-gray-600 rounded flex items-center">
      <BsFillExclamationDiamondFill className="text-red-600 me-2 text-lg" />
      {error}
    </div>
  ) : null;

  return (
    <div>
      <PageHeader title="Products" breadcrumb={breadcrumb} />

      {errorInfo}

      {/* Input Search Bar dengan style yang kamu tentukan */}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari produk..."
          className="mb-4 p-3 w-full bg-white rounded-2xl shadow-lg border border-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
        />
        {/* Indikator Loading Kecil di Pojok Kanan Input */}
        {loading && (
          <span className="absolute right-4 top-3.5 text-xs text-gray-400 animate-pulse">
            Mencari...
          </span>
        )}
      </div>

      {/* Tabel Produk */}
      <div className="overflow-x-auto rounded-2xl shadow-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr className="bg-emerald-600 text-white text-left text-sm font-semibold">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Brand</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-800">
            {products.length > 0 ? (
              products.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="px-6 py-4 font-medium text-gray-700">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/products/${item.id}`}
                      className="text-emerald-400 hover:text-emerald-500"
                    >
                      {item.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4">{item.category}</td>
                  <td className="px-6 py-4">${item.price}</td>
                  <td className="px-6 py-4">{item.brand || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  {loading ? "Sedang memuat..." : "Produk tidak ditemukan."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
