import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import type { projects } from "@/lib/studio-content";

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link to="/project/$slug" params={{ slug: project.slug }} className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} loading="lazy" />
        {project.category === "videos" && (
          <span className="play-mark">
            <Play size={20} fill="currentColor" />
          </span>
        )}
        <span className="image-tag">{project.tag}</span>
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <span className="project-more">
          Explore project <ArrowRight size={17} />
        </span>
      </div>
    </Link>
  );
}
