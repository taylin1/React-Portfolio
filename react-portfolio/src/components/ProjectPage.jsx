import React from "react";
import ProjectPic from "../assets/ProjectPic.jpeg";
import DitherCard from "./DitherCard.jsx";

const projects = [
  {
    title: "Url-Shortener",
    meta: "Short links · Live demo",
    year: "2025",
    image: ProjectPic,
    link: "https://url-shortener-five-tan.vercel.app",
  },
  {
    title: "Digital Clock App",
    meta: "Time display · Live demo",
    year: "2025",
    image: ProjectPic,
    link: "https://lighthearted-gnome-6e12fd.netlify.app/",
  },
  {
    title: "Notes App",
    meta: "Notes · Live demo",
    year: "2025",
    image: ProjectPic,
    link: "https://notes-fh5dakc7k-taylin1s-projects.vercel.app",
  },
  {
    title: "Quiz Website",
    meta: "Quiz · Live demo",
    year: "2025",
    image: ProjectPic,
    link: "https://rococo-gnome-fc6e46.netlify.app/",
  },
  {
    title: "System Reservation",
    meta: "Reservations · Live demo",
    year: "2025",
    image: ProjectPic,
    link: "https://reservation-system-orcin.vercel.app/",
  },
  {
    title: "Front End Calculator",
    meta: "Calculator · Live demo",
    year: "2025",
    image: ProjectPic,
    link: "https://sensational-gumdrop-64bef4.netlify.app/",
  },
];

function ProjectsPage() {
  return (
    <section id="projects" className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-700 text-center mb-8">
          Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <DitherCard
              key={project.title}
              className="dc--fill"
              title={project.title}
              meta={project.meta}
              year={project.year}
              href={project.link}
              image={project.image}
              seed={index + 1}
            />
          ))}
        </div>

        <div className="project-card mt-10">
          <h3 className="text-xl md:text-2xl font-bold text-indigo-700 text-center mb-8">
            Qhakaza Art Collective — Multi-Platform Web Ecosystem
          </h3>
          <p className="font-bold">
            Co-engineered 3 interconnected web applications (38 pages) with a
            shared Supabase PostgreSQL backend, 200+ database RLS security
            rules, and tokenized invitations.
          </p>

          <div className="project-links">
            {/* Direct link to case study */}
            <a
              href="/case-study/case-study.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-case-study bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold"
            >
              View Full Case Study →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
