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
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
                About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CampusHub</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                CampusHub is your one-stop platform for discovering and participating in college events. 
                We connect students with opportunities to learn, grow, and create lasting memories.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="bg-card rounded-2xl p-6 text-center shadow-card border border-border/50 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-soft">
                    <stat.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border/50 animate-fade-in">
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We believe that college life is about more than just academics. It's about discovering 
                  your passions, building connections, and developing skills that will serve you throughout 
                  your career. CampusHub makes it easy to find and join events that match your interests.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're into technology, arts, sports, or entrepreneurship, there's something 
                  for everyone. Our platform streamlines event discovery and registration, so you can 
                  focus on what matters most – participating and having fun.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
