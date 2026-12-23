import Link from "next/link";

const shortcuts = [
  {
    href: "/",
    label: "Inicio",
    icon: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
  },
  {
    href: "/servicios",
    label: "Menú",
    icon: <path d="M4 6h16M4 12h16M4 18h16" />,
  },
  {
    href: "/cotizar",
    label: "Cotizar",
    icon: <path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM15 3v5h5M9 13h6M9 17h6" />,
  },
];

export default function MobileBottomBar() {
  return (
    <nav aria-label="Accesos rápidos" className="mobile-bottom-bar">
      {shortcuts.map((shortcut) => (
        <Link className="mobile-bottom-link" href={shortcut.href} key={shortcut.href}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            {shortcut.icon}
          </svg>
          <span>{shortcut.label}</span>
        </Link>
      ))}
    </nav>
  );
}
