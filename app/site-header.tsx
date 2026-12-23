"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

const themeStorageKey = "florcar-theme";
const themeChangeEvent = "florcar-theme-change";

type Theme = "light" | "dark";

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== themeStorageKey) return;
    document.documentElement.dataset.theme =
      event.newValue === "dark" ? "dark" : "light";
    onChange();
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(themeChangeEvent, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(themeChangeEvent));
}

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/empresa", label: "Empresa" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch (error) {
      console.warn("No se pudo guardar la preferencia de tema.", error);
    }
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link aria-label="Florcar, inicio" className="brand" href="/">
            <Image
              alt="Transporte Florcar SpA"
              className="brand-logo"
              height={159}
              priority
              src="/florcar-logo.jpeg"
              width={318}
            />
          </Link>
          <nav
            aria-label="Navegación principal"
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            id="main-navigation"
          >
            {navigation.map((item) => (
              <Link
                aria-current={
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                    ? "page"
                    : undefined
                }
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <Link
              aria-label="Buscar categorías de servicio"
              className="header-icon-link"
              href="/servicios#categorias"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="10.8" cy="10.8" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
            </Link>
            <button
              aria-label={
                theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
              }
              aria-pressed={theme === "dark"}
              className="header-icon-link theme-toggle"
              onClick={toggleTheme}
              title={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              type="button"
            >
              {theme === "dark" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M20.4 15.1A8.5 8.5 0 0 1 8.9 3.6 8.5 8.5 0 1 0 20.4 15.1Z" />
                </svg>
              )}
            </button>
          </div>
          <button
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="header-icon-link mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path className="menu-line menu-line-top" d="M4 6h16" />
              <path className="menu-line menu-line-middle" d="M4 12h16" />
              <path className="menu-line menu-line-bottom" d="M4 18h16" />
            </svg>
          </button>
          <Link
            aria-current={pathname === "/cotizar" ? "page" : undefined}
            className="button button-red header-quote"
            href="/cotizar"
          >
            Cotizar ahora <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
    </>
  );
}
