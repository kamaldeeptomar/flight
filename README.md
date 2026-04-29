✈️ Flight Schedule Management Table

An internal operations tool built with React.js to efficiently manage and interact with flight schedule data. This application demonstrates handling large datasets in the browser with features like virtual scrolling, inline editing, filtering, and bulk operations.

🚀 Features
📊 Table & Performance
Virtualized table rendering using react-window
Smooth scrolling with no performance lag (even with 200+ records)
✏️ Inline Editing
Edit flight details directly within the table
Editable fields:
Scheduled Time of Departure (STD)
Scheduled Time of Arrival (STA)
Status (Active / Inactive)
Save & Cancel functionality
Simulated async API call with:
Loading indicator
Random failure handling
Automatic rollback on failure
🔄 Status Toggle
Instantly toggle flight status (Active / Inactive)
Updates local state immediately
🗑 Delete Functionality
Delete individual flights
Select multiple rows for bulk deletion
🎛 Advanced Filters (AND Logic)
Date Range (operational overlap logic)
Days of Operation (multi-select)
Status (Active / Inactive)
Airline Operating Code (AOC)
Body Type (narrow_body / wide_body)
"Clear All" option to reset filters
🔍 Search
Search by:
Flight Number
Origin
Destination
Works in combination with all filters