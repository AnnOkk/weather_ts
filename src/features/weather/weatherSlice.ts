import {createSlice} from "@reduxjs/toolkit";
import type {WeatherInfo} from "../../utils/types";
import {fetchWeather} from "../api/weatherActions.ts";

interface WeatherState {
    data: WeatherInfo | null;
    status:'pending'|'fulfilled'|'rejected'
}

const initialState:WeatherState = {
    data: null,
    status: 'pending',
}



const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
    },
    extraReducers: builder => {
        builder
            .addCase(fetchWeather.pending, (state) => {
                state.status = 'pending';
            })
            .addCase(fetchWeather.rejected, (state) => {
                state.status = 'rejected';
            })
            .addCase(fetchWeather.fulfilled, (state, action) => {
                state.status = 'fulfilled';
                state.data = action.payload; 
            });
    }
})


export default weatherSlice.reducer;