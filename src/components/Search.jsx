const Search = ({ handleChange }) => {
  return (
    <div className="text-center mb-5">
      <input
        onChange={handleChange}
        type="text"
        placeholder="Search Country"
        className="input bg-gray-600 text-white text-xl border-0 outline-0"
      />
    </div>
  );
};

export default Search;
