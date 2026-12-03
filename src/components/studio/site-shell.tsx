import { Link, useNavigate } from "@tanstack/react-router";
import { Box, Search, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/studio-content";
import { youtubeChannel } from "@/lib/studio-links";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  return (
    <>
      <header className="masthead">
        <Link to="/" className="studio-logo" aria-label="Waysal Studios home">
          <span className="logo-ribbon">
            <Box size={30} strokeWidth={1.7} />
            <span className="ribbon-line" />
          </span>
          <span className="logo-name">
            Waysal Studios<span>Minecraft creation studio</span>
          </span>
        </Link>
      </header>
      <div className="navigation">
        <div className="site-width nav-inner">
          <Link to="/" className="home-link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <nav
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Main navigation"
          >
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/creations/$category"
                params={{ category: c.slug }}
                onClick={() => setMenuOpen(false)}
              >
                {c.title}
              </Link>
            ))}
            <Link to="/studio" onClick={() => setMenuOpen(false)}>
              Our studio
            </Link>
          </nav>
          <form
            className="site-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({
                to: "/creations/$category",
                params: { category: "all" },
                search: { q: query.trim() },
              });
            }}
          >
            <input
              aria-label="Search creations"
              placeholder="Search creations"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit" variant="search" size="icon" aria-label="Search">
              <Search size={20} />
            </Button>
          </form>
          <Button
            variant="navigation"
            size="icon"
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-grid">
        <div>
          <h2>Waysal Studios</h2>
          <p>
            A little imagination.
            <br />A world of possibilities.
          </p>
        </div>
        <div>
          <h3>Our creations</h3>
          {categories.map((c) => (
            <Link key={c.slug} to="/creations/$category" params={{ category: c.slug }}>
              {c.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>The studio</h3>
          <Link to="/studio">About Waysal Studios</Link>
          <a href={youtubeChannel} target="_blank" rel="noopener noreferrer">
            YouTube channel <ArrowUpRight size={14} />
          </a>
          <Link to="/creations/$category" params={{ category: "all" }}>
            All projects <ArrowUpRight size={14} />
          </Link>
          <span className="footer-note">Made for the Minecraft community.</span>
        </div>
      </div>
      <div className="site-width footer-bottom">
        <span>© {new Date().getFullYear()} Waysal Studios</span>
        <span>Not affiliated with Mojang or Microsoft.</span>
      </div>
    </footer>
  );
}
