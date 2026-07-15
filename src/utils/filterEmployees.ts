import type { Employee } from "../types/Employee";

export function filterEmployees(
  employees: Employee[],
  search: string,
  department: string
): Employee[] {
  return employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.role.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "" || employee.department === department;

    return matchesSearch && matchesDepartment;
  });
}