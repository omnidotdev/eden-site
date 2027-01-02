import { Link } from "@tanstack/react-router";

import { ThemeToggle } from "@/components/core";
import app from "@/lib/config/app.config";

const Header = () => (
  <header className="garden-header">
    <Link to="/" className="lockup">
      <span className="mark" aria-hidden="true" />
      {app.name}
    </Link>

    <nav aria-label="Main">
      <a href={app.links.docs}>Docs</a>
      <a href={app.links.github}>GitHub</a>
      <ThemeToggle />
    </nav>
  </header>
);

export default Header;
