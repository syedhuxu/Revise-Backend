import Post from "../components/Post";
import "../style/feed.scss";
import { usePost } from "../hooks/usePost";
import { useEffect } from "react";
import Navbar from "../../../shared/components/Navbar";

const Feed = () => {
  const { feed, handleGetFeed, loading, handleLike, handleUnLike } = usePost();

  useEffect(() => {
    handleGetFeed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading || !feed) {
    return (
      <main>
        <h1>Feed Is Loading...</h1>
      </main>
    );
  }

  return (
    <main className="feed-page">
      <Navbar />
      <div className="feed">
        {feed.map((post) => (
          <Post
            key={post._id}
            user={post.user}
            post={post}
            loading={loading}
            handleLike={handleLike}
            handleUnLike={handleUnLike}
          />
        ))}
      </div>
    </main>
  );
};

export default Feed;
