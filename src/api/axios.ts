import axios from "axios";

export const countryAPI = axios.create({baseURL:'https://restcountries.com/v3.1'})