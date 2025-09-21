import { useEffect, useState } from "react";
import Header from "./components/Header";
import Countries from "./components/Countries";
import Modal from "./components/Modal";
import VisitedCountriesDisplay from "./components/VisitedCountriesDisplay";
import Search from "./components/Search";

function App() {
  const [allCountries, setAllCountries] = useState([]);
  const [countries, setCountries] = useState([]);
  const [details, setDetails] = useState(null);
  const [modalId, setModalID] = useState("my_modal_5");
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [countryName, setCountryName] = useState("");
  useEffect(() => {
    fetch("https://openapi.programming-hero.com/api/all")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data.countries);
        setAllCountries(data.countries);
      });
  }, []);

  // handle Details with modal

  function handleDetails(country) {
    setDetails(country);
    // console.log(country);
  }
  useEffect(() => {
    if (details) {
      document.getElementById(modalId)?.showModal();
    }
  }, [details]);
  // Handle Visited Countries
  const handleVisited = (country) => {
    const id = country.cca3.cca3.toLowerCase();

    const alReadyVisited = visitedCountries.find(
      (country) => country.cca3.cca3.toLowerCase() === id
    );

    if (alReadyVisited) {
      alert("You have already selected this country");
      return;
    } else {
      alert("added");
      setVisitedCountries([...visitedCountries, country]);
    }
  };

  // Handle search

  const handleChange = (e) => {
    const name = e.target.value.toLowerCase();
    setCountryName(name);
    const filterCountries = allCountries.filter((country) =>
      country.name.common.toLowerCase().includes(countryName)
    );
    setCountries(filterCountries);

    // setCountryName(name);
  };

  // console.log(countryName);

  return (
    <>
      <div className="header">
        <Header></Header>
        <div className="w-11/12 mx-auto my-5">
          {visitedCountries && (
            <VisitedCountriesDisplay
              visitedCountries={visitedCountries}
            ></VisitedCountriesDisplay>
          )}
        </div>
      </div>

      {/* MAIN */}

      <div className="main w-11/12 mx-auto">
        {/* SEARCH FIELD */}

        <Search handleChange={handleChange}></Search>

        {/* MODAL */}

        <Modal modalId={modalId} details={details}></Modal>

        <Countries
          countries={countries}
          handleDetails={handleDetails}
          handleVisited={handleVisited}
        ></Countries>
      </div>
    </>
  );
}

export default App;
