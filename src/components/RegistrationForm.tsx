import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, ArrowLeft, User, Hash, Building2, Mail, ChevronDown } from "lucide-react";
import { departments } from "@/data/events";
import type { Event } from "@/data/events";

interface RegistrationFormProps {
  event: Event;
}

const RegistrationForm = ({ event }: RegistrationFormProps) => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    registerNumber: "",
    department: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.registerNumber.trim()) {
      newErrors.registerNumber = "Register number is required";
    }
    if (!formData.department) {
      newErrors.department = "Department is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="success-container animate-scale-in">
        <div className="success-content">
          <div className="success-icon">
            <CheckCircle2 />
          </div>
          <h2 className="success-title">Registration Successful!</h2>
          <p className="success-text">
            You have successfully registered for <strong>{event.title}</strong>. 
            A confirmation email has been sent to {formData.email}.
          </p>
          <div className="success-actions">
            <button 
              className="btn btn-outline"
              onClick={() => navigate(`/event/${event.id}`)}
            >
              View Event
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => navigate("/")}
            >
              Browse More Events
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-form-container animate-fade-in-up">
      <button
        className="btn btn-ghost"
        onClick={() => navigate(-1)}
        style={{ marginBottom: "1.5rem" }}
      >
        <ArrowLeft style={{ width: "1rem", height: "1rem" }} />
        Back
      </button>

      <div className="card registration-form-card">
        <div className="registration-form-header">
          <h2 className="registration-form-title">Register for Event</h2>
          <p className="registration-form-subtitle">{event.title}</p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label className="form-label">
              <User />
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`input ${errors.name ? "input-error" : ""}`}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Hash />
              Register Number
            </label>
            <input
              type="text"
              placeholder="e.g., 2021CS001"
              value={formData.registerNumber}
              onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
              className={`input ${errors.registerNumber ? "input-error" : ""}`}
            />
            {errors.registerNumber && <p className="form-error">{errors.registerNumber}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Building2 />
              Department
            </label>
            <div className="select-wrapper">
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className={`select ${errors.department ? "input-error" : ""}`}
              >
                <option value="">Select your department</option>
                {departments.filter(d => d !== "All Departments").map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              <ChevronDown className="select-arrow" style={{ width: "1rem", height: "1rem" }} />
            </div>
            {errors.department && <p className="form-error">{errors.department}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Mail />
              Email Address
            </label>
            <input
              type="email"
              placeholder="your.email@college.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`input ${errors.email ? "input-error" : ""}`}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <button type="submit" className="btn btn-primary form-submit">
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
