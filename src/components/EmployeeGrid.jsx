import React, { useMemo, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import { employees } from "../data/employees";

function EmployeeGrid() {
  const [search, setSearch] = useState("");

  console.log("Employees:", employees);

  const columnDefs = useMemo(
    () => [
      { headerName: "ID", field: "id", width: 80 },
      {
        headerName: "Name",
        valueGetter: params =>
          `${params.data.firstName} ${params.data.lastName}`,
        flex: 1,
      },
      { headerName: "Email", field: "email", flex: 1 },
      { headerName: "Department", field: "department", width: 140 },
      { headerName: "Position", field: "position", flex: 1 },
      {
        headerName: "Active",
        field: "isActive",
        width: 130,
        cellRenderer: params =>
          params.value ? "🟢 Active" : "🔴 Inactive",
      },
      { headerName: "Location", field: "location", width: 140 },
      { headerName: "Salary", field: "salary", width: 120 },
      { headerName: "Rating", field: "performanceRating", width: 120 },
      { headerName: "Projects", field: "projectsCompleted", width: 120 },
    ],
    []
  );

  const filtered = employees.filter((emp) =>
    `${emp.firstName} ${emp.lastName} ${emp.email} ${emp.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Dashboard</h2>

      <input
        type="text"
        placeholder="Search employees..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          width: "300px",
          border: "1px solid #ccc",
          marginBottom: "15px",
        }}
      />

      <div
        className="ag-theme-alpine"
        style={{ height: "500px", width: "250%" }}
      >
        <AgGridReact
          rowData={filtered}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={20}
          defaultColDef={{
            sortable: true,
            filter: true,
            resizable: true,
          }}
        />
      </div>
    </div>
  );
}

export default EmployeeGrid;
