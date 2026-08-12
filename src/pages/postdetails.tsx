import { Link, useParams } from "react-router-dom";
import { communityPosts } from "../data/mockdata";

function PostDetails() {
  const { id } = useParams();

  const post = communityPosts.find(
    (item) => item.id === Number(id)
  );

  if (!post) {
    return (
      <main className="page">
        <div className="empty-state">
          <h2>Post not found</h2>

          <p>
            The community post you're looking for doesn't exist.
          </p>

          <Link
            to="/community"
            className="back-button"
          >
            ← Back to Community
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">

      <Link
        to="/community"
        className="back-link"
      >
        ← Back to Community
      </Link>

      <article className="community-card post-details">

        <div className="post-header">

          <img
            src={post.avatar}
            alt={post.user}
            className="post-avatar"
          />

          <div>
            <h3>{post.user}</h3>
            <span>{post.category}</span>
          </div>

        </div>

        <img
          src={post.image}
          alt={post.productTitle}
          className="post-image"
        />

        <h1>{post.productTitle}</h1>

        <p>{post.caption}</p>

        <div className="post-actions">

          <button type="button">
            ♡ {post.likes}
          </button>

          <button type="button">
            💬 {post.comments}
          </button>

          <button type="button">
            🔖 Save
          </button>

        </div>

      </article>

    </main>
  );
}

export default PostDetails;