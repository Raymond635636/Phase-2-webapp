import React from "react";

export default function Meals({ posts = [], onClaim }) {
  return (
    <div className="container">
      <h2>Available Meals</h2>
      <div className="grid">
        {posts.map(p => (
          <article key={p.id} className="card">
            <img
              src={p.image || "/images/no-image.jpg"}
              alt={p.title}
              className="food-img"
              onError={(e) => (e.currentTarget.src = "/images/no-image.jpg")}
            />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p><strong>Location:</strong> {p.location}</p>
            <p><strong>Available until:</strong> {new Date(p.availableUntil).toLocaleString()}</p>
            <button
              className="claim-btn"
              onClick={() => onClaim(p.id)}
              disabled={p.claimed}
            >
              {p.claimed ? "Already Claimed" : "Claim"}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
