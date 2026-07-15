import EmployeeCard from "./EmployeeCard";
import type { Employee } from "../types/Employee";

type EmployeeListProps = {
  employees: Employee[];
};

function EmployeeList({ employees }: EmployeeListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
        />
      ))}
    </div>
  );
}

export default EmployeeList;