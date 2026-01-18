import { Country } from "../interfaces";

type CountryCardProps = {
  country: Country;
  onAdd: (country: Country) => void;
};

export function CountryCard({ country, onAdd }: CountryCardProps) {
  return (
    <div className="border rounded p-3 space-y-2">
      <div className="flex justify-between items-center">
        <span>{country.name}</span>
        <button onClick={() => onAdd(country)}>Add</button>
      </div>

      {/* <div className="flex gap-2">
        <button className="text-xs border rounded px-2 py-1">High</button>
        <button className="text-xs border rounded px-2 py-1">Medium</button>
        <button className="text-xs border rounded px-2 py-1">Low</button>

        <button className="ml-auto text-xs border rounded px-2 py-1">
          Visited
        </button>
      </div> */}
    </div>
  );
}
