This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Aplicación web progresiva

Florcar incluye un manifiesto, iconos de instalación, un service worker y una página de respaldo sin conexión. La instalación y el service worker requieren HTTPS; `localhost` también está permitido durante el desarrollo. El formulario de cotización requiere conexión a Internet y sus solicitudes no se guardan en caché.

- **Android (Chrome):** abre el sitio, pulsa **Instalar app** cuando aparezca el aviso o usa **⋮ > Instalar aplicación**.
- **iPhone y iPad (Safari):** pulsa **Compartir > Añadir a pantalla de inicio**.
- Sin conexión, se pueden consultar las páginas públicas guardadas; las cotizaciones y los enlaces externos requieren Internet.

## Configuración del formulario de cotización

El formulario envía solicitudes mediante Gmail desde el remitente configurado en `app/site-config.ts`.

1. Activa la verificación en dos pasos en la cuenta `florcar2027@gmail.com`.
2. Crea una contraseña de aplicación en <https://myaccount.google.com/apppasswords>.
3. Copia `.env.example` a `.env` si todavía no existe.
4. Define `GMAIL_APP_PASSWORD` en `.env` con los 16 caracteres de la contraseña de aplicación.
5. Reinicia el servidor de Next.js después de cambiar `.env`.

No uses la contraseña normal de Gmail ni publiques `GMAIL_APP_PASSWORD` en Git.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
