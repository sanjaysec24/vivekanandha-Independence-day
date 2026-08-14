export interface EventDetail {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface SchoolInfo {
  name: string;
  branch: string;
  tagline: string;
  eventYear: number;
  eventDate: string;
  eventTime: string;
  venue: string;
}

export interface StudentData {
  photoUrl: string;
  name: string;
  className: string;
  ticketId?: string;
  assignedDress?: string;
}
