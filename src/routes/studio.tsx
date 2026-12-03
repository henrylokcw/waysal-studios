import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { worldImage } from "@/lib/studio-content";
import { youtubeChannel } from "@/lib/studio-links";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Our studio | Waysal Studios" },
      {
        name: "description",
        content:
          "Meet Waysal Studios, a creative studio making Minecraft videos, mods, resource packs and plugins.",
      },
      { property: "og:title", content: "Our studio | Waysal Studios" },
      {
        property: "og:description",
        content: "A little imagination. A world of possibilities. Meet Waysal Studios.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Studio,
});

function Studio() {
  return (
    <main className="site-width page-content">
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <span>Our studio</span>
      </div>
      <span className="eyebrow">The people behind the blocks</span>
      <h1>Waysal Studios</h1>
      <p className="page-intro">A little imagination. A world of possibilities.</p>
      <img
        className="detail-image"
        src={worldImage}
        alt="A Minecraft castle overlooking a river valley"
      />
      <div className="studio-copy">
        <h2>We create. You explore.</h2>
        <p>
          Minecraft is more than a game. It’s a place to make something your own. At Waysal Studios,
          we turn that possibility into videos, mods, resource packs and plugins.
        </p>
        <p>
          From a story told in blocks to the small details that make a server feel like home, we
          create for the people who love this world as much as we do.
        </p>
        <Link className="back-link" to="/creations/$category" params={{ category: "all" }}>
          Explore our creations <ArrowRight size={18} />
        </Link>
        <div className="mt-6">
          <Button asChild size="lg">
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer">
              Visit our YouTube channel <ArrowRight size={18} />
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
