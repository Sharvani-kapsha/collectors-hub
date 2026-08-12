import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { communityPosts } from "../data/mockdata";

function Community() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);

  const categories = [
    "All",
    ...Array.from(
      new Set(communityPosts.map((post) => post.category))
    ),
  ];

  const filteredPosts = useMemo(() => {
    return communityPosts.filter((post) => {
      const matchesSearch =
        post.productTitle
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        post.caption
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        post.user
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || post.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const toggleLike = (id: number) => {
    setLikedPosts((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  const toggleSave = (id: number) => {
    setSavedPosts((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  return (
    <main className="page">

      {/* Community Header */}
      <div className="community-header">
        <h1>Community</h1>

        <p>
          Discover collectibles shared by fellow collectors.
        </p>
      </div>

      {/* Search and Category Filter */}
      <div className="community-controls">

        <input
          type="text"
          placeholder="Search community posts..."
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
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 ? (

        <div className="empty-state">

          <h2>No posts found</h2>

          <p>
            Try changing your search or selecting another
            category.
          </p>

        </div>

      ) : (

        /* Community Feed */
        <div className="community-feed">

          {filteredPosts.map((post) => {

            const isLiked =
              likedPosts.includes(post.id);

            const isSaved =
              savedPosts.includes(post.id);

            return (
              <article
                className="community-card"
                key={post.id}
              >

                {/* User Information */}
                <div className="post-header">

                  <img
                    src={post.avatar}
                    alt={post.user}
                    className="post-avatar"
                  />

                  <div>
                    <h3>{post.user}</h3>

                    <span>
                      {post.category}
                    </span>
                  </div>

                </div>

                {/* Clickable Post Image */}
                <Link
                  to={`/community/${post.id}`}
                >
                  <img
                    src={post.image}
                    alt={post.productTitle}
                    className="post-image"
                  />
                </Link>

                {/* Clickable Post Title */}
                <Link
                  to={`/community/${post.id}`}
                  className="post-title-link"
                >
                  <h2>
                    {post.productTitle}
                  </h2>
                </Link>

                {/* Caption */}
                <p>
                  {post.caption}
                </p>

                {/* Post Actions */}
                <div className="post-actions">

                  {/* Like */}
                  <button
                    type="button"
                    onClick={() =>
                      toggleLike(post.id)
                    }
                  >
                    {isLiked ? "♥" : "♡"}{" "}
                    {post.likes +
                      (isLiked ? 1 : 0)}
                  </button>

                  {/* Comments */}
                  <button type="button">
                    💬 {post.comments}
                  </button>

                  {/* Save */}
                  <button
                    type="button"
                    onClick={() =>
                      toggleSave(post.id)
                    }
                  >
                    {isSaved
                      ? "🔖 Saved"
                      : "🔖 Save"}
                  </button>

                </div>

              </article>
            );
          })}

        </div>
      )}

    </main>
  );
}

export default Community;
