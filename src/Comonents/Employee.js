import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import data from "../data/data";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

// 🔥 Register modules
ModuleRegistry.registerModules([AllCommunityModule]);

export default function Employee() {
  const rowData = data?.employees || [];

  const columnDefs = useMemo(() => [
    { headerName: "ID", field: "id", sortable: true, filter: true },
    { headerName: "First Name", field: "firstName", sortable: true, filter: true },
    { headerName: "Last Name", field: "lastName", sortable: true, filter: true },
    { headerName: "Email", field: "email", flex: 1 },
    { headerName: "Department", field: "department" },
    { headerName: "Position", field: "position" },
    { headerName: "Salary", field: "salary", sortable: true },
    { headerName: "Location", field: "location" },
    { headerName: "Active", field: "isActive" }
  ], []);

  return (
    <div className="ag-theme-alpine" style={{ height: "600px", width: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        pagination={true}
        paginationPageSize={5}
      />
    </div>
  );
}
