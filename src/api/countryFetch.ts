import type { Country } from "../interface/countryInterface"
import { countryAPI } from "./axios"
import type { Countries } from "./interface/countryResponseInterface"
import { countryMapper } from "./mappers/countryMapper"

export const fetchCountry = async(search : string): Promise<Country[] | undefined>=> {
    try {
        const { data } = await countryAPI<Countries[]>(`/name/${search}`)
        const mapped: Country[] = data.map(countryMapper)
        return mapped
    } catch (error) {
        console.error(`Vaya parece que algo ha sucedido al intentar obtener los paises, ERROR: ${error}`)
    }
}

