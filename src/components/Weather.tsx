import {useAppSelector} from "../app/hooks.ts";

const Weather = () => {
    const {data, status} = useAppSelector(state => state.weather);
    const message = useAppSelector(state => state.message);


    if (message || status==='rejected') {
        return (
            <div className={'error'}>{message}</div>
        )
    }

    if (status === 'pending') {
        return 'Loading...'
    }
    if(!data){
        return null;
    }



    return (
        <div className={'infoWeath'}>
            <p>Location: {data.country}, {data.city }</p>
            <p>Temp: {data.temp}</p>
            <p>Pressure: {data.pressure}</p>
            <p>Sunset: {new Date(data.sunset).toLocaleTimeString()}</p>
        </div>
    )
}

export default Weather;