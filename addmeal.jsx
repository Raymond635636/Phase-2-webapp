import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddMeal({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");
  const [location, setLocation] = useState("");
  const [availableUntil, setAvailableUntil] = useState("");
  const [image, setImage] = useState("/images/no-image.jpg");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    if (!title || !location || !availableUntil) {
      alert("Please fill title, location and available until.");
      return;
    }
    const payload = {
      title, description, location, availableUntil, claimed:false, image
    };
    try {
      setSubmitting(true);
      const newPost = await onAdd(payload); // parent handles POST and setPosts
      // onAdd already updated state, now navigate to meals
      navigate("/meals");
    } catch (err) {
      console.error(err);
      alert("Could not add post.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container">
      <h2>Add Meal</h2>
      <form onSubmit={handleSubmit} style={{display:"grid", gap:8, maxWidth:480}}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
        <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Pickup location" />
        <input value={availableUntil} onChange={e=>setAvailableUntil(e.target.value)} type="datetime-local" />
        <textarea value={description} onChange={e=>setDesc(e.target.value)} placeholder="Description (optional)"></textarea>
        <input value={image} onChange={e=>setImage(e.target.value)} placeholder="Image path (e.g. /images/ugali.jpg)" />
        <div>
          <button type="submit" disabled={submitting}>{submitting ? "Posting..." : "Post Meal"}</button>
        </div>
      </form>
    </div>
  );
}
