import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './Home.css';
import { clearNewsList, newsThunk } from '../../redux/NewsSlice';
import Loading from '../../components/loading/Loading';
import NewsCard from '../../components/newsCard/NewsCard';
import { nanoid } from '@reduxjs/toolkit';

const Home = () => {
  const {newsList, loading, error} = useSelector((state) => state.news);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(newsThunk());

    return () => {
      dispatch(clearNewsList());
    };
  }, [dispatch]);

  return (
    <div className='homeWrapper'>
      <h1>News</h1>
      {
        error && <h3> {error} </h3>
      }
      {
        loading && <Loading />
      }
      {
        !loading && (
          <div className='newsWrapper'>
            {newsList.map((news) => <NewsCard key={nanoid()} news={news} />)}
          </div>
        )
      }
    </div>
  )
}

export default Home
