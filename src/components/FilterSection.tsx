import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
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
    <div className="bg-card rounded-2xl p-5 shadow-card border border-border/50 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="h-5 w-5 text-primary" />
        <h2 className="font-semibold text-foreground">Filter Events</h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="ml-auto text-muted-foreground hover:text-foreground h-8"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background border-border focus:border-primary"
          />
        </div>

        {/* Department Filter */}
        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
          <SelectTrigger className="bg-background border-border focus:border-primary">
            <SelectValue placeholder="Select Department" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept} className="focus:bg-muted">
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date Filter */}
        <Input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="bg-background border-border focus:border-primary"
        />
      </div>
    </div>
  );
};

export default FilterSection;
