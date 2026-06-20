import React from 'react'
import './NewsCard.css';
import { Link } from 'react-router-dom';
import random from '../../assets/random.jpeg'

const NewsCard = ({ news }) => {
    const {title, url, urlToImage, content} = news;
    
  return (
    <div className='cardWrapper'>
        <img src={urlToImage ? urlToImage : random} alt='img' />
        <div className='detailWrapper'>
            <h3>{title}</h3>
            <p>{content}</p>
            <div className='linkWrapper'>
                <Link to={url} className='btnWrapper'>Details</Link>
            </div>
        </div>
    </div>
  )
}

export default NewsCard
