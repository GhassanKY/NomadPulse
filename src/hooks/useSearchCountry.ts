import React, { useState } from 'react'
import type { Country } from '../interface/countryInterface'
import { fetchCountry } from '../api/countryFetch'

export default function useSearchCountry() {
    const [search, setSearch] = useState('')
    const [country, setCountry] = useState<Country[]>([])

    const handleSearch = async () => {
        const response: Country[] = await fetchCountry(search) ?? []
        setCountry(response)
    }

    const handleKeydown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const response: Country[] = await fetchCountry(search) ?? []
            setCountry(response)
        }
    }

    return {
        //Values
        search,
        country,
        //Function
        handleSearch,
        handleKeydown,
        setSearch
    }
}
