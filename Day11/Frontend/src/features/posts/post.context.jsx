import { createContext, useState } from "react";

export const PostContext = createContext();

export const postContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [post, setPost] = useState(null);
  const [feed, setFeed] = useState(null);
};
