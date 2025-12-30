import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Share2,
  Building2 
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { events } from "@/data/events";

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

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="page">
        <Header />
        <main className="main" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div className="animate-fade-in" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Event Not Found</h2>
            <p style={{ color: "var(--muted-foreground)", marginBottom: "1rem" }}>The event you're looking for doesn't exist.</p>
            <button onClick={() => navigate("/")} className="btn btn-primary">
              Back to Events
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const registrationPercentage = Math.round((event.registrations / event.capacity) * 100);
  const gradientClass = eventGradientClass[event.image] || "gradient-tech";
  const badgeClass = departmentBadgeClass[event.department] || "badge-blue";
  const spotsLeft = event.capacity - event.registrations;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.shortDescription,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <section className={`event-hero ${gradientClass}`}>
          <div className="event-card-pattern" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />
          
          <div className="container event-hero-content">
            <button
              className="btn btn-ghost event-hero-back"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft style={{ width: "1rem", height: "1rem" }} />
              Back to Events
            </button>

            <div className="animate-fade-in-up" style={{ maxWidth: "48rem" }}>
              <div className="event-hero-badge">
                <span className={`badge ${badgeClass}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                  <Building2 style={{ width: "0.75rem", height: "0.75rem" }} />
                  {event.department}
                </span>
              </div>
              
              <h1 className="event-hero-title">{event.title}</h1>
              
              <p className="event-hero-description">{event.shortDescription}</p>

              <div className="event-hero-actions">
                <Link to={`/event/${event.id}/register`}>
                  <button className="btn btn-white btn-lg">
                    Register Now
                  </button>
                </Link>
                <button 
                  className="btn btn-outline btn-lg"
                  onClick={handleShare}
                  style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}
                >
                  <Share2 style={{ width: "1rem", height: "1rem" }} />
                  Share
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="event-details-section">
          <div className="container">
            <div className="event-details-grid">
              <div className="event-details-main animate-fade-in-up">
                <div className="card event-about">
                  <h2 className="event-about-title">About This Event</h2>
                  <p className="event-about-text">{event.fullDescription}</p>
                </div>

                <div className="event-info-grid">
                  <div className="card event-info-card">
                    <div className="event-info-icon">
                      <Calendar />
                    </div>
                    <div>
                      <p className="event-info-label">Date</p>
                      <p className="event-info-value">{formattedDate}</p>
                    </div>
                  </div>

                  <div className="card event-info-card">
                    <div className="event-info-icon">
                      <Clock />
                    </div>
                    <div>
                      <p className="event-info-label">Time</p>
                      <p className="event-info-value">{event.time}</p>
                    </div>
                  </div>

                  <div className="card event-info-card full-width">
                    <div className="event-info-icon">
                      <MapPin />
                    </div>
                    <div>
                      <p className="event-info-label">Venue</p>
                      <p className="event-info-value">{event.venue}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="registration-sidebar animate-slide-in-right">
                <div className="card registration-card">
                  <h3 className="registration-card-title">Registration Status</h3>
                  
                  <div className="registration-stats">
                    <div className="registration-stats-icon">
                      <Users />
                    </div>
                    <div>
                      <p className="registration-stats-number">{event.registrations}</p>
                      <p className="registration-stats-label">Registered</p>
                    </div>
                  </div>

                  <div className="registration-progress">
                    <div className="registration-progress-header">
                      <span className="registration-progress-label">Capacity</span>
                      <span className="registration-progress-value">{event.capacity} spots</span>
                    </div>
                    <div className="registration-progress-bar">
                      <div 
                        className="registration-progress-fill"
                        style={{ width: `${registrationPercentage}%` }}
                      />
                    </div>
                    <p className="registration-spots">{spotsLeft} spots remaining</p>
                  </div>

                  <Link to={`/event/${event.id}/register`}>
                    <button className="btn btn-primary" style={{ width: "100%", height: "3rem", fontWeight: 600 }}>
                      Register Now
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default EventDetails;
