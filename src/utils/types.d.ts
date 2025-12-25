export interface WeatherInfo{
    city:string
    country:string,
    temp: number,
    pressure:number,
    sunset:number,
}

export interface WeatherState {
    data: WeatherInfo | null,
    status: 'pending'| 'fulfilled'|'rejected'
}