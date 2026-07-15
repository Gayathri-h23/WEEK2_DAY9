type SearchBarProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  department: string;
  setDepartment: React.Dispatch<React.SetStateAction<string>>;
};

function SearchBar({
  search,
  setSearch,
  department,
  setDepartment,
}: SearchBarProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          flex-1
          border
          border-gray-300
          rounded-lg
          px-4
          py-2
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="
          border
          border-gray-300
          rounded-lg
          px-4
          py-2
          md:w-64
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      >
        <option value="">All Departments</option>
        <option value="Management">Management</option>
        <option value="Development">Development</option>
        <option value="Design">Design</option>
        <option value="Testing">Testing</option>
        <option value="DevOps">DevOps</option>
      </select>
    </div>
  );
}

export default SearchBar;
