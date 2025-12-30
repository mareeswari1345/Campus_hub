import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegistrationForm from "@/components/RegistrationForm";
import { events } from "@/data/events";

const Register = () => {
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

  return (
    <div className="page">
      <Header />
      
      <main className="main" style={{ padding: "2rem 0 3rem" }}>
        <div className="container">
          <RegistrationForm event={event} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Register;
