import React from "react";

const Post = ({ post, onLike }) => {
  return (
    <div className="post" style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      <h3>{post.author}</h3>
      <p>{post.content}</p>
      <button onClick={() => onLike(post.id)}>Like ❤️ ({post.likes})</button>
    </div>
  );
};

export default Post;
