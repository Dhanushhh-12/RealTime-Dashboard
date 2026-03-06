
import React, { useEffect, useState } from 'react'
import './movie.css';
import SearchIcon from './search.svg';
import Card from './Card';

function Movie() {

  const url = "http://www.omdbapi.com/?apikey=b169cf0";
  const[movies ,setmoives]=useState()
  const[search,setsearch]=useState();
  
  const searchmovie = async (title) => {
    const response = await fetch(`${url}&s=${title}`);
    const data = await response.json();
    setmoives(data.Search);
  };

  useEffect(() => {
    searchmovie("batman");
  }, []);

  return (
    <div className='app'>
        
      <h1> MovieApp</h1>
      
    <div className='search'>
        <input type="text" placeholder='Search Movies'  value={search} onChange={(e)=>setsearch(e.target.value)}/>
<img src={SearchIcon} alt="search" onClick={()=>searchmovie(search)} />
    </div>
    {movies?.length>0?(
        <div className='container'>
            {movies.map((movie)=>(
                  <Card movie={movie}/>
            ))}

        </div>
    ):(
        <div className="empty">
        <h2>No Movie Found</h2>
        </div>
  )}
   

    </div>
  )
}

export default Movie;