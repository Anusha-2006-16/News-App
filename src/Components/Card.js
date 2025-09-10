import React from 'react'
import './Card.css'
const Card = ({title,description,url,image}) => {
  return (
     
        <div className='cardContainer'>
        <div className="card" style={{width: "18rem"}}>
        <img src={image?image:"https://tse3.mm.bing.net/th/id/OIP.XTNm6OvFdB4gQJlQYkNOlQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"} className="card-img-top" alt="..."/>
        <div className="card-body">
            <h5 className="card-title">{title} </h5>
            <p className="card-text">{description?description.slice(0,100):"There is no description found for this news"}</p>
            <a href={url} className="btn btn-primary">Read More</a>
        </div>
</div>
    </div>
  )
}

export default Card
