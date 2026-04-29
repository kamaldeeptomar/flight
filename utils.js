export const applyFilters = (flights, filters, search) => {
  return flights.filter(f => {
    // SEARCH
    const matchesSearch =
      f.flightNumber.includes(search) ||
      f.origin.includes(search) ||
      f.destination.includes(search);

    // STATUS
    const matchesStatus =
      !filters.status || f.status === filters.status;

    // AOC
    const matchesAoc =
      !filters.aoc || f.aoc === filters.aoc;

    // BODY TYPE
    const matchesBody =
      !filters.bodyType || f.bodyType === filters.bodyType;

    // DATE RANGE (overlap logic)
    const matchesDate =
      !filters.from ||
      new Date(f.endDate) >= new Date(filters.from) &&
      new Date(f.startDate) <= new Date(filters.to);

    // DAYS
    const matchesDays =
      !filters.days?.length ||
      f.daysOfOperation.some(d => filters.days.includes(d));

    return (
      matchesSearch &&
      matchesStatus &&
      matchesAoc &&
      matchesBody &&
      matchesDate &&
      matchesDays
    );
  });
};