import React from "react";
import Post from "./Post";

const Feed = ({ posts, onLike }) => {
  return (
    <div>
      {posts.map((post) => (
        <Post key={post.id} post={post} onLike={onLike} />
      ))}
    </div>
  );
};

export default Feed;
