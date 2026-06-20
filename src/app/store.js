import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/AuthSlice';
import newsReducer from '../redux/NewsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    news: newsReducer,
  },
});