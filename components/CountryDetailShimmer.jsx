import React from "react";
import "./CountryDetailShimmer.css";
const CountryDetailShimmer = () => {
  return (
    <main>
      <div className="country-details-container">
        <span className="back-button shimmer-country-button"></span>
        <div className="country-details shimmer-country">
          <div className="shimmer-country-image"></div>
          <div className="details-text-container">
            <div className="shimmer-country-heading"></div>
            <div className="details-text">
              {Array.from({ length: 8 }).map((el, i) => {
                return <div key={i} className="shimmer-country-item"></div>;
              })}
              {/* <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div>
                <div className="shimmer-country-item"></div> */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CountryDetailShimmer;
