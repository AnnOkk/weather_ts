import {createSlice} from "@reduxjs/toolkit";
import type {WeatherState} from "../../utils/types";
import {fetchWeather} from "../api/weatherActions.ts";

const initialState: WeatherState = {
    data: null,
    status: 'pending',
};

const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
    },
    extraReducers:builder => {
        builder
            .addCase(fetchWeather.pending, (state) => {
                state.status = 'pending'
            })
            .addCase(fetchWeather.rejected, (state)=> {
                state.status='rejected'
                state.data = null;
            })
            .addCase(fetchWeather.fulfilled,(state,action)=> {
                state.status = 'fulfilled'
                state.data = action.payload;
            })
    }
})


export default weatherSlice.reducer;