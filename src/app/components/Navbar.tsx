"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const authenticated = data?.authenticated;
        setIsAuthenticated(
          typeof authenticated === "boolean" ? authenticated : null
        );
      })
      .catch(() => setIsAuthenticated(null));
  }, [pathname]);

  const navItems = [
    { label: "Recherche", href: "/" },
    { label: "Laisser un avis", href: "/avis" },
    { label: "Prévention", href: "/prevention" },
    { label: "Nous connaître", href: "/about" },
  ];

  const handleLogout = async () => {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (!response.ok) return;

    setIsAuthenticated(false);
    setIsAccountOpen(false);
    setIsOpen(false);
    router.push("/");
  };

  return (
    <nav className="bg-brand-pink relative">
      {/* --- Version Mobile (Header du menu) --- */}
      <div className="flex items-center justify-between px-4 py-3 md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-brand-dark-violet p-1"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* --- Liste des liens --- */}
      <div
        className={`
        ${isOpen ? "flex" : "hidden"}
        flex-col w-full md:flex md:flex-row md:justify-center md:static absolute left-0 z-50 bg-brand-pink
      `}
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`px-6 py-4 text-sm font-medium text-center transition-colors border-b border-white/10 md:border-none ${
                isActive
                  ? "bg-brand-dark-violet text-brand-pink"
                  : "text-brand-dark hover:bg-white/20"
              }`}
            >
              {item.label}
            </Link>
          );
        })}

        {/* --- Menu Compte --- */}
        <div className="relative">
          <button
            onClick={() => setIsAccountOpen(!isAccountOpen)}
            className="px-6 py-4 text-sm font-medium text-center w-full text-brand-dark hover:bg-white/20 border-b border-white/10 md:border-none"
          >
            Compte
          </button>

          {isAccountOpen && (
            <div className="flex flex-col w-full md:absolute md:right-0 md:w-48 bg-brand-pink md:shadow-md z-50">
              {isAuthenticated === true ? (
                <>
                  <Link
                    href="/compte/avis"
                    onClick={() => {
                      setIsAccountOpen(false);
                      setIsOpen(false);
                    }}
                    className="px-6 py-3 text-sm text-center text-brand-dark hover:bg-white/20 border-b border-white/10"
                  >
                    Mes avis
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-6 py-3 text-sm text-center text-brand-dark hover:bg-white/20"
                  >
                    Déconnexion
                  </button>
                </>
              ) : isAuthenticated === false ? (
                <>
                  <Link
                    href="/connexion"
                    onClick={() => {
                      setIsAccountOpen(false);
                      setIsOpen(false);
                    }}
                    className="px-6 py-3 text-sm text-center text-brand-dark hover:bg-white/20 border-b border-white/10"
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/inscription"
                    onClick={() => {
                      setIsAccountOpen(false);
                      setIsOpen(false);
                    }}
                    className="px-6 py-3 text-sm text-center text-brand-dark hover:bg-white/20"
                  >
                    S’inscrire
                  </Link>
                </>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
