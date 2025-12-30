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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { events } from "@/data/events";
import { toast } from "@/hooks/use-toast";

const departmentColors: Record<string, string> = {
  "Computer Science": "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "Electronics": "bg-purple-500/10 text-purple-600 border-purple-500/20",
  "Mechanical": "bg-orange-500/10 text-orange-600 border-orange-500/20",
  "Civil": "bg-green-500/10 text-green-600 border-green-500/20",
  "Management": "bg-rose-500/10 text-rose-600 border-rose-500/20",
  "Arts & Design": "bg-pink-500/10 text-pink-600 border-pink-500/20",
};

const eventGradients: Record<string, string> = {
  tech: "from-blue-600 to-indigo-700",
  robotics: "from-purple-600 to-violet-700",
  design: "from-pink-500 to-rose-600",
  cultural: "from-amber-500 to-orange-600",
  startup: "from-emerald-500 to-teal-600",
  engineering: "from-slate-600 to-zinc-700",
  automotive: "from-red-500 to-rose-600",
  hackathon: "from-cyan-500 to-blue-600",
};

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center animate-fade-in">
            <h2 className="text-2xl font-bold text-foreground mb-2">Event Not Found</h2>
            <p className="text-muted-foreground mb-4">The event you're looking for doesn't exist.</p>
            <Button onClick={() => navigate("/")} className="gradient-primary">
              Back to Events
            </Button>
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
  const gradient = eventGradients[event.image] || "from-primary to-primary/80";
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
      toast({
        title: "Link copied!",
        description: "Event link has been copied to clipboard.",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className={`relative bg-gradient-to-br ${gradient} overflow-hidden`}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtNi42MjcgMC0xMiA1LjM3My0xMiAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMi01LjM3My0xMi0xMi0xMnptMCAxOGMtMy4zMTQgMC02LTIuNjg2LTYtNnMyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNnoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30" />
          
          <div className="container relative py-12 md:py-20">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-6 text-white/80 hover:text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Button>

            <div className="max-w-3xl animate-fade-in-up">
              <Badge 
                variant="secondary" 
                className={`${departmentColors[event.department]} border backdrop-blur-sm font-medium mb-4`}
              >
                <Building2 className="h-3 w-3 mr-1" />
                {event.department}
              </Badge>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
                {event.title}
              </h1>
              
              <p className="text-lg text-white/80 mb-6">
                {event.shortDescription}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to={`/event/${event.id}/register`}>
                  <Button size="lg" className="bg-white text-foreground hover:bg-white/90 shadow-lg font-semibold">
                    Register Now
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={handleShare}
                  className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Details Section */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8 animate-fade-in-up">
                <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50">
                  <h2 className="text-xl font-bold text-foreground mb-4">About This Event</h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {event.fullDescription}
                  </p>
                </div>

                {/* Quick Info Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Date</p>
                      <p className="font-semibold text-foreground">{formattedDate}</p>
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Time</p>
                      <p className="font-semibold text-foreground">{event.time}</p>
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 flex items-start gap-4 sm:col-span-2">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Venue</p>
                      <p className="font-semibold text-foreground">{event.venue}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6 animate-slide-in-right">
                {/* Registration Card */}
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 sticky top-24">
                  <h3 className="font-bold text-foreground mb-4">Registration Status</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-foreground">{event.registrations}</p>
                        <p className="text-sm text-muted-foreground">Registered</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Capacity</span>
                        <span className="font-medium text-foreground">{event.capacity} spots</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full gradient-primary rounded-full transition-all duration-500"
                          style={{ width: `${registrationPercentage}%` }}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {spotsLeft} spots remaining
                      </p>
                    </div>

                    <Link to={`/event/${event.id}/register`} className="block">
                      <Button className="w-full gradient-primary shadow-soft hover:opacity-90 transition-opacity h-12 font-semibold">
                        Register Now
                      </Button>
                    </Link>
                  </div>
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
