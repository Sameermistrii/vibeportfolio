import desktopImg from './desktop.png';
import unisinImg from './unisin.png';
import slothImg from './sloth.png';
import mindmateImg from './mindmate.png';

export interface Project {
  id: number;
  title: string;
  description: string;
  url: string;
  image: string;
  tags: string[];
}

/**
 * ADDING NEW PROJECTS:
 * 1. Add a new object to the array below.
 * 2. Ensure 'id' is unique (increment from the last one).
 * 3. 'image' must be an imported asset (import ... from './file.png') or an absolute https URL.
 * 4. 'tags' will be automatically formatted with underscores in the UI.
 */
export const projects: Project[] = [
  {
    id: 1,
    title: "MacOS Desktop Portfolio",
    description: "A fully functional MacOS-style desktop environment built with React, featuring draggable windows, a dock, and system apps.",
    url: "https://mydesktop-eight.vercel.app/",
    image: desktopImg,
    tags: ["React", "Tailwind", "Framer Motion", "Desktop UI"]
  },
  {
    id: 2,
    title: "Unisin Music",
    description: "A high-performance music streaming platform similar to Spotify, allowing users to upload, manage, and stream tracks.",
    url: "https://www.unisin.in/",
    image: unisinImg,
    tags: ["Next.js", "Firebase", "Web Audio API", "Streaming"]
  },
  {
    id: 3,
    title: "Slothmind AI",
    description: "An advanced AI interface platform leveraging LLMs like Claude and ChatGPT to provide a seamless conversational experience.",
    url: "https://www.slothmind.in/",
    image: slothImg,
    tags: ["AI", "LLM", "React", "API Integration"]
  },
  {
    id: 4,
    title: "Mindmate",
    description: "An empathetic AI companion for mental health, providing support, reflection tools, and a safe space for emotional well-being.",
    url: "https://mindmate.org.in/",
    image: mindmateImg,
    tags: ["HealthTech", "AI", "UX Design", "Mental Health"]
  }
];
