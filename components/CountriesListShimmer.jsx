import React from "react";
import "./CountriesListShimmer.css";
const CountriesListShimmer = () => {
  //   const array = new Array(10).fill(1);

  //   array.map((el) => {
  //     console.log(el);
  //   });
  //   console.log(array);

  //   Array.from({ length: 10 }).map((el, i) => {
  //     return <div key={i} className="country-card shimmer-card"></div>;
  //   });

  return (
    <div className="countries-container">
      {Array.from({ length: 12 }).map((el, i) => {
        return (
          <div key={i} className="country-card shimmer-card">
            <div className="flag-container"></div>
            <div className="card-text">
              <h3 className="card-title"></h3>
              <p></p>
              <p></p>
              <p></p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CountriesListShimmer;
