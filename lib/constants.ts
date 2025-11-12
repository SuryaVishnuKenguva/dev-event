// constants.ts

export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;   // e.g., "2025-11-07"
  time: string;   // e.g., "09:00 AM"
};

// Curated list of upcoming/popular events
// Images are stored under public/images folder
export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "Next.js World Conference",
    slug: "nextjs-world-conference",
    location: "New York, USA",
    date: "2025-12-10",
    time: "10:30 AM",
  },
  {
    image: "/images/event3.png",
    title: "JavaScript Global Meetup",
    slug: "javascript-global-meetup",
    location: "London, UK",
    date: "2026-01-15",
    time: "11:00 AM",
  },
  {
    image: "/images/event4.png",
    title: "NodeConf Europe",
    slug: "nodeconf-europe",
    location: "Dublin, Ireland",
    date: "2026-02-21",
    time: "09:30 AM",
  },
  {
    image: "/images/event5.png",
    title: "Frontend Masters Live",
    slug: "frontend-masters-live",
    location: "Berlin, Germany",
    date: "2026-03-10",
    time: "08:45 AM",
  },
  {
    image: "/images/event6.png",
    title: "Full Stack Developer Expo",
    slug: "fullstack-developer-expo",
    location: "Bangalore, India",
    date: "2026-04-05",
    time: "09:15 AM",
  },
];
