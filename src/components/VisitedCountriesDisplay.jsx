const VisitedCountriesDisplay = ({ visitedCountries }) => {
  return (
    <div className="flex gap-2 flex-wrap">
      {visitedCountries.map((country, index) => (
        <li key={index} className="list-none">
          <img
            src={country.flags.flags?.png}
            className="h-16 w-24 object-cover"
          />
        </li>
      ))}
    </div>
  );
};

export default VisitedCountriesDisplay;
