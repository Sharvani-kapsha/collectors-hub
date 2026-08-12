import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/mockdata";

function Marketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("newest");

  const categories = [
    "All",
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  const conditions = [
    "All",
    ...Array.from(new Set(products.map((product) => product.condition))),
  ];

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesCondition =
        condition === "All" || product.condition === condition;

      return matchesSearch && matchesCategory && matchesCondition;
    });

    if (sort === "price-low") {
      return [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      return [...result].sort((a, b) => b.price - a.price);
    }

    return [...result].sort(
      (a, b) =>
        new Date(b.dateAdded).getTime() -
        new Date(a.dateAdded).getTime()
    );
  }, [search, category, condition, sort]);

  return (
    <main className="page">
      <section className="page-header">
        <p className="eyebrow">DISCOVER & COLLECT</p>

        <h1>Marketplace</h1>

        <p>
          Find unique collectibles from fellow collectors around the world.
        </p>
      </section>

      <section className="filters">
        <input
          type="text"
          placeholder="Search collectibles..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Categories" : item}
            </option>
          ))}
        </select>

        <select
          value={condition}
          onChange={(event) => setCondition(event.target.value)}
        >
          {conditions.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Conditions" : item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </section>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h2>No collectibles found</h2>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <section className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.title}
                  onError={(event) => {
                    console.warn(
                      `Failed to load image for: "${product.title}" using source: ${product.image}`
                    );
                    event.currentTarget.src =
                      "https://placehold.co/600x450?text=Image+Unavailable";
                  }}
                />

                <span className="condition-badge">
                  {product.condition}
                </span>
              </div>

              <div className="product-content">
                <span className="category">
                  {product.category}
                </span>

                <h2>{product.title}</h2>

                <div className="product-info">
                  <span>Seller: {product.seller}</span>
                  <span>📍 {product.location}</span>
                </div>

                <div className="product-bottom">
                  <strong>${product.price}</strong>

                  <Link
                    to={`/marketplace/${product.id}`}
                    className="details-button"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Marketplace;