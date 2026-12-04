
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import "../components/ProductFrames.css";
import "../components/CategorySidebar.css";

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

  const selectCategory = (slug) => {
    setSearchParams(slug ? { category: slug } : {});
  };

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <div className="container py-4 framed">
      <h1 className="mb-4">{activeCategory ? activeCategory.name : "Products"}</h1>

      <div className="row g-4">
        <aside className="col-lg-3 d-none d-lg-block">
          <div className="side-card">
            <h2 className="side-title">Categories</h2>
            <button
              type="button"
              className={`side-link ${category === "" ? "active" : ""}`}
              onClick={() => selectCategory("")}
            >
              All products
            </button>
            {categories.map((c) => (
              <button
                type="button"
                key={c.id}
                className={`side-link ${category === c.slug ? "active" : ""}`}
                onClick={() => selectCategory(c.slug)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </aside>

        <div className="col-12 col-lg-9">
          <form className="row g-2 mb-3 mb-lg-4" onSubmit={handleSearch}>
            <div className="col-8 col-md-9">
              <input
                className="form-control"
                placeholder="Search products"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <div className="col-4 col-md-3">
              <button className="btn btn-dark w-100" type="submit">
                Search
              </button>
            </div>
          </form>

          <div className="d-lg-none mb-4">
            <select
              className="form-select"
              value={category}
              onChange={(e) => selectCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {loading && <p>Loading...</p>}
          {error && <div className="alert alert-danger">{error}</div>}
          {!loading && !error && products.length === 0 && (
            <p className="text-muted">No products found.</p>
          )}

          <div className="row g-4">
            {products.map((product) => (
              <div className="col-12 col-sm-6 col-xl-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}