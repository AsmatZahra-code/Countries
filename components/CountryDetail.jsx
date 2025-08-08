import React, { use, useContext, useEffect, useState } from "react";
import "./CountryDetail.css";
import { Link, useLocation, useParams } from "react-router-dom";
import CountryDetailShimmer from "./CountryDetailShimmer";
import { useTheme } from "../customHooks/useTheme";
const CountryDetail = () => {
  // const [isDark]=useContext(ThemeContext)
  const [isDark] = useTheme();
  const params = useParams();
  const countryName = params.country;

  const { state } = useLocation();
  // console.log(state);

  // console.log(location)  object having the key of state
  // const countryName = new URLSearchParams(location.search).get("name");
  const [countryData, setCountryData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  // function updateCountryData(data) {
  //   setCountryData({
  //     name: data.name.common,
  //     nativeName: Object.values(data.name.nativeName)[0].common,
  //     population: data.population,
  //     region: data.region,
  //     subRegion: data.subregion,
  //     capital: data.capital?.[0],
  //     flag: data.flags.svg,
  //     topLevelDomain: data.tld,
  //     currencies: Object.values(data.currencies)
  //       .map((currency) => currency.name)
  //       .join(", "),
  //     languages: Object.values(data.languages).join(", "),
  //     borders: [],
  //   });
  //   // only run once it waits for all the promises to resolve then it go for then part
  //   // it takes promise arrays

  //   if (!data.borders) {
  //     data.borders = [];
  //   }
  //   Promise.all(
  //     data.borders.map((border) => {
  //       return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
  //         .then((res) => res.json())
  //         .then(([borderCountry]) => borderCountry.name.common);
  //     })
  //   ).then((borders) => {
  //     setTimeout(() =>
  //       setCountryData((prevState) => ({ ...prevState, borders }))
  //     );
  //   });
  // }
  function updateCountryData(data) {
    // console.log(data.languages)
    setCountryData({
      name: data.name.common || data.name,
      nativeName: data.name.nativeName
        ? Object.values(data.name.nativeName || {})[0]?.common
        : data.name.common,
      population: data.population,
      region: data.region,
      subRegion: data.subregion,
      capital: data.capital?.[0] || "N/A",
      flag: data.flags.svg,
      topLevelDomain: data.tld?.[0] || "N/A",
      currencies: data.currencies
        ? Object.values(data.currencies)
            .map((c) => c.name)
            .join(", ")
        : "N/A",
      languages: data.languages
        ? Object.values(data.languages).join(", ")
        : "N/A",
      borders: [],
    });

    const borders = data.borders || [];

    Promise.all(
      borders.map((border) =>
        fetch(`https://restcountries.com/v3.1/alpha/${border}`)
          .then((res) => res.json())
          .then(([borderCountry]) => borderCountry.name.common)
      )
    ).then((borders) => {
      setTimeout(() =>
        setCountryData((prevState) => ({ ...prevState, borders }))
      );
    });
  }

  useEffect(() => {
    // console.log(state)
    if (state) {
      updateCountryData(state);
      return;
    }
    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then(([data]) => {
        // console.log(data);
        updateCountryData(data);
        // setCountryData({
        //   name: data.name.common,
        //   nativeName: Object.values(data.name.nativeName)[0].common,
        //   population: data.population,
        //   region: data.region,
        //   subRegion: data.subregion,
        //   capital: data.capital?.[0],
        //   flag: data.flags.svg,
        //   topLevelDomain: data.tld,
        //   currencies: Object.values(data.currencies)
        //     .map((currency) => currency.name)
        //     .join(", "),
        //   languages: Object.values(data.languages).join(", "),
        //   borders: [],
        // });
        // // only run once it waits for all the promises to resolve then it go for then part
        // // it takes promise arrays

        // if (!data.borders) {
        //   data.borders = [];
        // }
        // Promise.all(
        //   data.borders.map((border) => {
        //     return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
        //       .then((res) => res.json())
        //       .then(([borderCountry]) => borderCountry.name.common);
        //   })
        // ).then((borders) => {
        //   setCountryData((prevState) => ({ ...prevState, borders }));
        // });

        // data.borders.map((border) => {
        //   fetch(`https://restcountries.com/v3.1/alpha/${border}`)
        //     .then((res) => res.json())
        //     .then(([borderCountry]) => {
        //       console.log(borderCountry.name.common);
        //       setCountryData((prevState)=>
        //         ({...prevState,borders:[...prevState.borders,borderCountry.name.common]})
        //       )
        //     });
        // });
      })
      .catch((err) => {
        setNotFound(true);
      });
  }, [countryName]);

  // if(!countryData){
  //   console.log('called')
  //   return <CountryDetailShimmer/>;
  // }

  if (notFound) {
    return "country not found...";
  }
  return countryData === null ? (
    <CountryDetailShimmer />
  ) : (
    <main className={`${isDark ? "dark" : ""}`}>
      <div className="country-details-container">
        <span className="back-button" onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
        </span>
        <div className="country-details">
          <img src={countryData.flag} alt={`${countryData.name} flag`} />

          <div className="details-text-container">
            <h1>{countryData.name}</h1>
            <div className="details-text">
              <p>
                <b>Native name: {countryData.nativeName || countryData.name}</b>
                <span className="native-name"></span>
              </p>
              <p>
                <b>
                  Population: {countryData.population.toLocaleString("en-IN")}
                </b>
                <span className="population"></span>
              </p>
              <p>
                <b>Region: {countryData.region} </b>
                <span className="region"></span>
              </p>
              <p>
                <b>Sub Region: {countryData.subRegion}</b>
                <span className="sub-region"></span>
              </p>
              <p>
                <b>Capital: {countryData.capital} </b>
                <span className="capital"></span>
              </p>
              <p>
                <b>Top Level Domain: {countryData.topLevelDomain}</b>
                <span className="top-level-domain"></span>
              </p>
              <p>
                <b>Currencies: {countryData.currencies}</b>
                <span className="currencies"></span>
              </p>
              <p>
                <b>Languages: {countryData.languages}</b>
                <span className="languages"></span>
              </p>
            </div>
            {countryData.borders.length !== 0 && (
              <div className="border-countries">
                <b>Border Countries: </b>&nbsp;
                {countryData.borders.map((border) => (
                  <Link key={border} to={`/${border}`}>
                    {border}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default CountryDetail;
