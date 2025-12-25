import {type FormEvent, useState} from "react";
import {fetchWeather} from "../features/api/weatherActions.ts";
import {useAppDispatch} from "../app/hooks.ts";
import {setMessage} from "../features/message/messageSlice.ts";

const Form = () => {
    const [city, setCity] = useState('');
    const dispatch = useAppDispatch();

    const handleClickSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!city.trim()) {
            dispatch(setMessage('Please enter a city'))
            return;
        }

        dispatch(setMessage(''));
        try{
            dispatch(fetchWeather(city));
        }catch{
            dispatch(setMessage('Enter correct city name'));
        }

        setCity('');
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input
                type={"text"}
                value={city}
                onChange={e => setCity(e.target.value)}
            />
            <button type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;