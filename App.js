import React, { useEffect, useState } from "react";
import FlightTable from "./FlightTable";
import Filters from "./Filters";
import SearchBar from "./SearchBar";
import flightsData from "./flights.json";

export default function App() {
  const [flights, setFlights] = useState([]);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    setFlights(flightsData);
  }, []);

  const updateFlight = (id, updatedData) => {
    setFlights(prev =>
      prev.map(f => (f.id === id ? { ...f, ...updatedData } : f))
    );
  };

  const deleteFlights = (ids) => {
    setFlights(prev => prev.filter(f => !ids.includes(f.id)));
  };

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />
      <Filters filters={filters} setFilters={setFilters} />

      <FlightTable
        flights={flights}
        filters={filters}
        search={search}
        updateFlight={updateFlight}
        deleteFlights={deleteFlights}
      />
    </>
  );
}