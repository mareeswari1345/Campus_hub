import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import type { Event } from "@/data/events";

interface EventCardProps {
  event: Event;
  index: number;
}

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

const EventCard = ({ event, index }: EventCardProps) => {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const registrationPercentage = Math.round((event.registrations / event.capacity) * 100);
  const gradient = eventGradients[event.image] || "from-primary to-primary/80";

  return (
    <div
      className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image/Gradient Header */}
      <div className={`relative h-40 bg-gradient-to-br ${gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtNi42MjcgMC0xMiA1LjM3My0xMiAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMi01LjM3My0xMi0xMi0xMnptMCAxOGMtMy4zMTQgMC02LTIuNjg2LTYtNnMyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNnoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30" />
        <div className="absolute top-4 left-4">
          <Badge 
            variant="secondary" 
            className={`${departmentColors[event.department]} border backdrop-blur-sm font-medium`}
          >
            {event.department}
          </Badge>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5 pt-0 -mt-4 relative">
        <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
          {event.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {event.shortDescription}
        </p>

        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 text-primary/70" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary/70" />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
        </div>

        {/* Registration Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-muted-foreground flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {event.registrations} registered
            </span>
            <span className="text-muted-foreground">{registrationPercentage}% full</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full gradient-primary rounded-full transition-all duration-500"
              style={{ width: `${registrationPercentage}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link to={`/event/${event.id}`} className="flex-1">
            <Button 
              variant="outline" 
              className="w-full group/btn hover:border-primary hover:text-primary"
            >
              View Details
              <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </Link>
          <Link to={`/event/${event.id}/register`}>
            <Button className="gradient-primary shadow-soft hover:opacity-90 transition-opacity">
              Register
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
