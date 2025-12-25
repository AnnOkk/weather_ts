import {api_key, base_url} from "../../utils/constants.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";
import type {WeatherInfo} from "../../utils/types";

interface Fetch {
    name: string;
    sys: {
        country: string, sunset: number;
    };
    main: {
        temp: number,
        pressure: number,
    }
}


export const fetchWeather = createAsyncThunk<WeatherInfo, string>(
    'weather/fetchWeather',
    async (city: string) => {
        if (!city) throw new Error('Enter correct city name');
        const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)

        if(!response.ok){
            throw new Error('Failed to fetch weather')
        }

        const data: Fetch = await response.json()
        return {
            city: data.name,
            country: data.sys.country,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: data.sys.sunset * 1000,
        }
    }
)

// export const fetchWeather = (city:string )=> (dispatch:AppDispatch) => {
//     fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
//         .then(res => res.json())
//         .then(data => {
//             dispatch(setWeather({
//                 country: data.sys.country,
//                 city: data.name,
//                 temp: data.main.temp,
//                 pressure: data.main.pressure,
//                 sunset: data.sys.sunset * 1000
//             }));
//             dispatch(setMessage(''));
//         })
//         .catch(e => {
//             console.log(e);
//             dispatch(setMessage('Enter correct city name'));
//         })
// }