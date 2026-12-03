import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { categories, projects } from "@/lib/studio-content";

export const Route = createFileRoute("/project/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project unavailable"} | Waysal Studios` },
      {
        name: "description",
        content: loaderData?.description ?? "Explore Minecraft projects by Waysal Studios.",
      },
      {
        property: "og:title",
        content: `${loaderData?.title ?? "Project unavailable"} | Waysal Studios`,
      },
      {
        property: "og:description",
        content: loaderData?.description ?? "Explore Minecraft projects by Waysal Studios.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Project,
});

function Project() {
  const project = Route.useLoaderData();
  const category = categories.find((c) => c.slug === project.category);
  return (
    <main className="site-width page-content">
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <Link to="/creations/$category" params={{ category: project.category }}>
          {category?.title}
        </Link>
        <ChevronRight size={15} />
        <span>{project.title}</span>
      </div>
      <span className="eyebrow">{project.tag}</span>
      <h1>{project.title}</h1>
      <p className="page-intro">{project.description}</p>
      <img className="detail-image" src={project.image} alt={project.title} />
      <div className="detail-copy">
        <div>
          <h2>About this creation</h2>
          <p>{project.details}</p>
          <Link
            className="back-link"
            to="/creations/$category"
            params={{ category: project.category }}
          >
            <ArrowLeft size={17} /> More {category?.title.toLowerCase()}
          </Link>
        </div>
        <aside className="project-facts">
          <h3>Project details</h3>
          <dl>
            <dt>Category</dt>
            <dd>{category?.title}</dd>
            <dt>Status</dt>
            <dd>{project.status}</dd>
            <dt>Studio</dt>
            <dd>Waysal Studios</dd>
          </dl>
        </aside>
      </div>
    </main>
  );
}
