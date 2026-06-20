import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import FetchNews from "../api/FetchNews";

const initialState = {
    newsList: [],
    loading: false,
    error: false,
};

export const newsThunk = createAsyncThunk('news/newsThunk', async () => {
    const newsList = await FetchNews();
    
    return newsList;
});

const newsSlice = createSlice({
    name: 'news',
    initialState,
    reducers: {
        clearNewsList: (state) => {
            state.newsList = [];
        },
    },
    extraReducers: (builder) => {
        builder.addCase(newsThunk.pending, (state) => {
            state.loading = true;
            state.newsList = [];
            state.error = false;
        })
        .addCase(newsThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.newsList = action.payload;

        })
        .addCase(newsThunk.rejected, (state, action) => {
            state.error = action.error.message;
            state.newsList = [];
            state.loading = false;
        })
    },
});

export const {clearNewsList} = newsSlice.actions;
export default newsSlice.reducer;