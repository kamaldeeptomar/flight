import React, { useState } from "react";

export default function FlightRow({
  flight,
  updateFlight,
  isSelected,
  toggleSelect
}) {
  const [editMode, setEditMode] = useState(false);
  const [localData, setLocalData] = useState(flight);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    setError(false);

    try {
      await new Promise((res, rej) =>
        setTimeout(() => {
          Math.random() < 0.2 ? rej() : res();
        }, 800)
      );

      updateFlight(flight.id, localData);
      setEditMode(false);
    } catch {
      setError(true);
      setLocalData(flight);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", gap: 10 }}>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => toggleSelect(flight.id)}
      />

      <span>{flight.flightNumber}</span>
      <span>{flight.origin} → {flight.destination}</span>

      {editMode ? (
        <>
          <input
            value={localData.std}
            onChange={(e) =>
              setLocalData({ ...localData, std: e.target.value })
            }
          />

          <select
            value={localData.status}
            onChange={(e) =>
              setLocalData({ ...localData, status: e.target.value })
            }
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>

          <button onClick={() => setEditMode(false)}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <span>{flight.std}</span>

          <button
            onClick={() =>
              updateFlight(flight.id, {
                status:
                  flight.status === "Active"
                    ? "Inactive"
                    : "Active"
              })
            }
          >
            {flight.status}
          </button>

          <button onClick={() => setEditMode(true)}>
            Edit
          </button>
        </>
      )}

      {error && <span style={{ color: "red" }}>Error saving</span>}
    </div>
  );
}