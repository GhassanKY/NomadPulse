import SearchBar from "./SearchBar";
import { CountryCard } from "./CountryCard";
import useSearchCountry from "../hooks/useSearchCountry";

export default function NomadPulse() {

    const {country, handleKeydown, handleSearch, setSearch} = useSearchCountry()

    return (
        <div className="flex items-center flex-col mt-5 ">
            <h1 className="text-4xl font-bold">NomadPulse</h1>
            <SearchBar handleKeydown={handleKeydown} handleSearch={handleSearch} setSearch={setSearch}/>
            <div className="grid grid-cols-4">
                {
                    country.map((item) => (
                        <CountryCard key={item.Title} countryItem={item} />
                    ))
                }
            </div>
        </div>
    )
}
