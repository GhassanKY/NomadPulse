
interface SearchBarProps {
    handleSearch: () => void
    handleKeydown: (e: React.KeyboardEvent<HTMLInputElement>) => void
    setSearch: (search: string) => void
}

export default function SearchBar({handleSearch, handleKeydown, setSearch}: SearchBarProps) {
    
    return (
        <div className='mt-5 space-x-2.5'>
            <input onKeyDown={(e) => handleKeydown(e)} className="p-1.5 pr-5 pl-5 bg-gray-200 rounded-2xl" onChange={(e) => setSearch(e.target.value)} placeholder='Search' />
            <button onClick={handleSearch} className="bg-amber-500 p-1.5 pr-5 pl-5 rounded-2xl text-white">Buscar</button>
        </div>
    )
}
