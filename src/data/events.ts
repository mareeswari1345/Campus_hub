export interface Event {
  id: string;
  title: string;
  department: string;
  date: string;
  time: string;
  venue: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  registrations: number;
  capacity: number;
}

export const departments = [
  "All Departments",
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Management",
  "Arts & Design",
] as const;

export const events: Event[] = [
  {
    id: "1",
    title: "TechFest 2025",
    department: "Computer Science",
    date: "2025-01-15",
    time: "10:00 AM - 5:00 PM",
    venue: "Main Auditorium, Block A",
    shortDescription: "Annual technology festival featuring coding competitions, hackathons, and tech talks.",
    fullDescription: "Join us for the biggest tech event of the year! TechFest 2025 brings together brilliant minds from across the college for an exciting day of innovation and creativity. Participate in coding challenges, attend workshops on AI and machine learning, network with industry professionals, and showcase your projects. Cash prizes worth ₹50,000 to be won!",
    image: "tech",
    registrations: 245,
    capacity: 500,
  },
  {
    id: "2",
    title: "RoboWars Championship",
    department: "Electronics",
    date: "2025-01-20",
    time: "9:00 AM - 6:00 PM",
    venue: "Sports Complex, Ground Floor",
    shortDescription: "Battle of robots! Design, build, and compete in the ultimate robotics showdown.",
    fullDescription: "RoboWars is back with bigger and better challenges! Teams will compete in multiple categories including sumo bots, line followers, and combat robots. Registration includes workshop access where you'll learn from experts. Top 3 teams receive internship opportunities with leading robotics companies.",
    image: "robotics",
    registrations: 89,
    capacity: 150,
  },
  {
    id: "3",
    title: "Design Thinking Workshop",
    department: "Arts & Design",
    date: "2025-01-25",
    time: "2:00 PM - 5:00 PM",
    venue: "Seminar Hall 3, Block C",
    shortDescription: "Learn human-centered design principles from industry experts.",
    fullDescription: "This hands-on workshop will introduce you to the design thinking methodology used by top companies like Apple and Google. You'll work on real problems, prototype solutions, and learn to think like a designer. Perfect for students from all departments looking to enhance their creative problem-solving skills.",
    image: "design",
    registrations: 56,
    capacity: 80,
  },
  {
    id: "4",
    title: "Annual Cultural Night",
    department: "Arts & Design",
    date: "2025-02-01",
    time: "6:00 PM - 10:00 PM",
    venue: "Open Air Theatre",
    shortDescription: "A spectacular evening of music, dance, and theatrical performances.",
    fullDescription: "Experience the vibrant culture of our college at the Annual Cultural Night! Watch mesmerizing dance performances, soulful music, stand-up comedy, and dramatic plays. Food stalls from local vendors will be available. Bring your friends and family for an unforgettable evening under the stars.",
    image: "cultural",
    registrations: 412,
    capacity: 1000,
  },
  {
    id: "5",
    title: "Startup Summit 2025",
    department: "Management",
    date: "2025-02-10",
    time: "9:00 AM - 4:00 PM",
    venue: "Conference Hall, Block B",
    shortDescription: "Connect with successful entrepreneurs and pitch your startup ideas.",
    fullDescription: "The Startup Summit brings together aspiring entrepreneurs, investors, and successful founders. Attend keynote sessions, participate in the pitch competition for seed funding, and network with venture capitalists. Selected ideas will receive mentorship and potential investment opportunities.",
    image: "startup",
    registrations: 178,
    capacity: 300,
  },
  {
    id: "6",
    title: "Bridge Building Competition",
    department: "Civil",
    date: "2025-02-15",
    time: "10:00 AM - 3:00 PM",
    venue: "Civil Engineering Lab",
    shortDescription: "Test your structural engineering skills by building the strongest bridge.",
    fullDescription: "Put your engineering knowledge to the test! Teams will design and construct bridges using limited materials, and the structures will be tested for load-bearing capacity. Learn about structural analysis, material properties, and efficient design principles while competing for exciting prizes.",
    image: "engineering",
    registrations: 45,
    capacity: 100,
  },
  {
    id: "7",
    title: "AutoExpo 2025",
    department: "Mechanical",
    date: "2025-02-20",
    time: "9:00 AM - 5:00 PM",
    venue: "Mechanical Workshop, Ground Floor",
    shortDescription: "Exhibition of student-built vehicles and automotive innovations.",
    fullDescription: "AutoExpo showcases the best of mechanical engineering innovation. See student-built go-karts, electric vehicles, and innovative automotive projects. Industry experts will evaluate projects and offer feedback. Winners receive sponsored trips to major auto shows.",
    image: "automotive",
    registrations: 67,
    capacity: 120,
  },
  {
    id: "8",
    title: "Hackathon: Code for Change",
    department: "Computer Science",
    date: "2025-02-25",
    time: "8:00 AM - 8:00 PM",
    venue: "Computer Lab 1 & 2, Block D",
    shortDescription: "24-hour coding marathon to build solutions for social good.",
    fullDescription: "Code for Change is a hackathon focused on building technology solutions for social impact. Work in teams to develop apps, websites, or tools that address real community problems. Mentors from leading tech companies will guide participants. Top projects will be implemented by partnering NGOs.",
    image: "hackathon",
    registrations: 156,
    capacity: 200,
  },
];
