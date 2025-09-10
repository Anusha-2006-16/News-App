import React, { useEffect, useState } from 'react'
import Card from './Card'
import './News.css'
import './Card.css'
const Newsapp = () => {
    {/* ef53b60906224527a01a74793ffff32c */}
      {/* https://newsapi.org/v2/everything?q=tesla&from=2025-08-10&sortBy=publishedAt&apiKey=ef53b60906224527a01a74793ffff32c */}
const [articles,setArticles]=useState([]);
const [category,setCategory]=useState("");
const [searchCate,setSearchCate]=useState("");
const handleChange=(e)=>{
    setSearchCate(e.target.value);
}
const handleClick=()=>{
setCategory(searchCate);
setSearchCate("");
}
useEffect(()=>{
   const fetchNews=async ()=>{
    const api=`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=ef53b60906224527a01a74793ffff32c`;
    const response=await fetch(api);
    const data=await response.json();
    setArticles(data.articles);
    console.log(data.articles);
   }
fetchNews();
},[category]);
      return (
    <div>
      <nav>
        <div>
            <h1>Trendy News</h1>
        </div>
        <ul>
            <a>All News</a>
            <a>Trending</a>
        </ul>
        <div className='searchBar'>
            <input type='text' placeholder='Search News' value={searchCate} onChange={handleChange}/>
            <button onClick={handleClick}>Search</button>
        </div>
      </nav>
      <div>
        <p>Stay tuned for trendy news</p>
      </div>
      <div className='categoryBtn'>
            <button onClick={()=>setCategory("sports")}>Sports</button>
            <button onClick={()=>setCategory("technology")}>Technology</button>
            <button onClick={()=>setCategory("business")}>Business</button>
            <button onClick={()=>setCategory("entertainment")}>Entertainment</button>
            <button onClick={()=>setCategory("health")}>Health</button>
            <button onClick={()=>setCategory("science")}>Science</button>
      </div>
      <div className='newsContainer'>
       {articles.map((news)=>(
            <Card  key={news.id} title={news.title} 
            description={news.description} url={news.url}
            image={news.urlToImage}/>
       ))}
      </div>
    </div>
  )
}

export default Newsapp
