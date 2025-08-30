import React, { useState } from "react";
import Feed from "./Components/Feed";
import NewPostForm from "./Components/NewPostForm";
import "./App.css"

const App = () => {
  const [posts, setPosts] = useState([
    { id: 1, author: "Binita", content: "Hello World!", likes: 0 },
    { id: 2, author: "Alex", content: "Just joined the app!", likes: 2 },
  ]);

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const addPost = (newPost) => {
    setPosts((prev) => [
      { id: Date.now(), likes: 0, ...newPost },
      ...prev,
    ]);
  };

  return (
    <div className="app">
      <h1>Social Feed</h1>
      <NewPostForm addPost={addPost} />
      <Feed posts={posts} onLike={handleLike} />
    </div>
  );
};

export default App;
