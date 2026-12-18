/* eslint-disable no-unused-vars */
import {
  getFeed,
  createPost,
  likePost,
  UnLikePost,
} from "../services/post.api";
import { useContext, useEffect } from "react";
import { PostContext } from "../post.context";

export const usePost = () => {
  const context = useContext(PostContext);

  const { loading, setLoading, post, setPost, feed, setFeed } = context;

  const handleGetFeed = async () => {
    setLoading(true);
    const data = await getFeed();
    setFeed(data.posts);
    setLoading(false);
  };

  const handleCreatePost = async (imageFile, caption) => {
    setLoading(true);

    const data = await createPost(imageFile, caption);
    setFeed([data.post, ...feed]);
    setLoading(false);
  };

  const handleLike = async (postId) => {
    try {
      await likePost(postId);
      await handleGetFeed();
    } catch (error) {
      console.error(
        "Like error:",
        error.response?.data?.message || error.message,
      );
    }
  };

  const handleUnLike = async (postId) => {
    try {
      await UnLikePost(postId);
      await handleGetFeed();
    } catch (error) {
      console.error(
        "Unlike error:",
        error.response?.data?.message || error.message,
      );
    }
  };

  useEffect(() => {
    handleGetFeed();
  }, []);

  return {
    loading,
    feed,
    post,
    handleGetFeed,
    handleCreatePost,
    handleLike,
    handleUnLike,
  };
};
