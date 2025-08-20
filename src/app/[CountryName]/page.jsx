"use client";

const { useParams } = require("next/navigation");

import { useEffect, useState } from "react";

const Page = () => {
  const [countryData, setCountryData] = useState([]);
  const params = useParams();
  const countryName = params.CountryName;
  const fetchData = async () => {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    const data = await response.json();
    setCountryData(data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  console.log(countryData);
  return (
    <div className="min-h-screen bg-[#FFF7F0]">
      <dvi>
        <div className="text-2xl font-semibold mb-4 ml-7  flex gap-8 h-[80px] items-center">
          <a
            href="http://localhost:3000/"
            className="back-btn bg-[#FF6B6B] text-white px-3 py-2 rounded-md hover:bg-[#e85c5c] transition-colors"
          >
            <b>Back</b>
          </a>
          <div className="text-[#A64C4C] text-5xl p-100">
            <b>Flags of the World</b>
          </div>
        </div>

        <div className="border rounded-md border-[#B5B2B1]"></div>
      </dvi>
      <div className="flex gap-[100px] ml-200px mt-[100px]">
        <div>
          <div className="text-8xl mt-10 ml-50">
            <b>{countryData[0]?.name.common}</b>
          </div>

          <img
            className="ml-40 mt-10 h-[300px] w-[600px]"
            src={countryData[0]?.flags?.png}
          />
        </div>
        <div className="flex gap-[100px] mt-[200px] ml-[200px]">
          {" "}
          <div className="flex flex-col gap-1.5 text-3xl">
            <div className="gap-2">
              <b>Capital:</b> <div>{countryData[0]?.capital}</div>
            </div>

            <div className="gap-2">
              <b>Area:</b> <div>{countryData[0]?.area}</div>
            </div>
            <div className="gap-2">
              <b>Population:</b> <div>{countryData[0]?.population}</div>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 text-3xl">
            <div className="gap-2">
              <b>Location:</b> <div>{countryData[0]?.subregion}</div>
            </div>

            <div className="gap-2">
              <b>Continents:</b> <div>{countryData[0]?.continents}</div>
            </div>
            <div className="flex flex-col gap-2">
              <b>Map:</b>
              <a
                href={countryData[0]?.maps.openStreetMaps}
                className="underline"
              >
                See in google maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Page;

<button class="back-btn bg-[#FF6B6B] text-white px-3 py-2 rounded-md hover:bg-[#e85c5c] transition-colors">
  <b>Back</b>
</button>;
