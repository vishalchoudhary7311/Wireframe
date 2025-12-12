import React from "react";
import "./Card.css";

export default function Card({ item }) {
  return (
    <div className="card">
      <span className="delete">✕</span>
      <h3 className="title">{item.title}</h3>
      <p className="desc">{item.desc}</p>
      <p className="date">{item.date}</p>
      <img className="img" src={item.img} alt="" />
    </div>
  );
}
