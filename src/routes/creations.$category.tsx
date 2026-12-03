import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Search, Youtube } from "lucide-react";
import { youtubeChannel } from "@/lib/studio-links";
import { Button } from "@/components/ui/button";
import { categories, projects } from "@/lib/studio-content";
import { ProjectCard } from "@/components/studio/project-card";

export const Route = createFileRoute("/creations/$category")({
  validateSearch: (search: Record<string, unknown>): { q?: string } =>
    typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {},
  head: ({ params }) => {
    const title = categories.find((c) => c.slug === params.category)?.title ?? "All creations";
    const description = `Discover ${title.toLowerCase()} from Waysal Studios, a Minecraft content creation studio.`;
    return {
      meta: [
        { title: `${title} | Waysal Studios` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} | Waysal Studios` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Creations,
});

function Creations() {
  const { category } = Route.useParams();
  const { q } = Route.useSearch();
  const current = categories.find((c) => c.slug === category);
  const filtered = projects.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!q || `${p.title} ${p.description} ${p.tag}`.toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <main className="site-width page-content">
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <span>{current?.title ?? "All creations"}</span>
      </div>
      <span className="eyebrow">Waysal Studios</span>
      <h1>{q ? `Results for “${q}”` : (current?.title ?? "All creations")}</h1>
      <p className="page-intro">
        {q
          ? `${filtered.length} ${filtered.length === 1 ? "creation" : "creations"} found`
          : (current?.description ??
            "Videos, mods, resource packs and plugins. Explore what we’re creating.")}
      </p>
      {category === "videos" && (
        <div className="mb-7">
          <Button asChild size="lg">
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer">
              <Youtube /> Watch on YouTube
            </a>
          </Button>
        </div>
      )}
      <nav className="collection-tabs" aria-label="Creation categories">
        <Link
          to="/creations/$category"
          params={{ category: "all" }}
          className={category === "all" ? "active" : ""}
        >
          All creations
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            to="/creations/$category"
            params={{ category: c.slug }}
            className={category === c.slug ? "active" : ""}
          >
            {c.title}
          </Link>
        ))}
      </nav>
      {filtered.length > 0 ? (
        <div className="project-grid">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <Search size={32} />
          <h2>No creations found</h2>
          <p>Try another search or explore all creations.</p>
          <Link to="/creations/$category" params={{ category: "all" }}>
            View all creations <ChevronRight size={17} />
          </Link>
        </div>
      )}
    </main>
  );
}
