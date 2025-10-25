import React from "react";
import { NavLink } from "react-router-dom";

export default function Nav(){
  return (
    <nav className="navbar">
      <div style={{fontWeight:700, marginRight:12}}>Bite-Back</div>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/meals">Meals</NavLink>
      <NavLink to="/add">Add Meal</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}
