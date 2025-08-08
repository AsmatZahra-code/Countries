import React from 'react'

const SearchBar = ({setquery}) => {
  return (
  
         <div className="search-container">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Search for a country..." onChange={(e)=>
            setquery(e.target.value.toLocaleLowerCase())
          }></input>
        </div>
  
  )
}

export default SearchBar