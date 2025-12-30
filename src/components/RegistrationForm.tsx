import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, ArrowLeft, User, Hash, Building2, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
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
      <div className="min-h-[60vh] flex items-center justify-center animate-scale-in">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 shadow-soft">
            <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Registration Successful!
          </h2>
          <p className="text-muted-foreground mb-6">
            You have successfully registered for <span className="font-semibold text-foreground">{event.title}</span>. 
            A confirmation email has been sent to {formData.email}.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button 
              variant="outline" 
              onClick={() => navigate(`/event/${event.id}`)}
              className="hover:border-primary hover:text-primary"
            >
              View Event
            </Button>
            <Button 
              onClick={() => navigate("/")} 
              className="gradient-primary shadow-soft"
            >
              Browse More Events
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto animate-fade-in-up">
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-6 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-1">Register for Event</h2>
          <p className="text-muted-foreground">{event.title}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              Full Name
            </Label>
            <Input
              id="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`bg-background ${errors.name ? "border-destructive" : "border-border"} focus:border-primary`}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="registerNumber" className="text-foreground flex items-center gap-2">
              <Hash className="h-4 w-4 text-muted-foreground" />
              Register Number
            </Label>
            <Input
              id="registerNumber"
              placeholder="e.g., 2021CS001"
              value={formData.registerNumber}
              onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
              className={`bg-background ${errors.registerNumber ? "border-destructive" : "border-border"} focus:border-primary`}
            />
            {errors.registerNumber && <p className="text-xs text-destructive">{errors.registerNumber}</p>}
          </div>

          <div className="space-y-2">
            <Label className="text-foreground flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              Department
            </Label>
            <Select 
              value={formData.department} 
              onValueChange={(value) => setFormData({ ...formData, department: value })}
            >
              <SelectTrigger className={`bg-background ${errors.department ? "border-destructive" : "border-border"} focus:border-primary`}>
                <SelectValue placeholder="Select your department" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {departments.filter(d => d !== "All Departments").map((dept) => (
                  <SelectItem key={dept} value={dept} className="focus:bg-muted">
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.department && <p className="text-xs text-destructive">{errors.department}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@college.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`bg-background ${errors.email ? "border-destructive" : "border-border"} focus:border-primary`}
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <Button 
            type="submit" 
            className="w-full gradient-primary shadow-soft hover:opacity-90 transition-opacity h-12 text-base font-semibold"
          >
            Complete Registration
          </Button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
