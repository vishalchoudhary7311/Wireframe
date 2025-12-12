import React from "react";
import "./Pagination.css";

export default function Pagination({ totalItems, itemsPerPage, currentPage, setCurrentPage }) {
  
  const pages = [];
  for (let i = 1; i <= Math.ceil(totalItems / itemsPerPage); i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map((number) => (
        <button
          key={number}
          className={currentPage === number ? "active" : ""}
          onClick={() => setCurrentPage(number)}
        >
          {number}
        </button>
      ))}

      <button className="next">➤</button>
    </div>
  );
}
