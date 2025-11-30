import { useState } from "react";
import { NoticeCard, NoticeCategory } from "@/components/NoticeCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Bell, BookOpen, Briefcase, AlertCircle, Download, Smartphone } from "lucide-react";
import heroImage from "@/assets/hero-notice-board.jpg";
import { useNavigate } from "react-router-dom";

const categories: { id: NoticeCategory | "all"; label: string; icon: any }[] = [
  { id: "all", label: "All", icon: Calendar },
  { id: "event", label: "Events", icon: Calendar },
  { id: "announcement", label: "Announcements", icon: Bell },
  { id: "class-change", label: "Class Changes", icon: AlertCircle },
  { id: "assignment", label: "Assignments", icon: BookOpen },
  { id: "project", label: "Projects", icon: Briefcase },
];

const sampleNotices = [
  {
    id: 1,
    title: "Spring Festival Planning Meeting",
    description: "Join us for the planning meeting of the annual spring festival. All student organizations are invited to participate and share their ideas.",
    category: "event" as NoticeCategory,
    date: "March 15, 2024",
    time: "3:00 PM",
    author: "Student Council",
  },
  {
    id: 2,
    title: "Midterm Exam Schedule Released",
    description: "The midterm examination schedule for all departments has been published. Please check your respective portals for detailed timings.",
    category: "announcement" as NoticeCategory,
    date: "March 10, 2024",
    author: "Academic Office",
  },
  {
    id: 3,
    title: "CS301 Lecture Room Changed",
    description: "Computer Science 301 lecture has been moved from Room 204 to Auditorium B due to increased enrollment.",
    category: "class-change" as NoticeCategory,
    date: "March 12, 2024",
    author: "Prof. Johnson",
  },
  {
    id: 4,
    title: "Research Paper Due Date Extended",
    description: "The deadline for submitting research papers for ENG201 has been extended to March 25th. Please ensure proper citations and formatting.",
    category: "assignment" as NoticeCategory,
    date: "March 8, 2024",
    author: "Prof. Martinez",
  },
  {
    id: 5,
    title: "Final Year Project Presentations",
    description: "Final year students must register for their project presentation slots by March 20th. Presentations will be held in the Innovation Lab.",
    category: "project" as NoticeCategory,
    date: "March 18, 2024",
    time: "9:00 AM",
    author: "Department Head",
  },
  {
    id: 6,
    title: "Guest Lecture: AI in Healthcare",
    description: "Dr. Sarah Chen will present on the applications of artificial intelligence in modern healthcare. Open to all students and faculty.",
    category: "event" as NoticeCategory,
    date: "March 22, 2024",
    time: "2:00 PM",
    author: "CS Department",
  },
];

const Index = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<NoticeCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotices = sampleNotices.filter((notice) => {
    const matchesCategory = selectedCategory === "all" || notice.category === selectedCategory;
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-accent text-primary-foreground overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Campus Notice Board
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
              Stay informed about events, announcements, class changes, assignments, and projects - all in one place
            </p>
            <div className="relative max-w-2xl mx-auto mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="search"
                placeholder="Search notices..."
                className="pl-12 py-6 text-lg bg-card border-0 shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/install')}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/30"
              >
                <Download className="w-4 h-4 mr-2" />
                Install App
              </Button>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/install')}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/30"
              >
                <Smartphone className="w-4 h-4 mr-2" />
                Get Notifications
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b bg-card sticky top-0 z-20 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className="gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notices Grid */}
      <section className="container mx-auto px-4 py-12">
        {filteredNotices.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">No notices found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((notice) => (
              <NoticeCard key={notice.id} {...notice} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
