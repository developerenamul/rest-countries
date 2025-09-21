import Country from "./Country";

const Countries = ({ countries, handleDetails, handleVisited }) => {
  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-2">
      {countries.map((country, index) => (
        <Country
          key={index}
          country={country}
          handleDetails={handleDetails}
          handleVisited={handleVisited}
        ></Country>
      ))}
    </div>
  );
};

export default Countries;
