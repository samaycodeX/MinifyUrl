import { createSlice } from "@reduxjs/toolkit";

const urlSlice = createSlice({
    name:"url",
    initialState:{
        singleUrl : null,
        Urls : []
    },
    reducers:{
        setLoading:(state, action) => { 
            state.loading = action.payload;
        },

        setSingleUrl:(state, action) => {
            state.singleUrl = action.payload;
        },

        setUrls: (state, action) => {
            state.Urls = action.payload;
        },
        removeUrl: (state, action) => {
            state.Urls = state.Urls.filter(
                (url) => url.shortUrl !== action.payload
            );
        }

    }
});
export const {setLoading, setSingleUrl, setUrls, removeUrl} = urlSlice.actions;
export default urlSlice.reducer;