import { Link, useRouterState } from "@tanstack/react-router";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { STORAGE_KEYS } from "@/lib/orcamento";

type Theme = "light" | "dark";

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  showToast: (icon: string, msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProviders");
  return ctx;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [toast, setToast] = useState<{ icon: string; msg: string } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const initial: Theme =
      saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setThemeState(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
      return next;
    });
  }, []);

  const showToast = useCallback((icon: string, msg: string) => {
    setToast({ icon, msg });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, showToast }}>
      {children}
      {toast && (
        <div className="pc-toast" role="status" aria-live="polite">
          <span className="icon">{toast.icon}</span>
          <span className="msg">{toast.msg}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

const NAV_ITEMS = [
  { to: "/" as const, icon: "🏠", label: "Início" },
  { to: "/detalhes" as const, icon: "📄", label: "Detalhes" },
  { to: "/historico" as const, icon: "📜", label: "Histórico" },
  { to: "/notas" as const, icon: "📝", label: "Notas", badge: "Novo" },
  { to: "/sobre" as const, icon: "ℹ️", label: "Sobre" },
  { to: "/contato" as const, icon: "📧", label: "Contato" },
];

interface AppShellProps {
  children: ReactNode;
  narrow?: boolean;
  withFooter?: boolean;
}

export function AppShell({ children, narrow = false, withFooter = false }: AppShellProps) {
  const { theme, toggleTheme } = useApp();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const containerClasses = [
    "pc-container",
    narrow ? "pc-container--narrow" : "",
    withFooter ? "pc-container--with-footer" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      <header className="topbar">
        <Link to="/" className="logo">
          🖥️ PC<span>Orçamento</span>
          <small>v1.0</small>
        </Link>
        <div className="topbar-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Alternar tema">
            <span className="theme-icon">{theme === "dark" ? "☀️" : "🌙"}</span>
            <span className="theme-label">{theme === "dark" ? "Claro" : "Escuro"}</span>
          </button>
          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className="nav-dropdown-btn"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((o) => !o);
              }}
              aria-expanded={menuOpen}
            >
              📂 Navegar
              <span className={`arrow ${menuOpen ? "open" : ""}`}>▾</span>
            </button>
            <nav className={`nav-menu ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={isActive ? "active" : ""}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.icon}</span> {item.label}
                    {item.badge && <span className="badge primary">{item.badge}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}