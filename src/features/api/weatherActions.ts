import {createAsyncThunk} from "@reduxjs/toolkit";
import {api_key, base_url} from "../../utils/constants.ts";
import type {WeatherInfo} from "../../utils/types";
import {setMessage} from "../message/messageSlice.ts";


export const fetchWeather = createAsyncThunk<WeatherInfo, string>(
    'weather/fetch',
    async (city) => {
        if (!city) throw new Error("city is required");

        const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
        const data = await response.json();

        setMessage('')
        return {
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: data.sys.sunset * 1000
        }
    }
)


// export const fetchWeather = (city:string )=> (dispatch:AppDispatch) => {
//     fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
//         .then(res => res.json())
//         .then(data => {
//             dispatch(setWeather({
//
//             }));
//             dispatch(setMessage(''));
//         })
//         .catch(e => {
//             console.log(e);
//             dispatch(setMessage('Enter correct city name'));
//         })
// }