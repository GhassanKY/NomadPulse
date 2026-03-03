import type { Country } from "../interface/countryInterface"

interface Props {
  countryItem: Country
}

export const CountryCard = ({ countryItem }: Props) => {
  return (
    <div className="border border-gray-200 p-5 m-5.5 rounded-lg bg-white shadow-sm max-w-sm w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{countryItem?.Title}</h3>
          <p className="text-xs text-gray-500">{countryItem?.Identity?.OfficialName}</p>
        </div>
        <img
          src={countryItem?.Identity?.Flag}
          className="w-14 h-10 object-cover rounded shadow-sm border border-gray-100"
          alt="Bandera"
        />
      </div>

      <div className="text-sm text-gray-700 space-y-2">
        <p><strong>Capital:</strong> {countryItem?.Identity?.Capital}</p>
        <p><strong>Geografía:</strong> {countryItem?.Geography}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {countryItem?.ExtraData?.map((item, index) => (
            <span key={index} className="bg-gray-50 text-gray-600 px-2 py-1 rounded text-[10px] uppercase font-medium border border-gray-200">
              {item}
            </span>
          ))}
        </div>
        {countryItem?.Identity?.Shield && (
          <img src={countryItem.Identity.Shield} className="w-8 h-8 object-contain" alt="Escudo" />
        )}
      </div>
    </div>
  )
}