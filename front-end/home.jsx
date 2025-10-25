import React from "react";

export default function Home({ loading }){
  return (
    <div className="container">
      <h1>Welcome to Bite-Back</h1>
      <p>Small single-page demo connecting surplus food to people in need.</p>
      {loading ? <p>Loading posts...</p> : null}
    </div>
  );
}
