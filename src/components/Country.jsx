const Country = ({ country, handleDetails, handleVisited }) => {
  const { flags, name } = country;
  return (
    <div className="card bg-gray-700 shadow-gray-800 ">
      <figure className="px-10 pt-10">
        <img
          src={flags.flags.png}
          alt={flags.flags.alt}
          className="rounded-xl h-32"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{name.common}</h2>

        <div className="card-actions">
          <button
            onClick={() => {
              handleDetails(country);
            }}
            className="btn bg-amber-500 outline-0 border-0"
          >
            Details
          </button>
          <button
            onClick={() => {
              handleVisited(country);
            }}
            className="btn bg-amber-500 outline-0 border-0"
          >
            Mark Visited
          </button>
        </div>
      </div>
    </div>
  );
};

export default Country;
