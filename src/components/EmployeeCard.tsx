import type { Employee } from "../types/Employee";

type EmployeeCardProps = {
  employee: Employee;
};

function EmployeeCard({ employee }: EmployeeCardProps) {
  return (
    <div
      className="
        bg-white
        rounded-xl
        shadow-lg
        hover:shadow-2xl
        hover:scale-105
        transition-all
        duration-300
        p-6
        text-center
      "
    >
      <img
        src={employee.image}
        alt={employee.name}
        className="
          w-24
          h-24
          rounded-full
          object-cover
          mx-auto
          border-4
          border-blue-500
        "
      />

      <h2 className="text-xl font-bold text-gray-800 mt-4">
        {employee.name}
      </h2>

      <p className="text-gray-600 mt-2">
        {employee.role}
      </p>

      <p className="mt-3 inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
        {employee.department}
      </p>
    </div>
  );
}

export default EmployeeCard;