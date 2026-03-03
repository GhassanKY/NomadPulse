import type { Country } from "../../interface/countryInterface";
import type { Countries } from "../interface/countryResponseInterface";

export const countryMapper = (response: Countries): Country => {
    return {
        Title: response.name?.common,
        Identity: {
            Flag: response.flags?.png,
            Shield: response.coatOfArms?.png,
            Capital: response.capital?.[0],
            OfficialName: response.name?.official,
        },
        Geography: response.region,
        ExtraData: response.borders,
    }
}