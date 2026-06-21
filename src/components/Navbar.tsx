import { Link, useNavigate } from "@tanstack/react-router";
import { signOut } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, Activity } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

export function Navbar() {
  const navigate = useNavigate();
  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/auth" });
  };
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-primary">
          <Activity className="w-6 h-6" /> MRI<span className="text-foreground">Scan</span>
        </Link>
        <div className="flex items-center gap-1 flex-wrap justify-end">
          {[
            { to: "/", label: "Home" },
            { to: "/upload", label: "Upload" },
            { to: "/results", label: "Results" },
            { to: "/about", label: "About" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-primary hover:bg-secondary transition-colors [&.active]:text-primary [&.active]:bg-secondary"
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-primary-foreground bg-primary hover:opacity-90 transition"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </nav>
    </header>
  );
}

export function ProtectedLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) {
        navigate({ to: "/auth" });
      } else {
        setReady(true);
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate({ to: "/auth" });
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [navigate]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {children}
    </div>
  );
}
