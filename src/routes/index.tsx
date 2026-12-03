import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, ArrowRight, Box, Film, Paintbrush, Puzzle } from "lucide-react";
import { categories, projects, worldImage } from "@/lib/studio-content";
import { ProjectCard } from "@/components/studio/project-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Waysal Studios | Minecraft creations" },
      {
        name: "description",
        content:
          "Explore Minecraft videos, mods, resource packs and plugins from Waysal Studios. Built with imagination, made for your world.",
      },
      { property: "og:title", content: "Waysal Studios | Minecraft creations" },
      {
        property: "og:description",
        content:
          "Videos, mods, resource packs and plugins. A world of Minecraft creations by Waysal Studios.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const icons = [Film, Box, Paintbrush, Puzzle];
  return (
    <main>
      <section className="home-hero" aria-label="Waysal Studios">
        <img
          className="hero-image"
          src={worldImage}
          alt="A Minecraft kingdom with a hilltop castle, green valleys and a winding river"
          fetchPriority="high"
        />
        <div className="site-width hero-inner">
          <div className="hero-panel">
            <span className="eyebrow">Built block by block</span>
            <h1>Waysal Studios</h1>
            <p>We create. You explore.</p>
            <div className="hero-divider" />
            <h2>Discover our world</h2>
            {categories.map((c) => (
              <Link key={c.slug} to="/creations/$category" params={{ category: c.slug }}>
                <ChevronRight size={18} />
                {c.title}
              </Link>
            ))}
            <Link to="/studio">
              <ChevronRight size={18} />
              Meet the studio
            </Link>
          </div>
        </div>
        <span className="hero-caption">A world by Waysal Studios</span>
      </section>
      <section className="category-band">
        <div className="site-width category-grid">
          {categories.map((c, i) => {
            const Icon = icons[i] ?? Box;
            return (
              <Link
                key={c.slug}
                to="/creations/$category"
                params={{ category: c.slug }}
                className="category-item"
              >
                <span className="category-heading">
                  <ChevronRight size={20} />
                  <h2>{c.title}</h2>
                  <Icon size={22} className="category-icon" />
                </span>
                <p>{c.description}</p>
                <span className="category-label">
                  {c.label} <ArrowRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="site-width content-section">
        <div className="section-heading">
          <h2>Featured creations</h2>
          <Link to="/creations/$category" params={{ category: "all" }}>
            All creations <ArrowRight size={18} />
          </Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <section className="site-width updates-section">
        <div className="section-heading">
          <h2>From the studio</h2>
          <Link to="/studio">
            About us <ArrowRight size={18} />
          </Link>
        </div>
        <div className="updates-grid">
          {projects.slice(2).map((p) => (
            <Link
              to="/project/$slug"
              params={{ slug: p.slug }}
              key={p.slug}
              className="update-item"
            >
              <span className="update-date">
                {p.date} · {p.tag}
              </span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <span className="update-link">
                Read more <ChevronRight size={17} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
