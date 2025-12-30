import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import type { Event } from "@/data/events";

interface EventCardProps {
  event: Event;
  index: number;
}

const departmentBadgeClass: Record<string, string> = {
  "Computer Science": "badge-blue",
  "Electronics": "badge-purple",
  "Mechanical": "badge-orange",
  "Civil": "badge-green",
  "Management": "badge-rose",
  "Arts & Design": "badge-pink",
};

const eventGradientClass: Record<string, string> = {
  tech: "gradient-tech",
  robotics: "gradient-robotics",
  design: "gradient-design",
  cultural: "gradient-cultural",
  startup: "gradient-startup",
  engineering: "gradient-engineering",
  automotive: "gradient-automotive",
  hackathon: "gradient-hackathon",
};

const EventCard = ({ event, index }: EventCardProps) => {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const registrationPercentage = Math.round((event.registrations / event.capacity) * 100);
  const gradientClass = eventGradientClass[event.image] || "gradient-tech";
  const badgeClass = departmentBadgeClass[event.department] || "badge-blue";

  return (
    <div
      className="card event-card animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="event-card-header">
        <div className={`event-card-gradient ${gradientClass}`} />
        <div className="event-card-pattern" />
        <div className="event-card-badge">
          <span className={`badge ${badgeClass}`}>
            {event.department}
          </span>
        </div>
        <div className="event-card-fade" />
      </div>

      <div className="event-card-content">
        <h3 className="event-card-title line-clamp-1">{event.title}</h3>
        
        <p className="event-card-description line-clamp-2">
          {event.shortDescription}
        </p>

        <div className="event-card-meta">
          <div className="event-card-meta-item">
            <Calendar className="event-card-meta-icon" style={{ width: "1rem", height: "1rem" }} />
            <span>{formattedDate}</span>
          </div>
          <div className="event-card-meta-item">
            <MapPin className="event-card-meta-icon" style={{ width: "1rem", height: "1rem" }} />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
        </div>

        <div className="event-card-progress">
          <div className="event-card-progress-header">
            <span className="event-card-progress-label">
              <Users style={{ width: "0.875rem", height: "0.875rem" }} />
              {event.registrations} registered
            </span>
            <span style={{ color: "var(--muted-foreground)" }}>{registrationPercentage}% full</span>
          </div>
          <div className="event-card-progress-bar">
            <div 
              className="event-card-progress-fill"
              style={{ width: `${registrationPercentage}%` }}
            />
          </div>
        </div>

        <div className="event-card-actions">
          <Link to={`/event/${event.id}`} style={{ flex: 1 }}>
            <button className="btn btn-outline" style={{ width: "100%" }}>
              View Details
              <ArrowRight style={{ width: "1rem", height: "1rem" }} />
            </button>
          </Link>
          <Link to={`/event/${event.id}/register`}>
            <button className="btn btn-primary">
              Register
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
