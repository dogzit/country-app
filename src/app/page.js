"use client";

import { useEffect, useState } from "react";
import Country from "./_components/Country";
import Link from "next/link";
const Page = () => {
  const [countries, setCountries] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(inputValue.toLowerCase())
  );
  const number = filteredCountries.length;
  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setCountries(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  console.log(inputValue);

  const filteredName = countries?.filter((country) => {
    return country.name.common.toLowerCase().includes(inputValue);
  });

  return (
    <div className="bg-[#89CFF0] min-h-screen">
      <div className="p-4">
        <div className="flex flex-col gap-10">
          <div className="text-2xl font-semibold mb-4">Flags of the World</div>
          <div className="border rounded-md"></div>
          <div className="flex relative bottom-3  ">
            <div className="text-2xl font-semibold mb-4">
              {number} countries in the world right now.
            </div>
            <input
              type="text"
              placeholder="Country name..."
              className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 right-10 top-8 bg-white fixed"
              value={inputValue}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 mt-[50px]">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <Link key={country.cca3} href={country.name.common}>
                <Country
                  key={country.cca3}
                  CountryUrl={country.flags.png}
                  name={country.name.common}
                />
              </Link>
            ))
          ) : (
            <div className="text-red-600 font-semibold col-span-full text-4xl">
              COUNTRY NOT FOUNDED!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Page;
