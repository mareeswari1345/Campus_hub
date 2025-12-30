import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { departments } from "@/data/events";

interface FilterSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedDepartment: string;
  setSelectedDepartment: (department: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

const FilterSection = ({
  searchQuery,
  setSearchQuery,
  selectedDepartment,
  setSelectedDepartment,
  selectedDate,
  setSelectedDate,
  onClearFilters,
  hasActiveFilters,
}: FilterSectionProps) => {
  return (
    <div className="filter-section animate-fade-in">
      <div className="filter-header">
        <SlidersHorizontal style={{ width: "1.25rem", height: "1.25rem", color: "var(--primary)" }} />
        <h2 className="filter-title">Filter Events</h2>
        {hasActiveFilters && (
          <button className="btn btn-ghost filter-clear" onClick={onClearFilters}>
            <X style={{ width: "1rem", height: "1rem" }} />
            Clear
          </button>
        )}
      </div>

      <div className="filter-grid">
        <div className="input-wrapper">
          <Search className="input-icon" style={{ width: "1rem", height: "1rem" }} />
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input input-with-icon"
          />
        </div>

        <div className="select-wrapper">
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="select"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <ChevronDown className="select-arrow" style={{ width: "1rem", height: "1rem" }} />
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="input"
        />
      </div>
    </div>
  );
};

export default FilterSection;
