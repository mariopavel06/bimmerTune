import filter from "../assets/images/filter.svg";
import { useState } from "react";

const filters = [
  "All",
  "Turbo & Superchargers",
  "Exhaust",
  "Intake",
  "Engine",
  "Suspension",
  "Electronics",
];

function PartsFilter({currBtn, setCurrBtn}) {
  return (
    <section className="parts-filter">
      <div className="container parts-filter-inner">
        <div className="filter-title">
          <img src={filter} alt="Filter icon" />
          <span>Filter Parts</span>
        </div>

        <div className="filter-options">
          {filters.map((item, index) => (
            <button
              key={index}
              type="button"
              className={
                currBtn === item ? "parts-container active" : "parts-container"
              }
              onClick={() => setCurrBtn(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PartsFilter;
