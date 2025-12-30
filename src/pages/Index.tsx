import { useState, useMemo } from "react";
import { Sparkles, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import FilterSection from "@/components/FilterSection";
import { events } from "@/data/events";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedDate, setSelectedDate] = useState("");

  const hasActiveFilters = searchQuery !== "" || selectedDepartment !== "All Departments" || selectedDate !== "";

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDepartment =
        selectedDepartment === "All Departments" || event.department === selectedDepartment;

      const matchesDate = selectedDate === "" || event.date === selectedDate;

      return matchesSearch && matchesDepartment && matchesDate;
    });
  }, [searchQuery, selectedDepartment, selectedDate]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDepartment("All Departments");
    setSelectedDate("");
  };

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <section className="hero">
          <div className="hero-pattern" />
          
          <div className="container">
            <div className="hero-content animate-fade-in-up">
              <div className="hero-badge">
                <Sparkles style={{ width: "1rem", height: "1rem" }} />
                <span>Spring Semester 2025</span>
              </div>
              
              <h1 className="hero-title">
                Discover & Join
                <span className="hero-title-gradient">College Events</span>
              </h1>
              
              <p className="hero-description">
                Explore workshops, hackathons, cultural fests, and more. 
                Connect with your community and create unforgettable memories.
              </p>
            </div>
          </div>
        </section>

        <section className="events-section">
          <div className="container">
            <FilterSection
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedDepartment={selectedDepartment}
              setSelectedDepartment={setSelectedDepartment}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              onClearFilters={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />

            <div style={{ marginTop: "2rem" }}>
              <div className="events-header">
                <div className="events-title">
                  <Calendar style={{ width: "1.25rem", height: "1.25rem", color: "var(--primary)" }} />
                  <h2>{hasActiveFilters ? "Filtered Events" : "Upcoming Events"}</h2>
                </div>
                <span className="events-count">
                  {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""} found
                </span>
              </div>

              {filteredEvents.length > 0 ? (
                <div className="events-grid">
                  {filteredEvents.map((event, index) => (
                    <EventCard key={event.id} event={event} index={index} />
                  ))}
                </div>
              ) : (
                <div className="empty-state animate-fade-in">
                  <div className="empty-state-icon">
                    <Calendar style={{ width: "2rem", height: "2rem", color: "var(--muted-foreground)" }} />
                  </div>
                  <h3 className="empty-state-title">No events found</h3>
                  <p className="empty-state-text">
                    Try adjusting your filters or search query
                  </p>
                  <button onClick={clearFilters} className="empty-state-link">
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
