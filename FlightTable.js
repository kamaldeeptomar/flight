import React, { useMemo, useState } from "react";
import { FixedSizeList as List } from "react-window";
import { applyFilters } from "./utils";
import FlightRow from "./FlightRow";

export default function FlightTable({
  flights,
  filters,
  search,
  updateFlight,
  deleteFlights
}) {
  const [selected, setSelected] = useState([]);

  const filteredFlights = useMemo(() => {
    return applyFilters(flights, filters, search);
  }, [flights, filters, search]);

  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const Row = ({ index, style }) => {
    const flight = filteredFlights[index];

    return (
      <div style={style}>
        <FlightRow
          flight={flight}
          updateFlight={updateFlight}
          isSelected={selected.includes(flight.id)}
          toggleSelect={toggleSelect}
        />
      </div>
    );
  };

  return (
    <>
      <button onClick={() => deleteFlights(selected)}>
        Delete Selected
      </button>

      <List
        height={500}
        itemCount={filteredFlights.length}
        itemSize={70}
        width="100%"
      >
        {Row}
      </List>
    </>
  );
}