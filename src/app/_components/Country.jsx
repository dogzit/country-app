const Country = ({ CountryUrl, name }) => {
  return (
    <div className="border rounded-md shadow-md p-2 flex flex-col items-center text-center bg-[#E6E6FF] w-[350px] h-[210px] hover:bg-[#c1c1f7] hover:cursor-pointer">
      <img
        src={CountryUrl}
        alt={name}
        className="w-full h-[140px] object-contain mb-2"
      />
      <div className="text-[20px] font-medium mt-2">{name}</div>
    </div>
  );
};

export default Country;
