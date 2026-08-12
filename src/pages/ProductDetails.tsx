
import { Link, useParams } from "react-router-dom";
import { products } from "../data/mockdata";
import {
  addToCollection,
  addToWishlist,
  addToSelling,
} from "../utils/storage";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="page">
        <div className="empty-state">
          <h2>Product not found</h2>

          <p>
            The collectible you're looking for doesn't exist.
          </p>

          <Link
            to="/marketplace"
            className="back-button"
          >
            Back to Marketplace
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCollection = () => {
    const added = addToCollection(product);

    if (added) {
      alert("Item added to your collection!");
    } else {
      alert("This item is already in your collection.");
    }
  };

  const handleAddToWishlist = () => {
    const added = addToWishlist(product);

    if (added) {
      alert("Item added to your wishlist!");
    } else {
      alert("This item is already in your wishlist.");
    }
  };

  const handleAddToSelling = () => {
    const added = addToSelling(product);

    if (added) {
      alert("Item added to your selling list!");
    } else {
      alert("This item is already in your selling list.");
    }
  };

  return (
    <main className="page">

      <Link
        to="/marketplace"
        className="back-link"
      >
        ← Back to Marketplace
      </Link>

      <section className="details-card">

        <div className="details-image">
          <img
            src={product.image}
            alt={product.title}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/800x600?text=Image+Unavailable";
            }}
          />
        </div>

        <div className="details-content">

          <span className="category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <p className="details-description">
            A collectible item available from a fellow
            collector. Review the item details below before
            adding it to your collection.
          </p>

          <div className="details-price">
            ${product.price}
          </div>

          <div className="details-info">

            <div>
              <span>Condition</span>
              <strong>{product.condition}</strong>
            </div>

            <div>
              <span>Seller</span>
              <strong>{product.seller}</strong>
            </div>

            <div>
              <span>Location</span>
              <strong>{product.location}</strong>
            </div>

            <div>
              <span>Estimated Value</span>
              <strong>
                ${product.estimatedValue}
              </strong>
            </div>

          </div>

          <div className="details-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleAddToCollection}
            >
              + Add to Collection
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={handleAddToWishlist}
            >
              ♡ Add to Wishlist
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={handleAddToSelling}
            >
              🔵 Add to Selling
            </button>

          </div>

        </div>
      </section>
    </main>
  );
}

export default ProductDetails;