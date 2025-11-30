import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, User } from "lucide-react";

export type NoticeCategory = "event" | "announcement" | "class-change" | "assignment" | "project";

interface NoticeCardProps {
  title: string;
  description: string;
  category: NoticeCategory;
  date: string;
  author: string;
  time?: string;
}

const categoryConfig: Record<NoticeCategory, { label: string; colorClass: string }> = {
  event: { label: "Event", colorClass: "bg-event text-event-foreground" },
  announcement: { label: "Announcement", colorClass: "bg-announcement text-announcement-foreground" },
  "class-change": { label: "Class Change", colorClass: "bg-class-change text-class-change-foreground" },
  assignment: { label: "Assignment", colorClass: "bg-assignment text-assignment-foreground" },
  project: { label: "Project", colorClass: "bg-project text-project-foreground" },
};

export const NoticeCard = ({ title, description, category, date, author, time }: NoticeCardProps) => {
  const config = categoryConfig[category];

  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30">
      <div className="flex items-start justify-between mb-3">
        <Badge className={`${config.colorClass} font-medium`}>
          {config.label}
        </Badge>
      </div>
      
      <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground mb-4 line-clamp-2">{description}</p>
      
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          <span>{date}</span>
        </div>
        {time && (
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{time}</span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <User className="w-4 h-4" />
          <span>{author}</span>
        </div>
      </div>
    </Card>
  );
};
