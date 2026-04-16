import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const linkBase = "text-sm uppercase tracking-[0.2em] transition-colors";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Agencies", to: "/agencies" },
    { label: "Sync Up", to: "/sync-up" },
    { label: "Blog", to: "/blog" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="font-display text-3xl text-foreground">Syncial</Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) => `${linkBase} ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {item.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `${linkBase} ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                Dashboard
              </NavLink>
              <button onClick={handleSignOut} className={`${linkBase} text-muted-foreground hover:text-foreground flex items-center gap-1.5`}>
                <LogOut className="h-3.5 w-3.5" /> Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => `${linkBase} ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Login
            </NavLink>
          )}
        </nav>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="grid h-10 w-10 place-items-center border border-border md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background md:hidden">
          <div className="container mx-auto flex flex-col px-4 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `border-b border-border py-3 text-sm uppercase tracking-[0.2em] ${isActive ? "text-foreground" : "text-muted-foreground"}`}
              >
                {item.label}
              </NavLink>
            ))}
            {user ? (
              <>
                <NavLink
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `border-b border-border py-3 text-sm uppercase tracking-[0.2em] ${isActive ? "text-foreground" : "text-muted-foreground"}`}
                >
                  Dashboard
                </NavLink>
                <button
                  onClick={() => { handleSignOut(); setOpen(false); }}
                  className="border-b border-border py-3 text-left text-sm uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className={({ isActive }) => `border-b border-border py-3 text-sm uppercase tracking-[0.2em] ${isActive ? "text-foreground" : "text-muted-foreground"}`}
              >
                Login
              </NavLink>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
