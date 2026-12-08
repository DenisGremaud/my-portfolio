import { FC } from "react";
import Link from "next/link";
import { Code2, ExternalLink, FileVideo, Files } from "lucide-react";
import { ProjectCardProps } from "app/types/types";

const truncateText = (text: string, maxLength: number) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

const ProjectCard: FC<ProjectCardProps> = ({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  vidUrl,
  imageUrl,
  driveUrl,
}) => {
  return (
    <div className="group h-full rounded-lg border bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 p-6 transition-all hover:border-neutral-400 dark:hover:border-neutral-500">
      <div className="flex h-full flex-col gap-4">
        {/* Image */}
        {imageUrl && (
          <div className="relative w-full overflow-hidden rounded-lg">
            <img
              src={imageUrl}
              alt={`${title} preview`}
              className="w-full object-contain transition-transform group-hover:scale-105"
            />
          </div>
        )}
        {/* Title */}
        <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          {title}
        </h3>

        {/* Description */}
        <p className="text-neutral-700 dark:text-neutral-300">
          {truncateText(description, 120)}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-sm rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-2">
          {githubUrl && (
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-accent transition-colors"
            >
              <Code2 size={20} />
              <span>Code</span>
            </Link>
          )}
          {liveUrl && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-accent transition-colors"
            >
              <ExternalLink size={20} />
              <span>Live Demo</span>
            </Link>
          )}
          {vidUrl && (
            <Link
              href={vidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-accent transition-colors"
            >
              <FileVideo size={20} />
              <span>Video</span>
            </Link>
          )}
          {driveUrl && (
            <Link
              href={driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-accent transition-colors"
            >
              <Files size={20} />
              <span>Files</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsGrid = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. And is hosted on Railway.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/DenisGremaud/my-portfolio",
      liveUrl: "https://denisgremaud.me",
      imageUrl: "/api/img/projects/portfolio.png",
    },
    {
      title: "UNIL Chatbot",
      description:
        'As part of my Bachelor’s project in Computer Science and Communication Systems at HEPIA, I designed and developed a chatbot based on "Retrieval Augmented Generation" (RAG) technology for the University of Lausanne. This project aimed to provide simplified access to UNIL\'s institutional statistics, enabling users to ask questions in natural language and receive accurate answers in the form of figures and charts. By integrating vector databases and advanced language models (GPT-4 by OpenAI), the chatbot enhances the user experience by making information retrieval effortless and eliminating the need for prior technical skills.',
      technologies: [
        "Python",
        "LangChain",
        "React",
        "Docker",
        "OpenAI",
        "PostgreSQL",
        "ChromaDB",
        "RAG",
      ],
      githubUrl: "https://github.com/chatbot-unil/chatbot_project",
      liveUrl: "https://tb.denisgremaud.me",
      vidUrl: "https://youtu.be/ATRSFankrLY",
      imageUrl: "/api/img/projects/tb.png",
      driveUrl: "https://drive.proton.me/urls/M3C6N7WGPR#X5iig19hRRIy",
    },
    {
      title: "FlowRide",
      description:
        "A unified mobility platform that streamlines urban transportation. This innovative solution integrates multiple transport options into one intuitive interface, optimizing routes while promoting sustainable and cost-effective travel.",
      technologies: ["NestJs", "TypeScript", "Ionic", "OTP", "MapLibre"],
      liveUrl: "https://app.flowride.org",
      imageUrl: "/api/img/projects/flowride.png",
    },
  ];

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 mt-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  );
};

export { ProjectCard, ProjectsGrid };
