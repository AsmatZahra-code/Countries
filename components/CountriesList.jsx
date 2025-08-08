import React, { useEffect, useState } from "react";
// import data from "../data";
import CountryCard from "./CountryCard";
import CountriesListShimmer from "./CountriesListShimmer";
const CountriesList = ({ query }) => {
  const [countriesData, setCountriesData] = useState([]);
  

  //   if(countriesData.length===0){
  //  fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,tld")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setCountriesData(data);
  //     });
  //   }
  //  we give dependency array as a second parameter to the useeffect to monitor the state , useEffect is used if we want to run the code once or based on some state variable thus monitoring it
  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,subregion,capital,tld,currencies,languages,borders"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountriesData(data);
      });

    // const intervalID = setInterval(() => {
    //   console.log("running component");
    // }, [1000]);

    // return (() => {
    //   clearInterval(intervalID);
    // });

    // return (()=>{
    //   console.log('cleaning up')
    // })
  }, []);

  if (!countriesData.length) {
    return <CountriesListShimmer />;
  }
  return (
    <>
      {/* <button onClick={(e)=>setCountriesData([])}> Remove all countries</button> this will not be possible with using condition and using fetch without useEffect*/}
      <div className="countries-container">
        {countriesData
          .filter((country) =>
            country.name.common.toLocaleLowerCase().includes(query) || country.region.toLocaleLowerCase().includes(query)
          )
          .map((country) => {
            return (
              <CountryCard
                key={country.name.common}
                name={country.name.common}
                flag={country.flags.svg}
                population={country.population}
                region={country.region}
                capital={country.capital}
                data={country}
              />
            );
          })}
      </div>
    </>
  );
};

export default CountriesList;
