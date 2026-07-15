import { useState } from "react";
import SearchBar from "./components/SearchBar";
import EmployeeList from "./components/EmployeeList";
import employees from "./data/Employees";
import { filterEmployees } from "./utils/filterEmployees";

function App() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  const filteredEmployees = filterEmployees(
    employees,
    search,
    department
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Employee Directory
        </h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
          department={department}
          setDepartment={setDepartment}
        />

        <p className="text-gray-600 mb-4">
          Showing <span className="font-semibold">{filteredEmployees.length}</span> employee(s)
        </p>

        <EmployeeList employees={filteredEmployees} />
      </div>
    </div>
  );
}

export default App;