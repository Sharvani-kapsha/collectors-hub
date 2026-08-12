
import { useEffect, useMemo, useState } from "react";
import {
  getCollection,
  getWishlist,
  getSelling,
  removeFromCollection,
  removeFromWishlist,
  removeFromSelling,
  moveItem,
} from "../utils/storage";

function Collection() {
  const [activeTab, setActiveTab] = useState("Owned");
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const loadItems = () => {
    if (activeTab === "Owned") {
      setItems(getCollection());
    } else if (activeTab === "Wishlist") {
      setItems(getWishlist());
    } else if (activeTab === "Selling") {
      setItems(getSelling());
    }
  };

  useEffect(() => {
    loadItems();
  }, [activeTab]);

  const categories = [
    "All",
    ...Array.from(
      new Set(items.map((item) => item.category))
    ),
  ];

  const filteredItems = useMemo(() => {
    let result = items.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "price-low") {
      result = [...result].sort(
        (a, b) => a.estimatedValue - b.estimatedValue
      );
    }

    if (sort === "price-high") {
      result = [...result].sort(
        (a, b) => b.estimatedValue - a.estimatedValue
      );
    }

    if (sort === "newest") {
      result = [...result].sort(
        (a, b) =>
          new Date(b.dateAdded).getTime() -
          new Date(a.dateAdded).getTime()
      );
    }

    if (sort === "oldest") {
      result = [...result].sort(
        (a, b) =>
          new Date(a.dateAdded).getTime() -
          new Date(b.dateAdded).getTime()
      );
    }

    return result;
  }, [items, search, category, sort]);

  const handleRemove = (id: number) => {
    if (activeTab === "Owned") {
      removeFromCollection(id);
    } else if (activeTab === "Wishlist") {
      removeFromWishlist(id);
    } else if (activeTab === "Selling") {
      removeFromSelling(id);
    }

    loadItems();
  };

  const handleMove = (
    id: number,
    destination: "Owned" | "Wishlist" | "Selling"
  ) => {
    moveItem(
      id,
      activeTab as "Owned" | "Wishlist" | "Selling",
      destination
    );

    loadItems();
  };

  return (
    <main className="page">

      <div className="collection-header">
        <h1>My Collection</h1>

        <p>
          Manage your collectibles, wishlist, and items for sale.
        </p>
      </div>

      <div className="collection-tabs">

        <button
          className={activeTab === "Owned" ? "active" : ""}
          onClick={() => setActiveTab("Owned")}
        >
          🟢 Owned
        </button>

        <button
          className={activeTab === "Wishlist" ? "active" : ""}
          onClick={() => setActiveTab("Wishlist")}
        >
          💛 Wishlist
        </button>

        <button
          className={activeTab === "Selling" ? "active" : ""}
          onClick={() => setActiveTab("Selling")}
        >
          🔵 Selling
        </button>

      </div>

      <div className="collection-controls">

        <input
          type="text"
          placeholder="Search your collection..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <select
          value={category}
          onChange={(event) =>
            setCategory(event.target.value)
          }
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) =>
            setSort(event.target.value)
          }
        >
          <option value="newest">Newest</option>

          <option value="oldest">Oldest</option>

          <option value="price-low">
            Estimated Value: Low to High
          </option>

          <option value="price-high">
            Estimated Value: High to Low
          </option>
        </select>

      </div>

      {filteredItems.length === 0 ? (

        <div className="empty-state">

          <div className="empty-icon">📦</div>

          <h2>
            {search || category !== "All"
              ? "No items found"
              : `No items in ${activeTab}`}
          </h2>

          <p>
            {search || category !== "All"
              ? "Try changing your search or filter."
              : activeTab === "Owned"
              ? "Items you add to your collection will appear here."
              : activeTab === "Wishlist"
              ? "Items you wishlist will appear here."
              : "Items you plan to sell will appear here."}
          </p>

        </div>

      ) : (

        <div className="collection-grid">

          {filteredItems.map((item) => (

            <article
              className="collection-card"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.title}
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/600x400?text=Image+Unavailable";
                }}
              />

              <div className="collection-card-content">

                <span className="category">
                  {item.category}
                </span>

                <h2>{item.title}</h2>

                <div className="collection-info">

                  <div>
                    <span>Date Added</span>
                    <strong>
                      {item.dateAdded}
                    </strong>
                  </div>

                  <div>
                    <span>Estimated Value</span>
                    <strong>
                      ${item.estimatedValue}
                    </strong>
                  </div>

                </div>

                <div className="collection-actions">

                  <select
                    defaultValue=""
                    onChange={(event) => {
                      if (event.target.value) {
                        handleMove(
                          item.id,
                          event.target.value as
                            | "Owned"
                            | "Wishlist"
                            | "Selling"
                        );
                      }
                    }}
                  >

                    <option value="" disabled>
                      🔄 Move to...
                    </option>

                    {activeTab !== "Owned" && (
                      <option value="Owned">
                        🟢 Owned
                      </option>
                    )}

                    {activeTab !== "Wishlist" && (
                      <option value="Wishlist">
                        💛 Wishlist
                      </option>
                    )}

                    {activeTab !== "Selling" && (
                      <option value="Selling">
                        🔵 Selling
                      </option>
                    )}

                  </select>

                  <button
                    type="button"
                    className="remove-button"
                    onClick={() =>
                      handleRemove(item.id)
                    }
                  >
                    🗑 Remove
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </main>
  );
}

export default Collection;