import { GraduationCap, Users, Calendar, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const stats = [
  { icon: Calendar, value: "50+", label: "Events Annually" },
  { icon: Users, value: "5,000+", label: "Participants" },
  { icon: Award, value: "15+", label: "Departments" },
  { icon: GraduationCap, value: "10+", label: "Years Active" },
];

const About = () => {
  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <section className="about-hero">
          <div className="container">
            <div className="about-hero-content animate-fade-in-up">
              <h1 className="about-title">
                About <span className="about-title-gradient">CampusHub</span>
              </h1>
              <p className="about-description">
                CampusHub is your one-stop platform for discovering and participating in college events. 
                We connect students with opportunities to learn, grow, and create lasting memories.
              </p>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="card stat-card animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="stat-icon">
                    <stat.icon />
                  </div>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mission-section">
          <div className="container">
            <div className="card mission-card animate-fade-in">
              <h2 className="mission-title">Our Mission</h2>
              <p className="mission-text">
                We believe that college life is about more than just academics. It's about discovering 
                your passions, building connections, and developing skills that will serve you throughout 
                your career. CampusHub makes it easy to find and join events that match your interests.
              </p>
              <p className="mission-text">
                Whether you're into technology, arts, sports, or entrepreneurship, there's something 
                for everyone. Our platform streamlines event discovery and registration, so you can 
                focus on what matters most – participating and having fun.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
