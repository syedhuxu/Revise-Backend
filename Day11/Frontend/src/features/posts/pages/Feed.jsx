import Post from "../components/Post";
import "../style/feed.scss";
import { usePost } from "../hooks/usePost";
import { useEffect } from "react";

const Feed = () => {
  const { feed, handleGetFeed, loading } = usePost();

  useEffect(() => {
    handleGetFeed();
  }, [handleGetFeed]);

  if (loading || !feed) {
    return (
      <main>
        <h1>Feed Is Loading...</h1>
      </main>
    );
  }

  return (
    <main className="feed-page">
      <div className="feed">
        {feed.map((post) => {
          return <Post user={post.user} post={post} />;
        })}
      </div>
    </main>
  );
};

export default Feed;
