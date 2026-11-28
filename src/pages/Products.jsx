
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import "../components/ProductFrames.css";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/products/categories/")
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get("/products/", {
        params: { category: category || undefined, search: search || undefined },
      })
      .then((res) => setProducts(res.data))
      .catch(() => setError("Could not load products. Please try again."))
      .finally(() => setLoading(false));
  }, [category, search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSearchParams(value ? { category: value } : {});
  };

  return (
    <div className="container py-4 framed">
      <h1 className="mb-4">Products</h1>

      <form className="row g-2 mb-4" onSubmit={handleSearch}>
        <div className="col-12 col-md-5">
          <input
            className="form-control"
            placeholder="Search products"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="col-8 col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={handleCategoryChange}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-4 col-md-3">
          <button className="btn btn-dark w-100" type="submit">
            Search
          </button>
        </div>
      </form>

      {loading && <p>Loading...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && products.length === 0 && (
        <p className="text-muted">No products found.</p>
      )}

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}