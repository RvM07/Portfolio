import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { FiExternalLink } from "react-icons/fi";
import { ImGithub } from "react-icons/im";

const projects = [
  {
    num: "01",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with product catalog, cart system, user authentication, and payment integration. Built with a focus on performance and user experience.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    live: "#",
  },
  {
    num: "02",
    title: "Portfolio Website",
    description:
      "A creative portfolio website featuring 3D tilt effects, scroll-triggered animations, and a modern dark aesthetic. Designed to showcase skills and projects.",
    tags: ["React", "GSAP", "Tailwind CSS", "Vite"],
    github: "https://github.com/RvM07/Portfolio",
    live: "https://rvm07.github.io/Portfolio/",
  },
  {
    num: "03",
    title: "Real-Time Chat App",
    description:
      "A real-time messaging application with WebSocket support, user presence indicators, typing status, and message history. Clean and responsive UI.",
    tags: ["React", "Socket.io", "Express", "PostgreSQL"],
    github: "#",
    live: "#",
  },
  {
    num: "04",
    title: "Task Management Dashboard",
    description:
      "A Kanban-style task management tool with drag-and-drop, project boards, team collaboration features, and progress analytics.",
    tags: ["React", "Node.js", "MySQL", "Chart.js"],
    github: "#",
    live: "#",
  },
];

const ProjectsPage = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(".project-card", {
      y: 80,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".projects-grid",
        start: "top 80%",
      },
    });
  });

  return (
    <div id="section-projects" className="bg-white text-black">
      {/* Hero Card — same template as Page3 "What I do" */}
      <div className="text-center text-white p-4 sm:p-6 md:p-8 h-screen">
        <div className="relative shadow-xl overflow-hidden shadow-gray-700 bg-black h-full w-full rounded-[30px] sm:rounded-[50px]">
          <h1 className="text-[14vw] font-[Impact] uppercase absolute left-8 sm:left-16 bottom-0 font-bold tracking-normal text-orange-500">
            Projects
          </h1>
        </div>
      </div>

      {/* Projects Grid — white bg */}
      <div className="bg-white text-center text-black px-6 sm:px-10 md:px-20 lg:px-32 py-16 sm:py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project) => (
              <div key={project.num} className="project-card-light">
                <div className="card-shine-light"></div>
                <div className="card-content">
                  <span className="card-number-light">{project.num}</span>

                  <h3 className="text-xl sm:text-2xl font-[Poppins] font-bold mb-3 pr-16 text-black">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 font-[Poppins] text-sm sm:text-base leading-relaxed mb-5 text-left">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag-light">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/5 border border-black/10 text-sm font-[Poppins] font-medium text-gray-600 hover:text-black hover:border-black/30 transition-all duration-300"
                    >
                      <ImGithub /> Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/20 text-sm font-[Poppins] font-medium text-orange-600 hover:text-orange-500 hover:border-orange-500/40 transition-all duration-300"
                    >
                      <FiExternalLink /> Live
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
