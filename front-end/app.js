import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Meals from "./components/Meals";
import AddMeal from "./components/AddMeal";
import About from "./components/About";

const API_URL = "http://localhost:3001/foodPosts";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // fetch posts (GET)
  async function fetchPosts() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Failed to load posts", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  // claim/patch a post; after patch, refresh state (GET) or update locally
  async function claimPost(id) {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claimed: true })
      });
      // refresh posts
      await fetchPosts();
    } catch (err) {
      console.error("Error claiming post", err);
    }
  }

  // POST handler used by AddMeal: expects the new post JSON in response and updates state
  async function addPost(postPayload) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postPayload)
      });
      const newPost = await res.json(); // json returned from POST
      // required: upon return of json from POST, update state with setPosts
      setPosts(prev => [...prev, newPost]);
      return newPost;
    } catch (err) {
      console.error("Failed to add post", err);
      throw err;
    }
  }

  return (
    <div>
      <Nav />
      <main style={{ padding: "16px" }}>
        <Routes>
          <Route path="/" element={<Home loading={loading} />} />
          <Route path="/meals" element={<Meals posts={posts} onClaim={claimPost} />} />
          <Route path="/add" element={<AddMeal onAdd={addPost} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
